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
},'Title':{
'Play':'PLAY','Settings':'SETTINGS','MoreGames':'MORE\x20GAMES'
},'Settings':{
'Header':'SETTINGS','BGM':'BGM\x20%i','SFX':'SFX\x20%i','On':'On','Off':'Off'
},'Game':{
'Ready':'READY!','Set':'SET!','Go':'GO!','Meters':'%im','LowFuel':'LOW\x20FUEL','FuelEmpty':'FUEL\x20EMPTY'
},'Results':{
'GameOver':'GAME\x20OVER','Score':'SCORE','Best':'BEST'
},'RewardedVideo':{
'MoreFuel':'MORE\x20FUEL?','Yes':'YES','No':'NO','Successful':'Reward\x20successful!','NotAvailable':'Reward\x20is\x20not\x20available,\x20please\x20try\x20again\x20later'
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
'Enabled':!0x1,'Link':'','NewWindow':!0x0
},'Gamecenter':{
'Enabled':!0x0
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'8','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
},'RewardedVideo':{
'Enabled':!0x0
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
var _0x390ea1=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x68b9c9=_0x390ea1['MobileAdInGamePreroll'],_0x44773b=_0x68b9c9+_0x390ea1['MobileAdInGamePreroll2'],_0x390ea1=_0x44773b+_0x390ea1['MobileAdInGamePreroll3'],_0x11f810=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x11f810),_0x11f810<=_0x68b9c9?this['selectedOverlayName']='MobileAdInGamePreroll':_0x11f810<=_0x44773b?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x11f810<=_0x390ea1&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x175705){
var _0x3de6eb=_0x175705,_0x303fd2=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x3de6eb+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x3de6eb--,0x0>_0x3de6eb&&(clearInterval(_0x303fd2),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x569c05=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x3cf415=_0x569c05['MobileAdInGameHeader'],_0x722791=_0x3cf415+_0x569c05['MobileAdInGameHeader2'],_0x569c05=_0x722791+_0x569c05['MobileAdInGameHeader3'],_0x594c4e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x594c4e),_0x594c4e<=_0x3cf415?this['selectedOverlayName']='MobileAdInGameHeader':_0x594c4e<=_0x722791?this['selectedOverlayName']='MobileAdInGameHeader2':_0x594c4e<=_0x569c05&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x227bcf){
var _0x4fbccc=setInterval(function(){
_0x227bcf--,0x0>_0x227bcf&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4fbccc));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3d87a3=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x46efe5=_0x3d87a3['MobileAdInGameFooter'],_0x2c68db=_0x46efe5+_0x3d87a3['MobileAdInGameFooter2'],_0x3d87a3=_0x2c68db+_0x3d87a3['MobileAdInGameFooter3'],_0x11837b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x11837b),_0x11837b<=_0x46efe5?this['selectedOverlayName']='MobileAdInGameFooter':_0x11837b<=_0x2c68db?this['selectedOverlayName']='MobileAdInGameFooter2':_0x11837b<=_0x3d87a3&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x301035){
var _0x23b343=setInterval(function(){
_0x301035--,0x0>_0x301035&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x23b343));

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
var _0x45b465=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x336310=_0x45b465['MobileAdInGameEnd'],_0x484db5=_0x336310+_0x45b465['MobileAdInGameEnd2'],_0x45b465=_0x484db5+_0x45b465['MobileAdInGameEnd3'],_0x27097b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x27097b),_0x27097b<=_0x336310?this['selectedOverlayName']='MobileAdInGameEnd':_0x27097b<=_0x484db5?this['selectedOverlayName']='MobileAdInGameEnd2':_0x27097b<=_0x45b465&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x73402){
var _0x372ca8=_0x73402,_0x266a63=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x372ca8+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x372ca8--,0x0>_0x372ca8&&(clearInterval(_0x266a63),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x517a59,_0x3b85e9){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x517a59['document']?_0x3b85e9(_0x517a59,!0x0):function(_0x6f5f3d){
if(!_0x6f5f3d['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3b85e9(_0x6f5f3d);

}:_0x3b85e9(_0x517a59);

}('undefined'!=typeof window?window:this,function(_0x550b33,_0x517371){
function _0x459d5b(_0x13f556,_0x27c28e){
_0x27c28e=_0x27c28e||_0x462120;
var _0x13c642=_0x27c28e['createElement']('script');
_0x13c642['text']=_0x13f556,_0x27c28e['head']['appendChild'](_0x13c642)['parentNode']['removeChild'](_0x13c642);

}function _0x45836d(_0x577e7b){
var _0x28c00a=!!_0x577e7b&&'length'in _0x577e7b&&_0x577e7b['length'],_0x376d66=_0x23d47c['type'](_0x577e7b);
return'function'!==_0x376d66&&!_0x23d47c['isWindow'](_0x577e7b)&&('array'===_0x376d66||0x0===_0x28c00a||'number'==typeof _0x28c00a&&0x0<_0x28c00a&&_0x28c00a-0x1 in _0x577e7b);

}function _0x1ebed2(_0xe44283,_0x2824bb){
return _0xe44283['nodeName']&&_0xe44283['nodeName']['toLowerCase']()===_0x2824bb['toLowerCase']();

}function _0x472d10(_0xf0a2ed,_0x34e2fb,_0x150c58){
return _0x23d47c['isFunction'](_0x34e2fb)?_0x23d47c['grep'](_0xf0a2ed,function(_0x422e23,_0x1579b3){
return!!_0x34e2fb['call'](_0x422e23,_0x1579b3,_0x422e23)!==_0x150c58;

}):_0x34e2fb['nodeType']?_0x23d47c['grep'](_0xf0a2ed,function(_0x47e476){
return _0x47e476===_0x34e2fb!==_0x150c58;

}):'string'!=typeof _0x34e2fb?_0x23d47c['grep'](_0xf0a2ed,function(_0x308c5e){
return-0x1<_0x21c3c4['call'](_0x34e2fb,_0x308c5e)!==_0x150c58;

}):_0x21c857['test'](_0x34e2fb)?_0x23d47c['filter'](_0x34e2fb,_0xf0a2ed,_0x150c58):(_0x34e2fb=_0x23d47c['filter'](_0x34e2fb,_0xf0a2ed),_0x23d47c['grep'](_0xf0a2ed,function(_0x446f7d){
return-0x1<_0x21c3c4['call'](_0x34e2fb,_0x446f7d)!==_0x150c58&&0x1===_0x446f7d['nodeType'];

}));

}function _0x572f26(_0xdd0faf,_0x589377){
for(;
(_0xdd0faf=_0xdd0faf[_0x589377])&&0x1!==_0xdd0faf['nodeType'];
);
return _0xdd0faf;

}function _0x2b41fc(_0x47c4f4){
return _0x47c4f4;

}function _0x1ab411(_0x279d56){
throw _0x279d56;

}function _0x6da71a(_0x5078cd,_0x372581,_0x5a5c1a,_0x5f3027){
var _0x61dd35;
try{
_0x5078cd&&_0x23d47c['isFunction'](_0x61dd35=_0x5078cd['promise'])?_0x61dd35['call'](_0x5078cd)['done'](_0x372581)['fail'](_0x5a5c1a):_0x5078cd&&_0x23d47c['isFunction'](_0x61dd35=_0x5078cd['then'])?_0x61dd35['call'](_0x5078cd,_0x372581,_0x5a5c1a):_0x372581['apply'](void 0x0,[_0x5078cd]['slice'](_0x5f3027));

}catch(_0x1b3370){
_0x5a5c1a['apply'](void 0x0,[_0x1b3370]);

}
}function _0x299aa3(){
_0x462120['removeEventListener']('DOMContentLoaded',_0x299aa3),_0x550b33['removeEventListener']('load',_0x299aa3),_0x23d47c['ready']();

}function _0x39b0f8(){
this['expando']=_0x23d47c['expando']+_0x39b0f8['uid']++;

}function _0x1ffe8b(_0x492ee6,_0x30a197,_0x32c9d3){
var _0x3865bb;
if(void 0x0===_0x32c9d3&&0x1===_0x492ee6['nodeType']){
if(_0x3865bb='data-'+_0x30a197['replace'](_0x339e64,'-$&')['toLowerCase'](),_0x32c9d3=_0x492ee6['getAttribute'](_0x3865bb),'string'==typeof _0x32c9d3){
try{
_0x32c9d3='true'===_0x32c9d3||'false'!==_0x32c9d3&&('null'===_0x32c9d3?null:_0x32c9d3===+_0x32c9d3+''?+_0x32c9d3:_0x77e60a['test'](_0x32c9d3)?JSON['parse'](_0x32c9d3):_0x32c9d3);

}catch(_0x58984d){

}_0x1efc96['set'](_0x492ee6,_0x30a197,_0x32c9d3);

}else _0x32c9d3=void 0x0;

}return _0x32c9d3;

}function _0xdbc5f(_0x564e1e,_0x464dc6,_0x17e5a8,_0x13e147){
var _0x2022b9,_0x138d86=0x1,_0xc095cf=0x14,_0x1d6fd1=_0x13e147?function(){
return _0x13e147['cur']();

}:function(){
return _0x23d47c['css'](_0x564e1e,_0x464dc6,'');

},_0x473f2b=_0x1d6fd1(),_0x587c54=_0x17e5a8&&_0x17e5a8[0x3]||(_0x23d47c['cssNumber'][_0x464dc6]?'':'px'),_0x3c40d4=(_0x23d47c['cssNumber'][_0x464dc6]||'px'!==_0x587c54&&+_0x473f2b)&&_0x4c9bbd['exec'](_0x23d47c['css'](_0x564e1e,_0x464dc6));
if(_0x3c40d4&&_0x3c40d4[0x3]!==_0x587c54){
_0x587c54=_0x587c54||_0x3c40d4[0x3],_0x17e5a8=_0x17e5a8||[],_0x3c40d4=+_0x473f2b||0x1;
do _0x138d86=_0x138d86||'.5',_0x3c40d4/=_0x138d86,_0x23d47c['style'](_0x564e1e,_0x464dc6,_0x3c40d4+_0x587c54);
while(_0x138d86!==(_0x138d86=_0x1d6fd1()/_0x473f2b)&&0x1!==_0x138d86&&--_0xc095cf);

}return _0x17e5a8&&(_0x3c40d4=+_0x3c40d4||+_0x473f2b||0x0,_0x2022b9=_0x17e5a8[0x1]?_0x3c40d4+(_0x17e5a8[0x1]+0x1)*_0x17e5a8[0x2]:+_0x17e5a8[0x2],_0x13e147&&(_0x13e147['unit']=_0x587c54,_0x13e147['start']=_0x3c40d4,_0x13e147['end']=_0x2022b9)),_0x2022b9;

}function _0x508e1d(_0x4bc118,_0x2634e3){
for(var _0x3e0ce1,_0x335576,_0x382ced=[],_0x469a33=0x0,_0x2946d2=_0x4bc118['length'];
_0x469a33<_0x2946d2;
_0x469a33++)if(_0x335576=_0x4bc118[_0x469a33],_0x335576['style']){
if(_0x3e0ce1=_0x335576['style']['display'],_0x2634e3){
if('none'===_0x3e0ce1&&(_0x382ced[_0x469a33]=_0xb1830e['get'](_0x335576,'display')||null,_0x382ced[_0x469a33]||(_0x335576['style']['display']='')),''===_0x335576['style']['display']&&_0x29866e(_0x335576)){
_0x3e0ce1=_0x382ced;
var _0x2cba0d=_0x469a33,_0x441141,_0x2300c9=void 0x0;
_0x441141=_0x335576['ownerDocument'];
var _0xef7e0b=_0x335576['nodeName'];
_0x441141=(_0x335576=_0x530aa9[_0xef7e0b])?_0x335576:(_0x2300c9=_0x441141['body']['appendChild'](_0x441141['createElement'](_0xef7e0b)),_0x335576=_0x23d47c['css'](_0x2300c9,'display'),_0x2300c9['parentNode']['removeChild'](_0x2300c9),'none'===_0x335576&&(_0x335576='block'),_0x530aa9[_0xef7e0b]=_0x335576,_0x335576),_0x3e0ce1[_0x2cba0d]=_0x441141;

}
}else'none'!==_0x3e0ce1&&(_0x382ced[_0x469a33]='none',_0xb1830e['set'](_0x335576,'display',_0x3e0ce1));

}for(_0x469a33=0x0;
_0x469a33<_0x2946d2;
_0x469a33++)null!=_0x382ced[_0x469a33]&&(_0x4bc118[_0x469a33]['style']['display']=_0x382ced[_0x469a33]);
return _0x4bc118;

}function _0x4d5fd1(_0x781cda,_0x339e0f){
var _0x2a43d4;
return _0x2a43d4='undefined'!=typeof _0x781cda['getElementsByTagName']?_0x781cda['getElementsByTagName'](_0x339e0f||'*'):'undefined'!=typeof _0x781cda['querySelectorAll']?_0x781cda['querySelectorAll'](_0x339e0f||'*'):[],void 0x0===_0x339e0f||_0x339e0f&&_0x1ebed2(_0x781cda,_0x339e0f)?_0x23d47c['merge']([_0x781cda],_0x2a43d4):_0x2a43d4;

}function _0x19918f(_0x5bfac6,_0x8757d6){
for(var _0x1caccb=0x0,_0x3b0d87=_0x5bfac6['length'];
_0x1caccb<_0x3b0d87;
_0x1caccb++)_0xb1830e['set'](_0x5bfac6[_0x1caccb],'globalEval',!_0x8757d6||_0xb1830e['get'](_0x8757d6[_0x1caccb],'globalEval'));

}function _0x4e4e81(_0x3bf913,_0xf9b96a,_0x53429d,_0x78ee82,_0x15d1ac){
for(var _0x3805dd,_0x15e146,_0x13e72c,_0xd737f5,_0x27e29f=_0xf9b96a['createDocumentFragment'](),_0x9ce7d7=[],_0x379e6f=0x0,_0x197aba=_0x3bf913['length'];
_0x379e6f<_0x197aba;
_0x379e6f++)if(_0x3805dd=_0x3bf913[_0x379e6f],_0x3805dd||0x0===_0x3805dd){
if('object'===_0x23d47c['type'](_0x3805dd))_0x23d47c['merge'](_0x9ce7d7,_0x3805dd['nodeType']?[_0x3805dd]:_0x3805dd);
else{
if(_0xd87b45['test'](_0x3805dd)){
_0x15e146=_0x15e146||_0x27e29f['appendChild'](_0xf9b96a['createElement']('div')),_0x13e72c=(_0x51d019['exec'](_0x3805dd)||['',''])[0x1]['toLowerCase'](),_0x13e72c=_0x1c9277[_0x13e72c]||_0x1c9277['_default'],_0x15e146['innerHTML']=_0x13e72c[0x1]+_0x23d47c['htmlPrefilter'](_0x3805dd)+_0x13e72c[0x2];
for(_0x13e72c=_0x13e72c[0x0];
_0x13e72c--;
)_0x15e146=_0x15e146['lastChild'];
_0x23d47c['merge'](_0x9ce7d7,_0x15e146['childNodes']),_0x15e146=_0x27e29f['firstChild'],_0x15e146['textContent']='';

}else _0x9ce7d7['push'](_0xf9b96a['createTextNode'](_0x3805dd));

}
}_0x27e29f['textContent']='';
for(_0x379e6f=0x0;
_0x3805dd=_0x9ce7d7[_0x379e6f++];
)if(_0x78ee82&&-0x1<_0x23d47c['inArray'](_0x3805dd,_0x78ee82))_0x15d1ac&&_0x15d1ac['push'](_0x3805dd);
else{
if(_0xd737f5=_0x23d47c['contains'](_0x3805dd['ownerDocument'],_0x3805dd),_0x15e146=_0x4d5fd1(_0x27e29f['appendChild'](_0x3805dd),'script'),_0xd737f5&&_0x19918f(_0x15e146),_0x53429d){
for(_0x13e72c=0x0;
_0x3805dd=_0x15e146[_0x13e72c++];
)_0x27d12d['test'](_0x3805dd['type']||'')&&_0x53429d['push'](_0x3805dd);

}
}return _0x27e29f;

}function _0x48916e(){
return!0x0;

}function _0x583318(){
return!0x1;

}function _0x4c5239(){
try{
return _0x462120['activeElement'];

}catch(_0x9a529f){

}
}function _0x213795(_0x813289,_0x2211c4,_0x280be3,_0x29d72d,_0x1a7358,_0x11ce26){
var _0x3da9d4,_0x2cafa4;
if('object'==typeof _0x2211c4){
'string'!=typeof _0x280be3&&(_0x29d72d=_0x29d72d||_0x280be3,_0x280be3=void 0x0);
for(_0x2cafa4 in _0x2211c4)_0x213795(_0x813289,_0x2cafa4,_0x280be3,_0x29d72d,_0x2211c4[_0x2cafa4],_0x11ce26);
return _0x813289;

}if(null==_0x29d72d&&null==_0x1a7358?(_0x1a7358=_0x280be3,_0x29d72d=_0x280be3=void 0x0):null==_0x1a7358&&('string'==typeof _0x280be3?(_0x1a7358=_0x29d72d,_0x29d72d=void 0x0):(_0x1a7358=_0x29d72d,_0x29d72d=_0x280be3,_0x280be3=void 0x0)),!0x1===_0x1a7358)_0x1a7358=_0x583318;
else{
if(!_0x1a7358)return _0x813289;

}return 0x1===_0x11ce26&&(_0x3da9d4=_0x1a7358,_0x1a7358=function(_0xd6c72b){
return _0x23d47c()['off'](_0xd6c72b),_0x3da9d4['apply'](this,arguments);

},_0x1a7358['guid']=_0x3da9d4['guid']||(_0x3da9d4['guid']=_0x23d47c['guid']++)),_0x813289['each'](function(){
_0x23d47c['event']['add'](this,_0x2211c4,_0x1a7358,_0x29d72d,_0x280be3);

});

}function _0x34f4c3(_0x3cc95c,_0x5b4c0a){
return _0x1ebed2(_0x3cc95c,'table')&&_0x1ebed2(0xb!==_0x5b4c0a['nodeType']?_0x5b4c0a:_0x5b4c0a['firstChild'],'tr')?_0x23d47c('>tbody',_0x3cc95c)[0x0]||_0x3cc95c:_0x3cc95c;

}function _0x24bd1a(_0x112b83){
return _0x112b83['type']=(null!==_0x112b83['getAttribute']('type'))+'/'+_0x112b83['type'],_0x112b83;

}function _0x40e8c5(_0xa2acb4){
var _0x3291d5=_0x981f2['exec'](_0xa2acb4['type']);
return _0x3291d5?_0xa2acb4['type']=_0x3291d5[0x1]:_0xa2acb4['removeAttribute']('type'),_0xa2acb4;

}function _0x5f5ba9(_0x36aada,_0x55472b){
var _0x1f3650,_0x2b3662,_0x38f8c3,_0x1f56b2,_0x466bed,_0x189a0b;
if(0x1===_0x55472b['nodeType']){
if(_0xb1830e['hasData'](_0x36aada)&&(_0x1f3650=_0xb1830e['access'](_0x36aada),_0x2b3662=_0xb1830e['set'](_0x55472b,_0x1f3650),_0x189a0b=_0x1f3650['events']))for(_0x38f8c3 in(delete _0x2b3662['handle'],_0x2b3662['events']={

},_0x189a0b)){
_0x1f3650=0x0;
for(_0x2b3662=_0x189a0b[_0x38f8c3]['length'];
_0x1f3650<_0x2b3662;
_0x1f3650++)_0x23d47c['event']['add'](_0x55472b,_0x38f8c3,_0x189a0b[_0x38f8c3][_0x1f3650]);

}_0x1efc96['hasData'](_0x36aada)&&(_0x1f56b2=_0x1efc96['access'](_0x36aada),_0x466bed=_0x23d47c['extend']({

},_0x1f56b2),_0x1efc96['set'](_0x55472b,_0x466bed));

}
}function _0x7c066c(_0xe57bc2,_0x6e838e,_0x5a1290,_0x59ee7c){
_0x6e838e=_0x50c0d0['apply']([],_0x6e838e);
var _0x385b5a,_0x4e112f,_0x462108,_0x18fdf2,_0x37a319=0x0,_0xfe42c1=_0xe57bc2['length'],_0x44f48f=_0xfe42c1-0x1,_0x543370=_0x6e838e[0x0],_0x17708c=_0x23d47c['isFunction'](_0x543370);
if(_0x17708c||0x1<_0xfe42c1&&'string'==typeof _0x543370&&!_0x4893db['checkClone']&&_0x12ec5c['test'](_0x543370))return _0xe57bc2['each'](function(_0x29ee1c){
var _0x4207c7=_0xe57bc2['eq'](_0x29ee1c);
_0x17708c&&(_0x6e838e[0x0]=_0x543370['call'](this,_0x29ee1c,_0x4207c7['html']())),_0x7c066c(_0x4207c7,_0x6e838e,_0x5a1290,_0x59ee7c);

});
if(_0xfe42c1&&(_0x385b5a=_0x4e4e81(_0x6e838e,_0xe57bc2[0x0]['ownerDocument'],!0x1,_0xe57bc2,_0x59ee7c),_0x4e112f=_0x385b5a['firstChild'],0x1===_0x385b5a['childNodes']['length']&&(_0x385b5a=_0x4e112f),_0x4e112f||_0x59ee7c)){
_0x4e112f=_0x23d47c['map'](_0x4d5fd1(_0x385b5a,'script'),_0x24bd1a);
for(_0x462108=_0x4e112f['length'];
_0x37a319<_0xfe42c1;
_0x37a319++)_0x18fdf2=_0x385b5a,_0x37a319!==_0x44f48f&&(_0x18fdf2=_0x23d47c['clone'](_0x18fdf2,!0x0,!0x0),_0x462108&&_0x23d47c['merge'](_0x4e112f,_0x4d5fd1(_0x18fdf2,'script'))),_0x5a1290['call'](_0xe57bc2[_0x37a319],_0x18fdf2,_0x37a319);
if(_0x462108){
_0x385b5a=_0x4e112f[_0x4e112f['length']-0x1]['ownerDocument'],_0x23d47c['map'](_0x4e112f,_0x40e8c5);
for(_0x37a319=0x0;
_0x37a319<_0x462108;
_0x37a319++)_0x18fdf2=_0x4e112f[_0x37a319],_0x27d12d['test'](_0x18fdf2['type']||'')&&!_0xb1830e['access'](_0x18fdf2,'globalEval')&&_0x23d47c['contains'](_0x385b5a,_0x18fdf2)&&(_0x18fdf2['src']?_0x23d47c['_evalUrl']&&_0x23d47c['_evalUrl'](_0x18fdf2['src']):_0x459d5b(_0x18fdf2['textContent']['replace'](_0x4a799d,''),_0x385b5a));

}
}return _0xe57bc2;

}function _0x36ec1a(_0x3c66f9,_0x567bae,_0x59aac9){
for(var _0x1c4852=_0x567bae?_0x23d47c['filter'](_0x567bae,_0x3c66f9):_0x3c66f9,_0xe74624=0x0;
null!=(_0x567bae=_0x1c4852[_0xe74624]);
_0xe74624++)_0x59aac9||0x1!==_0x567bae['nodeType']||_0x23d47c['cleanData'](_0x4d5fd1(_0x567bae)),_0x567bae['parentNode']&&(_0x59aac9&&_0x23d47c['contains'](_0x567bae['ownerDocument'],_0x567bae)&&_0x19918f(_0x4d5fd1(_0x567bae,'script')),_0x567bae['parentNode']['removeChild'](_0x567bae));
return _0x3c66f9;

}function _0x10bb18(_0x460955,_0x74215a,_0x44095b){
var _0x1f1546,_0x5650b5,_0xddc68f,_0x31de01,_0x1501cd=_0x460955['style'];
return _0x44095b=_0x44095b||_0x5ddb61(_0x460955),_0x44095b&&(_0x31de01=_0x44095b['getPropertyValue'](_0x74215a)||_0x44095b[_0x74215a],''!==_0x31de01||_0x23d47c['contains'](_0x460955['ownerDocument'],_0x460955)||(_0x31de01=_0x23d47c['style'](_0x460955,_0x74215a)),!_0x4893db['pixelMarginRight']()&&_0x53cd61['test'](_0x31de01)&&_0x3f5774['test'](_0x74215a)&&(_0x1f1546=_0x1501cd['width'],_0x5650b5=_0x1501cd['minWidth'],_0xddc68f=_0x1501cd['maxWidth'],_0x1501cd['minWidth']=_0x1501cd['maxWidth']=_0x1501cd['width']=_0x31de01,_0x31de01=_0x44095b['width'],_0x1501cd['width']=_0x1f1546,_0x1501cd['minWidth']=_0x5650b5,_0x1501cd['maxWidth']=_0xddc68f)),void 0x0!==_0x31de01?_0x31de01+'':_0x31de01;

}function _0x58741e(_0x4fdd99,_0x2a0639){
return{
'get':function(){
return _0x4fdd99()?void delete this['get']:(this['get']=_0x2a0639)['apply'](this,arguments);

}
};

}function _0x2d44c0(_0x5a7080){
var _0x2b0bbd=_0x23d47c['cssProps'][_0x5a7080];
if(!_0x2b0bbd){
var _0x2b0bbd=_0x23d47c['cssProps'],_0x766d0f;
_0x91c78:if(_0x766d0f=_0x5a7080,!(_0x766d0f in _0x2ebe1c)){
for(var _0x50b8b0=_0x766d0f[0x0]['toUpperCase']()+_0x766d0f['slice'](0x1),_0x1c17e1=_0x55290b['length'];
_0x1c17e1--;
)if(_0x766d0f=_0x55290b[_0x1c17e1]+_0x50b8b0,_0x766d0f in _0x2ebe1c)break _0x91c78;
_0x766d0f=void 0x0;

}_0x2b0bbd=_0x2b0bbd[_0x5a7080]=_0x766d0f||_0x5a7080;

}return _0x2b0bbd;

}function _0x2cb6bb(_0x1482f0,_0x14834b,_0x1c193c){
return(_0x1482f0=_0x4c9bbd['exec'](_0x14834b))?Math['max'](0x0,_0x1482f0[0x2]-(_0x1c193c||0x0))+(_0x1482f0[0x3]||'px'):_0x14834b;

}function _0x414dff(_0x5d36d0,_0x46cce5,_0x5b4f02,_0x2f2842,_0x17acc7){
var _0x331767=0x0;
for(_0x46cce5=_0x5b4f02===(_0x2f2842?'border':'content')?0x4:'width'===_0x46cce5?0x1:0x0;
0x4>_0x46cce5;
_0x46cce5+=0x2)'margin'===_0x5b4f02&&(_0x331767+=_0x23d47c['css'](_0x5d36d0,_0x5b4f02+_0x4bd641[_0x46cce5],!0x0,_0x17acc7)),_0x2f2842?('content'===_0x5b4f02&&(_0x331767-=_0x23d47c['css'](_0x5d36d0,'padding'+_0x4bd641[_0x46cce5],!0x0,_0x17acc7)),'margin'!==_0x5b4f02&&(_0x331767-=_0x23d47c['css'](_0x5d36d0,'border'+_0x4bd641[_0x46cce5]+'Width',!0x0,_0x17acc7))):(_0x331767+=_0x23d47c['css'](_0x5d36d0,'padding'+_0x4bd641[_0x46cce5],!0x0,_0x17acc7),'padding'!==_0x5b4f02&&(_0x331767+=_0x23d47c['css'](_0x5d36d0,'border'+_0x4bd641[_0x46cce5]+'Width',!0x0,_0x17acc7)));
return _0x331767;

}function _0x21ecf3(_0x48b9e0,_0x2a4359,_0x560d74){
var _0x4085d6,_0x4d7759=_0x5ddb61(_0x48b9e0),_0x509669=_0x10bb18(_0x48b9e0,_0x2a4359,_0x4d7759),_0x44dd95='border-box'===_0x23d47c['css'](_0x48b9e0,'boxSizing',!0x1,_0x4d7759);
return _0x53cd61['test'](_0x509669)?_0x509669:(_0x4085d6=_0x44dd95&&(_0x4893db['boxSizingReliable']()||_0x509669===_0x48b9e0['style'][_0x2a4359]),'auto'===_0x509669&&(_0x509669=_0x48b9e0['offset'+_0x2a4359[0x0]['toUpperCase']()+_0x2a4359['slice'](0x1)]),_0x509669=parseFloat(_0x509669)||0x0,_0x509669+_0x414dff(_0x48b9e0,_0x2a4359,_0x560d74||(_0x44dd95?'border':'content'),_0x4085d6,_0x4d7759)+'px');

}function _0x3b89d3(_0x93ff49,_0x3b410d,_0x5b09e3,_0x59d1ab,_0x244f12){
return new _0x3b89d3['prototype']['init'](_0x93ff49,_0x3b410d,_0x5b09e3,_0x59d1ab,_0x244f12);

}function _0x20e203(){
_0x288103&&(!0x1===_0x462120['hidden']&&_0x550b33['requestAnimationFrame']?_0x550b33['requestAnimationFrame'](_0x20e203):_0x550b33['setTimeout'](_0x20e203,_0x23d47c['fx']['interval']),_0x23d47c['fx']['tick']());

}function _0x195db8(){
return _0x550b33['setTimeout'](function(){
_0x4a7900=void 0x0;

}),_0x4a7900=_0x23d47c['now']();

}function _0x1e1a13(_0x447360,_0x16e3d4){
var _0xf4579,_0x42606a=0x0,_0x34e38f={
'height':_0x447360
};
for(_0x16e3d4=_0x16e3d4?0x1:0x0;
0x4>_0x42606a;
_0x42606a+=0x2-_0x16e3d4)_0xf4579=_0x4bd641[_0x42606a],_0x34e38f['margin'+_0xf4579]=_0x34e38f['padding'+_0xf4579]=_0x447360;
return _0x16e3d4&&(_0x34e38f['opacity']=_0x34e38f['width']=_0x447360),_0x34e38f;

}function _0x1569d5(_0x4c1caa,_0x12e8c3,_0x4bdbe9){
for(var _0x5111ec,_0x50ab30=(_0x164c88['tweeners'][_0x12e8c3]||[])['concat'](_0x164c88['tweeners']['*']),_0x393151=0x0,_0x7ad05c=_0x50ab30['length'];
_0x393151<_0x7ad05c;
_0x393151++)if(_0x5111ec=_0x50ab30[_0x393151]['call'](_0x4bdbe9,_0x12e8c3,_0x4c1caa))return _0x5111ec;

}function _0x164c88(_0x8bf6c3,_0x45d1f0,_0x420106){
var _0x355f16,_0x382d25,_0x119242=0x0,_0x20e245=_0x164c88['prefilters']['length'],_0x4ca0dc=_0x23d47c['Deferred']()['always'](function(){
delete _0x48bae4['elem'];

}),_0x48bae4=function(){
if(_0x382d25)return!0x1;
for(var _0x2ed539=_0x4a7900||_0x195db8(),_0x2ed539=Math['max'](0x0,_0x12d45b['startTime']+_0x12d45b['duration']-_0x2ed539),_0x206bfd=0x1-(_0x2ed539/_0x12d45b['duration']||0x0),_0x59385d=0x0,_0x1db8fd=_0x12d45b['tweens']['length'];
_0x59385d<_0x1db8fd;
_0x59385d++)_0x12d45b['tweens'][_0x59385d]['run'](_0x206bfd);
return _0x4ca0dc['notifyWith'](_0x8bf6c3,[_0x12d45b,_0x206bfd,_0x2ed539]),0x1>_0x206bfd&&_0x1db8fd?_0x2ed539:(_0x1db8fd||_0x4ca0dc['notifyWith'](_0x8bf6c3,[_0x12d45b,0x1,0x0]),_0x4ca0dc['resolveWith'](_0x8bf6c3,[_0x12d45b]),!0x1);

},_0x12d45b=_0x4ca0dc['promise']({
'elem':_0x8bf6c3,'props':_0x23d47c['extend']({

},_0x45d1f0),'opts':_0x23d47c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x23d47c['easing']['_default']
},_0x420106),'originalProperties':_0x45d1f0,'originalOptions':_0x420106,'startTime':_0x4a7900||_0x195db8(),'duration':_0x420106['duration'],'tweens':[],'createTween':function(_0x247283,_0x29e82e){
var _0xb27061=_0x23d47c['Tween'](_0x8bf6c3,_0x12d45b['opts'],_0x247283,_0x29e82e,_0x12d45b['opts']['specialEasing'][_0x247283]||_0x12d45b['opts']['easing']);
return _0x12d45b['tweens']['push'](_0xb27061),_0xb27061;

},'stop':function(_0x97bb0f){
var _0x2a74a7=0x0,_0x5c623a=_0x97bb0f?_0x12d45b['tweens']['length']:0x0;
if(_0x382d25)return this;
for(_0x382d25=!0x0;
_0x2a74a7<_0x5c623a;
_0x2a74a7++)_0x12d45b['tweens'][_0x2a74a7]['run'](0x1);
return _0x97bb0f?(_0x4ca0dc['notifyWith'](_0x8bf6c3,[_0x12d45b,0x1,0x0]),_0x4ca0dc['resolveWith'](_0x8bf6c3,[_0x12d45b,_0x97bb0f])):_0x4ca0dc['rejectWith'](_0x8bf6c3,[_0x12d45b,_0x97bb0f]),this;

}
});
_0x45d1f0=_0x12d45b['props'],_0x420106=_0x12d45b['opts']['specialEasing'];
var _0x1d2fba,_0x1f46e5,_0x56d0ae,_0x22f827;
for(_0x355f16 in _0x45d1f0)if(_0x1d2fba=_0x23d47c['camelCase'](_0x355f16),_0x1f46e5=_0x420106[_0x1d2fba],_0x56d0ae=_0x45d1f0[_0x355f16],Array['isArray'](_0x56d0ae)&&(_0x1f46e5=_0x56d0ae[0x1],_0x56d0ae=_0x45d1f0[_0x355f16]=_0x56d0ae[0x0]),_0x355f16!==_0x1d2fba&&(_0x45d1f0[_0x1d2fba]=_0x56d0ae,delete _0x45d1f0[_0x355f16]),_0x22f827=_0x23d47c['cssHooks'][_0x1d2fba],_0x22f827&&'expand'in _0x22f827){
for(_0x355f16 in(_0x56d0ae=_0x22f827['expand'](_0x56d0ae),delete _0x45d1f0[_0x1d2fba],_0x56d0ae))_0x355f16 in _0x45d1f0||(_0x45d1f0[_0x355f16]=_0x56d0ae[_0x355f16],_0x420106[_0x355f16]=_0x1f46e5);

}else _0x420106[_0x1d2fba]=_0x1f46e5;
for(;
_0x119242<_0x20e245;
_0x119242++)if(_0x355f16=_0x164c88['prefilters'][_0x119242]['call'](_0x12d45b,_0x8bf6c3,_0x45d1f0,_0x12d45b['opts']))return _0x23d47c['isFunction'](_0x355f16['stop'])&&(_0x23d47c['_queueHooks'](_0x12d45b['elem'],_0x12d45b['opts']['queue'])['stop']=_0x23d47c['proxy'](_0x355f16['stop'],_0x355f16)),_0x355f16;
return _0x23d47c['map'](_0x45d1f0,_0x1569d5,_0x12d45b),_0x23d47c['isFunction'](_0x12d45b['opts']['start'])&&_0x12d45b['opts']['start']['call'](_0x8bf6c3,_0x12d45b),_0x12d45b['progress'](_0x12d45b['opts']['progress'])['done'](_0x12d45b['opts']['done'],_0x12d45b['opts']['complete'])['fail'](_0x12d45b['opts']['fail'])['always'](_0x12d45b['opts']['always']),_0x23d47c['fx']['timer'](_0x23d47c['extend'](_0x48bae4,{
'elem':_0x8bf6c3,'anim':_0x12d45b,'queue':_0x12d45b['opts']['queue']
})),_0x12d45b;

}function _0x27bb52(_0x1281ea){
return(_0x1281ea['match'](_0x23c0f1)||[])['join']('\x20');

}function _0x3576be(_0x38a973){
return _0x38a973['getAttribute']&&_0x38a973['getAttribute']('class')||'';

}function _0x13e5fe(_0x3243f,_0x13fb26,_0x41bbec,_0x103d6d){
var _0x141947;
if(Array['isArray'](_0x13fb26))_0x23d47c['each'](_0x13fb26,function(_0x4551ab,_0x32716e){
_0x41bbec||_0x50f07a['test'](_0x3243f)?_0x103d6d(_0x3243f,_0x32716e):_0x13e5fe(_0x3243f+'['+('object'==typeof _0x32716e&&null!=_0x32716e?_0x4551ab:'')+']',_0x32716e,_0x41bbec,_0x103d6d);

});
else{
if(_0x41bbec||'object'!==_0x23d47c['type'](_0x13fb26))_0x103d6d(_0x3243f,_0x13fb26);
else{
for(_0x141947 in _0x13fb26)_0x13e5fe(_0x3243f+'['+_0x141947+']',_0x13fb26[_0x141947],_0x41bbec,_0x103d6d);

}
}
}function _0x4cf6e6(_0x17c9be){
return function(_0x5d29b1,_0x477c09){
'string'!=typeof _0x5d29b1&&(_0x477c09=_0x5d29b1,_0x5d29b1='*');
var _0x3b3a39,_0xcc00a5=0x0,_0x4cbc17=_0x5d29b1['toLowerCase']()['match'](_0x23c0f1)||[];
if(_0x23d47c['isFunction'](_0x477c09)){
for(;
_0x3b3a39=_0x4cbc17[_0xcc00a5++];
)'+'===_0x3b3a39[0x0]?(_0x3b3a39=_0x3b3a39['slice'](0x1)||'*',(_0x17c9be[_0x3b3a39]=_0x17c9be[_0x3b3a39]||[])['unshift'](_0x477c09)):(_0x17c9be[_0x3b3a39]=_0x17c9be[_0x3b3a39]||[])['push'](_0x477c09);

}
};

}function _0x359cd8(_0x14578c,_0x1f6635,_0x2415ca,_0x6c17e7){
function _0x5912d2(_0x29034b){
var _0x5b0776;
return _0x3470e2[_0x29034b]=!0x0,_0x23d47c['each'](_0x14578c[_0x29034b]||[],function(_0x4d29ce,_0x3fd93f){
var _0x514c3f=_0x3fd93f(_0x1f6635,_0x2415ca,_0x6c17e7);
return'string'!=typeof _0x514c3f||_0x48e388||_0x3470e2[_0x514c3f]?_0x48e388?!(_0x5b0776=_0x514c3f):void 0x0:(_0x1f6635['dataTypes']['unshift'](_0x514c3f),_0x5912d2(_0x514c3f),!0x1);

}),_0x5b0776;

}var _0x3470e2={

},_0x48e388=_0x14578c===_0x4c359f;
return _0x5912d2(_0x1f6635['dataTypes'][0x0])||!_0x3470e2['*']&&_0x5912d2('*');

}function _0x50b19e(_0x44605f,_0x4c46e2){
var _0x11144f,_0x274953,_0x5c7af8=_0x23d47c['ajaxSettings']['flatOptions']||{

};
for(_0x11144f in _0x4c46e2)void 0x0!==_0x4c46e2[_0x11144f]&&((_0x5c7af8[_0x11144f]?_0x44605f:_0x274953||(_0x274953={

}))[_0x11144f]=_0x4c46e2[_0x11144f]);
return _0x274953&&_0x23d47c['extend'](!0x0,_0x44605f,_0x274953),_0x44605f;

}var _0x4a912d=[],_0x462120=_0x550b33['document'],_0x2cea58=Object['getPrototypeOf'],_0x5000ac=_0x4a912d['slice'],_0x50c0d0=_0x4a912d['concat'],_0x61250d=_0x4a912d['push'],_0x21c3c4=_0x4a912d['indexOf'],_0x45a54d={

},_0x56ca9f=_0x45a54d['toString'],_0x3c2a22=_0x45a54d['hasOwnProperty'],_0xdf7e3c=_0x3c2a22['toString'],_0x35ca86=_0xdf7e3c['call'](Object),_0x4893db={

},_0x23d47c=function(_0xb7e80c,_0x1c06c1){
return new _0x23d47c['fn']['init'](_0xb7e80c,_0x1c06c1);

},_0x196b1c=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2723a6=/^-ms-/,_0x271599=/-([a-z])/g,_0x30efa8=function(_0x14076b,_0x4dfcce){
return _0x4dfcce['toUpperCase']();

};
_0x23d47c['fn']=_0x23d47c['prototype']={
'jquery':'3.2.1','constructor':_0x23d47c,'length':0x0,'toArray':function(){
return _0x5000ac['call'](this);

},'get':function(_0x46ab79){
return null==_0x46ab79?_0x5000ac['call'](this):0x0>_0x46ab79?this[_0x46ab79+this['length']]:this[_0x46ab79];

},'pushStack':function(_0x1fea9b){
return _0x1fea9b=_0x23d47c['merge'](this['constructor'](),_0x1fea9b),(_0x1fea9b['prevObject']=this,_0x1fea9b);

},'each':function(_0x57a289){
return _0x23d47c['each'](this,_0x57a289);

},'map':function(_0x3791ba){
return this['pushStack'](_0x23d47c['map'](this,function(_0x37ef3b,_0x1c9d9a){
return _0x3791ba['call'](_0x37ef3b,_0x1c9d9a,_0x37ef3b);

}));

},'slice':function(){
return this['pushStack'](_0x5000ac['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x52ed8d){
var _0x2014f7=this['length'];
return _0x52ed8d=+_0x52ed8d+(0x0>_0x52ed8d?_0x2014f7:0x0),this['pushStack'](0x0<=_0x52ed8d&&_0x52ed8d<_0x2014f7?[this[_0x52ed8d]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x61250d,'sort':_0x4a912d['sort'],'splice':_0x4a912d['splice']
},_0x23d47c['extend']=_0x23d47c['fn']['extend']=function(){
var _0x51ceea,_0xff8893,_0xeaaea4,_0x53225c,_0x2b8dfd,_0x12103a,_0x254a71=arguments[0x0]||{

},_0x51ec4e=0x1,_0x426021=arguments['length'],_0x2f0e90=!0x1;
'boolean'==typeof _0x254a71&&(_0x2f0e90=_0x254a71,_0x254a71=arguments[_0x51ec4e]||{

},_0x51ec4e++),'object'==typeof _0x254a71||_0x23d47c['isFunction'](_0x254a71)||(_0x254a71={

});
for(_0x51ec4e===_0x426021&&(_0x254a71=this,_0x51ec4e--);
_0x51ec4e<_0x426021;
_0x51ec4e++)if(null!=(_0x51ceea=arguments[_0x51ec4e])){
for(_0xff8893 in _0x51ceea)_0xeaaea4=_0x254a71[_0xff8893],_0x53225c=_0x51ceea[_0xff8893],_0x254a71!==_0x53225c&&(_0x2f0e90&&_0x53225c&&(_0x23d47c['isPlainObject'](_0x53225c)||(_0x2b8dfd=Array['isArray'](_0x53225c)))?(_0x2b8dfd?(_0x2b8dfd=!0x1,_0x12103a=_0xeaaea4&&Array['isArray'](_0xeaaea4)?_0xeaaea4:[]):_0x12103a=_0xeaaea4&&_0x23d47c['isPlainObject'](_0xeaaea4)?_0xeaaea4:{

},_0x254a71[_0xff8893]=_0x23d47c['extend'](_0x2f0e90,_0x12103a,_0x53225c)):void 0x0!==_0x53225c&&(_0x254a71[_0xff8893]=_0x53225c));

}return _0x254a71;

},_0x23d47c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x51baf7){
throw Error(_0x51baf7);

},'noop':function(){

},'isFunction':function(_0xe99617){
return'function'===_0x23d47c['type'](_0xe99617);

},'isWindow':function(_0x25977b){
return null!=_0x25977b&&_0x25977b===_0x25977b['window'];

},'isNumeric':function(_0x37abf0){
var _0x38bbda=_0x23d47c['type'](_0x37abf0);
return('number'===_0x38bbda||'string'===_0x38bbda)&&!isNaN(_0x37abf0-parseFloat(_0x37abf0));

},'isPlainObject':function(_0x403086){
var _0x4e4381,_0x3f3b1a;
return!(!_0x403086||'[object\x20Object]'!==_0x56ca9f['call'](_0x403086))&&(!(_0x4e4381=_0x2cea58(_0x403086))||(_0x3f3b1a=_0x3c2a22['call'](_0x4e4381,'constructor')&&_0x4e4381['constructor'],'function'==typeof _0x3f3b1a&&_0xdf7e3c['call'](_0x3f3b1a)===_0x35ca86));

},'isEmptyObject':function(_0x452550){
for(var _0x22c02c in _0x452550)return!0x1;
return!0x0;

},'type':function(_0x4436e2){
return null==_0x4436e2?_0x4436e2+'':'object'==typeof _0x4436e2||'function'==typeof _0x4436e2?_0x45a54d[_0x56ca9f['call'](_0x4436e2)]||'object':typeof _0x4436e2;

},'globalEval':function(_0xe6b1b4){
_0x459d5b(_0xe6b1b4);

},'camelCase':function(_0x12ac83){
return _0x12ac83['replace'](_0x2723a6,'ms-')['replace'](_0x271599,_0x30efa8);

},'each':function(_0x3cbe50,_0x4f9bc1){
var _0x464761,_0xdd991d=0x0;
if(_0x45836d(_0x3cbe50)){
for(_0x464761=_0x3cbe50['length'];
_0xdd991d<_0x464761&&!0x1!==_0x4f9bc1['call'](_0x3cbe50[_0xdd991d],_0xdd991d,_0x3cbe50[_0xdd991d]);
_0xdd991d++);

}else{
for(_0xdd991d in _0x3cbe50)if(!0x1===_0x4f9bc1['call'](_0x3cbe50[_0xdd991d],_0xdd991d,_0x3cbe50[_0xdd991d]))break;

}return _0x3cbe50;

},'trim':function(_0x218116){
return null==_0x218116?'':(_0x218116+'')['replace'](_0x196b1c,'');

},'makeArray':function(_0x901893,_0x1c3b7a){
var _0x5efdbf=_0x1c3b7a||[];
return null!=_0x901893&&(_0x45836d(Object(_0x901893))?_0x23d47c['merge'](_0x5efdbf,'string'==typeof _0x901893?[_0x901893]:_0x901893):_0x61250d['call'](_0x5efdbf,_0x901893)),_0x5efdbf;

},'inArray':function(_0x50ccdd,_0x344490,_0x54e6b0){
return null==_0x344490?-0x1:_0x21c3c4['call'](_0x344490,_0x50ccdd,_0x54e6b0);

},'merge':function(_0x2098e8,_0x18ccb6){
for(var _0x5b1ab9=+_0x18ccb6['length'],_0x5b18fa=0x0,_0x4436a8=_0x2098e8['length'];
_0x5b18fa<_0x5b1ab9;
_0x5b18fa++)_0x2098e8[_0x4436a8++]=_0x18ccb6[_0x5b18fa];
return _0x2098e8['length']=_0x4436a8,_0x2098e8;

},'grep':function(_0x15578b,_0x4e3e58,_0x46913b){
for(var _0x1811fe=[],_0x507bdd=0x0,_0xd5c22=_0x15578b['length'],_0x248e0d=!_0x46913b;
_0x507bdd<_0xd5c22;
_0x507bdd++)_0x46913b=!_0x4e3e58(_0x15578b[_0x507bdd],_0x507bdd),_0x46913b!==_0x248e0d&&_0x1811fe['push'](_0x15578b[_0x507bdd]);
return _0x1811fe;

},'map':function(_0x522a7a,_0x24de6e,_0x18f07b){
var _0xfdbebc,_0x335fc8,_0x3b17f7=0x0,_0x1c0f35=[];
if(_0x45836d(_0x522a7a)){
for(_0xfdbebc=_0x522a7a['length'];
_0x3b17f7<_0xfdbebc;
_0x3b17f7++)_0x335fc8=_0x24de6e(_0x522a7a[_0x3b17f7],_0x3b17f7,_0x18f07b),null!=_0x335fc8&&_0x1c0f35['push'](_0x335fc8);

}else{
for(_0x3b17f7 in _0x522a7a)_0x335fc8=_0x24de6e(_0x522a7a[_0x3b17f7],_0x3b17f7,_0x18f07b),null!=_0x335fc8&&_0x1c0f35['push'](_0x335fc8);

}return _0x50c0d0['apply']([],_0x1c0f35);

},'guid':0x1,'proxy':function(_0x2fcc08,_0x4ebbc9){
var _0x1f782e,_0x511334,_0xd57067;
if('string'==typeof _0x4ebbc9&&(_0x1f782e=_0x2fcc08[_0x4ebbc9],_0x4ebbc9=_0x2fcc08,_0x2fcc08=_0x1f782e),_0x23d47c['isFunction'](_0x2fcc08))return _0x511334=_0x5000ac['call'](arguments,0x2),_0xd57067=function(){
return _0x2fcc08['apply'](_0x4ebbc9||this,_0x511334['concat'](_0x5000ac['call'](arguments)));

},_0xd57067['guid']=_0x2fcc08['guid']=_0x2fcc08['guid']||_0x23d47c['guid']++,_0xd57067;

},'now':Date['now'],'support':_0x4893db
}),'function'==typeof Symbol&&(_0x23d47c['fn'][Symbol['iterator']]=_0x4a912d[Symbol['iterator']]),_0x23d47c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x16d9ef,_0x67e1fe){
_0x45a54d['[object\x20'+_0x67e1fe+']']=_0x67e1fe['toLowerCase']();

});
var _0x59ff5c,_0x3c785f=_0x550b33,_0x2a18bb=function(_0x4ee69d,_0x2a08c8,_0x5cca51,_0x195521){
var _0x349093,_0x35a94d,_0x21a6d2,_0x395958,_0xfeea5b,_0x5ac1ed=_0x2a08c8&&_0x2a08c8['ownerDocument'],_0x5b403d=_0x2a08c8?_0x2a08c8['nodeType']:0x9;
if(_0x5cca51=_0x5cca51||[],'string'!=typeof _0x4ee69d||!_0x4ee69d||0x1!==_0x5b403d&&0x9!==_0x5b403d&&0xb!==_0x5b403d)return _0x5cca51;
if(!_0x195521&&((_0x2a08c8?_0x2a08c8['ownerDocument']||_0x2a08c8:_0x11b27a)!==_0x28440b&&_0x5756e4(_0x2a08c8),_0x2a08c8=_0x2a08c8||_0x28440b,_0x213ab2)){
if(0xb!==_0x5b403d&&(_0x395958=_0x5a8ae9['exec'](_0x4ee69d))){
if(_0x349093=_0x395958[0x1]){
if(0x9===_0x5b403d){
if(!(_0x35a94d=_0x2a08c8['getElementById'](_0x349093)))return _0x5cca51;
if(_0x35a94d['id']===_0x349093)return _0x5cca51['push'](_0x35a94d),_0x5cca51;

}else{
if(_0x5ac1ed&&(_0x35a94d=_0x5ac1ed['getElementById'](_0x349093))&&_0x125555(_0x2a08c8,_0x35a94d)&&_0x35a94d['id']===_0x349093)return _0x5cca51['push'](_0x35a94d),_0x5cca51;

}
}else{
if(_0x395958[0x2])return _0x52d76c['apply'](_0x5cca51,_0x2a08c8['getElementsByTagName'](_0x4ee69d)),_0x5cca51;
if((_0x349093=_0x395958[0x3])&&_0x5aa7b9['getElementsByClassName']&&_0x2a08c8['getElementsByClassName'])return _0x52d76c['apply'](_0x5cca51,_0x2a08c8['getElementsByClassName'](_0x349093)),_0x5cca51;

}
}if(_0x5aa7b9['qsa']&&!_0x15aa58[_0x4ee69d+'\x20']&&(!_0x23f81d||!_0x23f81d['test'](_0x4ee69d))){
if(0x1!==_0x5b403d)_0x5ac1ed=_0x2a08c8,_0xfeea5b=_0x4ee69d;
else{
if('object'!==_0x2a08c8['nodeName']['toLowerCase']()){
(_0x21a6d2=_0x2a08c8['getAttribute']('id'))?_0x21a6d2=_0x21a6d2['replace'](_0x253d0a,_0x5d17db):_0x2a08c8['setAttribute']('id',_0x21a6d2=_0x237fce),_0x35a94d=_0x3aa2f5(_0x4ee69d);
for(_0x349093=_0x35a94d['length'];
_0x349093--;
)_0x35a94d[_0x349093]='#'+_0x21a6d2+'\x20'+_0x143f05(_0x35a94d[_0x349093]);
_0xfeea5b=_0x35a94d['join'](','),_0x5ac1ed=_0x53c137['test'](_0x4ee69d)&&_0x280f11(_0x2a08c8['parentNode'])||_0x2a08c8;

}
}if(_0xfeea5b)try{
return _0x52d76c['apply'](_0x5cca51,_0x5ac1ed['querySelectorAll'](_0xfeea5b)),_0x5cca51;

}catch(_0x1f4de8){

}finally{
_0x21a6d2===_0x237fce&&_0x2a08c8['removeAttribute']('id');

}
}
}return _0x58267e(_0x4ee69d['replace'](_0x3061cf,'$1'),_0x2a08c8,_0x5cca51,_0x195521);

},_0x2cfa5f=function(){
function _0x25c6da(_0x4df54d,_0x40bd01){
return _0x5d5e8e['push'](_0x4df54d+'\x20')>_0x2ba06f['cacheLength']&&delete _0x25c6da[_0x5d5e8e['shift']()],_0x25c6da[_0x4df54d+'\x20']=_0x40bd01;

}var _0x5d5e8e=[];
return _0x25c6da;

},_0x4f5895=function(_0x1914b3){
return _0x1914b3[_0x237fce]=!0x0,_0x1914b3;

},_0xbfaeab=function(_0xf6d8e7){
var _0x1e7f18=_0x28440b['createElement']('fieldset');
try{
return!!_0xf6d8e7(_0x1e7f18);

}catch(_0x53b45f){
return!0x1;

}finally{
_0x1e7f18['parentNode']&&_0x1e7f18['parentNode']['removeChild'](_0x1e7f18);

}
},_0x1923f2=function(_0x57e4fb,_0x3a0ef9){
for(var _0x1280e0=_0x57e4fb['split']('|'),_0x370a40=_0x1280e0['length'];
_0x370a40--;
)_0x2ba06f['attrHandle'][_0x1280e0[_0x370a40]]=_0x3a0ef9;

},_0x19de3b=function(_0x1f98d0,_0x4ca5cf){
var _0xae9258=_0x4ca5cf&&_0x1f98d0,_0xa00285=_0xae9258&&0x1===_0x1f98d0['nodeType']&&0x1===_0x4ca5cf['nodeType']&&_0x1f98d0['sourceIndex']-_0x4ca5cf['sourceIndex'];
if(_0xa00285)return _0xa00285;
if(_0xae9258){
for(;
_0xae9258=_0xae9258['nextSibling'];
)if(_0xae9258===_0x4ca5cf)return-0x1;

}return _0x1f98d0?0x1:-0x1;

},_0x8c3506=function(_0x113384){
return function(_0x576c56){
return'input'===_0x576c56['nodeName']['toLowerCase']()&&_0x576c56['type']===_0x113384;

};

},_0x1b8a7a=function(_0x20d294){
return function(_0x5ef2c2){
var _0x1b653f=_0x5ef2c2['nodeName']['toLowerCase']();
return('input'===_0x1b653f||'button'===_0x1b653f)&&_0x5ef2c2['type']===_0x20d294;

};

},_0x528c65=function(_0x513fe9){
return function(_0x19d808){
return'form'in _0x19d808?_0x19d808['parentNode']&&!0x1===_0x19d808['disabled']?'label'in _0x19d808?'label'in _0x19d808['parentNode']?_0x19d808['parentNode']['disabled']===_0x513fe9:_0x19d808['disabled']===_0x513fe9:_0x19d808['isDisabled']===_0x513fe9||_0x19d808['isDisabled']!==!_0x513fe9&&_0x2cc960(_0x19d808)===_0x513fe9:_0x19d808['disabled']===_0x513fe9:'label'in _0x19d808&&_0x19d808['disabled']===_0x513fe9;

};

},_0x1a7584=function(_0x37b932){
return _0x4f5895(function(_0x550ea1){
return _0x550ea1=+_0x550ea1,_0x4f5895(function(_0x265b0d,_0x1c96e8){
for(var _0x8d27d8,_0x16aaa6=_0x37b932([],_0x265b0d['length'],_0x550ea1),_0x35df86=_0x16aaa6['length'];
_0x35df86--;
)_0x265b0d[_0x8d27d8=_0x16aaa6[_0x35df86]]&&(_0x265b0d[_0x8d27d8]=!(_0x1c96e8[_0x8d27d8]=_0x265b0d[_0x8d27d8]));

});

});

},_0x280f11=function(_0x496fd0){
return _0x496fd0&&'undefined'!=typeof _0x496fd0['getElementsByTagName']&&_0x496fd0;

},_0x1b6ec6=function(){

},_0x143f05=function(_0x41c03b){
for(var _0x4dc21c=0x0,_0x255d62=_0x41c03b['length'],_0x348f1e='';
_0x4dc21c<_0x255d62;
_0x4dc21c++)_0x348f1e+=_0x41c03b[_0x4dc21c]['value'];
return _0x348f1e;

},_0x22f75f=function(_0x5612e7,_0x729afc,_0xfb0b4d){
var _0x445edf=_0x729afc['dir'],_0x4149f9=_0x729afc['next'],_0x14ab0e=_0x4149f9||_0x445edf,_0xd03866=_0xfb0b4d&&'parentNode'===_0x14ab0e,_0x33ae4a=_0x3ee8bc++;
return _0x729afc['first']?function(_0x2e5bfe,_0x25266f,_0x4b540d){
for(;
_0x2e5bfe=_0x2e5bfe[_0x445edf];
)if(0x1===_0x2e5bfe['nodeType']||_0xd03866)return _0x5612e7(_0x2e5bfe,_0x25266f,_0x4b540d);
return!0x1;

}:function(_0x473b59,_0x217090,_0x245673){
var _0x38a746,_0x18e1ca,_0x4002ea,_0x5cf20b=[_0x51e1f3,_0x33ae4a];
if(_0x245673)for(;
_0x473b59=_0x473b59[_0x445edf];
){
if((0x1===_0x473b59['nodeType']||_0xd03866)&&_0x5612e7(_0x473b59,_0x217090,_0x245673))return!0x0;

}else{
for(;
_0x473b59=_0x473b59[_0x445edf];
)if(0x1===_0x473b59['nodeType']||_0xd03866){
if(_0x4002ea=_0x473b59[_0x237fce]||(_0x473b59[_0x237fce]={

}),_0x18e1ca=_0x4002ea[_0x473b59['uniqueID']]||(_0x4002ea[_0x473b59['uniqueID']]={

}),_0x4149f9&&_0x4149f9===_0x473b59['nodeName']['toLowerCase']())_0x473b59=_0x473b59[_0x445edf]||_0x473b59;
else{
if((_0x38a746=_0x18e1ca[_0x14ab0e])&&_0x38a746[0x0]===_0x51e1f3&&_0x38a746[0x1]===_0x33ae4a)return _0x5cf20b[0x2]=_0x38a746[0x2];
if(_0x18e1ca[_0x14ab0e]=_0x5cf20b,_0x5cf20b[0x2]=_0x5612e7(_0x473b59,_0x217090,_0x245673))return!0x0;

}
}
}return!0x1;

};

},_0x38bba6=function(_0x416956){
return 0x1<_0x416956['length']?function(_0x32a20b,_0x4b1a8b,_0x5d8bad){
for(var _0x3c49f4=_0x416956['length'];
_0x3c49f4--;
)if(!_0x416956[_0x3c49f4](_0x32a20b,_0x4b1a8b,_0x5d8bad))return!0x1;
return!0x0;

}:_0x416956[0x0];

},_0x150c87=function(_0x5289d6,_0xf8bb54,_0x5acf1d,_0x8856bd,_0x49b5da){
for(var _0x357648,_0x490d9d=[],_0x4fb2d1=0x0,_0x4a887f=_0x5289d6['length'],_0x4a39f1=null!=_0xf8bb54;
_0x4fb2d1<_0x4a887f;
_0x4fb2d1++)(_0x357648=_0x5289d6[_0x4fb2d1])&&(_0x5acf1d&&!_0x5acf1d(_0x357648,_0x8856bd,_0x49b5da)||(_0x490d9d['push'](_0x357648),_0x4a39f1&&_0xf8bb54['push'](_0x4fb2d1)));
return _0x490d9d;

},_0x28b83f=function(_0x296176,_0x43bac7,_0xbb7354,_0x1d0e76,_0xcd2e4,_0x51c753){
return _0x1d0e76&&!_0x1d0e76[_0x237fce]&&(_0x1d0e76=_0x28b83f(_0x1d0e76)),_0xcd2e4&&!_0xcd2e4[_0x237fce]&&(_0xcd2e4=_0x28b83f(_0xcd2e4,_0x51c753)),_0x4f5895(function(_0x2bd677,_0x59f420,_0x578b42,_0x3c6a5d){
var _0x1aff53,_0x43d122,_0x54b2e4=[],_0x255204=[],_0xba49c8=_0x59f420['length'],_0x5a343c;
if(!(_0x5a343c=_0x2bd677)){
_0x5a343c=_0x43bac7||'*';
for(var _0x53e96f=_0x578b42['nodeType']?[_0x578b42]:_0x578b42,_0x53318c=[],_0x1ac9b2=0x0,_0x303e23=_0x53e96f['length'];
_0x1ac9b2<_0x303e23;
_0x1ac9b2++)_0x2a18bb(_0x5a343c,_0x53e96f[_0x1ac9b2],_0x53318c);
_0x5a343c=_0x53318c;

}_0x5a343c=!_0x296176||!_0x2bd677&&_0x43bac7?_0x5a343c:_0x150c87(_0x5a343c,_0x54b2e4,_0x296176,_0x578b42,_0x3c6a5d),_0x53e96f=_0xbb7354?_0xcd2e4||(_0x2bd677?_0x296176:_0xba49c8||_0x1d0e76)?[]:_0x59f420:_0x5a343c;
if(_0xbb7354&&_0xbb7354(_0x5a343c,_0x53e96f,_0x578b42,_0x3c6a5d),_0x1d0e76){
_0x1aff53=_0x150c87(_0x53e96f,_0x255204),_0x1d0e76(_0x1aff53,[],_0x578b42,_0x3c6a5d);
for(_0x578b42=_0x1aff53['length'];
_0x578b42--;
)(_0x43d122=_0x1aff53[_0x578b42])&&(_0x53e96f[_0x255204[_0x578b42]]=!(_0x5a343c[_0x255204[_0x578b42]]=_0x43d122));

}if(_0x2bd677){
if(_0xcd2e4||_0x296176){
if(_0xcd2e4){
_0x1aff53=[];
for(_0x578b42=_0x53e96f['length'];
_0x578b42--;
)(_0x43d122=_0x53e96f[_0x578b42])&&_0x1aff53['push'](_0x5a343c[_0x578b42]=_0x43d122);
_0xcd2e4(null,_0x53e96f=[],_0x1aff53,_0x3c6a5d);

}for(_0x578b42=_0x53e96f['length'];
_0x578b42--;
)(_0x43d122=_0x53e96f[_0x578b42])&&-0x1<(_0x1aff53=_0xcd2e4?_0x229d7b(_0x2bd677,_0x43d122):_0x54b2e4[_0x578b42])&&(_0x2bd677[_0x1aff53]=!(_0x59f420[_0x1aff53]=_0x43d122));

}
}else _0x53e96f=_0x150c87(_0x53e96f===_0x59f420?_0x53e96f['splice'](_0xba49c8,_0x53e96f['length']):_0x53e96f),_0xcd2e4?_0xcd2e4(null,_0x59f420,_0x53e96f,_0x3c6a5d):_0x52d76c['apply'](_0x59f420,_0x53e96f);

});

},_0x2858c1=function(_0xe4eeb4){
var _0x59db55,_0x33b2a8,_0x58cda4,_0x3096c1=_0xe4eeb4['length'],_0x4b03c0=_0x2ba06f['relative'][_0xe4eeb4[0x0]['type']];
_0x33b2a8=_0x4b03c0||_0x2ba06f['relative']['\x20'];
for(var _0x5df438=_0x4b03c0?0x1:0x0,_0x33fb22=_0x22f75f(function(_0x1ee6b5){
return _0x1ee6b5===_0x59db55;

},_0x33b2a8,!0x0),_0x369ab4=_0x22f75f(function(_0x47df8d){
return-0x1<_0x229d7b(_0x59db55,_0x47df8d);

},_0x33b2a8,!0x0),_0x5ac019=[function(_0x49fb0f,_0x575606,_0x4aab32){
return _0x49fb0f=!_0x4b03c0&&(_0x4aab32||_0x575606!==_0xb04e4f)||((_0x59db55=_0x575606)['nodeType']?_0x33fb22(_0x49fb0f,_0x575606,_0x4aab32):_0x369ab4(_0x49fb0f,_0x575606,_0x4aab32)),(_0x59db55=null,_0x49fb0f);

}];
_0x5df438<_0x3096c1;
_0x5df438++)if(_0x33b2a8=_0x2ba06f['relative'][_0xe4eeb4[_0x5df438]['type']])_0x5ac019=[_0x22f75f(_0x38bba6(_0x5ac019),_0x33b2a8)];
else{
if(_0x33b2a8=_0x2ba06f['filter'][_0xe4eeb4[_0x5df438]['type']]['apply'](null,_0xe4eeb4[_0x5df438]['matches']),_0x33b2a8[_0x237fce]){
for(_0x58cda4=++_0x5df438;
_0x58cda4<_0x3096c1&&!_0x2ba06f['relative'][_0xe4eeb4[_0x58cda4]['type']];
_0x58cda4++);
return _0x28b83f(0x1<_0x5df438&&_0x38bba6(_0x5ac019),0x1<_0x5df438&&_0x143f05(_0xe4eeb4['slice'](0x0,_0x5df438-0x1)['concat']({
'value':'\x20'===_0xe4eeb4[_0x5df438-0x2]['type']?'*':''
}))['replace'](_0x3061cf,'$1'),_0x33b2a8,_0x5df438<_0x58cda4&&_0x2858c1(_0xe4eeb4['slice'](_0x5df438,_0x58cda4)),_0x58cda4<_0x3096c1&&_0x2858c1(_0xe4eeb4=_0xe4eeb4['slice'](_0x58cda4)),_0x58cda4<_0x3096c1&&_0x143f05(_0xe4eeb4));

}_0x5ac019['push'](_0x33b2a8);

}return _0x38bba6(_0x5ac019);

},_0xced72e,_0x5aa7b9,_0x2ba06f,_0x1738ee,_0xabd225,_0x3aa2f5,_0x4cf3fd,_0x58267e,_0xb04e4f,_0x2e55f1,_0x285226,_0x5756e4,_0x28440b,_0xab2cdb,_0x213ab2,_0x23f81d,_0x3c182a,_0x23956e,_0x125555,_0x237fce='sizzle'+0x1*new Date(),_0x11b27a=_0x3c785f['document'],_0x51e1f3=0x0,_0x3ee8bc=0x0,_0x3a7e59=_0x2cfa5f(),_0x29f9e7=_0x2cfa5f(),_0x15aa58=_0x2cfa5f(),_0x42c8f0=function(_0x522539,_0x5112bf){
return _0x522539===_0x5112bf&&(_0x285226=!0x0),0x0;

},_0x2a6bc3={

}['hasOwnProperty'],_0x66adc6=[],_0x50ba8e=_0x66adc6['pop'],_0x3145e3=_0x66adc6['push'],_0x52d76c=_0x66adc6['push'],_0x56e615=_0x66adc6['slice'],_0x229d7b=function(_0x231bc7,_0x5c07a6){
for(var _0xb9c64f=0x0,_0x464ba0=_0x231bc7['length'];
_0xb9c64f<_0x464ba0;
_0xb9c64f++)if(_0x231bc7[_0xb9c64f]===_0x5c07a6)return _0xb9c64f;
return-0x1;

},_0x2a9b2f=/[\x20\t\r\n\f]+/g,_0x3061cf=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x91ecf1=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x28f279=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x4a2941=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x410030=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x55c4fd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x33a40e={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x23bf81=/^(?:input|select|textarea|button)$/i,_0x3cff93=/^h\d$/i,_0x204708=/^[^{
]+\{
\s*\[native \w/,_0x5a8ae9=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x53c137=/[+~]/,_0x53dc02=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x37bc5d=function(_0x131110,_0x1803ff,_0x356321){
return _0x131110='0x'+_0x1803ff-0x10000,_0x131110!==_0x131110||_0x356321?_0x1803ff:0x0>_0x131110?String['fromCharCode'](_0x131110+0x10000):String['fromCharCode'](_0x131110>>0xa|0xd800,0x3ff&_0x131110|0xdc00);

},_0x253d0a=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5d17db=function(_0x3825cc,_0x4b4591){
return _0x4b4591?'\x00'===_0x3825cc?'�':_0x3825cc['slice'](0x0,-0x1)+'\x5c'+_0x3825cc['charCodeAt'](_0x3825cc['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3825cc;

},_0x56b4c2=function(){
_0x5756e4();

},_0x2cc960=_0x22f75f(function(_0x18de5b){
return!0x0===_0x18de5b['disabled']&&('form'in _0x18de5b||'label'in _0x18de5b);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x52d76c['apply'](_0x66adc6=_0x56e615['call'](_0x11b27a['childNodes']),_0x11b27a['childNodes']),_0x66adc6[_0x11b27a['childNodes']['length']]['nodeType'];

}catch(_0x18d0c2){
_0x52d76c={
'apply':_0x66adc6['length']?function(_0x46e9b9,_0x1fa142){
_0x3145e3['apply'](_0x46e9b9,_0x56e615['call'](_0x1fa142));

}:function(_0x18c23c,_0x32a3ee){
for(var _0xeb93cd=_0x18c23c['length'],_0x3ced30=0x0;
_0x18c23c[_0xeb93cd++]=_0x32a3ee[_0x3ced30++];
);
_0x18c23c['length']=_0xeb93cd-0x1;

}
};

}_0x5aa7b9=_0x2a18bb['support']={

},_0xabd225=_0x2a18bb['isXML']=function(_0x4081c0){
return _0x4081c0=_0x4081c0&&(_0x4081c0['ownerDocument']||_0x4081c0)['documentElement'],!!_0x4081c0&&'HTML'!==_0x4081c0['nodeName'];

},_0x5756e4=_0x2a18bb['setDocument']=function(_0x950ff8){
var _0x37eaab,_0x481b39;
return _0x950ff8=_0x950ff8?_0x950ff8['ownerDocument']||_0x950ff8:_0x11b27a,_0x950ff8!==_0x28440b&&0x9===_0x950ff8['nodeType']&&_0x950ff8['documentElement']?(_0x28440b=_0x950ff8,_0xab2cdb=_0x28440b['documentElement'],_0x213ab2=!_0xabd225(_0x28440b),_0x11b27a!==_0x28440b&&(_0x481b39=_0x28440b['defaultView'])&&_0x481b39['top']!==_0x481b39&&(_0x481b39['addEventListener']?_0x481b39['addEventListener']('unload',_0x56b4c2,!0x1):_0x481b39['attachEvent']&&_0x481b39['attachEvent']('onunload',_0x56b4c2)),_0x5aa7b9['attributes']=_0xbfaeab(function(_0xc193d6){
return _0xc193d6['className']='i',!_0xc193d6['getAttribute']('className');

}),_0x5aa7b9['getElementsByTagName']=_0xbfaeab(function(_0x339f6a){
return _0x339f6a['appendChild'](_0x28440b['createComment']('')),!_0x339f6a['getElementsByTagName']('*')['length'];

}),_0x5aa7b9['getElementsByClassName']=_0x204708['test'](_0x28440b['getElementsByClassName']),_0x5aa7b9['getById']=_0xbfaeab(function(_0x2790a9){
return _0xab2cdb['appendChild'](_0x2790a9)['id']=_0x237fce,!_0x28440b['getElementsByName']||!_0x28440b['getElementsByName'](_0x237fce)['length'];

}),_0x5aa7b9['getById']?(_0x2ba06f['filter']['ID']=function(_0x535b21){
var _0x7fea6c=_0x535b21['replace'](_0x53dc02,_0x37bc5d);
return function(_0x136e55){
return _0x136e55['getAttribute']('id')===_0x7fea6c;

};

},_0x2ba06f['find']['ID']=function(_0x26a300,_0x5302bb){
if('undefined'!=typeof _0x5302bb['getElementById']&&_0x213ab2){
var _0x4e2872=_0x5302bb['getElementById'](_0x26a300);
return _0x4e2872?[_0x4e2872]:[];

}
}):(_0x2ba06f['filter']['ID']=function(_0x581753){
var _0x103009=_0x581753['replace'](_0x53dc02,_0x37bc5d);
return function(_0x5e2752){
return(_0x5e2752='undefined'!=typeof _0x5e2752['getAttributeNode']&&_0x5e2752['getAttributeNode']('id'))&&_0x5e2752['value']===_0x103009;

};

},_0x2ba06f['find']['ID']=function(_0x4c6267,_0x43660e){
if('undefined'!=typeof _0x43660e['getElementById']&&_0x213ab2){
var _0x169ee1,_0x312c1b,_0x451ee3,_0xc1a2e=_0x43660e['getElementById'](_0x4c6267);
if(_0xc1a2e){
if(_0x169ee1=_0xc1a2e['getAttributeNode']('id'),_0x169ee1&&_0x169ee1['value']===_0x4c6267)return[_0xc1a2e];
_0x451ee3=_0x43660e['getElementsByName'](_0x4c6267);
for(_0x312c1b=0x0;
_0xc1a2e=_0x451ee3[_0x312c1b++];
)if(_0x169ee1=_0xc1a2e['getAttributeNode']('id'),_0x169ee1&&_0x169ee1['value']===_0x4c6267)return[_0xc1a2e];

}return[];

}
}),_0x2ba06f['find']['TAG']=_0x5aa7b9['getElementsByTagName']?function(_0x558bc1,_0x55b89c){
return'undefined'!=typeof _0x55b89c['getElementsByTagName']?_0x55b89c['getElementsByTagName'](_0x558bc1):_0x5aa7b9['qsa']?_0x55b89c['querySelectorAll'](_0x558bc1):void 0x0;

}:function(_0x1ac96b,_0x3fc654){
var _0xeb44cd,_0x105eb6=[],_0x48b870=0x0,_0x542c0d=_0x3fc654['getElementsByTagName'](_0x1ac96b);
if('*'===_0x1ac96b){
for(;
_0xeb44cd=_0x542c0d[_0x48b870++];
)0x1===_0xeb44cd['nodeType']&&_0x105eb6['push'](_0xeb44cd);
return _0x105eb6;

}return _0x542c0d;

},_0x2ba06f['find']['CLASS']=_0x5aa7b9['getElementsByClassName']&&function(_0x5f3ced,_0x537491){
if('undefined'!=typeof _0x537491['getElementsByClassName']&&_0x213ab2)return _0x537491['getElementsByClassName'](_0x5f3ced);

},_0x3c182a=[],_0x23f81d=[],(_0x5aa7b9['qsa']=_0x204708['test'](_0x28440b['querySelectorAll']))&&(_0xbfaeab(function(_0x1f1e2b){
_0xab2cdb['appendChild'](_0x1f1e2b)['innerHTML']='<a\x20id=\x27'+_0x237fce+'\x27></a><select\x20id=\x27'+_0x237fce+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x1f1e2b['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x23f81d['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x1f1e2b['querySelectorAll']('[selected]')['length']||_0x23f81d['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x1f1e2b['querySelectorAll']('[id~='+_0x237fce+'-]')['length']||_0x23f81d['push']('~='),_0x1f1e2b['querySelectorAll'](':checked')['length']||_0x23f81d['push'](':checked'),_0x1f1e2b['querySelectorAll']('a#'+_0x237fce+'+*')['length']||_0x23f81d['push']('.#.+[+~]');

}),_0xbfaeab(function(_0x5a4674){
_0x5a4674['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4a9487=_0x28440b['createElement']('input');
_0x4a9487['setAttribute']('type','hidden'),_0x5a4674['appendChild'](_0x4a9487)['setAttribute']('name','D'),_0x5a4674['querySelectorAll']('[name=d]')['length']&&_0x23f81d['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x5a4674['querySelectorAll'](':enabled')['length']&&_0x23f81d['push'](':enabled',':disabled'),_0xab2cdb['appendChild'](_0x5a4674)['disabled']=!0x0,0x2!==_0x5a4674['querySelectorAll'](':disabled')['length']&&_0x23f81d['push'](':enabled',':disabled'),_0x5a4674['querySelectorAll']('*,:x'),_0x23f81d['push'](',.*:');

})),(_0x5aa7b9['matchesSelector']=_0x204708['test'](_0x23956e=_0xab2cdb['matches']||_0xab2cdb['webkitMatchesSelector']||_0xab2cdb['mozMatchesSelector']||_0xab2cdb['oMatchesSelector']||_0xab2cdb['msMatchesSelector']))&&_0xbfaeab(function(_0x4de8af){
_0x5aa7b9['disconnectedMatch']=_0x23956e['call'](_0x4de8af,'*'),_0x23956e['call'](_0x4de8af,'[s!=\x27\x27]:x'),_0x3c182a['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x23f81d=_0x23f81d['length']&&RegExp(_0x23f81d['join']('|')),_0x3c182a=_0x3c182a['length']&&RegExp(_0x3c182a['join']('|')),_0x37eaab=_0x204708['test'](_0xab2cdb['compareDocumentPosition']),_0x125555=_0x37eaab||_0x204708['test'](_0xab2cdb['contains'])?function(_0x912699,_0x58810){
var _0x59b423=0x9===_0x912699['nodeType']?_0x912699['documentElement']:_0x912699,_0x4357d9=_0x58810&&_0x58810['parentNode'];
return _0x912699===_0x4357d9||!(!_0x4357d9||0x1!==_0x4357d9['nodeType']||!(_0x59b423['contains']?_0x59b423['contains'](_0x4357d9):_0x912699['compareDocumentPosition']&&0x10&_0x912699['compareDocumentPosition'](_0x4357d9)));

}:function(_0x3bbd87,_0x29be9e){
if(_0x29be9e){
for(;
_0x29be9e=_0x29be9e['parentNode'];
)if(_0x29be9e===_0x3bbd87)return!0x0;

}return!0x1;

},_0x42c8f0=_0x37eaab?function(_0x3f9c53,_0xb80c63){
if(_0x3f9c53===_0xb80c63)return _0x285226=!0x0,0x0;
var _0x158441=!_0x3f9c53['compareDocumentPosition']-!_0xb80c63['compareDocumentPosition'];
return _0x158441?_0x158441:(_0x158441=(_0x3f9c53['ownerDocument']||_0x3f9c53)===(_0xb80c63['ownerDocument']||_0xb80c63)?_0x3f9c53['compareDocumentPosition'](_0xb80c63):0x1,0x1&_0x158441||!_0x5aa7b9['sortDetached']&&_0xb80c63['compareDocumentPosition'](_0x3f9c53)===_0x158441?_0x3f9c53===_0x28440b||_0x3f9c53['ownerDocument']===_0x11b27a&&_0x125555(_0x11b27a,_0x3f9c53)?-0x1:_0xb80c63===_0x28440b||_0xb80c63['ownerDocument']===_0x11b27a&&_0x125555(_0x11b27a,_0xb80c63)?0x1:_0x2e55f1?_0x229d7b(_0x2e55f1,_0x3f9c53)-_0x229d7b(_0x2e55f1,_0xb80c63):0x0:0x4&_0x158441?-0x1:0x1);

}:function(_0x31355b,_0x2d706b){
if(_0x31355b===_0x2d706b)return _0x285226=!0x0,0x0;
var _0x353ae1,_0x2603d1=0x0;
_0x353ae1=_0x31355b['parentNode'];
var _0x3eee23=_0x2d706b['parentNode'],_0x391266=[_0x31355b],_0x2064ee=[_0x2d706b];
if(!_0x353ae1||!_0x3eee23)return _0x31355b===_0x28440b?-0x1:_0x2d706b===_0x28440b?0x1:_0x353ae1?-0x1:_0x3eee23?0x1:_0x2e55f1?_0x229d7b(_0x2e55f1,_0x31355b)-_0x229d7b(_0x2e55f1,_0x2d706b):0x0;
if(_0x353ae1===_0x3eee23)return _0x19de3b(_0x31355b,_0x2d706b);
for(_0x353ae1=_0x31355b;
_0x353ae1=_0x353ae1['parentNode'];
)_0x391266['unshift'](_0x353ae1);
for(_0x353ae1=_0x2d706b;
_0x353ae1=_0x353ae1['parentNode'];
)_0x2064ee['unshift'](_0x353ae1);
for(;
_0x391266[_0x2603d1]===_0x2064ee[_0x2603d1];
)_0x2603d1++;
return _0x2603d1?_0x19de3b(_0x391266[_0x2603d1],_0x2064ee[_0x2603d1]):_0x391266[_0x2603d1]===_0x11b27a?-0x1:_0x2064ee[_0x2603d1]===_0x11b27a?0x1:0x0;

},_0x28440b):_0x28440b;

},_0x2a18bb['matches']=function(_0xbdd94e,_0xeb5bc6){
return _0x2a18bb(_0xbdd94e,null,null,_0xeb5bc6);

},_0x2a18bb['matchesSelector']=function(_0x44bf6c,_0x52ec83){
if((_0x44bf6c['ownerDocument']||_0x44bf6c)!==_0x28440b&&_0x5756e4(_0x44bf6c),_0x52ec83=_0x52ec83['replace'](_0x4a2941,'=\x27$1\x27]'),_0x5aa7b9['matchesSelector']&&_0x213ab2&&!_0x15aa58[_0x52ec83+'\x20']&&(!_0x3c182a||!_0x3c182a['test'](_0x52ec83))&&(!_0x23f81d||!_0x23f81d['test'](_0x52ec83)))try{
var _0x3f0a5c=_0x23956e['call'](_0x44bf6c,_0x52ec83);
if(_0x3f0a5c||_0x5aa7b9['disconnectedMatch']||_0x44bf6c['document']&&0xb!==_0x44bf6c['document']['nodeType'])return _0x3f0a5c;

}catch(_0x1592c9){

}return 0x0<_0x2a18bb(_0x52ec83,_0x28440b,null,[_0x44bf6c])['length'];

},_0x2a18bb['contains']=function(_0x334617,_0x13858e){
return(_0x334617['ownerDocument']||_0x334617)!==_0x28440b&&_0x5756e4(_0x334617),_0x125555(_0x334617,_0x13858e);

},_0x2a18bb['attr']=function(_0x1309a2,_0x44e647){
(_0x1309a2['ownerDocument']||_0x1309a2)!==_0x28440b&&_0x5756e4(_0x1309a2);
var _0x11860e=_0x2ba06f['attrHandle'][_0x44e647['toLowerCase']()],_0x11860e=_0x11860e&&_0x2a6bc3['call'](_0x2ba06f['attrHandle'],_0x44e647['toLowerCase']())?_0x11860e(_0x1309a2,_0x44e647,!_0x213ab2):void 0x0;
return void 0x0!==_0x11860e?_0x11860e:_0x5aa7b9['attributes']||!_0x213ab2?_0x1309a2['getAttribute'](_0x44e647):(_0x11860e=_0x1309a2['getAttributeNode'](_0x44e647))&&_0x11860e['specified']?_0x11860e['value']:null;

},_0x2a18bb['escape']=function(_0x4e8951){
return(_0x4e8951+'')['replace'](_0x253d0a,_0x5d17db);

},_0x2a18bb['error']=function(_0x34c896){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x34c896);

},_0x2a18bb['uniqueSort']=function(_0x1f8a69){
var _0x20e048,_0x518b8b=[],_0x169675=0x0,_0x1f7dce=0x0;
if(_0x285226=!_0x5aa7b9['detectDuplicates'],_0x2e55f1=!_0x5aa7b9['sortStable']&&_0x1f8a69['slice'](0x0),_0x1f8a69['sort'](_0x42c8f0),_0x285226){
for(;
_0x20e048=_0x1f8a69[_0x1f7dce++];
)_0x20e048===_0x1f8a69[_0x1f7dce]&&(_0x169675=_0x518b8b['push'](_0x1f7dce));
for(;
_0x169675--;
)_0x1f8a69['splice'](_0x518b8b[_0x169675],0x1);

}return _0x2e55f1=null,_0x1f8a69;

},_0x1738ee=_0x2a18bb['getText']=function(_0xdea73f){
var _0x3def48,_0x11ccf0='',_0x38b0e9=0x0;
if(_0x3def48=_0xdea73f['nodeType']){
if(0x1===_0x3def48||0x9===_0x3def48||0xb===_0x3def48){
if('string'==typeof _0xdea73f['textContent'])return _0xdea73f['textContent'];
for(_0xdea73f=_0xdea73f['firstChild'];
_0xdea73f;
_0xdea73f=_0xdea73f['nextSibling'])_0x11ccf0+=_0x1738ee(_0xdea73f);

}else{
if(0x3===_0x3def48||0x4===_0x3def48)return _0xdea73f['nodeValue'];

}
}else{
for(;
_0x3def48=_0xdea73f[_0x38b0e9++];
)_0x11ccf0+=_0x1738ee(_0x3def48);

}return _0x11ccf0;

},_0x2ba06f=_0x2a18bb['selectors']={
'cacheLength':0x32,'createPseudo':_0x4f5895,'match':_0x33a40e,'attrHandle':{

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
'ATTR':function(_0x3a6805){
return _0x3a6805[0x1]=_0x3a6805[0x1]['replace'](_0x53dc02,_0x37bc5d),_0x3a6805[0x3]=(_0x3a6805[0x3]||_0x3a6805[0x4]||_0x3a6805[0x5]||'')['replace'](_0x53dc02,_0x37bc5d),'~='===_0x3a6805[0x2]&&(_0x3a6805[0x3]='\x20'+_0x3a6805[0x3]+'\x20'),_0x3a6805['slice'](0x0,0x4);

},'CHILD':function(_0x68040){
return _0x68040[0x1]=_0x68040[0x1]['toLowerCase'](),'nth'===_0x68040[0x1]['slice'](0x0,0x3)?(_0x68040[0x3]||_0x2a18bb['error'](_0x68040[0x0]),_0x68040[0x4]=+(_0x68040[0x4]?_0x68040[0x5]+(_0x68040[0x6]||0x1):0x2*('even'===_0x68040[0x3]||'odd'===_0x68040[0x3])),_0x68040[0x5]=+(_0x68040[0x7]+_0x68040[0x8]||'odd'===_0x68040[0x3])):_0x68040[0x3]&&_0x2a18bb['error'](_0x68040[0x0]),_0x68040;

},'PSEUDO':function(_0x47a1d9){
var _0x53cc35,_0x330328=!_0x47a1d9[0x6]&&_0x47a1d9[0x2];
return _0x33a40e['CHILD']['test'](_0x47a1d9[0x0])?null:(_0x47a1d9[0x3]?_0x47a1d9[0x2]=_0x47a1d9[0x4]||_0x47a1d9[0x5]||'':_0x330328&&_0x410030['test'](_0x330328)&&(_0x53cc35=_0x3aa2f5(_0x330328,!0x0))&&(_0x53cc35=_0x330328['indexOf'](')',_0x330328['length']-_0x53cc35)-_0x330328['length'])&&(_0x47a1d9[0x0]=_0x47a1d9[0x0]['slice'](0x0,_0x53cc35),_0x47a1d9[0x2]=_0x330328['slice'](0x0,_0x53cc35)),_0x47a1d9['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x75133c){
var _0x2d9886=_0x75133c['replace'](_0x53dc02,_0x37bc5d)['toLowerCase']();
return'*'===_0x75133c?function(){
return!0x0;

}:function(_0x57f079){
return _0x57f079['nodeName']&&_0x57f079['nodeName']['toLowerCase']()===_0x2d9886;

};

},'CLASS':function(_0x461b83){
var _0x5db3a0=_0x3a7e59[_0x461b83+'\x20'];
return _0x5db3a0||(_0x5db3a0=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x461b83+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3a7e59(_0x461b83,function(_0x32adf9){
return _0x5db3a0['test']('string'==typeof _0x32adf9['className']&&_0x32adf9['className']||'undefined'!=typeof _0x32adf9['getAttribute']&&_0x32adf9['getAttribute']('class')||'');

});

},'ATTR':function(_0x39a93d,_0x1678a1,_0x207fe0){
return function(_0x4223d0){
return _0x4223d0=_0x2a18bb['attr'](_0x4223d0,_0x39a93d),null==_0x4223d0?'!='===_0x1678a1:!_0x1678a1||(_0x4223d0+='','='===_0x1678a1?_0x4223d0===_0x207fe0:'!='===_0x1678a1?_0x4223d0!==_0x207fe0:'^='===_0x1678a1?_0x207fe0&&0x0===_0x4223d0['indexOf'](_0x207fe0):'*='===_0x1678a1?_0x207fe0&&-0x1<_0x4223d0['indexOf'](_0x207fe0):'$='===_0x1678a1?_0x207fe0&&_0x4223d0['slice'](-_0x207fe0['length'])===_0x207fe0:'~='===_0x1678a1?-0x1<('\x20'+_0x4223d0['replace'](_0x2a9b2f,'\x20')+'\x20')['indexOf'](_0x207fe0):'|='===_0x1678a1&&(_0x4223d0===_0x207fe0||_0x4223d0['slice'](0x0,_0x207fe0['length']+0x1)===_0x207fe0+'-'));

};

},'CHILD':function(_0x4fd989,_0x33aaa4,_0x37b4ea,_0x40a327,_0x2e0161){
var _0x45a418='nth'!==_0x4fd989['slice'](0x0,0x3),_0x308092='last'!==_0x4fd989['slice'](-0x4),_0x4d64f7='of-type'===_0x33aaa4;
return 0x1===_0x40a327&&0x0===_0x2e0161?function(_0x2b34cb){
return!!_0x2b34cb['parentNode'];

}:function(_0x4e8bf4,_0x10c9fe,_0x52fa02){
var _0x21a4c7,_0x3df0c7,_0x50b150,_0x2c15dd,_0x404c86,_0x518225;
_0x10c9fe=_0x45a418!==_0x308092?'nextSibling':'previousSibling';
var _0x20f68e=_0x4e8bf4['parentNode'],_0x307e4d=_0x4d64f7&&_0x4e8bf4['nodeName']['toLowerCase']();
_0x52fa02=!_0x52fa02&&!_0x4d64f7;
var _0xe40d56=!0x1;
if(_0x20f68e){
if(_0x45a418){
for(;
_0x10c9fe;
){
for(_0x2c15dd=_0x4e8bf4;
_0x2c15dd=_0x2c15dd[_0x10c9fe];
)if(_0x4d64f7?_0x2c15dd['nodeName']['toLowerCase']()===_0x307e4d:0x1===_0x2c15dd['nodeType'])return!0x1;
_0x518225=_0x10c9fe='only'===_0x4fd989&&!_0x518225&&'nextSibling';

}return!0x0;

}if(_0x518225=[_0x308092?_0x20f68e['firstChild']:_0x20f68e['lastChild']],_0x308092&&_0x52fa02){
_0x2c15dd=_0x20f68e,_0x50b150=_0x2c15dd[_0x237fce]||(_0x2c15dd[_0x237fce]={

}),_0x3df0c7=_0x50b150[_0x2c15dd['uniqueID']]||(_0x50b150[_0x2c15dd['uniqueID']]={

}),_0x21a4c7=_0x3df0c7[_0x4fd989]||[],_0xe40d56=(_0x404c86=_0x21a4c7[0x0]===_0x51e1f3&&_0x21a4c7[0x1])&&_0x21a4c7[0x2];
for(_0x2c15dd=_0x404c86&&_0x20f68e['childNodes'][_0x404c86];
_0x2c15dd=++_0x404c86&&_0x2c15dd&&_0x2c15dd[_0x10c9fe]||(_0xe40d56=_0x404c86=0x0)||_0x518225['pop']();
)if(0x1===_0x2c15dd['nodeType']&&++_0xe40d56&&_0x2c15dd===_0x4e8bf4){
_0x3df0c7[_0x4fd989]=[_0x51e1f3,_0x404c86,_0xe40d56];
break;

}
}else{
if(_0x52fa02&&(_0x2c15dd=_0x4e8bf4,_0x50b150=_0x2c15dd[_0x237fce]||(_0x2c15dd[_0x237fce]={

}),_0x3df0c7=_0x50b150[_0x2c15dd['uniqueID']]||(_0x50b150[_0x2c15dd['uniqueID']]={

}),_0x21a4c7=_0x3df0c7[_0x4fd989]||[],_0x404c86=_0x21a4c7[0x0]===_0x51e1f3&&_0x21a4c7[0x1],_0xe40d56=_0x404c86),!0x1===_0xe40d56){
for(;
(_0x2c15dd=++_0x404c86&&_0x2c15dd&&_0x2c15dd[_0x10c9fe]||(_0xe40d56=_0x404c86=0x0)||_0x518225['pop']())&&(!(_0x4d64f7?_0x2c15dd['nodeName']['toLowerCase']()===_0x307e4d:0x1===_0x2c15dd['nodeType'])||!++_0xe40d56||!(_0x52fa02&&(_0x50b150=_0x2c15dd[_0x237fce]||(_0x2c15dd[_0x237fce]={

}),_0x3df0c7=_0x50b150[_0x2c15dd['uniqueID']]||(_0x50b150[_0x2c15dd['uniqueID']]={

}),_0x3df0c7[_0x4fd989]=[_0x51e1f3,_0xe40d56]),_0x2c15dd===_0x4e8bf4));
);

}
}return _0xe40d56-=_0x2e0161,_0xe40d56===_0x40a327||0x0===_0xe40d56%_0x40a327&&0x0<=_0xe40d56/_0x40a327;

}
};

},'PSEUDO':function(_0x11d1f4,_0x589d3b){
var _0x34f17d,_0x273313=_0x2ba06f['pseudos'][_0x11d1f4]||_0x2ba06f['setFilters'][_0x11d1f4['toLowerCase']()]||_0x2a18bb['error']('unsupported\x20pseudo:\x20'+_0x11d1f4);
return _0x273313[_0x237fce]?_0x273313(_0x589d3b):0x1<_0x273313['length']?(_0x34f17d=[_0x11d1f4,_0x11d1f4,'',_0x589d3b],_0x2ba06f['setFilters']['hasOwnProperty'](_0x11d1f4['toLowerCase']())?_0x4f5895(function(_0x58a484,_0x552b26){
for(var _0x8eb5d5,_0x5ea9d8=_0x273313(_0x58a484,_0x589d3b),_0x279fe9=_0x5ea9d8['length'];
_0x279fe9--;
)_0x8eb5d5=_0x229d7b(_0x58a484,_0x5ea9d8[_0x279fe9]),_0x58a484[_0x8eb5d5]=!(_0x552b26[_0x8eb5d5]=_0x5ea9d8[_0x279fe9]);

}):function(_0x37411a){
return _0x273313(_0x37411a,0x0,_0x34f17d);

}):_0x273313;

}
},'pseudos':{
'not':_0x4f5895(function(_0x590264){
var _0x4e7b7c=[],_0x1eac9b=[],_0x496ffa=_0x4cf3fd(_0x590264['replace'](_0x3061cf,'$1'));
return _0x496ffa[_0x237fce]?_0x4f5895(function(_0x5eebb5,_0x24b30f,_0x2c9415,_0x1468e6){
var _0x59eee1;
_0x2c9415=_0x496ffa(_0x5eebb5,null,_0x1468e6,[]);
for(_0x1468e6=_0x5eebb5['length'];
_0x1468e6--;
)(_0x59eee1=_0x2c9415[_0x1468e6])&&(_0x5eebb5[_0x1468e6]=!(_0x24b30f[_0x1468e6]=_0x59eee1));

}):function(_0x46a717,_0xfd8a61,_0xeb038e){
return _0x4e7b7c[0x0]=_0x46a717,_0x496ffa(_0x4e7b7c,null,_0xeb038e,_0x1eac9b),_0x4e7b7c[0x0]=null,!_0x1eac9b['pop']();

};

}),'has':_0x4f5895(function(_0x189c65){
return function(_0x34ffff){
return 0x0<_0x2a18bb(_0x189c65,_0x34ffff)['length'];

};

}),'contains':_0x4f5895(function(_0x4abda8){
return _0x4abda8=_0x4abda8['replace'](_0x53dc02,_0x37bc5d),function(_0x3ff04e){
return-0x1<(_0x3ff04e['textContent']||_0x3ff04e['innerText']||_0x1738ee(_0x3ff04e))['indexOf'](_0x4abda8);

};

}),'lang':_0x4f5895(function(_0x3ccd15){
return _0x55c4fd['test'](_0x3ccd15||'')||_0x2a18bb['error']('unsupported\x20lang:\x20'+_0x3ccd15),_0x3ccd15=_0x3ccd15['replace'](_0x53dc02,_0x37bc5d)['toLowerCase'](),function(_0x367138){
var _0x4c2bf6;
do if(_0x4c2bf6=_0x213ab2?_0x367138['lang']:_0x367138['getAttribute']('xml:lang')||_0x367138['getAttribute']('lang'))return _0x4c2bf6=_0x4c2bf6['toLowerCase'](),_0x4c2bf6===_0x3ccd15||0x0===_0x4c2bf6['indexOf'](_0x3ccd15+'-');
while((_0x367138=_0x367138['parentNode'])&&0x1===_0x367138['nodeType']);
return!0x1;

};

}),'target':function(_0x2d0d8a){
var _0x19a8a4=_0x3c785f['location']&&_0x3c785f['location']['hash'];
return _0x19a8a4&&_0x19a8a4['slice'](0x1)===_0x2d0d8a['id'];

},'root':function(_0x17e807){
return _0x17e807===_0xab2cdb;

},'focus':function(_0x241b9c){
return _0x241b9c===_0x28440b['activeElement']&&(!_0x28440b['hasFocus']||_0x28440b['hasFocus']())&&!(!_0x241b9c['type']&&!_0x241b9c['href']&&!~_0x241b9c['tabIndex']);

},'enabled':_0x528c65(!0x1),'disabled':_0x528c65(!0x0),'checked':function(_0x4ab2a2){
var _0x4fb7da=_0x4ab2a2['nodeName']['toLowerCase']();
return'input'===_0x4fb7da&&!!_0x4ab2a2['checked']||'option'===_0x4fb7da&&!!_0x4ab2a2['selected'];

},'selected':function(_0x1e7add){
return _0x1e7add['parentNode']&&_0x1e7add['parentNode']['selectedIndex'],!0x0===_0x1e7add['selected'];

},'empty':function(_0x26a7aa){
for(_0x26a7aa=_0x26a7aa['firstChild'];
_0x26a7aa;
_0x26a7aa=_0x26a7aa['nextSibling'])if(0x6>_0x26a7aa['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1edd7f){
return!_0x2ba06f['pseudos']['empty'](_0x1edd7f);

},'header':function(_0x34e4e2){
return _0x3cff93['test'](_0x34e4e2['nodeName']);

},'input':function(_0x14ac42){
return _0x23bf81['test'](_0x14ac42['nodeName']);

},'button':function(_0x1c0440){
var _0x3ea752=_0x1c0440['nodeName']['toLowerCase']();
return'input'===_0x3ea752&&'button'===_0x1c0440['type']||'button'===_0x3ea752;

},'text':function(_0x7e5af9){
var _0xefc71f;
return'input'===_0x7e5af9['nodeName']['toLowerCase']()&&'text'===_0x7e5af9['type']&&(null==(_0xefc71f=_0x7e5af9['getAttribute']('type'))||'text'===_0xefc71f['toLowerCase']());

},'first':_0x1a7584(function(){
return[0x0];

}),'last':_0x1a7584(function(_0x59865,_0x2581bb){
return[_0x2581bb-0x1];

}),'eq':_0x1a7584(function(_0x4a347d,_0x506583,_0x14e63b){
return[0x0>_0x14e63b?_0x14e63b+_0x506583:_0x14e63b];

}),'even':_0x1a7584(function(_0x30ae4d,_0x194c36){
for(var _0x3860f6=0x0;
_0x3860f6<_0x194c36;
_0x3860f6+=0x2)_0x30ae4d['push'](_0x3860f6);
return _0x30ae4d;

}),'odd':_0x1a7584(function(_0x487a16,_0x4f00d2){
for(var _0x303ff7=0x1;
_0x303ff7<_0x4f00d2;
_0x303ff7+=0x2)_0x487a16['push'](_0x303ff7);
return _0x487a16;

}),'lt':_0x1a7584(function(_0x2b2830,_0x5a9067,_0x319ebc){
for(_0x5a9067=0x0>_0x319ebc?_0x319ebc+_0x5a9067:_0x319ebc;
0x0<=--_0x5a9067;
)_0x2b2830['push'](_0x5a9067);
return _0x2b2830;

}),'gt':_0x1a7584(function(_0x49b857,_0x3d4d56,_0x39b0ff){
for(_0x39b0ff=0x0>_0x39b0ff?_0x39b0ff+_0x3d4d56:_0x39b0ff;
++_0x39b0ff<_0x3d4d56;
)_0x49b857['push'](_0x39b0ff);
return _0x49b857;

})
}
},_0x2ba06f['pseudos']['nth']=_0x2ba06f['pseudos']['eq'];
for(_0xced72e in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2ba06f['pseudos'][_0xced72e]=_0x8c3506(_0xced72e);
for(_0xced72e in{
'submit':!0x0,'reset':!0x0
})_0x2ba06f['pseudos'][_0xced72e]=_0x1b8a7a(_0xced72e);
_0x1b6ec6['prototype']=_0x2ba06f['filters']=_0x2ba06f['pseudos'],_0x2ba06f['setFilters']=new _0x1b6ec6(),_0x3aa2f5=_0x2a18bb['tokenize']=function(_0x55041c,_0x2f68bd){
var _0x55fd32,_0x1bfe78,_0x55a0a2,_0x1eed8a,_0x59a6f8,_0x5e4e7a,_0x126a8f;
if(_0x59a6f8=_0x29f9e7[_0x55041c+'\x20'])return _0x2f68bd?0x0:_0x59a6f8['slice'](0x0);
_0x59a6f8=_0x55041c,_0x5e4e7a=[];
for(_0x126a8f=_0x2ba06f['preFilter'];
_0x59a6f8;
){
_0x55fd32&&!(_0x1bfe78=_0x91ecf1['exec'](_0x59a6f8))||(_0x1bfe78&&(_0x59a6f8=_0x59a6f8['slice'](_0x1bfe78[0x0]['length'])||_0x59a6f8),_0x5e4e7a['push'](_0x55a0a2=[])),_0x55fd32=!0x1,(_0x1bfe78=_0x28f279['exec'](_0x59a6f8))&&(_0x55fd32=_0x1bfe78['shift'](),_0x55a0a2['push']({
'value':_0x55fd32,'type':_0x1bfe78[0x0]['replace'](_0x3061cf,'\x20')
}),_0x59a6f8=_0x59a6f8['slice'](_0x55fd32['length']));
for(_0x1eed8a in _0x2ba06f['filter'])!(_0x1bfe78=_0x33a40e[_0x1eed8a]['exec'](_0x59a6f8))||_0x126a8f[_0x1eed8a]&&!(_0x1bfe78=_0x126a8f[_0x1eed8a](_0x1bfe78))||(_0x55fd32=_0x1bfe78['shift'](),_0x55a0a2['push']({
'value':_0x55fd32,'type':_0x1eed8a,'matches':_0x1bfe78
}),_0x59a6f8=_0x59a6f8['slice'](_0x55fd32['length']));
if(!_0x55fd32)break;

}return _0x2f68bd?_0x59a6f8['length']:_0x59a6f8?_0x2a18bb['error'](_0x55041c):_0x29f9e7(_0x55041c,_0x5e4e7a)['slice'](0x0);

},_0x59ff5c=(_0x4cf3fd=_0x2a18bb['compile']=function(_0x355317,_0x470e95){
var _0x5a3050,_0x2cb5be=[],_0x54556a=[],_0x3ac4c2=_0x15aa58[_0x355317+'\x20'];
if(!_0x3ac4c2){
_0x470e95||(_0x470e95=_0x3aa2f5(_0x355317));
for(_0x5a3050=_0x470e95['length'];
_0x5a3050--;
)_0x3ac4c2=_0x2858c1(_0x470e95[_0x5a3050]),_0x3ac4c2[_0x237fce]?_0x2cb5be['push'](_0x3ac4c2):_0x54556a['push'](_0x3ac4c2);
_0x5a3050=_0x15aa58;
var _0x47d332=0x0<_0x2cb5be['length'],_0x3d5e4d=0x0<_0x54556a['length'],_0x3ac4c2=function(_0x43e485,_0x1a97ce,_0x52bfb3,_0x43e853,_0x56f3b1){
var _0x269d6a,_0x56807e,_0x2426a0,_0x79ec5a=0x0,_0x5b1b73='0',_0x916d5a=_0x43e485&&[],_0x423dd1=[],_0x5db10c=_0xb04e4f,_0x37ee6f=_0x43e485||_0x3d5e4d&&_0x2ba06f['find']['TAG']('*',_0x56f3b1),_0x5a5959=_0x51e1f3+=null==_0x5db10c?0x1:Math['random']()||0.1,_0x58d588=_0x37ee6f['length'];
for(_0x56f3b1&&(_0xb04e4f=_0x1a97ce===_0x28440b||_0x1a97ce||_0x56f3b1);
_0x5b1b73!==_0x58d588&&null!=(_0x269d6a=_0x37ee6f[_0x5b1b73]);
_0x5b1b73++){
if(_0x3d5e4d&&_0x269d6a){
_0x56807e=0x0;
for(_0x1a97ce||_0x269d6a['ownerDocument']===_0x28440b||(_0x5756e4(_0x269d6a),_0x52bfb3=!_0x213ab2);
_0x2426a0=_0x54556a[_0x56807e++];
)if(_0x2426a0(_0x269d6a,_0x1a97ce||_0x28440b,_0x52bfb3)){
_0x43e853['push'](_0x269d6a);
break;

}_0x56f3b1&&(_0x51e1f3=_0x5a5959);

}_0x47d332&&((_0x269d6a=!_0x2426a0&&_0x269d6a)&&_0x79ec5a--,_0x43e485&&_0x916d5a['push'](_0x269d6a));

}if(_0x79ec5a+=_0x5b1b73,_0x47d332&&_0x5b1b73!==_0x79ec5a){
for(_0x56807e=0x0;
_0x2426a0=_0x2cb5be[_0x56807e++];
)_0x2426a0(_0x916d5a,_0x423dd1,_0x1a97ce,_0x52bfb3);
if(_0x43e485){
if(0x0<_0x79ec5a){
for(;
_0x5b1b73--;
)_0x916d5a[_0x5b1b73]||_0x423dd1[_0x5b1b73]||(_0x423dd1[_0x5b1b73]=_0x50ba8e['call'](_0x43e853));

}_0x423dd1=_0x150c87(_0x423dd1);

}_0x52d76c['apply'](_0x43e853,_0x423dd1),_0x56f3b1&&!_0x43e485&&0x0<_0x423dd1['length']&&0x1<_0x79ec5a+_0x2cb5be['length']&&_0x2a18bb['uniqueSort'](_0x43e853);

}return _0x56f3b1&&(_0x51e1f3=_0x5a5959,_0xb04e4f=_0x5db10c),_0x916d5a;

},_0x3ac4c2=_0x47d332?_0x4f5895(_0x3ac4c2):_0x3ac4c2,_0x3ac4c2=_0x5a3050(_0x355317,_0x3ac4c2);
_0x3ac4c2['selector']=_0x355317;

}return _0x3ac4c2;

},_0x58267e=_0x2a18bb['select']=function(_0x534049,_0x42f46c,_0xf3a557,_0x538a68){
var _0x52b474,_0x5a97fe,_0x30637a,_0x31355e,_0x3c4524,_0xf72c3f='function'==typeof _0x534049&&_0x534049,_0x2d18ce=!_0x538a68&&_0x3aa2f5(_0x534049=_0xf72c3f['selector']||_0x534049);
if(_0xf3a557=_0xf3a557||[],0x1===_0x2d18ce['length']){
if(_0x5a97fe=_0x2d18ce[0x0]=_0x2d18ce[0x0]['slice'](0x0),0x2<_0x5a97fe['length']&&'ID'===(_0x30637a=_0x5a97fe[0x0])['type']&&0x9===_0x42f46c['nodeType']&&_0x213ab2&&_0x2ba06f['relative'][_0x5a97fe[0x1]['type']]){
if(_0x42f46c=(_0x2ba06f['find']['ID'](_0x30637a['matches'][0x0]['replace'](_0x53dc02,_0x37bc5d),_0x42f46c)||[])[0x0],!_0x42f46c)return _0xf3a557;
_0xf72c3f&&(_0x42f46c=_0x42f46c['parentNode']),_0x534049=_0x534049['slice'](_0x5a97fe['shift']()['value']['length']);

}for(_0x52b474=_0x33a40e['needsContext']['test'](_0x534049)?0x0:_0x5a97fe['length'];
_0x52b474--&&!(_0x30637a=_0x5a97fe[_0x52b474],_0x2ba06f['relative'][_0x31355e=_0x30637a['type']]);
)if((_0x3c4524=_0x2ba06f['find'][_0x31355e])&&(_0x538a68=_0x3c4524(_0x30637a['matches'][0x0]['replace'](_0x53dc02,_0x37bc5d),_0x53c137['test'](_0x5a97fe[0x0]['type'])&&_0x280f11(_0x42f46c['parentNode'])||_0x42f46c))){
if(_0x5a97fe['splice'](_0x52b474,0x1),_0x534049=_0x538a68['length']&&_0x143f05(_0x5a97fe),!_0x534049)return _0x52d76c['apply'](_0xf3a557,_0x538a68),_0xf3a557;
break;

}
}return(_0xf72c3f||_0x4cf3fd(_0x534049,_0x2d18ce))(_0x538a68,_0x42f46c,!_0x213ab2,_0xf3a557,!_0x42f46c||_0x53c137['test'](_0x534049)&&_0x280f11(_0x42f46c['parentNode'])||_0x42f46c),_0xf3a557;

},_0x5aa7b9['sortStable']=_0x237fce['split']('')['sort'](_0x42c8f0)['join']('')===_0x237fce,_0x5aa7b9['detectDuplicates']=!!_0x285226,_0x5756e4(),_0x5aa7b9['sortDetached']=_0xbfaeab(function(_0x52d335){
return 0x1&_0x52d335['compareDocumentPosition'](_0x28440b['createElement']('fieldset'));

}),_0xbfaeab(function(_0x3055cd){
return _0x3055cd['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x3055cd['firstChild']['getAttribute']('href');

})||_0x1923f2('type|href|height|width',function(_0x287c8b,_0x309561,_0x5537ef){
if(!_0x5537ef)return _0x287c8b['getAttribute'](_0x309561,'type'===_0x309561['toLowerCase']()?0x1:0x2);

}),_0x5aa7b9['attributes']&&_0xbfaeab(function(_0x31c88b){
return _0x31c88b['innerHTML']='<input/>',_0x31c88b['firstChild']['setAttribute']('value',''),''===_0x31c88b['firstChild']['getAttribute']('value');

})||_0x1923f2('value',function(_0x48da31,_0x34c0bb,_0x106df5){
if(!_0x106df5&&'input'===_0x48da31['nodeName']['toLowerCase']())return _0x48da31['defaultValue'];

}),_0xbfaeab(function(_0x3adbd6){
return null==_0x3adbd6['getAttribute']('disabled');

})||_0x1923f2('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0xb48993,_0x366bb4,_0x15d1bb){
var _0x4a1834;
if(!_0x15d1bb)return!0x0===_0xb48993[_0x366bb4]?_0x366bb4['toLowerCase']():(_0x4a1834=_0xb48993['getAttributeNode'](_0x366bb4))&&_0x4a1834['specified']?_0x4a1834['value']:null;

}),_0x2a18bb),_0x23d47c['find']=_0x59ff5c,_0x23d47c['expr']=_0x59ff5c['selectors'],_0x23d47c['expr'][':']=_0x23d47c['expr']['pseudos'],_0x23d47c['uniqueSort']=_0x23d47c['unique']=_0x59ff5c['uniqueSort'],_0x23d47c['text']=_0x59ff5c['getText'],_0x23d47c['isXMLDoc']=_0x59ff5c['isXML'],_0x23d47c['contains']=_0x59ff5c['contains'],_0x23d47c['escapeSelector']=_0x59ff5c['escape'];
var _0x92e4a4=function(_0x23e1ec,_0x4c6c87,_0x38ba0e){
for(var _0x30ebd3=[],_0x3fb063=void 0x0!==_0x38ba0e;
(_0x23e1ec=_0x23e1ec[_0x4c6c87])&&0x9!==_0x23e1ec['nodeType'];
)if(0x1===_0x23e1ec['nodeType']){
if(_0x3fb063&&_0x23d47c(_0x23e1ec)['is'](_0x38ba0e))break;
_0x30ebd3['push'](_0x23e1ec);

}return _0x30ebd3;

},_0x4b7a1e=function(_0x4fed9a,_0x3651e3){
for(var _0x20a0fa=[];
_0x4fed9a;
_0x4fed9a=_0x4fed9a['nextSibling'])0x1===_0x4fed9a['nodeType']&&_0x4fed9a!==_0x3651e3&&_0x20a0fa['push'](_0x4fed9a);
return _0x20a0fa;

},_0x5cdc40=_0x23d47c['expr']['match']['needsContext'],_0x40ecec=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x21c857=/^.[^:#\[\.,]*$/;
_0x23d47c['filter']=function(_0x43fee1,_0x35d16e,_0x314bbb){
var _0x4b2fc2=_0x35d16e[0x0];
return _0x314bbb&&(_0x43fee1=':not('+_0x43fee1+')'),0x1===_0x35d16e['length']&&0x1===_0x4b2fc2['nodeType']?_0x23d47c['find']['matchesSelector'](_0x4b2fc2,_0x43fee1)?[_0x4b2fc2]:[]:_0x23d47c['find']['matches'](_0x43fee1,_0x23d47c['grep'](_0x35d16e,function(_0x2e450e){
return 0x1===_0x2e450e['nodeType'];

}));

},_0x23d47c['fn']['extend']({
'find':function(_0x2eb319){
var _0x32293c,_0x4fa9a7,_0x1881df=this['length'],_0x5c512f=this;
if('string'!=typeof _0x2eb319)return this['pushStack'](_0x23d47c(_0x2eb319)['filter'](function(){
for(_0x32293c=0x0;
_0x32293c<_0x1881df;
_0x32293c++)if(_0x23d47c['contains'](_0x5c512f[_0x32293c],this))return!0x0;

}));
_0x4fa9a7=this['pushStack']([]);
for(_0x32293c=0x0;
_0x32293c<_0x1881df;
_0x32293c++)_0x23d47c['find'](_0x2eb319,_0x5c512f[_0x32293c],_0x4fa9a7);
return 0x1<_0x1881df?_0x23d47c['uniqueSort'](_0x4fa9a7):_0x4fa9a7;

},'filter':function(_0x2547cf){
return this['pushStack'](_0x472d10(this,_0x2547cf||[],!0x1));

},'not':function(_0x379e23){
return this['pushStack'](_0x472d10(this,_0x379e23||[],!0x0));

},'is':function(_0x41b69c){
return!!_0x472d10(this,'string'==typeof _0x41b69c&&_0x5cdc40['test'](_0x41b69c)?_0x23d47c(_0x41b69c):_0x41b69c||[],!0x1)['length'];

}
});
var _0x280f46,_0x38bac7=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x23d47c['fn']['init']=function(_0x2aecc3,_0x306ea2,_0x12d4ce){
var _0x2bd081,_0x41ef5a;
if(!_0x2aecc3)return this;
if(_0x12d4ce=_0x12d4ce||_0x280f46,'string'==typeof _0x2aecc3){
if(_0x2bd081='<'===_0x2aecc3[0x0]&&'>'===_0x2aecc3[_0x2aecc3['length']-0x1]&&0x3<=_0x2aecc3['length']?[null,_0x2aecc3,null]:_0x38bac7['exec'](_0x2aecc3),!_0x2bd081||!_0x2bd081[0x1]&&_0x306ea2)return!_0x306ea2||_0x306ea2['jquery']?(_0x306ea2||_0x12d4ce)['find'](_0x2aecc3):this['constructor'](_0x306ea2)['find'](_0x2aecc3);
if(_0x2bd081[0x1]){
if(_0x306ea2=_0x306ea2 instanceof _0x23d47c?_0x306ea2[0x0]:_0x306ea2,_0x23d47c['merge'](this,_0x23d47c['parseHTML'](_0x2bd081[0x1],_0x306ea2&&_0x306ea2['nodeType']?_0x306ea2['ownerDocument']||_0x306ea2:_0x462120,!0x0)),_0x40ecec['test'](_0x2bd081[0x1])&&_0x23d47c['isPlainObject'](_0x306ea2)){
for(_0x2bd081 in _0x306ea2)_0x23d47c['isFunction'](this[_0x2bd081])?this[_0x2bd081](_0x306ea2[_0x2bd081]):this['attr'](_0x2bd081,_0x306ea2[_0x2bd081]);

}return this;

}return _0x41ef5a=_0x462120['getElementById'](_0x2bd081[0x2]),_0x41ef5a&&(this[0x0]=_0x41ef5a,this['length']=0x1),this;

}return _0x2aecc3['nodeType']?(this[0x0]=_0x2aecc3,this['length']=0x1,this):_0x23d47c['isFunction'](_0x2aecc3)?void 0x0!==_0x12d4ce['ready']?_0x12d4ce['ready'](_0x2aecc3):_0x2aecc3(_0x23d47c):_0x23d47c['makeArray'](_0x2aecc3,this);

})['prototype']=_0x23d47c['fn'],_0x280f46=_0x23d47c(_0x462120);
var _0x39b9cb=/^(?:parents|prev(?:Until|All))/,_0x13c486={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x23d47c['fn']['extend']({
'has':function(_0x8251a1){
var _0x1e9b66=_0x23d47c(_0x8251a1,this),_0x1683e9=_0x1e9b66['length'];
return this['filter'](function(){
for(var _0x21528b=0x0;
_0x21528b<_0x1683e9;
_0x21528b++)if(_0x23d47c['contains'](this,_0x1e9b66[_0x21528b]))return!0x0;

});

},'closest':function(_0x5ec8f5,_0x35a3ae){
var _0x4cdcae,_0xd9238a=0x0,_0x506f4b=this['length'],_0x476350=[],_0x3b7a8e='string'!=typeof _0x5ec8f5&&_0x23d47c(_0x5ec8f5);
if(!_0x5cdc40['test'](_0x5ec8f5)){
for(;
_0xd9238a<_0x506f4b;
_0xd9238a++)for(_0x4cdcae=this[_0xd9238a];
_0x4cdcae&&_0x4cdcae!==_0x35a3ae;
_0x4cdcae=_0x4cdcae['parentNode'])if(0xb>_0x4cdcae['nodeType']&&(_0x3b7a8e?-0x1<_0x3b7a8e['index'](_0x4cdcae):0x1===_0x4cdcae['nodeType']&&_0x23d47c['find']['matchesSelector'](_0x4cdcae,_0x5ec8f5))){
_0x476350['push'](_0x4cdcae);
break;

}
}return this['pushStack'](0x1<_0x476350['length']?_0x23d47c['uniqueSort'](_0x476350):_0x476350);

},'index':function(_0x546e3e){
return _0x546e3e?'string'==typeof _0x546e3e?_0x21c3c4['call'](_0x23d47c(_0x546e3e),this[0x0]):_0x21c3c4['call'](this,_0x546e3e['jquery']?_0x546e3e[0x0]:_0x546e3e):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x4f332b,_0x174a6b){
return this['pushStack'](_0x23d47c['uniqueSort'](_0x23d47c['merge'](this['get'](),_0x23d47c(_0x4f332b,_0x174a6b))));

},'addBack':function(_0x141f46){
return this['add'](null==_0x141f46?this['prevObject']:this['prevObject']['filter'](_0x141f46));

}
}),_0x23d47c['each']({
'parent':function(_0x4d4e82){
return(_0x4d4e82=_0x4d4e82['parentNode'])&&0xb!==_0x4d4e82['nodeType']?_0x4d4e82:null;

},'parents':function(_0x102f0b){
return _0x92e4a4(_0x102f0b,'parentNode');

},'parentsUntil':function(_0x411b31,_0x19b4fb,_0x18c0fd){
return _0x92e4a4(_0x411b31,'parentNode',_0x18c0fd);

},'next':function(_0x30a6f0){
return _0x572f26(_0x30a6f0,'nextSibling');

},'prev':function(_0x3c0580){
return _0x572f26(_0x3c0580,'previousSibling');

},'nextAll':function(_0x1031b1){
return _0x92e4a4(_0x1031b1,'nextSibling');

},'prevAll':function(_0x4336fb){
return _0x92e4a4(_0x4336fb,'previousSibling');

},'nextUntil':function(_0x2fb19e,_0x2f522c,_0x2b626b){
return _0x92e4a4(_0x2fb19e,'nextSibling',_0x2b626b);

},'prevUntil':function(_0x264324,_0x54afa9,_0x127db8){
return _0x92e4a4(_0x264324,'previousSibling',_0x127db8);

},'siblings':function(_0x4cf6cb){
return _0x4b7a1e((_0x4cf6cb['parentNode']||{

})['firstChild'],_0x4cf6cb);

},'children':function(_0x2e5192){
return _0x4b7a1e(_0x2e5192['firstChild']);

},'contents':function(_0x185f01){
return _0x1ebed2(_0x185f01,'iframe')?_0x185f01['contentDocument']:(_0x1ebed2(_0x185f01,'template')&&(_0x185f01=_0x185f01['content']||_0x185f01),_0x23d47c['merge']([],_0x185f01['childNodes']));

}
},function(_0x561742,_0x580a93){
_0x23d47c['fn'][_0x561742]=function(_0x18a3bc,_0x30a09d){
var _0x3c54b2=_0x23d47c['map'](this,_0x580a93,_0x18a3bc);
return'Until'!==_0x561742['slice'](-0x5)&&(_0x30a09d=_0x18a3bc),_0x30a09d&&'string'==typeof _0x30a09d&&(_0x3c54b2=_0x23d47c['filter'](_0x30a09d,_0x3c54b2)),0x1<this['length']&&(_0x13c486[_0x561742]||_0x23d47c['uniqueSort'](_0x3c54b2),_0x39b9cb['test'](_0x561742)&&_0x3c54b2['reverse']()),this['pushStack'](_0x3c54b2);

};

});
var _0x23c0f1=/[^\x20\t\r\n\f]+/g;
_0x23d47c['Callbacks']=function(_0x41b2b7){
var _0x1bf037;
if('string'==typeof _0x41b2b7){
var _0xf8e474={

};
_0x1bf037=(_0x23d47c['each'](_0x41b2b7['match'](_0x23c0f1)||[],function(_0x26fad5,_0x4c8534){
_0xf8e474[_0x4c8534]=!0x0;

}),_0xf8e474);

}else _0x1bf037=_0x23d47c['extend']({

},_0x41b2b7);
_0x41b2b7=_0x1bf037;
var _0x1bd63c,_0x11e38b,_0x3d19b6,_0x2bc06f,_0x5b7ab7=[],_0x4264cd=[],_0xf009d6=-0x1,_0x372dee=function(){
_0x2bc06f=_0x2bc06f||_0x41b2b7['once'];
for(_0x3d19b6=_0x1bd63c=!0x0;
_0x4264cd['length'];
_0xf009d6=-0x1)for(_0x11e38b=_0x4264cd['shift']();
++_0xf009d6<_0x5b7ab7['length'];
)!0x1===_0x5b7ab7[_0xf009d6]['apply'](_0x11e38b[0x0],_0x11e38b[0x1])&&_0x41b2b7['stopOnFalse']&&(_0xf009d6=_0x5b7ab7['length'],_0x11e38b=!0x1);
_0x41b2b7['memory']||(_0x11e38b=!0x1),_0x1bd63c=!0x1,_0x2bc06f&&(_0x5b7ab7=_0x11e38b?[]:'');

},_0x37cf7b={
'add':function(){
return _0x5b7ab7&&(_0x11e38b&&!_0x1bd63c&&(_0xf009d6=_0x5b7ab7['length']-0x1,_0x4264cd['push'](_0x11e38b)),function _0x5efce9(_0x46b66d){
_0x23d47c['each'](_0x46b66d,function(_0x1950b9,_0x19f13d){
_0x23d47c['isFunction'](_0x19f13d)?_0x41b2b7['unique']&&_0x37cf7b['has'](_0x19f13d)||_0x5b7ab7['push'](_0x19f13d):_0x19f13d&&_0x19f13d['length']&&'string'!==_0x23d47c['type'](_0x19f13d)&&_0x5efce9(_0x19f13d);

});

}(arguments),_0x11e38b&&!_0x1bd63c&&_0x372dee()),this;

},'remove':function(){
return _0x23d47c['each'](arguments,function(_0x4595a6,_0x4d6962){
for(var _0x2e090c;
-0x1<(_0x2e090c=_0x23d47c['inArray'](_0x4d6962,_0x5b7ab7,_0x2e090c));
)_0x5b7ab7['splice'](_0x2e090c,0x1),_0x2e090c<=_0xf009d6&&_0xf009d6--;

}),this;

},'has':function(_0x54148a){
return _0x54148a?-0x1<_0x23d47c['inArray'](_0x54148a,_0x5b7ab7):0x0<_0x5b7ab7['length'];

},'empty':function(){
return _0x5b7ab7&&(_0x5b7ab7=[]),this;

},'disable':function(){
return _0x2bc06f=_0x4264cd=[],_0x5b7ab7=_0x11e38b='',this;

},'disabled':function(){
return!_0x5b7ab7;

},'lock':function(){
return _0x2bc06f=_0x4264cd=[],_0x11e38b||_0x1bd63c||(_0x5b7ab7=_0x11e38b=''),this;

},'locked':function(){
return!!_0x2bc06f;

},'fireWith':function(_0x4921d9,_0x4886d9){
return _0x2bc06f||(_0x4886d9=_0x4886d9||[],_0x4886d9=[_0x4921d9,_0x4886d9['slice']?_0x4886d9['slice']():_0x4886d9],_0x4264cd['push'](_0x4886d9),_0x1bd63c||_0x372dee()),this;

},'fire':function(){
return _0x37cf7b['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3d19b6;

}
};
return _0x37cf7b;

},_0x23d47c['extend']({
'Deferred':function(_0x3a614c){
var _0x14c771=[['notify','progress',_0x23d47c['Callbacks']('memory'),_0x23d47c['Callbacks']('memory'),0x2],['resolve','done',_0x23d47c['Callbacks']('once\x20memory'),_0x23d47c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x23d47c['Callbacks']('once\x20memory'),_0x23d47c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x5763cd='pending',_0x17080d={
'state':function(){
return _0x5763cd;

},'always':function(){
return _0x2fa44b['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x241827){
return _0x17080d['then'](null,_0x241827);

},'pipe':function(){
var _0x2ed7a1=arguments;
return _0x23d47c['Deferred'](function(_0x49692f){
_0x23d47c['each'](_0x14c771,function(_0x1d92f4,_0x2031c0){
var _0x250132=_0x23d47c['isFunction'](_0x2ed7a1[_0x2031c0[0x4]])&&_0x2ed7a1[_0x2031c0[0x4]];
_0x2fa44b[_0x2031c0[0x1]](function(){
var _0x48638a=_0x250132&&_0x250132['apply'](this,arguments);
_0x48638a&&_0x23d47c['isFunction'](_0x48638a['promise'])?_0x48638a['promise']()['progress'](_0x49692f['notify'])['done'](_0x49692f['resolve'])['fail'](_0x49692f['reject']):_0x49692f[_0x2031c0[0x0]+'With'](this,_0x250132?[_0x48638a]:arguments);

});

}),_0x2ed7a1=null;

})['promise']();

},'then':function(_0x12ad53,_0x5ed6f3,_0x5d5f36){
function _0x583821(_0x386864,_0xbbdade,_0x47febf,_0x178883){
return function(){
var _0x29ab07=this,_0x4eb0d6=arguments,_0xfd57b9=function(){
var _0x1887c0,_0x1485dc;
if(!(_0x386864<_0x229306)){
if(_0x1887c0=_0x47febf['apply'](_0x29ab07,_0x4eb0d6),_0x1887c0===_0xbbdade['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x1485dc=_0x1887c0&&('object'==typeof _0x1887c0||'function'==typeof _0x1887c0)&&_0x1887c0['then'],_0x23d47c['isFunction'](_0x1485dc)?_0x178883?_0x1485dc['call'](_0x1887c0,_0x583821(_0x229306,_0xbbdade,_0x2b41fc,_0x178883),_0x583821(_0x229306,_0xbbdade,_0x1ab411,_0x178883)):(_0x229306++,_0x1485dc['call'](_0x1887c0,_0x583821(_0x229306,_0xbbdade,_0x2b41fc,_0x178883),_0x583821(_0x229306,_0xbbdade,_0x1ab411,_0x178883),_0x583821(_0x229306,_0xbbdade,_0x2b41fc,_0xbbdade['notifyWith']))):(_0x47febf!==_0x2b41fc&&(_0x29ab07=void 0x0,_0x4eb0d6=[_0x1887c0]),(_0x178883||_0xbbdade['resolveWith'])(_0x29ab07,_0x4eb0d6));

}
},_0x279608=_0x178883?_0xfd57b9:function(){
try{
_0xfd57b9();

}catch(_0x43ea97){
_0x23d47c['Deferred']['exceptionHook']&&_0x23d47c['Deferred']['exceptionHook'](_0x43ea97,_0x279608['stackTrace']),_0x386864+0x1>=_0x229306&&(_0x47febf!==_0x1ab411&&(_0x29ab07=void 0x0,_0x4eb0d6=[_0x43ea97]),_0xbbdade['rejectWith'](_0x29ab07,_0x4eb0d6));

}
};
_0x386864?_0x279608():(_0x23d47c['Deferred']['getStackHook']&&(_0x279608['stackTrace']=_0x23d47c['Deferred']['getStackHook']()),_0x550b33['setTimeout'](_0x279608));

};

}var _0x229306=0x0;
return _0x23d47c['Deferred'](function(_0x3a4951){
_0x14c771[0x0][0x3]['add'](_0x583821(0x0,_0x3a4951,_0x23d47c['isFunction'](_0x5d5f36)?_0x5d5f36:_0x2b41fc,_0x3a4951['notifyWith'])),_0x14c771[0x1][0x3]['add'](_0x583821(0x0,_0x3a4951,_0x23d47c['isFunction'](_0x12ad53)?_0x12ad53:_0x2b41fc)),_0x14c771[0x2][0x3]['add'](_0x583821(0x0,_0x3a4951,_0x23d47c['isFunction'](_0x5ed6f3)?_0x5ed6f3:_0x1ab411));

})['promise']();

},'promise':function(_0x5734b7){
return null!=_0x5734b7?_0x23d47c['extend'](_0x5734b7,_0x17080d):_0x17080d;

}
},_0x2fa44b={

};
return _0x23d47c['each'](_0x14c771,function(_0x1e2c3d,_0x285c38){
var _0x3727c7=_0x285c38[0x2],_0x29fab8=_0x285c38[0x5];
_0x17080d[_0x285c38[0x1]]=_0x3727c7['add'],_0x29fab8&&_0x3727c7['add'](function(){
_0x5763cd=_0x29fab8;

},_0x14c771[0x3-_0x1e2c3d][0x2]['disable'],_0x14c771[0x0][0x2]['lock']),_0x3727c7['add'](_0x285c38[0x3]['fire']),_0x2fa44b[_0x285c38[0x0]]=function(){
return _0x2fa44b[_0x285c38[0x0]+'With'](this===_0x2fa44b?void 0x0:this,arguments),this;

},_0x2fa44b[_0x285c38[0x0]+'With']=_0x3727c7['fireWith'];

}),_0x17080d['promise'](_0x2fa44b),_0x3a614c&&_0x3a614c['call'](_0x2fa44b,_0x2fa44b),_0x2fa44b;

},'when':function(_0x3b7a7e){
var _0x3699fa=arguments['length'],_0x4d4de0=_0x3699fa,_0x35052c=Array(_0x4d4de0),_0x2b2e47=_0x5000ac['call'](arguments),_0x5efa88=_0x23d47c['Deferred'](),_0x496186=function(_0x57ce00){
return function(_0x5713bb){
_0x35052c[_0x57ce00]=this,_0x2b2e47[_0x57ce00]=0x1<arguments['length']?_0x5000ac['call'](arguments):_0x5713bb,--_0x3699fa||_0x5efa88['resolveWith'](_0x35052c,_0x2b2e47);

};

};
if(0x1>=_0x3699fa&&(_0x6da71a(_0x3b7a7e,_0x5efa88['done'](_0x496186(_0x4d4de0))['resolve'],_0x5efa88['reject'],!_0x3699fa),'pending'===_0x5efa88['state']()||_0x23d47c['isFunction'](_0x2b2e47[_0x4d4de0]&&_0x2b2e47[_0x4d4de0]['then'])))return _0x5efa88['then']();
for(;
_0x4d4de0--;
)_0x6da71a(_0x2b2e47[_0x4d4de0],_0x496186(_0x4d4de0),_0x5efa88['reject']);
return _0x5efa88['promise']();

}
});
var _0x482606=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x23d47c['Deferred']['exceptionHook']=function(_0x4631bf,_0x2fa1d3){
_0x550b33['console']&&_0x550b33['console']['warn']&&_0x4631bf&&_0x482606['test'](_0x4631bf['name'])&&_0x550b33['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4631bf['message'],_0x4631bf['stack'],_0x2fa1d3);

},_0x23d47c['readyException']=function(_0x50ce47){
_0x550b33['setTimeout'](function(){
throw _0x50ce47;

});

};
var _0x2b8335=_0x23d47c['Deferred']();
_0x23d47c['fn']['ready']=function(_0x262c33){
return _0x2b8335['then'](_0x262c33)['catch'](function(_0x4e6ae3){
_0x23d47c['readyException'](_0x4e6ae3);

}),this;

},_0x23d47c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1ceeef){
(!0x0===_0x1ceeef?--_0x23d47c['readyWait']:_0x23d47c['isReady'])||(_0x23d47c['isReady']=!0x0,!0x0!==_0x1ceeef&&0x0<--_0x23d47c['readyWait']||_0x2b8335['resolveWith'](_0x462120,[_0x23d47c]));

}
}),_0x23d47c['ready']['then']=_0x2b8335['then'],'complete'===_0x462120['readyState']||'loading'!==_0x462120['readyState']&&!_0x462120['documentElement']['doScroll']?_0x550b33['setTimeout'](_0x23d47c['ready']):(_0x462120['addEventListener']('DOMContentLoaded',_0x299aa3),_0x550b33['addEventListener']('load',_0x299aa3));
var _0x124d2a=function(_0x342d79,_0x3dd2cb,_0x1c234b,_0x44065d,_0x43bc94,_0x1aac3f,_0x5d200a){
var _0x39f82b=0x0,_0x1eecbc=_0x342d79['length'],_0x2cf713=null==_0x1c234b;
if('object'===_0x23d47c['type'](_0x1c234b)){
for(_0x39f82b in(_0x43bc94=!0x0,_0x1c234b))_0x124d2a(_0x342d79,_0x3dd2cb,_0x39f82b,_0x1c234b[_0x39f82b],!0x0,_0x1aac3f,_0x5d200a);

}else{
if(void 0x0!==_0x44065d&&(_0x43bc94=!0x0,_0x23d47c['isFunction'](_0x44065d)||(_0x5d200a=!0x0),_0x2cf713&&(_0x5d200a?(_0x3dd2cb['call'](_0x342d79,_0x44065d),_0x3dd2cb=null):(_0x2cf713=_0x3dd2cb,_0x3dd2cb=function(_0x2d07bc,_0x47ed8f,_0x2793b5){
return _0x2cf713['call'](_0x23d47c(_0x2d07bc),_0x2793b5);

})),_0x3dd2cb)){
for(;
_0x39f82b<_0x1eecbc;
_0x39f82b++)_0x3dd2cb(_0x342d79[_0x39f82b],_0x1c234b,_0x5d200a?_0x44065d:_0x44065d['call'](_0x342d79[_0x39f82b],_0x39f82b,_0x3dd2cb(_0x342d79[_0x39f82b],_0x1c234b)));

}
}return _0x43bc94?_0x342d79:_0x2cf713?_0x3dd2cb['call'](_0x342d79):_0x1eecbc?_0x3dd2cb(_0x342d79[0x0],_0x1c234b):_0x1aac3f;

},_0x3717f5=function(_0x4f2028){
return 0x1===_0x4f2028['nodeType']||0x9===_0x4f2028['nodeType']||!+_0x4f2028['nodeType'];

};
_0x39b0f8['uid']=0x1,_0x39b0f8['prototype']={
'cache':function(_0x10e261){
var _0x467b5a=_0x10e261[this['expando']];
return _0x467b5a||(_0x467b5a={

},_0x3717f5(_0x10e261)&&(_0x10e261['nodeType']?_0x10e261[this['expando']]=_0x467b5a:Object['defineProperty'](_0x10e261,this['expando'],{
'value':_0x467b5a,'configurable':!0x0
}))),_0x467b5a;

},'set':function(_0x21d9a9,_0x1cabbf,_0x5c3262){
var _0x838f24;
_0x21d9a9=this['cache'](_0x21d9a9);
if('string'==typeof _0x1cabbf)_0x21d9a9[_0x23d47c['camelCase'](_0x1cabbf)]=_0x5c3262;
else{
for(_0x838f24 in _0x1cabbf)_0x21d9a9[_0x23d47c['camelCase'](_0x838f24)]=_0x1cabbf[_0x838f24];

}return _0x21d9a9;

},'get':function(_0x1c44b1,_0xe1c90d){
return void 0x0===_0xe1c90d?this['cache'](_0x1c44b1):_0x1c44b1[this['expando']]&&_0x1c44b1[this['expando']][_0x23d47c['camelCase'](_0xe1c90d)];

},'access':function(_0x47e7ed,_0x959819,_0x1713df){
return void 0x0===_0x959819||_0x959819&&'string'==typeof _0x959819&&void 0x0===_0x1713df?this['get'](_0x47e7ed,_0x959819):(this['set'](_0x47e7ed,_0x959819,_0x1713df),void 0x0!==_0x1713df?_0x1713df:_0x959819);

},'remove':function(_0x3946cf,_0x40ffc6){
var _0x119029,_0x27a112=_0x3946cf[this['expando']];
if(void 0x0!==_0x27a112){
if(void 0x0!==_0x40ffc6){
Array['isArray'](_0x40ffc6)?_0x40ffc6=_0x40ffc6['map'](_0x23d47c['camelCase']):(_0x40ffc6=_0x23d47c['camelCase'](_0x40ffc6),_0x40ffc6=_0x40ffc6 in _0x27a112?[_0x40ffc6]:_0x40ffc6['match'](_0x23c0f1)||[]);
for(_0x119029=_0x40ffc6['length'];
_0x119029--;
)delete _0x27a112[_0x40ffc6[_0x119029]];

}(void 0x0===_0x40ffc6||_0x23d47c['isEmptyObject'](_0x27a112))&&(_0x3946cf['nodeType']?_0x3946cf[this['expando']]=void 0x0:delete _0x3946cf[this['expando']]);

}
},'hasData':function(_0x3654b9){
return _0x3654b9=_0x3654b9[this['expando']],void 0x0!==_0x3654b9&&!_0x23d47c['isEmptyObject'](_0x3654b9);

}
};
var _0xb1830e=new _0x39b0f8(),_0x1efc96=new _0x39b0f8(),_0x77e60a=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x339e64=/[A-Z]/g;
_0x23d47c['extend']({
'hasData':function(_0xe9687d){
return _0x1efc96['hasData'](_0xe9687d)||_0xb1830e['hasData'](_0xe9687d);

},'data':function(_0x22ded0,_0x85de11,_0x1a3302){
return _0x1efc96['access'](_0x22ded0,_0x85de11,_0x1a3302);

},'removeData':function(_0x2f1d6c,_0x1b617c){
_0x1efc96['remove'](_0x2f1d6c,_0x1b617c);

},'_data':function(_0x4acf3b,_0x558c6f,_0x3659f6){
return _0xb1830e['access'](_0x4acf3b,_0x558c6f,_0x3659f6);

},'_removeData':function(_0x3d447f,_0x3d8cc0){
_0xb1830e['remove'](_0x3d447f,_0x3d8cc0);

}
}),_0x23d47c['fn']['extend']({
'data':function(_0xfad9d1,_0x3fad67){
var _0x199a6d,_0x6fbf29,_0x8ba99,_0x1dc385=this[0x0],_0x183caa=_0x1dc385&&_0x1dc385['attributes'];
if(void 0x0===_0xfad9d1){
if(this['length']&&(_0x8ba99=_0x1efc96['get'](_0x1dc385),0x1===_0x1dc385['nodeType']&&!_0xb1830e['get'](_0x1dc385,'hasDataAttrs'))){
for(_0x199a6d=_0x183caa['length'];
_0x199a6d--;
)_0x183caa[_0x199a6d]&&(_0x6fbf29=_0x183caa[_0x199a6d]['name'],0x0===_0x6fbf29['indexOf']('data-')&&(_0x6fbf29=_0x23d47c['camelCase'](_0x6fbf29['slice'](0x5)),_0x1ffe8b(_0x1dc385,_0x6fbf29,_0x8ba99[_0x6fbf29])));
_0xb1830e['set'](_0x1dc385,'hasDataAttrs',!0x0);

}return _0x8ba99;

}return'object'==typeof _0xfad9d1?this['each'](function(){
_0x1efc96['set'](this,_0xfad9d1);

}):_0x124d2a(this,function(_0x57950f){
var _0x2865e8;
if(_0x1dc385&&void 0x0===_0x57950f){
if((_0x2865e8=_0x1efc96['get'](_0x1dc385,_0xfad9d1),void 0x0!==_0x2865e8)||(_0x2865e8=_0x1ffe8b(_0x1dc385,_0xfad9d1),void 0x0!==_0x2865e8))return _0x2865e8;

}else this['each'](function(){
_0x1efc96['set'](this,_0xfad9d1,_0x57950f);

});

},null,_0x3fad67,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x151124){
return this['each'](function(){
_0x1efc96['remove'](this,_0x151124);

});

}
}),_0x23d47c['extend']({
'queue':function(_0x4c8d55,_0x132cf7,_0x19e6ea){
var _0x2a3d06;
if(_0x4c8d55)return _0x132cf7=(_0x132cf7||'fx')+'queue',_0x2a3d06=_0xb1830e['get'](_0x4c8d55,_0x132cf7),_0x19e6ea&&(!_0x2a3d06||Array['isArray'](_0x19e6ea)?_0x2a3d06=_0xb1830e['access'](_0x4c8d55,_0x132cf7,_0x23d47c['makeArray'](_0x19e6ea)):_0x2a3d06['push'](_0x19e6ea)),_0x2a3d06||[];

},'dequeue':function(_0x1e5795,_0x32c2fd){
_0x32c2fd=_0x32c2fd||'fx';
var _0x151007=_0x23d47c['queue'](_0x1e5795,_0x32c2fd),_0xc64643=_0x151007['length'],_0x44ebce=_0x151007['shift'](),_0x43c907=_0x23d47c['_queueHooks'](_0x1e5795,_0x32c2fd),_0x1d21a5=function(){
_0x23d47c['dequeue'](_0x1e5795,_0x32c2fd);

};
'inprogress'===_0x44ebce&&(_0x44ebce=_0x151007['shift'](),_0xc64643--),_0x44ebce&&('fx'===_0x32c2fd&&_0x151007['unshift']('inprogress'),delete _0x43c907['stop'],_0x44ebce['call'](_0x1e5795,_0x1d21a5,_0x43c907)),!_0xc64643&&_0x43c907&&_0x43c907['empty']['fire']();

},'_queueHooks':function(_0x4ad0ca,_0x4593d1){
var _0x42ec79=_0x4593d1+'queueHooks';
return _0xb1830e['get'](_0x4ad0ca,_0x42ec79)||_0xb1830e['access'](_0x4ad0ca,_0x42ec79,{
'empty':_0x23d47c['Callbacks']('once\x20memory')['add'](function(){
_0xb1830e['remove'](_0x4ad0ca,[_0x4593d1+'queue',_0x42ec79]);

})
});

}
}),_0x23d47c['fn']['extend']({
'queue':function(_0x13376d,_0x3d0bf1){
var _0x20bf21=0x2;
return'string'!=typeof _0x13376d&&(_0x3d0bf1=_0x13376d,_0x13376d='fx',_0x20bf21--),arguments['length']<_0x20bf21?_0x23d47c['queue'](this[0x0],_0x13376d):void 0x0===_0x3d0bf1?this:this['each'](function(){
var _0x33a059=_0x23d47c['queue'](this,_0x13376d,_0x3d0bf1);
_0x23d47c['_queueHooks'](this,_0x13376d),'fx'===_0x13376d&&'inprogress'!==_0x33a059[0x0]&&_0x23d47c['dequeue'](this,_0x13376d);

});

},'dequeue':function(_0x1c873f){
return this['each'](function(){
_0x23d47c['dequeue'](this,_0x1c873f);

});

},'clearQueue':function(_0x500d98){
return this['queue'](_0x500d98||'fx',[]);

},'promise':function(_0x2c0a31,_0x4dffaf){
var _0x17a823,_0x5b54be=0x1,_0x25fc3c=_0x23d47c['Deferred'](),_0x4a8a5b=this,_0x24ccb2=this['length'],_0x2de002=function(){
--_0x5b54be||_0x25fc3c['resolveWith'](_0x4a8a5b,[_0x4a8a5b]);

};
'string'!=typeof _0x2c0a31&&(_0x4dffaf=_0x2c0a31,_0x2c0a31=void 0x0);
for(_0x2c0a31=_0x2c0a31||'fx';
_0x24ccb2--;
)(_0x17a823=_0xb1830e['get'](_0x4a8a5b[_0x24ccb2],_0x2c0a31+'queueHooks'))&&_0x17a823['empty']&&(_0x5b54be++,_0x17a823['empty']['add'](_0x2de002));
return _0x2de002(),_0x25fc3c['promise'](_0x4dffaf);

}
});
var _0x1775c6=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4c9bbd=RegExp('^(?:([+-])=|)('+_0x1775c6+')([a-z%]*)$','i'),_0x4bd641=['Top','Right','Bottom','Left'],_0x29866e=function(_0x15a424,_0x2ac5be){
return _0x15a424=_0x2ac5be||_0x15a424,'none'===_0x15a424['style']['display']||''===_0x15a424['style']['display']&&_0x23d47c['contains'](_0x15a424['ownerDocument'],_0x15a424)&&'none'===_0x23d47c['css'](_0x15a424,'display');

},_0x19d019=function(_0x923cdf,_0x2122ee,_0x3726db,_0x266dcb){
var _0x1c96e1,_0x53e319={

};
for(_0x1c96e1 in _0x2122ee)_0x53e319[_0x1c96e1]=_0x923cdf['style'][_0x1c96e1],_0x923cdf['style'][_0x1c96e1]=_0x2122ee[_0x1c96e1];
_0x3726db=_0x3726db['apply'](_0x923cdf,_0x266dcb||[]);
for(_0x1c96e1 in _0x2122ee)_0x923cdf['style'][_0x1c96e1]=_0x53e319[_0x1c96e1];
return _0x3726db;

},_0x530aa9={

};
_0x23d47c['fn']['extend']({
'show':function(){
return _0x508e1d(this,!0x0);

},'hide':function(){
return _0x508e1d(this);

},'toggle':function(_0x164255){
return'boolean'==typeof _0x164255?_0x164255?this['show']():this['hide']():this['each'](function(){
_0x29866e(this)?_0x23d47c(this)['show']():_0x23d47c(this)['hide']();

});

}
});
var _0x5135bd=/^(?:checkbox|radio)$/i,_0x51d019=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x27d12d=/^$|\/(?:java|ecma)script/i,_0x1c9277={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x1c9277['optgroup']=_0x1c9277['option'],_0x1c9277['tbody']=_0x1c9277['tfoot']=_0x1c9277['colgroup']=_0x1c9277['caption']=_0x1c9277['thead'],_0x1c9277['th']=_0x1c9277['td'];
var _0xd87b45=/<|&#?\w+;
/,_0x596acb=_0x462120['createDocumentFragment']()['appendChild'](_0x462120['createElement']('div')),_0x1d059d=_0x462120['createElement']('input');
_0x1d059d['setAttribute']('type','radio'),_0x1d059d['setAttribute']('checked','checked'),_0x1d059d['setAttribute']('name','t'),_0x596acb['appendChild'](_0x1d059d),_0x4893db['checkClone']=_0x596acb['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x596acb['innerHTML']='<textarea>x</textarea>',_0x4893db['noCloneChecked']=!!_0x596acb['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x2718b0=_0x462120['documentElement'],_0x4f8ff4=/^key/,_0x4eac3c=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x247bc3=/^([^.]*)(?:\.(.+)|)/;
_0x23d47c['event']={
'global':{

},'add':function(_0x3f2f28,_0x4aabf6,_0x27858c,_0x494609,_0x8767eb){
var _0x51ac81,_0x32d9c7,_0x35e1fe,_0x46a9e5,_0x1c54ba,_0x5d249d,_0x59a0d1,_0x858403,_0x2a2f5e,_0x233bbf;
if(_0x1c54ba=_0xb1830e['get'](_0x3f2f28)){
_0x27858c['handler']&&(_0x51ac81=_0x27858c,_0x27858c=_0x51ac81['handler'],_0x8767eb=_0x51ac81['selector']),_0x8767eb&&_0x23d47c['find']['matchesSelector'](_0x2718b0,_0x8767eb),_0x27858c['guid']||(_0x27858c['guid']=_0x23d47c['guid']++),(_0x46a9e5=_0x1c54ba['events'])||(_0x46a9e5=_0x1c54ba['events']={

}),(_0x32d9c7=_0x1c54ba['handle'])||(_0x32d9c7=_0x1c54ba['handle']=function(_0x24f8dd){
return'undefined'!=typeof _0x23d47c&&_0x23d47c['event']['triggered']!==_0x24f8dd['type']?_0x23d47c['event']['dispatch']['apply'](_0x3f2f28,arguments):void 0x0;

}),_0x4aabf6=(_0x4aabf6||'')['match'](_0x23c0f1)||[''];
for(_0x1c54ba=_0x4aabf6['length'];
_0x1c54ba--;
)_0x35e1fe=_0x247bc3['exec'](_0x4aabf6[_0x1c54ba])||[],_0x2a2f5e=_0x233bbf=_0x35e1fe[0x1],_0x35e1fe=(_0x35e1fe[0x2]||'')['split']('.')['sort'](),_0x2a2f5e&&(_0x59a0d1=_0x23d47c['event']['special'][_0x2a2f5e]||{

},_0x2a2f5e=(_0x8767eb?_0x59a0d1['delegateType']:_0x59a0d1['bindType'])||_0x2a2f5e,_0x59a0d1=_0x23d47c['event']['special'][_0x2a2f5e]||{

},_0x5d249d=_0x23d47c['extend']({
'type':_0x2a2f5e,'origType':_0x233bbf,'data':_0x494609,'handler':_0x27858c,'guid':_0x27858c['guid'],'selector':_0x8767eb,'needsContext':_0x8767eb&&_0x23d47c['expr']['match']['needsContext']['test'](_0x8767eb),'namespace':_0x35e1fe['join']('.')
},_0x51ac81),(_0x858403=_0x46a9e5[_0x2a2f5e])||(_0x858403=_0x46a9e5[_0x2a2f5e]=[],_0x858403['delegateCount']=0x0,_0x59a0d1['setup']&&!0x1!==_0x59a0d1['setup']['call'](_0x3f2f28,_0x494609,_0x35e1fe,_0x32d9c7)||_0x3f2f28['addEventListener']&&_0x3f2f28['addEventListener'](_0x2a2f5e,_0x32d9c7)),_0x59a0d1['add']&&(_0x59a0d1['add']['call'](_0x3f2f28,_0x5d249d),_0x5d249d['handler']['guid']||(_0x5d249d['handler']['guid']=_0x27858c['guid'])),_0x8767eb?_0x858403['splice'](_0x858403['delegateCount']++,0x0,_0x5d249d):_0x858403['push'](_0x5d249d),_0x23d47c['event']['global'][_0x2a2f5e]=!0x0);

}
},'remove':function(_0x4f790c,_0x4f48e3,_0xc32962,_0x5454c2,_0x5eb2f4){
var _0x916ddc,_0x1d62d0,_0x4f541b,_0x50957e,_0x704c5c,_0x2d2325,_0x4b1132,_0x20ee89,_0x1d4ace,_0x4ceb97,_0x518708,_0x4f76ec=_0xb1830e['hasData'](_0x4f790c)&&_0xb1830e['get'](_0x4f790c);
if(_0x4f76ec&&(_0x50957e=_0x4f76ec['events'])){
_0x4f48e3=(_0x4f48e3||'')['match'](_0x23c0f1)||[''];
for(_0x704c5c=_0x4f48e3['length'];
_0x704c5c--;
)if(_0x4f541b=_0x247bc3['exec'](_0x4f48e3[_0x704c5c])||[],_0x1d4ace=_0x518708=_0x4f541b[0x1],_0x4ceb97=(_0x4f541b[0x2]||'')['split']('.')['sort'](),_0x1d4ace){
_0x4b1132=_0x23d47c['event']['special'][_0x1d4ace]||{

},_0x1d4ace=(_0x5454c2?_0x4b1132['delegateType']:_0x4b1132['bindType'])||_0x1d4ace,_0x20ee89=_0x50957e[_0x1d4ace]||[],_0x4f541b=_0x4f541b[0x2]&&RegExp('(^|\x5c.)'+_0x4ceb97['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x1d62d0=_0x916ddc=_0x20ee89['length'];
_0x916ddc--;
)_0x2d2325=_0x20ee89[_0x916ddc],!_0x5eb2f4&&_0x518708!==_0x2d2325['origType']||_0xc32962&&_0xc32962['guid']!==_0x2d2325['guid']||_0x4f541b&&!_0x4f541b['test'](_0x2d2325['namespace'])||_0x5454c2&&_0x5454c2!==_0x2d2325['selector']&&('**'!==_0x5454c2||!_0x2d2325['selector'])||(_0x20ee89['splice'](_0x916ddc,0x1),_0x2d2325['selector']&&_0x20ee89['delegateCount']--,_0x4b1132['remove']&&_0x4b1132['remove']['call'](_0x4f790c,_0x2d2325));
_0x1d62d0&&!_0x20ee89['length']&&(_0x4b1132['teardown']&&!0x1!==_0x4b1132['teardown']['call'](_0x4f790c,_0x4ceb97,_0x4f76ec['handle'])||_0x23d47c['removeEvent'](_0x4f790c,_0x1d4ace,_0x4f76ec['handle']),delete _0x50957e[_0x1d4ace]);

}else{
for(_0x1d4ace in _0x50957e)_0x23d47c['event']['remove'](_0x4f790c,_0x1d4ace+_0x4f48e3[_0x704c5c],_0xc32962,_0x5454c2,!0x0);

}_0x23d47c['isEmptyObject'](_0x50957e)&&_0xb1830e['remove'](_0x4f790c,'handle\x20events');

}
},'dispatch':function(_0x54aa08){
var _0xf6d75e=_0x23d47c['event']['fix'](_0x54aa08),_0x1ae31a,_0x29d349,_0x3568ba,_0x372f5b,_0x136b62,_0x2dc5df,_0xecf354=Array(arguments['length']);
_0x29d349=(_0xb1830e['get'](this,'events')||{

})[_0xf6d75e['type']]||[];
var _0x35d5cb=_0x23d47c['event']['special'][_0xf6d75e['type']]||{

};
_0xecf354[0x0]=_0xf6d75e;
for(_0x1ae31a=0x1;
_0x1ae31a<arguments['length'];
_0x1ae31a++)_0xecf354[_0x1ae31a]=arguments[_0x1ae31a];
if(_0xf6d75e['delegateTarget']=this,!_0x35d5cb['preDispatch']||!0x1!==_0x35d5cb['preDispatch']['call'](this,_0xf6d75e)){
_0x2dc5df=_0x23d47c['event']['handlers']['call'](this,_0xf6d75e,_0x29d349);
for(_0x1ae31a=0x0;
(_0x372f5b=_0x2dc5df[_0x1ae31a++])&&!_0xf6d75e['isPropagationStopped']();
){
_0xf6d75e['currentTarget']=_0x372f5b['elem'];
for(_0x29d349=0x0;
(_0x136b62=_0x372f5b['handlers'][_0x29d349++])&&!_0xf6d75e['isImmediatePropagationStopped']();
)_0xf6d75e['rnamespace']&&!_0xf6d75e['rnamespace']['test'](_0x136b62['namespace'])||(_0xf6d75e['handleObj']=_0x136b62,_0xf6d75e['data']=_0x136b62['data'],_0x3568ba=((_0x23d47c['event']['special'][_0x136b62['origType']]||{

})['handle']||_0x136b62['handler'])['apply'](_0x372f5b['elem'],_0xecf354),void 0x0!==_0x3568ba&&!0x1===(_0xf6d75e['result']=_0x3568ba)&&(_0xf6d75e['preventDefault'](),_0xf6d75e['stopPropagation']()));

}return _0x35d5cb['postDispatch']&&_0x35d5cb['postDispatch']['call'](this,_0xf6d75e),_0xf6d75e['result'];

}
},'handlers':function(_0x15b20d,_0x370db2){
var _0xb70264,_0x4e9b83,_0x1944b9,_0x3802b4,_0x1a4f3f,_0x128c68=[],_0x44eca2=_0x370db2['delegateCount'],_0x1b6d9a=_0x15b20d['target'];
if(_0x44eca2&&_0x1b6d9a['nodeType']&&!('click'===_0x15b20d['type']&&0x1<=_0x15b20d['button'])){
for(;
_0x1b6d9a!==this;
_0x1b6d9a=_0x1b6d9a['parentNode']||this)if(0x1===_0x1b6d9a['nodeType']&&('click'!==_0x15b20d['type']||!0x0!==_0x1b6d9a['disabled'])){
_0x3802b4=[],_0x1a4f3f={

};
for(_0xb70264=0x0;
_0xb70264<_0x44eca2;
_0xb70264++)_0x4e9b83=_0x370db2[_0xb70264],_0x1944b9=_0x4e9b83['selector']+'\x20',void 0x0===_0x1a4f3f[_0x1944b9]&&(_0x1a4f3f[_0x1944b9]=_0x4e9b83['needsContext']?-0x1<_0x23d47c(_0x1944b9,this)['index'](_0x1b6d9a):_0x23d47c['find'](_0x1944b9,this,null,[_0x1b6d9a])['length']),_0x1a4f3f[_0x1944b9]&&_0x3802b4['push'](_0x4e9b83);
_0x3802b4['length']&&_0x128c68['push']({
'elem':_0x1b6d9a,'handlers':_0x3802b4
});

}
}return _0x1b6d9a=this,_0x44eca2<_0x370db2['length']&&_0x128c68['push']({
'elem':_0x1b6d9a,'handlers':_0x370db2['slice'](_0x44eca2)
}),_0x128c68;

},'addProp':function(_0x524a22,_0x5a137d){
Object['defineProperty'](_0x23d47c['Event']['prototype'],_0x524a22,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x23d47c['isFunction'](_0x5a137d)?function(){
if(this['originalEvent'])return _0x5a137d(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x524a22];

},'set':function(_0x4cde10){
Object['defineProperty'](this,_0x524a22,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x4cde10
});

}
});

},'fix':function(_0x56e87f){
return _0x56e87f[_0x23d47c['expando']]?_0x56e87f:new _0x23d47c['Event'](_0x56e87f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4c5239()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4c5239()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x1ebed2(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xb6f3db){
return _0x1ebed2(_0xb6f3db['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x4bf123){
void 0x0!==_0x4bf123['result']&&_0x4bf123['originalEvent']&&(_0x4bf123['originalEvent']['returnValue']=_0x4bf123['result']);

}
}
}
},_0x23d47c['removeEvent']=function(_0x57fb23,_0x37a78d,_0x3407fe){
_0x57fb23['removeEventListener']&&_0x57fb23['removeEventListener'](_0x37a78d,_0x3407fe);

},_0x23d47c['Event']=function(_0xa809bf,_0x275dc9){
return this instanceof _0x23d47c['Event']?(_0xa809bf&&_0xa809bf['type']?(this['originalEvent']=_0xa809bf,this['type']=_0xa809bf['type'],this['isDefaultPrevented']=_0xa809bf['defaultPrevented']||void 0x0===_0xa809bf['defaultPrevented']&&!0x1===_0xa809bf['returnValue']?_0x48916e:_0x583318,this['target']=_0xa809bf['target']&&0x3===_0xa809bf['target']['nodeType']?_0xa809bf['target']['parentNode']:_0xa809bf['target'],this['currentTarget']=_0xa809bf['currentTarget'],this['relatedTarget']=_0xa809bf['relatedTarget']):this['type']=_0xa809bf,_0x275dc9&&_0x23d47c['extend'](this,_0x275dc9),this['timeStamp']=_0xa809bf&&_0xa809bf['timeStamp']||_0x23d47c['now'](),void(this[_0x23d47c['expando']]=!0x0)):new _0x23d47c['Event'](_0xa809bf,_0x275dc9);

},_0x23d47c['Event']['prototype']={
'constructor':_0x23d47c['Event'],'isDefaultPrevented':_0x583318,'isPropagationStopped':_0x583318,'isImmediatePropagationStopped':_0x583318,'isSimulated':!0x1,'preventDefault':function(){
var _0x4b1da7=this['originalEvent'];
this['isDefaultPrevented']=_0x48916e,_0x4b1da7&&!this['isSimulated']&&_0x4b1da7['preventDefault']();

},'stopPropagation':function(){
var _0x3a6304=this['originalEvent'];
this['isPropagationStopped']=_0x48916e,_0x3a6304&&!this['isSimulated']&&_0x3a6304['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x4978e4=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x48916e,_0x4978e4&&!this['isSimulated']&&_0x4978e4['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x23d47c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x44ba05){
var _0x2ed512=_0x44ba05['button'];
return null==_0x44ba05['which']&&_0x4f8ff4['test'](_0x44ba05['type'])?null!=_0x44ba05['charCode']?_0x44ba05['charCode']:_0x44ba05['keyCode']:!_0x44ba05['which']&&void 0x0!==_0x2ed512&&_0x4eac3c['test'](_0x44ba05['type'])?0x1&_0x2ed512?0x1:0x2&_0x2ed512?0x3:0x4&_0x2ed512?0x2:0x0:_0x44ba05['which'];

}
},_0x23d47c['event']['addProp']),_0x23d47c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x13f184,_0x3aa6ad){
_0x23d47c['event']['special'][_0x13f184]={
'delegateType':_0x3aa6ad,'bindType':_0x3aa6ad,'handle':function(_0x16ce6e){
var _0x491121,_0x255c3a=_0x16ce6e['relatedTarget'],_0x41ffe3=_0x16ce6e['handleObj'];
return _0x255c3a&&(_0x255c3a===this||_0x23d47c['contains'](this,_0x255c3a))||(_0x16ce6e['type']=_0x41ffe3['origType'],_0x491121=_0x41ffe3['handler']['apply'](this,arguments),_0x16ce6e['type']=_0x3aa6ad),_0x491121;

}
};

}),_0x23d47c['fn']['extend']({
'on':function(_0x459086,_0x3886e4,_0x4f0bbd,_0x55e11e){
return _0x213795(this,_0x459086,_0x3886e4,_0x4f0bbd,_0x55e11e);

},'one':function(_0x2a82eb,_0x3988e0,_0x37d7de,_0x54b384){
return _0x213795(this,_0x2a82eb,_0x3988e0,_0x37d7de,_0x54b384,0x1);

},'off':function(_0x50aa17,_0x377ecd,_0x1877d9){
var _0x50ab45,_0x1df9f8;
if(_0x50aa17&&_0x50aa17['preventDefault']&&_0x50aa17['handleObj'])return _0x50ab45=_0x50aa17['handleObj'],_0x23d47c(_0x50aa17['delegateTarget'])['off'](_0x50ab45['namespace']?_0x50ab45['origType']+'.'+_0x50ab45['namespace']:_0x50ab45['origType'],_0x50ab45['selector'],_0x50ab45['handler']),this;
if('object'==typeof _0x50aa17){
for(_0x1df9f8 in _0x50aa17)this['off'](_0x1df9f8,_0x377ecd,_0x50aa17[_0x1df9f8]);
return this;

}return!0x1!==_0x377ecd&&'function'!=typeof _0x377ecd||(_0x1877d9=_0x377ecd,_0x377ecd=void 0x0),!0x1===_0x1877d9&&(_0x1877d9=_0x583318),this['each'](function(){
_0x23d47c['event']['remove'](this,_0x50aa17,_0x1877d9,_0x377ecd);

});

}
});
var _0x1a7137=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4bdc5d=/<script|<style|<link/i,_0x12ec5c=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x981f2=/^true\/(.*)/,_0x4a799d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x23d47c['extend']({
'htmlPrefilter':function(_0x39c978){
return _0x39c978['replace'](_0x1a7137,'<$1></$2>');

},'clone':function(_0x353822,_0x1107a5,_0x4dd65a){
var _0x2ba92e,_0x575e4b,_0x256d4d,_0x25456a,_0x27ca19=_0x353822['cloneNode'](!0x0),_0x57f66c=_0x23d47c['contains'](_0x353822['ownerDocument'],_0x353822);
if(!_0x4893db['noCloneChecked']&&!(0x1!==_0x353822['nodeType']&&0xb!==_0x353822['nodeType']||_0x23d47c['isXMLDoc'](_0x353822))){
_0x25456a=_0x4d5fd1(_0x27ca19),_0x256d4d=_0x4d5fd1(_0x353822),_0x2ba92e=0x0;
for(_0x575e4b=_0x256d4d['length'];
_0x2ba92e<_0x575e4b;
_0x2ba92e++){
var _0x2df4f0=_0x256d4d[_0x2ba92e],_0x434748=_0x25456a[_0x2ba92e],_0x125e8a=_0x434748['nodeName']['toLowerCase']();
'input'===_0x125e8a&&_0x5135bd['test'](_0x2df4f0['type'])?_0x434748['checked']=_0x2df4f0['checked']:'input'!==_0x125e8a&&'textarea'!==_0x125e8a||(_0x434748['defaultValue']=_0x2df4f0['defaultValue']);

}
}if(_0x1107a5){
if(_0x4dd65a){
_0x256d4d=_0x256d4d||_0x4d5fd1(_0x353822),_0x25456a=_0x25456a||_0x4d5fd1(_0x27ca19),_0x2ba92e=0x0;
for(_0x575e4b=_0x256d4d['length'];
_0x2ba92e<_0x575e4b;
_0x2ba92e++)_0x5f5ba9(_0x256d4d[_0x2ba92e],_0x25456a[_0x2ba92e]);

}else _0x5f5ba9(_0x353822,_0x27ca19);

}return _0x25456a=_0x4d5fd1(_0x27ca19,'script'),0x0<_0x25456a['length']&&_0x19918f(_0x25456a,!_0x57f66c&&_0x4d5fd1(_0x353822,'script')),_0x27ca19;

},'cleanData':function(_0x191e4d){
for(var _0x4b68b9,_0x1ae44f,_0x1f11e0,_0x12c5fb=_0x23d47c['event']['special'],_0x3e882c=0x0;
void 0x0!==(_0x1ae44f=_0x191e4d[_0x3e882c]);
_0x3e882c++)if(_0x3717f5(_0x1ae44f)){
if(_0x4b68b9=_0x1ae44f[_0xb1830e['expando']]){
if(_0x4b68b9['events']){
for(_0x1f11e0 in _0x4b68b9['events'])_0x12c5fb[_0x1f11e0]?_0x23d47c['event']['remove'](_0x1ae44f,_0x1f11e0):_0x23d47c['removeEvent'](_0x1ae44f,_0x1f11e0,_0x4b68b9['handle']);

}_0x1ae44f[_0xb1830e['expando']]=void 0x0;

}_0x1ae44f[_0x1efc96['expando']]&&(_0x1ae44f[_0x1efc96['expando']]=void 0x0);

}
}
}),_0x23d47c['fn']['extend']({
'detach':function(_0x4160f2){
return _0x36ec1a(this,_0x4160f2,!0x0);

},'remove':function(_0x360fec){
return _0x36ec1a(this,_0x360fec);

},'text':function(_0x116dd7){
return _0x124d2a(this,function(_0x318b25){
return void 0x0===_0x318b25?_0x23d47c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x318b25);

});

},null,_0x116dd7,arguments['length']);

},'append':function(){
return _0x7c066c(this,arguments,function(_0x21089d){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x34f4c3(this,_0x21089d)['appendChild'](_0x21089d);

});

},'prepend':function(){
return _0x7c066c(this,arguments,function(_0x2d73f0){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x378484=_0x34f4c3(this,_0x2d73f0);
_0x378484['insertBefore'](_0x2d73f0,_0x378484['firstChild']);

}
});

},'before':function(){
return _0x7c066c(this,arguments,function(_0x1d8bdb){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1d8bdb,this);

});

},'after':function(){
return _0x7c066c(this,arguments,function(_0xe54a79){
this['parentNode']&&this['parentNode']['insertBefore'](_0xe54a79,this['nextSibling']);

});

},'empty':function(){
for(var _0x2d3cb2,_0x36aed8=0x0;
null!=(_0x2d3cb2=this[_0x36aed8]);
_0x36aed8++)0x1===_0x2d3cb2['nodeType']&&(_0x23d47c['cleanData'](_0x4d5fd1(_0x2d3cb2,!0x1)),_0x2d3cb2['textContent']='');
return this;

},'clone':function(_0x2d3eca,_0x3141fd){
return _0x2d3eca=null!=_0x2d3eca&&_0x2d3eca,_0x3141fd=null==_0x3141fd?_0x2d3eca:_0x3141fd,this['map'](function(){
return _0x23d47c['clone'](this,_0x2d3eca,_0x3141fd);

});

},'html':function(_0x16ea51){
return _0x124d2a(this,function(_0x29a66c){
var _0x2265a5=this[0x0]||{

},_0x3102a0=0x0,_0x450496=this['length'];
if(void 0x0===_0x29a66c&&0x1===_0x2265a5['nodeType'])return _0x2265a5['innerHTML'];
if('string'==typeof _0x29a66c&&!_0x4bdc5d['test'](_0x29a66c)&&!_0x1c9277[(_0x51d019['exec'](_0x29a66c)||['',''])[0x1]['toLowerCase']()]){
_0x29a66c=_0x23d47c['htmlPrefilter'](_0x29a66c);
try{
for(;
_0x3102a0<_0x450496;
_0x3102a0++)_0x2265a5=this[_0x3102a0]||{

},0x1===_0x2265a5['nodeType']&&(_0x23d47c['cleanData'](_0x4d5fd1(_0x2265a5,!0x1)),_0x2265a5['innerHTML']=_0x29a66c);
_0x2265a5=0x0;

}catch(_0x2ec908){

}
}_0x2265a5&&this['empty']()['append'](_0x29a66c);

},null,_0x16ea51,arguments['length']);

},'replaceWith':function(){
var _0xc81f53=[];
return _0x7c066c(this,arguments,function(_0x47f384){
var _0x1de3ef=this['parentNode'];
0x0>_0x23d47c['inArray'](this,_0xc81f53)&&(_0x23d47c['cleanData'](_0x4d5fd1(this)),_0x1de3ef&&_0x1de3ef['replaceChild'](_0x47f384,this));

},_0xc81f53);

}
}),_0x23d47c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1f6434,_0x5e7eb0){
_0x23d47c['fn'][_0x1f6434]=function(_0x51612){
for(var _0x3eba2a=[],_0x47a657=_0x23d47c(_0x51612),_0x327596=_0x47a657['length']-0x1,_0x5da1e3=0x0;
_0x5da1e3<=_0x327596;
_0x5da1e3++)_0x51612=_0x5da1e3===_0x327596?this:this['clone'](!0x0),_0x23d47c(_0x47a657[_0x5da1e3])[_0x5e7eb0](_0x51612),_0x61250d['apply'](_0x3eba2a,_0x51612['get']());
return this['pushStack'](_0x3eba2a);

};

});
var _0x3f5774=/^margin/,_0x53cd61=RegExp('^('+_0x1775c6+')(?!px)[a-z%]+$','i'),_0x5ddb61=function(_0x22931c){
var _0x2f6195=_0x22931c['ownerDocument']['defaultView'];
return _0x2f6195&&_0x2f6195['opener']||(_0x2f6195=_0x550b33),_0x2f6195['getComputedStyle'](_0x22931c);

},_0x5e1895=function(){
if(_0x5239ed){
_0x5239ed['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x5239ed['innerHTML']='',_0x2718b0['appendChild'](_0x3e79e8);
var _0x12db54=_0x550b33['getComputedStyle'](_0x5239ed);
_0x160d65='1%'!==_0x12db54['top'],_0xd3788d='2px'===_0x12db54['marginLeft'],_0x247c8b='4px'===_0x12db54['width'],_0x5239ed['style']['marginRight']='50%',_0x4e673a='4px'===_0x12db54['marginRight'],_0x2718b0['removeChild'](_0x3e79e8),_0x5239ed=null;

}
},_0x160d65,_0x247c8b,_0x4e673a,_0xd3788d,_0x3e79e8=_0x462120['createElement']('div'),_0x5239ed=_0x462120['createElement']('div');
_0x5239ed['style']&&(_0x5239ed['style']['backgroundClip']='content-box',_0x5239ed['cloneNode'](!0x0)['style']['backgroundClip']='',_0x4893db['clearCloneStyle']='content-box'===_0x5239ed['style']['backgroundClip'],_0x3e79e8['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x3e79e8['appendChild'](_0x5239ed),_0x23d47c['extend'](_0x4893db,{
'pixelPosition':function(){
return _0x5e1895(),_0x160d65;

},'boxSizingReliable':function(){
return _0x5e1895(),_0x247c8b;

},'pixelMarginRight':function(){
return _0x5e1895(),_0x4e673a;

},'reliableMarginLeft':function(){
return _0x5e1895(),_0xd3788d;

}
})),!0x0;
var _0x2c2f68=/^(none|table(?!-c[ea]).+)/,_0x5b5029=/^--/,_0x3899bc={
'position':'absolute','visibility':'hidden','display':'block'
},_0x3b4a89={
'letterSpacing':'0','fontWeight':'400'
},_0x55290b=['Webkit','Moz','ms'],_0x2ebe1c=_0x462120['createElement']('div')['style'];
_0x23d47c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x69c89a,_0x4d3d55){
if(_0x4d3d55){
var _0x5e5977=_0x10bb18(_0x69c89a,'opacity');
return''===_0x5e5977?'1':_0x5e5977;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x31af8a,_0x319607,_0x2eb8b6,_0x11e9e8){
if(_0x31af8a&&0x3!==_0x31af8a['nodeType']&&0x8!==_0x31af8a['nodeType']&&_0x31af8a['style']){
var _0x1b5c1f,_0x35d21a,_0x1b6d77,_0x5f2f59=_0x23d47c['camelCase'](_0x319607),_0x39d423=_0x5b5029['test'](_0x319607),_0x2bd11e=_0x31af8a['style'];
return _0x39d423||(_0x319607=_0x2d44c0(_0x5f2f59)),_0x1b6d77=_0x23d47c['cssHooks'][_0x319607]||_0x23d47c['cssHooks'][_0x5f2f59],void 0x0===_0x2eb8b6?_0x1b6d77&&'get'in _0x1b6d77&&void 0x0!==(_0x1b5c1f=_0x1b6d77['get'](_0x31af8a,!0x1,_0x11e9e8))?_0x1b5c1f:_0x2bd11e[_0x319607]:(_0x35d21a=typeof _0x2eb8b6,'string'===_0x35d21a&&(_0x1b5c1f=_0x4c9bbd['exec'](_0x2eb8b6))&&_0x1b5c1f[0x1]&&(_0x2eb8b6=_0xdbc5f(_0x31af8a,_0x319607,_0x1b5c1f),_0x35d21a='number'),null!=_0x2eb8b6&&_0x2eb8b6===_0x2eb8b6&&('number'===_0x35d21a&&(_0x2eb8b6+=_0x1b5c1f&&_0x1b5c1f[0x3]||(_0x23d47c['cssNumber'][_0x5f2f59]?'':'px')),_0x4893db['clearCloneStyle']||''!==_0x2eb8b6||0x0!==_0x319607['indexOf']('background')||(_0x2bd11e[_0x319607]='inherit'),_0x1b6d77&&'set'in _0x1b6d77&&void 0x0===(_0x2eb8b6=_0x1b6d77['set'](_0x31af8a,_0x2eb8b6,_0x11e9e8))||(_0x39d423?_0x2bd11e['setProperty'](_0x319607,_0x2eb8b6):_0x2bd11e[_0x319607]=_0x2eb8b6)),void 0x0);

}
},'css':function(_0x44698d,_0x549e22,_0x1c82c6,_0x236c61){
var _0x3565a8,_0x4227d4,_0x38df71,_0x3c6300=_0x23d47c['camelCase'](_0x549e22);
return _0x5b5029['test'](_0x549e22)||(_0x549e22=_0x2d44c0(_0x3c6300)),_0x38df71=_0x23d47c['cssHooks'][_0x549e22]||_0x23d47c['cssHooks'][_0x3c6300],_0x38df71&&'get'in _0x38df71&&(_0x3565a8=_0x38df71['get'](_0x44698d,!0x0,_0x1c82c6)),void 0x0===_0x3565a8&&(_0x3565a8=_0x10bb18(_0x44698d,_0x549e22,_0x236c61)),'normal'===_0x3565a8&&_0x549e22 in _0x3b4a89&&(_0x3565a8=_0x3b4a89[_0x549e22]),''===_0x1c82c6||_0x1c82c6?(_0x4227d4=parseFloat(_0x3565a8),!0x0===_0x1c82c6||isFinite(_0x4227d4)?_0x4227d4||0x0:_0x3565a8):_0x3565a8;

}
}),_0x23d47c['each'](['height','width'],function(_0x24bea8,_0x466b90){
_0x23d47c['cssHooks'][_0x466b90]={
'get':function(_0x5284e8,_0x5c1e37,_0x31161e){
if(_0x5c1e37)return!_0x2c2f68['test'](_0x23d47c['css'](_0x5284e8,'display'))||_0x5284e8['getClientRects']()['length']&&_0x5284e8['getBoundingClientRect']()['width']?_0x21ecf3(_0x5284e8,_0x466b90,_0x31161e):_0x19d019(_0x5284e8,_0x3899bc,function(){
return _0x21ecf3(_0x5284e8,_0x466b90,_0x31161e);

});

},'set':function(_0x325a6e,_0xbdcb53,_0x1afde7){
var _0xcf6832,_0x3c2cda=_0x1afde7&&_0x5ddb61(_0x325a6e);
return _0x1afde7=_0x1afde7&&_0x414dff(_0x325a6e,_0x466b90,_0x1afde7,'border-box'===_0x23d47c['css'](_0x325a6e,'boxSizing',!0x1,_0x3c2cda),_0x3c2cda),(_0x1afde7&&(_0xcf6832=_0x4c9bbd['exec'](_0xbdcb53))&&'px'!==(_0xcf6832[0x3]||'px')&&(_0x325a6e['style'][_0x466b90]=_0xbdcb53,_0xbdcb53=_0x23d47c['css'](_0x325a6e,_0x466b90)),_0x2cb6bb(_0x325a6e,_0xbdcb53,_0x1afde7));

}
};

}),_0x23d47c['cssHooks']['marginLeft']=_0x58741e(_0x4893db['reliableMarginLeft'],function(_0x53e21b,_0x407fad){
if(_0x407fad)return(parseFloat(_0x10bb18(_0x53e21b,'marginLeft'))||_0x53e21b['getBoundingClientRect']()['left']-_0x19d019(_0x53e21b,{
'marginLeft':0x0
},function(){
return _0x53e21b['getBoundingClientRect']()['left'];

}))+'px';

}),_0x23d47c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x96271a,_0x36af98){
_0x23d47c['cssHooks'][_0x96271a+_0x36af98]={
'expand':function(_0x17cd00){
var _0x5b3102=0x0,_0x6bc36a={

};
for(_0x17cd00='string'==typeof _0x17cd00?_0x17cd00['split']('\x20'):[_0x17cd00];
0x4>_0x5b3102;
_0x5b3102++)_0x6bc36a[_0x96271a+_0x4bd641[_0x5b3102]+_0x36af98]=_0x17cd00[_0x5b3102]||_0x17cd00[_0x5b3102-0x2]||_0x17cd00[0x0];
return _0x6bc36a;

}
},_0x3f5774['test'](_0x96271a)||(_0x23d47c['cssHooks'][_0x96271a+_0x36af98]['set']=_0x2cb6bb);

}),_0x23d47c['fn']['extend']({
'css':function(_0xb83b6d,_0x302f14){
return _0x124d2a(this,function(_0x2ba2be,_0x473d87,_0x2d88cd){
var _0x9b1b01,_0x56f853={

},_0x307aa1=0x0;
if(Array['isArray'](_0x473d87)){
_0x2d88cd=_0x5ddb61(_0x2ba2be);
for(_0x9b1b01=_0x473d87['length'];
_0x307aa1<_0x9b1b01;
_0x307aa1++)_0x56f853[_0x473d87[_0x307aa1]]=_0x23d47c['css'](_0x2ba2be,_0x473d87[_0x307aa1],!0x1,_0x2d88cd);
return _0x56f853;

}return void 0x0!==_0x2d88cd?_0x23d47c['style'](_0x2ba2be,_0x473d87,_0x2d88cd):_0x23d47c['css'](_0x2ba2be,_0x473d87);

},_0xb83b6d,_0x302f14,0x1<arguments['length']);

}
}),_0x23d47c['Tween']=_0x3b89d3,_0x3b89d3['prototype']={
'constructor':_0x3b89d3,'init':function(_0x4e24d8,_0x160f51,_0x4dee4e,_0x2f38ab,_0x1f0534,_0xbf61a5){
this['elem']=_0x4e24d8,this['prop']=_0x4dee4e,this['easing']=_0x1f0534||_0x23d47c['easing']['_default'],this['options']=_0x160f51,this['start']=this['now']=this['cur'](),this['end']=_0x2f38ab,this['unit']=_0xbf61a5||(_0x23d47c['cssNumber'][_0x4dee4e]?'':'px');

},'cur':function(){
var _0x4f0591=_0x3b89d3['propHooks'][this['prop']];
return _0x4f0591&&_0x4f0591['get']?_0x4f0591['get'](this):_0x3b89d3['propHooks']['_default']['get'](this);

},'run':function(_0x1d070c){
var _0x142058,_0x39a7f3=_0x3b89d3['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x142058=_0x23d47c['easing'][this['easing']](_0x1d070c,this['options']['duration']*_0x1d070c,0x0,0x1,this['options']['duration']):this['pos']=_0x142058=_0x1d070c,this['now']=(this['end']-this['start'])*_0x142058+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x39a7f3&&_0x39a7f3['set']?_0x39a7f3['set'](this):_0x3b89d3['propHooks']['_default']['set'](this),this;

}
},_0x3b89d3['prototype']['init']['prototype']=_0x3b89d3['prototype'],_0x3b89d3['propHooks']={
'_default':{
'get':function(_0x2b54f1){
var _0x54f971;
return 0x1!==_0x2b54f1['elem']['nodeType']||null!=_0x2b54f1['elem'][_0x2b54f1['prop']]&&null==_0x2b54f1['elem']['style'][_0x2b54f1['prop']]?_0x2b54f1['elem'][_0x2b54f1['prop']]:(_0x54f971=_0x23d47c['css'](_0x2b54f1['elem'],_0x2b54f1['prop'],''),_0x54f971&&'auto'!==_0x54f971?_0x54f971:0x0);

},'set':function(_0xdd66e){
_0x23d47c['fx']['step'][_0xdd66e['prop']]?_0x23d47c['fx']['step'][_0xdd66e['prop']](_0xdd66e):0x1!==_0xdd66e['elem']['nodeType']||null==_0xdd66e['elem']['style'][_0x23d47c['cssProps'][_0xdd66e['prop']]]&&!_0x23d47c['cssHooks'][_0xdd66e['prop']]?_0xdd66e['elem'][_0xdd66e['prop']]=_0xdd66e['now']:_0x23d47c['style'](_0xdd66e['elem'],_0xdd66e['prop'],_0xdd66e['now']+_0xdd66e['unit']);

}
}
},_0x3b89d3['propHooks']['scrollTop']=_0x3b89d3['propHooks']['scrollLeft']={
'set':function(_0x69e280){
_0x69e280['elem']['nodeType']&&_0x69e280['elem']['parentNode']&&(_0x69e280['elem'][_0x69e280['prop']]=_0x69e280['now']);

}
},_0x23d47c['easing']={
'linear':function(_0x2b0d2d){
return _0x2b0d2d;

},'swing':function(_0x24b7db){
return 0.5-Math['cos'](_0x24b7db*Math['PI'])/0x2;

},'_default':'swing'
},_0x23d47c['fx']=_0x3b89d3['prototype']['init'],_0x23d47c['fx']['step']={

};
var _0x4a7900,_0x288103,_0x1a97bd=/^(?:toggle|show|hide)$/,_0x43e340=/queueHooks$/;
_0x23d47c['Animation']=_0x23d47c['extend'](_0x164c88,{
'tweeners':{
'*':[function(_0x533967,_0x1d2b28){
var _0x4d1a55=this['createTween'](_0x533967,_0x1d2b28);
return _0xdbc5f(_0x4d1a55['elem'],_0x533967,_0x4c9bbd['exec'](_0x1d2b28),_0x4d1a55),_0x4d1a55;

}]
},'tweener':function(_0x5121b9,_0x257013){
_0x23d47c['isFunction'](_0x5121b9)?(_0x257013=_0x5121b9,_0x5121b9=['*']):_0x5121b9=_0x5121b9['match'](_0x23c0f1);
for(var _0x15c93e,_0x48c3b2=0x0,_0x876e21=_0x5121b9['length'];
_0x48c3b2<_0x876e21;
_0x48c3b2++)_0x15c93e=_0x5121b9[_0x48c3b2],_0x164c88['tweeners'][_0x15c93e]=_0x164c88['tweeners'][_0x15c93e]||[],_0x164c88['tweeners'][_0x15c93e]['unshift'](_0x257013);

},'prefilters':[function(_0x49ec62,_0x506172,_0x86779f){
var _0x5763ca,_0x53db3b,_0x58713d,_0x35361a,_0x189a2f,_0x4554e6,_0x366005,_0x4ea6a4,_0x117e0e='width'in _0x506172||'height'in _0x506172,_0x1f1786=this,_0x14ad8d={

},_0x7ee44d=_0x49ec62['style'],_0x4b60db=_0x49ec62['nodeType']&&_0x29866e(_0x49ec62),_0xf9eef0=_0xb1830e['get'](_0x49ec62,'fxshow');
_0x86779f['queue']||(_0x35361a=_0x23d47c['_queueHooks'](_0x49ec62,'fx'),null==_0x35361a['unqueued']&&(_0x35361a['unqueued']=0x0,_0x189a2f=_0x35361a['empty']['fire'],_0x35361a['empty']['fire']=function(){
_0x35361a['unqueued']||_0x189a2f();

}),_0x35361a['unqueued']++,_0x1f1786['always'](function(){
_0x1f1786['always'](function(){
_0x35361a['unqueued']--,_0x23d47c['queue'](_0x49ec62,'fx')['length']||_0x35361a['empty']['fire']();

});

}));
for(_0x5763ca in _0x506172)if(_0x53db3b=_0x506172[_0x5763ca],_0x1a97bd['test'](_0x53db3b)){
if(delete _0x506172[_0x5763ca],_0x58713d=_0x58713d||'toggle'===_0x53db3b,_0x53db3b===(_0x4b60db?'hide':'show')){
if('show'!==_0x53db3b||!_0xf9eef0||void 0x0===_0xf9eef0[_0x5763ca])continue;
_0x4b60db=!0x0;

}_0x14ad8d[_0x5763ca]=_0xf9eef0&&_0xf9eef0[_0x5763ca]||_0x23d47c['style'](_0x49ec62,_0x5763ca);

}if(_0x4554e6=!_0x23d47c['isEmptyObject'](_0x506172),_0x4554e6||!_0x23d47c['isEmptyObject'](_0x14ad8d)){
for(_0x5763ca in(_0x117e0e&&0x1===_0x49ec62['nodeType']&&(_0x86779f['overflow']=[_0x7ee44d['overflow'],_0x7ee44d['overflowX'],_0x7ee44d['overflowY']],_0x366005=_0xf9eef0&&_0xf9eef0['display'],null==_0x366005&&(_0x366005=_0xb1830e['get'](_0x49ec62,'display')),_0x4ea6a4=_0x23d47c['css'](_0x49ec62,'display'),'none'===_0x4ea6a4&&(_0x366005?_0x4ea6a4=_0x366005:(_0x508e1d([_0x49ec62],!0x0),_0x366005=_0x49ec62['style']['display']||_0x366005,_0x4ea6a4=_0x23d47c['css'](_0x49ec62,'display'),_0x508e1d([_0x49ec62]))),('inline'===_0x4ea6a4||'inline-block'===_0x4ea6a4&&null!=_0x366005)&&'none'===_0x23d47c['css'](_0x49ec62,'float')&&(_0x4554e6||(_0x1f1786['done'](function(){
_0x7ee44d['display']=_0x366005;

}),null==_0x366005&&(_0x4ea6a4=_0x7ee44d['display'],_0x366005='none'===_0x4ea6a4?'':_0x4ea6a4)),_0x7ee44d['display']='inline-block')),_0x86779f['overflow']&&(_0x7ee44d['overflow']='hidden',_0x1f1786['always'](function(){
_0x7ee44d['overflow']=_0x86779f['overflow'][0x0],_0x7ee44d['overflowX']=_0x86779f['overflow'][0x1],_0x7ee44d['overflowY']=_0x86779f['overflow'][0x2];

})),_0x4554e6=!0x1,_0x14ad8d))_0x4554e6||(_0xf9eef0?'hidden'in _0xf9eef0&&(_0x4b60db=_0xf9eef0['hidden']):_0xf9eef0=_0xb1830e['access'](_0x49ec62,'fxshow',{
'display':_0x366005
}),_0x58713d&&(_0xf9eef0['hidden']=!_0x4b60db),_0x4b60db&&_0x508e1d([_0x49ec62],!0x0),_0x1f1786['done'](function(){
_0x4b60db||_0x508e1d([_0x49ec62]),_0xb1830e['remove'](_0x49ec62,'fxshow');
for(_0x5763ca in _0x14ad8d)_0x23d47c['style'](_0x49ec62,_0x5763ca,_0x14ad8d[_0x5763ca]);

})),_0x4554e6=_0x1569d5(_0x4b60db?_0xf9eef0[_0x5763ca]:0x0,_0x5763ca,_0x1f1786),_0x5763ca in _0xf9eef0||(_0xf9eef0[_0x5763ca]=_0x4554e6['start'],_0x4b60db&&(_0x4554e6['end']=_0x4554e6['start'],_0x4554e6['start']=0x0));

}
}],'prefilter':function(_0x4b3457,_0x1a117f){
_0x1a117f?_0x164c88['prefilters']['unshift'](_0x4b3457):_0x164c88['prefilters']['push'](_0x4b3457);

}
}),_0x23d47c['speed']=function(_0x39c0db,_0x20f7f8,_0x271af5){
var _0x468778=_0x39c0db&&'object'==typeof _0x39c0db?_0x23d47c['extend']({

},_0x39c0db):{
'complete':_0x271af5||!_0x271af5&&_0x20f7f8||_0x23d47c['isFunction'](_0x39c0db)&&_0x39c0db,'duration':_0x39c0db,'easing':_0x271af5&&_0x20f7f8||_0x20f7f8&&!_0x23d47c['isFunction'](_0x20f7f8)&&_0x20f7f8
};
return _0x23d47c['fx']['off']?_0x468778['duration']=0x0:'number'!=typeof _0x468778['duration']&&(_0x468778['duration']in _0x23d47c['fx']['speeds']?_0x468778['duration']=_0x23d47c['fx']['speeds'][_0x468778['duration']]:_0x468778['duration']=_0x23d47c['fx']['speeds']['_default']),null!=_0x468778['queue']&&!0x0!==_0x468778['queue']||(_0x468778['queue']='fx'),_0x468778['old']=_0x468778['complete'],_0x468778['complete']=function(){
_0x23d47c['isFunction'](_0x468778['old'])&&_0x468778['old']['call'](this),_0x468778['queue']&&_0x23d47c['dequeue'](this,_0x468778['queue']);

},_0x468778;

},_0x23d47c['fn']['extend']({
'fadeTo':function(_0x304095,_0x13d8c1,_0x1dfe8d,_0x45bf01){
return this['filter'](_0x29866e)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x13d8c1
},_0x304095,_0x1dfe8d,_0x45bf01);

},'animate':function(_0x20e1db,_0x152a2d,_0x31a365,_0x4e9ff5){
var _0x1a75f8=_0x23d47c['isEmptyObject'](_0x20e1db),_0x44460f=_0x23d47c['speed'](_0x152a2d,_0x31a365,_0x4e9ff5);
return _0x152a2d=function(){
var _0x541012=_0x164c88(this,_0x23d47c['extend']({

},_0x20e1db),_0x44460f);
(_0x1a75f8||_0xb1830e['get'](this,'finish'))&&_0x541012['stop'](!0x0);

},(_0x152a2d['finish']=_0x152a2d,_0x1a75f8||!0x1===_0x44460f['queue']?this['each'](_0x152a2d):this['queue'](_0x44460f['queue'],_0x152a2d));

},'stop':function(_0xa712e6,_0x51c383,_0x50a8ed){
var _0x34d244=function(_0x3646ca){
var _0xa86eff=_0x3646ca['stop'];
delete _0x3646ca['stop'],_0xa86eff(_0x50a8ed);

};
return'string'!=typeof _0xa712e6&&(_0x50a8ed=_0x51c383,_0x51c383=_0xa712e6,_0xa712e6=void 0x0),_0x51c383&&!0x1!==_0xa712e6&&this['queue'](_0xa712e6||'fx',[]),this['each'](function(){
var _0x13e2d8=!0x0,_0x4d4bf6=null!=_0xa712e6&&_0xa712e6+'queueHooks',_0x2d9375=_0x23d47c['timers'],_0x53022b=_0xb1830e['get'](this);
if(_0x4d4bf6)_0x53022b[_0x4d4bf6]&&_0x53022b[_0x4d4bf6]['stop']&&_0x34d244(_0x53022b[_0x4d4bf6]);
else{
for(_0x4d4bf6 in _0x53022b)_0x53022b[_0x4d4bf6]&&_0x53022b[_0x4d4bf6]['stop']&&_0x43e340['test'](_0x4d4bf6)&&_0x34d244(_0x53022b[_0x4d4bf6]);

}for(_0x4d4bf6=_0x2d9375['length'];
_0x4d4bf6--;
)_0x2d9375[_0x4d4bf6]['elem']!==this||null!=_0xa712e6&&_0x2d9375[_0x4d4bf6]['queue']!==_0xa712e6||(_0x2d9375[_0x4d4bf6]['anim']['stop'](_0x50a8ed),_0x13e2d8=!0x1,_0x2d9375['splice'](_0x4d4bf6,0x1));
!_0x13e2d8&&_0x50a8ed||_0x23d47c['dequeue'](this,_0xa712e6);

});

},'finish':function(_0x16000e){
return!0x1!==_0x16000e&&(_0x16000e=_0x16000e||'fx'),this['each'](function(){
var _0x5c678d,_0x193e0d=_0xb1830e['get'](this),_0xc4ab9d=_0x193e0d[_0x16000e+'queue'];
_0x5c678d=_0x193e0d[_0x16000e+'queueHooks'];
var _0x922334=_0x23d47c['timers'],_0x161b88=_0xc4ab9d?_0xc4ab9d['length']:0x0;
_0x193e0d['finish']=!0x0,_0x23d47c['queue'](this,_0x16000e,[]),_0x5c678d&&_0x5c678d['stop']&&_0x5c678d['stop']['call'](this,!0x0);
for(_0x5c678d=_0x922334['length'];
_0x5c678d--;
)_0x922334[_0x5c678d]['elem']===this&&_0x922334[_0x5c678d]['queue']===_0x16000e&&(_0x922334[_0x5c678d]['anim']['stop'](!0x0),_0x922334['splice'](_0x5c678d,0x1));
for(_0x5c678d=0x0;
_0x5c678d<_0x161b88;
_0x5c678d++)_0xc4ab9d[_0x5c678d]&&_0xc4ab9d[_0x5c678d]['finish']&&_0xc4ab9d[_0x5c678d]['finish']['call'](this);
delete _0x193e0d['finish'];

});

}
}),_0x23d47c['each'](['toggle','show','hide'],function(_0x87d97,_0x3bb438){
var _0x4b13de=_0x23d47c['fn'][_0x3bb438];
_0x23d47c['fn'][_0x3bb438]=function(_0x2c94e5,_0xcbff,_0x3f5ee5){
return null==_0x2c94e5||'boolean'==typeof _0x2c94e5?_0x4b13de['apply'](this,arguments):this['animate'](_0x1e1a13(_0x3bb438,!0x0),_0x2c94e5,_0xcbff,_0x3f5ee5);

};

}),_0x23d47c['each']({
'slideDown':_0x1e1a13('show'),'slideUp':_0x1e1a13('hide'),'slideToggle':_0x1e1a13('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x46c141,_0x3e78fb){
_0x23d47c['fn'][_0x46c141]=function(_0x12202a,_0x3c1450,_0x56c1d6){
return this['animate'](_0x3e78fb,_0x12202a,_0x3c1450,_0x56c1d6);

};

}),_0x23d47c['timers']=[],_0x23d47c['fx']['tick']=function(){
var _0x136d2e,_0x507631=0x0,_0x3d45a9=_0x23d47c['timers'];
for(_0x4a7900=_0x23d47c['now']();
_0x507631<_0x3d45a9['length'];
_0x507631++)_0x136d2e=_0x3d45a9[_0x507631],_0x136d2e()||_0x3d45a9[_0x507631]!==_0x136d2e||_0x3d45a9['splice'](_0x507631--,0x1);
_0x3d45a9['length']||_0x23d47c['fx']['stop'](),_0x4a7900=void 0x0;

},_0x23d47c['fx']['timer']=function(_0x4b0771){
_0x23d47c['timers']['push'](_0x4b0771),_0x23d47c['fx']['start']();

},_0x23d47c['fx']['interval']=0xd,_0x23d47c['fx']['start']=function(){
_0x288103||(_0x288103=!0x0,_0x20e203());

},_0x23d47c['fx']['stop']=function(){
_0x288103=null;

},_0x23d47c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x23d47c['fn']['delay']=function(_0x162911,_0x5c3cff){
return _0x162911=_0x23d47c['fx']?_0x23d47c['fx']['speeds'][_0x162911]||_0x162911:_0x162911,_0x5c3cff=_0x5c3cff||'fx',this['queue'](_0x5c3cff,function(_0x5ec7f5,_0x1e9d98){
var _0x967781=_0x550b33['setTimeout'](_0x5ec7f5,_0x162911);
_0x1e9d98['stop']=function(){
_0x550b33['clearTimeout'](_0x967781);

};

});

};
var _0x5dc245=_0x462120['createElement']('input'),_0x29ccd6=_0x462120['createElement']('select')['appendChild'](_0x462120['createElement']('option'));
_0x5dc245['type']='checkbox',_0x4893db['checkOn']=''!==_0x5dc245['value'],_0x4893db['optSelected']=_0x29ccd6['selected'],_0x5dc245=_0x462120['createElement']('input'),_0x5dc245['value']='t',_0x5dc245['type']='radio',_0x4893db['radioValue']='t'===_0x5dc245['value'];
var _0x1d233e,_0x5a82a4=_0x23d47c['expr']['attrHandle'];
_0x23d47c['fn']['extend']({
'attr':function(_0x2cb1c7,_0xe272a3){
return _0x124d2a(this,_0x23d47c['attr'],_0x2cb1c7,_0xe272a3,0x1<arguments['length']);

},'removeAttr':function(_0x353c44){
return this['each'](function(){
_0x23d47c['removeAttr'](this,_0x353c44);

});

}
}),_0x23d47c['extend']({
'attr':function(_0x584962,_0x2a9ec0,_0x118c14){
var _0x413c7b,_0x24e41d,_0x1b7335=_0x584962['nodeType'];
if(0x3!==_0x1b7335&&0x8!==_0x1b7335&&0x2!==_0x1b7335)return'undefined'==typeof _0x584962['getAttribute']?_0x23d47c['prop'](_0x584962,_0x2a9ec0,_0x118c14):(0x1===_0x1b7335&&_0x23d47c['isXMLDoc'](_0x584962)||(_0x24e41d=_0x23d47c['attrHooks'][_0x2a9ec0['toLowerCase']()]||(_0x23d47c['expr']['match']['bool']['test'](_0x2a9ec0)?_0x1d233e:void 0x0)),void 0x0!==_0x118c14?null===_0x118c14?void _0x23d47c['removeAttr'](_0x584962,_0x2a9ec0):_0x24e41d&&'set'in _0x24e41d&&void 0x0!==(_0x413c7b=_0x24e41d['set'](_0x584962,_0x118c14,_0x2a9ec0))?_0x413c7b:(_0x584962['setAttribute'](_0x2a9ec0,_0x118c14+''),_0x118c14):_0x24e41d&&'get'in _0x24e41d&&null!==(_0x413c7b=_0x24e41d['get'](_0x584962,_0x2a9ec0))?_0x413c7b:(_0x413c7b=_0x23d47c['find']['attr'](_0x584962,_0x2a9ec0),null==_0x413c7b?void 0x0:_0x413c7b));

},'attrHooks':{
'type':{
'set':function(_0x2572d6,_0xaa8ac2){
if(!_0x4893db['radioValue']&&'radio'===_0xaa8ac2&&_0x1ebed2(_0x2572d6,'input')){
var _0x21d0a6=_0x2572d6['value'];
return _0x2572d6['setAttribute']('type',_0xaa8ac2),_0x21d0a6&&(_0x2572d6['value']=_0x21d0a6),_0xaa8ac2;

}
}
}
},'removeAttr':function(_0x347391,_0x1b7964){
var _0x4f59eb,_0x58f868=0x0,_0xb7f28a=_0x1b7964&&_0x1b7964['match'](_0x23c0f1);
if(_0xb7f28a&&0x1===_0x347391['nodeType']){
for(;
_0x4f59eb=_0xb7f28a[_0x58f868++];
)_0x347391['removeAttribute'](_0x4f59eb);

}
}
}),_0x1d233e={
'set':function(_0x50c770,_0x4b4300,_0x3aef6e){
return!0x1===_0x4b4300?_0x23d47c['removeAttr'](_0x50c770,_0x3aef6e):_0x50c770['setAttribute'](_0x3aef6e,_0x3aef6e),_0x3aef6e;

}
},_0x23d47c['each'](_0x23d47c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x527afc,_0x59b340){
var _0x533044=_0x5a82a4[_0x59b340]||_0x23d47c['find']['attr'];
_0x5a82a4[_0x59b340]=function(_0x408940,_0x5d1102,_0x584623){
var _0x478bb8,_0x54f538,_0x411e5f=_0x5d1102['toLowerCase']();
return _0x584623||(_0x54f538=_0x5a82a4[_0x411e5f],_0x5a82a4[_0x411e5f]=_0x478bb8,_0x478bb8=null!=_0x533044(_0x408940,_0x5d1102,_0x584623)?_0x411e5f:null,_0x5a82a4[_0x411e5f]=_0x54f538),_0x478bb8;

};

});
var _0x53f66a=/^(?:input|select|textarea|button)$/i,_0x24d75f=/^(?:a|area)$/i;
_0x23d47c['fn']['extend']({
'prop':function(_0x6fbf8f,_0x242e71){
return _0x124d2a(this,_0x23d47c['prop'],_0x6fbf8f,_0x242e71,0x1<arguments['length']);

},'removeProp':function(_0xe871a3){
return this['each'](function(){
delete this[_0x23d47c['propFix'][_0xe871a3]||_0xe871a3];

});

}
}),_0x23d47c['extend']({
'prop':function(_0x4418f0,_0x386ee9,_0x1a9985){
var _0x568a1b,_0x282a6a,_0x983b1f=_0x4418f0['nodeType'];
if(0x3!==_0x983b1f&&0x8!==_0x983b1f&&0x2!==_0x983b1f)return 0x1===_0x983b1f&&_0x23d47c['isXMLDoc'](_0x4418f0)||(_0x386ee9=_0x23d47c['propFix'][_0x386ee9]||_0x386ee9,_0x282a6a=_0x23d47c['propHooks'][_0x386ee9]),void 0x0!==_0x1a9985?_0x282a6a&&'set'in _0x282a6a&&void 0x0!==(_0x568a1b=_0x282a6a['set'](_0x4418f0,_0x1a9985,_0x386ee9))?_0x568a1b:_0x4418f0[_0x386ee9]=_0x1a9985:_0x282a6a&&'get'in _0x282a6a&&null!==(_0x568a1b=_0x282a6a['get'](_0x4418f0,_0x386ee9))?_0x568a1b:_0x4418f0[_0x386ee9];

},'propHooks':{
'tabIndex':{
'get':function(_0x15bbb7){
var _0x4ab207=_0x23d47c['find']['attr'](_0x15bbb7,'tabindex');
return _0x4ab207?parseInt(_0x4ab207,0xa):_0x53f66a['test'](_0x15bbb7['nodeName'])||_0x24d75f['test'](_0x15bbb7['nodeName'])&&_0x15bbb7['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x4893db['optSelected']||(_0x23d47c['propHooks']['selected']={
'get':function(_0x55b29e){
return _0x55b29e=_0x55b29e['parentNode'],(_0x55b29e&&_0x55b29e['parentNode']&&_0x55b29e['parentNode']['selectedIndex'],null);

},'set':function(_0x29df6c){
_0x29df6c=_0x29df6c['parentNode'],_0x29df6c&&(_0x29df6c['selectedIndex'],_0x29df6c['parentNode']&&_0x29df6c['parentNode']['selectedIndex']);

}
}),_0x23d47c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x23d47c['propFix'][this['toLowerCase']()]=this;

}),_0x23d47c['fn']['extend']({
'addClass':function(_0x18c93b){
var _0x50fc53,_0x230c86,_0x53fa58,_0xcf3767,_0x1071f3,_0x412dfa,_0x36f3dd=0x0;
if(_0x23d47c['isFunction'](_0x18c93b))return this['each'](function(_0x3a03a3){
_0x23d47c(this)['addClass'](_0x18c93b['call'](this,_0x3a03a3,_0x3576be(this)));

});
if('string'==typeof _0x18c93b&&_0x18c93b){
for(_0x50fc53=_0x18c93b['match'](_0x23c0f1)||[];
_0x230c86=this[_0x36f3dd++];
)if(_0xcf3767=_0x3576be(_0x230c86),_0x53fa58=0x1===_0x230c86['nodeType']&&'\x20'+_0x27bb52(_0xcf3767)+'\x20'){
for(_0x412dfa=0x0;
_0x1071f3=_0x50fc53[_0x412dfa++];
)0x0>_0x53fa58['indexOf']('\x20'+_0x1071f3+'\x20')&&(_0x53fa58+=_0x1071f3+'\x20');
_0x53fa58=_0x27bb52(_0x53fa58),_0xcf3767!==_0x53fa58&&_0x230c86['setAttribute']('class',_0x53fa58);

}
}return this;

},'removeClass':function(_0x5b7b99){
var _0x2e24f3,_0x2bbfbf,_0x497dd8,_0x54d6e9,_0x49f9eb,_0x4cca98,_0x5bfe2=0x0;
if(_0x23d47c['isFunction'](_0x5b7b99))return this['each'](function(_0x1c61ed){
_0x23d47c(this)['removeClass'](_0x5b7b99['call'](this,_0x1c61ed,_0x3576be(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x5b7b99&&_0x5b7b99){
for(_0x2e24f3=_0x5b7b99['match'](_0x23c0f1)||[];
_0x2bbfbf=this[_0x5bfe2++];
)if(_0x54d6e9=_0x3576be(_0x2bbfbf),_0x497dd8=0x1===_0x2bbfbf['nodeType']&&'\x20'+_0x27bb52(_0x54d6e9)+'\x20'){
for(_0x4cca98=0x0;
_0x49f9eb=_0x2e24f3[_0x4cca98++];
)for(;
-0x1<_0x497dd8['indexOf']('\x20'+_0x49f9eb+'\x20');
)_0x497dd8=_0x497dd8['replace']('\x20'+_0x49f9eb+'\x20','\x20');
_0x497dd8=_0x27bb52(_0x497dd8),_0x54d6e9!==_0x497dd8&&_0x2bbfbf['setAttribute']('class',_0x497dd8);

}
}return this;

},'toggleClass':function(_0x1f468d,_0x255add){
var _0x118176=typeof _0x1f468d;
return'boolean'==typeof _0x255add&&'string'===_0x118176?_0x255add?this['addClass'](_0x1f468d):this['removeClass'](_0x1f468d):_0x23d47c['isFunction'](_0x1f468d)?this['each'](function(_0x6eda47){
_0x23d47c(this)['toggleClass'](_0x1f468d['call'](this,_0x6eda47,_0x3576be(this),_0x255add),_0x255add);

}):this['each'](function(){
var _0x30de51,_0x3532a4,_0x203894,_0x4252e8;
if('string'===_0x118176){
_0x3532a4=0x0,_0x203894=_0x23d47c(this);
for(_0x4252e8=_0x1f468d['match'](_0x23c0f1)||[];
_0x30de51=_0x4252e8[_0x3532a4++];
)_0x203894['hasClass'](_0x30de51)?_0x203894['removeClass'](_0x30de51):_0x203894['addClass'](_0x30de51);

}else void 0x0!==_0x1f468d&&'boolean'!==_0x118176||(_0x30de51=_0x3576be(this),_0x30de51&&_0xb1830e['set'](this,'__className__',_0x30de51),this['setAttribute']&&this['setAttribute']('class',_0x30de51||!0x1===_0x1f468d?'':_0xb1830e['get'](this,'__className__')||''));

});

},'hasClass':function(_0x4fd6ca){
var _0x2e8a31,_0x3411ed=0x0;
for(_0x4fd6ca='\x20'+_0x4fd6ca+'\x20';
_0x2e8a31=this[_0x3411ed++];
)if(0x1===_0x2e8a31['nodeType']&&-0x1<('\x20'+_0x27bb52(_0x3576be(_0x2e8a31))+'\x20')['indexOf'](_0x4fd6ca))return!0x0;
return!0x1;

}
});
var _0x554d52=/\r/g;
_0x23d47c['fn']['extend']({
'val':function(_0x11df40){
var _0x15997f,_0x24c46c,_0x36683d,_0xc3900=this[0x0];
if(arguments['length'])return _0x36683d=_0x23d47c['isFunction'](_0x11df40),this['each'](function(_0x5d6b92){
var _0x5dfe7e;
0x1===this['nodeType']&&(_0x5dfe7e=_0x36683d?_0x11df40['call'](this,_0x5d6b92,_0x23d47c(this)['val']()):_0x11df40,null==_0x5dfe7e?_0x5dfe7e='':'number'==typeof _0x5dfe7e?_0x5dfe7e+='':Array['isArray'](_0x5dfe7e)&&(_0x5dfe7e=_0x23d47c['map'](_0x5dfe7e,function(_0x2419fe){
return null==_0x2419fe?'':_0x2419fe+'';

})),_0x15997f=_0x23d47c['valHooks'][this['type']]||_0x23d47c['valHooks'][this['nodeName']['toLowerCase']()],_0x15997f&&'set'in _0x15997f&&void 0x0!==_0x15997f['set'](this,_0x5dfe7e,'value')||(this['value']=_0x5dfe7e));

});
if(_0xc3900)return _0x15997f=_0x23d47c['valHooks'][_0xc3900['type']]||_0x23d47c['valHooks'][_0xc3900['nodeName']['toLowerCase']()],_0x15997f&&'get'in _0x15997f&&void 0x0!==(_0x24c46c=_0x15997f['get'](_0xc3900,'value'))?_0x24c46c:(_0x24c46c=_0xc3900['value'],'string'==typeof _0x24c46c?_0x24c46c['replace'](_0x554d52,''):null==_0x24c46c?'':_0x24c46c);

}
}),_0x23d47c['extend']({
'valHooks':{
'option':{
'get':function(_0x3044e6){
var _0x3a1c74=_0x23d47c['find']['attr'](_0x3044e6,'value');
return null!=_0x3a1c74?_0x3a1c74:_0x27bb52(_0x23d47c['text'](_0x3044e6));

}
},'select':{
'get':function(_0x53f1f0){
var _0x5b4668,_0x322d48,_0x18dede=_0x53f1f0['options'],_0x558de5=_0x53f1f0['selectedIndex'],_0x5e2fc7='select-one'===_0x53f1f0['type'],_0x47a1c2=_0x5e2fc7?null:[],_0x2f6953=_0x5e2fc7?_0x558de5+0x1:_0x18dede['length'];
for(_0x322d48=0x0>_0x558de5?_0x2f6953:_0x5e2fc7?_0x558de5:0x0;
_0x322d48<_0x2f6953;
_0x322d48++)if(_0x5b4668=_0x18dede[_0x322d48],(_0x5b4668['selected']||_0x322d48===_0x558de5)&&!_0x5b4668['disabled']&&(!_0x5b4668['parentNode']['disabled']||!_0x1ebed2(_0x5b4668['parentNode'],'optgroup'))){
if(_0x53f1f0=_0x23d47c(_0x5b4668)['val'](),_0x5e2fc7)return _0x53f1f0;
_0x47a1c2['push'](_0x53f1f0);

}return _0x47a1c2;

},'set':function(_0x3a6263,_0x3ab3b4){
for(var _0x5f263d,_0x254a2d,_0x80cd30=_0x3a6263['options'],_0x528102=_0x23d47c['makeArray'](_0x3ab3b4),_0x50dede=_0x80cd30['length'];
_0x50dede--;
)_0x254a2d=_0x80cd30[_0x50dede],(_0x254a2d['selected']=-0x1<_0x23d47c['inArray'](_0x23d47c['valHooks']['option']['get'](_0x254a2d),_0x528102))&&(_0x5f263d=!0x0);
return _0x5f263d||(_0x3a6263['selectedIndex']=-0x1),_0x528102;

}
}
}
}),_0x23d47c['each'](['radio','checkbox'],function(){
_0x23d47c['valHooks'][this]={
'set':function(_0x363cd3,_0x17be65){
if(Array['isArray'](_0x17be65))return _0x363cd3['checked']=-0x1<_0x23d47c['inArray'](_0x23d47c(_0x363cd3)['val'](),_0x17be65);

}
},_0x4893db['checkOn']||(_0x23d47c['valHooks'][this]['get']=function(_0x2673db){
return null===_0x2673db['getAttribute']('value')?'on':_0x2673db['value'];

});

});
var _0x79458a=/^(?:focusinfocus|focusoutblur)$/;
_0x23d47c['extend'](_0x23d47c['event'],{
'trigger':function(_0x53b358,_0x11d9e0,_0x2377bd,_0x28d15d){
var _0x230c0c,_0x2859d8,_0x56a1e8,_0x35a9f2,_0x13737a,_0x4bf5fa,_0x118857,_0x485bd2=[_0x2377bd||_0x462120],_0x32fd93=_0x3c2a22['call'](_0x53b358,'type')?_0x53b358['type']:_0x53b358;
_0x230c0c=_0x3c2a22['call'](_0x53b358,'namespace')?_0x53b358['namespace']['split']('.'):[];
if(_0x2859d8=_0x56a1e8=_0x2377bd=_0x2377bd||_0x462120,0x3!==_0x2377bd['nodeType']&&0x8!==_0x2377bd['nodeType']&&!_0x79458a['test'](_0x32fd93+_0x23d47c['event']['triggered'])&&(-0x1<_0x32fd93['indexOf']('.')&&(_0x230c0c=_0x32fd93['split']('.'),_0x32fd93=_0x230c0c['shift'](),_0x230c0c['sort']()),_0x13737a=0x0>_0x32fd93['indexOf'](':')&&'on'+_0x32fd93,_0x53b358=_0x53b358[_0x23d47c['expando']]?_0x53b358:new _0x23d47c['Event'](_0x32fd93,'object'==typeof _0x53b358&&_0x53b358),_0x53b358['isTrigger']=_0x28d15d?0x2:0x3,_0x53b358['namespace']=_0x230c0c['join']('.'),_0x53b358['rnamespace']=_0x53b358['namespace']?RegExp('(^|\x5c.)'+_0x230c0c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x53b358['result']=void 0x0,_0x53b358['target']||(_0x53b358['target']=_0x2377bd),_0x11d9e0=null==_0x11d9e0?[_0x53b358]:_0x23d47c['makeArray'](_0x11d9e0,[_0x53b358]),_0x118857=_0x23d47c['event']['special'][_0x32fd93]||{

},_0x28d15d||!_0x118857['trigger']||!0x1!==_0x118857['trigger']['apply'](_0x2377bd,_0x11d9e0))){
if(!_0x28d15d&&!_0x118857['noBubble']&&!_0x23d47c['isWindow'](_0x2377bd)){
_0x35a9f2=_0x118857['delegateType']||_0x32fd93;
for(_0x79458a['test'](_0x35a9f2+_0x32fd93)||(_0x2859d8=_0x2859d8['parentNode']);
_0x2859d8;
_0x2859d8=_0x2859d8['parentNode'])_0x485bd2['push'](_0x2859d8),_0x56a1e8=_0x2859d8;
_0x56a1e8===(_0x2377bd['ownerDocument']||_0x462120)&&_0x485bd2['push'](_0x56a1e8['defaultView']||_0x56a1e8['parentWindow']||_0x550b33);

}for(_0x230c0c=0x0;
(_0x2859d8=_0x485bd2[_0x230c0c++])&&!_0x53b358['isPropagationStopped']();
)_0x53b358['type']=0x1<_0x230c0c?_0x35a9f2:_0x118857['bindType']||_0x32fd93,(_0x4bf5fa=(_0xb1830e['get'](_0x2859d8,'events')||{

})[_0x53b358['type']]&&_0xb1830e['get'](_0x2859d8,'handle'))&&_0x4bf5fa['apply'](_0x2859d8,_0x11d9e0),(_0x4bf5fa=_0x13737a&&_0x2859d8[_0x13737a])&&_0x4bf5fa['apply']&&_0x3717f5(_0x2859d8)&&(_0x53b358['result']=_0x4bf5fa['apply'](_0x2859d8,_0x11d9e0),!0x1===_0x53b358['result']&&_0x53b358['preventDefault']());
return _0x53b358['type']=_0x32fd93,_0x28d15d||_0x53b358['isDefaultPrevented']()||_0x118857['_default']&&!0x1!==_0x118857['_default']['apply'](_0x485bd2['pop'](),_0x11d9e0)||!_0x3717f5(_0x2377bd)||_0x13737a&&_0x23d47c['isFunction'](_0x2377bd[_0x32fd93])&&!_0x23d47c['isWindow'](_0x2377bd)&&(_0x56a1e8=_0x2377bd[_0x13737a],_0x56a1e8&&(_0x2377bd[_0x13737a]=null),_0x23d47c['event']['triggered']=_0x32fd93,_0x2377bd[_0x32fd93](),_0x23d47c['event']['triggered']=void 0x0,_0x56a1e8&&(_0x2377bd[_0x13737a]=_0x56a1e8)),_0x53b358['result'];

}
},'simulate':function(_0x343302,_0x1b6e74,_0x53f709){
_0x343302=_0x23d47c['extend'](new _0x23d47c['Event'](),_0x53f709,{
'type':_0x343302,'isSimulated':!0x0
}),_0x23d47c['event']['trigger'](_0x343302,null,_0x1b6e74);

}
}),_0x23d47c['fn']['extend']({
'trigger':function(_0x2fba7c,_0x1398a5){
return this['each'](function(){
_0x23d47c['event']['trigger'](_0x2fba7c,_0x1398a5,this);

});

},'triggerHandler':function(_0x449ded,_0x25bff0){
var _0x47b73e=this[0x0];
if(_0x47b73e)return _0x23d47c['event']['trigger'](_0x449ded,_0x25bff0,_0x47b73e,!0x0);

}
}),_0x23d47c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0xeac3c8,_0x5b6cfa){
_0x23d47c['fn'][_0x5b6cfa]=function(_0x225a22,_0x2cb72f){
return 0x0<arguments['length']?this['on'](_0x5b6cfa,null,_0x225a22,_0x2cb72f):this['trigger'](_0x5b6cfa);

};

}),_0x23d47c['fn']['extend']({
'hover':function(_0x455120,_0x320978){
return this['mouseenter'](_0x455120)['mouseleave'](_0x320978||_0x455120);

}
}),_0x4893db['focusin']='onfocusin'in _0x550b33,_0x4893db['focusin']||_0x23d47c['each']({
'focus':'focusin','blur':'focusout'
},function(_0x28e340,_0x1c85c0){
var _0x4e434a=function(_0x21d4e2){
_0x23d47c['event']['simulate'](_0x1c85c0,_0x21d4e2['target'],_0x23d47c['event']['fix'](_0x21d4e2));

};
_0x23d47c['event']['special'][_0x1c85c0]={
'setup':function(){
var _0x47c7e9=this['ownerDocument']||this,_0x5f52cc=_0xb1830e['access'](_0x47c7e9,_0x1c85c0);
_0x5f52cc||_0x47c7e9['addEventListener'](_0x28e340,_0x4e434a,!0x0),_0xb1830e['access'](_0x47c7e9,_0x1c85c0,(_0x5f52cc||0x0)+0x1);

},'teardown':function(){
var _0x5f46da=this['ownerDocument']||this,_0x481288=_0xb1830e['access'](_0x5f46da,_0x1c85c0)-0x1;
_0x481288?_0xb1830e['access'](_0x5f46da,_0x1c85c0,_0x481288):(_0x5f46da['removeEventListener'](_0x28e340,_0x4e434a,!0x0),_0xb1830e['remove'](_0x5f46da,_0x1c85c0));

}
};

});
var _0x2a8d7d=_0x550b33['location'],_0x1a8d4c=_0x23d47c['now'](),_0x543b27=/\?/;
_0x23d47c['parseXML']=function(_0x8bb578){
var _0xacdad0;
if(!_0x8bb578||'string'!=typeof _0x8bb578)return null;
try{
_0xacdad0=new _0x550b33['DOMParser']()['parseFromString'](_0x8bb578,'text/xml');

}catch(_0x58f9ff){
_0xacdad0=void 0x0;

}return _0xacdad0&&!_0xacdad0['getElementsByTagName']('parsererror')['length']||_0x23d47c['error']('Invalid\x20XML:\x20'+_0x8bb578),_0xacdad0;

};
var _0x50f07a=/\[\]$/,_0x1d13cf=/\r?\n/g,_0x5c54d2=/^(?:submit|button|image|reset|file)$/i,_0x1297a7=/^(?:input|select|textarea|keygen)/i;
_0x23d47c['param']=function(_0x43433b,_0x4b5567){
var _0x13c27f,_0x54bf52=[],_0x65f4ca=function(_0x3dcf75,_0xd9393f){
var _0x5d93b2=_0x23d47c['isFunction'](_0xd9393f)?_0xd9393f():_0xd9393f;
_0x54bf52[_0x54bf52['length']]=encodeURIComponent(_0x3dcf75)+'='+encodeURIComponent(null==_0x5d93b2?'':_0x5d93b2);

};
if(Array['isArray'](_0x43433b)||_0x43433b['jquery']&&!_0x23d47c['isPlainObject'](_0x43433b))_0x23d47c['each'](_0x43433b,function(){
_0x65f4ca(this['name'],this['value']);

});
else{
for(_0x13c27f in _0x43433b)_0x13e5fe(_0x13c27f,_0x43433b[_0x13c27f],_0x4b5567,_0x65f4ca);

}return _0x54bf52['join']('&');

},_0x23d47c['fn']['extend']({
'serialize':function(){
return _0x23d47c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x2447ab=_0x23d47c['prop'](this,'elements');
return _0x2447ab?_0x23d47c['makeArray'](_0x2447ab):this;

})['filter'](function(){
var _0x1b853c=this['type'];
return this['name']&&!_0x23d47c(this)['is'](':disabled')&&_0x1297a7['test'](this['nodeName'])&&!_0x5c54d2['test'](_0x1b853c)&&(this['checked']||!_0x5135bd['test'](_0x1b853c));

})['map'](function(_0xa84cf7,_0x5357c6){
var _0x24002d=_0x23d47c(this)['val']();
return null==_0x24002d?null:Array['isArray'](_0x24002d)?_0x23d47c['map'](_0x24002d,function(_0x38d255){
return{
'name':_0x5357c6['name'],'value':_0x38d255['replace'](_0x1d13cf,'\x0d\x0a')
};

}):{
'name':_0x5357c6['name'],'value':_0x24002d['replace'](_0x1d13cf,'\x0d\x0a')
};

})['get']();

}
});
var _0x269a7b=/%20/g,_0x5299f6=/#.*$/,_0x2bbb8e=/([?&])_=[^&]*/,_0x3c7815=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x28321d=/^(?:GET|HEAD)$/,_0xb9c96f=/^\/\//,_0x13da79={

},_0x4c359f={

},_0x482252='*/'['concat']('*'),_0x2e3d2e=_0x462120['createElement']('a');
_0x2e3d2e['href']=_0x2a8d7d['href'],_0x23d47c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x2a8d7d['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x2a8d7d['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x482252,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x23d47c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x3711a6,_0x3d1a5a){
return _0x3d1a5a?_0x50b19e(_0x50b19e(_0x3711a6,_0x23d47c['ajaxSettings']),_0x3d1a5a):_0x50b19e(_0x23d47c['ajaxSettings'],_0x3711a6);

},'ajaxPrefilter':_0x4cf6e6(_0x13da79),'ajaxTransport':_0x4cf6e6(_0x4c359f),'ajax':function(_0x4ea4d4,_0xb62264){
function _0x302cb1(_0x231596,_0xc88bd9,_0x50432d,_0x2d0fa7){
var _0x37708d,_0x19eabd,_0x5e7739,_0x5620fd,_0x25af08=_0xc88bd9;
if(!_0x58735c){
_0x58735c=!0x0,_0x4cac93&&_0x550b33['clearTimeout'](_0x4cac93),_0x4218aa=void 0x0,_0x347fc0=_0x2d0fa7||'',_0x23e69c['readyState']=0x0<_0x231596?0x4:0x0,_0x2d0fa7=0xc8<=_0x231596&&0x12c>_0x231596||0x130===_0x231596;
if(_0x50432d){
_0x5e7739=_0x3fcfaf;
for(var _0x3c5054=_0x23e69c,_0x2f8a0e,_0x2de353,_0x50f326,_0xb4bd2c,_0x264470=_0x5e7739['contents'],_0x37fcc4=_0x5e7739['dataTypes'];
'*'===_0x37fcc4[0x0];
)_0x37fcc4['shift'](),void 0x0===_0x2f8a0e&&(_0x2f8a0e=_0x5e7739['mimeType']||_0x3c5054['getResponseHeader']('Content-Type'));
if(_0x2f8a0e){
for(_0x2de353 in _0x264470)if(_0x264470[_0x2de353]&&_0x264470[_0x2de353]['test'](_0x2f8a0e)){
_0x37fcc4['unshift'](_0x2de353);
break;

}
}if(_0x37fcc4[0x0]in _0x50432d)_0x50f326=_0x37fcc4[0x0];
else{
for(_0x2de353 in _0x50432d){
if(!_0x37fcc4[0x0]||_0x5e7739['converters'][_0x2de353+'\x20'+_0x37fcc4[0x0]]){
_0x50f326=_0x2de353;
break;

}_0xb4bd2c||(_0xb4bd2c=_0x2de353);

}_0x50f326=_0x50f326||_0xb4bd2c;

}_0x5e7739=_0x50432d=_0x50f326?(_0x50f326!==_0x37fcc4[0x0]&&_0x37fcc4['unshift'](_0x50f326),_0x50432d[_0x50f326]):void 0x0;

}var _0x58e08f;
_0x15b7ea:{
_0x50432d=_0x3fcfaf,_0x2f8a0e=_0x5e7739,_0x2de353=_0x23e69c,_0x50f326=_0x2d0fa7;
var _0x153824,_0x4d2b6a,_0x4edb81;
_0x5e7739={

},_0x3c5054=_0x50432d['dataTypes']['slice']();
if(_0x3c5054[0x1]){
for(_0x153824 in _0x50432d['converters'])_0x5e7739[_0x153824['toLowerCase']()]=_0x50432d['converters'][_0x153824];

}for(_0xb4bd2c=_0x3c5054['shift']();
_0xb4bd2c;
)if(_0x50432d['responseFields'][_0xb4bd2c]&&(_0x2de353[_0x50432d['responseFields'][_0xb4bd2c]]=_0x2f8a0e),!_0x4edb81&&_0x50f326&&_0x50432d['dataFilter']&&(_0x2f8a0e=_0x50432d['dataFilter'](_0x2f8a0e,_0x50432d['dataType'])),_0x4edb81=_0xb4bd2c,_0xb4bd2c=_0x3c5054['shift']()){
if('*'===_0xb4bd2c)_0xb4bd2c=_0x4edb81;
else{
if('*'!==_0x4edb81&&_0x4edb81!==_0xb4bd2c){
if(_0x153824=_0x5e7739[_0x4edb81+'\x20'+_0xb4bd2c]||_0x5e7739['*\x20'+_0xb4bd2c],!_0x153824){
for(_0x58e08f in _0x5e7739)if(_0x4d2b6a=_0x58e08f['split']('\x20'),_0x4d2b6a[0x1]===_0xb4bd2c&&(_0x153824=_0x5e7739[_0x4edb81+'\x20'+_0x4d2b6a[0x0]]||_0x5e7739['*\x20'+_0x4d2b6a[0x0]])){
!0x0===_0x153824?_0x153824=_0x5e7739[_0x58e08f]:!0x0!==_0x5e7739[_0x58e08f]&&(_0xb4bd2c=_0x4d2b6a[0x0],_0x3c5054['unshift'](_0x4d2b6a[0x1]));
break;

}
}if(!0x0!==_0x153824){
if(_0x153824&&_0x50432d['throws'])_0x2f8a0e=_0x153824(_0x2f8a0e);
else try{
_0x2f8a0e=_0x153824(_0x2f8a0e);

}catch(_0x50e4ed){
_0x58e08f={
'state':'parsererror','error':_0x153824?_0x50e4ed:'No\x20conversion\x20from\x20'+_0x4edb81+'\x20to\x20'+_0xb4bd2c
};
break _0x15b7ea;

}
}
}
}
}_0x58e08f={
'state':'success','data':_0x2f8a0e
};

}_0x5e7739=_0x58e08f,_0x2d0fa7?(_0x3fcfaf['ifModified']&&(_0x5620fd=_0x23e69c['getResponseHeader']('Last-Modified'),_0x5620fd&&(_0x23d47c['lastModified'][_0x5abc2f]=_0x5620fd),_0x5620fd=_0x23e69c['getResponseHeader']('etag'),_0x5620fd&&(_0x23d47c['etag'][_0x5abc2f]=_0x5620fd)),0xcc===_0x231596||'HEAD'===_0x3fcfaf['type']?_0x25af08='nocontent':0x130===_0x231596?_0x25af08='notmodified':(_0x25af08=_0x5e7739['state'],_0x37708d=_0x5e7739['data'],_0x19eabd=_0x5e7739['error'],_0x2d0fa7=!_0x19eabd)):(_0x19eabd=_0x25af08,!_0x231596&&_0x25af08||(_0x25af08='error',0x0>_0x231596&&(_0x231596=0x0))),_0x23e69c['status']=_0x231596,_0x23e69c['statusText']=(_0xc88bd9||_0x25af08)+'',_0x2d0fa7?_0x1502ba['resolveWith'](_0x3fc950,[_0x37708d,_0x25af08,_0x23e69c]):_0x1502ba['rejectWith'](_0x3fc950,[_0x23e69c,_0x25af08,_0x19eabd]),_0x23e69c['statusCode'](_0x55ab2e),_0x55ab2e=void 0x0,_0x3c9cae&&_0x121790['trigger'](_0x2d0fa7?'ajaxSuccess':'ajaxError',[_0x23e69c,_0x3fcfaf,_0x2d0fa7?_0x37708d:_0x19eabd]),_0x5009d7['fireWith'](_0x3fc950,[_0x23e69c,_0x25af08]),_0x3c9cae&&(_0x121790['trigger']('ajaxComplete',[_0x23e69c,_0x3fcfaf]),--_0x23d47c['active']||_0x23d47c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4ea4d4&&(_0xb62264=_0x4ea4d4,_0x4ea4d4=void 0x0),_0xb62264=_0xb62264||{

};
var _0x4218aa,_0x5abc2f,_0x347fc0,_0x15300e,_0x4cac93,_0x4b7f2e,_0x58735c,_0x3c9cae,_0x477bdd,_0x53faf1,_0x3fcfaf=_0x23d47c['ajaxSetup']({

},_0xb62264),_0x3fc950=_0x3fcfaf['context']||_0x3fcfaf,_0x121790=_0x3fcfaf['context']&&(_0x3fc950['nodeType']||_0x3fc950['jquery'])?_0x23d47c(_0x3fc950):_0x23d47c['event'],_0x1502ba=_0x23d47c['Deferred'](),_0x5009d7=_0x23d47c['Callbacks']('once\x20memory'),_0x55ab2e=_0x3fcfaf['statusCode']||{

},_0x228da2={

},_0x43a17f={

},_0x32efb5='canceled',_0x23e69c={
'readyState':0x0,'getResponseHeader':function(_0x1bccc2){
var _0x28ad41;
if(_0x58735c){
if(!_0x15300e){
for(_0x15300e={

};
_0x28ad41=_0x3c7815['exec'](_0x347fc0);
)_0x15300e[_0x28ad41[0x1]['toLowerCase']()]=_0x28ad41[0x2];

}_0x28ad41=_0x15300e[_0x1bccc2['toLowerCase']()];

}return null==_0x28ad41?null:_0x28ad41;

},'getAllResponseHeaders':function(){
return _0x58735c?_0x347fc0:null;

},'setRequestHeader':function(_0x12b19f,_0x47d880){
return null==_0x58735c&&(_0x12b19f=_0x43a17f[_0x12b19f['toLowerCase']()]=_0x43a17f[_0x12b19f['toLowerCase']()]||_0x12b19f,_0x228da2[_0x12b19f]=_0x47d880),this;

},'overrideMimeType':function(_0xb099db){
return null==_0x58735c&&(_0x3fcfaf['mimeType']=_0xb099db),this;

},'statusCode':function(_0x3632b9){
var _0x17dd73;
if(_0x3632b9){
if(_0x58735c)_0x23e69c['always'](_0x3632b9[_0x23e69c['status']]);
else{
for(_0x17dd73 in _0x3632b9)_0x55ab2e[_0x17dd73]=[_0x55ab2e[_0x17dd73],_0x3632b9[_0x17dd73]];

}
}return this;

},'abort':function(_0x118a47){
return _0x118a47=_0x118a47||_0x32efb5,(_0x4218aa&&_0x4218aa['abort'](_0x118a47),_0x302cb1(0x0,_0x118a47),this);

}
};
if(_0x1502ba['promise'](_0x23e69c),_0x3fcfaf['url']=((_0x4ea4d4||_0x3fcfaf['url']||_0x2a8d7d['href'])+'')['replace'](_0xb9c96f,_0x2a8d7d['protocol']+'//'),_0x3fcfaf['type']=_0xb62264['method']||_0xb62264['type']||_0x3fcfaf['method']||_0x3fcfaf['type'],_0x3fcfaf['dataTypes']=(_0x3fcfaf['dataType']||'*')['toLowerCase']()['match'](_0x23c0f1)||[''],null==_0x3fcfaf['crossDomain']){
_0x4b7f2e=_0x462120['createElement']('a');
try{
_0x4b7f2e['href']=_0x3fcfaf['url'],_0x4b7f2e['href']=_0x4b7f2e['href'],_0x3fcfaf['crossDomain']=_0x2e3d2e['protocol']+'//'+_0x2e3d2e['host']!=_0x4b7f2e['protocol']+'//'+_0x4b7f2e['host'];

}catch(_0x3a0e3a){
_0x3fcfaf['crossDomain']=!0x0;

}
}if(_0x3fcfaf['data']&&_0x3fcfaf['processData']&&'string'!=typeof _0x3fcfaf['data']&&(_0x3fcfaf['data']=_0x23d47c['param'](_0x3fcfaf['data'],_0x3fcfaf['traditional'])),_0x359cd8(_0x13da79,_0x3fcfaf,_0xb62264,_0x23e69c),_0x58735c)return _0x23e69c;
(_0x3c9cae=_0x23d47c['event']&&_0x3fcfaf['global'])&&0x0===_0x23d47c['active']++&&_0x23d47c['event']['trigger']('ajaxStart'),_0x3fcfaf['type']=_0x3fcfaf['type']['toUpperCase'](),_0x3fcfaf['hasContent']=!_0x28321d['test'](_0x3fcfaf['type']),_0x5abc2f=_0x3fcfaf['url']['replace'](_0x5299f6,''),_0x3fcfaf['hasContent']?_0x3fcfaf['data']&&_0x3fcfaf['processData']&&0x0===(_0x3fcfaf['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x3fcfaf['data']=_0x3fcfaf['data']['replace'](_0x269a7b,'+')):(_0x53faf1=_0x3fcfaf['url']['slice'](_0x5abc2f['length']),_0x3fcfaf['data']&&(_0x5abc2f+=(_0x543b27['test'](_0x5abc2f)?'&':'?')+_0x3fcfaf['data'],delete _0x3fcfaf['data']),!0x1===_0x3fcfaf['cache']&&(_0x5abc2f=_0x5abc2f['replace'](_0x2bbb8e,'$1'),_0x53faf1=(_0x543b27['test'](_0x5abc2f)?'&':'?')+'_='+_0x1a8d4c++ +_0x53faf1),_0x3fcfaf['url']=_0x5abc2f+_0x53faf1),_0x3fcfaf['ifModified']&&(_0x23d47c['lastModified'][_0x5abc2f]&&_0x23e69c['setRequestHeader']('If-Modified-Since',_0x23d47c['lastModified'][_0x5abc2f]),_0x23d47c['etag'][_0x5abc2f]&&_0x23e69c['setRequestHeader']('If-None-Match',_0x23d47c['etag'][_0x5abc2f])),(_0x3fcfaf['data']&&_0x3fcfaf['hasContent']&&!0x1!==_0x3fcfaf['contentType']||_0xb62264['contentType'])&&_0x23e69c['setRequestHeader']('Content-Type',_0x3fcfaf['contentType']),_0x23e69c['setRequestHeader']('Accept',_0x3fcfaf['dataTypes'][0x0]&&_0x3fcfaf['accepts'][_0x3fcfaf['dataTypes'][0x0]]?_0x3fcfaf['accepts'][_0x3fcfaf['dataTypes'][0x0]]+('*'!==_0x3fcfaf['dataTypes'][0x0]?',\x20'+_0x482252+';
\x20q=0.01':''):_0x3fcfaf['accepts']['*']);
for(_0x477bdd in _0x3fcfaf['headers'])_0x23e69c['setRequestHeader'](_0x477bdd,_0x3fcfaf['headers'][_0x477bdd]);
if(_0x3fcfaf['beforeSend']&&(!0x1===_0x3fcfaf['beforeSend']['call'](_0x3fc950,_0x23e69c,_0x3fcfaf)||_0x58735c))return _0x23e69c['abort']();
if(_0x32efb5='abort',_0x5009d7['add'](_0x3fcfaf['complete']),_0x23e69c['done'](_0x3fcfaf['success']),_0x23e69c['fail'](_0x3fcfaf['error']),_0x4218aa=_0x359cd8(_0x4c359f,_0x3fcfaf,_0xb62264,_0x23e69c)){
if(_0x23e69c['readyState']=0x1,_0x3c9cae&&_0x121790['trigger']('ajaxSend',[_0x23e69c,_0x3fcfaf]),_0x58735c)return _0x23e69c;
_0x3fcfaf['async']&&0x0<_0x3fcfaf['timeout']&&(_0x4cac93=_0x550b33['setTimeout'](function(){
_0x23e69c['abort']('timeout');

},_0x3fcfaf['timeout']));
try{
_0x58735c=!0x1,_0x4218aa['send'](_0x228da2,_0x302cb1);

}catch(_0x387b77){
if(_0x58735c)throw _0x387b77;
_0x302cb1(-0x1,_0x387b77);

}
}else _0x302cb1(-0x1,'No\x20Transport');
return _0x23e69c;

},'getJSON':function(_0xaa46d6,_0x35d0ff,_0x1df634){
return _0x23d47c['get'](_0xaa46d6,_0x35d0ff,_0x1df634,'json');

},'getScript':function(_0x28f958,_0x4b5aa2){
return _0x23d47c['get'](_0x28f958,void 0x0,_0x4b5aa2,'script');

}
}),_0x23d47c['each'](['get','post'],function(_0x5ce7a2,_0x59cc4b){
_0x23d47c[_0x59cc4b]=function(_0x34b5e0,_0x192e0b,_0x42b13e,_0x36edff){
return _0x23d47c['isFunction'](_0x192e0b)&&(_0x36edff=_0x36edff||_0x42b13e,_0x42b13e=_0x192e0b,_0x192e0b=void 0x0),_0x23d47c['ajax'](_0x23d47c['extend']({
'url':_0x34b5e0,'type':_0x59cc4b,'dataType':_0x36edff,'data':_0x192e0b,'success':_0x42b13e
},_0x23d47c['isPlainObject'](_0x34b5e0)&&_0x34b5e0));

};

}),_0x23d47c['_evalUrl']=function(_0xdc548d){
return _0x23d47c['ajax']({
'url':_0xdc548d,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x23d47c['fn']['extend']({
'wrapAll':function(_0x4916b4){
var _0xf31675;
return this[0x0]&&(_0x23d47c['isFunction'](_0x4916b4)&&(_0x4916b4=_0x4916b4['call'](this[0x0])),_0xf31675=_0x23d47c(_0x4916b4,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xf31675['insertBefore'](this[0x0]),_0xf31675['map'](function(){
for(var _0x12327c=this;
_0x12327c['firstElementChild'];
)_0x12327c=_0x12327c['firstElementChild'];
return _0x12327c;

})['append'](this)),this;

},'wrapInner':function(_0xb758de){
return _0x23d47c['isFunction'](_0xb758de)?this['each'](function(_0x382f14){
_0x23d47c(this)['wrapInner'](_0xb758de['call'](this,_0x382f14));

}):this['each'](function(){
var _0x2570f4=_0x23d47c(this),_0x2f45b3=_0x2570f4['contents']();
_0x2f45b3['length']?_0x2f45b3['wrapAll'](_0xb758de):_0x2570f4['append'](_0xb758de);

});

},'wrap':function(_0x406308){
var _0x13fe53=_0x23d47c['isFunction'](_0x406308);
return this['each'](function(_0x36cbc7){
_0x23d47c(this)['wrapAll'](_0x13fe53?_0x406308['call'](this,_0x36cbc7):_0x406308);

});

},'unwrap':function(_0x5d7e4d){
return this['parent'](_0x5d7e4d)['not']('body')['each'](function(){
_0x23d47c(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x23d47c['expr']['pseudos']['hidden']=function(_0x1a9f1f){
return!_0x23d47c['expr']['pseudos']['visible'](_0x1a9f1f);

},_0x23d47c['expr']['pseudos']['visible']=function(_0x479c0f){
return!(!_0x479c0f['offsetWidth']&&!_0x479c0f['offsetHeight']&&!_0x479c0f['getClientRects']()['length']);

},_0x23d47c['ajaxSettings']['xhr']=function(){
try{
return new _0x550b33['XMLHttpRequest']();

}catch(_0x1bc30e){

}
};
var _0x539ba8={
'0':0xc8,0x4c7:0xcc
},_0x536f7a=_0x23d47c['ajaxSettings']['xhr']();
_0x4893db['cors']=!!_0x536f7a&&'withCredentials'in _0x536f7a,_0x4893db['ajax']=_0x536f7a=!!_0x536f7a,_0x23d47c['ajaxTransport'](function(_0x28e90a){
var _0x217a72,_0x5b0ddb;
if(_0x4893db['cors']||_0x536f7a&&!_0x28e90a['crossDomain'])return{
'send':function(_0x46f705,_0x4d6c7c){
var _0x966beb,_0x22fb21=_0x28e90a['xhr']();
if(_0x22fb21['open'](_0x28e90a['type'],_0x28e90a['url'],_0x28e90a['async'],_0x28e90a['username'],_0x28e90a['password']),_0x28e90a['xhrFields']){
for(_0x966beb in _0x28e90a['xhrFields'])_0x22fb21[_0x966beb]=_0x28e90a['xhrFields'][_0x966beb];

}_0x28e90a['mimeType']&&_0x22fb21['overrideMimeType']&&_0x22fb21['overrideMimeType'](_0x28e90a['mimeType']),_0x28e90a['crossDomain']||_0x46f705['X-Requested-With']||(_0x46f705['X-Requested-With']='XMLHttpRequest');
for(_0x966beb in _0x46f705)_0x22fb21['setRequestHeader'](_0x966beb,_0x46f705[_0x966beb]);
_0x217a72=function(_0x32c7ae){
return function(){
_0x217a72&&(_0x217a72=_0x5b0ddb=_0x22fb21['onload']=_0x22fb21['onerror']=_0x22fb21['onabort']=_0x22fb21['onreadystatechange']=null,'abort'===_0x32c7ae?_0x22fb21['abort']():'error'===_0x32c7ae?'number'!=typeof _0x22fb21['status']?_0x4d6c7c(0x0,'error'):_0x4d6c7c(_0x22fb21['status'],_0x22fb21['statusText']):_0x4d6c7c(_0x539ba8[_0x22fb21['status']]||_0x22fb21['status'],_0x22fb21['statusText'],'text'!==(_0x22fb21['responseType']||'text')||'string'!=typeof _0x22fb21['responseText']?{
'binary':_0x22fb21['response']
}:{
'text':_0x22fb21['responseText']
},_0x22fb21['getAllResponseHeaders']()));

};

},_0x22fb21['onload']=_0x217a72(),_0x5b0ddb=_0x22fb21['onerror']=_0x217a72('error'),void 0x0!==_0x22fb21['onabort']?_0x22fb21['onabort']=_0x5b0ddb:_0x22fb21['onreadystatechange']=function(){
0x4===_0x22fb21['readyState']&&_0x550b33['setTimeout'](function(){
_0x217a72&&_0x5b0ddb();

});

},_0x217a72=_0x217a72('abort');
try{
_0x22fb21['send'](_0x28e90a['hasContent']&&_0x28e90a['data']||null);

}catch(_0x439962){
if(_0x217a72)throw _0x439962;

}
},'abort':function(){
_0x217a72&&_0x217a72();

}
};

}),_0x23d47c['ajaxPrefilter'](function(_0x29a0a7){
_0x29a0a7['crossDomain']&&(_0x29a0a7['contents']['script']=!0x1);

}),_0x23d47c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3e09ba){
return _0x23d47c['globalEval'](_0x3e09ba),_0x3e09ba;

}
}
}),_0x23d47c['ajaxPrefilter']('script',function(_0x4ed852){
void 0x0===_0x4ed852['cache']&&(_0x4ed852['cache']=!0x1),_0x4ed852['crossDomain']&&(_0x4ed852['type']='GET');

}),_0x23d47c['ajaxTransport']('script',function(_0x454686){
if(_0x454686['crossDomain']){
var _0x15e3da,_0x134cc8;
return{
'send':function(_0x43dd22,_0x208efe){
_0x15e3da=_0x23d47c('<script>')['prop']({
'charset':_0x454686['scriptCharset'],'src':_0x454686['url']
})['on']('load\x20error',_0x134cc8=function(_0x520280){
_0x15e3da['remove'](),_0x134cc8=null,_0x520280&&_0x208efe('error'===_0x520280['type']?0x194:0xc8,_0x520280['type']);

}),_0x462120['head']['appendChild'](_0x15e3da[0x0]);

},'abort':function(){
_0x134cc8&&_0x134cc8();

}
};

}
});
var _0x315b12=[],_0x2be452=/(=)\?(?=&|$)|\?\?/;
_0x23d47c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2a3d70=_0x315b12['pop']()||_0x23d47c['expando']+'_'+_0x1a8d4c++;
return this[_0x2a3d70]=!0x0,_0x2a3d70;

}
}),_0x23d47c['ajaxPrefilter']('json\x20jsonp',function(_0x44148d,_0x261783,_0x15d930){
var _0x1980a9,_0xb0e8e1,_0x198458,_0x3c1c50=!0x1!==_0x44148d['jsonp']&&(_0x2be452['test'](_0x44148d['url'])?'url':'string'==typeof _0x44148d['data']&&0x0===(_0x44148d['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x2be452['test'](_0x44148d['data'])&&'data');
if(_0x3c1c50||'jsonp'===_0x44148d['dataTypes'][0x0])return _0x1980a9=_0x44148d['jsonpCallback']=_0x23d47c['isFunction'](_0x44148d['jsonpCallback'])?_0x44148d['jsonpCallback']():_0x44148d['jsonpCallback'],_0x3c1c50?_0x44148d[_0x3c1c50]=_0x44148d[_0x3c1c50]['replace'](_0x2be452,'$1'+_0x1980a9):!0x1!==_0x44148d['jsonp']&&(_0x44148d['url']+=(_0x543b27['test'](_0x44148d['url'])?'&':'?')+_0x44148d['jsonp']+'='+_0x1980a9),_0x44148d['converters']['script\x20json']=function(){
return _0x198458||_0x23d47c['error'](_0x1980a9+'\x20was\x20not\x20called'),_0x198458[0x0];

},_0x44148d['dataTypes'][0x0]='json',_0xb0e8e1=_0x550b33[_0x1980a9],_0x550b33[_0x1980a9]=function(){
_0x198458=arguments;

},_0x15d930['always'](function(){
void 0x0===_0xb0e8e1?_0x23d47c(_0x550b33)['removeProp'](_0x1980a9):_0x550b33[_0x1980a9]=_0xb0e8e1,_0x44148d[_0x1980a9]&&(_0x44148d['jsonpCallback']=_0x261783['jsonpCallback'],_0x315b12['push'](_0x1980a9)),_0x198458&&_0x23d47c['isFunction'](_0xb0e8e1)&&_0xb0e8e1(_0x198458[0x0]),_0x198458=_0xb0e8e1=void 0x0;

}),'script';

});
var _0x173901=_0x4893db,_0x29fcd1,_0x425b6c=_0x462120['implementation']['createHTMLDocument']('')['body'];
_0x29fcd1=(_0x425b6c['innerHTML']='<form></form><form></form>',0x2===_0x425b6c['childNodes']['length']),_0x173901['createHTMLDocument']=_0x29fcd1,_0x23d47c['parseHTML']=function(_0x5e4f37,_0x128732,_0x1ccbf3){
if('string'!=typeof _0x5e4f37)return[];
'boolean'==typeof _0x128732&&(_0x1ccbf3=_0x128732,_0x128732=!0x1);
var _0xe1e2c9,_0x4b62e1,_0x520514;
return _0x128732||(_0x4893db['createHTMLDocument']?(_0x128732=_0x462120['implementation']['createHTMLDocument'](''),_0xe1e2c9=_0x128732['createElement']('base'),_0xe1e2c9['href']=_0x462120['location']['href'],_0x128732['head']['appendChild'](_0xe1e2c9)):_0x128732=_0x462120),_0x4b62e1=_0x40ecec['exec'](_0x5e4f37),_0x520514=!_0x1ccbf3&&[],_0x4b62e1?[_0x128732['createElement'](_0x4b62e1[0x1])]:(_0x4b62e1=_0x4e4e81([_0x5e4f37],_0x128732,_0x520514),_0x520514&&_0x520514['length']&&_0x23d47c(_0x520514)['remove'](),_0x23d47c['merge']([],_0x4b62e1['childNodes']));

},_0x23d47c['fn']['load']=function(_0x4f0cb3,_0x1d96fd,_0x43454b){
var _0x5d80a7,_0x470604,_0x33c5fb,_0x13d246=this,_0xc1a4fb=_0x4f0cb3['indexOf']('\x20');
return-0x1<_0xc1a4fb&&(_0x5d80a7=_0x27bb52(_0x4f0cb3['slice'](_0xc1a4fb)),_0x4f0cb3=_0x4f0cb3['slice'](0x0,_0xc1a4fb)),_0x23d47c['isFunction'](_0x1d96fd)?(_0x43454b=_0x1d96fd,_0x1d96fd=void 0x0):_0x1d96fd&&'object'==typeof _0x1d96fd&&(_0x470604='POST'),0x0<_0x13d246['length']&&_0x23d47c['ajax']({
'url':_0x4f0cb3,'type':_0x470604||'GET','dataType':'html','data':_0x1d96fd
})['done'](function(_0x291c3c){
_0x33c5fb=arguments,_0x13d246['html'](_0x5d80a7?_0x23d47c('<div>')['append'](_0x23d47c['parseHTML'](_0x291c3c))['find'](_0x5d80a7):_0x291c3c);

})['always'](_0x43454b&&function(_0x1f57f6,_0x230c4d){
_0x13d246['each'](function(){
_0x43454b['apply'](this,_0x33c5fb||[_0x1f57f6['responseText'],_0x230c4d,_0x1f57f6]);

});

}),this;

},_0x23d47c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0xeb523,_0x45efe9){
_0x23d47c['fn'][_0x45efe9]=function(_0x2e3f27){
return this['on'](_0x45efe9,_0x2e3f27);

};

}),_0x23d47c['expr']['pseudos']['animated']=function(_0x19bb15){
return _0x23d47c['grep'](_0x23d47c['timers'],function(_0x1d5606){
return _0x19bb15===_0x1d5606['elem'];

})['length'];

},_0x23d47c['offset']={
'setOffset':function(_0x460e13,_0x1f689f,_0x54d607){
var _0x50fe63,_0x11028a,_0x558ee6,_0x34b727,_0x1148c2,_0x210bb4,_0x50b4cf=_0x23d47c['css'](_0x460e13,'position'),_0xf2129f=_0x23d47c(_0x460e13),_0x441911={

};
'static'===_0x50b4cf&&(_0x460e13['style']['position']='relative'),_0x1148c2=_0xf2129f['offset'](),_0x558ee6=_0x23d47c['css'](_0x460e13,'top'),_0x210bb4=_0x23d47c['css'](_0x460e13,'left'),('absolute'===_0x50b4cf||'fixed'===_0x50b4cf)&&-0x1<(_0x558ee6+_0x210bb4)['indexOf']('auto')?(_0x50fe63=_0xf2129f['position'](),_0x34b727=_0x50fe63['top'],_0x11028a=_0x50fe63['left']):(_0x34b727=parseFloat(_0x558ee6)||0x0,_0x11028a=parseFloat(_0x210bb4)||0x0),_0x23d47c['isFunction'](_0x1f689f)&&(_0x1f689f=_0x1f689f['call'](_0x460e13,_0x54d607,_0x23d47c['extend']({

},_0x1148c2))),null!=_0x1f689f['top']&&(_0x441911['top']=_0x1f689f['top']-_0x1148c2['top']+_0x34b727),null!=_0x1f689f['left']&&(_0x441911['left']=_0x1f689f['left']-_0x1148c2['left']+_0x11028a),'using'in _0x1f689f?_0x1f689f['using']['call'](_0x460e13,_0x441911):_0xf2129f['css'](_0x441911);

}
},_0x23d47c['fn']['extend']({
'offset':function(_0x2b8666){
if(arguments['length'])return void 0x0===_0x2b8666?this:this['each'](function(_0x3aca55){
_0x23d47c['offset']['setOffset'](this,_0x2b8666,_0x3aca55);

});
var _0x2d937d,_0x4f7bea,_0x1ef33e,_0x48bbd4,_0x542138=this[0x0];
if(_0x542138)return _0x542138['getClientRects']()['length']?(_0x1ef33e=_0x542138['getBoundingClientRect'](),_0x2d937d=_0x542138['ownerDocument'],_0x4f7bea=_0x2d937d['documentElement'],_0x48bbd4=_0x2d937d['defaultView'],{
'top':_0x1ef33e['top']+_0x48bbd4['pageYOffset']-_0x4f7bea['clientTop'],'left':_0x1ef33e['left']+_0x48bbd4['pageXOffset']-_0x4f7bea['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x470335,_0x16a955,_0x525747=this[0x0],_0x3e538d={
'top':0x0,'left':0x0
};
return'fixed'===_0x23d47c['css'](_0x525747,'position')?_0x16a955=_0x525747['getBoundingClientRect']():(_0x470335=this['offsetParent'](),_0x16a955=this['offset'](),_0x1ebed2(_0x470335[0x0],'html')||(_0x3e538d=_0x470335['offset']()),_0x3e538d={
'top':_0x3e538d['top']+_0x23d47c['css'](_0x470335[0x0],'borderTopWidth',!0x0),'left':_0x3e538d['left']+_0x23d47c['css'](_0x470335[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x16a955['top']-_0x3e538d['top']-_0x23d47c['css'](_0x525747,'marginTop',!0x0),'left':_0x16a955['left']-_0x3e538d['left']-_0x23d47c['css'](_0x525747,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x30f26a=this['offsetParent'];
_0x30f26a&&'static'===_0x23d47c['css'](_0x30f26a,'position');
)_0x30f26a=_0x30f26a['offsetParent'];
return _0x30f26a||_0x2718b0;

});

}
}),_0x23d47c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x2db87e,_0x3881e9){
var _0x257d6b='pageYOffset'===_0x3881e9;
_0x23d47c['fn'][_0x2db87e]=function(_0x4eab9e){
return _0x124d2a(this,function(_0x5f0a48,_0x2b5300,_0x35f3e0){
var _0x291f5e;
return _0x23d47c['isWindow'](_0x5f0a48)?_0x291f5e=_0x5f0a48:0x9===_0x5f0a48['nodeType']&&(_0x291f5e=_0x5f0a48['defaultView']),void 0x0===_0x35f3e0?_0x291f5e?_0x291f5e[_0x3881e9]:_0x5f0a48[_0x2b5300]:void(_0x291f5e?_0x291f5e['scrollTo'](_0x257d6b?_0x291f5e['pageXOffset']:_0x35f3e0,_0x257d6b?_0x35f3e0:_0x291f5e['pageYOffset']):_0x5f0a48[_0x2b5300]=_0x35f3e0);

},_0x2db87e,_0x4eab9e,arguments['length']);

};

}),_0x23d47c['each'](['top','left'],function(_0x16b1b3,_0x167ec6){
_0x23d47c['cssHooks'][_0x167ec6]=_0x58741e(_0x4893db['pixelPosition'],function(_0x12284e,_0x3abe27){
if(_0x3abe27)return _0x3abe27=_0x10bb18(_0x12284e,_0x167ec6),_0x53cd61['test'](_0x3abe27)?_0x23d47c(_0x12284e)['position']()[_0x167ec6]+'px':_0x3abe27;

});

}),_0x23d47c['each']({
'Height':'height','Width':'width'
},function(_0x57c916,_0x156846){
_0x23d47c['each']({
'padding':'inner'+_0x57c916,'content':_0x156846,'':'outer'+_0x57c916
},function(_0x490845,_0x5e8317){
_0x23d47c['fn'][_0x5e8317]=function(_0x2af9bd,_0x551f9e){
var _0x3f7471=arguments['length']&&(_0x490845||'boolean'!=typeof _0x2af9bd),_0x422b29=_0x490845||(!0x0===_0x2af9bd||!0x0===_0x551f9e?'margin':'border');
return _0x124d2a(this,function(_0x1f1821,_0x6fc125,_0x3421a0){
var _0x2ba133;
return _0x23d47c['isWindow'](_0x1f1821)?0x0===_0x5e8317['indexOf']('outer')?_0x1f1821['inner'+_0x57c916]:_0x1f1821['document']['documentElement']['client'+_0x57c916]:0x9===_0x1f1821['nodeType']?(_0x2ba133=_0x1f1821['documentElement'],Math['max'](_0x1f1821['body']['scroll'+_0x57c916],_0x2ba133['scroll'+_0x57c916],_0x1f1821['body']['offset'+_0x57c916],_0x2ba133['offset'+_0x57c916],_0x2ba133['client'+_0x57c916])):void 0x0===_0x3421a0?_0x23d47c['css'](_0x1f1821,_0x6fc125,_0x422b29):_0x23d47c['style'](_0x1f1821,_0x6fc125,_0x3421a0,_0x422b29);

},_0x156846,_0x3f7471?_0x2af9bd:void 0x0,_0x3f7471);

};

});

}),_0x23d47c['fn']['extend']({
'bind':function(_0x4d4dc2,_0x32e072,_0x3f157f){
return this['on'](_0x4d4dc2,null,_0x32e072,_0x3f157f);

},'unbind':function(_0x499e6a,_0x19716c){
return this['off'](_0x499e6a,null,_0x19716c);

},'delegate':function(_0x5d1729,_0x10e872,_0x2cb537,_0x1b1857){
return this['on'](_0x10e872,_0x5d1729,_0x2cb537,_0x1b1857);

},'undelegate':function(_0x5f4ae5,_0x23977f,_0x1f41ea){
return 0x1===arguments['length']?this['off'](_0x5f4ae5,'**'):this['off'](_0x23977f,_0x5f4ae5||'**',_0x1f41ea);

}
}),_0x23d47c['holdReady']=function(_0x72f8ed){
_0x72f8ed?_0x23d47c['readyWait']++:_0x23d47c['ready'](!0x0);

},_0x23d47c['isArray']=Array['isArray'],_0x23d47c['parseJSON']=JSON['parse'],_0x23d47c['nodeName']=_0x1ebed2,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x23d47c;

});
var _0x1cab91=_0x550b33['jQuery'],_0x12ba0a=_0x550b33['$'];
return _0x23d47c['noConflict']=function(_0x20b482){
return _0x550b33['$']===_0x23d47c&&(_0x550b33['$']=_0x12ba0a),_0x20b482&&_0x550b33['jQuery']===_0x23d47c&&(_0x550b33['jQuery']=_0x1cab91),_0x23d47c;

},_0x517371||(_0x550b33['jQuery']=_0x550b33['$']=_0x23d47c),_0x23d47c;

});
function getInternetExplorerVersion(){
var _0xe4eddd=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0xe4eddd=parseFloat(RegExp['$1'])),_0xe4eddd;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x18146d){
for(var _0x33f9df=window['location']['search']['substring'](0x1)['split']('&'),_0x54bb76=0x0;
_0x54bb76<_0x33f9df['length'];
_0x54bb76++){
var _0x1d4b0d=_0x33f9df[_0x54bb76]['match'](/([^=]+?)=(.+)/);
if(_0x1d4b0d&&decodeURIComponent(_0x1d4b0d[0x1])==_0x18146d)return decodeURIComponent(_0x1d4b0d[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x37c555,_0x23d15c){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x23d15c||null,this['settings']={

};
for(var _0x753861 in this['defaults'])this['settings'][_0x753861]=this['defaults'][_0x753861];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x37c555)){
for(var _0x3a2465 in _0x37c555)this['settings'][_0x3a2465]=_0x37c555[_0x3a2465];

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
var _0x2ed212=this,_0x44a300=this['settings'],_0x33d1e7={

},_0x41c737;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x33d1e7=jukebox['Manager']['features']);
if(!0x0===_0x33d1e7['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0xe1db20=function(_0x5c74df){
_0x2ed212['__addToManager'](_0x5c74df);

};
this['context']['addEventListener']('canplaythrough',_0xe1db20,!0x0),window['setTimeout'](function(){
_0x2ed212['context']['removeEventListener']('canplaythrough',_0xe1db20,!0x0),_0xe1db20('timeout');

},_0x44a300['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x41c737 in this['HTML5API'])this[_0x41c737]=this['HTML5API'][_0x41c737];
0x1<_0x33d1e7['channels']?!0x0===_0x44a300['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x44a300['spritemap'][_0x44a300['autoplay']]&&this['play'](_0x44a300['autoplay']):0x1===_0x33d1e7['channels']&&void 0x0!==_0x44a300['spritemap'][_0x44a300['autoplay']]&&(this['backgroundMusic']=_0x44a300['spritemap'][_0x44a300['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x44a300['autoplay'])),0x1==_0x33d1e7['channels']&&!0x0!==_0x44a300['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2ed212['isPlaying']&&(_0x2ed212['pause'](),_0x2ed212['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2ed212['__wasAutoPaused']&&(_0x2ed212['resume'](),delete _0x2ed212['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x33d1e7['flashaudio']){
for(_0x41c737 in this['FLASHAPI'])this[_0x41c737]=this['FLASHAPI'][_0x41c737];
_0x33d1e7=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x44a300['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x33d1e7),!0x0===_0x44a300['autoplay']?this['play'](0x0):_0x44a300['spritemap'][_0x44a300['autoplay']]&&this['play'](_0x44a300['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x4b5f9e){
var _0x235bd1,_0x4ca601=this['settings']['flashMediaElement'],_0x221988,_0x4497b1={
'flashvars':_0x4b5f9e['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x235bd1=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x235bd1);
var _0x4dd91f=document['createElement']('object');
_0x4dd91f['id']='jukebox-flashstream-'+this['id'],_0x4dd91f['setAttribute']('type','application/x-shockwave-flash'),_0x4dd91f['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x4dd91f['setAttribute']('width','0'),_0x4dd91f['setAttribute']('height','0'),_0x4497b1['movie']=_0x4ca601+'?x='+(Date['now']?Date['now']():+new Date()),_0x4497b1['flashvars']=_0x4b5f9e['join']('&amp;
');
for(_0x221988 in _0x4497b1)_0x4b5f9e=document['createElement']('param'),_0x4b5f9e['setAttribute']('name',_0x221988),_0x4b5f9e['setAttribute']('value',_0x4497b1[_0x221988]),_0x4dd91f['appendChild'](_0x4b5f9e);
_0x235bd1['outerHTML']=_0x4dd91f['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x235bd1=document['createElement']('embed'),_0x235bd1['id']='jukebox-flashstream-'+this['id'],_0x235bd1['setAttribute']('type','application/x-shockwave-flash'),_0x235bd1['setAttribute']('width','100'),_0x235bd1['setAttribute']('height','100'),_0x4497b1['play']=!0x1,_0x4497b1['loop']=!0x1,_0x4497b1['src']=_0x4ca601+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x221988 in _0x4497b1)_0x235bd1['setAttribute'](_0x221988,_0x4497b1[_0x221988]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x235bd1),this['context']=_0x235bd1;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x57815d=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x57815d,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x57815d-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x15f218,_0xe9c7f9){
if(null!==this['isPlaying']&&!0x0!==_0xe9c7f9)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x15f218,this['id']);
else{
var _0x275ddc=this['settings']['spritemap'],_0x3d6a2a;
if(void 0x0!==_0x275ddc[_0x15f218])_0x3d6a2a=_0x275ddc[_0x15f218]['start'];
else{
if('number'===typeof _0x15f218){
_0x3d6a2a=_0x15f218;
for(var _0x34cec0 in _0x275ddc)if(_0x3d6a2a>=_0x275ddc[_0x34cec0]['start']&&_0x3d6a2a<=_0x275ddc[_0x34cec0]['end']){
_0x15f218=_0x34cec0;
break;

}
}
}void 0x0!==_0x3d6a2a&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x275ddc[_0x15f218])&&(this['isPlaying']=this['settings']['spritemap'][_0x15f218],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3d6a2a));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x1eebb5){
_0x1eebb5='number'===typeof _0x1eebb5?_0x1eebb5:this['__lastPosition'];
if(null!==_0x1eebb5)return this['play'](_0x1eebb5),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1c59bb){
return this['context']['volume']=_0x1c59bb,0.0001>Math['abs'](this['context']['volume']-_0x1c59bb)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5394ac){
try{
return this['context']['currentTime']=_0x5394ac,!0x0;

}catch(_0x491104){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x48f21a){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x48f21a),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x4415ad){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x4415ad):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x123b6a){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x129913 in this['defaults'])this['settings'][_0x129913]=this['defaults'][_0x129913];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x123b6a)){
for(var _0x45070a in _0x123b6a)this['settings'][_0x45070a]=_0x123b6a[_0x45070a];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2e6e0e=window['Audio']&&new Audio();
if(_0x2e6e0e&&_0x2e6e0e['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x16093b=[{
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
}],_0x1ad361,_0x1dbd26,_0x36081e=0x0,_0x50eb9c=_0x16093b['length'];
_0x36081e<_0x50eb9c;
_0x36081e++)if(_0x1dbd26=_0x16093b[_0x36081e]['e'],_0x16093b[_0x36081e]['m']['length']&&'object'===typeof _0x16093b[_0x36081e]['m']){
for(var _0x18bd21=0x0,_0xd09fd3=_0x16093b[_0x36081e]['m']['length'];
_0x18bd21<_0xd09fd3;
_0x18bd21++)if(_0x1ad361=_0x16093b[_0x36081e]['m'][_0x18bd21],''!==_0x2e6e0e['canPlayType'](_0x1ad361)){
this['codecs'][_0x1dbd26]=_0x1ad361;
break;

}else this['codecs'][_0x1dbd26]||(this['codecs'][_0x1dbd26]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x2e6e0e['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x2e6e0e['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x379ec6){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x512913){
return this['__players']&&void 0x0!==this['__players'][_0x512913]?this['__players'][_0x512913]:null;

},'__getClone':function(_0x53a5df,_0x54bff1){
for(var _0x20e47e in this['__clones']){
var _0x4dcc76=this['__clones'][_0x20e47e];
if(null===_0x4dcc76['isPlaying']&&_0x4dcc76['origin']===_0x53a5df)return _0x4dcc76;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x54bff1)){
_0x20e47e={

};
for(var _0xfe323b in _0x54bff1)_0x20e47e[_0xfe323b]=_0x54bff1[_0xfe323b];
return _0x20e47e['autoplay']=!0x1,_0xfe323b=new jukebox['Player'](_0x20e47e,_0x53a5df),_0xfe323b['isClone']=!0x0,_0xfe323b['wasReady']=!0x1,this['__clones'][_0xfe323b['id']]=_0xfe323b;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2af4f9=this['__queue'][0x0],_0x187902=this['__getPlayerById'](_0x2af4f9['origin']);
if(null!==_0x187902){
var _0xbdad78=this['__getClone'](_0x2af4f9['origin'],_0x187902['settings']);
null!==_0xbdad78&&(!0x0===this['features']['volume']&&(_0x187902=this['__players'][_0x2af4f9['origin']])&&_0xbdad78['setVolume'](_0x187902['getVolume']()),this['add'](_0xbdad78),_0xbdad78['play'](_0x2af4f9['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0xbdad78 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2af4f9=this['__queue'][0x0],_0x187902=this['__getPlayerById'](_0x2af4f9['origin']),null!==_0x187902&&_0x187902['play'](_0x2af4f9['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2af4f9=this['__players'][_0xbdad78],_0x187902=_0x2af4f9['getCurrentTime']()||0x0,_0x2af4f9['isPlaying']&&!0x1===_0x2af4f9['wasReady']?_0x2af4f9['wasReady']=_0x2af4f9['setCurrentTime'](_0x2af4f9['isPlaying']['start']):_0x2af4f9['isPlaying']&&!0x0===_0x2af4f9['wasReady']?_0x187902>_0x2af4f9['isPlaying']['end']&&(!0x0===_0x2af4f9['isPlaying']['loop']?_0x2af4f9['play'](_0x2af4f9['isPlaying']['start'],!0x0):_0x2af4f9['stop']()):_0x2af4f9['isClone']&&null===_0x2af4f9['isPlaying']?this['remove'](_0x2af4f9):void 0x0!==_0x2af4f9['backgroundMusic']&&null===_0x2af4f9['isPlaying']&&_0x187902>_0x2af4f9['backgroundMusic']['end']&&_0x2af4f9['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x5b973a){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x5b973a)&&(_0x5b973a=[_0x5b973a]);
for(var _0x33d646=0x0,_0x16194f=_0x5b973a['length'];
_0x33d646<_0x16194f;
_0x33d646++){
var _0x37e8e7=_0x5b973a[_0x33d646],_0x52425e=_0x37e8e7['match'](/\.([^\.]*)$/)[0x1];
if(_0x52425e&&this['codecs'][_0x52425e])return _0x37e8e7;

}return null;

},'add':function(_0x1a06a6){
return _0x1a06a6 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x1a06a6['id']]?(this['__playersLength']++,this['__players'][_0x1a06a6['id']]=_0x1a06a6,!0x0):!0x1;

},'remove':function(_0x45f5a7){
return _0x45f5a7 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x45f5a7['id']]?(this['__playersLength']--,delete this['__players'][_0x45f5a7['id']],!0x0):!0x1;

},'addToQueue':function(_0x222be0,_0x2b5fa2){
return('string'===typeof _0x222be0||'number'===typeof _0x222be0)&&void 0x0!==this['__players'][_0x2b5fa2]?(this['__queue']['push']({
'pointer':_0x222be0,'origin':_0x2b5fa2
}),!0x0):!0x1;

}
},(function(){
var _0x506a32=function(){
this['init']();

};
_0x506a32['prototype']={
'init':function(){
var _0x78c6c8=this||_0x35e674;
return _0x78c6c8['_counter']=0x3e8,_0x78c6c8['_html5AudioPool']=[],_0x78c6c8['html5PoolSize']=0xa,_0x78c6c8['_codecs']={

},_0x78c6c8['_howls']=[],_0x78c6c8['_muted']=!0x1,_0x78c6c8['_volume']=0x1,_0x78c6c8['_canPlayEvent']='canplaythrough',_0x78c6c8['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x78c6c8['masterGain']=null,_0x78c6c8['noAudio']=!0x1,_0x78c6c8['usingWebAudio']=!0x0,_0x78c6c8['autoSuspend']=!0x1,_0x78c6c8['ctx']=null,_0x78c6c8['autoUnlock']=!0x0,_0x78c6c8['_setup'](),_0x78c6c8;

},'volume':function(_0x2e0570){
var _0x3cbdea=this||_0x35e674;
_0x2e0570=parseFloat(_0x2e0570),_0x3cbdea['ctx']||_0x52ef2f();
if('undefined'!==typeof _0x2e0570&&0x0<=_0x2e0570&&0x1>=_0x2e0570){
_0x3cbdea['_volume']=_0x2e0570;
if(_0x3cbdea['_muted'])return _0x3cbdea;
_0x3cbdea['usingWebAudio']&&_0x3cbdea['masterGain']['gain']['setValueAtTime'](_0x2e0570,_0x35e674['ctx']['currentTime']);
for(var _0x5351ba=0x0;
_0x5351ba<_0x3cbdea['_howls']['length'];
_0x5351ba++)if(!_0x3cbdea['_howls'][_0x5351ba]['_webAudio'])for(var _0x29e4a3=_0x3cbdea['_howls'][_0x5351ba]['_getSoundIds'](),_0x2643c9=0x0;
_0x2643c9<_0x29e4a3['length'];
_0x2643c9++){
var _0x55ab14=_0x3cbdea['_howls'][_0x5351ba]['_soundById'](_0x29e4a3[_0x2643c9]);
_0x55ab14&&_0x55ab14['_node']&&(_0x55ab14['_node']['volume']=_0x55ab14['_volume']*_0x2e0570);

}return _0x3cbdea;

}return _0x3cbdea['_volume'];

},'mute':function(_0x19c935){
var _0x5e547e=this||_0x35e674;
_0x5e547e['ctx']||_0x52ef2f(),_0x5e547e['_muted']=_0x19c935,_0x5e547e['usingWebAudio']&&_0x5e547e['masterGain']['gain']['setValueAtTime'](_0x19c935?0x0:_0x5e547e['_volume'],_0x35e674['ctx']['currentTime']);
for(var _0x274721=0x0;
_0x274721<_0x5e547e['_howls']['length'];
_0x274721++)if(!_0x5e547e['_howls'][_0x274721]['_webAudio'])for(var _0x405c76=_0x5e547e['_howls'][_0x274721]['_getSoundIds'](),_0xae047b=0x0;
_0xae047b<_0x405c76['length'];
_0xae047b++){
var _0x3ee92f=_0x5e547e['_howls'][_0x274721]['_soundById'](_0x405c76[_0xae047b]);
_0x3ee92f&&_0x3ee92f['_node']&&(_0x3ee92f['_node']['muted']=_0x19c935?!0x0:_0x3ee92f['_muted']);

}return _0x5e547e;

},'stop':function(){
for(var _0x107603=this||_0x35e674,_0x4f23d9=0x0;
_0x4f23d9<_0x107603['_howls']['length'];
_0x4f23d9++)_0x107603['_howls'][_0x4f23d9]['stop']();
return _0x107603;

},'unload':function(){
for(var _0x226c25=this||_0x35e674,_0x2347f0=_0x226c25['_howls']['length']-0x1;
0x0<=_0x2347f0;
_0x2347f0--)_0x226c25['_howls'][_0x2347f0]['unload']();
return _0x226c25['usingWebAudio']&&_0x226c25['ctx']&&'undefined'!==typeof _0x226c25['ctx']['close']&&(_0x226c25['ctx']['close'](),_0x226c25['ctx']=null,_0x52ef2f()),_0x226c25;

},'codecs':function(_0x23d10f){
return(this||_0x35e674)['_codecs'][_0x23d10f['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3a20bb=this||_0x35e674;
_0x3a20bb['state']=_0x3a20bb['ctx']?_0x3a20bb['ctx']['state']||'suspended':'suspended',_0x3a20bb['_autoSuspend']();
if(!_0x3a20bb['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x4fbd95=new Audio();
'undefined'===typeof _0x4fbd95['oncanplaythrough']&&(_0x3a20bb['_canPlayEvent']='canplay');

}catch(_0x516cbe){
_0x3a20bb['noAudio']=!0x0;

}else _0x3a20bb['noAudio']=!0x0;

}try{
_0x4fbd95=new Audio(),_0x4fbd95['muted']&&(_0x3a20bb['noAudio']=!0x0);

}catch(_0x4d9632){

}return _0x3a20bb['noAudio']||_0x3a20bb['_setupCodecs'](),_0x3a20bb;

},'_setupCodecs':function(){
var _0xff8767=this||_0x35e674,_0x18839a=null;
try{
_0x18839a='undefined'!==typeof Audio?new Audio():null;

}catch(_0x8ebca){
return _0xff8767;

}if(!_0x18839a||'function'!==typeof _0x18839a['canPlayType'])return _0xff8767;
var _0x2ae6be=_0x18839a['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x300fff=_0xff8767['_navigator']&&_0xff8767['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x300fff=_0x300fff&&0x21>parseInt(_0x300fff[0x0]['split']('/')[0x1],0xa);
return _0xff8767['_codecs']={
'mp3':!(_0x300fff||!_0x2ae6be&&!_0x18839a['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2ae6be,'opus':!!_0x18839a['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x18839a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x18839a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x18839a['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x18839a['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x18839a['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x18839a['canPlayType']('audio/x-m4a;
')||_0x18839a['canPlayType']('audio/m4a;
')||_0x18839a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x18839a['canPlayType']('audio/x-m4b;
')||_0x18839a['canPlayType']('audio/m4b;
')||_0x18839a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x18839a['canPlayType']('audio/x-mp4;
')||_0x18839a['canPlayType']('audio/mp4;
')||_0x18839a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x18839a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x18839a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x18839a['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x18839a['canPlayType']('audio/x-flac;
')||_0x18839a['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0xff8767;

},'_unlockAudio':function(){
var _0x290f99=this||_0x35e674;
if(!_0x290f99['_audioUnlocked']&&_0x290f99['ctx']){
_0x290f99['_audioUnlocked']=!0x1,_0x290f99['autoUnlock']=!0x1,!_0x290f99['_mobileUnloaded']&&0xac44!==_0x290f99['ctx']['sampleRate']&&(_0x290f99['_mobileUnloaded']=!0x0,_0x290f99['unload']()),_0x290f99['_scratchBuffer']=_0x290f99['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x43c0de=function(){
for(;
_0x290f99['_html5AudioPool']['length']<_0x290f99['html5PoolSize'];
)try{
var _0x1ae47d=new Audio();
_0x1ae47d['_unlocked']=!0x0,_0x290f99['_releaseHtml5Audio'](_0x1ae47d);

}catch(_0x136cbf){
_0x290f99['noAudio']=!0x0;
break;

}for(_0x1ae47d=0x0;
_0x1ae47d<_0x290f99['_howls']['length'];
_0x1ae47d++)if(!_0x290f99['_howls'][_0x1ae47d]['_webAudio'])for(var _0x1ca570=_0x290f99['_howls'][_0x1ae47d]['_getSoundIds'](),_0x348412=0x0;
_0x348412<_0x1ca570['length'];
_0x348412++){
var _0x118ac8=_0x290f99['_howls'][_0x1ae47d]['_soundById'](_0x1ca570[_0x348412]);
_0x118ac8&&_0x118ac8['_node']&&!_0x118ac8['_node']['_unlocked']&&(_0x118ac8['_node']['_unlocked']=!0x0,_0x118ac8['_node']['load']());

}_0x290f99['_autoResume']();
var _0x4525d7=_0x290f99['ctx']['createBufferSource']();
_0x4525d7['buffer']=_0x290f99['_scratchBuffer'],_0x4525d7['connect'](_0x290f99['ctx']['destination']),'undefined'===typeof _0x4525d7['start']?_0x4525d7['noteOn'](0x0):_0x4525d7['start'](0x0),'function'===typeof _0x290f99['ctx']['resume']&&_0x290f99['ctx']['resume'](),_0x4525d7['onended']=function(){
_0x4525d7['disconnect'](0x0),_0x290f99['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x43c0de,!0x0),document['removeEventListener']('touchend',_0x43c0de,!0x0),document['removeEventListener']('click',_0x43c0de,!0x0);
for(var _0x18ff63=0x0;
_0x18ff63<_0x290f99['_howls']['length'];
_0x18ff63++)_0x290f99['_howls'][_0x18ff63]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x43c0de,!0x0),document['addEventListener']('touchend',_0x43c0de,!0x0),document['addEventListener']('click',_0x43c0de,!0x0),_0x290f99;

}
},'_obtainHtml5Audio':function(){
var _0xbf088e=this||_0x35e674;
if(_0xbf088e['_html5AudioPool']['length'])return _0xbf088e['_html5AudioPool']['pop']();
return(_0xbf088e=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0xbf088e instanceof Promise||'function'===typeof _0xbf088e['then'])&&_0xbf088e['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0xf0aba){
var _0x30139a=this||_0x35e674;
return _0xf0aba['_unlocked']&&_0x30139a['_html5AudioPool']['push'](_0xf0aba),_0x30139a;

},'_autoSuspend':function(){
var _0x398d06=this;
if(_0x398d06['autoSuspend']&&_0x398d06['ctx']&&'undefined'!==typeof _0x398d06['ctx']['suspend']&&_0x35e674['usingWebAudio']){
for(var _0x330437=0x0;
_0x330437<_0x398d06['_howls']['length'];
_0x330437++)if(_0x398d06['_howls'][_0x330437]['_webAudio']){
for(var _0x6da554=0x0;
_0x6da554<_0x398d06['_howls'][_0x330437]['_sounds']['length'];
_0x6da554++)if(!_0x398d06['_howls'][_0x330437]['_sounds'][_0x6da554]['_paused'])return _0x398d06;

}return _0x398d06['_suspendTimer']&&clearTimeout(_0x398d06['_suspendTimer']),_0x398d06['_suspendTimer']=setTimeout(function(){
if(_0x398d06['autoSuspend']){
_0x398d06['_suspendTimer']=null,_0x398d06['state']='suspending';
var _0xf187a8=function(){
_0x398d06['state']='suspended',_0x398d06['_resumeAfterSuspend']&&(delete _0x398d06['_resumeAfterSuspend'],_0x398d06['_autoResume']());

};
_0x398d06['ctx']['suspend']()['then'](_0xf187a8,_0xf187a8);

}
},0x7530),_0x398d06;

}
},'_autoResume':function(){
var _0x334c36=this;
if(_0x334c36['ctx']&&'undefined'!==typeof _0x334c36['ctx']['resume']&&_0x35e674['usingWebAudio'])return'running'===_0x334c36['state']&&'interrupted'!==_0x334c36['ctx']['state']&&_0x334c36['_suspendTimer']?(clearTimeout(_0x334c36['_suspendTimer']),_0x334c36['_suspendTimer']=null):'suspended'===_0x334c36['state']||'running'===_0x334c36['state']&&'interrupted'===_0x334c36['ctx']['state']?(_0x334c36['ctx']['resume']()['then'](function(){
_0x334c36['state']='running';
for(var _0xc30ad7=0x0;
_0xc30ad7<_0x334c36['_howls']['length'];
_0xc30ad7++)_0x334c36['_howls'][_0xc30ad7]['_emit']('resume');

}),_0x334c36['_suspendTimer']&&(clearTimeout(_0x334c36['_suspendTimer']),_0x334c36['_suspendTimer']=null)):'suspending'===_0x334c36['state']&&(_0x334c36['_resumeAfterSuspend']=!0x0),_0x334c36;

}
};
var _0x35e674=new _0x506a32(),_0x5745bb=function(_0x38ee1c){
!_0x38ee1c['src']||0x0===_0x38ee1c['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x38ee1c);

};
_0x5745bb['prototype']={
'init':function(_0x512961){
var _0x187a10=this;
return _0x35e674['ctx']||_0x52ef2f(),_0x187a10['_autoplay']=_0x512961['autoplay']||!0x1,_0x187a10['_format']='string'!==typeof _0x512961['format']?_0x512961['format']:[_0x512961['format']],_0x187a10['_html5']=_0x512961['html5']||!0x1,_0x187a10['_muted']=_0x512961['mute']||!0x1,_0x187a10['_loop']=_0x512961['loop']||!0x1,_0x187a10['_pool']=_0x512961['pool']||0x5,_0x187a10['_preload']='boolean'===typeof _0x512961['preload']||'metadata'===_0x512961['preload']?_0x512961['preload']:!0x0,_0x187a10['_rate']=_0x512961['rate']||0x1,_0x187a10['_sprite']=_0x512961['sprite']||{

},_0x187a10['_src']='string'!==typeof _0x512961['src']?_0x512961['src']:[_0x512961['src']],_0x187a10['_volume']=void 0x0!==_0x512961['volume']?_0x512961['volume']:0x1,_0x187a10['_xhr']={
'method':_0x512961['xhr']&&_0x512961['xhr']['method']?_0x512961['xhr']['method']:'GET','headers':_0x512961['xhr']&&_0x512961['xhr']['headers']?_0x512961['xhr']['headers']:null,'withCredentials':_0x512961['xhr']&&_0x512961['xhr']['withCredentials']?_0x512961['xhr']['withCredentials']:!0x1
},_0x187a10['_duration']=0x0,_0x187a10['_state']='unloaded',_0x187a10['_sounds']=[],_0x187a10['_endTimers']={

},_0x187a10['_queue']=[],_0x187a10['_playLock']=!0x1,_0x187a10['_onend']=_0x512961['onend']?[{
'fn':_0x512961['onend']
}]:[],_0x187a10['_onfade']=_0x512961['onfade']?[{
'fn':_0x512961['onfade']
}]:[],_0x187a10['_onload']=_0x512961['onload']?[{
'fn':_0x512961['onload']
}]:[],_0x187a10['_onloaderror']=_0x512961['onloaderror']?[{
'fn':_0x512961['onloaderror']
}]:[],_0x187a10['_onplayerror']=_0x512961['onplayerror']?[{
'fn':_0x512961['onplayerror']
}]:[],_0x187a10['_onpause']=_0x512961['onpause']?[{
'fn':_0x512961['onpause']
}]:[],_0x187a10['_onplay']=_0x512961['onplay']?[{
'fn':_0x512961['onplay']
}]:[],_0x187a10['_onstop']=_0x512961['onstop']?[{
'fn':_0x512961['onstop']
}]:[],_0x187a10['_onmute']=_0x512961['onmute']?[{
'fn':_0x512961['onmute']
}]:[],_0x187a10['_onvolume']=_0x512961['onvolume']?[{
'fn':_0x512961['onvolume']
}]:[],_0x187a10['_onrate']=_0x512961['onrate']?[{
'fn':_0x512961['onrate']
}]:[],_0x187a10['_onseek']=_0x512961['onseek']?[{
'fn':_0x512961['onseek']
}]:[],_0x187a10['_onunlock']=_0x512961['onunlock']?[{
'fn':_0x512961['onunlock']
}]:[],_0x187a10['_onresume']=[],_0x187a10['_webAudio']=_0x35e674['usingWebAudio']&&!_0x187a10['_html5'],'undefined'!==typeof _0x35e674['ctx']&&_0x35e674['ctx']&&_0x35e674['autoUnlock']&&_0x35e674['_unlockAudio'](),_0x35e674['_howls']['push'](_0x187a10),_0x187a10['_autoplay']&&_0x187a10['_queue']['push']({
'event':'play','action':function(){
_0x187a10['play']();

}
}),_0x187a10['_preload']&&'none'!==_0x187a10['_preload']&&_0x187a10['load'](),_0x187a10;

},'load':function(){
var _0x1e6624=null;
if(_0x35e674['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x31e2ad=0x0;
_0x31e2ad<this['_src']['length'];
_0x31e2ad++){
var _0xe6ee5b,_0x1dd28d;
if(this['_format']&&this['_format'][_0x31e2ad])_0xe6ee5b=this['_format'][_0x31e2ad];
else{
_0x1dd28d=this['_src'][_0x31e2ad];
if('string'!==typeof _0x1dd28d){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xe6ee5b=/^data:audio\/([^;
,]+);
/i['exec'](_0x1dd28d))||(_0xe6ee5b=/\.([^.]+)$/['exec'](_0x1dd28d['split']('?',0x1)[0x0])),_0xe6ee5b&&(_0xe6ee5b=_0xe6ee5b[0x1]['toLowerCase']());

}_0xe6ee5b||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xe6ee5b&&_0x35e674['codecs'](_0xe6ee5b)){
_0x1e6624=this['_src'][_0x31e2ad];
break;

}
}if(_0x1e6624){
this['_src']=_0x1e6624,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x1e6624['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x372234(this);
if(this['_webAudio']){
var _0x48ed65=this,_0xc85e54=_0x48ed65['_src'];
if(_0x47c05f[_0xc85e54])_0x48ed65['_duration']=_0x47c05f[_0xc85e54]['duration'],_0x464a96(_0x48ed65);
else{
if(/^data:[^;
]+;
base64,/['test'](_0xc85e54)){
_0x1e6624=atob(_0xc85e54['split'](',')[0x1]),_0x31e2ad=new Uint8Array(_0x1e6624['length']);
for(_0xe6ee5b=0x0;
_0xe6ee5b<_0x1e6624['length'];
++_0xe6ee5b)_0x31e2ad[_0xe6ee5b]=_0x1e6624['charCodeAt'](_0xe6ee5b);
_0x2cb964(_0x31e2ad['buffer'],_0x48ed65);

}else{
var _0x1b1b5a=new XMLHttpRequest();
_0x1b1b5a['open'](_0x48ed65['_xhr']['method'],_0xc85e54,!0x0),_0x1b1b5a['withCredentials']=_0x48ed65['_xhr']['withCredentials'],_0x1b1b5a['responseType']='arraybuffer',_0x48ed65['_xhr']['headers']&&Object['keys'](_0x48ed65['_xhr']['headers'])['forEach'](function(_0x3414c9){
_0x1b1b5a['setRequestHeader'](_0x3414c9,_0x48ed65['_xhr']['headers'][_0x3414c9]);

}),_0x1b1b5a['onload']=function(){
var _0x236810=(_0x1b1b5a['status']+'')[0x0];
'0'!==_0x236810&&'2'!==_0x236810&&'3'!==_0x236810?_0x48ed65['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1b1b5a['status']+'.'):_0x2cb964(_0x1b1b5a['response'],_0x48ed65);

},_0x1b1b5a['onerror']=function(){
_0x48ed65['_webAudio']&&(_0x48ed65['_html5']=!0x0,_0x48ed65['_webAudio']=!0x1,_0x48ed65['_sounds']=[],delete _0x47c05f[_0xc85e54],_0x48ed65['load']());

};
try{
_0x1b1b5a['send']();

}catch(_0x25f23b){
_0x1b1b5a['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x351adf,_0x26d8f3){
var _0x58f8f3=this,_0x1abf89=null;
if('number'===typeof _0x351adf)_0x1abf89=_0x351adf,_0x351adf=null;
else{
if('string'===typeof _0x351adf&&'loaded'===_0x58f8f3['_state']&&!_0x58f8f3['_sprite'][_0x351adf])return null;
if('undefined'===typeof _0x351adf&&(_0x351adf='__default',!_0x58f8f3['_playLock'])){
for(var _0x35dd9a=0x0,_0x62884a=0x0;
_0x62884a<_0x58f8f3['_sounds']['length'];
_0x62884a++)_0x58f8f3['_sounds'][_0x62884a]['_paused']&&!_0x58f8f3['_sounds'][_0x62884a]['_ended']&&(_0x35dd9a++,_0x1abf89=_0x58f8f3['_sounds'][_0x62884a]['_id']);
0x1===_0x35dd9a?_0x351adf=null:_0x1abf89=null;

}
}var _0xf7bac4=_0x1abf89?_0x58f8f3['_soundById'](_0x1abf89):_0x58f8f3['_inactiveSound']();
if(!_0xf7bac4)return null;
_0x1abf89&&!_0x351adf&&(_0x351adf=_0xf7bac4['_sprite']||'__default');
if('loaded'!==_0x58f8f3['_state']){
_0xf7bac4['_sprite']=_0x351adf,_0xf7bac4['_ended']=!0x1;
var _0x3ce75b=_0xf7bac4['_id'];
return _0x58f8f3['_queue']['push']({
'event':'play','action':function(){
_0x58f8f3['play'](_0x3ce75b);

}
}),_0x3ce75b;

}if(_0x1abf89&&!_0xf7bac4['_paused'])return _0x26d8f3||_0x58f8f3['_loadQueue']('play'),_0xf7bac4['_id'];
_0x58f8f3['_webAudio']&&_0x35e674['_autoResume']();
var _0x291292=Math['max'](0x0,0x0<_0xf7bac4['_seek']?_0xf7bac4['_seek']:_0x58f8f3['_sprite'][_0x351adf][0x0]/0x3e8),_0x3774ea=Math['max'](0x0,(_0x58f8f3['_sprite'][_0x351adf][0x0]+_0x58f8f3['_sprite'][_0x351adf][0x1])/0x3e8-_0x291292),_0x259162=0x3e8*_0x3774ea/Math['abs'](_0xf7bac4['_rate']),_0x4ccfe2=_0x58f8f3['_sprite'][_0x351adf][0x0]/0x3e8,_0x6a1596=(_0x58f8f3['_sprite'][_0x351adf][0x0]+_0x58f8f3['_sprite'][_0x351adf][0x1])/0x3e8;
_0xf7bac4['_sprite']=_0x351adf,_0xf7bac4['_ended']=!0x1;
var _0x5b5981=function(){
_0xf7bac4['_paused']=!0x1,_0xf7bac4['_seek']=_0x291292,_0xf7bac4['_start']=_0x4ccfe2,_0xf7bac4['_stop']=_0x6a1596,_0xf7bac4['_loop']=!(!_0xf7bac4['_loop']&&!_0x58f8f3['_sprite'][_0x351adf][0x2]);

};
if(_0x291292>=_0x6a1596)_0x58f8f3['_ended'](_0xf7bac4);
else{
var _0x5398ba=_0xf7bac4['_node'];
if(_0x58f8f3['_webAudio'])_0x1abf89=function(){
_0x58f8f3['_playLock']=!0x1,_0x5b5981(),_0x58f8f3['_refreshBuffer'](_0xf7bac4),_0x5398ba['gain']['setValueAtTime'](_0xf7bac4['_muted']||_0x58f8f3['_muted']?0x0:_0xf7bac4['_volume'],_0x35e674['ctx']['currentTime']),_0xf7bac4['_playStart']=_0x35e674['ctx']['currentTime'],'undefined'===typeof _0x5398ba['bufferSource']['start']?_0xf7bac4['_loop']?_0x5398ba['bufferSource']['noteGrainOn'](0x0,_0x291292,0x15180):_0x5398ba['bufferSource']['noteGrainOn'](0x0,_0x291292,_0x3774ea):_0xf7bac4['_loop']?_0x5398ba['bufferSource']['start'](0x0,_0x291292,0x15180):_0x5398ba['bufferSource']['start'](0x0,_0x291292,_0x3774ea),Infinity!==_0x259162&&(_0x58f8f3['_endTimers'][_0xf7bac4['_id']]=setTimeout(_0x58f8f3['_ended']['bind'](_0x58f8f3,_0xf7bac4),_0x259162)),_0x26d8f3||setTimeout(function(){
_0x58f8f3['_emit']('play',_0xf7bac4['_id']),_0x58f8f3['_loadQueue']();

},0x0);

},'running'===_0x35e674['state']&&'interrupted'!==_0x35e674['ctx']['state']?_0x1abf89():(_0x58f8f3['_playLock']=!0x0,_0x58f8f3['once']('resume',_0x1abf89),_0x58f8f3['_clearTimer'](_0xf7bac4['_id']));
else{
var _0xe7d69e=function(){
_0x5398ba['currentTime']=_0x291292,_0x5398ba['muted']=_0xf7bac4['_muted']||_0x58f8f3['_muted']||_0x35e674['_muted']||_0x5398ba['muted'],_0x5398ba['volume']=_0xf7bac4['_volume']*_0x35e674['volume'](),_0x5398ba['playbackRate']=_0xf7bac4['_rate'];
try{
var _0x3d2da4=_0x5398ba['play']();
_0x3d2da4&&'undefined'!==typeof Promise&&(_0x3d2da4 instanceof Promise||'function'===typeof _0x3d2da4['then'])?(_0x58f8f3['_playLock']=!0x0,_0x5b5981(),_0x3d2da4['then'](function(){
_0x58f8f3['_playLock']=!0x1,_0x5398ba['_unlocked']=!0x0,_0x26d8f3||(_0x58f8f3['_emit']('play',_0xf7bac4['_id']),_0x58f8f3['_loadQueue']());

})['catch'](function(){
_0x58f8f3['_playLock']=!0x1,_0x58f8f3['_emit']('playerror',_0xf7bac4['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0xf7bac4['_ended']=!0x0,_0xf7bac4['_paused']=!0x0;

})):_0x26d8f3||(_0x58f8f3['_playLock']=!0x1,_0x5b5981(),_0x58f8f3['_emit']('play',_0xf7bac4['_id']),_0x58f8f3['_loadQueue']()),_0x5398ba['playbackRate']=_0xf7bac4['_rate'],_0x5398ba['paused']?_0x58f8f3['_emit']('playerror',_0xf7bac4['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x351adf||_0xf7bac4['_loop']?_0x58f8f3['_endTimers'][_0xf7bac4['_id']]=setTimeout(_0x58f8f3['_ended']['bind'](_0x58f8f3,_0xf7bac4),_0x259162):(_0x58f8f3['_endTimers'][_0xf7bac4['_id']]=function(){
_0x58f8f3['_ended'](_0xf7bac4),_0x5398ba['removeEventListener']('ended',_0x58f8f3['_endTimers'][_0xf7bac4['_id']],!0x1);

},_0x5398ba['addEventListener']('ended',_0x58f8f3['_endTimers'][_0xf7bac4['_id']],!0x1));

}catch(_0x3303a6){
_0x58f8f3['_emit']('playerror',_0xf7bac4['_id'],_0x3303a6);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x5398ba['src']&&(_0x5398ba['src']=_0x58f8f3['_src'],_0x5398ba['load']()),_0x1abf89=window&&window['ejecta']||!_0x5398ba['readyState']&&_0x35e674['_navigator']['isCocoonJS'];
if(0x3<=_0x5398ba['readyState']||_0x1abf89)_0xe7d69e();
else{
_0x58f8f3['_playLock']=!0x0;
var _0x3c808e=function(){
_0xe7d69e(),_0x5398ba['removeEventListener'](_0x35e674['_canPlayEvent'],_0x3c808e,!0x1);

};
_0x5398ba['addEventListener'](_0x35e674['_canPlayEvent'],_0x3c808e,!0x1),_0x58f8f3['_clearTimer'](_0xf7bac4['_id']);

}
}return _0xf7bac4['_id'];

}
},'pause':function(_0x4caf9e,_0x2b47fc){
var _0x2bd134=this;
if('loaded'!==_0x2bd134['_state']||_0x2bd134['_playLock'])return _0x2bd134['_queue']['push']({
'event':'pause','action':function(){
_0x2bd134['pause'](_0x4caf9e);

}
}),_0x2bd134;
for(var _0x22671d=_0x2bd134['_getSoundIds'](_0x4caf9e),_0x2c1335=0x0;
_0x2c1335<_0x22671d['length'];
_0x2c1335++){
_0x2bd134['_clearTimer'](_0x22671d[_0x2c1335]);
var _0x322eaf=_0x2bd134['_soundById'](_0x22671d[_0x2c1335]);
if(_0x322eaf&&!_0x322eaf['_paused']&&(_0x322eaf['_seek']=_0x2bd134['seek'](_0x22671d[_0x2c1335]),_0x322eaf['_rateSeek']=0x0,_0x322eaf['_paused']=!0x0,_0x2bd134['_stopFade'](_0x22671d[_0x2c1335]),_0x322eaf['_node'])){
if(_0x2bd134['_webAudio']){
if(!_0x322eaf['_node']['bufferSource'])continue;
'undefined'===typeof _0x322eaf['_node']['bufferSource']['stop']?_0x322eaf['_node']['bufferSource']['noteOff'](0x0):_0x322eaf['_node']['bufferSource']['stop'](0x0),_0x2bd134['_cleanBuffer'](_0x322eaf['_node']);

}else(!isNaN(_0x322eaf['_node']['duration'])||Infinity===_0x322eaf['_node']['duration'])&&_0x322eaf['_node']['pause']();

}_0x2b47fc||_0x2bd134['_emit']('pause',_0x322eaf?_0x322eaf['_id']:null);

}return _0x2bd134;

},'stop':function(_0x485b70,_0x102f0d){
var _0x383324=this;
if('loaded'!==_0x383324['_state']||_0x383324['_playLock'])return _0x383324['_queue']['push']({
'event':'stop','action':function(){
_0x383324['stop'](_0x485b70);

}
}),_0x383324;
for(var _0x1e5993=_0x383324['_getSoundIds'](_0x485b70),_0xc96b17=0x0;
_0xc96b17<_0x1e5993['length'];
_0xc96b17++){
_0x383324['_clearTimer'](_0x1e5993[_0xc96b17]);
var _0x2f725c=_0x383324['_soundById'](_0x1e5993[_0xc96b17]);
if(_0x2f725c){
_0x2f725c['_seek']=_0x2f725c['_start']||0x0,_0x2f725c['_rateSeek']=0x0,_0x2f725c['_paused']=!0x0,_0x2f725c['_ended']=!0x0,_0x383324['_stopFade'](_0x1e5993[_0xc96b17]);
if(_0x2f725c['_node']){
if(_0x383324['_webAudio'])_0x2f725c['_node']['bufferSource']&&('undefined'===typeof _0x2f725c['_node']['bufferSource']['stop']?_0x2f725c['_node']['bufferSource']['noteOff'](0x0):_0x2f725c['_node']['bufferSource']['stop'](0x0),_0x383324['_cleanBuffer'](_0x2f725c['_node']));
else{
if(!isNaN(_0x2f725c['_node']['duration'])||Infinity===_0x2f725c['_node']['duration'])_0x2f725c['_node']['currentTime']=_0x2f725c['_start']||0x0,_0x2f725c['_node']['pause'](),Infinity===_0x2f725c['_node']['duration']&&_0x383324['_clearSound'](_0x2f725c['_node']);

}
}_0x102f0d||_0x383324['_emit']('stop',_0x2f725c['_id']);

}
}return _0x383324;

},'mute':function(_0x40a121,_0x161b40){
var _0x32f98b=this;
if('loaded'!==_0x32f98b['_state']||_0x32f98b['_playLock'])return _0x32f98b['_queue']['push']({
'event':'mute','action':function(){
_0x32f98b['mute'](_0x40a121,_0x161b40);

}
}),_0x32f98b;
if('undefined'===typeof _0x161b40){
if('boolean'===typeof _0x40a121)_0x32f98b['_muted']=_0x40a121;
else return _0x32f98b['_muted'];

}for(var _0x2967d5=_0x32f98b['_getSoundIds'](_0x161b40),_0x39fa15=0x0;
_0x39fa15<_0x2967d5['length'];
_0x39fa15++){
var _0x5bb245=_0x32f98b['_soundById'](_0x2967d5[_0x39fa15]);
_0x5bb245&&(_0x5bb245['_muted']=_0x40a121,_0x5bb245['_interval']&&_0x32f98b['_stopFade'](_0x5bb245['_id']),_0x32f98b['_webAudio']&&_0x5bb245['_node']?_0x5bb245['_node']['gain']['setValueAtTime'](_0x40a121?0x0:_0x5bb245['_volume'],_0x35e674['ctx']['currentTime']):_0x5bb245['_node']&&(_0x5bb245['_node']['muted']=_0x35e674['_muted']?!0x0:_0x40a121),_0x32f98b['_emit']('mute',_0x5bb245['_id']));

}return _0x32f98b;

},'volume':function(){
var _0x21af4c=this,_0x40c2c4=arguments,_0x31dc83,_0x4f39e5;
if(0x0===_0x40c2c4['length'])return _0x21af4c['_volume'];
0x1===_0x40c2c4['length']||0x2===_0x40c2c4['length']&&'undefined'===typeof _0x40c2c4[0x1]?0x0<=_0x21af4c['_getSoundIds']()['indexOf'](_0x40c2c4[0x0])?_0x4f39e5=parseInt(_0x40c2c4[0x0],0xa):_0x31dc83=parseFloat(_0x40c2c4[0x0]):0x2<=_0x40c2c4['length']&&(_0x31dc83=parseFloat(_0x40c2c4[0x0]),_0x4f39e5=parseInt(_0x40c2c4[0x1],0xa));
var _0x4f27e2;
if('undefined'!==typeof _0x31dc83&&0x0<=_0x31dc83&&0x1>=_0x31dc83){
if('loaded'!==_0x21af4c['_state']||_0x21af4c['_playLock'])return _0x21af4c['_queue']['push']({
'event':'volume','action':function(){
_0x21af4c['volume']['apply'](_0x21af4c,_0x40c2c4);

}
}),_0x21af4c;
'undefined'===typeof _0x4f39e5&&(_0x21af4c['_volume']=_0x31dc83),_0x4f39e5=_0x21af4c['_getSoundIds'](_0x4f39e5);
for(var _0x5c2710=0x0;
_0x5c2710<_0x4f39e5['length'];
_0x5c2710++)if(_0x4f27e2=_0x21af4c['_soundById'](_0x4f39e5[_0x5c2710]))_0x4f27e2['_volume']=_0x31dc83,_0x40c2c4[0x2]||_0x21af4c['_stopFade'](_0x4f39e5[_0x5c2710]),_0x21af4c['_webAudio']&&_0x4f27e2['_node']&&!_0x4f27e2['_muted']?_0x4f27e2['_node']['gain']['setValueAtTime'](_0x31dc83,_0x35e674['ctx']['currentTime']):_0x4f27e2['_node']&&!_0x4f27e2['_muted']&&(_0x4f27e2['_node']['volume']=_0x31dc83*_0x35e674['volume']()),_0x21af4c['_emit']('volume',_0x4f27e2['_id']);

}else return(_0x4f27e2=_0x4f39e5?_0x21af4c['_soundById'](_0x4f39e5):_0x21af4c['_sounds'][0x0])?_0x4f27e2['_volume']:0x0;
return _0x21af4c;

},'fade':function(_0x37638a,_0x276b87,_0x232e05,_0x490aa0){
var _0x515bb1=this;
if('loaded'!==_0x515bb1['_state']||_0x515bb1['_playLock'])return _0x515bb1['_queue']['push']({
'event':'fade','action':function(){
_0x515bb1['fade'](_0x37638a,_0x276b87,_0x232e05,_0x490aa0);

}
}),_0x515bb1;
_0x37638a=Math['min'](Math['max'](0x0,parseFloat(_0x37638a)),0x1),_0x276b87=Math['min'](Math['max'](0x0,parseFloat(_0x276b87)),0x1),_0x232e05=parseFloat(_0x232e05),_0x515bb1['volume'](_0x37638a,_0x490aa0);
for(var _0x116c90=_0x515bb1['_getSoundIds'](_0x490aa0),_0x103a0b=0x0;
_0x103a0b<_0x116c90['length'];
_0x103a0b++){
var _0x1df099=_0x515bb1['_soundById'](_0x116c90[_0x103a0b]);
if(_0x1df099){
_0x490aa0||_0x515bb1['_stopFade'](_0x116c90[_0x103a0b]);
if(_0x515bb1['_webAudio']&&!_0x1df099['_muted']){
var _0x2052a1=_0x35e674['ctx']['currentTime'],_0x18b8b2=_0x2052a1+_0x232e05/0x3e8;
_0x1df099['_volume']=_0x37638a,_0x1df099['_node']['gain']['setValueAtTime'](_0x37638a,_0x2052a1),_0x1df099['_node']['gain']['linearRampToValueAtTime'](_0x276b87,_0x18b8b2);

}_0x515bb1['_startFadeInterval'](_0x1df099,_0x37638a,_0x276b87,_0x232e05,_0x116c90[_0x103a0b],'undefined'===typeof _0x490aa0);

}
}return _0x515bb1;

},'_startFadeInterval':function(_0x2865e3,_0x5b2d69,_0x35c91d,_0x58cbae,_0x3ec67a,_0x221dcc){
var _0x311b5e=this,_0x1b6652=_0x5b2d69,_0x4193ee=_0x35c91d-_0x5b2d69;
_0x3ec67a=Math['abs'](_0x4193ee/0.01),_0x3ec67a=Math['max'](0x4,0x0<_0x3ec67a?_0x58cbae/_0x3ec67a:_0x58cbae);
var _0x478f49=Date['now']();
_0x2865e3['_fadeTo']=_0x35c91d,_0x2865e3['_interval']=setInterval(function(){
var _0x6c58dc=(Date['now']()-_0x478f49)/_0x58cbae;
_0x478f49=Date['now'](),_0x1b6652+=_0x4193ee*_0x6c58dc,_0x1b6652=0x0>_0x4193ee?Math['max'](_0x35c91d,_0x1b6652):Math['min'](_0x35c91d,_0x1b6652),_0x1b6652=Math['round'](0x64*_0x1b6652)/0x64,_0x311b5e['_webAudio']?_0x2865e3['_volume']=_0x1b6652:_0x311b5e['volume'](_0x1b6652,_0x2865e3['_id'],!0x0),_0x221dcc&&(_0x311b5e['_volume']=_0x1b6652);
if(_0x35c91d<_0x5b2d69&&_0x1b6652<=_0x35c91d||_0x35c91d>_0x5b2d69&&_0x1b6652>=_0x35c91d)clearInterval(_0x2865e3['_interval']),_0x2865e3['_interval']=null,_0x2865e3['_fadeTo']=null,_0x311b5e['volume'](_0x35c91d,_0x2865e3['_id']),_0x311b5e['_emit']('fade',_0x2865e3['_id']);

},_0x3ec67a);

},'_stopFade':function(_0x476985){
var _0x37433f=this['_soundById'](_0x476985);
return _0x37433f&&_0x37433f['_interval']&&(this['_webAudio']&&_0x37433f['_node']['gain']['cancelScheduledValues'](_0x35e674['ctx']['currentTime']),clearInterval(_0x37433f['_interval']),_0x37433f['_interval']=null,this['volume'](_0x37433f['_fadeTo'],_0x476985),_0x37433f['_fadeTo']=null,this['_emit']('fade',_0x476985)),this;

},'loop':function(){
var _0x31fd9e=arguments,_0xce6c25,_0xca1232;
if(0x0===_0x31fd9e['length'])return this['_loop'];
if(0x1===_0x31fd9e['length']){
if('boolean'===typeof _0x31fd9e[0x0])this['_loop']=_0xce6c25=_0x31fd9e[0x0];
else return(_0x31fd9e=this['_soundById'](parseInt(_0x31fd9e[0x0],0xa)))?_0x31fd9e['_loop']:!0x1;

}else 0x2===_0x31fd9e['length']&&(_0xce6c25=_0x31fd9e[0x0],_0xca1232=parseInt(_0x31fd9e[0x1],0xa));
_0xca1232=this['_getSoundIds'](_0xca1232);
for(var _0x4836fa=0x0;
_0x4836fa<_0xca1232['length'];
_0x4836fa++)if(_0x31fd9e=this['_soundById'](_0xca1232[_0x4836fa])){
if(_0x31fd9e['_loop']=_0xce6c25,this['_webAudio']&&_0x31fd9e['_node']&&_0x31fd9e['_node']['bufferSource']&&(_0x31fd9e['_node']['bufferSource']['loop']=_0xce6c25))_0x31fd9e['_node']['bufferSource']['loopStart']=_0x31fd9e['_start']||0x0,_0x31fd9e['_node']['bufferSource']['loopEnd']=_0x31fd9e['_stop'];

}return this;

},'rate':function(){
var _0x1c24c0=this,_0x42334a=arguments,_0x145d63,_0x590525;
0x0===_0x42334a['length']?_0x590525=_0x1c24c0['_sounds'][0x0]['_id']:0x1===_0x42334a['length']?0x0<=_0x1c24c0['_getSoundIds']()['indexOf'](_0x42334a[0x0])?_0x590525=parseInt(_0x42334a[0x0],0xa):_0x145d63=parseFloat(_0x42334a[0x0]):0x2===_0x42334a['length']&&(_0x145d63=parseFloat(_0x42334a[0x0]),_0x590525=parseInt(_0x42334a[0x1],0xa));
var _0xf83dc6;
if('number'===typeof _0x145d63){
if('loaded'!==_0x1c24c0['_state']||_0x1c24c0['_playLock'])return _0x1c24c0['_queue']['push']({
'event':'rate','action':function(){
_0x1c24c0['rate']['apply'](_0x1c24c0,_0x42334a);

}
}),_0x1c24c0;
'undefined'===typeof _0x590525&&(_0x1c24c0['_rate']=_0x145d63),_0x590525=_0x1c24c0['_getSoundIds'](_0x590525);
for(var _0x424e3b=0x0;
_0x424e3b<_0x590525['length'];
_0x424e3b++)if(_0xf83dc6=_0x1c24c0['_soundById'](_0x590525[_0x424e3b])){
_0x1c24c0['playing'](_0x590525[_0x424e3b])&&(_0xf83dc6['_rateSeek']=_0x1c24c0['seek'](_0x590525[_0x424e3b]),_0xf83dc6['_playStart']=_0x1c24c0['_webAudio']?_0x35e674['ctx']['currentTime']:_0xf83dc6['_playStart']),_0xf83dc6['_rate']=_0x145d63,_0x1c24c0['_webAudio']&&_0xf83dc6['_node']&&_0xf83dc6['_node']['bufferSource']?_0xf83dc6['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x145d63,_0x35e674['ctx']['currentTime']):_0xf83dc6['_node']&&(_0xf83dc6['_node']['playbackRate']=_0x145d63);
var _0x17e8ee=_0x1c24c0['seek'](_0x590525[_0x424e3b]),_0x17e8ee=0x3e8*((_0x1c24c0['_sprite'][_0xf83dc6['_sprite']][0x0]+_0x1c24c0['_sprite'][_0xf83dc6['_sprite']][0x1])/0x3e8-_0x17e8ee)/Math['abs'](_0xf83dc6['_rate']);
if(_0x1c24c0['_endTimers'][_0x590525[_0x424e3b]]||!_0xf83dc6['_paused'])_0x1c24c0['_clearTimer'](_0x590525[_0x424e3b]),_0x1c24c0['_endTimers'][_0x590525[_0x424e3b]]=setTimeout(_0x1c24c0['_ended']['bind'](_0x1c24c0,_0xf83dc6),_0x17e8ee);
_0x1c24c0['_emit']('rate',_0xf83dc6['_id']);

}
}else return(_0xf83dc6=_0x1c24c0['_soundById'](_0x590525))?_0xf83dc6['_rate']:_0x1c24c0['_rate'];
return _0x1c24c0;

},'seek':function(){
var _0x169e14=this,_0x2a0e66=arguments,_0x468f13,_0x401247;
0x0===_0x2a0e66['length']?_0x401247=_0x169e14['_sounds'][0x0]['_id']:0x1===_0x2a0e66['length']?0x0<=_0x169e14['_getSoundIds']()['indexOf'](_0x2a0e66[0x0])?_0x401247=parseInt(_0x2a0e66[0x0],0xa):_0x169e14['_sounds']['length']&&(_0x401247=_0x169e14['_sounds'][0x0]['_id'],_0x468f13=parseFloat(_0x2a0e66[0x0])):0x2===_0x2a0e66['length']&&(_0x468f13=parseFloat(_0x2a0e66[0x0]),_0x401247=parseInt(_0x2a0e66[0x1],0xa));
if('undefined'===typeof _0x401247)return _0x169e14;
if('loaded'!==_0x169e14['_state']||_0x169e14['_playLock'])return _0x169e14['_queue']['push']({
'event':'seek','action':function(){
_0x169e14['seek']['apply'](_0x169e14,_0x2a0e66);

}
}),_0x169e14;
var _0x592646=_0x169e14['_soundById'](_0x401247);
if(_0x592646){
if('number'===typeof _0x468f13&&0x0<=_0x468f13){
var _0x2a3643=_0x169e14['playing'](_0x401247);
_0x2a3643&&_0x169e14['pause'](_0x401247,!0x0),_0x592646['_seek']=_0x468f13,_0x592646['_ended']=!0x1,_0x169e14['_clearTimer'](_0x401247),!_0x169e14['_webAudio']&&_0x592646['_node']&&!isNaN(_0x592646['_node']['duration'])&&(_0x592646['_node']['currentTime']=_0x468f13);
var _0xab243c=function(){
_0x169e14['_emit']('seek',_0x401247),_0x2a3643&&_0x169e14['play'](_0x401247,!0x0);

};
if(_0x2a3643&&!_0x169e14['_webAudio']){
var _0xf21337=function(){
_0x169e14['_playLock']?setTimeout(_0xf21337,0x0):_0xab243c();

};
setTimeout(_0xf21337,0x0);

}else _0xab243c();

}else return _0x169e14['_webAudio']?(_0x468f13=_0x169e14['playing'](_0x401247)?_0x35e674['ctx']['currentTime']-_0x592646['_playStart']:0x0,_0x592646['_seek']+((_0x592646['_rateSeek']?_0x592646['_rateSeek']-_0x592646['_seek']:0x0)+_0x468f13*Math['abs'](_0x592646['_rate']))):_0x592646['_node']['currentTime'];

}return _0x169e14;

},'playing':function(_0x599f01){
if('number'===typeof _0x599f01)return(_0x599f01=this['_soundById'](_0x599f01))?!_0x599f01['_paused']:!0x1;
for(_0x599f01=0x0;
_0x599f01<this['_sounds']['length'];
_0x599f01++)if(!this['_sounds'][_0x599f01]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x498148){
var _0x3c1c6b=this['_duration'];
return(_0x498148=this['_soundById'](_0x498148))&&(_0x3c1c6b=this['_sprite'][_0x498148['_sprite']][0x1]/0x3e8),_0x3c1c6b;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x4503e3=this['_sounds'],_0x273ec4=0x0;
_0x273ec4<_0x4503e3['length'];
_0x273ec4++)_0x4503e3[_0x273ec4]['_paused']||this['stop'](_0x4503e3[_0x273ec4]['_id']),this['_webAudio']||(this['_clearSound'](_0x4503e3[_0x273ec4]['_node']),_0x4503e3[_0x273ec4]['_node']['removeEventListener']('error',_0x4503e3[_0x273ec4]['_errorFn'],!0x1),_0x4503e3[_0x273ec4]['_node']['removeEventListener'](_0x35e674['_canPlayEvent'],_0x4503e3[_0x273ec4]['_loadFn'],!0x1),_0x35e674['_releaseHtml5Audio'](_0x4503e3[_0x273ec4]['_node'])),delete _0x4503e3[_0x273ec4]['_node'],this['_clearTimer'](_0x4503e3[_0x273ec4]['_id']);
_0x273ec4=_0x35e674['_howls']['indexOf'](this),0x0<=_0x273ec4&&_0x35e674['_howls']['splice'](_0x273ec4,0x1),_0x4503e3=!0x0;
for(_0x273ec4=0x0;
_0x273ec4<_0x35e674['_howls']['length'];
_0x273ec4++)if(_0x35e674['_howls'][_0x273ec4]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x35e674['_howls'][_0x273ec4]['_src'])){
_0x4503e3=!0x1;
break;

}return _0x47c05f&&_0x4503e3&&delete _0x47c05f[this['_src']],_0x35e674['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x48df38,_0x3ec92e,_0x28705a,_0x317d7a){
return _0x48df38=this['_on'+_0x48df38],'function'===typeof _0x3ec92e&&_0x48df38['push'](_0x317d7a?{
'id':_0x28705a,'fn':_0x3ec92e,'once':_0x317d7a
}:{
'id':_0x28705a,'fn':_0x3ec92e
}),this;

},'off':function(_0x4d170d,_0x2f43e5,_0x2fc33d){
var _0x1304e1=this['_on'+_0x4d170d],_0x676cbd=0x0;
'number'===typeof _0x2f43e5&&(_0x2fc33d=_0x2f43e5,_0x2f43e5=null);
if(_0x2f43e5||_0x2fc33d)for(_0x676cbd=0x0;
_0x676cbd<_0x1304e1['length'];
_0x676cbd++){
if(_0x4d170d=_0x2fc33d===_0x1304e1[_0x676cbd]['id'],_0x2f43e5===_0x1304e1[_0x676cbd]['fn']&&_0x4d170d||!_0x2f43e5&&_0x4d170d){
_0x1304e1['splice'](_0x676cbd,0x1);
break;

}
}else{
if(_0x4d170d)this['_on'+_0x4d170d]=[];
else{
_0x2f43e5=Object['keys'](this);
for(_0x676cbd=0x0;
_0x676cbd<_0x2f43e5['length'];
_0x676cbd++)0x0===_0x2f43e5[_0x676cbd]['indexOf']('_on')&&Array['isArray'](this[_0x2f43e5[_0x676cbd]])&&(this[_0x2f43e5[_0x676cbd]]=[]);

}
}return this;

},'once':function(_0x35b099,_0x3e46fd,_0x1de471){
return this['on'](_0x35b099,_0x3e46fd,_0x1de471,0x1),this;

},'_emit':function(_0x4c002e,_0x2e4aa5,_0x497d3d){
for(var _0x34594e=this['_on'+_0x4c002e],_0xd3f727=_0x34594e['length']-0x1;
0x0<=_0xd3f727;
_0xd3f727--)if(!_0x34594e[_0xd3f727]['id']||_0x34594e[_0xd3f727]['id']===_0x2e4aa5||'load'===_0x4c002e)setTimeout(function(_0x35c076){
_0x35c076['call'](this,_0x2e4aa5,_0x497d3d);

}['bind'](this,_0x34594e[_0xd3f727]['fn']),0x0),_0x34594e[_0xd3f727]['once']&&this['off'](_0x4c002e,_0x34594e[_0xd3f727]['fn'],_0x34594e[_0xd3f727]['id']);
return this['_loadQueue'](_0x4c002e),this;

},'_loadQueue':function(_0x199def){
if(0x0<this['_queue']['length']){
var _0x441b6d=this['_queue'][0x0];
_0x441b6d['event']===_0x199def&&(this['_queue']['shift'](),this['_loadQueue']()),_0x199def||_0x441b6d['action']();

}return this;

},'_ended':function(_0x39769f){
var _0x2dd321=_0x39769f['_sprite'];
if(!this['_webAudio']&&_0x39769f['_node']&&!_0x39769f['_node']['paused']&&!_0x39769f['_node']['ended']&&_0x39769f['_node']['currentTime']<_0x39769f['_stop'])return setTimeout(this['_ended']['bind'](this,_0x39769f),0x64),this;
_0x2dd321=!(!_0x39769f['_loop']&&!this['_sprite'][_0x2dd321][0x2]),this['_emit']('end',_0x39769f['_id']),!this['_webAudio']&&_0x2dd321&&this['stop'](_0x39769f['_id'],!0x0)['play'](_0x39769f['_id']);
if(this['_webAudio']&&_0x2dd321){
this['_emit']('play',_0x39769f['_id']),_0x39769f['_seek']=_0x39769f['_start']||0x0,_0x39769f['_rateSeek']=0x0,_0x39769f['_playStart']=_0x35e674['ctx']['currentTime'];
var _0x3c01af=0x3e8*(_0x39769f['_stop']-_0x39769f['_start'])/Math['abs'](_0x39769f['_rate']);
this['_endTimers'][_0x39769f['_id']]=setTimeout(this['_ended']['bind'](this,_0x39769f),_0x3c01af);

}return this['_webAudio']&&!_0x2dd321&&(_0x39769f['_paused']=!0x0,_0x39769f['_ended']=!0x0,_0x39769f['_seek']=_0x39769f['_start']||0x0,_0x39769f['_rateSeek']=0x0,this['_clearTimer'](_0x39769f['_id']),this['_cleanBuffer'](_0x39769f['_node']),_0x35e674['_autoSuspend']()),!this['_webAudio']&&!_0x2dd321&&this['stop'](_0x39769f['_id'],!0x0),this;

},'_clearTimer':function(_0x22d92a){
if(this['_endTimers'][_0x22d92a]){
if('function'!==typeof this['_endTimers'][_0x22d92a])clearTimeout(this['_endTimers'][_0x22d92a]);
else{
var _0x59393f=this['_soundById'](_0x22d92a);
_0x59393f&&_0x59393f['_node']&&_0x59393f['_node']['removeEventListener']('ended',this['_endTimers'][_0x22d92a],!0x1);

}delete this['_endTimers'][_0x22d92a];

}return this;

},'_soundById':function(_0xf569be){
for(var _0x50c872=0x0;
_0x50c872<this['_sounds']['length'];
_0x50c872++)if(_0xf569be===this['_sounds'][_0x50c872]['_id'])return this['_sounds'][_0x50c872];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x1d3c55=0x0;
_0x1d3c55<this['_sounds']['length'];
_0x1d3c55++)if(this['_sounds'][_0x1d3c55]['_ended'])return this['_sounds'][_0x1d3c55]['reset']();
return new _0x372234(this);

},'_drain':function(){
var _0x5ea6ec=this['_pool'],_0x440b2c=0x0,_0x176efe=0x0;
if(!(this['_sounds']['length']<_0x5ea6ec)){
for(_0x176efe=0x0;
_0x176efe<this['_sounds']['length'];
_0x176efe++)this['_sounds'][_0x176efe]['_ended']&&_0x440b2c++;
for(_0x176efe=this['_sounds']['length']-0x1;
0x0<=_0x176efe&&!(_0x440b2c<=_0x5ea6ec);
_0x176efe--)this['_sounds'][_0x176efe]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x176efe]['_node']&&this['_sounds'][_0x176efe]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x176efe,0x1),_0x440b2c--);

}
},'_getSoundIds':function(_0x9fd0a9){
if('undefined'===typeof _0x9fd0a9){
_0x9fd0a9=[];
for(var _0x364d4e=0x0;
_0x364d4e<this['_sounds']['length'];
_0x364d4e++)_0x9fd0a9['push'](this['_sounds'][_0x364d4e]['_id']);
return _0x9fd0a9;

}return[_0x9fd0a9];

},'_refreshBuffer':function(_0x1f8079){
_0x1f8079['_node']['bufferSource']=_0x35e674['ctx']['createBufferSource'](),_0x1f8079['_node']['bufferSource']['buffer']=_0x47c05f[this['_src']],_0x1f8079['_panner']?_0x1f8079['_node']['bufferSource']['connect'](_0x1f8079['_panner']):_0x1f8079['_node']['bufferSource']['connect'](_0x1f8079['_node']);
if(_0x1f8079['_node']['bufferSource']['loop']=_0x1f8079['_loop'])_0x1f8079['_node']['bufferSource']['loopStart']=_0x1f8079['_start']||0x0,_0x1f8079['_node']['bufferSource']['loopEnd']=_0x1f8079['_stop']||0x0;
return _0x1f8079['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1f8079['_rate'],_0x35e674['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x5455d7){
var _0x4cc80f=_0x35e674['_navigator']&&0x0<=_0x35e674['_navigator']['vendor']['indexOf']('Apple');
if(_0x35e674['_scratchBuffer']&&_0x5455d7['bufferSource']&&(_0x5455d7['bufferSource']['onended']=null,_0x5455d7['bufferSource']['disconnect'](0x0),_0x4cc80f))try{
_0x5455d7['bufferSource']['buffer']=_0x35e674['_scratchBuffer'];

}catch(_0x48cb10){

}return _0x5455d7['bufferSource']=null,this;

},'_clearSound':function(_0x3a0833){
/MSIE |Trident\//['test'](_0x35e674['_navigator']&&_0x35e674['_navigator']['userAgent'])||(_0x3a0833['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x372234=function(_0x3a0343){
this['_parent']=_0x3a0343,this['init']();

};
_0x372234['prototype']={
'init':function(){
var _0x4e7cfd=this['_parent'];
return this['_muted']=_0x4e7cfd['_muted'],this['_loop']=_0x4e7cfd['_loop'],this['_volume']=_0x4e7cfd['_volume'],this['_rate']=_0x4e7cfd['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x35e674['_counter'],_0x4e7cfd['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x5da366=this['_parent'],_0x105189=_0x35e674['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x5da366['_webAudio']?(this['_node']='undefined'===typeof _0x35e674['ctx']['createGain']?_0x35e674['ctx']['createGainNode']():_0x35e674['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x105189,_0x35e674['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x35e674['masterGain'])):_0x35e674['noAudio']||(this['_node']=_0x35e674['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x35e674['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5da366['_src'],this['_node']['preload']=!0x0===_0x5da366['_preload']?'auto':_0x5da366['_preload'],this['_node']['volume']=_0x105189*_0x35e674['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x5eb210=this['_parent'];
return this['_muted']=_0x5eb210['_muted'],this['_loop']=_0x5eb210['_loop'],this['_volume']=_0x5eb210['_volume'],this['_rate']=_0x5eb210['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x35e674['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3a54f2=this['_parent'];
_0x3a54f2['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x3a54f2['_sprite'])['length']&&(_0x3a54f2['_sprite']={
'__default':[0x0,0x3e8*_0x3a54f2['_duration']]
}),'loaded'!==_0x3a54f2['_state']&&(_0x3a54f2['_state']='loaded',_0x3a54f2['_emit']('load'),_0x3a54f2['_loadQueue']()),this['_node']['removeEventListener'](_0x35e674['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x47c05f={

},_0x2cb964=function(_0x2d23ac,_0x2644b7){
var _0x56c8d7=function(){
_0x2644b7['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3009bd=function(_0x3cbc5d){
_0x3cbc5d&&0x0<_0x2644b7['_sounds']['length']?(_0x47c05f[_0x2644b7['_src']]=_0x3cbc5d,_0x464a96(_0x2644b7,_0x3cbc5d)):_0x56c8d7();

};
'undefined'!==typeof Promise&&0x1===_0x35e674['ctx']['decodeAudioData']['length']?_0x35e674['ctx']['decodeAudioData'](_0x2d23ac)['then'](_0x3009bd)['catch'](_0x56c8d7):_0x35e674['ctx']['decodeAudioData'](_0x2d23ac,_0x3009bd,_0x56c8d7);

},_0x464a96=function(_0x24351b,_0x20fbd6){
_0x20fbd6&&!_0x24351b['_duration']&&(_0x24351b['_duration']=_0x20fbd6['duration']),0x0===Object['keys'](_0x24351b['_sprite'])['length']&&(_0x24351b['_sprite']={
'__default':[0x0,0x3e8*_0x24351b['_duration']]
}),'loaded'!==_0x24351b['_state']&&(_0x24351b['_state']='loaded',_0x24351b['_emit']('load'),_0x24351b['_loadQueue']());

},_0x52ef2f=function(){
if(_0x35e674['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x35e674['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x35e674['ctx']=new webkitAudioContext():_0x35e674['usingWebAudio']=!0x1;

}catch(_0x583ea5){
_0x35e674['usingWebAudio']=!0x1;

}_0x35e674['ctx']||(_0x35e674['usingWebAudio']=!0x1);
var _0xf2bbb=/iP(hone|od|ad)/['test'](_0x35e674['_navigator']&&_0x35e674['_navigator']['platform']),_0x2e1062=_0x35e674['_navigator']&&_0x35e674['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2e1062=_0x2e1062?parseInt(_0x2e1062[0x1],0xa):null;
_0xf2bbb&&_0x2e1062&&0x9>_0x2e1062&&(_0xf2bbb=/safari/['test'](_0x35e674['_navigator']&&_0x35e674['_navigator']['userAgent']['toLowerCase']()),_0x35e674['_navigator']&&!_0xf2bbb&&(_0x35e674['usingWebAudio']=!0x1)),_0x35e674['usingWebAudio']&&(_0x35e674['masterGain']='undefined'===typeof _0x35e674['ctx']['createGain']?_0x35e674['ctx']['createGainNode']():_0x35e674['ctx']['createGain'](),_0x35e674['masterGain']['gain']['setValueAtTime'](_0x35e674['_muted']?0x0:_0x35e674['_volume'],_0x35e674['ctx']['currentTime']),_0x35e674['masterGain']['connect'](_0x35e674['ctx']['destination'])),_0x35e674['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x35e674,'Howl':_0x5745bb
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x35e674,exports['Howl']=_0x5745bb),'undefined'!==typeof global?(global['HowlerGlobal']=_0x506a32,global['Howler']=_0x35e674,global['Howl']=_0x5745bb,global['Sound']=_0x372234):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x506a32,window['Howler']=_0x35e674,window['Howl']=_0x5745bb,window['Sound']=_0x372234);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x3259f7){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x3e496c=this['_howls']['length']-0x1;
0x0<=_0x3e496c;
_0x3e496c--)this['_howls'][_0x3e496c]['stereo'](_0x3259f7);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x329310,_0x3e9ca3,_0x4dc387){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x3e9ca3='number'!==typeof _0x3e9ca3?this['_pos'][0x1]:_0x3e9ca3,_0x4dc387='number'!==typeof _0x4dc387?this['_pos'][0x2]:_0x4dc387;
if('number'===typeof _0x329310)this['_pos']=[_0x329310,_0x3e9ca3,_0x4dc387],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x326fed,_0x1a2998,_0x229c88,_0x216179,_0x2331cd,_0x3b6a3c){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x272c01=this['_orientation'];
_0x1a2998='number'!==typeof _0x1a2998?_0x272c01[0x1]:_0x1a2998,_0x229c88='number'!==typeof _0x229c88?_0x272c01[0x2]:_0x229c88,_0x216179='number'!==typeof _0x216179?_0x272c01[0x3]:_0x216179,_0x2331cd='number'!==typeof _0x2331cd?_0x272c01[0x4]:_0x2331cd,_0x3b6a3c='number'!==typeof _0x3b6a3c?_0x272c01[0x5]:_0x3b6a3c;
if('number'===typeof _0x326fed)this['_orientation']=[_0x326fed,_0x1a2998,_0x229c88,_0x216179,_0x2331cd,_0x3b6a3c],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x326fed,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1a2998,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x229c88,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x216179,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x2331cd,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x3b6a3c,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x326fed,_0x1a2998,_0x229c88,_0x216179,_0x2331cd,_0x3b6a3c);
else return _0x272c01;
return this;

};
var _0x582729=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x3fecd0){
return this['_orientation']=_0x3fecd0['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x3fecd0['stereo']||null,this['_pos']=_0x3fecd0['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3fecd0['coneInnerAngle']?_0x3fecd0['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x3fecd0['coneOuterAngle']?_0x3fecd0['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x3fecd0['coneOuterGain']?_0x3fecd0['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x3fecd0['distanceModel']?_0x3fecd0['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x3fecd0['maxDistance']?_0x3fecd0['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x3fecd0['panningModel']?_0x3fecd0['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x3fecd0['refDistance']?_0x3fecd0['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x3fecd0['rolloffFactor']?_0x3fecd0['rolloffFactor']:0x1
},this['_onstereo']=_0x3fecd0['onstereo']?[{
'fn':_0x3fecd0['onstereo']
}]:[],this['_onpos']=_0x3fecd0['onpos']?[{
'fn':_0x3fecd0['onpos']
}]:[],this['_onorientation']=_0x3fecd0['onorientation']?[{
'fn':_0x3fecd0['onorientation']
}]:[],_0x582729['call'](this,_0x3fecd0);

},Howl['prototype']['stereo']=function(_0x265abf,_0x3484e9){
var _0x307e5f=this;
if(!_0x307e5f['_webAudio'])return _0x307e5f;
if('loaded'!==_0x307e5f['_state'])return _0x307e5f['_queue']['push']({
'event':'stereo','action':function(){
_0x307e5f['stereo'](_0x265abf,_0x3484e9);

}
}),_0x307e5f;
var _0x5ab5aa='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3484e9){
if('number'===typeof _0x265abf)_0x307e5f['_stereo']=_0x265abf,_0x307e5f['_pos']=[_0x265abf,0x0,0x0];
else return _0x307e5f['_stereo'];

}for(var _0x48770b=_0x307e5f['_getSoundIds'](_0x3484e9),_0x10bb2c=0x0;
_0x10bb2c<_0x48770b['length'];
_0x10bb2c++){
var _0x3706f7=_0x307e5f['_soundById'](_0x48770b[_0x10bb2c]);
if(_0x3706f7){
if('number'===typeof _0x265abf)_0x3706f7['_stereo']=_0x265abf,_0x3706f7['_pos']=[_0x265abf,0x0,0x0],_0x3706f7['_node']&&(_0x3706f7['_pannerAttr']['panningModel']='equalpower',(!_0x3706f7['_panner']||!_0x3706f7['_panner']['pan'])&&_0x155f67(_0x3706f7,_0x5ab5aa),'spatial'===_0x5ab5aa?'undefined'!==typeof _0x3706f7['_panner']['positionX']?(_0x3706f7['_panner']['positionX']['setValueAtTime'](_0x265abf,Howler['ctx']['currentTime']),_0x3706f7['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x3706f7['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x3706f7['_panner']['setPosition'](_0x265abf,0x0,0x0):_0x3706f7['_panner']['pan']['setValueAtTime'](_0x265abf,Howler['ctx']['currentTime'])),_0x307e5f['_emit']('stereo',_0x3706f7['_id']);
else return _0x3706f7['_stereo'];

}
}return _0x307e5f;

},Howl['prototype']['pos']=function(_0x254974,_0xb1288e,_0x46c6dd,_0x9c67dd){
var _0x5c312e=this;
if(!_0x5c312e['_webAudio'])return _0x5c312e;
if('loaded'!==_0x5c312e['_state'])return _0x5c312e['_queue']['push']({
'event':'pos','action':function(){
_0x5c312e['pos'](_0x254974,_0xb1288e,_0x46c6dd,_0x9c67dd);

}
}),_0x5c312e;
_0xb1288e='number'!==typeof _0xb1288e?0x0:_0xb1288e,_0x46c6dd='number'!==typeof _0x46c6dd?-0.5:_0x46c6dd;
if('undefined'===typeof _0x9c67dd){
if('number'===typeof _0x254974)_0x5c312e['_pos']=[_0x254974,_0xb1288e,_0x46c6dd];
else return _0x5c312e['_pos'];

}for(var _0x4c134a=_0x5c312e['_getSoundIds'](_0x9c67dd),_0x31fcbf=0x0;
_0x31fcbf<_0x4c134a['length'];
_0x31fcbf++){
var _0x9ff068=_0x5c312e['_soundById'](_0x4c134a[_0x31fcbf]);
if(_0x9ff068){
if('number'===typeof _0x254974)_0x9ff068['_pos']=[_0x254974,_0xb1288e,_0x46c6dd],_0x9ff068['_node']&&((!_0x9ff068['_panner']||_0x9ff068['_panner']['pan'])&&_0x155f67(_0x9ff068,'spatial'),'undefined'!==typeof _0x9ff068['_panner']['positionX']?(_0x9ff068['_panner']['positionX']['setValueAtTime'](_0x254974,Howler['ctx']['currentTime']),_0x9ff068['_panner']['positionY']['setValueAtTime'](_0xb1288e,Howler['ctx']['currentTime']),_0x9ff068['_panner']['positionZ']['setValueAtTime'](_0x46c6dd,Howler['ctx']['currentTime'])):_0x9ff068['_panner']['setPosition'](_0x254974,_0xb1288e,_0x46c6dd)),_0x5c312e['_emit']('pos',_0x9ff068['_id']);
else return _0x9ff068['_pos'];

}
}return _0x5c312e;

},Howl['prototype']['orientation']=function(_0x127829,_0x47ab5f,_0x4cda35,_0x1fa939){
var _0x282fcf=this;
if(!_0x282fcf['_webAudio'])return _0x282fcf;
if('loaded'!==_0x282fcf['_state'])return _0x282fcf['_queue']['push']({
'event':'orientation','action':function(){
_0x282fcf['orientation'](_0x127829,_0x47ab5f,_0x4cda35,_0x1fa939);

}
}),_0x282fcf;
_0x47ab5f='number'!==typeof _0x47ab5f?_0x282fcf['_orientation'][0x1]:_0x47ab5f,_0x4cda35='number'!==typeof _0x4cda35?_0x282fcf['_orientation'][0x2]:_0x4cda35;
if('undefined'===typeof _0x1fa939){
if('number'===typeof _0x127829)_0x282fcf['_orientation']=[_0x127829,_0x47ab5f,_0x4cda35];
else return _0x282fcf['_orientation'];

}for(var _0x2d1c21=_0x282fcf['_getSoundIds'](_0x1fa939),_0x3d1e3b=0x0;
_0x3d1e3b<_0x2d1c21['length'];
_0x3d1e3b++){
var _0x5dde5b=_0x282fcf['_soundById'](_0x2d1c21[_0x3d1e3b]);
if(_0x5dde5b){
if('number'===typeof _0x127829)_0x5dde5b['_orientation']=[_0x127829,_0x47ab5f,_0x4cda35],_0x5dde5b['_node']&&(_0x5dde5b['_panner']||(_0x5dde5b['_pos']||(_0x5dde5b['_pos']=_0x282fcf['_pos']||[0x0,0x0,-0.5]),_0x155f67(_0x5dde5b,'spatial')),'undefined'!==typeof _0x5dde5b['_panner']['orientationX']?(_0x5dde5b['_panner']['orientationX']['setValueAtTime'](_0x127829,Howler['ctx']['currentTime']),_0x5dde5b['_panner']['orientationY']['setValueAtTime'](_0x47ab5f,Howler['ctx']['currentTime']),_0x5dde5b['_panner']['orientationZ']['setValueAtTime'](_0x4cda35,Howler['ctx']['currentTime'])):_0x5dde5b['_panner']['setOrientation'](_0x127829,_0x47ab5f,_0x4cda35)),_0x282fcf['_emit']('orientation',_0x5dde5b['_id']);
else return _0x5dde5b['_orientation'];

}
}return _0x282fcf;

},Howl['prototype']['pannerAttr']=function(){
var _0x4e0dd4=arguments,_0xa26fd,_0x5ed0b2;
if(!this['_webAudio'])return this;
if(0x0===_0x4e0dd4['length'])return this['_pannerAttr'];
if(0x1===_0x4e0dd4['length']){
if('object'===typeof _0x4e0dd4[0x0])_0xa26fd=_0x4e0dd4[0x0],'undefined'===typeof _0x5ed0b2&&(_0xa26fd['pannerAttr']||(_0xa26fd['pannerAttr']={
'coneInnerAngle':_0xa26fd['coneInnerAngle'],'coneOuterAngle':_0xa26fd['coneOuterAngle'],'coneOuterGain':_0xa26fd['coneOuterGain'],'distanceModel':_0xa26fd['distanceModel'],'maxDistance':_0xa26fd['maxDistance'],'refDistance':_0xa26fd['refDistance'],'rolloffFactor':_0xa26fd['rolloffFactor'],'panningModel':_0xa26fd['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xa26fd['pannerAttr']['coneInnerAngle']?_0xa26fd['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xa26fd['pannerAttr']['coneOuterAngle']?_0xa26fd['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xa26fd['pannerAttr']['coneOuterGain']?_0xa26fd['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xa26fd['pannerAttr']['distanceModel']?_0xa26fd['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xa26fd['pannerAttr']['maxDistance']?_0xa26fd['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xa26fd['pannerAttr']['refDistance']?_0xa26fd['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xa26fd['pannerAttr']['rolloffFactor']?_0xa26fd['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xa26fd['pannerAttr']['panningModel']?_0xa26fd['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4e0dd4=this['_soundById'](parseInt(_0x4e0dd4[0x0],0xa)))?_0x4e0dd4['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x4e0dd4['length']&&(_0xa26fd=_0x4e0dd4[0x0],_0x5ed0b2=parseInt(_0x4e0dd4[0x1],0xa));
_0x5ed0b2=this['_getSoundIds'](_0x5ed0b2);
for(var _0x15f053=0x0;
_0x15f053<_0x5ed0b2['length'];
_0x15f053++)if(_0x4e0dd4=this['_soundById'](_0x5ed0b2[_0x15f053])){
var _0x10738f=_0x4e0dd4['_pannerAttr'],_0x10738f={
'coneInnerAngle':'undefined'!==typeof _0xa26fd['coneInnerAngle']?_0xa26fd['coneInnerAngle']:_0x10738f['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xa26fd['coneOuterAngle']?_0xa26fd['coneOuterAngle']:_0x10738f['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xa26fd['coneOuterGain']?_0xa26fd['coneOuterGain']:_0x10738f['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xa26fd['distanceModel']?_0xa26fd['distanceModel']:_0x10738f['distanceModel'],'maxDistance':'undefined'!==typeof _0xa26fd['maxDistance']?_0xa26fd['maxDistance']:_0x10738f['maxDistance'],'refDistance':'undefined'!==typeof _0xa26fd['refDistance']?_0xa26fd['refDistance']:_0x10738f['refDistance'],'rolloffFactor':'undefined'!==typeof _0xa26fd['rolloffFactor']?_0xa26fd['rolloffFactor']:_0x10738f['rolloffFactor'],'panningModel':'undefined'!==typeof _0xa26fd['panningModel']?_0xa26fd['panningModel']:_0x10738f['panningModel']
},_0x1f518d=_0x4e0dd4['_panner'];
_0x1f518d?(_0x1f518d['coneInnerAngle']=_0x10738f['coneInnerAngle'],_0x1f518d['coneOuterAngle']=_0x10738f['coneOuterAngle'],_0x1f518d['coneOuterGain']=_0x10738f['coneOuterGain'],_0x1f518d['distanceModel']=_0x10738f['distanceModel'],_0x1f518d['maxDistance']=_0x10738f['maxDistance'],_0x1f518d['refDistance']=_0x10738f['refDistance'],_0x1f518d['rolloffFactor']=_0x10738f['rolloffFactor'],_0x1f518d['panningModel']=_0x10738f['panningModel']):(_0x4e0dd4['_pos']||(_0x4e0dd4['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x155f67(_0x4e0dd4,'spatial'));

}return this;

};
var _0x268f9f=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x135f94=this['_parent'];
this['_orientation']=_0x135f94['_orientation'],this['_stereo']=_0x135f94['_stereo'],this['_pos']=_0x135f94['_pos'],this['_pannerAttr']=_0x135f94['_pannerAttr'],_0x268f9f['call'](this),this['_stereo']?_0x135f94['stereo'](this['_stereo']):this['_pos']&&_0x135f94['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xc1951b=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x10bafe=this['_parent'];
return this['_orientation']=_0x10bafe['_orientation'],this['_stereo']=_0x10bafe['_stereo'],this['_pos']=_0x10bafe['_pos'],this['_pannerAttr']=_0x10bafe['_pannerAttr'],this['_stereo']?_0x10bafe['stereo'](this['_stereo']):this['_pos']?_0x10bafe['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x10bafe['_refreshBuffer'](this)),_0xc1951b['call'](this);

};
var _0x155f67=function(_0x5d13b9,_0x5425dc){
'spatial'===(_0x5425dc||'spatial')?(_0x5d13b9['_panner']=Howler['ctx']['createPanner'](),_0x5d13b9['_panner']['coneInnerAngle']=_0x5d13b9['_pannerAttr']['coneInnerAngle'],_0x5d13b9['_panner']['coneOuterAngle']=_0x5d13b9['_pannerAttr']['coneOuterAngle'],_0x5d13b9['_panner']['coneOuterGain']=_0x5d13b9['_pannerAttr']['coneOuterGain'],_0x5d13b9['_panner']['distanceModel']=_0x5d13b9['_pannerAttr']['distanceModel'],_0x5d13b9['_panner']['maxDistance']=_0x5d13b9['_pannerAttr']['maxDistance'],_0x5d13b9['_panner']['refDistance']=_0x5d13b9['_pannerAttr']['refDistance'],_0x5d13b9['_panner']['rolloffFactor']=_0x5d13b9['_pannerAttr']['rolloffFactor'],_0x5d13b9['_panner']['panningModel']=_0x5d13b9['_pannerAttr']['panningModel'],'undefined'!==typeof _0x5d13b9['_panner']['positionX']?(_0x5d13b9['_panner']['positionX']['setValueAtTime'](_0x5d13b9['_pos'][0x0],Howler['ctx']['currentTime']),_0x5d13b9['_panner']['positionY']['setValueAtTime'](_0x5d13b9['_pos'][0x1],Howler['ctx']['currentTime']),_0x5d13b9['_panner']['positionZ']['setValueAtTime'](_0x5d13b9['_pos'][0x2],Howler['ctx']['currentTime'])):_0x5d13b9['_panner']['setPosition'](_0x5d13b9['_pos'][0x0],_0x5d13b9['_pos'][0x1],_0x5d13b9['_pos'][0x2]),'undefined'!==typeof _0x5d13b9['_panner']['orientationX']?(_0x5d13b9['_panner']['orientationX']['setValueAtTime'](_0x5d13b9['_orientation'][0x0],Howler['ctx']['currentTime']),_0x5d13b9['_panner']['orientationY']['setValueAtTime'](_0x5d13b9['_orientation'][0x1],Howler['ctx']['currentTime']),_0x5d13b9['_panner']['orientationZ']['setValueAtTime'](_0x5d13b9['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x5d13b9['_panner']['setOrientation'](_0x5d13b9['_orientation'][0x0],_0x5d13b9['_orientation'][0x1],_0x5d13b9['_orientation'][0x2])):(_0x5d13b9['_panner']=Howler['ctx']['createStereoPanner'](),_0x5d13b9['_panner']['pan']['setValueAtTime'](_0x5d13b9['_stereo'],Howler['ctx']['currentTime'])),_0x5d13b9['_panner']['connect'](_0x5d13b9['_node']),_0x5d13b9['_paused']||_0x5d13b9['_parent']['pause'](_0x5d13b9['_id'],!0x0)['play'](_0x5d13b9['_id'],!0x0);

};

}()),!function(_0xa1f773,_0x144d4d){
'object'==typeof exports&&'undefined'!=typeof module?_0x144d4d():'function'==typeof define&&define['amd']?define(_0x144d4d):_0x144d4d();

}(0x0,function(){
function _0xa9fa9f(_0x25deff){
var _0x289c9f=this['constructor'];
return this['then'](function(_0x571e41){
return _0x289c9f['resolve'](_0x25deff())['then'](function(){
return _0x571e41;

});

},function(_0x10f6e6){
return _0x289c9f['resolve'](_0x25deff())['then'](function(){
return _0x289c9f['reject'](_0x10f6e6);

});

});

}function _0x6f1be0(){

}function _0x31f30a(_0x1e3715){
if(!(this instanceof _0x31f30a))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1e3715)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x38d2f5(_0x1e3715,this);

}function _0x505d06(_0x418815,_0x4c5c04){
for(;
0x3===_0x418815['_state'];
)_0x418815=_0x418815['_value'];
0x0!==_0x418815['_state']?(_0x418815['_handled']=!0x0,_0x31f30a['_immediateFn'](function(){
var _0x3cf6a7=0x1===_0x418815['_state']?_0x4c5c04['onFulfilled']:_0x4c5c04['onRejected'];
if(null!==_0x3cf6a7){
var _0x5806eb;
try{
_0x5806eb=_0x3cf6a7(_0x418815['_value']);

}catch(_0x3f775d){
return void _0x21f711(_0x4c5c04['promise'],_0x3f775d);

}_0x59b8e3(_0x4c5c04['promise'],_0x5806eb);

}else(0x1===_0x418815['_state']?_0x59b8e3:_0x21f711)(_0x4c5c04['promise'],_0x418815['_value']);

})):_0x418815['_deferreds']['push'](_0x4c5c04);

}function _0x59b8e3(_0x5f10a3,_0x3ed2b4){
try{
if(_0x3ed2b4===_0x5f10a3)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3ed2b4&&('object'==typeof _0x3ed2b4||'function'==typeof _0x3ed2b4)){
var _0x247354=_0x3ed2b4['then'];
if(_0x3ed2b4 instanceof _0x31f30a)return _0x5f10a3['_state']=0x3,_0x5f10a3['_value']=_0x3ed2b4,void _0x2973ab(_0x5f10a3);
if('function'==typeof _0x247354)return void _0x38d2f5(function(){
_0x247354['apply'](_0x3ed2b4,arguments);

},_0x5f10a3);

}_0x5f10a3['_state']=0x1,_0x5f10a3['_value']=_0x3ed2b4,_0x2973ab(_0x5f10a3);

}catch(_0x14fd3a){
_0x21f711(_0x5f10a3,_0x14fd3a);

}
}function _0x21f711(_0xe661ae,_0xce84d6){
_0xe661ae['_state']=0x2,_0xe661ae['_value']=_0xce84d6,_0x2973ab(_0xe661ae);

}function _0x2973ab(_0x52225e){
0x2===_0x52225e['_state']&&0x0===_0x52225e['_deferreds']['length']&&_0x31f30a['_immediateFn'](function(){
_0x52225e['_handled']||_0x31f30a['_unhandledRejectionFn'](_0x52225e['_value']);

});
for(var _0x56b76a=0x0,_0x1f3dad=_0x52225e['_deferreds']['length'];
_0x1f3dad>_0x56b76a;
_0x56b76a++)_0x505d06(_0x52225e,_0x52225e['_deferreds'][_0x56b76a]);
_0x52225e['_deferreds']=null;

}function _0x38d2f5(_0x18d848,_0x43aa45){
var _0x7397ea=!0x1;
try{
_0x18d848(function(_0x2b41d7){
_0x7397ea||(_0x7397ea=!0x0,_0x59b8e3(_0x43aa45,_0x2b41d7));

},function(_0x3d3e24){
_0x7397ea||(_0x7397ea=!0x0,_0x21f711(_0x43aa45,_0x3d3e24));

});

}catch(_0x1e762b){
_0x7397ea||(_0x7397ea=!0x0,_0x21f711(_0x43aa45,_0x1e762b));

}
}var _0x17bc53=setTimeout;
_0x31f30a['prototype']['catch']=function(_0x2b4740){
return this['then'](null,_0x2b4740);

},_0x31f30a['prototype']['then']=function(_0x2f0379,_0x54c392){
var _0x3e8f9f=new this['constructor'](_0x6f1be0);
return _0x505d06(this,new function(_0x38061e,_0x31a174,_0x4612c8){
this['onFulfilled']='function'==typeof _0x38061e?_0x38061e:null,this['onRejected']='function'==typeof _0x31a174?_0x31a174:null,this['promise']=_0x4612c8;

}(_0x2f0379,_0x54c392,_0x3e8f9f)),_0x3e8f9f;

},_0x31f30a['prototype']['finally']=_0xa9fa9f,_0x31f30a['all']=function(_0x25b533){
return new _0x31f30a(function(_0x40a0a2,_0x2c5690){
function _0x5a76ba(_0xb0214,_0x3b08ed){
try{
if(_0x3b08ed&&('object'==typeof _0x3b08ed||'function'==typeof _0x3b08ed)){
var _0x2635fa=_0x3b08ed['then'];
if('function'==typeof _0x2635fa)return void _0x2635fa['call'](_0x3b08ed,function(_0x59feb7){
_0x5a76ba(_0xb0214,_0x59feb7);

},_0x2c5690);

}_0x486192[_0xb0214]=_0x3b08ed,0x0==--_0xebc1c0&&_0x40a0a2(_0x486192);

}catch(_0x21bf88){
_0x2c5690(_0x21bf88);

}
}if(!_0x25b533||'undefined'==typeof _0x25b533['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x486192=Array['prototype']['slice']['call'](_0x25b533);
if(0x0===_0x486192['length'])return _0x40a0a2([]);
for(var _0xebc1c0=_0x486192['length'],_0x356776=0x0;
_0x486192['length']>_0x356776;
_0x356776++)_0x5a76ba(_0x356776,_0x486192[_0x356776]);

});

},_0x31f30a['resolve']=function(_0x2b087e){
return _0x2b087e&&'object'==typeof _0x2b087e&&_0x2b087e['constructor']===_0x31f30a?_0x2b087e:new _0x31f30a(function(_0x31739a){
_0x31739a(_0x2b087e);

});

},_0x31f30a['reject']=function(_0x302ca6){
return new _0x31f30a(function(_0x3b2a43,_0xea4895){
_0xea4895(_0x302ca6);

});

},_0x31f30a['race']=function(_0x15c0b4){
return new _0x31f30a(function(_0x58c44d,_0x17cfed){
for(var _0x41644d=0x0,_0x4d91ce=_0x15c0b4['length'];
_0x4d91ce>_0x41644d;
_0x41644d++)_0x15c0b4[_0x41644d]['then'](_0x58c44d,_0x17cfed);

});

},_0x31f30a['_immediateFn']='function'==typeof setImmediate&&function(_0x1ec6bf){
setImmediate(_0x1ec6bf);

}||function(_0x336469){
_0x17bc53(_0x336469,0x0);

},_0x31f30a['_unhandledRejectionFn']=function(_0x4c9903){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4c9903);

};
var _0x543ced=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x543ced?_0x543ced['Promise']['prototype']['finally']||(_0x543ced['Promise']['prototype']['finally']=_0xa9fa9f):_0x543ced['Promise']=_0x31f30a;

}),(function(){
function _0x3c13b0(_0x36f517,_0x2e0dc9){
document['addEventListener']?_0x36f517['addEventListener']('scroll',_0x2e0dc9,!0x1):_0x36f517['attachEvent']('scroll',_0x2e0dc9);

}function _0x50aa0d(_0x2f2309){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x2f2309)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x1c24e2(_0x53b9e,_0x158804){
_0x53b9e['a']['style']['cssText']='max-width:none;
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
font:'+_0x158804+';
';

}function _0x12ac48(_0x17030b){
var _0x1df124=_0x17030b['a']['offsetWidth'],_0x14c275=_0x1df124+0x64;
return _0x17030b['f']['style']['width']=_0x14c275+'px',_0x17030b['c']['scrollLeft']=_0x14c275,_0x17030b['b']['scrollLeft']=_0x17030b['b']['scrollWidth']+0x64,_0x17030b['g']!==_0x1df124?(_0x17030b['g']=_0x1df124,!0x0):!0x1;

}function _0x12afbc(_0x2cbc70,_0x5e4aa1){
function _0x2a8ec0(){
var _0x1d0352=_0x477cc1;
_0x12ac48(_0x1d0352)&&_0x1d0352['a']['parentNode']&&_0x5e4aa1(_0x1d0352['g']);

}var _0x477cc1=_0x2cbc70;
_0x3c13b0(_0x2cbc70['b'],_0x2a8ec0),_0x3c13b0(_0x2cbc70['c'],_0x2a8ec0),_0x12ac48(_0x2cbc70);

}function _0x30ff11(_0x1eb401,_0x57b511){
var _0x3dc3c1=_0x57b511||{

};
this['family']=_0x1eb401,this['style']=_0x3dc3c1['style']||'normal',this['weight']=_0x3dc3c1['weight']||'normal',this['stretch']=_0x3dc3c1['stretch']||'normal';

}function _0x4d2833(){
return null===_0x4976c8&&(_0x4976c8=!!document['fonts']),_0x4976c8;

}function _0x44efcb(){
if(null===_0x2c0fdc){
var _0x3714f0=document['createElement']('div');
try{
_0x3714f0['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x540e3c){

}_0x2c0fdc=''!==_0x3714f0['style']['font'];

}return _0x2c0fdc;

}function _0x207739(_0x449984,_0x32d00b){
return[_0x449984['style'],_0x449984['weight'],_0x44efcb()?_0x449984['stretch']:'','100px',_0x32d00b]['join']('\x20');

}var _0x241477=null,_0x3bbc61=null,_0x2c0fdc=null,_0x4976c8=null;
_0x30ff11['prototype']['load']=function(_0x6d41c2,_0x3db9a0){
var _0xaeae27=this,_0x48cdd8=_0x6d41c2||'BESbswy',_0x477eed=0x0,_0x821173=_0x3db9a0||0xbb8,_0x5a0c6a=new Date()['getTime']();
return new Promise(function(_0x2edb10,_0x15741e){
var _0x1b840b;
if(_0x1b840b=_0x4d2833())null===_0x3bbc61&&(_0x4d2833()&&/Apple/['test'](window['navigator']['vendor'])?(_0x1b840b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3bbc61=!!_0x1b840b&&0x25b>parseInt(_0x1b840b[0x1],0xa)):_0x3bbc61=!0x1),_0x1b840b=!_0x3bbc61;
if(_0x1b840b){
_0x1b840b=new Promise(function(_0xab6006,_0x17c84e){
function _0x37deee(){
new Date()['getTime']()-_0x5a0c6a>=_0x821173?_0x17c84e(Error(''+_0x821173+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x207739(_0xaeae27,'\x22'+_0xaeae27['family']+'\x22'),_0x48cdd8)['then'](function(_0x3a6c3c){
0x1<=_0x3a6c3c['length']?_0xab6006():setTimeout(_0x37deee,0x19);

},_0x17c84e);

}_0x37deee();

});
var _0x5c7a96=new Promise(function(_0x55097c,_0x41a34c){
_0x477eed=setTimeout(function(){
_0x41a34c(Error(''+_0x821173+'ms\x20timeout\x20exceeded'));

},_0x821173);

});
Promise['race']([_0x5c7a96,_0x1b840b])['then'](function(){
clearTimeout(_0x477eed),_0x2edb10(_0xaeae27);

},_0x15741e);

}else{
var _0x5a2f0f=function(){
function _0x1c025c(){
var _0x13ac7a;
if(_0x13ac7a=-0x1!=_0x841163&&-0x1!=_0x438924||-0x1!=_0x841163&&-0x1!=_0x18b4c5||-0x1!=_0x438924&&-0x1!=_0x18b4c5)(_0x13ac7a=_0x841163!=_0x438924&&_0x841163!=_0x18b4c5&&_0x438924!=_0x18b4c5)||(null===_0x241477&&(_0x13ac7a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x241477=!!_0x13ac7a&&(0x218>parseInt(_0x13ac7a[0x1],0xa)||0x218===parseInt(_0x13ac7a[0x1],0xa)&&0xb>=parseInt(_0x13ac7a[0x2],0xa))),_0x13ac7a=_0x241477&&(_0x841163==_0x4d031b&&_0x438924==_0x4d031b&&_0x18b4c5==_0x4d031b||_0x841163==_0x348035&&_0x438924==_0x348035&&_0x18b4c5==_0x348035||_0x841163==_0x4bf39f&&_0x438924==_0x4bf39f&&_0x18b4c5==_0x4bf39f)),_0x13ac7a=!_0x13ac7a;
_0x13ac7a&&(_0x14bdbc['parentNode']&&_0x14bdbc['parentNode']['removeChild'](_0x14bdbc),clearTimeout(_0x477eed),_0x2edb10(_0xaeae27));

}function _0x2ff097(){
if(new Date()['getTime']()-_0x5a0c6a>=_0x821173)_0x14bdbc['parentNode']&&_0x14bdbc['parentNode']['removeChild'](_0x14bdbc),_0x15741e(Error(''+_0x821173+'ms\x20timeout\x20exceeded'));
else{
var _0x3f4a9e=document['hidden'];
if(!0x0===_0x3f4a9e||void 0x0===_0x3f4a9e)_0x841163=_0x2e6cca['a']['offsetWidth'],_0x438924=_0xfc0aa6['a']['offsetWidth'],_0x18b4c5=_0x6f40cf['a']['offsetWidth'],_0x1c025c();
_0x477eed=setTimeout(_0x2ff097,0x32);

}
}var _0x2e6cca=new _0x50aa0d(_0x48cdd8),_0xfc0aa6=new _0x50aa0d(_0x48cdd8),_0x6f40cf=new _0x50aa0d(_0x48cdd8),_0x841163=-0x1,_0x438924=-0x1,_0x18b4c5=-0x1,_0x4d031b=-0x1,_0x348035=-0x1,_0x4bf39f=-0x1,_0x14bdbc=document['createElement']('div');
_0x14bdbc['dir']='ltr',_0x1c24e2(_0x2e6cca,_0x207739(_0xaeae27,'sans-serif')),_0x1c24e2(_0xfc0aa6,_0x207739(_0xaeae27,'serif')),_0x1c24e2(_0x6f40cf,_0x207739(_0xaeae27,'monospace')),_0x14bdbc['appendChild'](_0x2e6cca['a']),_0x14bdbc['appendChild'](_0xfc0aa6['a']),_0x14bdbc['appendChild'](_0x6f40cf['a']),document['body']['appendChild'](_0x14bdbc),_0x4d031b=_0x2e6cca['a']['offsetWidth'],_0x348035=_0xfc0aa6['a']['offsetWidth'],_0x4bf39f=_0x6f40cf['a']['offsetWidth'],_0x2ff097(),_0x12afbc(_0x2e6cca,function(_0x13323b){
_0x841163=_0x13323b,_0x1c025c();

}),_0x1c24e2(_0x2e6cca,_0x207739(_0xaeae27,'\x22'+_0xaeae27['family']+'\x22,sans-serif')),_0x12afbc(_0xfc0aa6,function(_0x35ab74){
_0x438924=_0x35ab74,_0x1c025c();

}),_0x1c24e2(_0xfc0aa6,_0x207739(_0xaeae27,'\x22'+_0xaeae27['family']+'\x22,serif')),_0x12afbc(_0x6f40cf,function(_0x259465){
_0x18b4c5=_0x259465,_0x1c025c();

}),_0x1c24e2(_0x6f40cf,_0x207739(_0xaeae27,'\x22'+_0xaeae27['family']+'\x22,monospace'));

};
document['body']?_0x5a2f0f():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x36c45a(){
document['removeEventListener']('DOMContentLoaded',_0x36c45a),_0x5a2f0f();

}):document['attachEvent']('onreadystatechange',function _0x4a4432(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x4a4432),_0x5a2f0f();

});

}
});

},'object'===typeof module?module['exports']=_0x30ff11:(window['FontFaceObserver']=_0x30ff11,window['FontFaceObserver']['prototype']['load']=_0x30ff11['prototype']['load']);

}()),function(_0x363097){
var _0x31680d=(function(){
var _0x42c089=!![];
return function(_0x561cd8,_0x3709dd){
var _0x4d36d6=_0x42c089?function(){
if(_0x3709dd){
var _0x5d5a94=_0x3709dd['apply'](_0x561cd8,arguments);
return _0x3709dd=null,_0x5d5a94;

}
}:function(){

};
return _0x42c089=![],_0x4d36d6;

};

}()),_0x47e33b=_0x31680d(this,function(){
var _0x489720=function(){
var _0x215733;
try{
_0x215733=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2202bd){
_0x215733=window;

}return _0x215733;

},_0x2ec903=_0x489720(),_0xaebc54=new RegExp('[LYKxYbVpGGiMJTSlNRGXBKNZDQFRABlxibDSBFuGFVNZxTYuiK]','g'),_0x1667ed='cLdYKn-xfYactorbyVp.GmGiMarJkTetSjlNsRGX.BcKoNZDmQFRABlxibDSBFuGFVNZxTYuiK'['replace'](_0xaebc54,'')['split'](';
'),_0x474359,_0x2117aa,_0x4f452c,_0x5d70e3,_0x1fd2a2=function(_0x49f39d,_0x16bd67,_0x2f63f2){
if(_0x49f39d['length']!=_0x16bd67)return![];
for(var _0x23c472=0x0;
_0x23c472<_0x16bd67;
_0x23c472++){
for(var _0x5f5323=0x0;
_0x5f5323<_0x2f63f2['length'];
_0x5f5323+=0x2){
if(_0x23c472==_0x2f63f2[_0x5f5323]&&_0x49f39d['charCodeAt'](_0x23c472)!=_0x2f63f2[_0x5f5323+0x1])return![];

}
}return!![];

},_0x585567=function(_0x33072d,_0xd909b7,_0x260db9){
return _0x1fd2a2(_0xd909b7,_0x260db9,_0x33072d);

},_0x4e09b2=function(_0x1a116d,_0x3ff1ac,_0x5705a3){
return _0x585567(_0x3ff1ac,_0x1a116d,_0x5705a3);

},_0x494336=function(_0xab088,_0x4aeb63,_0x474165){
return _0x4e09b2(_0x4aeb63,_0x474165,_0xab088);

};
for(var _0x2cf218 in _0x2ec903){
if(_0x1fd2a2(_0x2cf218,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x474359=_0x2cf218;
break;

}
}for(var _0x33407e in _0x2ec903[_0x474359]){
if(_0x494336(0x6,_0x33407e,[0x5,0x6e,0x0,0x64])){
_0x2117aa=_0x33407e;
break;

}
}for(var _0x13408e in _0x2ec903[_0x474359]){
if(_0x4e09b2(_0x13408e,[0x7,0x6e,0x0,0x6c],0x8)){
_0x4f452c=_0x13408e;
break;

}
}if(!('~'>_0x2117aa))for(var _0x4084e8 in _0x2ec903[_0x474359][_0x4f452c]){
if(_0x585567([0x7,0x65,0x0,0x68],_0x4084e8,0x8)){
_0x5d70e3=_0x4084e8;
break;

}
}if(!_0x474359||!_0x2ec903[_0x474359])return;
var _0x5a8afd=_0x2ec903[_0x474359][_0x2117aa],_0x375576=!!_0x2ec903[_0x474359][_0x4f452c]&&_0x2ec903[_0x474359][_0x4f452c][_0x5d70e3],_0x2d6d23=_0x5a8afd||_0x375576;
if(!_0x2d6d23)return;
var _0x3625e7=![];
for(var _0x41d61f=0x0;
_0x41d61f<_0x1667ed['length'];
_0x41d61f++){
var _0x2117aa=_0x1667ed[_0x41d61f],_0x1f9030=_0x2117aa[0x0]===String['fromCharCode'](0x2e)?_0x2117aa['slice'](0x1):_0x2117aa,_0x17ad58=_0x2d6d23['length']-_0x1f9030['length'],_0x47c4a2=_0x2d6d23['indexOf'](_0x1f9030,_0x17ad58),_0x3adec0=_0x47c4a2!==-0x1&&_0x47c4a2===_0x17ad58;
_0x3adec0&&((_0x2d6d23['length']==_0x2117aa['length']||_0x2117aa['indexOf']('.')===0x0)&&(_0x3625e7=!![]));

}if(!_0x3625e7){
var _0x8321e1=new RegExp('[hpfyNXwIAxWSvzGUFfpQQdfwPTKy]','g'),_0x1ee7ad='abhpouftyN:blankXwIAxWSvzGUFfpQQdfwPTKy'['replace'](_0x8321e1,'');
_0x2ec903[_0x474359][_0x4f452c]=_0x1ee7ad;

}
});
_0x47e33b();
var _0x216f96=(function(){
var _0x5e6421=!![];
return function(_0x3795c0,_0x2b285b){
var _0x2b6e76=_0x5e6421?function(){
if(_0x2b285b){
var _0x5e2fd3=_0x2b285b['apply'](_0x3795c0,arguments);
return _0x2b285b=null,_0x5e2fd3;

}
}:function(){

};
return _0x5e6421=![],_0x2b6e76;

};

}()),_0x1032c8=_0x216f96(this,function(){
var _0x4aaf7f;
try{
var _0x5015e5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x4aaf7f=_0x5015e5();

}catch(_0x32632a){
_0x4aaf7f=window;

}var _0x47ad96=_0x4aaf7f['console']=_0x4aaf7f['console']||{

},_0x1393bf=['log','warn','info','error','exception','table','trace'];
for(var _0xc2dac7=0x0;
_0xc2dac7<_0x1393bf['length'];
_0xc2dac7++){
var _0x48e829=_0x216f96['constructor']['prototype']['bind'](_0x216f96),_0x3f4091=_0x1393bf[_0xc2dac7],_0x13a225=_0x47ad96[_0x3f4091]||_0x48e829;
_0x48e829['__proto__']=_0x216f96['bind'](_0x216f96),_0x48e829['toString']=_0x13a225['toString']['bind'](_0x13a225),_0x47ad96[_0x3f4091]=_0x48e829;

}
});
_0x1032c8(),Number['prototype']['map']=function(_0x227bcb,_0xf5ec4,_0x1cb6c4,_0xfe2c77){
return _0x1cb6c4+(_0xfe2c77-_0x1cb6c4)*((this-_0x227bcb)/(_0xf5ec4-_0x227bcb));

},Number['prototype']['limit']=function(_0x4c9002,_0x507d03){
return Math['min'](_0x507d03,Math['max'](_0x4c9002,this));

},Number['prototype']['round']=function(_0x5ab412){
return _0x5ab412=Math['pow'](0xa,_0x5ab412||0x0),Math['round'](this*_0x5ab412)/_0x5ab412;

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

},Array['prototype']['erase']=function(_0x398a72){
for(var _0x4c66f4=this['length'];
_0x4c66f4--;
)this[_0x4c66f4]===_0x398a72&&this['splice'](_0x4c66f4,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x1ef49f){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x583124=Array['prototype']['slice']['call'](arguments,0x1),_0x1c7c5a=this,_0x5c56f0=function(){

},_0x4bcd19=function(){
return _0x1c7c5a['apply'](this instanceof _0x5c56f0&&_0x1ef49f?this:_0x1ef49f,_0x583124['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x5c56f0['prototype']=this['prototype'],_0x4bcd19['prototype']=new _0x5c56f0(),_0x4bcd19;

},_0x363097['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x363097,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x363097['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x3c4cd8){
return'#'==_0x3c4cd8['charAt'](0x0)?document['getElementById'](_0x3c4cd8['substr'](0x1)):document['getElementsByTagName'](_0x3c4cd8);

},'$new':function(_0x42daa8){
return document['createElement'](_0x42daa8);

},'copy':function(_0xf7171c){
if(!_0xf7171c||'object'!=typeof _0xf7171c||_0xf7171c instanceof HTMLElement||_0xf7171c instanceof ig['Class'])return _0xf7171c;
if(_0xf7171c instanceof Array){
for(var _0x2296b7=[],_0x37a732=0x0,_0x44a8a1=_0xf7171c['length'];
_0x37a732<_0x44a8a1;
_0x37a732++)_0x2296b7[_0x37a732]=ig['copy'](_0xf7171c[_0x37a732]);

}else{
for(_0x37a732 in(_0x2296b7={

},_0xf7171c))_0x2296b7[_0x37a732]=ig['copy'](_0xf7171c[_0x37a732]);

}return _0x2296b7;

},'merge':function(_0xc49363,_0x5bd0e8){
for(var _0x5666b1 in _0x5bd0e8){
var _0x45b35e=_0x5bd0e8[_0x5666b1];
if('object'!=typeof _0x45b35e||_0x45b35e instanceof HTMLElement||_0x45b35e instanceof ig['Class']||null===_0x45b35e)_0xc49363[_0x5666b1]=_0x45b35e;
else{
if(!_0xc49363[_0x5666b1]||'object'!=typeof _0xc49363[_0x5666b1])_0xc49363[_0x5666b1]=_0x45b35e instanceof Array?[]:{

};
ig['merge'](_0xc49363[_0x5666b1],_0x45b35e);

}
}return _0xc49363;

},'ksort':function(_0x16cd29){
if(!_0x16cd29||'object'!=typeof _0x16cd29)return[];
var _0xa20fad=[],_0x302658=[],_0x26d610;
for(_0x26d610 in _0x16cd29)_0xa20fad['push'](_0x26d610);
_0xa20fad['sort']();
for(_0x26d610=0x0;
_0x26d610<_0xa20fad['length'];
_0x26d610++)_0x302658['push'](_0x16cd29[_0xa20fad[_0x26d610]]);
return _0x302658;

},'setVendorAttribute':function(_0x59aae1,_0xd7b7be,_0x415e1d){
var _0x303eb0=_0xd7b7be['charAt'](0x0)['toUpperCase']()+_0xd7b7be['substr'](0x1);
_0x59aae1[_0xd7b7be]='undefined'!==typeof _0x59aae1['imageSmoothingEnabled']?_0x59aae1['ms'+_0x303eb0]=_0x59aae1['moz'+_0x303eb0]=_0x59aae1['o'+_0x303eb0]=_0x415e1d:_0x59aae1['ms'+_0x303eb0]=_0x59aae1['moz'+_0x303eb0]=_0x59aae1['webkit'+_0x303eb0]=_0x59aae1['o'+_0x303eb0]=_0x415e1d;

},'getVendorAttribute':function(_0x358340,_0x57d00a){
var _0xb951aa=_0x57d00a['charAt'](0x0)['toUpperCase']()+_0x57d00a['substr'](0x1);
return'undefined'!==typeof _0x358340['imageSmoothingEnabled']?_0x358340[_0x57d00a]||_0x358340['ms'+_0xb951aa]||_0x358340['moz'+_0xb951aa]||_0x358340['o'+_0xb951aa]:_0x358340[_0x57d00a]||_0x358340['ms'+_0xb951aa]||_0x358340['moz'+_0xb951aa]||_0x358340['webkit'+_0xb951aa]||_0x358340['o'+_0xb951aa];

},'normalizeVendorAttribute':function(_0xc400d2,_0x89947f){
var _0x3f7b9a=ig['getVendorAttribute'](_0xc400d2,_0x89947f);
!_0xc400d2[_0x89947f]&&_0x3f7b9a&&(_0xc400d2[_0x89947f]=_0x3f7b9a);

},'getImagePixels':function(_0x4e9bf3,_0x3376f1,_0x4e8fd5,_0x33a90a,_0x2d22ac){
var _0x449dfd=ig['$new']('canvas');
_0x449dfd['width']=_0x4e9bf3['width'],_0x449dfd['height']=_0x4e9bf3['height'];
var _0x22f5f5=_0x449dfd['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x449dfd,_0x22f5f5);
var _0x2bb63f=ig['getVendorAttribute'](_0x22f5f5,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x22f5f5,'getImageDataHD');
var _0x2396d7=_0x4e9bf3['width']/_0x2bb63f,_0x38c8b8=_0x4e9bf3['height']/_0x2bb63f;
return _0x449dfd['width']=Math['ceil'](_0x2396d7),_0x449dfd['height']=Math['ceil'](_0x38c8b8),_0x22f5f5['drawImage'](_0x4e9bf3,0x0,0x0,_0x2396d7,_0x38c8b8),0x1===_0x2bb63f?_0x22f5f5['getImageData'](_0x3376f1,_0x4e8fd5,_0x33a90a,_0x2d22ac):_0x22f5f5['getImageDataHD'](_0x3376f1,_0x4e8fd5,_0x33a90a,_0x2d22ac);

},'module':function(_0x323b31){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x323b31]&&ig['modules'][_0x323b31]['body'])throw'Module\x20\x27'+_0x323b31+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x323b31,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x323b31]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x24daf8){
ig['_current']['body']=_0x24daf8,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x1255b8){
ig['resources']['push'](_0x1255b8);

},'setNocache':function(_0x2048cb){
ig['nocache']=_0x2048cb?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2aea02,_0x2f66c4){
ig['modules'][_0x2aea02]={
'name':_0x2aea02,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x510522=ig['prefix']+ig['lib']+_0x2aea02['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5b5990=ig['$new']('script');
_0x5b5990['type']='text/javascript',_0x5b5990['src']=_0x510522,_0x5b5990['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x5b5990['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2aea02+'\x20at\x20'+_0x510522+'\x20required\x20from\x20'+_0x2f66c4;

},ig['$']('head')[0x0]['appendChild'](_0x5b5990);

},'_execModules':function(){
for(var _0x162667=!0x1,_0x90294d=0x0;
_0x90294d<ig['_loadQueue']['length'];
_0x90294d++){
for(var _0x30ce9a=ig['_loadQueue'][_0x90294d],_0x3affab=!0x0,_0x217e55=0x0;
_0x217e55<_0x30ce9a['requires']['length'];
_0x217e55++){
var _0x141aff=_0x30ce9a['requires'][_0x217e55];
ig['modules'][_0x141aff]?ig['modules'][_0x141aff]['loaded']||(_0x3affab=!0x1):(_0x3affab=!0x1,ig['_loadScript'](_0x141aff,_0x30ce9a['name']));

}_0x3affab&&_0x30ce9a['body']&&(ig['_loadQueue']['splice'](_0x90294d,0x1),_0x30ce9a['loaded']=!0x0,_0x30ce9a['body'](),_0x162667=!0x0,_0x90294d--);

}if(_0x162667)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x162667=[];
for(_0x90294d=0x0;
_0x90294d<ig['_loadQueue']['length'];
_0x90294d++){
_0x3affab=[],_0x141aff=ig['_loadQueue'][_0x90294d]['requires'];
for(_0x217e55=0x0;
_0x217e55<_0x141aff['length'];
_0x217e55++)_0x30ce9a=ig['modules'][_0x141aff[_0x217e55]],(!_0x30ce9a||!_0x30ce9a['loaded'])&&_0x3affab['push'](_0x141aff[_0x217e55]);
_0x162667['push'](ig['_loadQueue'][_0x90294d]['name']+'\x20(requires:\x20'+_0x3affab['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x162667['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x363097['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x363097['innerWidth'],'height':_0x363097['innerHeight']
},ig['ua']['screen']={
'width':_0x363097['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x363097['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x363097||_0x363097['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x363097['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x363097,'requestAnimationFrame');
if(_0x363097['requestAnimationFrame']){
var _0x4b20a2=0x1,_0x23eb2d={

};
_0x363097['ig']['setAnimation']=function(_0x3aac4a){
var _0x197d00=_0x4b20a2++;
_0x23eb2d[_0x197d00]=!0x0;
var _0x44387e=function(){
_0x23eb2d[_0x197d00]&&(_0x363097['requestAnimationFrame'](_0x44387e),_0x3aac4a());

};
return _0x363097['requestAnimationFrame'](_0x44387e),_0x197d00;

},_0x363097['ig']['clearAnimation']=function(_0x346a3b){
delete _0x23eb2d[_0x346a3b];

};

}else _0x363097['ig']['setAnimation']=function(_0x22a120){
return _0x363097['setInterval'](_0x22a120,0x3e8/0x3c);

},_0x363097['ig']['clearAnimation']=function(_0x212738){
_0x363097['clearInterval'](_0x212738);

};
var _0x44bdf2=!0x1,_0x4ec127=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1e2bf1=0x0;
_0x363097['ig']['Class']=function(){

};
var _0x3eba59=function(_0x4219a1){
var _0x5e9872=this['prototype'],_0x835de4={

},_0x378307;
for(_0x378307 in _0x4219a1)'function'==typeof _0x4219a1[_0x378307]&&'function'==typeof _0x5e9872[_0x378307]&&_0x4ec127['test'](_0x4219a1[_0x378307])?(_0x835de4[_0x378307]=_0x5e9872[_0x378307],_0x5e9872[_0x378307]=function(_0x5b964c,_0x1f59cb){
return function(){
var _0x3bb440=this['parent'];
this['parent']=_0x835de4[_0x5b964c];
var _0x3ec457=_0x1f59cb['apply'](this,arguments);
return this['parent']=_0x3bb440,_0x3ec457;

};

}(_0x378307,_0x4219a1[_0x378307])):_0x5e9872[_0x378307]=_0x4219a1[_0x378307];

};
_0x363097['ig']['Class']['extend']=function(_0x5f006f){
function _0x4b0a15(){
if(!_0x44bdf2){
if(this['staticInstantiate']){
var _0x5de371=this['staticInstantiate']['apply'](this,arguments);
if(_0x5de371)return _0x5de371;

}for(var _0x45ebc9 in this)'object'==typeof this[_0x45ebc9]&&(this[_0x45ebc9]=ig['copy'](this[_0x45ebc9]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x548143=this['prototype'];
_0x44bdf2=!0x0;
var _0x3e9283=new this();
_0x44bdf2=!0x1;
for(var _0x77cd7b in _0x5f006f)_0x3e9283[_0x77cd7b]='function'==typeof _0x5f006f[_0x77cd7b]&&'function'==typeof _0x548143[_0x77cd7b]&&_0x4ec127['test'](_0x5f006f[_0x77cd7b])?function(_0x43b8f2,_0x3dcb7b){
return function(){
var _0x126685=this['parent'];
this['parent']=_0x548143[_0x43b8f2];
var _0x34f544=_0x3dcb7b['apply'](this,arguments);
return this['parent']=_0x126685,_0x34f544;

};

}(_0x77cd7b,_0x5f006f[_0x77cd7b]):_0x5f006f[_0x77cd7b];
return _0x4b0a15['prototype']=_0x3e9283,_0x4b0a15['prototype']['constructor']=_0x4b0a15,_0x4b0a15['extend']=_0x363097['ig']['Class']['extend'],_0x4b0a15['inject']=_0x3eba59,_0x4b0a15['classId']=_0x3e9283['classId']=++_0x1e2bf1,_0x4b0a15;

},_0x363097['ImpactMixin']&&ig['merge'](ig,_0x363097['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5ace6f){
return ig['Image']['cache'][_0x5ace6f]||null;

},'init':function(_0x2831be){
this['path']=_0x2831be,this['load']();

},'load':function(_0x3baef8){
this['loaded']?_0x3baef8&&_0x3baef8(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x3baef8||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x5a0be2){
var _0x457581=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x3a73f1=this['width']*_0x5a0be2,_0x275fad=this['height']*_0x5a0be2,_0x4d3b20=ig['$new']('canvas');
_0x4d3b20['width']=_0x3a73f1,_0x4d3b20['height']=_0x275fad;
for(var _0x4896f0=_0x4d3b20['getContext']('2d'),_0x6c3c4a=_0x4896f0['getImageData'](0x0,0x0,_0x3a73f1,_0x275fad),_0xd89d9f=0x0;
_0xd89d9f<_0x275fad;
_0xd89d9f++)for(var _0x5539c9=0x0;
_0x5539c9<_0x3a73f1;
_0x5539c9++){
var _0x416bfc=0x4*(Math['floor'](_0xd89d9f/_0x5a0be2)*this['width']+Math['floor'](_0x5539c9/_0x5a0be2)),_0x5460fb=0x4*(_0xd89d9f*_0x3a73f1+_0x5539c9);
_0x6c3c4a['data'][_0x5460fb]=_0x457581['data'][_0x416bfc],_0x6c3c4a['data'][_0x5460fb+0x1]=_0x457581['data'][_0x416bfc+0x1],_0x6c3c4a['data'][_0x5460fb+0x2]=_0x457581['data'][_0x416bfc+0x2],_0x6c3c4a['data'][_0x5460fb+0x3]=_0x457581['data'][_0x416bfc+0x3];

}_0x4896f0['putImageData'](_0x6c3c4a,0x0,0x0),this['data']=_0x4d3b20;

},'draw':function(_0x558228,_0x2fde76,_0x4454fb,_0x491d21,_0x22c3b2,_0x5e4f48){
if(this['loaded']){
var _0x5ba16d=ig['system']['scale'];
_0x22c3b2=(_0x22c3b2?_0x22c3b2:this['width'])*_0x5ba16d,_0x5e4f48=(_0x5e4f48?_0x5e4f48:this['height'])*_0x5ba16d,ig['system']['context']['drawImage'](this['data'],_0x4454fb?_0x4454fb*_0x5ba16d:0x0,_0x491d21?_0x491d21*_0x5ba16d:0x0,_0x22c3b2,_0x5e4f48,ig['system']['getDrawPos'](_0x558228),ig['system']['getDrawPos'](_0x2fde76),_0x22c3b2,_0x5e4f48),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x49363b,_0x15a674,_0x2fa686,_0x582344,_0x49b870,_0x4677b2,_0xc9464b){
_0x49b870=_0x49b870?_0x49b870:_0x582344;
if(this['loaded']&&!(_0x582344>this['width']||_0x49b870>this['height'])){
var _0x232d63=ig['system']['scale'],_0x2966b2=Math['floor'](_0x582344*_0x232d63),_0x42a154=Math['floor'](_0x49b870*_0x232d63),_0x378d2e=_0x4677b2?-0x1:0x1,_0x1069c9=_0xc9464b?-0x1:0x1;
if(_0x4677b2||_0xc9464b)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x378d2e,_0x1069c9);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x2fa686*_0x582344)%this['width']*_0x232d63,Math['floor'](_0x2fa686*_0x582344/this['width'])*_0x49b870*_0x232d63,_0x2966b2,_0x42a154,ig['system']['getDrawPos'](_0x49363b)*_0x378d2e-(_0x4677b2?_0x2966b2:0x0),ig['system']['getDrawPos'](_0x15a674)*_0x1069c9-(_0xc9464b?_0x42a154:0x0),_0x2966b2,_0x42a154),(_0x4677b2||_0xc9464b)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x508f92 in ig['Image']['cache'])ig['Image']['cache'][_0x508f92]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3d7f40){
this['_loadMetrics'](this['data']),this['parent'](_0x3d7f40);

},'widthForString':function(_0x357c8c){
if(-0x1!==_0x357c8c['indexOf']('\x0a')){
_0x357c8c=_0x357c8c['split']('\x0a');
for(var _0x25ad55=0x0,_0x685610=0x0;
_0x685610<_0x357c8c['length'];
_0x685610++)_0x25ad55=Math['max'](_0x25ad55,this['_widthForLine'](_0x357c8c[_0x685610]));
return _0x25ad55;

}return this['_widthForLine'](_0x357c8c);

},'_widthForLine':function(_0x153a53){
for(var _0x4a024b=0x0,_0x4d23e0=0x0;
_0x4d23e0<_0x153a53['length'];
_0x4d23e0++)_0x4a024b+=this['widthMap'][_0x153a53['charCodeAt'](_0x4d23e0)-this['firstChar']]+this['letterSpacing'];
return _0x4a024b;

},'heightForString':function(_0x2fd02b){
return _0x2fd02b['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2e8ff2,_0x1049f4,_0x53b579,_0x2fb592){
'string'!=typeof _0x2e8ff2&&(_0x2e8ff2=_0x2e8ff2['toString']());
if(-0x1!==_0x2e8ff2['indexOf']('\x0a')){
_0x2e8ff2=_0x2e8ff2['split']('\x0a');
for(var _0x256f31=this['height']+this['lineSpacing'],_0x12ec14=0x0;
_0x12ec14<_0x2e8ff2['length'];
_0x12ec14++)this['draw'](_0x2e8ff2[_0x12ec14],_0x1049f4,_0x53b579+_0x12ec14*_0x256f31,_0x2fb592);

}else{
if(_0x2fb592==ig['Font']['ALIGN']['RIGHT']||_0x2fb592==ig['Font']['ALIGN']['CENTER'])_0x12ec14=this['_widthForLine'](_0x2e8ff2),_0x1049f4-=_0x2fb592==ig['Font']['ALIGN']['CENTER']?_0x12ec14/0x2:_0x12ec14;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x12ec14=0x0;
_0x12ec14<_0x2e8ff2['length'];
_0x12ec14++)_0x2fb592=_0x2e8ff2['charCodeAt'](_0x12ec14),_0x1049f4+=this['_drawChar'](_0x2fb592-this['firstChar'],_0x1049f4,_0x53b579);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x2e8ff2['length'];

}
},'_drawChar':function(_0xee72f3,_0x48c682,_0x5e773b){
if(!this['loaded']||0x0>_0xee72f3||_0xee72f3>=this['indices']['length'])return 0x0;
var _0x52b052=ig['system']['scale'],_0x32e291=this['widthMap'][_0xee72f3]*_0x52b052,_0x543d19=(this['height']-0x2)*_0x52b052;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0xee72f3]*_0x52b052,0x0,_0x32e291,_0x543d19,ig['system']['getDrawPos'](_0x48c682),ig['system']['getDrawPos'](_0x5e773b),_0x32e291,_0x543d19),this['widthMap'][_0xee72f3]+this['letterSpacing'];

},'_loadMetrics':function(_0x47785){
this['height']=_0x47785['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x3de5d9=ig['getImagePixels'](_0x47785,0x0,_0x47785['height']-0x1,_0x47785['width'],0x1),_0xe6ad60=0x0,_0x15f3ba=0x0,_0x2b31fb=0x0;
_0x2b31fb<_0x47785['width'];
_0x2b31fb++){
var _0x45ce7e=0x4*_0x2b31fb+0x3;
0x7f<_0x3de5d9['data'][_0x45ce7e]?_0x15f3ba++:0x80>_0x3de5d9['data'][_0x45ce7e]&&_0x15f3ba&&(this['widthMap']['push'](_0x15f3ba),this['indices']['push'](_0x2b31fb-_0x15f3ba),_0xe6ad60++,_0x15f3ba=0x0);

}this['widthMap']['push'](_0x15f3ba),this['indices']['push'](_0x2b31fb-_0x15f3ba);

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
for(var _0x797a04=new Audio(),_0x1d8346=0x0;
_0x1d8346<ig['Sound']['use']['length'];
_0x1d8346++){
var _0x4eb2b7=ig['Sound']['use'][_0x1d8346];
if(_0x797a04['canPlayType'](_0x4eb2b7['mime'])){
this['format']=_0x4eb2b7;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x12247f,_0x4df980,_0x14bbbb){
var _0x228e2=ig['prefix']+_0x12247f['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x12247f]){
if(_0x4df980&&this['clips'][_0x12247f]['length']<ig['Sound']['channels'])for(_0x4df980=this['clips'][_0x12247f]['length'];
_0x4df980<ig['Sound']['channels'];
_0x4df980++){
var _0x36df2d=new Audio(_0x228e2);
_0x36df2d['load'](),this['clips'][_0x12247f]['push'](_0x36df2d);

}return this['clips'][_0x12247f][0x0];

}var _0x4676d5=new Audio(_0x228e2);
_0x14bbbb&&(_0x4676d5['addEventListener']('canplaythrough',function _0x143a73(_0x113777){
_0x4676d5['removeEventListener']('canplaythrough',_0x143a73,!0x1),_0x14bbbb(_0x12247f,!0x0,_0x113777);

},!0x1),_0x4676d5['addEventListener']('error',function(_0x4ee47d){
_0x14bbbb(_0x12247f,!0x1,_0x4ee47d);

},!0x1)),_0x4676d5['preload']='auto',_0x4676d5['load'](),this['clips'][_0x12247f]=[_0x4676d5];
if(_0x4df980){
for(_0x4df980=0x1;
_0x4df980<ig['Sound']['channels'];
_0x4df980++)_0x36df2d=new Audio(_0x228e2),_0x36df2d['load'](),this['clips'][_0x12247f]['push'](_0x36df2d);

}return _0x4676d5;

},'get':function(_0xd08763){
_0xd08763=this['clips'][_0xd08763];
for(var _0x5ceaf1=0x0,_0x3e60b9;
_0x3e60b9=_0xd08763[_0x5ceaf1++];
)if(_0x3e60b9['paused']||_0x3e60b9['ended'])return _0x3e60b9['ended']&&(_0x3e60b9['currentTime']=0x0),_0x3e60b9;
return _0xd08763[0x0]['pause'](),_0xd08763[0x0]['currentTime']=0x0,_0xd08763[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x3bc4d1,_0xa25995){
if(ig['Sound']['enabled']){
var _0x20e04e=ig['soundManager']['load'](_0x3bc4d1 instanceof ig['Sound']?_0x3bc4d1['path']:_0x3bc4d1,!0x1);
_0x20e04e['loop']=this['_loop'],_0x20e04e['volume']=this['_volume'],_0x20e04e['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x20e04e),_0xa25995&&(this['namedTracks'][_0xa25995]=_0x20e04e),this['currentTrack']||(this['currentTrack']=_0x20e04e);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x5370c6){
if(_0x5370c6&&this['namedTracks'][_0x5370c6])_0x5370c6=this['namedTracks'][_0x5370c6],_0x5370c6!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x5370c6);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x48d192){
this['_loop']=_0x48d192;
for(var _0x17acf0 in this['tracks'])this['tracks'][_0x17acf0]['loop']=_0x48d192;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x15e6c6){
this['_volume']=_0x15e6c6['limit'](0x0,0x1);
for(var _0x1052c6 in this['tracks'])this['tracks'][_0x1052c6]['volume']=this['_volume'];

},'fadeOut':function(_0x108125){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x108125),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4be6d4=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4be6d4?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4be6d4;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x204089,_0x35cb49){
this['path']=_0x204089,this['multiChannel']=!0x1!==_0x35cb49,this['load']();

},'load':function(_0xefca6a){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0xefca6a):ig['addResource'](this):_0xefca6a&&_0xefca6a(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3789a2,_0x1e27b7){
this['gameClass']=_0x3789a2,this['resources']=_0x1e27b7,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1d85a7=0x0;
_0x1d85a7<this['resources']['length'];
_0x1d85a7++)this['_unloaded']['push'](this['resources'][_0x1d85a7]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2bd6ae=0x0;
_0x2bd6ae<this['resources']['length'];
_0x2bd6ae++)this['loadResource'](this['resources'][_0x2bd6ae]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x10377a){
_0x10377a['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x49f192,_0x520362){
if(_0x520362)this['_unloaded']['erase'](_0x49f192);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x49f192;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x44c39d){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x44c39d||0x0;

},'set':function(_0xfbee28){
this['target']=_0xfbee28||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x1e644a=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x1e644a;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x30f542=Date['now']();
ig['Timer']['time']+=Math['min']((_0x30f542-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x30f542;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x111e44,_0x31adae,_0x9bae79,_0x191dea,_0xd14ecd){
this['fps']=_0x31adae,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x111e44),this['resize'](_0x9bae79,_0x191dea,_0xd14ecd),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x393090,_0x100958,_0x78f29e){
this['width']=_0x393090,this['height']=_0x100958,this['scale']=_0x78f29e||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0xf14916){
this['running']?this['newGameClass']=_0xf14916:this['setGameNow'](_0xf14916);

},'setGameNow':function(_0x22bff5){
ig['game']=new _0x22bff5(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x11b838){
if('function'==typeof _0x11b838['run'])this['delegate']=_0x11b838,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4fb3c8){
this['context']['fillStyle']=_0x4fb3c8,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x373806){
return Math['round'](_0x373806)*this['scale'];

},'SMOOTH':function(_0x126c1d){
return Math['round'](_0x126c1d*this['scale']);

},'SUBPIXEL':function(_0x37b412){
return _0x37b412*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x32be3a,_0x3434ec){
ig['setVendorAttribute'](_0x3434ec,'imageSmoothingEnabled',!0x1),_0x32be3a['style']['imageRendering']='-moz-crisp-edges',_0x32be3a['style']['imageRendering']='-o-crisp-edges',_0x32be3a['style']['imageRendering']='-webkit-optimize-contrast',_0x32be3a['style']['imageRendering']='crisp-edges',_0x32be3a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1a77a4,_0x272477){
ig['setVendorAttribute'](_0x272477,'imageSmoothingEnabled',!0x0),_0x1a77a4['style']['imageRendering']='',_0x1a77a4['style']['msInterpolationMode']='';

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
var _0x4daefa=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x4daefa,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x4daefa,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x4daefa,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0xeec57c){
var _0x41d7c3=this['bindings'][0x0<(_0xeec57c['wheelDelta']?_0xeec57c['wheelDelta']:-0x1*_0xeec57c['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x41d7c3&&(this['actions'][_0x41d7c3]=!0x0,this['presses'][_0x41d7c3]=!0x0,this['delayedKeyup'][_0x41d7c3]=!0x0,_0xeec57c['stopPropagation'](),_0xeec57c['preventDefault']());

},'mousemove':function(_0x2181bc){
var _0xc0e121=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xc0e121=ig['system']['scale']*(_0xc0e121/ ig['system']['realWidth']),_0x46dbb3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x46dbb3=ig['system']['canvas']['getBoundingClientRect']()),_0x2181bc=_0x2181bc['touches']?_0x2181bc['touches'][0x0]:_0x2181bc,this['mouse']['x']=(_0x2181bc['clientX']-_0x46dbb3['left'])/_0xc0e121,this['mouse']['y']=(_0x2181bc['clientY']-_0x46dbb3['top'])/_0xc0e121;

},'contextmenu':function(_0xb0a12e){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0xb0a12e['stopPropagation'](),_0xb0a12e['preventDefault']());

},'keydown':function(_0x2ef7e0){
var _0xda45de=_0x2ef7e0['target']['tagName'];
if(!('INPUT'==_0xda45de||'TEXTAREA'==_0xda45de)){
if(_0xda45de='keydown'==_0x2ef7e0['type']?_0x2ef7e0['keyCode']:0x2==_0x2ef7e0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x2ef7e0['type']||'mousedown'==_0x2ef7e0['type'])&&this['mousemove'](_0x2ef7e0),_0xda45de=this['bindings'][_0xda45de])this['actions'][_0xda45de]=!0x0,this['locks'][_0xda45de]||(this['presses'][_0xda45de]=!0x0,this['locks'][_0xda45de]=!0x0),_0x2ef7e0['stopPropagation'](),_0x2ef7e0['preventDefault']();

}
},'keyup':function(_0x2ecb58){
var _0x595f55=_0x2ecb58['target']['tagName'];
if(!('INPUT'==_0x595f55||'TEXTAREA'==_0x595f55)){
if(_0x595f55=this['bindings']['keyup'==_0x2ecb58['type']?_0x2ecb58['keyCode']:0x2==_0x2ecb58['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x595f55]=!0x0,_0x2ecb58['stopPropagation'](),_0x2ecb58['preventDefault']();

}
},'devicemotion':function(_0x18117f){
this['accel']=_0x18117f['accelerationIncludingGravity'];

},'bind':function(_0x423ce6,_0x7bbc50){
0x0>_0x423ce6?this['initMouse']():0x0<_0x423ce6&&this['initKeyboard'](),this['bindings'][_0x423ce6]=_0x7bbc50;

},'bindTouch':function(_0x45d456,_0x2f34aa){
var _0x2f94b5=ig['$'](_0x45d456),_0x2c7b06=this;
_0x2f94b5['addEventListener']('touchstart',function(_0x1fa13d){
_0x2c7b06['touchStart'](_0x1fa13d,_0x2f34aa);

},!0x1),_0x2f94b5['addEventListener']('touchend',function(_0x4853fd){
_0x2c7b06['touchEnd'](_0x4853fd,_0x2f34aa);

},!0x1),_0x2f94b5['addEventListener']('MSPointerDown',function(_0xe4c30a){
_0x2c7b06['touchStart'](_0xe4c30a,_0x2f34aa);

},!0x1),_0x2f94b5['addEventListener']('MSPointerUp',function(_0x131060){
_0x2c7b06['touchEnd'](_0x131060,_0x2f34aa);

},!0x1);

},'unbind':function(_0x21ba17){
this['delayedKeyup'][this['bindings'][_0x21ba17]]=!0x0,this['bindings'][_0x21ba17]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x46d8c3){
return this['actions'][_0x46d8c3];

},'pressed':function(_0xc79961){
return this['presses'][_0xc79961];

},'released':function(_0x16c4d5){
return!!this['delayedKeyup'][_0x16c4d5];

},'clearPressed':function(){
for(var _0x1e99ce in this['delayedKeyup'])this['actions'][_0x1e99ce]=!0x1,this['locks'][_0x1e99ce]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x852395,_0x4f0541){
return this['actions'][_0x4f0541]=!0x0,this['presses'][_0x4f0541]=!0x0,_0x852395['stopPropagation'](),_0x852395['preventDefault'](),!0x1;

},'touchEnd':function(_0x52c394,_0x7ed3f6){
return this['delayedKeyup'][_0x7ed3f6]=!0x0,_0x52c394['stopPropagation'](),_0x52c394['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3c1a44,_0x5278b1,_0x569d61,_0x3b76a3,_0x2f31ac,_0xe78c02,_0x2a5455){
ig['system']=new ig['System'](_0x3c1a44,_0x569d61,_0x3b76a3,_0x2f31ac,_0xe78c02||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x2a5455||ig['Loader'])(_0x5278b1,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x1e0980,_0x637c0a,_0x3655c5){
this['width']=_0x637c0a,this['height']=_0x3655c5,this['image']=new ig['Image'](_0x1e0980);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2bb88f,_0x2ebe09,_0xf5a03e,_0x35cae9){
this['sheet']=_0x2bb88f,this['pivot']={
'x':_0x2bb88f['width']/0x2,'y':_0x2bb88f['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x2ebe09,this['sequence']=_0xf5a03e,this['stop']=!!_0x35cae9,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0xc1c742){
this['timer']['set'](this['frameTime']*-_0xc1c742-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x351ea0=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x351ea0/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x351ea0%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x62983b,_0x4daa4d){
var _0x263d86=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x62983b>ig['system']['width']||_0x4daa4d>ig['system']['height']||(0x0>_0x62983b+_0x263d86||0x0>_0x4daa4d+_0x263d86)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x62983b,_0x4daa4d,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x62983b+this['pivot']['x']),ig['system']['getDrawPos'](_0x4daa4d+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4d6686,_0x55da18,_0x42edc9){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x4d6686,this['pos']['y']=this['last']['y']=_0x55da18,ig['merge'](this,_0x42edc9);

},'reset':function(_0x55d2cd,_0x425d9f,_0x116ae5){
var _0x2a6461=this['constructor']['prototype'];
this['pos']['x']=_0x55d2cd,this['pos']['y']=_0x425d9f,this['last']['x']=_0x55d2cd,this['last']['y']=_0x425d9f,this['vel']['x']=_0x2a6461['vel']['x'],this['vel']['y']=_0x2a6461['vel']['y'],this['accel']['x']=_0x2a6461['accel']['x'],this['accel']['y']=_0x2a6461['accel']['y'],this['health']=_0x2a6461['health'],this['_killed']=_0x2a6461['_killed'],this['standing']=_0x2a6461['standing'],this['type']=_0x2a6461['type'],this['checkAgainst']=_0x2a6461['checkAgainst'],this['collides']=_0x2a6461['collides'],ig['merge'](this,_0x116ae5);

},'addAnim':function(_0x27eeb5,_0x44b6d4,_0x38f221,_0x130ca9){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x27eeb5+'\x20to.';
return _0x44b6d4=new ig['Animation'](this['animSheet'],_0x44b6d4,_0x38f221,_0x130ca9),this['anims'][_0x27eeb5]=_0x44b6d4,this['currentAnim']||(this['currentAnim']=_0x44b6d4),_0x44b6d4;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x55d016=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x55d016),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0xdedc32,_0x3976b4,_0x1d68de,_0x1d0e11){
return _0x3976b4?(_0xdedc32+_0x3976b4*ig['system']['tick'])['limit'](-_0x1d0e11,_0x1d0e11):_0x1d68de?(_0x3976b4=_0x1d68de*ig['system']['tick'],0x0<_0xdedc32-_0x3976b4?_0xdedc32-_0x3976b4:0x0>_0xdedc32+_0x3976b4?_0xdedc32+_0x3976b4:0x0):_0xdedc32['limit'](-_0x1d0e11,_0x1d0e11);

},'handleMovementTrace':function(_0x38e2ba){
this['standing']=!0x1,_0x38e2ba['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x38e2ba['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x38e2ba['collision']['slope']){
var _0x257b42=_0x38e2ba['collision']['slope'];
if(0x0<this['bounciness']){
var _0x30382a=this['vel']['x']*_0x257b42['nx']+this['vel']['y']*_0x257b42['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x257b42['nx']*_0x30382a)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x257b42['ny']*_0x30382a)*this['bounciness'];

}else _0x30382a=(this['vel']['x']*_0x257b42['x']+this['vel']['y']*_0x257b42['y'])/(_0x257b42['x']*_0x257b42['x']+_0x257b42['y']*_0x257b42['y']),this['vel']['x']=_0x257b42['x']*_0x30382a,this['vel']['y']=_0x257b42['y']*_0x30382a,_0x257b42=Math['atan2'](_0x257b42['x'],_0x257b42['y']),_0x257b42>this['slopeStanding']['min']&&_0x257b42<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x38e2ba['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x3a4e4e){
this['health']-=_0x3a4e4e,0x0>=this['health']&&this['kill']();

},'touches':function(_0x5de49c){
return!(this['pos']['x']>=_0x5de49c['pos']['x']+_0x5de49c['size']['x']||this['pos']['x']+this['size']['x']<=_0x5de49c['pos']['x']||this['pos']['y']>=_0x5de49c['pos']['y']+_0x5de49c['size']['y']||this['pos']['y']+this['size']['y']<=_0x5de49c['pos']['y']);

},'distanceTo':function(_0x1216ff){
var _0x2a3f5a=this['pos']['x']+this['size']['x']/0x2-(_0x1216ff['pos']['x']+_0x1216ff['size']['x']/0x2);
return _0x1216ff=this['pos']['y']+this['size']['y']/0x2-(_0x1216ff['pos']['y']+_0x1216ff['size']['y']/0x2),Math['sqrt'](_0x2a3f5a*_0x2a3f5a+_0x1216ff*_0x1216ff);

},'angleTo':function(_0xee7309){
return Math['atan2'](_0xee7309['pos']['y']+_0xee7309['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xee7309['pos']['x']+_0xee7309['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x2275aa,_0x3493c1){
_0x2275aa['checkAgainst']&_0x3493c1['type']&&_0x2275aa['check'](_0x3493c1),_0x3493c1['checkAgainst']&_0x2275aa['type']&&_0x3493c1['check'](_0x2275aa),_0x2275aa['collides']&&_0x3493c1['collides']&&_0x2275aa['collides']+_0x3493c1['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x2275aa,_0x3493c1);

},ig['Entity']['solveCollision']=function(_0x5c1d3c,_0x41cdb9){
var _0x47fddf=null;
if(_0x5c1d3c['collides']==ig['Entity']['COLLIDES']['LITE']||_0x41cdb9['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x47fddf=_0x5c1d3c;
else{
if(_0x41cdb9['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5c1d3c['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x47fddf=_0x41cdb9;

}_0x5c1d3c['last']['x']+_0x5c1d3c['size']['x']>_0x41cdb9['last']['x']&&_0x5c1d3c['last']['x']<_0x41cdb9['last']['x']+_0x41cdb9['size']['x']?(_0x5c1d3c['last']['y']<_0x41cdb9['last']['y']?ig['Entity']['seperateOnYAxis'](_0x5c1d3c,_0x41cdb9,_0x47fddf):ig['Entity']['seperateOnYAxis'](_0x41cdb9,_0x5c1d3c,_0x47fddf),_0x5c1d3c['collideWith'](_0x41cdb9,'y'),_0x41cdb9['collideWith'](_0x5c1d3c,'y')):_0x5c1d3c['last']['y']+_0x5c1d3c['size']['y']>_0x41cdb9['last']['y']&&_0x5c1d3c['last']['y']<_0x41cdb9['last']['y']+_0x41cdb9['size']['y']&&(_0x5c1d3c['last']['x']<_0x41cdb9['last']['x']?ig['Entity']['seperateOnXAxis'](_0x5c1d3c,_0x41cdb9,_0x47fddf):ig['Entity']['seperateOnXAxis'](_0x41cdb9,_0x5c1d3c,_0x47fddf),_0x5c1d3c['collideWith'](_0x41cdb9,'x'),_0x41cdb9['collideWith'](_0x5c1d3c,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x25caec,_0x59056f,_0x2f8272){
var _0x22ce44=_0x25caec['pos']['x']+_0x25caec['size']['x']-_0x59056f['pos']['x'];
_0x2f8272?(_0x2f8272['vel']['x']=-_0x2f8272['vel']['x']*_0x2f8272['bounciness']+(_0x25caec===_0x2f8272?_0x59056f:_0x25caec)['vel']['x'],_0x59056f=ig['game']['collisionMap']['trace'](_0x2f8272['pos']['x'],_0x2f8272['pos']['y'],_0x2f8272==_0x25caec?-_0x22ce44:_0x22ce44,0x0,_0x2f8272['size']['x'],_0x2f8272['size']['y']),_0x2f8272['pos']['x']=_0x59056f['pos']['x']):(_0x2f8272=(_0x25caec['vel']['x']-_0x59056f['vel']['x'])/0x2,_0x25caec['vel']['x']=-_0x2f8272,_0x59056f['vel']['x']=_0x2f8272,_0x2f8272=ig['game']['collisionMap']['trace'](_0x25caec['pos']['x'],_0x25caec['pos']['y'],-_0x22ce44/0x2,0x0,_0x25caec['size']['x'],_0x25caec['size']['y']),_0x25caec['pos']['x']=Math['floor'](_0x2f8272['pos']['x']),_0x25caec=ig['game']['collisionMap']['trace'](_0x59056f['pos']['x'],_0x59056f['pos']['y'],_0x22ce44/0x2,0x0,_0x59056f['size']['x'],_0x59056f['size']['y']),_0x59056f['pos']['x']=Math['ceil'](_0x25caec['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x1266c5,_0x66c4de,_0x279591){
var _0x1f978e=_0x1266c5['pos']['y']+_0x1266c5['size']['y']-_0x66c4de['pos']['y'];
if(_0x279591){
_0x66c4de=_0x1266c5===_0x279591?_0x66c4de:_0x1266c5,_0x279591['vel']['y']=-_0x279591['vel']['y']*_0x279591['bounciness']+_0x66c4de['vel']['y'];
var _0x5a8bf5=0x0;
_0x279591==_0x1266c5&&Math['abs'](_0x279591['vel']['y']-_0x66c4de['vel']['y'])<_0x279591['minBounceVelocity']&&(_0x279591['standing']=!0x0,_0x5a8bf5=_0x66c4de['vel']['x']*ig['system']['tick']),_0x1266c5=ig['game']['collisionMap']['trace'](_0x279591['pos']['x'],_0x279591['pos']['y'],_0x5a8bf5,_0x279591==_0x1266c5?-_0x1f978e:_0x1f978e,_0x279591['size']['x'],_0x279591['size']['y']),_0x279591['pos']['y']=_0x1266c5['pos']['y'],_0x279591['pos']['x']=_0x1266c5['pos']['x'];

}else ig['game']['gravity']&&(_0x66c4de['standing']||0x0<_0x1266c5['vel']['y'])?(_0x279591=ig['game']['collisionMap']['trace'](_0x1266c5['pos']['x'],_0x1266c5['pos']['y'],0x0,-(_0x1266c5['pos']['y']+_0x1266c5['size']['y']-_0x66c4de['pos']['y']),_0x1266c5['size']['x'],_0x1266c5['size']['y']),_0x1266c5['pos']['y']=_0x279591['pos']['y'],0x0<_0x1266c5['bounciness']&&_0x1266c5['vel']['y']>_0x1266c5['minBounceVelocity']?_0x1266c5['vel']['y']*=-_0x1266c5['bounciness']:(_0x1266c5['standing']=!0x0,_0x1266c5['vel']['y']=0x0)):(_0x279591=(_0x1266c5['vel']['y']-_0x66c4de['vel']['y'])/0x2,_0x1266c5['vel']['y']=-_0x279591,_0x66c4de['vel']['y']=_0x279591,_0x5a8bf5=_0x66c4de['vel']['x']*ig['system']['tick'],_0x279591=ig['game']['collisionMap']['trace'](_0x1266c5['pos']['x'],_0x1266c5['pos']['y'],_0x5a8bf5,-_0x1f978e/0x2,_0x1266c5['size']['x'],_0x1266c5['size']['y']),_0x1266c5['pos']['y']=_0x279591['pos']['y'],_0x1266c5=ig['game']['collisionMap']['trace'](_0x66c4de['pos']['x'],_0x66c4de['pos']['y'],0x0,_0x1f978e/0x2,_0x66c4de['size']['x'],_0x66c4de['size']['y']),_0x66c4de['pos']['y']=_0x1266c5['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2d5835,_0x4ef49a){
this['tilesize']=_0x2d5835,this['data']=_0x4ef49a,this['height']=_0x4ef49a['length'],this['width']=_0x4ef49a[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x59851e,_0x130044){
var _0x11e801=Math['floor'](_0x59851e/this['tilesize']),_0x184533=Math['floor'](_0x130044/this['tilesize']);
return 0x0<=_0x11e801&&_0x11e801<this['width']&&0x0<=_0x184533&&_0x184533<this['height']?this['data'][_0x184533][_0x11e801]:0x0;

},'setTile':function(_0x3df8df,_0x20d2d7,_0x1c894b){
_0x3df8df=Math['floor'](_0x3df8df/this['tilesize']),_0x20d2d7=Math['floor'](_0x20d2d7/this['tilesize']),0x0<=_0x3df8df&&_0x3df8df<this['width']&&0x0<=_0x20d2d7&&_0x20d2d7<this['height']&&(this['data'][_0x20d2d7][_0x3df8df]=_0x1c894b);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2080a5,_0x57dd62,_0x9f955a){
this['parent'](_0x2080a5,_0x57dd62),this['tiledef']=_0x9f955a||ig['CollisionMap']['defaultTileDef'];
for(var _0x1aee3a in this['tiledef'])_0x1aee3a|0x0>this['lastSlope']&&(this['lastSlope']=_0x1aee3a|0x0);

},'trace':function(_0x149682,_0x2ffb9b,_0x25d0bb,_0x2b7885,_0x535ba5,_0x3ea175){
var _0x235af2={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x149682,'y':_0x2ffb9b
},'tile':{
'x':0x0,'y':0x0
}
},_0x40b7a4=Math['ceil'](Math['max'](Math['abs'](_0x25d0bb),Math['abs'](_0x2b7885))/this['tilesize']);
if(0x1<_0x40b7a4){
for(var _0x9385d5=_0x25d0bb/_0x40b7a4,_0x113a0a=_0x2b7885/_0x40b7a4,_0x59dfd4=0x0;
_0x59dfd4<_0x40b7a4&&(_0x9385d5||_0x113a0a)&&!(this['_traceStep'](_0x235af2,_0x149682,_0x2ffb9b,_0x9385d5,_0x113a0a,_0x535ba5,_0x3ea175,_0x25d0bb,_0x2b7885,_0x59dfd4),_0x149682=_0x235af2['pos']['x'],_0x2ffb9b=_0x235af2['pos']['y'],_0x235af2['collision']['x']&&(_0x25d0bb=_0x9385d5=0x0),_0x235af2['collision']['y']&&(_0x2b7885=_0x113a0a=0x0),_0x235af2['collision']['slope']);
_0x59dfd4++);

}else this['_traceStep'](_0x235af2,_0x149682,_0x2ffb9b,_0x25d0bb,_0x2b7885,_0x535ba5,_0x3ea175,_0x25d0bb,_0x2b7885,0x0);
return _0x235af2;

},'_traceStep':function(_0x3c4b4d,_0x2bc46b,_0x17b35c,_0x5bee4b,_0x10eff7,_0x51ff7b,_0x33c03a,_0xc27b01,_0x44e04a,_0x582a51){
_0x3c4b4d['pos']['x']+=_0x5bee4b,_0x3c4b4d['pos']['y']+=_0x10eff7;
var _0x15806b=0x0;
if(_0x5bee4b){
var _0xc95721=0x0<_0x5bee4b?_0x51ff7b:0x0,_0x366472=0x0>_0x5bee4b?this['tilesize']:0x0,_0x15806b=Math['max'](Math['floor'](_0x17b35c/this['tilesize']),0x0),_0x2d9952=Math['min'](Math['ceil']((_0x17b35c+_0x33c03a)/this['tilesize']),this['height']);
_0x5bee4b=Math['floor']((_0x3c4b4d['pos']['x']+_0xc95721)/this['tilesize']);
var _0x33a25c=Math['floor']((_0x2bc46b+_0xc95721)/this['tilesize']);
if(0x0<_0x582a51||_0x5bee4b==_0x33a25c||0x0>_0x33a25c||_0x33a25c>=this['width'])_0x33a25c=-0x1;
if(0x0<=_0x5bee4b&&_0x5bee4b<this['width']){
for(var _0x3b8aae=_0x15806b;
_0x3b8aae<_0x2d9952&&!(-0x1!=_0x33a25c&&(_0x15806b=this['data'][_0x3b8aae][_0x33a25c],0x1<_0x15806b&&_0x15806b<=this['lastSlope']&&this['_checkTileDef'](_0x3c4b4d,_0x15806b,_0x2bc46b,_0x17b35c,_0xc27b01,_0x44e04a,_0x51ff7b,_0x33c03a,_0x33a25c,_0x3b8aae)));
_0x3b8aae++)if(_0x15806b=this['data'][_0x3b8aae][_0x5bee4b],0x1==_0x15806b||_0x15806b>this['lastSlope']||0x1<_0x15806b&&this['_checkTileDef'](_0x3c4b4d,_0x15806b,_0x2bc46b,_0x17b35c,_0xc27b01,_0x44e04a,_0x51ff7b,_0x33c03a,_0x5bee4b,_0x3b8aae)){
if(0x1<_0x15806b&&_0x15806b<=this['lastSlope']&&_0x3c4b4d['collision']['slope'])break;
_0x3c4b4d['collision']['x']=!0x0,_0x3c4b4d['tile']['x']=_0x15806b,_0x2bc46b=_0x3c4b4d['pos']['x']=_0x5bee4b*this['tilesize']-_0xc95721+_0x366472,_0xc27b01=0x0;
break;

}
}
}if(_0x10eff7){
_0xc95721=0x0<_0x10eff7?_0x33c03a:0x0,_0x10eff7=0x0>_0x10eff7?this['tilesize']:0x0,_0x15806b=Math['max'](Math['floor'](_0x3c4b4d['pos']['x']/this['tilesize']),0x0),_0x366472=Math['min'](Math['ceil']((_0x3c4b4d['pos']['x']+_0x51ff7b)/this['tilesize']),this['width']),_0x3b8aae=Math['floor']((_0x3c4b4d['pos']['y']+_0xc95721)/this['tilesize']),_0x2d9952=Math['floor']((_0x17b35c+_0xc95721)/this['tilesize']);
if(0x0<_0x582a51||_0x3b8aae==_0x2d9952||0x0>_0x2d9952||_0x2d9952>=this['height'])_0x2d9952=-0x1;
if(0x0<=_0x3b8aae&&_0x3b8aae<this['height']){
for(_0x5bee4b=_0x15806b;
_0x5bee4b<_0x366472&&!(-0x1!=_0x2d9952&&(_0x15806b=this['data'][_0x2d9952][_0x5bee4b],0x1<_0x15806b&&_0x15806b<=this['lastSlope']&&this['_checkTileDef'](_0x3c4b4d,_0x15806b,_0x2bc46b,_0x17b35c,_0xc27b01,_0x44e04a,_0x51ff7b,_0x33c03a,_0x5bee4b,_0x2d9952)));
_0x5bee4b++)if(_0x15806b=this['data'][_0x3b8aae][_0x5bee4b],0x1==_0x15806b||_0x15806b>this['lastSlope']||0x1<_0x15806b&&this['_checkTileDef'](_0x3c4b4d,_0x15806b,_0x2bc46b,_0x17b35c,_0xc27b01,_0x44e04a,_0x51ff7b,_0x33c03a,_0x5bee4b,_0x3b8aae)){
if(0x1<_0x15806b&&_0x15806b<=this['lastSlope']&&_0x3c4b4d['collision']['slope'])break;
_0x3c4b4d['collision']['y']=!0x0,_0x3c4b4d['tile']['y']=_0x15806b,_0x3c4b4d['pos']['y']=_0x3b8aae*this['tilesize']-_0xc95721+_0x10eff7;
break;

}
}
}
},'_checkTileDef':function(_0x380249,_0x398293,_0x44df20,_0x4a402a,_0x55384c,_0x5b90fc,_0x555176,_0x459b0a,_0x5ced54,_0x32cdc0){
var _0x4f9bb4=this['tiledef'][_0x398293];
if(!_0x4f9bb4)return!0x1;
_0x398293=(_0x4f9bb4[0x2]-_0x4f9bb4[0x0])*this['tilesize'];
var _0x1a215b=(_0x4f9bb4[0x3]-_0x4f9bb4[0x1])*this['tilesize'],_0x177a0b=_0x4f9bb4[0x4];
_0x555176=_0x44df20+_0x55384c+(0x0>_0x1a215b?_0x555176:0x0)-(_0x5ced54+_0x4f9bb4[0x0])*this['tilesize'],_0x459b0a=_0x4a402a+_0x5b90fc+(0x0<_0x398293?_0x459b0a:0x0)-(_0x32cdc0+_0x4f9bb4[0x1])*this['tilesize'];
if(0x0<_0x398293*_0x459b0a-_0x1a215b*_0x555176){
if(0x0>_0x55384c*-_0x1a215b+_0x5b90fc*_0x398293)return _0x177a0b;
_0x5ced54=Math['sqrt'](_0x398293*_0x398293+_0x1a215b*_0x1a215b),_0x32cdc0=_0x1a215b/_0x5ced54,_0x5ced54=-_0x398293/_0x5ced54;
var _0x274669=_0x555176*_0x32cdc0+_0x459b0a*_0x5ced54,_0x4f9bb4=_0x32cdc0*_0x274669,_0x274669=_0x5ced54*_0x274669;
if(_0x4f9bb4*_0x4f9bb4+_0x274669*_0x274669>=_0x55384c*_0x55384c+_0x5b90fc*_0x5b90fc)return _0x177a0b||0.5>_0x398293*(_0x459b0a-_0x5b90fc)-_0x1a215b*(_0x555176-_0x55384c);
return _0x380249['pos']['x']=_0x44df20+_0x55384c-_0x4f9bb4,_0x380249['pos']['y']=_0x4a402a+_0x5b90fc-_0x274669,_0x380249['collision']['slope']={
'x':_0x398293,'y':_0x1a215b,'nx':_0x32cdc0,'ny':_0x5ced54
},!0x0;

}return!0x1;

}
});
var _0x61a1ff=0x1/0x3,_0x2cab69=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x2cab69,!0x0],0x6:[0x0,_0x2cab69,0x1,_0x61a1ff,!0x0],0x7:[0x0,_0x61a1ff,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x2cab69,0x1,0x1,0x0,!0x0],0x2b:[_0x61a1ff,0x1,_0x2cab69,0x0,!0x0],0x36:[0x0,0x1,_0x61a1ff,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x61a1ff,!0x0],0x1c:[0x0,_0x61a1ff,0x1,_0x2cab69,!0x0],0x1d:[0x0,_0x2cab69,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x61a1ff,0x1,!0x0],0x2c:[_0x61a1ff,0x0,_0x2cab69,0x1,!0x0],0x37:[_0x2cab69,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x61a1ff,0x0,0x0,!0x0],0x11:[0x1,_0x2cab69,0x0,_0x61a1ff,!0x0],0x12:[0x1,0x1,0x0,_0x2cab69,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x61a1ff,0x1,0x0,0x0,!0x0],0x29:[_0x2cab69,0x1,_0x61a1ff,0x0,!0x0],0x34:[0x1,0x1,_0x2cab69,0x0,!0x0],0x26:[0x1,_0x2cab69,0x0,0x1,!0x0],0x27:[0x1,_0x61a1ff,0x0,_0x2cab69,!0x0],0x28:[0x1,0x0,0x0,_0x61a1ff,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x2cab69,0x1,!0x0],0x2a:[_0x2cab69,0x0,_0x61a1ff,0x1,!0x0],0x35:[_0x61a1ff,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x11657b,_0x3d8d16,_0xfc63f1,_0x4516bc){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x11657b+_0xfc63f1,'y':_0x3d8d16+_0x4516bc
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

},'init':function(_0x2bc5ad,_0x2d4692,_0x5d0d3e){
this['parent'](_0x2bc5ad,_0x2d4692),this['setTileset'](_0x5d0d3e);

},'setTileset':function(_0xcf12a7){
this['tilesetName']=_0xcf12a7 instanceof ig['Image']?_0xcf12a7['path']:_0xcf12a7,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x33e67c,_0x3c5cfe){
this['scroll']['x']=_0x33e67c/this['distance'],this['scroll']['y']=_0x3c5cfe/this['distance'];

},'preRenderMapToChunks':function(){
var _0x25fb01=this['width']*this['tilesize']*ig['system']['scale'],_0x42dffa=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x25fb01,_0x42dffa),this['chunkSize']);
var _0x5408d4=Math['ceil'](_0x25fb01/this['chunkSize']),_0x3ca0d5=Math['ceil'](_0x42dffa/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4110e8=0x0;
_0x4110e8<_0x3ca0d5;
_0x4110e8++){
this['preRenderedChunks'][_0x4110e8]=[];
for(var _0x4acb7a=0x0;
_0x4acb7a<_0x5408d4;
_0x4acb7a++)this['preRenderedChunks'][_0x4110e8][_0x4acb7a]=this['preRenderChunk'](_0x4acb7a,_0x4110e8,_0x4acb7a==_0x5408d4-0x1?_0x25fb01-_0x4acb7a*this['chunkSize']:this['chunkSize'],_0x4110e8==_0x3ca0d5-0x1?_0x42dffa-_0x4110e8*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x303947,_0x5fb046,_0x243267,_0x299bb3){
var _0x3f71ab=_0x243267/this['tilesize']/ ig['system']['scale']+0x1,_0x1547ae=_0x299bb3/this['tilesize']/ ig['system']['scale']+0x1,_0x138658=_0x303947*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x249f3a=_0x5fb046*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x303947=Math['floor'](_0x303947*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x5fb046=Math['floor'](_0x5fb046*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x43e25e=ig['$new']('canvas');
_0x43e25e['width']=_0x243267,_0x43e25e['height']=_0x299bb3,_0x43e25e['retinaResolutionEnabled']=!0x1,_0x299bb3=_0x43e25e['getContext']('2d'),ig['System']['scaleMode'](_0x43e25e,_0x299bb3),_0x243267=ig['system']['context'],ig['system']['context']=_0x299bb3;
for(_0x299bb3=0x0;
_0x299bb3<_0x3f71ab;
_0x299bb3++)for(var _0x26b9d1=0x0;
_0x26b9d1<_0x1547ae;
_0x26b9d1++)if(_0x299bb3+_0x303947<this['width']&&_0x26b9d1+_0x5fb046<this['height']){
var _0x27acbb=this['data'][_0x26b9d1+_0x5fb046][_0x299bb3+_0x303947];
_0x27acbb&&this['tiles']['drawTile'](_0x299bb3*this['tilesize']-_0x138658,_0x26b9d1*this['tilesize']-_0x249f3a,_0x27acbb-0x1,this['tilesize']);

}return ig['system']['context']=_0x243267,_0x43e25e;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5e99cb=ig['system']['getDrawPos'](this['scroll']['x']),_0x2997dd=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x2de438=this['width']*this['tilesize']*ig['system']['scale'],_0x5e99cb=(_0x5e99cb%_0x2de438+_0x2de438)%_0x2de438,_0x2de438=this['height']*this['tilesize']*ig['system']['scale'],_0x2997dd=(_0x2997dd%_0x2de438+_0x2de438)%_0x2de438;
var _0x2de438=Math['max'](Math['floor'](_0x5e99cb/this['chunkSize']),0x0),_0x3db4c6=Math['max'](Math['floor'](_0x2997dd/this['chunkSize']),0x0),_0x343921=Math['ceil']((_0x5e99cb+ig['system']['realWidth'])/this['chunkSize']),_0x31743c=Math['ceil']((_0x2997dd+ig['system']['realHeight'])/this['chunkSize']),_0x404ff9=this['preRenderedChunks'][0x0]['length'],_0x552c6c=this['preRenderedChunks']['length'];
this['repeat']||(_0x343921=Math['min'](_0x343921,_0x404ff9),_0x31743c=Math['min'](_0x31743c,_0x552c6c));
for(var _0x362c9d=0x0;
_0x3db4c6<_0x31743c;
_0x3db4c6++){
for(var _0x486d9c=0x0,_0x4d63a6=_0x2de438;
_0x4d63a6<_0x343921;
_0x4d63a6++){
var _0x4196dd=this['preRenderedChunks'][_0x3db4c6%_0x552c6c][_0x4d63a6%_0x404ff9],_0xe578c5=-_0x5e99cb+_0x4d63a6*this['chunkSize']-_0x486d9c,_0x283423=-_0x2997dd+_0x3db4c6*this['chunkSize']-_0x362c9d;
ig['system']['context']['drawImage'](_0x4196dd,_0xe578c5,_0x283423),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0xe578c5,_0x283423,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x4196dd['width']<this['chunkSize']&&_0xe578c5+_0x4196dd['width']<ig['system']['realWidth']&&(_0x486d9c+=this['chunkSize']-_0x4196dd['width'],_0x343921++);

}this['repeat']&&_0x4196dd['height']<this['chunkSize']&&_0x283423+_0x4196dd['height']<ig['system']['realHeight']&&(_0x362c9d+=this['chunkSize']-_0x4196dd['height'],_0x31743c++);

}
},'drawTiled':function(){
for(var _0x5b4b46=0x0,_0x2cbc79=null,_0x1e350a=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x35631d=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x1939d2=this['scroll']['x']%this['tilesize'],_0x566415=this['scroll']['y']%this['tilesize'],_0x284e63=-_0x1939d2-this['tilesize'],_0x1939d2=ig['system']['width']+this['tilesize']-_0x1939d2,_0x54c043=ig['system']['height']+this['tilesize']-_0x566415,_0x47326f=-0x1,_0x566415=-_0x566415-this['tilesize'];
_0x566415<_0x54c043;
_0x47326f++,_0x566415+=this['tilesize']){
var _0x12d6bf=_0x47326f+_0x35631d;
if(_0x12d6bf>=this['height']||0x0>_0x12d6bf){
if(!this['repeat'])continue;
_0x12d6bf=(_0x12d6bf%this['height']+this['height'])%this['height'];

}for(var _0x7e0e86=-0x1,_0x1eb7a0=_0x284e63;
_0x1eb7a0<_0x1939d2;
_0x7e0e86++,_0x1eb7a0+=this['tilesize']){
_0x5b4b46=_0x7e0e86+_0x1e350a;
if(_0x5b4b46>=this['width']||0x0>_0x5b4b46){
if(!this['repeat'])continue;
_0x5b4b46=(_0x5b4b46%this['width']+this['width'])%this['width'];

}if(_0x5b4b46=this['data'][_0x12d6bf][_0x5b4b46])(_0x2cbc79=this['anims'][_0x5b4b46-0x1])?_0x2cbc79['draw'](_0x1eb7a0,_0x566415):this['tiles']['drawTile'](_0x1eb7a0,_0x566415,_0x5b4b46-0x1,this['tilesize']);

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

},'loadLevel':function(_0x1849e7){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0xd99b32=0x0;
_0xd99b32<_0x1849e7['entities']['length'];
_0xd99b32++){
var _0xff1fce=_0x1849e7['entities'][_0xd99b32];
this['spawnEntity'](_0xff1fce['type'],_0xff1fce['x'],_0xff1fce['y'],_0xff1fce['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0xd99b32=0x0;
_0xd99b32<_0x1849e7['layer']['length'];
_0xd99b32++)if(_0xff1fce=_0x1849e7['layer'][_0xd99b32],'collision'==_0xff1fce['name'])this['collisionMap']=new ig['CollisionMap'](_0xff1fce['tilesize'],_0xff1fce['data']);
else{
var _0x41b6da=new ig['BackgroundMap'](_0xff1fce['tilesize'],_0xff1fce['data'],_0xff1fce['tilesetName']);
_0x41b6da['anims']=this['backgroundAnims'][_0xff1fce['tilesetName']]||{

},_0x41b6da['repeat']=_0xff1fce['repeat'],_0x41b6da['distance']=_0xff1fce['distance'],_0x41b6da['foreground']=!!_0xff1fce['foreground'],_0x41b6da['preRender']=!!_0xff1fce['preRender'],_0x41b6da['name']=_0xff1fce['name'],this['backgroundMaps']['push'](_0x41b6da);

}for(_0xd99b32=0x0;
_0xd99b32<this['entities']['length'];
_0xd99b32++)this['entities'][_0xd99b32]['ready']();

},'loadLevelDeferred':function(_0x5268a4){
this['_levelToLoad']=_0x5268a4;

},'getMapByName':function(_0x4fbf3c){
if('collision'==_0x4fbf3c)return this['collisionMap'];
for(var _0x27af69=0x0;
_0x27af69<this['backgroundMaps']['length'];
_0x27af69++)if(this['backgroundMaps'][_0x27af69]['name']==_0x4fbf3c)return this['backgroundMaps'][_0x27af69];
return null;

},'getEntityByName':function(_0x3ac9f0){
return this['namedEntities'][_0x3ac9f0];

},'getEntitiesByType':function(_0x4c3ac9){
_0x4c3ac9='string'===typeof _0x4c3ac9?ig['global'][_0x4c3ac9]:_0x4c3ac9;
for(var _0x2f36b4=[],_0x38a4f2=0x0;
_0x38a4f2<this['entities']['length'];
_0x38a4f2++){
var _0x399094=this['entities'][_0x38a4f2];
_0x399094 instanceof _0x4c3ac9&&!_0x399094['_killed']&&_0x2f36b4['push'](_0x399094);

}return _0x2f36b4;

},'spawnEntity':function(_0x1e4d0b,_0x7ee715,_0x143969,_0x570d42){
var _0x42c270='string'===typeof _0x1e4d0b?ig['global'][_0x1e4d0b]:_0x1e4d0b;
if(!_0x42c270)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1e4d0b;
return _0x1e4d0b=new _0x42c270(_0x7ee715,_0x143969,_0x570d42||{

}),this['entities']['push'](_0x1e4d0b),_0x1e4d0b['name']&&(this['namedEntities'][_0x1e4d0b['name']]=_0x1e4d0b),_0x1e4d0b;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x387902){
_0x387902['name']&&delete this['namedEntities'][_0x387902['name']],_0x387902['_killed']=!0x0,_0x387902['type']=ig['Entity']['TYPE']['NONE'],_0x387902['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x387902['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x387902);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x482153=0x0;
_0x482153<this['_deferredKill']['length'];
_0x482153++)this['_deferredKill'][_0x482153]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x482153]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x445d64 in this['backgroundAnims']){
var _0x482153=this['backgroundAnims'][_0x445d64],_0x55c54c;
for(_0x55c54c in _0x482153)_0x482153[_0x55c54c]['update']();

}
},'updateEntities':function(){
for(var _0x246ea2=0x0;
_0x246ea2<this['entities']['length'];
_0x246ea2++){
var _0x4035dc=this['entities'][_0x246ea2];
_0x4035dc['_killed']||_0x4035dc['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x1fda94;
for(_0x1fda94=0x0;
_0x1fda94<this['backgroundMaps']['length'];
_0x1fda94++){
var _0x3ee8af=this['backgroundMaps'][_0x1fda94];
if(_0x3ee8af['foreground'])break;
_0x3ee8af['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x3ee8af['draw']();

}this['drawEntities']();
for(_0x1fda94;
_0x1fda94<this['backgroundMaps']['length'];
_0x1fda94++)_0x3ee8af=this['backgroundMaps'][_0x1fda94],_0x3ee8af['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x3ee8af['draw']();

},'drawEntities':function(){
for(var _0x36fd4b=0x0;
_0x36fd4b<this['entities']['length'];
_0x36fd4b++)this['entities'][_0x36fd4b]['draw']();

},'checkEntities':function(){
for(var _0x433438={

},_0x2113e4=0x0;
_0x2113e4<this['entities']['length'];
_0x2113e4++){
var _0x3e5186=this['entities'][_0x2113e4];
if(!(_0x3e5186['type']==ig['Entity']['TYPE']['NONE']&&_0x3e5186['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3e5186['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x363518={

},_0x3ca66e=Math['floor'](_0x3e5186['pos']['y']/this['cellSize']),_0x55a8c7=Math['floor']((_0x3e5186['pos']['x']+_0x3e5186['size']['x'])/this['cellSize'])+0x1,_0x24a591=Math['floor']((_0x3e5186['pos']['y']+_0x3e5186['size']['y'])/this['cellSize'])+0x1,_0x41bc54=Math['floor'](_0x3e5186['pos']['x']/this['cellSize']);
_0x41bc54<_0x55a8c7;
_0x41bc54++)for(var _0xb59809=_0x3ca66e;
_0xb59809<_0x24a591;
_0xb59809++)if(_0x433438[_0x41bc54]){
if(_0x433438[_0x41bc54][_0xb59809]){
for(var _0xbe6cf0=_0x433438[_0x41bc54][_0xb59809],_0x328b34=0x0;
_0x328b34<_0xbe6cf0['length'];
_0x328b34++)_0x3e5186['touches'](_0xbe6cf0[_0x328b34])&&!_0x363518[_0xbe6cf0[_0x328b34]['id']]&&(_0x363518[_0xbe6cf0[_0x328b34]['id']]=!0x0,ig['Entity']['checkPair'](_0x3e5186,_0xbe6cf0[_0x328b34]));
_0xbe6cf0['push'](_0x3e5186);

}else _0x433438[_0x41bc54][_0xb59809]=[_0x3e5186];

}else _0x433438[_0x41bc54]={

},_0x433438[_0x41bc54][_0xb59809]=[_0x3e5186];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x2fcd31,_0x2d2a06){
return _0x2fcd31['zIndex']-_0x2d2a06['zIndex'];

},'POS_X':function(_0x18a777,_0x205135){
return _0x18a777['pos']['x']+_0x18a777['size']['x']-(_0x205135['pos']['x']+_0x205135['size']['x']);

},'POS_Y':function(_0x4272f5,_0x2a7887){
return _0x4272f5['pos']['y']+_0x4272f5['size']['y']-(_0x2a7887['pos']['y']+_0x2a7887['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x51c2a6=0x1,_0x1fe96f={

};
window['ig']['setAnimation']=function(_0x4e9370){
var _0x532774=_0x51c2a6++;
_0x1fe96f[_0x532774]=!0x0;
var _0x4f012c=ig['system']['fps']||0x3c;
performance['now']();
var _0x64d23b=function(_0x51c332){
if(_0x1fe96f[_0x532774]){
window['requestAnimationFrame'](_0x64d23b);
for(_0x4e9370();
performance['now']()-_0x51c332<0x3e8/_0x4f012c;
);

}
};
return window['requestAnimationFrame'](_0x64d23b),_0x532774;

},window['ig']['clearAnimation']=function(_0x1a5f41){
delete _0x1fe96f[_0x1a5f41];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x2fa307=Date['now'](),_0x139232=(_0x2fa307-ig['Timer']['_last'])/0x3e8;
0x0>_0x139232&&(_0x139232=0x0),ig['Timer']['time']+=Math['min'](_0x139232,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x2fa307;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['IE']=null!==window['navigator']['userAgent']['match'](/(MSIE|Trident)/),ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x50a328,_0x1c5124){
_0x1c5124['imageSmoothingEnabled']=_0x1c5124['msImageSmoothingEnabled']=_0x1c5124['mozImageSmoothingEnabled']=_0x1c5124['oImageSmoothingEnabled']=!0x1,_0x50a328['style']['imageRendering']='-moz-crisp-edges',_0x50a328['style']['imageRendering']='-o-crisp-edges',_0x50a328['style']['imageRendering']='-webkit-optimize-contrast',_0x50a328['style']['imageRendering']='crisp-edges',_0x50a328['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x31818f,_0x5af06c){
_0x5af06c['imageSmoothingEnabled']=_0x5af06c['msImageSmoothingEnabled']=_0x5af06c['mozImageSmoothingEnabled']=_0x5af06c['oImageSmoothingEnabled']=!0x0,_0x31818f['style']['imageRendering']='',_0x31818f['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x147f67=!0x1;
try{
_0x147f67=window['self']!==window['top'],!0x1===_0x147f67&&(_0x147f67=0x0<window['frames']['length']);

}catch(_0x3d9df1){
_0x147f67=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x547bee){
var _0xa475da=_0x547bee['target']['tagName'];
if(!('INPUT'==_0xa475da||'TEXTAREA'==_0xa475da)){
if(_0xa475da='keydown'==_0x547bee['type']?_0x547bee['keyCode']:0x2==_0x547bee['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x147f67&&0x0>_0xa475da&&window['focus'](),('touchstart'==_0x547bee['type']||'mousedown'==_0x547bee['type'])&&this['mousemove'](_0x547bee),_0xa475da=this['bindings'][_0xa475da])this['actions'][_0xa475da]=!0x0,this['locks'][_0xa475da]||(this['presses'][_0xa475da]=!0x0,this['locks'][_0xa475da]=!0x0),_0x547bee['stopPropagation'](),_0x547bee['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x5202b9){
var _0x454d6f=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x370af8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x370af8=ig['system']['canvas']['getBoundingClientRect']()),_0x5202b9=_0x5202b9['touches']?_0x5202b9['touches'][0x0]:_0x5202b9,this['mouse']['x']=(_0x5202b9['clientX']-_0x370af8['left'])/_0x454d6f,this['mouse']['y']=(_0x5202b9['clientY']-_0x370af8['top'])/_0x454d6f;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3e74e0){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x80d57){
var _0x5ba8d8=_0x80d57['target']['tagName'];
if(!('INPUT'==_0x5ba8d8||'TEXTAREA'==_0x5ba8d8)){
if(_0x5ba8d8=this['bindings']['keyup'==_0x80d57['type']?_0x80d57['keyCode']:0x2==_0x80d57['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
if(this['delayedKeyup'][_0x5ba8d8]=!0x0,_0x80d57['stopPropagation'](),_0x80d57['preventDefault'](),ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x359b45){

}
}
},'clearState':function(_0x2f2773){
this['actions'][_0x2f2773]=!0x1;

},'clearAllState':function(){
for(var _0x2a96e7 in this['actions'])this['clearState'](_0x2a96e7);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.steering-wheel')['defines'](function(){
ig['WHEELKEY']={
'AXIS0':0x0,'AXIS1':0x1,'AXIS2':0x2,'AXIS3':0x3,'AXIS4':0x4,'AXIS5':0x5,'AXIS6':0x6,'AXIS7':0x7,'AXIS8':0x8,'AXIS9':0x9,'B0':0x0,'B1':0x1,'B2':0x2,'B3':0x3,'B4':0x4,'B5':0x5,'B6':0x6,'B7':0x7,'B8':0x8,'B9':0x9,'B10':0xa,'B11':0xb,'B12':0xc
},ig['SteeringWheelInput']=ig['Class']['extend']({
'isInit':!0x1,'isSupported':!0x1,'list':[],'bindings':{

},'states':{

},'presses':{

},'releases':{

},'downLocks':{

},'upLocks':{

},'steering':0x0,'brake':0x1,'accelerator':0x1,'steeringIndex':-0x1,'start':function(){
this['isInit']||(this['isInit']=!0x0,this['gamePadConnected']=this['gamePadConnected']['bind'](this),this['gamePadDisconnected']=this['gamePadDisconnected']['bind'](this),window['addEventListener']('gamepadconnected',this['gamePadConnected']),window['addEventListener']('gamepaddisconnected',this['gamePadDisconnected']));

},'gamePadConnected':function(){
console['log']('A\x20gamepad\x20connected:');
var _0x44a9c1=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x44a9c1&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
var _0x11a74c=this['findSteeringWheelIndex'](this['list']);
this['isSupported']=_0x44a9c1&&0x0<=_0x11a74c;

},'gamePadDisconnected':function(){
console['log']('A\x20gamepad\x20disconnected:'),this['isSupported']=!0x1;

},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x293b3b){
return'object'==typeof _0x293b3b?_0x293b3b['pressed']:0x1==_0x293b3b;

},'buttonDown':function(_0x49202c){
console['log'](_0x49202c);
if(_0x49202c=this['bindings'][_0x49202c])this['states'][_0x49202c]=!0x0,this['downLocks'][_0x49202c]||(this['presses'][_0x49202c]=!0x0,this['downLocks'][_0x49202c]=!0x0);

},'buttonUp':function(_0x80a89d){
if((_0x80a89d=this['bindings'][_0x80a89d])&&this['downLocks'][_0x80a89d]&&!this['upLocks'][_0x80a89d])this['states'][_0x80a89d]=!0x1,this['releases'][_0x80a89d]=!0x0,this['upLocks'][_0x80a89d]=!0x0;

},'clearPressed':function(){
for(var _0x1f106e in this['releases'])this['states'][_0x1f106e]=!0x1,this['downLocks'][_0x1f106e]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x206300,_0x5afbe3){
this['bindings'][_0x206300]=_0x5afbe3;

},'unbind':function(_0x58135d){
this['releases'][this['bindings'][_0x58135d]]=!0x0,this['bindings'][_0x58135d]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x17d83a){
return this['states'][_0x17d83a];

},'pressed':function(_0x41a97d){
return this['presses'][_0x41a97d];

},'released':function(_0x5bcb6a){
return this['releases'][_0x5bcb6a];

},'clamp':function(_0xfd749c,_0x4a0e55,_0xc07d97){
return _0xfd749c<_0x4a0e55?_0x4a0e55:_0xfd749c>_0xc07d97?_0xc07d97:_0xfd749c;

},'findSteeringWheelIndex':function(_0x345703){
for(var _0x586ad5=-0x1,_0x48d5ab=0x0;
_0x48d5ab<_0x345703['length'];
_0x48d5ab++)if(_0x345703[_0x48d5ab]&&'standard'!==_0x345703[_0x48d5ab]['mapping']){
_0x586ad5=_0x48d5ab;
break;

}return _0x586ad5;

},'poll':function(){
if(this['isSupported']&&(this['accelerator']=this['steering']=this['brake']=0x0,this['list']=navigator['getGamepads'](),!(0x0>this['steeringIndex']&&(this['steeringIndex']=this['findSteeringWheelIndex'](this['list']),0x0>this['steeringIndex'])))){
for(var _0x4c8242 in this['bindings']){
var _0x23ee19=this['list'][this['steeringIndex']];
_0x23ee19&&_0x23ee19['buttons']&&(this['buttonPressed'](_0x23ee19['buttons'][_0x4c8242])?this['buttonDown'](_0x4c8242):this['buttonUp'](_0x4c8242));

}_0x23ee19=this['list'][this['steeringIndex']],_0x4c8242=_0x23ee19['axes'][ig['WHEELKEY']['AXIS0']];
var _0x5c3794=_0x23ee19['axes'][ig['WHEELKEY']['AXIS1']];
this['accelerator']=_0x23ee19['axes'][ig['WHEELKEY']['AXIS5']],this['steering']=_0x4c8242,this['brake']=_0x5c3794,this['accelerator']=this['clamp'](this['accelerator'],-0x1,0x1),this['steering']=this['clamp'](this['steering'],-0x1,0x1),this['brake']=this['clamp'](this['brake'],-0x1,0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x4b73f0,_0x41640b){
this['x']=_0x4b73f0||0x0,this['y']=_0x41640b||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x206540){
return typeof _0x206540===this['valType']&&(this['y']=_0x206540),this['y'];

},'col':function(_0x405ead){
return typeof _0x405ead===this['valType']&&(this['x']=_0x405ead),this['x'];

},'add':function(_0x36476c){
return _0x36476c instanceof Vector2?(this['x']+=_0x36476c['x'],this['y']+=_0x36476c['y']):(this['x']+=_0x36476c,this['y']+=_0x36476c),this;

},'sub':function(_0x1fde2d){
return _0x1fde2d instanceof Vector2?(this['x']-=_0x1fde2d['x'],this['y']-=_0x1fde2d['y']):(this['x']-=_0x1fde2d,this['y']-=_0x1fde2d),this;

},'mul':function(_0x46c355){
return _0x46c355 instanceof Vector2?(this['x']*=_0x46c355['x'],this['y']*=_0x46c355['y']):(this['x']*=_0x46c355,this['y']*=_0x46c355),this;

},'div':function(_0x11d682){
return _0x11d682 instanceof Vector2?(0x0!=_0x11d682['x']&&(this['x']/=_0x11d682['x']),0x0!=_0x11d682['y']&&(this['y']/=_0x11d682['y'])):0x0!=_0x11d682&&(this['x']/=_0x11d682,this['y']/=_0x11d682),this;

},'equals':function(_0x5a52d9){
return this['x']==_0x5a52d9['x']&&this['y']==_0x5a52d9['y'];

},'dot':function(_0x48e9b3){
return this['x']*_0x48e9b3['x']+this['y']*_0x48e9b3['y'];

},'cross':function(_0x1db636){
return this['x']*_0x1db636['y']-this['y']*_0x1db636['x'];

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

},'angleTo':function(_0xae4143){
return Math['acos'](this['dot'](_0xae4143)/(this['length']()*_0xae4143['length']()));

},'toArray':function(_0x3450e7){
return[this['x'],this['y']]['slice'](0x0,_0x3450e7||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x421a58,_0x4da7cd){
return this['x']=_0x421a58,this['y']=_0x4da7cd,this;

},'unit':function(){
var _0x597f8e=this['length']();
if(0x0<_0x597f8e)return new Vector2(this['x']/_0x597f8e,this['y']/_0x597f8e);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x353fce=this['x'];
return this['x']=-this['y'],this['y']=_0x353fce,this;

},'turnLeft':function(){
var _0x4e5e83=this['x'];
return this['x']=this['y'],this['y']=-_0x4e5e83,this;

},'rotate':function(_0x8b8e8d){
var _0x21481a=this['clone']();
return this['x']=_0x21481a['x']*Math['cos'](_0x8b8e8d)-_0x21481a['y']*Math['sin'](_0x8b8e8d),this['y']=_0x21481a['x']*Math['sin'](_0x8b8e8d)+_0x21481a['y']*Math['cos'](_0x8b8e8d),this;

}
},Vector2['negative']=function(_0x21bbab){
return new Vector2(-_0x21bbab['x'],-_0x21bbab['y']);

},Vector2['add']=function(_0x3f7df5,_0x5e062d){
return _0x5e062d instanceof Vector2?new Vector2(_0x3f7df5['x']+_0x5e062d['x'],_0x3f7df5['y']+_0x5e062d['y']):new Vector2(_0x3f7df5['x']+v,_0x3f7df5['y']+v);

},Vector2['subtract']=function(_0x12218c,_0x584fd7){
return _0x584fd7 instanceof Vector2?new Vector2(_0x12218c['x']-_0x584fd7['x'],_0x12218c['y']-_0x584fd7['y']):new Vector2(_0x12218c['x']-v,_0x12218c['y']-v);

},Vector2['multiply']=function(_0x174c01,_0x2a036d){
return _0x2a036d instanceof Vector2?new Vector2(_0x174c01['x']*_0x2a036d['x'],_0x174c01['y']*_0x2a036d['y']):new Vector2(_0x174c01['x']*v,_0x174c01['y']*v);

},Vector2['divide']=function(_0xc96813,_0x808473){
return _0x808473 instanceof Vector2?new Vector2(_0xc96813['x']/_0x808473['x'],_0xc96813['y']/_0x808473['y']):new Vector2(_0xc96813['x']/v,_0xc96813['y']/v);

},Vector2['equals']=function(_0x1ab4b5,_0x262ec5){
return _0x1ab4b5['x']==_0x262ec5['x']&&_0x1ab4b5['y']==_0x262ec5['y'];

},Vector2['dot']=function(_0xe584f5,_0x108ed2){
return _0xe584f5['x']*_0x108ed2['x']+_0xe584f5['y']*_0x108ed2['y'];

},Vector2['cross']=function(_0xac4c12,_0xd8a46e){
return _0xac4c12['x']*_0xd8a46e['y']-_0xac4c12['y']*_0xd8a46e['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x843c32,_0x974d70,_0xf81f5f,_0x409348){
this['r']=_0x843c32||0x0,this['g']=_0x974d70||0x0,this['b']=_0xf81f5f||0x0,this['a']=_0x409348||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0xa9d2bc=this['r']['toString'](0x10),_0x101c7e=this['g']['toString'](0x10),_0x506ffd=this['b']['toString'](0x10);
0x2>_0xa9d2bc['length'];
)_0xa9d2bc='0'+_0xa9d2bc;
for(;
0x2>_0x101c7e['length'];
)_0x101c7e='0'+_0x101c7e;
for(;
0x2>_0x506ffd['length'];
)_0x506ffd='0'+_0x506ffd;
return'#'+_0xa9d2bc+_0x101c7e+_0x506ffd;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'mk-stencilsans-black','source':'media/fonts/mk-stencilsans-black'
},{
'name':'noir-pro-bold','source':'media/fonts/noir-pro-bold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x2371f2=document['createElement']('style');
_0x2371f2['type']='text/css';
for(var _0x21a9fb='',_0x9f9a26=0x0;
_0x9f9a26<this['fonts']['length'];
_0x9f9a26++)var _0x148517=this['fonts'][_0x9f9a26],_0x21a9fb=_0x21a9fb+('@font-face\x20{
font-family:\x20\x27'+_0x148517['name']+'\x27;
src:\x20url(\x27'+_0x148517['source']+'.eot\x27);
src:\x20url(\x27'+_0x148517['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x148517['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x148517['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x148517['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x148517['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x2371f2['appendChild'](document['createTextNode'](_0x21a9fb)),document['head']['appendChild'](_0x2371f2);

}
},'isValid':function(){
for(var _0x335170=0x0;
_0x335170<this['fonts']['length'];
_0x335170++)if(!this['_isValidName'](this['fonts'][_0x335170]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x355e75){
return-0x1==_0x355e75['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5b5bd1,_0xbf918){
this['onload']=_0x5b5bd1,this['onerror']=_0xbf918;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x17a917=[],_0x223cd9=0x0;
_0x223cd9<this['fontInfo']['fonts']['length'];
_0x223cd9++){
var _0x679fe6=new FontFaceObserver(this['fontInfo']['fonts'][_0x223cd9]['name']);
_0x17a917['push'](_0x679fe6['load']());

}Promise['all'](_0x17a917)['then'](this['onload'])['catch'](this['onerror']);

}
}),ig['Loader']['inject']({
'parentLoad':!0x1,'load':function(){
this['parentLoad']=this['parent'],new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this))['load']();

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(){
console['error']('Font\x20is\x20not\x20loaded'),this['parentLoad']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x22f06f,_0x4694bd,_0x1e3947,_0x4263e0){
if(this['JQUERYAVAILABLE'])_0x22f06f['on'](_0x4694bd,_0x1e3947);
else _0x22f06f['addEventListener'](_0x4694bd,_0x1e3947,_0x4263e0);

},'create':function(_0x12f254){
return this['JQUERYAVAILABLE']?$('<'+_0x12f254+'>'):ig['$new'](_0x12f254);

},'getElementByClass':function(_0x45189f){
return this['JQUERYAVAILABLE']?$('.'+_0x45189f):document['getElementsByClassName'](_0x45189f);

},'getElementById':function(_0x5edb02){
return this['JQUERYAVAILABLE']?0x0<$(_0x5edb02)['length']?$(_0x5edb02):null:ig['$'](_0x5edb02);

},'appendChild':function(_0x5bd14e,_0x2dba72){
this['JQUERYAVAILABLE']?_0x5bd14e['append'](_0x2dba72):_0x5bd14e['appendChild'](_0x2dba72);

},'appendToBody':function(_0x4cc29c){
this['JQUERYAVAILABLE']?$('body')['append'](_0x4cc29c):document['body']['appendChild'](_0x4cc29c);

},'resize':function(_0x2b7d9a,_0xaf2ace,_0x2841c5){
if(this['JQUERYAVAILABLE'])_0x2b7d9a['width'](_0xaf2ace['toFixed'](0x2)),_0x2b7d9a['height'](_0x2841c5['toFixed'](0x2));
else{
var _0x4de36e=_0x2b7d9a['style']['visibility'];
_0xaf2ace='width:'+_0xaf2ace['toFixed'](0x2)+'px;
\x20height:'+_0x2841c5['toFixed'](0x2)+'px;
',this['attr'](_0x2b7d9a,'style',_0xaf2ace),_0x2b7d9a['style']['visibility']=_0x4de36e;

}
},'resizeOffsetLeft':function(_0x30afb8,_0x38f519,_0x5396ef,_0x4f42a6){
if(this['JQUERYAVAILABLE'])_0x30afb8['width'](_0x38f519['toFixed'](0x2)),_0x30afb8['height'](_0x5396ef['toFixed'](0x2)),_0x30afb8['css']('left',_0x4f42a6);
else{
var _0x18580d=_0x30afb8['style']['visibility'];
_0x38f519='width:'+_0x38f519['toFixed'](0x2)+'px;
\x20height:'+_0x5396ef['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4f42a6['toFixed'](0x2)+'px;
',this['attr'](_0x30afb8,'style',_0x38f519),_0x30afb8['style']['visibility']=_0x18580d;

}
},'resizeOffset':function(_0x30ffcc,_0x228132,_0x4f2c00,_0x4d355c,_0x1c526d){
if(this['JQUERYAVAILABLE'])_0x30ffcc['width'](_0x228132['toFixed'](0x2)),_0x30ffcc['height'](_0x4f2c00['toFixed'](0x2)),_0x30ffcc['css']('left',_0x4d355c),_0x30ffcc['css']('top',_0x1c526d);
else{
var _0x544d79=_0x30ffcc['style']['visibility'];
_0x228132='width:'+_0x228132['toFixed'](0x2)+'px;
\x20height:'+_0x4f2c00['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4d355c['toFixed'](0x2)+'px;
\x20top:\x20'+_0x1c526d['toFixed'](0x2)+'px;
',this['attr'](_0x30ffcc,'style',_0x228132),_0x30ffcc['style']['visibility']=_0x544d79;

}
},'css':function(_0x453536,_0x5d8899){
if(this['JQUERYAVAILABLE'])_0x453536['css'](_0x5d8899);
else{
var _0x30835c='',_0x53eb3c;
for(_0x53eb3c in _0x5d8899)_0x30835c+=_0x53eb3c+':'+_0x5d8899[_0x53eb3c]+';
';
this['attr'](_0x453536,'style',_0x30835c);

}
},'getOffsets':function(_0x1c17dd){
return this['JQUERYAVAILABLE']?(_0x1c17dd=_0x1c17dd['offset'](),{
'left':_0x1c17dd['left'],'top':_0x1c17dd['top']
}):{
'left':_0x1c17dd['offsetLeft'],'top':_0x1c17dd['offsetTop']
};

},'attr':function(_0x1331d1,_0x5a3010,_0x348f7f){
if('undefined'===typeof _0x348f7f)return this['JQUERYAVAILABLE']?_0x1331d1['attr'](_0x5a3010):_0x1331d1['getAttribute'](_0x5a3010);
this['JQUERYAVAILABLE']?_0x1331d1['attr'](_0x5a3010,_0x348f7f):_0x1331d1['setAttribute'](_0x5a3010,_0x348f7f);

},'show':function(_0x4745ca){
_0x4745ca&&'undefined'!==typeof _0x4745ca&&(this['JQUERYAVAILABLE']?(_0x4745ca['show'](),_0x4745ca['css']('visibility','visible')):_0x4745ca&&(_0x4745ca['style']?_0x4745ca['style']['visibility']='visible':_0x4745ca[0x0]&&(_0x4745ca[0x0]['style']['visibility']='visible')));

},'hide':function(_0x47c835){
_0x47c835&&'undefined'!==typeof _0x47c835&&(this['JQUERYAVAILABLE']?(_0x47c835['hide'](),_0x47c835['css']('visibility','hidden')):_0x47c835&&(_0x47c835['style']?_0x47c835['style']['visibility']='hidden':_0x47c835[0x0]&&(_0x47c835[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x899dec){
for(var _0x5107b9=window['location']['search']['substring'](0x1)['split']('&'),_0x39b16f=0x0;
_0x39b16f<_0x5107b9['length'];
_0x39b16f++){
var _0x4ebc2e=_0x5107b9[_0x39b16f]['match'](/([^=]+?)=(.+)/);
if(_0x4ebc2e&&decodeURIComponent(_0x4ebc2e[0x1])==_0x899dec)return decodeURIComponent(_0x4ebc2e[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x1def8b=this['getQueryVariable']('device');
if(_0x1def8b)switch(_0x1def8b){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1916a8=this['getQueryVariable']('force-rotate');
if(_0x1916a8)switch(_0x1916a8){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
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
},'init':function(_0x1e114c){
this['domHandler']=_0x1e114c;
if('undefined'===typeof _0x1e114c)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x4d05ca=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x4d05ca['x'],this['mobile']['actualSize']['y']/_0x4d05ca['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x46f309=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x46f309=_0x46f309['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x4d05ca['x']*_0x46f309,this['mobile']['actualSize']['y']=_0x4d05ca['y']*_0x46f309,this['scaleRatioMultiplier']['x']=_0x46f309,this['scaleRatioMultiplier']['y']=_0x46f309;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x4d05ca=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x4d05ca['x'],this['desktop']['actualSize']['y']/_0x4d05ca['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x46f309=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x46f309=_0x46f309['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x4d05ca['x']*_0x46f309,this['desktop']['actualSize']['y']=_0x4d05ca['y']*_0x46f309,this['scaleRatioMultiplier']['x']=_0x46f309,this['scaleRatioMultiplier']['y']=_0x46f309);

},'resizeLayers':function(){
for(var _0x4eb8e7=0x0;
_0x4eb8e7<this['coreDivsToResize']['length'];
_0x4eb8e7++){
var _0x1ce944=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4eb8e7]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x2ab0b0=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x5421ee=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2ab0b0&&(_0x2ab0b0=0x0),0x0>_0x5421ee&&(_0x5421ee=0x0),ig['domHandler']['resizeOffset'](_0x1ce944,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2ab0b0,_0x5421ee);
var _0x190827=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1ce944,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x190827=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2ab0b0=Math['min'](_0x190827['x'],_0x190827['y']),_0x190827=this['mobile']['actualResolution']['y']*_0x2ab0b0,_0x48b563=this['mobile']['actualResolution']['x']*_0x2ab0b0,_0x2ab0b0=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x190827/0x2),_0x5421ee=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x48b563/0x2);
0x0>_0x2ab0b0&&(_0x2ab0b0=0x0),0x0>_0x5421ee&&(_0x5421ee=0x0),ig['domHandler']['resizeOffset'](_0x1ce944,Math['floor'](_0x190827),Math['floor'](_0x48b563),_0x2ab0b0,_0x5421ee);

}
}
}else ig['domHandler']['resize'](_0x1ce944,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1ce944,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2ab0b0=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5421ee=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2ab0b0&&(_0x2ab0b0=0x0),0x0>_0x5421ee&&(_0x5421ee=0x0),ig['domHandler']['resizeOffset'](_0x1ce944,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2ab0b0,_0x5421ee));

}for(var _0x398123 in this['adsToResize'])_0x4eb8e7=ig['domHandler']['getElementById']('#'+_0x398123),_0x1ce944=ig['domHandler']['getElementById']('#'+_0x398123+'-Box'),_0x190827=(window['innerWidth']-this['adsToResize'][_0x398123]['box-width'])/0x2+'px',_0x2ab0b0=(window['innerHeight']-this['adsToResize'][_0x398123]['box-height'])/0x2+'px',_0x4eb8e7&&ig['domHandler']['css'](_0x4eb8e7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1ce944&&ig['domHandler']['css'](_0x1ce944,{
'left':_0x190827,'top':_0x2ab0b0
});
_0x4eb8e7=ig['domHandler']['getElementById']('#canvas'),_0x1ce944=ig['domHandler']['getOffsets'](_0x4eb8e7),_0x4eb8e7=_0x1ce944['left'],_0x1ce944=_0x1ce944['top'],_0x190827=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x398123 in this['dynamicClickableEntityDivs']){
_0x2ab0b0=ig['domHandler']['getElementById']('#'+_0x398123);
if(ig['ua']['mobile']){
var _0x48b563=this['dynamicClickableEntityDivs'][_0x398123]['entity_pos_x'],_0x2a5238=this['dynamicClickableEntityDivs'][_0x398123]['entity_pos_y'],_0x2d9ffc=this['dynamicClickableEntityDivs'][_0x398123]['width'],_0x5421ee=this['dynamicClickableEntityDivs'][_0x398123]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x48b563=Math['floor'](_0x4eb8e7+_0x48b563*this['scaleRatioMultiplier']['x'])+'px',_0x2a5238=Math['floor'](_0x1ce944+_0x2a5238*this['scaleRatioMultiplier']['y'])+'px',_0x2d9ffc=Math['floor'](_0x2d9ffc*this['scaleRatioMultiplier']['x'])+'px',_0x5421ee=Math['floor'](_0x5421ee*this['scaleRatioMultiplier']['y'])+'px'):(_0x48b563=Math['floor'](_0x48b563*this['sizeRatio']['x'])+'px',_0x2a5238=Math['floor'](_0x2a5238*this['sizeRatio']['y'])+'px',_0x2d9ffc=Math['floor'](_0x2d9ffc*this['sizeRatio']['x'])+'px',_0x5421ee=Math['floor'](_0x5421ee*this['sizeRatio']['y'])+'px');

}else _0x48b563=this['dynamicClickableEntityDivs'][_0x398123]['entity_pos_x'],_0x2a5238=this['dynamicClickableEntityDivs'][_0x398123]['entity_pos_y'],_0x2d9ffc=this['dynamicClickableEntityDivs'][_0x398123]['width'],_0x5421ee=this['dynamicClickableEntityDivs'][_0x398123]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x48b563=Math['floor'](_0x48b563*this['sizeRatio']['x'])+'px',_0x2a5238=Math['floor'](_0x2a5238*this['sizeRatio']['y'])+'px',_0x2d9ffc=Math['floor'](_0x2d9ffc*this['sizeRatio']['x'])+'px',_0x5421ee=Math['floor'](_0x5421ee*this['sizeRatio']['y'])+'px'):(_0x48b563=Math['floor'](_0x4eb8e7+_0x48b563*this['scaleRatioMultiplier']['x'])+'px',_0x2a5238=Math['floor'](_0x1ce944+_0x2a5238*this['scaleRatioMultiplier']['y'])+'px',_0x2d9ffc=Math['floor'](_0x2d9ffc*this['scaleRatioMultiplier']['x'])+'px',_0x5421ee=Math['floor'](_0x5421ee*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2ab0b0,{
'float':'left','position':'absolute','left':_0x48b563,'top':_0x2a5238,'width':_0x2d9ffc,'height':_0x5421ee,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x398123]['font-size']&&ig['domHandler']['css'](_0x2ab0b0,{
'font-size':this['dynamicClickableEntityDivs'][_0x398123]['font-size']*_0x190827+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x49b915=!0x1,_0x49b915=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x4999a6=this['domHandler']['getElementById']('#orientate'),_0x5bc05e=this['domHandler']['getElementById']('#game');
_0x49b915?(this['domHandler']['show'](_0x4999a6),this['domHandler']['hide'](_0x5bc05e),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x5bc05e),this['domHandler']['hide'](_0x4999a6),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x38b89b in this['adsToResize']){
var _0x403758=ig['domHandler']['getElementById']('#'+_0x38b89b),_0x2ff1d3=ig['domHandler']['getElementById']('#'+_0x38b89b+'-Box'),_0x2a9a2a=(window['innerWidth']-this['adsToResize'][_0x38b89b]['box-width'])/0x2+'px',_0x3cf694=(window['innerHeight']-this['adsToResize'][_0x38b89b]['box-height'])/0x2+'px';
_0x403758&&ig['domHandler']['css'](_0x403758,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2ff1d3&&ig['domHandler']['css'](_0x2ff1d3,{
'left':_0x2a9a2a,'top':_0x3cf694
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x1bb932){
return _0x1bb932['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x199e7c){
return _0x199e7c['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x3a9554){
return _0x3a9554['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x1103de){
window['scrollTo'](0x0,0x1),_0x1103de['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x36863b=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x24402b='ontouchstart'in document['documentElement'];
if(_0x36863b&&_0x24402b){
var _0x7cfdb=_0x36863b=!0x1,_0x17f156=0x0,_0x3cff2e=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x36863b=!0x0);

}catch(_0x303baf){

}try{
if(_0x36863b)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xa0ed6){

}_0x36863b=document['head']||document['body'],_0x24402b=document['createElement']('style'),_0x24402b['type']='text/css',_0x24402b['styleSheet']?_0x24402b['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x24402b['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x36863b['appendChild'](_0x24402b);
try{
addEventListener('test',null,{
get 'passive'(){
_0x7cfdb=!0x0;

}
});

}catch(_0x442fee){

}document['addEventListener']('touchstart',function(_0x1672a8){
0x1===_0x1672a8['touches']['length']&&(_0x17f156=_0x1672a8['touches'][0x0]['clientY'],_0x3cff2e=0x0===window['pageYOffset']);

},!!_0x7cfdb&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x3b6b45){
var _0x20565d;
if(_0x20565d=_0x3cff2e){
_0x3cff2e=!0x1,_0x20565d=_0x3b6b45['touches'][0x0]['clientY'];
var _0x3efc4f=_0x20565d-_0x17f156;
_0x20565d=(_0x17f156=_0x20565d,0x0<_0x3efc4f);

}if(_0x20565d)return _0x3b6b45['preventDefault']();

},!!_0x7cfdb&&{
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
},'run':function(_0x3dd295,_0x2fce78){
if(this['apiAvailable'][_0x3dd295])this['apiAvailable'][_0x3dd295](_0x2fce78);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x5e6f19){
this['debug']&&console['log']('play\x20sound\x20',_0x5e6f19);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0xee845f){
this['debug']&&console['log']('mute'),'undefined'===typeof _0xee845f?this['stayMuteFlag']=!0x0:_0xee845f&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x29828c){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x29828c?this['stayMuteFlag']=!0x1:_0x29828c&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x31fedd,_0x3c959e){
this['parent'](_0x31fedd,_0x3c959e);
for(var _0x7a1fa1 in _0x31fedd)this['soundList'][_0x7a1fa1]=_0x7a1fa1,ig['music']['add'](_0x31fedd[_0x7a1fa1]['path']+'.*',_0x7a1fa1);
_0x3c959e&&_0x3c959e['loop']&&(ig['music']['loop']=_0x3c959e['loop']);

},'play':function(_0x49c81b){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x49c81b?ig['music']['play'](_0x49c81b):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x115a36){
console['log']('impactmusic:',_0x115a36),ig['music']['volume']=0x0>_0x115a36?0x0:isNaN(_0x115a36)?0x1:0x1<_0x115a36?0x1:_0x115a36;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5d46b0){
this['parent'](_0x5d46b0),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x1c27c7){
this['parent'](_0x1c27c7),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3d19dc,_0x1922fb){
this['parent'](_0x3d19dc,_0x1922fb);
for(var _0x31762f in _0x3d19dc){
var _0x9d6d98=new ig['Sound'](_0x3d19dc[_0x31762f]['path']+'.*');
this['soundList'][_0x31762f]=_0x9d6d98;

}
},'play':function(_0x32b07d){
this['stayMuteFlag']||('object'===typeof _0x32b07d?(console['log'](_0x32b07d+'\x20exists'),_0x32b07d['play']()):'string'===typeof _0x32b07d&&this['soundList'][_0x32b07d]['play']());

},'stop':function(_0x27e631){
this['parent'](_0x27e631),_0x27e631['stop']();

},'volume':function(_0xa488b0){
ig['soundManager']['volume']=0x0>_0xa488b0?0x0:isNaN(_0xa488b0)?0x1:0x1<_0xa488b0?0x1:_0xa488b0;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x25be53){
this['parent'](_0x25be53),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x29a2ad){
this['parent'](_0x29a2ad),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x229bd6,_0x5610ae){
this['parent'](_0x229bd6,_0x5610ae);
for(var _0x5eee44 in _0x229bd6){
var _0x408694=_0x229bd6[_0x5eee44]['path'],_0x408694=new Howl({
'src':[_0x408694+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x408694+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x5eee44]=_0x408694;

}
},'play':function(_0x5bfcf0){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x5bfcf0?_0x5bfcf0['play']():'string'===typeof _0x5bfcf0&&this['soundList'][_0x5bfcf0]['play']());

},'stop':function(_0x46b81d){
this['parent'](_0x46b81d),'object'===typeof _0x46b81d?_0x46b81d['stop']():'string'===typeof _0x46b81d&&this['soundList'][_0x46b81d]['stop']();

},'volume':function(_0xbda192){
for(var _0x285034 in this['soundList']){
if(0x0>_0xbda192){
this['soundList'][_0x285034]['volume'](0x0);
break;

}isNaN(_0xbda192)?this['soundList'][_0x285034]['volume'](0x1):0x1<_0xbda192?this['soundList'][_0x285034]['volume'](0x1):this['soundList'][_0x285034]['volume'](_0xbda192);

}
},'getVolume':function(){
for(var _0x3b7a79 in this['soundList'])return this['soundList'][_0x3b7a79]['volume']();

},'mute':function(_0x597c13){
this['parent'](_0x597c13),Howler['mute'](!0x0);

},'unmute':function(_0x5eff2c){
this['parent'](_0x5eff2c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xde75f1,_0x32fde5){
this['parent'](_0xde75f1,_0x32fde5);
for(var _0x54d1a8 in _0xde75f1){
var _0x24e22f=_0xde75f1[_0x54d1a8]['path'],_0x24e22f=new Howl({
'src':[_0x24e22f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x24e22f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x54d1a8]=_0x24e22f;

}
},'play':function(_0x3707d6){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x3707d6)this['bgmPlaying']=!0x0,_0x3707d6['play']();
else{
if('string'===typeof _0x3707d6)this['bgmPlaying']=!0x0,this['soundList'][_0x3707d6]['play']();
else for(var _0x2db82f in this['soundList']){
this['soundList'][_0x2db82f]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x4a1a58){
this['parent'](_0x4a1a58);
if(this['bgmPlaying']){
for(var _0x4856c0 in this['soundList'])this['soundList'][_0x4856c0]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x2bb93b){
console['log']('howler',_0x2bb93b);
for(var _0x2276de in this['soundList']){
if(0x0>_0x2bb93b){
this['soundList'][_0x2276de]['volume'](0x0);
break;

}isNaN(_0x2bb93b)?this['soundList'][_0x2276de]['volume'](0x1):0x1<_0x2bb93b?this['soundList'][_0x2276de]['volume'](0x1):this['soundList'][_0x2276de]['volume'](_0x2bb93b);

}
},'getVolume':function(){
for(var _0x529afb in this['soundList'])return this['soundList'][_0x529afb]['volume']();

},'mute':function(_0x5d15fe){
this['parent'](_0x5d15fe),Howler['mute'](!0x0);

},'unmute':function(_0x2951e3){
this['parent'](_0x2951e3),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2f81d2,_0x466779){
this['parent'](_0x2f81d2,_0x466779);
for(var _0x3e955e in _0x2f81d2){
this['soundList'][_0x3e955e]=_0x3e955e;
var _0x14f8ed=_0x2f81d2[_0x3e955e]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x14f8ed+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x14f8ed+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2f81d2[_0x3e955e]['startMp3'],'end':_0x2f81d2[_0x3e955e]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1da833){
console['log']('jukebox:',_0x1da833),0x0>=_0x1da833?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1da833)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1da833?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1da833);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x298e3f){
this['parent'](_0x298e3f),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x296350){
this['parent'](_0x296350),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1caa88){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x23f51e){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x238bce){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1caa88));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1caa88,this['initWebAudio'](_0x1caa88));

},'initWebAudio':function(_0x24d40d){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x9d772d='start',_0x360202='stop',_0x2f8935=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2f8935['start']&&(_0x9d772d='noteOn'),this['webaudio']['compatibility']['start']=_0x9d772d,'function'!==typeof _0x2f8935['stop']&&(_0x360202='noteOff'),this['webaudio']['compatibility']['stop']=_0x360202;
for(var _0x1286e0 in _0x24d40d){
this['soundList'][_0x1286e0]=_0x1286e0;
var _0x360202=_0x24d40d[_0x1286e0]['path'],_0x9d772d=_0x360202+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x21ff6b=_0x360202+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x21ff6b=_0x9d772d):(_0x360202=navigator['userAgent']['toLowerCase'](),-0x1!=_0x360202['indexOf']('safari')&&-0x1>=_0x360202['indexOf']('chrome')&&(_0x21ff6b=_0x9d772d),_0x360202['indexOf']('win64')&&(_0x21ff6b=_0x9d772d));
var _0x4247ad=new XMLHttpRequest();
_0x4247ad['open']('GET',_0x21ff6b,!0x0),_0x4247ad['responseType']='arraybuffer',_0x4247ad['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4247ad['response'],function(_0x4b66b5){
this['webaudio']['buffer']=_0x4b66b5,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x21ff6b+'\x22.');

});

}['bind'](this),_0x4247ad['send']();
if(0x4==_0x4247ad['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x30223f){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x24d40d));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x326b96=function(){
var _0x5f65f4=webaudio['context'],_0x47cb96=_0x5f65f4['createBuffer'](0x1,0x1,0x5622),_0x1450a8=_0x5f65f4['createBufferSource']();
_0x1450a8['buffer']=_0x47cb96,_0x1450a8['connect'](_0x5f65f4['destination']),'undefined'===typeof _0x1450a8['start']?_0x1450a8['noteOn'](0x0):_0x1450a8['start'](0x0),setTimeout(function(){
(_0x1450a8['playbackState']===_0x1450a8['PLAYING_STATE']||_0x1450a8['playbackState']===_0x1450a8['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x326b96,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x326b96,!0x1);

}
},'initHTML5Audio':function(_0x3d7b72){
if(this['useHTML5Audio']&&this['audio']){
var _0x5bca70=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x5bca70['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x5bca70['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5bca70['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5bca70['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5bca70['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x5bca70['canPlayType']('audio/x-m4a;
')||_0x5bca70['canPlayType']('audio/m4a;
')||_0x5bca70['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5bca70['canPlayType']('audio/x-mp4;
')||_0x5bca70['canPlayType']('audio/mp4;
')||_0x5bca70['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5bca70['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3b07eb in _0x3d7b72){
this['soundList'][_0x3b07eb]=_0x3b07eb;
var _0x422bcb=_0x3d7b72[_0x3b07eb]['path'],_0x5bca70=_0x422bcb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x422bcb=_0x422bcb+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5cfef8=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x5cfef8=_0x5bca70:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x5cfef8=_0x422bcb);
if(_0x5cfef8){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5cfef8=_0x422bcb):(_0x3d7b72=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3d7b72['indexOf']('safari')&&-0x1>=_0x3d7b72['indexOf']('chrome')&&(_0x5cfef8=_0x422bcb)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x5cfef8,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x5cfef8,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x373008=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x373008,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x373008,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x3473db,_0x25b1c0){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x25b1c0&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4d4019='start',_0x42c365='stop',_0x9523e3=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x9523e3['start']&&(_0x4d4019='noteOn'),this['webaudio']['compatibility']['start']=_0x4d4019,'function'!==typeof _0x9523e3['stop']&&(_0x42c365='noteOff'),this['webaudio']['compatibility']['stop']=_0x42c365,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x4b4c25){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x3473db||isNaN(_0x3473db))_0x3473db=0x0,this['pausedTime']&&(_0x3473db=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x3473db,this['webaudio']['buffer']['duration']-_0x3473db),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x3473db));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x3473db);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x39f052=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x3473db)&&(_0x3473db=0x0,this['pausedTime']&&(_0x3473db=this['pausedTime'])),_0x4d4019=this['_duration']-_0x3473db,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2ed6c9=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x2ed6c9;

}this['play']();

}['bind'](this),0x3e8*_0x4d4019+this['playDelay']),0x4===_0x39f052['readyState']||!_0x39f052['readyState']&&navigator['isCocoonJS'])_0x39f052['readyState']=0x4,_0x39f052['currentTime']=_0x3473db,_0x39f052['muted']=this['muteFlag']||_0x39f052['muted'],_0x39f052['volume']=this['_volume'],setTimeout(function(){
_0x39f052['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x3c795a=function(){
typeof('function'==this['play'])&&(this['play'](),_0x39f052['removeEventListener']('canplaythrough',_0x3c795a,!0x1));

}['bind'](this);
_0x39f052['addEventListener']('canplaythrough',_0x3c795a,!0x1);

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
var _0x333371=this['audio'];
0x4==_0x333371['readyState']&&(this['pausedTime']=_0x333371['currentTime'],_0x333371['currentTime']=0x0,_0x333371['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x56aaba){
if(isNaN(_0x56aaba)||null==_0x56aaba)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x56aaba,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x58f7f5){
this['parent'](_0x58f7f5),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x29995c){
this['parent'](_0x29995c),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'button':{
'path':'media/audio/game/button'
},'buttonSwoosh':{
'path':'media/audio/game/button-swoosh'
},'screenSwoosh':{
'path':'media/audio/game/screen-swoosh'
},'popupSwing':{
'path':'media/audio/game/popup-swing'
},'carLoop':{
'path':'media/audio/game/car-loop'
},'carBump':{
'path':'media/audio/game/car-bump'
},'carBoost':{
'path':'media/audio/game/car-boost'
},'readySetGo':{
'path':'media/audio/game/ready-set-go'
},'rev1':{
'path':'media/audio/game/rev1'
},'rev2':{
'path':'media/audio/game/rev2'
},'rev3':{
'path':'media/audio/game/rev3'
},'rev4':{
'path':'media/audio/game/rev4'
},'finish':{
'path':'media/audio/game/finish'
},'fuel':{
'path':'media/audio/game/fuel'
},'postgame':{
'path':'media/audio/game/postgame'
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

},'muteSFX':function(_0xb264fa){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0xb264fa);

},'muteBGM':function(_0xf4afad){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xf4afad);

},'unmuteSFX':function(_0x1bf879){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1bf879);

},'unmuteBGM':function(_0x29f731){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x29f731);

},'muteAll':function(_0x1bc808){
this['muteSFX'](_0x1bc808),this['muteBGM'](_0x1bc808);

},'unmuteAll':function(_0x442510){
this['unlockWebAudio'](),this['unmuteSFX'](_0x442510),this['unmuteBGM'](_0x442510);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x556bad;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5a07d9=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5a07d9){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x556bad=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x5d57dd=0.1;
ig['ua']['mobile']&&(_0x5d57dd=0.115,ig['ua']['android']&&(_0x5d57dd=0.45,_0x556bad&&(_0x5d57dd=0.3))),_0x5a07d9['settings']['spritemap']['music']&&(_0x556bad=_0x5a07d9['settings']['spritemap']['music']['end']-_0x5d57dd,_0x5a07d9['getCurrentTime']()>=_0x556bad&&(_0x556bad=_0x5a07d9['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5a07d9['play'](_0x556bad,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5d57dd)):_0x5a07d9['setCurrentTime'](_0x556bad)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x556bad=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x5d57dd=0.1,ig['ua']['mobile']&&(_0x5d57dd=0.115,ig['ua']['android']&&(_0x5d57dd=0.45,_0x556bad&&(_0x5d57dd=0.3))),_0x5a07d9=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5a07d9=0.05),ig['music']['currentTrack']&&(_0x556bad=ig['music']['currentTrack']['duration']-_0x5d57dd,ig['music']['currentTrack']['currentTime']>=_0x556bad&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5a07d9,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5d57dd)):ig['music']['currentTrack']['currentTime']=_0x5a07d9)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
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
this['initVisibilityHandler'](),this['initFocusHandler'](),this['initPageTransitionHandler'](),ig['visibilityHandler']=this;

},'pauseHandler':function(){
ig['game']&&ig['game']['pauseGame'](),ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x145871=null;
return this['browserPrefixes']['forEach'](function(_0xb65d03){
if(this['getHiddenPropertyName'](_0xb65d03)in document)return _0x145871=_0xb65d03;

}['bind'](this)),_0x145871;

},'getHiddenPropertyName':function(_0x7a8f0d){
return _0x7a8f0d?_0x7a8f0d+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x31c020){
return(_0x31c020?_0x31c020:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x561db3){
return _0x561db3?_0x561db3+'VisibilityState':'visibilityState';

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

},'focus':function(_0x435e1e){
window['focus']&&_0x435e1e&&window['focus']();

},'handleDelayedEvent':function(_0x1e09f5){
if(!this['hasView']()||'pause'===_0x1e09f5['type']||'pageHide'===_0x1e09f5['type']||'blur'===_0x1e09f5['type']||'focusout'===_0x1e09f5['type']){
if('blur'===_0x1e09f5['type']||'focusout'===_0x1e09f5['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x1e09f5);

}if('focus'===_0x1e09f5['type']||'focusin'===_0x1e09f5['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x1e09f5);

},'startDelayedEventHandler':function(_0xfdc417){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5d2f0e){
this['handleDelayedEvent'](_0x5d2f0e);

}['bind'](this,_0xfdc417),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xfdc417):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x20c3c2){
this['handleDelayedEvent'](_0x20c3c2);

}['bind'](this,_0xfdc417),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xfdc417):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1189a0){
this['handleDelayedEvent'](_0x1189a0);

}['bind'](this,_0xfdc417),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0xfdc417);

},'onChange':function(_0x333fb2){
this['startDelayedEventHandler'](_0x333fb2);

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

},'isSet':function(_0x388253){
return null!==this['get'](_0x388253);

},'initUnset':function(_0x2f2ba1,_0x32a4f0){
null===this['get'](_0x2f2ba1)&&this['set'](_0x2f2ba1,_0x32a4f0);

},'get':function(_0x539e39){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x539e39));

}catch(_0x54f443){
return window['localStorage']['getItem'](_0x539e39);

}
},'getInt':function(_0x21a7ca){
return~~this['get'](_0x21a7ca);

},'getFloat':function(_0x5b1ff7){
return parseFloat(this['get'](_0x5b1ff7));

},'getBool':function(_0x4a0b84){
return!!this['get'](_0x4a0b84);

},'key':function(_0x33729a){
return this['isCapable']()?window['localStorage']['key'](_0x33729a):null;

},'set':function(_0x2e2f30,_0x360be2){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2e2f30,JSON['stringify'](_0x360be2));

}catch(_0x322b36){
console['log'](_0x322b36);

}
},'setHighest':function(_0x1f5dfd,_0x312809){
_0x312809>this['getFloat'](_0x1f5dfd)&&this['set'](_0x1f5dfd,_0x312809);

},'remove':function(_0x130803){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x130803);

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
for(var _0x5c1ac9 in this['bindings']){
this[_0x5c1ac9]=_0x5c1ac9;
for(var _0x3ccd6b=0x0;
_0x3ccd6b<this['bindings'][_0x5c1ac9]['length'];
_0x3ccd6b++)ig['input']['bind'](this['bindings'][_0x5c1ac9][_0x3ccd6b],_0x5c1ac9);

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
for(var _0x377b67 in this['bindings']){
this[_0x377b67]=_0x377b67;
for(var _0xd005f8=0x0;
_0xd005f8<this['bindings'][_0x377b67]['length'];
_0xd005f8++)ig['input']['bind'](this['bindings'][_0x377b67][_0xd005f8],_0x377b67);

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
var _0x238bd8=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x238bd8&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x238bd8;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x462bdf){
return'object'==typeof _0x462bdf?_0x462bdf['pressed']:0x1==_0x462bdf;

},'buttonDown':function(_0x1c4088){
if(_0x1c4088=this['bindings'][_0x1c4088])this['states'][_0x1c4088]=!0x0,this['downLocks'][_0x1c4088]||(this['presses'][_0x1c4088]=!0x0,this['downLocks'][_0x1c4088]=!0x0);

},'buttonUp':function(_0x5cdd0a){
if((_0x5cdd0a=this['bindings'][_0x5cdd0a])&&this['downLocks'][_0x5cdd0a]&&!this['upLocks'][_0x5cdd0a])this['states'][_0x5cdd0a]=!0x1,this['releases'][_0x5cdd0a]=!0x0,this['upLocks'][_0x5cdd0a]=!0x0;

},'clearPressed':function(){
for(var _0x42c386 in this['releases'])this['states'][_0x42c386]=!0x1,this['downLocks'][_0x42c386]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x269c54,_0x5de161){
this['bindings'][_0x269c54]=_0x5de161;

},'unbind':function(_0x2a0b96){
this['releases'][this['bindings'][_0x2a0b96]]=!0x0,this['bindings'][_0x2a0b96]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x21e6b8){
return this['states'][_0x21e6b8];

},'pressed':function(_0x4788ce){
return this['presses'][_0x4788ce];

},'released':function(_0x45da97){
return this['releases'][_0x45da97];

},'clamp':function(_0x20287a,_0x249d0a,_0x52e0c6){
return _0x20287a<_0x249d0a?_0x249d0a:_0x20287a>_0x52e0c6?_0x52e0c6:_0x20287a;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x3f1b07 in this['bindings']){
for(var _0x24d4db=!0x1,_0x3ec8dc=0x0;
_0x3ec8dc<this['list']['length'];
_0x3ec8dc++){
var _0x5a9dc8=this['list'][_0x3ec8dc];
if(_0x5a9dc8&&_0x5a9dc8['buttons']&&this['buttonPressed'](_0x5a9dc8['buttons'][_0x3f1b07])){
_0x24d4db=!0x0;
break;

}
}_0x24d4db?this['buttonDown'](_0x3f1b07):this['buttonUp'](_0x3f1b07);

}for(_0x3ec8dc=0x0;
_0x3ec8dc<this['list']['length'];
_0x3ec8dc++)if((_0x5a9dc8=this['list'][_0x3ec8dc])&&_0x5a9dc8['axes']){
_0x3f1b07=_0x5a9dc8['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x24d4db=_0x5a9dc8['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0xce7c0c=_0x5a9dc8['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5a9dc8=_0x5a9dc8['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3f1b07)?0x0:_0x3f1b07,this['leftStick']['y']+=isNaN(_0x24d4db)?0x0:_0x24d4db,this['rightStick']['x']+=isNaN(_0xce7c0c)?0x0:_0xce7c0c,this['rightStick']['y']+=isNaN(_0x5a9dc8)?0x0:_0x5a9dc8;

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
for(var _0xc51375 in this['bindings'])for(var _0x81ec=0x0;
_0x81ec<this['bindings'][_0xc51375]['length'];
_0x81ec++)ig['gamepadInput']['bind'](this['bindings'][_0xc51375][_0x81ec],_0xc51375);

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
for(var _0x5dc515=[],_0x42a682=0x0;
_0x42a682<ig['multitouchInput']['touches']['length'];
_0x42a682++){
var _0x11458b=ig['multitouchInput']['touches'][_0x42a682];
_0x5dc515['push']({
'x':_0x11458b['x'],'y':_0x11458b['y']
});

}return _0x5dc515;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x1786d5){
if(ig['ua']['touchDevice']){
var _0xab54c6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5dda9c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xab54c6=ig['system']['scale']*(_0xab54c6/ ig['system']['realWidth']),_0x5dda9c=ig['system']['scale']*(_0x5dda9c/ ig['system']['realHeight']);
if(_0x1786d5['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1786d5['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3b483c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3b483c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3b74cb=0x0;
_0x3b74cb<_0x1786d5['touches']['length'];
_0x3b74cb++){
var _0x11a430=_0x1786d5['touches'][_0x3b74cb];
_0x11a430&&this['touches']['push']({
'x':(_0x11a430['clientX']-_0x3b483c['left'])/_0xab54c6,'y':(_0x11a430['clientY']-_0x3b483c['top'])/_0x5dda9c
});

}
}else this['windowMove'](_0x1786d5);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x33eaeb){

}
},'touchdown':function(_0x5751d1){
var _0x120608=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3a8bb5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x120608=ig['system']['scale']*(_0x120608/ ig['system']['realWidth']),_0x3a8bb5=ig['system']['scale']*(_0x3a8bb5/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x5751d1);
else{
if(ig['ua']['touchDevice']&&_0x5751d1['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x5751d1['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x376773={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x376773=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4b50e4=0x0;
_0x4b50e4<_0x5751d1['touches']['length'];
_0x4b50e4++){
var _0x25c8f6=_0x5751d1['touches'][_0x4b50e4];
_0x25c8f6&&this['touches']['push']({
'x':(_0x25c8f6['clientX']-_0x376773['left'])/_0x120608,'y':(_0x25c8f6['clientY']-_0x376773['top'])/_0x3a8bb5
});

}
}
}
},'touchup':function(_0x112752){
var _0x476458=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x476458=ig['system']['scale']*(_0x476458/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x112752);
else{
this['lastEventUp']=_0x112752;
var _0x4975d7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4975d7=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x112752=(_0x112752['changedTouches'][0x0]['clientX']-_0x4975d7['left'])/_0x476458;
for(_0x476458=0x0;
_0x476458<this['touches']['length'];
_0x476458++)this['touches'][_0x476458]['x']>=_0x112752-0x28&&this['touches'][_0x476458]['x']<=_0x112752+0x28&&this['touches']['splice'](_0x476458,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x7fffa8){

}
},'windowKeyDown':function(_0x29cd09){
var _0x5af84f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1c940d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5af84f=ig['system']['scale']*(_0x5af84f/ ig['system']['realWidth']),_0x1c940d=ig['system']['scale']*(_0x1c940d/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5cdeb5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5cdeb5=ig['system']['canvas']['getBoundingClientRect']()),_0x29cd09=_0x29cd09['changedTouches']?_0x29cd09['changedTouches']:[_0x29cd09];
for(var _0x5760a5=0x0;
_0x5760a5<_0x29cd09['length'];
++_0x5760a5){
for(var _0x5e6f13=_0x29cd09[_0x5760a5],_0x53ebc0='undefined'!=typeof _0x5e6f13['identifier']?_0x5e6f13['identifier']:'undefined'!=typeof _0x5e6f13['pointerId']?_0x5e6f13['pointerId']:0x1,_0x58bd3a=(_0x5e6f13['clientX']-_0x5cdeb5['left'])/_0x5af84f,_0x5e6f13=(_0x5e6f13['clientY']-_0x5cdeb5['top'])/_0x1c940d,_0x288b29=0x0;
_0x288b29<this['touches']['length'];
++_0x288b29)this['touches'][_0x288b29]['identifier']==_0x53ebc0&&this['touches']['splice'](_0x288b29,0x1);
this['touches']['push']({
'x':_0x58bd3a,'y':_0x5e6f13,'identifier':_0x53ebc0
});

}for(_0x5af84f=0x0;
_0x5af84f<this['touches']['length'];
_0x5af84f++);

}
},'windowKeyUp':function(_0x3be95d){
_0x3be95d='undefined'!=typeof _0x3be95d['identifier']?_0x3be95d['identifier']:'undefined'!=typeof _0x3be95d['pointerId']?_0x3be95d['pointerId']:0x1;
for(var _0x5bb9d7=0x0;
_0x5bb9d7<this['touches']['length'];
++_0x5bb9d7)this['touches'][_0x5bb9d7]['identifier']==_0x3be95d&&this['touches']['splice'](_0x5bb9d7,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1af893){

}
},'windowMove':function(_0x5263aa){
var _0x1310f4=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4a04c4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1310f4=ig['system']['scale']*(_0x1310f4/ ig['system']['realWidth']),_0x4a04c4=ig['system']['scale']*(_0x4a04c4/ ig['system']['realHeight']),_0x37431b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x37431b=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x5cd413='undefined'!=typeof _0x5263aa['identifier']?_0x5263aa['identifier']:'undefined'!=typeof _0x5263aa['pointerId']?_0x5263aa['pointerId']:0x1,_0x190bb7=0x0;
_0x190bb7<this['touches']['length'];
++_0x190bb7)if(this['touches'][_0x190bb7]['identifier']==_0x5cd413){
var _0x2306e0=(_0x5263aa['clientY']-_0x37431b['top'])/_0x4a04c4;
this['touches'][_0x190bb7]['x']=(_0x5263aa['clientX']-_0x37431b['left'])/_0x1310f4,this['touches'][_0x190bb7]['y']=_0x2306e0;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2fbefe){

}
},'clear':function(){
for(var _0x41dfdf=0x0;
_0x41dfdf<this['released']['length'];
++_0x41dfdf)this['released'][_0x41dfdf]&&(this['released']['splice'](_0x41dfdf,0x1),_0x41dfdf--);

},'pollMultitouch':function(_0x5dba49){
!this['multitouchCapable']&&0x1<_0x5dba49&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x5b13fc,_0x2f7828){
for(var _0x2dc983=0x0;
_0x2dc983<_0x2f7828['length'];
_0x2dc983++)for(var _0x47d310=0x0;
_0x47d310<_0x5b13fc['length'];
_0x47d310++)_0x5b13fc[_0x47d310]['identifier']===_0x2f7828[_0x2dc983]['identifier']&&(_0x5b13fc['splice'](_0x47d310,0x1),_0x47d310--);

},'updateSizeProperties':function(){
var _0x18107c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1c9841=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x18107c/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x1c9841/ ig['system']['realHeight']);

},'upgrade':function(_0x12c721,_0x22f9b6,_0x169dee){
var _0x188bbf={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x188bbf=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e70ba=(_0x169dee['clientX']-_0x188bbf['left'])/this['scaleX'],_0x188bbf=(_0x169dee['clientY']-_0x188bbf['top'])/this['scaleY'],_0x133abf=0x0;
_0x133abf<_0x12c721['length'];
_0x133abf++)if(void 0x0!==typeof _0x12c721[_0x133abf]['identifier']&&void 0x0!==typeof _0x169dee['identifier']&&_0x169dee['identifier']===_0x12c721[_0x133abf]['identifier']){
_0x12c721['splice'](_0x133abf,0x1),_0x22f9b6['push']({
'identifier':_0x169dee['identifier'],'x':_0x3e70ba,'y':_0x188bbf
});
break;

}
},'updateArray':function(_0x51ceae,_0x23a192){
var _0x4f3e89={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f3e89=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x26f3b2=(_0x23a192['clientX']-_0x4f3e89['left'])/this['scaleX'],_0x4f3e89=(_0x23a192['clientY']-_0x4f3e89['top'])/this['scaleY'],_0x14c940=0x0;
_0x14c940<_0x51ceae['length'];
_0x14c940++)if(void 0x0!==typeof _0x51ceae[_0x14c940]['identifier']&&void 0x0!==typeof _0x23a192['identifier']&&_0x23a192['identifier']===_0x51ceae[_0x14c940]['identifier']){
_0x51ceae[_0x14c940]['x']=_0x26f3b2,_0x51ceae[_0x14c940]['y']=_0x4f3e89;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x1e109f,_0xc0f56){
null===this['get'](_0x1e109f)&&this['set'](_0x1e109f,_0xc0f56);

},'set':function(_0x1ec078,_0x4eb77b){
this['tempData'][_0x1ec078]=JSON['stringify'](_0x4eb77b);

},'setHighest':function(_0x1886c6,_0x1d1b74){
_0x1d1b74>this['getFloat'](_0x1886c6)&&this['set'](_0x1886c6,_0x1d1b74);

},'get':function(_0x28a9f8){
return'undefined'==typeof this['tempData'][_0x28a9f8]?null:JSON['parse'](this['tempData'][_0x28a9f8]);

},'getInt':function(_0x511aaf){
return~~this['get'](_0x511aaf);

},'getFloat':function(_0x398a49){
return parseFloat(this['get'](_0x398a49));

},'getBool':function(_0x47f19f){
return!!this['get'](_0x47f19f);

},'isSet':function(_0x57c170){
return null!==this['get'](_0x57c170);

},'remove':function(_0xa2a309){
delete this['tempData'][_0xa2a309];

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

}catch(_0x2e9a60){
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

},'press':function(_0x37d3cb){
return ig['input']['pressed'](_0x37d3cb)||this['gamepad']&&this['gamepad']['press'](_0x37d3cb)?!0x0:!0x1;

},'held':function(_0x12278e){
return ig['input']['state'](_0x12278e)||this['gamepad']&&this['gamepad']['state'](_0x12278e)?!0x0:!0x1;

},'release':function(_0x358b0){
return ig['input']['released'](_0x358b0)||this['gamepad']&&this['gamepad']['released'](_0x358b0)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4e7af7,_0x16ac97,_0x327880,_0x1b7a12,_0x4f95e7){
return _0x4e7af7['x']>_0x16ac97+_0x1b7a12||_0x4e7af7['x']<_0x16ac97||_0x4e7af7['y']>_0x327880+_0x4f95e7||_0x4e7af7['y']<_0x327880?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2aed5b){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0xcdc789){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0xcdc789):null;

},'storageGet':function(_0x59c514){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x59c514):null;

},'storageSet':function(_0x336b99,_0x247940){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x336b99,_0x247940):null;

},'assert':function(_0x1979c1,_0x3b482c,_0x4956a8){
if(_0x3b482c!==_0x4956a8)throw'actualValue:'+_0x3b482c+'\x20not\x20equal\x20to\x20testValue:'+_0x4956a8+'\x20at\x20'+_0x1979c1;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x512526=this['storage']['get'](this['storageName']);
if(null===_0x512526||'undefined'===typeof _0x512526)_0x512526=this['initData']();
for(var _0x456393 in _0x512526)this['sessionData'][_0x456393]=_0x512526[_0x456393];
this['storage']['set'](this['storageName'],_0x512526);

},ig['Game']['prototype']['saveAll']=function(){
var _0x494d79=this['storage']['get'](this['storageName']),_0x26d024;
for(_0x26d024 in _0x494d79)_0x494d79[_0x26d024]=this['sessionData'][_0x26d024];
this['storage']['set'](this['storageName'],_0x494d79);

},ig['Game']['prototype']['load']=function(_0x5bef23){
return this['storage']['get'](this['storageName'])[_0x5bef23];

},ig['Game']['prototype']['save']=function(_0xd11a7d,_0x3a492a){
var _0x54add4=this['storage']['get'](this['storageName']);
_0x54add4[_0xd11a7d]=_0x3a492a,this['storage']['set'](this['storageName'],_0x54add4);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'gradientColorStop1':'#2582BB','gradientColorStop2':'#00092A','init':function(_0x23b2cb,_0x2c3203){
this['parent'](_0x23b2cb,_0x2c3203),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x24a711){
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
\x20font-family:\x20archivo-black;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x55e871){
console['log'](_0x55e871);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x24a711&&_0x24a711();

});

}
},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['font']='27px\x20mk-stencilsans-black',ig['system']['context']['fillText']('mk-stencilsans-black',-0x64,-0x64),ig['system']['context']['font']='27px\x20noir-pro-bold',ig['system']['context']['fillText']('noir-pro-bold',-0x64,-0x64),ig['system']['context']['save']();
var _0x152081=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x152081['addColorStop'](0x0,this['gradientColorStop1']),_0x152081['addColorStop'](0x1,this['gradientColorStop2']),ig['system']['context']['fillStyle']=_0x152081,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x152081=1.7<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY'],_0x55386e=-0x48,_0x44cb26=0x90;
0x1<ig['responsive']['scaleX']&&(_0x152081=1.6<ig['responsive']['scaleX']?1.6:ig['responsive']['scaleX'],_0x55386e=-0x32,_0x44cb26=0x50),ig['system']['context']['translate'](0.5*ig['system']['width'],0.5*ig['system']['height']),ig['system']['context']['scale'](_0x152081,_0x152081),this['titleLoading']['draw'](0.5*-this['titleLoading']['width'],_0x55386e*_0x152081-0.5*this['titleLoading']['height']),ig['system']['context']['globalAlpha']=0.2,this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x44cb26*_0x152081-0.5*this['loadingBar']['height']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['rect'](0.5*-this['loadingBar']['width'],_0x44cb26*_0x152081-0.5*this['loadingBar']['height'],this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['clip'](),this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x44cb26*_0x152081-0.5*this['loadingBar']['height']),ig['system']['context']['restore'](),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x2d666d=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x2d666d['save'](),_0x2d666d['textBaseline']='bottom',_0x2d666d['textAlign']='left',_0x2d666d['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x2d666d['fillStyle']=fillStyle||'#ffffff',_0x2d666d['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x2d666d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2539c4){
for(var _0x3f9aca=0x0;
_0x3f9aca<this['length'];
++_0x3f9aca)if(this[_0x3f9aca]===_0x2539c4)return _0x3f9aca;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4e298=[],_0x22fde8=0x0;
_0x22fde8<this['tweens']['length'];
_0x22fde8++)this['tweens'][_0x22fde8]['update'](),this['tweens'][_0x22fde8]['complete']||_0x4e298['push'](this['tweens'][_0x22fde8]);
this['tweens']=_0x4e298;

}
},ig['Entity']['prototype']['tween']=function(_0x2cafc3,_0x52bebb,_0x4cc078){
return _0x2cafc3=new ig['Tween'](this,_0x2cafc3,_0x52bebb,_0x4cc078),this['tweens']['push'](_0x2cafc3),_0x2cafc3;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x48bcd8=0x0;
_0x48bcd8<this['tweens']['length'];
_0x48bcd8++)this['tweens'][_0x48bcd8]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3811ca=0x0;
_0x3811ca<this['tweens']['length'];
_0x3811ca++)this['tweens'][_0x3811ca]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x1aec25){
for(var _0x556140=0x0;
_0x556140<this['tweens']['length'];
_0x556140++)this['tweens'][_0x556140]['stop'](_0x1aec25);

},ig['Tween']=function(_0x27c198,_0x289735,_0x1b503b,_0x2cebe9){
var _0x259996={

},_0x3ebe38={

},_0x407c7a={

},_0x589f31=0x0,_0x497dea=!0x1,_0x51da58=!0x1,_0x3c3ae5=!0x1;
this['duration']=_0x1b503b,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x2cebe9),this['loopNum']=this['loopCount'],this['chain']=function(_0x426031){
_0x3c3ae5=_0x426031;

},this['initEnd']=function(_0x2be576,_0x5ee456,_0x1d0ecd){
if('object'!==typeof _0x5ee456[_0x2be576])_0x1d0ecd[_0x2be576]=_0x5ee456[_0x2be576];
else{
for(subprop in _0x5ee456[_0x2be576])_0x1d0ecd[_0x2be576]||(_0x1d0ecd[_0x2be576]={

}),this['initEnd'](subprop,_0x5ee456[_0x2be576],_0x1d0ecd[_0x2be576]);

}
},this['initStart']=function(_0x22beb2,_0x43719e,_0x25360e,_0x1a346f){
if('object'!==typeof _0x25360e[_0x22beb2])'undefined'!==typeof _0x43719e[_0x22beb2]&&(_0x1a346f[_0x22beb2]=_0x25360e[_0x22beb2]);
else{
for(subprop in _0x25360e[_0x22beb2])_0x1a346f[_0x22beb2]||(_0x1a346f[_0x22beb2]={

}),'undefined'!==typeof _0x43719e[_0x22beb2]&&this['initStart'](subprop,_0x43719e[_0x22beb2],_0x25360e[_0x22beb2],_0x1a346f[_0x22beb2]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x589f31=0x0,-0x1==_0x27c198['tweens']['indexOf'](this)&&_0x27c198['tweens']['push'](this),_0x51da58=!0x0,_0x497dea=new ig['Timer']();
for(var _0x4ae9fb in _0x289735)this['initEnd'](_0x4ae9fb,_0x289735,_0x3ebe38);
for(_0x4ae9fb in _0x3ebe38)this['initStart'](_0x4ae9fb,_0x3ebe38,_0x27c198,_0x259996),this['initDelta'](_0x4ae9fb,_0x407c7a,_0x27c198,_0x3ebe38);

},this['initDelta']=function(_0x52b00b,_0x413385,_0x1d9860,_0x62b16){
if('object'!==typeof _0x62b16[_0x52b00b])_0x413385[_0x52b00b]=_0x62b16[_0x52b00b]-_0x1d9860[_0x52b00b];
else{
for(subprop in _0x62b16[_0x52b00b])_0x413385[_0x52b00b]||(_0x413385[_0x52b00b]={

}),this['initDelta'](subprop,_0x413385[_0x52b00b],_0x1d9860[_0x52b00b],_0x62b16[_0x52b00b]);

}
},this['propUpdate']=function(_0x1c5d0f,_0xa068a5,_0x28d507,_0x2ce8d8,_0x3f6718){
if('object'!==typeof _0x28d507[_0x1c5d0f])_0xa068a5[_0x1c5d0f]='undefined'!=typeof _0x28d507[_0x1c5d0f]?_0x28d507[_0x1c5d0f]+_0x2ce8d8[_0x1c5d0f]*_0x3f6718:_0xa068a5[_0x1c5d0f];
else{
for(subprop in _0x28d507[_0x1c5d0f])this['propUpdate'](subprop,_0xa068a5[_0x1c5d0f],_0x28d507[_0x1c5d0f],_0x2ce8d8[_0x1c5d0f],_0x3f6718);

}
},this['propSet']=function(_0x37ea2f,_0x3866e8,_0x2ea78b){
if('object'!==typeof _0x3866e8[_0x37ea2f])_0x2ea78b[_0x37ea2f]=_0x3866e8[_0x37ea2f];
else{
for(subprop in _0x3866e8[_0x37ea2f])_0x2ea78b[_0x37ea2f]||(_0x2ea78b[_0x37ea2f]={

}),this['propSet'](subprop,_0x3866e8[_0x37ea2f],_0x2ea78b[_0x37ea2f]);

}
},this['update']=function(){
if(!_0x51da58)return!0x1;
if(this['delay']){
if(_0x497dea['delta']()<this['delay'])return;
this['delay']=0x0,_0x497dea['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x19f7fc=(_0x497dea['delta']()+_0x589f31)/this['duration'],_0x19f7fc=0x1<_0x19f7fc?0x1:_0x19f7fc,_0x1f4d87=this['easing'](_0x19f7fc);
for(property in _0x407c7a)this['propUpdate'](property,_0x27c198,_0x259996,_0x407c7a,_0x1f4d87);
if(0x1<=_0x19f7fc){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x3c3ae5&&_0x3c3ae5['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x259996)this['propSet'](property,_0x259996,_0x27c198);
_0x589f31=0x0,_0x497dea['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x19f7fc={

},_0x1f4d87={

},ig['merge'](_0x19f7fc,_0x3ebe38),ig['merge'](_0x1f4d87,_0x259996),ig['merge'](_0x259996,_0x19f7fc),ig['merge'](_0x3ebe38,_0x1f4d87);
for(property in _0x3ebe38)this['initDelta'](property,_0x407c7a,_0x27c198,_0x3ebe38);
_0x589f31=0x0,_0x497dea['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x497dea&&_0x497dea['delta']&&(_0x589f31+=_0x497dea['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x497dea&&_0x497dea['reset']&&_0x497dea['reset']();

},this['stop']=function(_0x5b7cf3){
_0x5b7cf3&&(this['loop']=this['complete']=this['paused']=!0x1,_0x589f31+=_0x1b503b,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5dab49){
return _0x5dab49;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x476807){
return _0x476807*_0x476807;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x5e3ca8){
return-_0x5e3ca8*(_0x5e3ca8-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x361880){
return 0x1>(_0x361880*=0x2)?0.5*_0x361880*_0x361880:-0.5*(--_0x361880*(_0x361880-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x14ee40){
return _0x14ee40*_0x14ee40*_0x14ee40;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x1a700a){
return--_0x1a700a*_0x1a700a*_0x1a700a+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x36d6ff){
return 0x1>(_0x36d6ff*=0x2)?0.5*_0x36d6ff*_0x36d6ff*_0x36d6ff:0.5*((_0x36d6ff-=0x2)*_0x36d6ff*_0x36d6ff+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x357cb7){
return _0x357cb7*_0x357cb7*_0x357cb7*_0x357cb7;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x39e317){
return-(--_0x39e317*_0x39e317*_0x39e317*_0x39e317-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3dcc50){
return 0x1>(_0x3dcc50*=0x2)?0.5*_0x3dcc50*_0x3dcc50*_0x3dcc50*_0x3dcc50:-0.5*((_0x3dcc50-=0x2)*_0x3dcc50*_0x3dcc50*_0x3dcc50-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x180121){
return _0x180121*_0x180121*_0x180121*_0x180121*_0x180121;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x4eb5e1){
return(_0x4eb5e1-=0x1)*_0x4eb5e1*_0x4eb5e1*_0x4eb5e1*_0x4eb5e1+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x1d44fd){
return 0x1>(_0x1d44fd*=0x2)?0.5*_0x1d44fd*_0x1d44fd*_0x1d44fd*_0x1d44fd*_0x1d44fd:0.5*((_0x1d44fd-=0x2)*_0x1d44fd*_0x1d44fd*_0x1d44fd*_0x1d44fd+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x55335b){
return-Math['cos'](_0x55335b*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x20d750){
return Math['sin'](_0x20d750*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x262798){
return-0.5*(Math['cos'](Math['PI']*_0x262798)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2a51de){
return 0x0==_0x2a51de?0x0:Math['pow'](0x2,0xa*(_0x2a51de-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x256433){
return 0x1==_0x256433?0x1:-Math['pow'](0x2,-0xa*_0x256433)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x555c31){
return 0x0==_0x555c31?0x0:0x1==_0x555c31?0x1:0x1>(_0x555c31*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x555c31-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x555c31-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3d0d13){
return-(Math['sqrt'](0x1-_0x3d0d13*_0x3d0d13)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x563654){
return Math['sqrt'](0x1- --_0x563654*_0x563654);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x39b480){
return 0x1>(_0x39b480/=0.5)?-0.5*(Math['sqrt'](0x1-_0x39b480*_0x39b480)-0x1):0.5*(Math['sqrt'](0x1-(_0x39b480-=0x2)*_0x39b480)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x2ab1e6){
var _0x4bff33,_0x419fd5=0.1,_0x3ba49d=0.4;
if(0x0==_0x2ab1e6)return 0x0;
if(0x1==_0x2ab1e6)return 0x1;
return _0x3ba49d||(_0x3ba49d=0.3),!_0x419fd5||0x1>_0x419fd5?(_0x419fd5=0x1,_0x4bff33=_0x3ba49d/0x4):_0x4bff33=_0x3ba49d/(0x2*Math['PI'])*Math['asin'](0x1/_0x419fd5),-(_0x419fd5*Math['pow'](0x2,0xa*(_0x2ab1e6-=0x1))*Math['sin'](0x2*(_0x2ab1e6-_0x4bff33)*Math['PI']/_0x3ba49d));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4b43c4){
var _0x59ceed,_0x4e7d3e=0.1,_0x2fdc57=0.4;
if(0x0==_0x4b43c4)return 0x0;
if(0x1==_0x4b43c4)return 0x1;
return _0x2fdc57||(_0x2fdc57=0.3),!_0x4e7d3e||0x1>_0x4e7d3e?(_0x4e7d3e=0x1,_0x59ceed=_0x2fdc57/0x4):_0x59ceed=_0x2fdc57/(0x2*Math['PI'])*Math['asin'](0x1/_0x4e7d3e),_0x4e7d3e*Math['pow'](0x2,-0xa*_0x4b43c4)*Math['sin'](0x2*(_0x4b43c4-_0x59ceed)*Math['PI']/_0x2fdc57)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x8cfd72){
var _0x1aefc6,_0x4ab958=0.1,_0x39ccbd=0.4;
if(0x0==_0x8cfd72)return 0x0;
if(0x1==_0x8cfd72)return 0x1;
return _0x39ccbd||(_0x39ccbd=0.3),!_0x4ab958||0x1>_0x4ab958?(_0x4ab958=0x1,_0x1aefc6=_0x39ccbd/0x4):_0x1aefc6=_0x39ccbd/(0x2*Math['PI'])*Math['asin'](0x1/_0x4ab958),0x1>(_0x8cfd72*=0x2)?-0.5*_0x4ab958*Math['pow'](0x2,0xa*(_0x8cfd72-=0x1))*Math['sin'](0x2*(_0x8cfd72-_0x1aefc6)*Math['PI']/_0x39ccbd):0.5*_0x4ab958*Math['pow'](0x2,-0xa*(_0x8cfd72-=0x1))*Math['sin'](0x2*(_0x8cfd72-_0x1aefc6)*Math['PI']/_0x39ccbd)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x3102fe){
return _0x3102fe*_0x3102fe*(2.70158*_0x3102fe-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2697ff){
return(_0x2697ff-=0x1)*_0x2697ff*(2.70158*_0x2697ff+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x469816){
return 0x1>(_0x469816*=0x2)?0.5*_0x469816*_0x469816*(3.5949095*_0x469816-2.5949095):0.5*((_0x469816-=0x2)*_0x469816*(3.5949095*_0x469816+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x54a016){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x54a016);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x47d2cd){
return(_0x47d2cd/=0x1)<0x1/2.75?7.5625*_0x47d2cd*_0x47d2cd:_0x47d2cd<0x2/2.75?7.5625*(_0x47d2cd-=1.5/2.75)*_0x47d2cd+0.75:_0x47d2cd<2.5/2.75?7.5625*(_0x47d2cd-=2.25/2.75)*_0x47d2cd+0.9375:7.5625*(_0x47d2cd-=2.625/2.75)*_0x47d2cd+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4e43e7){
return 0.5>_0x4e43e7?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4e43e7):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4e43e7-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x1b5cba,_0x5d6101){
var _0x4d67d6=_0x1b5cba['length']-0x1,_0x26d2de=_0x4d67d6*_0x5d6101,_0x2ab4ef=Math['floor'](_0x26d2de),_0x2251fd=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x5d6101?_0x2251fd(_0x1b5cba[0x0],_0x1b5cba[0x1],_0x26d2de):0x1<_0x5d6101?_0x2251fd(_0x1b5cba[_0x4d67d6],_0x1b5cba[_0x4d67d6-0x1],_0x4d67d6-_0x26d2de):_0x2251fd(_0x1b5cba[_0x2ab4ef],_0x1b5cba[_0x2ab4ef+0x1>_0x4d67d6?_0x4d67d6:_0x2ab4ef+0x1],_0x26d2de-_0x2ab4ef);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x472813){
this['standing']=!0x1,_0x472813['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x472813['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x472813['collision']['slope']){
var _0x36a844=_0x472813['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3a2333=this['vel']['x']*_0x36a844['nx']+this['vel']['y']*_0x36a844['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x36a844['nx']*_0x3a2333)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x36a844['ny']*_0x3a2333)*this['bounciness'];

}else _0x3a2333=(this['vel']['x']*_0x36a844['x']+this['vel']['y']*_0x36a844['y'])/(_0x36a844['x']*_0x36a844['x']+_0x36a844['y']*_0x36a844['y']),this['vel']['x']=_0x36a844['x']*_0x3a2333,this['vel']['y']=_0x36a844['y']*_0x3a2333,_0x36a844=Math['atan2'](_0x36a844['x'],_0x36a844['y']),_0x36a844>this['slopeStanding']['min']&&_0x36a844<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x472813['pos']['x'],this['pos']['y']=_0x472813['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1063d4){
for(var _0x398002=0x0;
_0x398002<this['length'];
++_0x398002)if(this[_0x398002]===_0x1063d4)return _0x398002;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5db0a1){
this['_tweens']['push'](_0x5db0a1);

},'remove':function(_0x228f85){
_0x228f85=this['_tweens']['indexOf'](_0x228f85),-0x1!==_0x228f85&&this['_tweens']['splice'](_0x228f85,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5d198e=0x0,_0x40a0c9=null;
_0x5d198e<this['_tweens']['length'];
)_0x40a0c9=this['_tweens'][_0x5d198e],_0x40a0c9['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x40a0c9),_0x40a0c9['pause']()),_0x5d198e++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4d754d=0x0;
_0x4d754d<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4d754d]['resume'](),_0x4d754d++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x4958ed,_0x5a92ff){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x463300=0x0;
for(_0x4958ed=void 0x0!==_0x4958ed?_0x4958ed:ig['game']['tweens']['now']();
_0x463300<this['_tweens']['length'];
)this['_tweens'][_0x463300]['update'](_0x4958ed)||_0x5a92ff?_0x463300++:this['_tweens']['splice'](_0x463300,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x9be0d4){
this['_object']=_0x9be0d4;

},'to':function(_0x156334,_0x5453a6){
return this['_valuesEnd']=_0x156334,void 0x0!==_0x5453a6&&(this['_duration']=_0x5453a6),this;

},'start':function(_0x3799b1){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x3799b1?_0x3799b1:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x277b8a in this['_valuesEnd']){
if(this['_valuesEnd'][_0x277b8a]instanceof Array){
if(0x0===this['_valuesEnd'][_0x277b8a]['length'])continue;
this['_valuesEnd'][_0x277b8a]=[this['_object'][_0x277b8a]]['concat'](this['_valuesEnd'][_0x277b8a]);

}void 0x0!==this['_object'][_0x277b8a]&&(this['_valuesStart'][_0x277b8a]=this['_object'][_0x277b8a],!0x1===this['_valuesStart'][_0x277b8a]instanceof Array&&(this['_valuesStart'][_0x277b8a]*=0x1),this['_valuesStartRepeat'][_0x277b8a]=this['_valuesStart'][_0x277b8a]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x451c8d=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x451c8d,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x6ef74c=0x0,_0x8e94c0=this['_chainedTweens']['length'];
_0x6ef74c<_0x8e94c0;
_0x6ef74c++)this['_chainedTweens'][_0x6ef74c]['stop']();

},'delay':function(_0x37ee9d){
return this['_delayTime']=_0x37ee9d,this;

},'repeat':function(_0x3be564){
return this['_repeat']=_0x3be564,this;

},'repeatDelay':function(_0x21843b){
return this['_repeatDelayTime']=_0x21843b,this;

},'yoyo':function(_0x1dfc0a){
return this['_yoyo']=_0x1dfc0a,this;

},'easing':function(_0x39c58f){
return this['_easingFunction']=_0x39c58f,this;

},'interpolation':function(_0x43ed16){
return this['_interpolationFunction']=_0x43ed16,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x4691e9){
return this['_onStartCallback']=_0x4691e9,this;

},'onUpdate':function(_0x4fe360){
return this['_onUpdateCallback']=_0x4fe360,this;

},'onComplete':function(_0x5a285e){
return this['_onCompleteCallback']=_0x5a285e,this;

},'onStop':function(_0x1fee31){
return this['_onStopCallback']=_0x1fee31,this;

},'onPause':function(_0x224ef6){
return this['_onPauseCallback']=_0x224ef6,this;

},'onResume':function(_0x5ab97f){
return this['_onResumeCallback']=_0x5ab97f,this;

},'update':function(_0x267c94){
var _0x3ede63,_0x3d7f49,_0x20f8ac;
if(_0x267c94<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x3d7f49=(_0x267c94-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x3d7f49=0x1<_0x3d7f49?0x1:_0x3d7f49,_0x20f8ac=this['_easingFunction'](_0x3d7f49);
for(_0x3ede63 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3ede63]){
var _0x44ce61=this['_valuesStart'][_0x3ede63]||0x0,_0x229703=this['_valuesEnd'][_0x3ede63];
_0x229703 instanceof Array?this['_object'][_0x3ede63]=this['_interpolationFunction'](_0x229703,_0x20f8ac):('string'===typeof _0x229703&&(_0x229703='+'===_0x229703['charAt'](0x0)||'-'===_0x229703['charAt'](0x0)?_0x44ce61+parseFloat(_0x229703):parseFloat(_0x229703)),'number'===typeof _0x229703&&(this['_object'][_0x3ede63]=_0x44ce61+(_0x229703-_0x44ce61)*_0x20f8ac));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x20f8ac);
if(0x1===_0x3d7f49){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3ede63 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3ede63]&&(this['_valuesStartRepeat'][_0x3ede63]=_valuesStartRepeat[_0x3ede63]+parseFloat(_valuesEnd[_0x3ede63])),this['_yoyo']&&(_0x3d7f49=this['_valuesStartRepeat'][_0x3ede63],this['_valuesStartRepeat'][_0x3ede63]=this['_valuesEnd'][_0x3ede63],this['_valuesEnd'][_0x3ede63]=_0x3d7f49),this['_valuesStart'][_0x3ede63]=this['_valuesStartRepeat'][_0x3ede63];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x267c94+this['_repeatDelayTime']:_0x267c94+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x267c94=0x0;
for(_0x3ede63=this['_chainedTweens']['length'];
_0x267c94<_0x3ede63;
_0x267c94++)this['_chainedTweens'][_0x267c94]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x31f4b6=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x41d158,_0x18c510){
var _0x141aed=_0x41d158['length']-0x1,_0x5250b0=_0x141aed*_0x18c510,_0x337d0b=Math['floor'](_0x5250b0),_0x2fb61e=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x18c510?_0x2fb61e(_0x41d158[0x0],_0x41d158[0x1],_0x5250b0):0x1<_0x18c510?_0x2fb61e(_0x41d158[_0x141aed],_0x41d158[_0x141aed-0x1],_0x141aed-_0x5250b0):_0x2fb61e(_0x41d158[_0x337d0b],_0x41d158[_0x337d0b+0x1>_0x141aed?_0x141aed:_0x337d0b+0x1],_0x5250b0-_0x337d0b);

},'Bezier':function(_0x1f1b7b,_0x53546f){
for(var _0x268ee5=0x0,_0x5237f8=_0x1f1b7b['length']-0x1,_0x1c809a=Math['pow'],_0x177ce0=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x27cd32=0x0;
_0x27cd32<=_0x5237f8;
_0x27cd32++)_0x268ee5+=_0x1c809a(0x1-_0x53546f,_0x5237f8-_0x27cd32)*_0x1c809a(_0x53546f,_0x27cd32)*_0x1f1b7b[_0x27cd32]*_0x177ce0(_0x5237f8,_0x27cd32);
return _0x268ee5;

},'CatmullRom':function(_0xe329c4,_0x582b42){
var _0x3ea997=_0xe329c4['length']-0x1,_0x3214d8=_0x3ea997*_0x582b42,_0x34d6b0=Math['floor'](_0x3214d8),_0x36cb73=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xe329c4[0x0]===_0xe329c4[_0x3ea997]?(0x0>_0x582b42&&(_0x34d6b0=Math['floor'](_0x3214d8=_0x3ea997*(0x1+_0x582b42))),_0x36cb73(_0xe329c4[(_0x34d6b0-0x1+_0x3ea997)%_0x3ea997],_0xe329c4[_0x34d6b0],_0xe329c4[(_0x34d6b0+0x1)%_0x3ea997],_0xe329c4[(_0x34d6b0+0x2)%_0x3ea997],_0x3214d8-_0x34d6b0)):0x0>_0x582b42?_0xe329c4[0x0]-(_0x36cb73(_0xe329c4[0x0],_0xe329c4[0x0],_0xe329c4[0x1],_0xe329c4[0x1],-_0x3214d8)-_0xe329c4[0x0]):0x1<_0x582b42?_0xe329c4[_0x3ea997]-(_0x36cb73(_0xe329c4[_0x3ea997],_0xe329c4[_0x3ea997],_0xe329c4[_0x3ea997-0x1],_0xe329c4[_0x3ea997-0x1],_0x3214d8-_0x3ea997)-_0xe329c4[_0x3ea997]):_0x36cb73(_0xe329c4[_0x34d6b0?_0x34d6b0-0x1:0x0],_0xe329c4[_0x34d6b0],_0xe329c4[_0x3ea997<_0x34d6b0+0x1?_0x3ea997:_0x34d6b0+0x1],_0xe329c4[_0x3ea997<_0x34d6b0+0x2?_0x3ea997:_0x34d6b0+0x2],_0x3214d8-_0x34d6b0);

},'Utils':{
'Linear':function(_0x1771fd,_0x2665d1,_0x24bff){
return(_0x2665d1-_0x1771fd)*_0x24bff+_0x1771fd;

},'Bernstein':function(_0xd7551b,_0x1e8846){
var _0x569bfc=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x569bfc(_0xd7551b)/_0x569bfc(_0x1e8846)/_0x569bfc(_0xd7551b-_0x1e8846);

},'Factorial':function(_0x2c15d4){
var _0x49b217=0x1;
if(_0x31f4b6[_0x2c15d4])return _0x31f4b6[_0x2c15d4];
for(var _0x27bf48=_0x2c15d4;
0x1<_0x27bf48;
_0x27bf48--)_0x49b217*=_0x27bf48;
return _0x31f4b6[_0x2c15d4]=_0x49b217;

},'CatmullRom':function(_0xa62a37,_0x42aa31,_0x260d23,_0x335fe7,_0x5b4361){
_0xa62a37=0.5*(_0x260d23-_0xa62a37),_0x335fe7=0.5*(_0x335fe7-_0x42aa31);
var _0x2239b3=_0x5b4361*_0x5b4361;
return(0x2*_0x42aa31-0x2*_0x260d23+_0xa62a37+_0x335fe7)*_0x5b4361*_0x2239b3+(-0x3*_0x42aa31+0x3*_0x260d23-0x2*_0xa62a37-_0x335fe7)*_0x2239b3+_0xa62a37*_0x5b4361+_0x42aa31;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x42347b=getQueryVariable('webview');
if(_0x42347b)switch(_0x42347b){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x42347b=getQueryVariable('debug'))switch(_0x42347b){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x1f4217,_0x3c215d){
this['game']=_0x1f4217,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x3c215d);

},'loadLevel':function(_0x14a685){
for(var _0x13ee5b in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x20e88c=ig['domHandler']['getElementById']('#'+_0x13ee5b);
ig['domHandler']['hide'](_0x20e88c);

}return this['currentLevel']=_0x14a685,this['game']['loadLevel'](this['levels'][_0x14a685]),!0x0;

},'loadLevelWithoutEntities':function(_0x108806){
return this['currentLevel']=_0x108806,this['game']['loadLevelWithoutEntities'](this['levels'][_0x108806]),!0x0;

},'append':function(_0x49f09d){
return newLevels=[],'object'===typeof _0x49f09d?(_0x49f09d['constructor']===[]['constructor']?newLevels=_0x49f09d:newLevels[0x0]=_0x49f09d,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x3fa2a6){
var _0x32978a=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x3fa2a6&&(_0x32978a=i);
return 0x0<=_0x32978a?this['loadLevel'](_0x32978a):!0x1;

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

},'isSet':function(_0x12549b){
return null!==this['get'](_0x12549b);

},'initUnset':function(_0x358bea,_0x27688e){
null===this['get'](_0x358bea)&&this['set'](_0x358bea,_0x27688e);

},'get':function(_0x2f05c1){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2f05c1));

}catch(_0x83e0f){
return window['localStorage']['getItem'](_0x2f05c1);

}
},'getInt':function(_0x5c7eb2){
return~~this['get'](_0x5c7eb2);

},'getFloat':function(_0x512c1d){
return parseFloat(this['get'](_0x512c1d));

},'getBool':function(_0x1ccfd7){
return!!this['get'](_0x1ccfd7);

},'key':function(_0x5bc3ce){
return this['isCapable']()?window['localStorage']['key'](_0x5bc3ce):null;

},'set':function(_0x5f4979,_0xbde266){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5f4979,JSON['stringify'](_0xbde266));

}catch(_0x4fb05d){
console['log'](_0x4fb05d);

}
},'setHighest':function(_0x1cc1e0,_0x5cad49){
_0x5cad49>this['getFloat'](_0x1cc1e0)&&this['set'](_0x1cc1e0,_0x5cad49);

},'remove':function(_0x89006a){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x89006a);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0x4cfa3e=document['documentElement'];
_0x4cfa3e['requestFullscreen']?_0x4cfa3e['requestFullscreen']():_0x4cfa3e['webkitRequestFullscreen']?_0x4cfa3e['webkitRequestFullscreen']():_0x4cfa3e['mozRequestFullScreen']?_0x4cfa3e['mozRequestFullScreen']():_0x4cfa3e['msRequestFullscreen']?_0x4cfa3e['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x6ea204){
var _0x3f1c3f=ig['Fullscreen']['divs'],_0xc730cb;
for(_0xc730cb in _0x3f1c3f)_0x3f1c3f=ig['domHandler']['getElementById']('#'+_0xc730cb),ig['domHandler']['hide'](_0x3f1c3f);
return this['parent'](_0x6ea204);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x4c49d9=ig['Fullscreen']['divs'],_0x1488b5;
for(_0x1488b5 in _0x4c49d9){
var _0x521138=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x5c78f4=ig['domHandler']['getElementById']('#'+_0x1488b5),_0x57f747=_0x4c49d9[_0x1488b5]['entity_pos_x'],_0x37340d=_0x4c49d9[_0x1488b5]['entity_pos_y'],_0x3f8bda=_0x4c49d9[_0x1488b5]['width'],_0x38aa42=_0x4c49d9[_0x1488b5]['height'],_0x53e3aa=ig['domHandler']['getElementById']('#canvas'),_0x26bbb5=ig['domHandler']['getOffsets'](_0x53e3aa);
ig['ua']['mobile']?(_0x53e3aa=_0x26bbb5['left'],_0x26bbb5=_0x26bbb5['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x57f747=Math['floor'](_0x53e3aa+_0x57f747*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x37340d=Math['floor'](_0x26bbb5+_0x37340d*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3f8bda=Math['floor'](_0x3f8bda*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x38aa42=Math['floor'](_0x38aa42*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x57f747=Math['floor'](_0x57f747*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x37340d=Math['floor'](_0x37340d*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3f8bda=Math['floor'](_0x3f8bda*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38aa42=Math['floor'](_0x38aa42*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x53e3aa=_0x26bbb5['left'],_0x26bbb5=_0x26bbb5['top'],_0x57f747=Math['floor'](_0x53e3aa+_0x57f747*_0x521138)+'px',_0x37340d=Math['floor'](_0x26bbb5+_0x37340d*_0x521138)+'px',_0x3f8bda=Math['floor'](_0x3f8bda*_0x521138)+'px',_0x38aa42=Math['floor'](_0x38aa42*_0x521138)+'px'),ig['domHandler']['css'](_0x5c78f4,{
'float':'left','position':'absolute','left':_0x57f747,'top':_0x37340d,'width':_0x3f8bda,'height':_0x38aa42,'z-index':0x3
}),_0x4c49d9[_0x1488b5]['font-size']&&ig['domHandler']['css'](_0x5c78f4,{
'font-size':_0x4c49d9[_0x1488b5]['font-size']*_0x521138+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'alpha':0x1,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x837888,_0x1df6bf,_0x52632f){
this['parent'](_0x837888,_0x1df6bf,_0x52632f),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x5821a6=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5821a6&&ig['domHandler']['hide'](_0x5821a6);

},'show':function(){
this['isShown']=!0x0;
var _0x84020f=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x84020f&&ig['domHandler']['show'](_0x84020f);

},'hide':function(){
this['isShown']=!0x1;
var _0x256a5e=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x256a5e&&ig['domHandler']['hide'](_0x256a5e);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x411dca=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x411dca?(ig['domHandler']['show'](_0x411dca),ig['domHandler']['attr'](_0x411dca,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xfebc70,_0x2b82ce){
this['parent'](),_0xfebc70=this['pos']['x'],_0x2b82ce=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0xfebc70&&this['prevPos']['y']===_0x2b82ce)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xfebc70,this['prevPos']['y']=_0x2b82ce);

},'draw':function(){
this['isReady']&&this['isShown']&&(ig['system']['context']['globalAlpha']=this['alpha'],ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']),ig['system']['context']['globalAlpha']=0x1);

},'createClickableOutboundLayer':function(){
var _0x1d7732=this['identifier'],_0xdb801b=this['invisImagePath'],_0x58ba47=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x58ba47,'id',_0x1d7732),ig['domHandler']['attr'](_0x58ba47,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x581ab3=ig['domHandler']['create']('a'),_0x2de02b=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2de02b,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2de02b,'src',_0xdb801b),_0xdb801b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x44cb35=ig['domHandler']['getElementById']('#canvas'),_0x44cb35=ig['domHandler']['getOffsets'](_0x44cb35),_0x50a898=_0x44cb35['left'],_0x3e7207=_0x44cb35['top'];
console['log'](_0x44cb35['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x44cb35=Math['floor'](_0x50a898+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3e7207=Math['floor'](_0x3e7207+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x50a898=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xdb801b=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x44cb35=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3e7207=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x50a898=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xdb801b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x44cb35=ig['domHandler']['getElementById']('#canvas'),_0x44cb35=ig['domHandler']['getOffsets'](_0x44cb35),_0x50a898=_0x44cb35['left'],_0x3e7207=_0x44cb35['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x44cb35=Math['floor'](_0x50a898+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3e7207=Math['floor'](_0x3e7207+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x50a898=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xdb801b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x44cb35=Math['floor'](_0x50a898+this['pos']['x']*_0xdb801b)+'px',_0x3e7207=Math['floor'](_0x3e7207+this['pos']['y']*_0xdb801b)+'px',_0x50a898=Math['floor'](this['size']['x']*_0xdb801b)+'px',_0xdb801b=Math['floor'](this['size']['y']*_0xdb801b)+'px');
ig['domHandler']['css'](_0x58ba47,{
'float':'left','position':'absolute','left':_0x44cb35,'top':_0x3e7207,'width':_0x50a898,'height':_0xdb801b,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x58ba47,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x581ab3,_0x2de02b),ig['domHandler']['appendChild'](_0x58ba47,_0x581ab3),ig['domHandler']['appendToBody'](_0x58ba47),ig['Fullscreen']['divs'][_0x1d7732]={

},ig['Fullscreen']['divs'][_0x1d7732]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x1d7732]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x1d7732]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x1d7732]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2d4829,_0x50ed1a,_0x3e480d){
switch(_0x3e480d){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2d4829,_0x50ed1a);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2d4829,_0x50ed1a);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2d4829,_0x50ed1a);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2d4829,_0x50ed1a);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2d4829,_0x50ed1a);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2d4829,_0x50ed1a);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2d4829,_0x50ed1a);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2d4829,_0x50ed1a);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2d4829,_0x50ed1a);
default:return this['toAnchorDefault'](_0x2d4829,_0x50ed1a);

}
},'toAnchorDefault':function(_0x504176,_0x5530f5){
return{
'x':_0x504176+(this['width']-this['originalWidth'])/0x2,'y':_0x5530f5+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x533401,_0x241fe6){
return{
'x':_0x533401+this['halfWidth'],'y':_0x241fe6+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x545e8b,_0xab6475){
return{
'x':_0x545e8b,'y':_0xab6475+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3e481e,_0x169097){
return{
'x':_0x3e481e+this['halfWidth'],'y':_0x169097
};

},'toAnchorRightMiddle':function(_0x3c35f9,_0x86310){
return{
'x':_0x3c35f9+this['width'],'y':_0x86310+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x320ad2,_0x30142c){
return{
'x':_0x320ad2+this['halfWidth'],'y':_0x30142c+this['height']
};

},'toAnchorTopLeft':function(_0x1115a5,_0x176858){
return{
'x':_0x1115a5,'y':_0x176858
};

},'toAnchorBottomLeft':function(_0x1038d0,_0x2054db){
return{
'x':_0x1038d0,'y':_0x2054db+this['height']
};

},'toAnchorTopRight':function(_0xfc7292,_0x5764a9){
return{
'x':_0xfc7292+this['width'],'y':_0x5764a9
};

},'toAnchorBottomRight':function(_0x579f8b,_0x392bdb){
return{
'x':_0x579f8b+this['width'],'y':_0x392bdb+this['height']
};

},'fromPos':function(){

},'fromPosDefault':function(){

},'fromPosCenterMiddle':function(){

},'fromPosLeftMiddle':function(){

},'fromPosTopCenter':function(){

},'fromPosRightMiddle':function(){

},'fromPosBottomCenter':function(){

},'fromPosTopLeft':function(){

},'fromPosBottomLeft':function(){

},'fromPosTopRight':function(){

},'fromPosBottomRight':function(){

},'drawScaledImage':function(_0x50ed64,_0x435878,_0x38e202,_0x39110e,_0x12ceea,_0x27fed3,_0x291228){
_0x27fed3||(_0x27fed3=0x0),_0x291228||(_0x291228=0x0);
var _0x294dfe=ig['system']['context'];
_0x294dfe['save'](),_0x294dfe['translate'](_0x435878,_0x38e202),(0x1!=_0x39110e||0x1!=_0x12ceea)&&_0x294dfe['scale'](_0x39110e,_0x12ceea),_0x50ed64['draw'](-_0x50ed64['width']*_0x27fed3,-_0x50ed64['height']*_0x291228),_0x294dfe['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x375789=window['innerWidth'],_0x1227e1=window['innerHeight'],_0x2113da=_0x375789/_0x1227e1,_0x4ed8f1=this['originalResolution']['x']/this['originalResolution']['y'],_0x2b7eca=0x0,_0x2294e1=0x0;
this['windowSize']=new Vector2(_0x375789,_0x1227e1),_0x2113da<_0x4ed8f1?(_0x2b7eca=this['originalResolution']['x'],_0x2294e1=_0x2b7eca/_0x2113da,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x2294e1/this['originalResolution']['y']):(_0x2294e1=this['originalResolution']['y'],_0x2b7eca=_0x2294e1*_0x2113da,ig['responsive']['scaleX']=_0x2b7eca/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x375789/_0x2b7eca,_0x1227e1/_0x2294e1),this['desktop']['actualResolution']=new Vector2(_0x2b7eca,_0x2294e1),this['mobile']['actualResolution']=new Vector2(_0x2b7eca,_0x2294e1),this['desktop']['actualSize']=new Vector2(_0x375789,_0x1227e1),this['mobile']['actualSize']=new Vector2(_0x375789,_0x1227e1),ig['responsive']['width']=_0x2b7eca,ig['responsive']['height']=_0x2294e1,ig['responsive']['halfWidth']=_0x2b7eca/0x2,ig['responsive']['halfHeight']=_0x2294e1/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x2d2940=0x0;
_0x2d2940<this['coreDivsToResize']['length'];
_0x2d2940++){
var _0x233d19=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2d2940]),_0x54ea45=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1ba47a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x54ea45&&(_0x54ea45=0x0),0x0>_0x1ba47a&&(_0x1ba47a=0x0),ig['domHandler']['resizeOffset'](_0x233d19,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x54ea45,_0x1ba47a);

}for(var _0x15b34c in this['adsToResize'])_0x2d2940=ig['domHandler']['getElementById']('#'+_0x15b34c),_0x233d19=ig['domHandler']['getElementById']('#'+_0x15b34c+'-Box'),_0x54ea45=(window['innerWidth']-this['adsToResize'][_0x15b34c]['box-width'])/0x2+'px',_0x1ba47a=(window['innerHeight']-this['adsToResize'][_0x15b34c]['box-height'])/0x2+'px',_0x2d2940&&ig['domHandler']['css'](_0x2d2940,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x233d19&&ig['domHandler']['css'](_0x233d19,{
'left':_0x54ea45,'top':_0x1ba47a
});
_0x2d2940=ig['domHandler']['getElementById']('#canvas'),_0x233d19=ig['domHandler']['getOffsets'](_0x2d2940),_0x2d2940=_0x233d19['left'],_0x233d19=_0x233d19['top'],_0x54ea45=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x15b34c in this['dynamicClickableEntityDivs'])_0x1ba47a=ig['domHandler']['getElementById']('#'+_0x15b34c),ig['domHandler']['css'](_0x1ba47a,{
'float':'left','position':'absolute','left':Math['floor'](_0x2d2940+this['dynamicClickableEntityDivs'][_0x15b34c]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x233d19+this['dynamicClickableEntityDivs'][_0x15b34c]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x15b34c]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x15b34c]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x15b34c]['font-size']&&ig['domHandler']['css'](_0x1ba47a,{
'font-size':this['dynamicClickableEntityDivs'][_0x15b34c]['font-size']*_0x54ea45+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'isResizing':!0x1,'reorient':function(){
this['isResizing']=!0x0,ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon']();
if(ig['game']){
if(ig['game']['onResizeScreen'])ig['game']['onResizeScreen']();
ig['game']['update'](),ig['game']['draw'](),this['isResizing']=!0x1;

}
},'resizeBabylon':function(){
var _0x5dc954=window['innerWidth'],_0xb505f6=window['innerHeight'],_0x3460ab=_0x5dc954/_0xb505f6,_0x8036a8=ig['responsive']['originalWidth'],_0x1facdb=ig['responsive']['originalHeight'],_0x58daf9=_0x8036a8/_0x1facdb,_0x389a95=Math['max'](_0x8036a8,_0x1facdb);
ig['ua']['mobile']&&(_0x389a95=0x280),minSize=Math['min'](_0x8036a8,_0x1facdb),_0x3460ab>_0x58daf9?(_0xb505f6>_0x1facdb&&(_0xb505f6=_0x1facdb),_0x5dc954=Math['floor'](window['innerWidth']/window['innerHeight']*_0xb505f6),_0x5dc954>_0x389a95&&(_0x5dc954=_0x389a95),_0xb505f6=Math['floor'](window['innerHeight']/window['innerWidth']*_0x5dc954)):(_0x5dc954>_0x8036a8&&(_0x5dc954=_0x8036a8),_0xb505f6=Math['floor'](window['innerHeight']/window['innerWidth']*_0x5dc954),_0xb505f6>_0x389a95&&(_0xb505f6=_0x389a95),_0x5dc954=Math['floor'](window['innerWidth']/window['innerHeight']*_0xb505f6)),_0x8036a8=_0x3460ab=0x1,window['innerWidth']>_0x389a95&&(_0x3460ab=window['innerWidth']/_0x389a95),window['innerHeight']>_0x389a95&&(_0x8036a8=window['innerHeight']/_0x389a95),wgl['system']['engine']['setSize'](_0x5dc954,_0xb505f6),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x3460ab,_0x8036a8)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x389a95&&(ig['gameScene']['zoomFactor']=_0x389a95/minSize),ig['wglW']=_0x5dc954,ig['wglH']=_0xb505f6,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x3e1259,_0x216521,_0x14dea9){
this['parent'](_0x3e1259,_0x216521,_0x14dea9),!this['anchorType']&&!_0x14dea9['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x3e1259,this['anchoredPositionY']=_0x216521;

},'setAnchoredPosition':function(_0x5a7faf,_0x4fd251,_0x2d909c){
_0x2d909c||(_0x2d909c='default'),this['anchorType']=_0x2d909c,this['anchoredPositionX']=_0x5a7faf,this['anchoredPositionY']=_0x4fd251;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3712ad=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3712ad['x'],this['pos']['y']=_0x3712ad['y'];

}
}
});

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x3aa17b,_0x385feb,_0x5d061d){
this['parent'](_0x3aa17b,_0x385feb,_0x5d061d),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x3aa17b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x385feb=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x3aa17b['chain'](_0x385feb),_0x3aa17b['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2fde74){
for(k in dynamicClickableEntityDivs)if(k==_0x2fde74)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2157e5,_0x3417f7,_0x38cb20){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2157e5)?(ig['game']['showOverlay']([_0x2157e5]),$('#'+_0x2157e5)['find']('[href]')['attr']('href',_0x3417f7)):this['createClickableOutboundLayer'](_0x2157e5,_0x3417f7,'media/graphics/misc/invisible.png',_0x38cb20));

},'createClickableOutboundLayer':function(_0x8fda66,_0x2950c8,_0x1b5f04,_0x177e25){
var _0x20aa5=ig['$new']('div');
_0x20aa5['id']=_0x8fda66,document['body']['appendChild'](_0x20aa5),_0x20aa5=$('#'+_0x20aa5['id']),_0x20aa5['css']('float','left'),_0x20aa5['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x432bd6=window['innerHeight']/mobileHeight,_0x5c6897=window['innerWidth']/mobileWidth;
_0x20aa5['css']('left',this['pos']['x']*_0x5c6897),_0x20aa5['css']('top',this['pos']['y']*_0x432bd6),_0x20aa5['css']('width',this['size']['x']*_0x5c6897),_0x20aa5['css']('height',this['size']['y']*_0x432bd6);

}else _0x432bd6=w/0x2-destW/0x2,_0x5c6897=h/0x2-destH/0x2,console['log'](_0x432bd6,_0x5c6897),_0x20aa5['css']('left',_0x432bd6+this['pos']['x']*multiplier),_0x20aa5['css']('top',_0x5c6897+this['pos']['y']*multiplier),_0x20aa5['css']('width',this['size']['x']*multiplier),_0x20aa5['css']('height',this['size']['y']*multiplier);
_0x177e25?_0x20aa5['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2950c8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b5f04+'\x27></a>'):_0x20aa5['html']('<a\x20href=\x27'+_0x2950c8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b5f04+'\x27></a>'),dynamicClickableEntityDivs[_0x8fda66]={

},dynamicClickableEntityDivs[_0x8fda66]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x8fda66]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x8fda66]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x8fda66]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x56d090,_0xd56517,_0x188dad){
this['parent'](_0x56d090,_0xd56517,_0x188dad),!ig['global']['wm']&&!isNaN(_0x188dad['zIndex'])&&(this['zIndex']=_0x188dad['zIndex']),_0x56d090=Math['floor'](0x100*Math['random']()),_0xd56517=Math['floor'](0x100*Math['random']()),_0x188dad=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x56d090+','+_0x188dad+','+_0xd56517+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x523d8f){
this['pos']=new Vector2(_0x523d8f['pos']['x'],_0x523d8f['pos']['y']),this['size']=new Vector2(_0x523d8f['size']['x'],_0x523d8f['size']['y']);
var _0x2633c6='more-games',_0x45a65f='www.google.com',_0x3ab1b5=!0x1;
_0x523d8f['div_layer_name']&&(_0x2633c6=_0x523d8f['div_layer_name']),_0x523d8f['link']&&(_0x45a65f=_0x523d8f['link']),_0x523d8f['newWindow']&&(_0x3ab1b5=_0x523d8f['newWindow']),this['createClickableLayer'](_0x2633c6,_0x45a65f,_0x3ab1b5);

},'createClickableLayer':function(_0x426a7c,_0x4a3ec4,_0x7c9d82){
this['identifier']=_0x426a7c;
var _0x2278d4=ig['domHandler']['getElementById']('#'+_0x426a7c);
_0x2278d4?(ig['domHandler']['show'](_0x2278d4),ig['domHandler']['attr'](_0x2278d4,'href',_0x4a3ec4)):this['createClickableOutboundLayer'](_0x426a7c,_0x4a3ec4,this['invisImagePath'],_0x7c9d82);

},'update':function(_0x576b0d,_0x5a5a59){
this['pos']['x']===_0x576b0d&&this['pos']['y']===_0x5a5a59||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x1fe94c,_0x5554bd,_0x590302,_0x334258){
var _0x5d7c16=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5d7c16,'id',_0x1fe94c);
var _0x540ac2=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x5d7c16,'mousedown',function(_0x28e19a){
_0x28e19a['preventDefault']();

}),_0x334258?(ig['domHandler']['attr'](_0x540ac2,'href',_0x5554bd),ig['domHandler']['attr'](_0x540ac2,'target','_blank')):ig['domHandler']['attr'](_0x540ac2,'href',_0x5554bd),_0x5554bd=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x5554bd,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x5554bd,'src',_0x590302),_0x590302=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x334258=ig['domHandler']['getElementById']('#canvas'),_0x334258=ig['domHandler']['getOffsets'](_0x334258);
var _0x2119a1=_0x334258['left'],_0x3dd94b=_0x334258['top'];
console['log'](_0x334258['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x334258=Math['floor'](_0x2119a1+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3dd94b=Math['floor'](_0x3dd94b+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2119a1=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x590302=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x334258=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3dd94b=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2119a1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x590302=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x334258=ig['domHandler']['getElementById']('#canvas'),_0x334258=ig['domHandler']['getOffsets'](_0x334258),_0x2119a1=_0x334258['left'],_0x3dd94b=_0x334258['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x334258=Math['floor'](_0x2119a1+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3dd94b=Math['floor'](_0x3dd94b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2119a1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x590302=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x334258=Math['floor'](_0x2119a1+this['pos']['x']*_0x590302)+'px',_0x3dd94b=Math['floor'](_0x3dd94b+this['pos']['y']*_0x590302)+'px',_0x2119a1=Math['floor'](this['size']['x']*_0x590302)+'px',_0x590302=Math['floor'](this['size']['y']*_0x590302)+'px');
ig['domHandler']['css'](_0x5d7c16,{
'float':'left','position':'absolute','left':_0x334258,'top':_0x3dd94b,'width':_0x2119a1,'height':_0x590302,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x5d7c16,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x540ac2,_0x5554bd),ig['domHandler']['appendChild'](_0x5d7c16,_0x540ac2),ig['domHandler']['appendToBody'](_0x5d7c16),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1fe94c]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1fe94c]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1fe94c]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1fe94c]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1fe94c]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4c727d,_0x19514a,_0xdbc715){
this['parent'](_0x4c727d,_0x19514a,_0xdbc715);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xdbc715&&_0xdbc715['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0xdbc715['div_layer_name']?_0xdbc715['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2aa425=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2aa425);

},'hide':function(){
var _0x3be2a1=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x3be2a1);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2aa1b5,_0x2a5e9e,_0x286346){
this['parent'](_0x2aa1b5,_0x2a5e9e,_0x286346);
if(_0x286346)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2aa1b5=_0x286346['div_layer_name'],console['log']('settings.centralize:',_0x286346['centralize']),_0x286346['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2aa1b5='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2aa1b5,'centralize':centralize
});

}catch(_0x3bce06){
console['log'](_0x3bce06);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-generic')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'responsive':!0x1,'anchor':'top-left','scale':{
'x':0x1,'y':0x1
},'offsetX':0x0,'offsetY':0x0,'alpha':0x1,'ignorePause':!0x0,'init':function(_0x3ecac7,_0x5e9593,_0x3e155e){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x3ecac7,_0x5e9593,_0x3e155e),this['pos']=new Vector2(_0x3ecac7,_0x5e9593),this['initPos']=this['pos']['clone'](),this['callback']=_0x3e155e['callback'],this['idleImage']=_0x3e155e['idleImage'],this['clickImage']=_0x3e155e['clickImage'],this['overlay']=_0x3e155e['overlay'],this['currentImage']=_0x3e155e['idleImage'],this['size']['x']=this['currentImage']['width'],this['size']['y']=this['currentImage']['height'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x3e155e['zIndex']?ig['game']['currentLayer']+0x3:_0x3e155e['zIndex'],this['updateButtonScaling'](this['scale']['x'],this['scale']['y'],!0x0);

},'updateButtonScaling':function(_0x233f26,_0x24d88a){
this['scaleX0']!=_0x233f26&&(this['scaleX0']=_0x233f26,this['scaleY0']=_0x24d88a||_0x233f26,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['currentImage']['width']*this['scaleX0'],this['size']['y']=this['currentImage']['height']*this['scaleY0']);

},'updateIdleImage':function(_0x57999d){
this['idleImage']!=_0x57999d&&(this['currentImage']=this['idleImage']=_0x57999d,this['size']['x']=this['currentImage']['width']*this['scaleX0'],this['size']['y']=this['currentImage']['height']*this['scaleY0'],this['imageSize']={
'x':this['currentImage']['width'],'y':this['currentImage']['height']
});

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x1f72cc=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x1f72cc)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),null!=this['clickImage']&&(this['currentImage']=this['clickImage']),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025),this['tweenScale']['start']());

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['currentImage']=this['idleImage'],this['isClicked']=!0x1,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['buttonCallback']();

}['bind'](this)
}),this['tweenScale']['start']());

},'leave':function(){
this['enabled']&&(this['currentImage']=this['idleImage'],this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0']);

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0,this['scale']['x']=this['scaleX2'],this['scale']['y']=this['scaleY2']);

},'update':function(){
if(!this['_killed']&&(this['parent'](),this['responsive']&&ig['sizeHandler']['isResizing'])){
var _0x4704df=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x4704df['x'],this['pos']['y']=_0x4704df['y'];

}
},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'updateOverlay':function(_0x32e622){
this['overlay']=_0x32e622;

},'draw':function(){
var _0x4bca18=ig['system']['context'];
_0x4bca18['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0x4bca18['scale'](this['scale']['x'],this['scale']['y']),_0x4bca18['globalAlpha']=this['alpha'],this['currentImage']&&this['currentImage']['draw'](-this['imageSize']['x']/0x2,-this['imageSize']['y']/0x2),this['withText']&&this['drawText'](),this['icon']&&this['icon']['draw'](this['iconPos']['x']-this['imageSize']['x']/0x2,this['iconPos']['y']-this['imageSize']['y']/0x2),_0x4bca18['globalAlpha']=0x1,_0x4bca18['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

},'addText':function(_0xa4e802){
this['withText']&&this['textFormat']['text']==_0xa4e802['text']||(this['withText']=!0x0,this['updateTextFormat'](_0xa4e802));

},'addIcon':function(_0x41c0af,_0x57a4c2,_0x383a23){
this['icon']=_0x41c0af,this['iconPos']={
'x':0x0,'y':0x0
},this['iconPos']['x']=_0x57a4c2,this['iconPos']['y']=_0x383a23;

},'removeText':function(){
this['withText']=!0x1;

},'updateTextFormat':function(_0x2145b6){
this['textFormat']={
'align':_0x2145b6['align']?_0x2145b6['align']:'center','verticalAlign':_0x2145b6['verticalAlign']?_0x2145b6['verticalAlign']:'middle','font':_0x2145b6['font']?_0x2145b6['font']:'36px\x20noir-pro-bold','fillStyle':_0x2145b6['fillStyle']?_0x2145b6['fillStyle']:'#FFFFFF','text':_0x2145b6['text']?_0x2145b6['text']:'DEFAULT','lineWidth':_0x2145b6['lineWidth']?_0x2145b6['lineWidth']:0x0,'strokeStyle':_0x2145b6['strokeStyle']?_0x2145b6['strokeStyle']:'#000000','strokeOffset':_0x2145b6['strokeOffset']?_0x2145b6['strokeOffset']:{
'x':0x0,'y':0x0
},'x':_0x2145b6['offset']?_0x2145b6['offset']['x']:0x0,'y':_0x2145b6['offset']?_0x2145b6['offset']['y']:0x0
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']=this['textFormat']['verticalAlign'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x12b26b){
null!=this['textFormat']&&(this['textFormat']['text']=_0x12b26b);

},'buttonCallback':function(){
null!=this['callback']&&this['callback']();

},'enableTween':function(){
this['tweenEnabled']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX3'],'y':this['scaleY3']
}
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['tweenScale']['start']();

},'disableTween':function(){
this['tweenEnabled']=!0x1,null!=this['tweenScale']&&(this['tweenScale']['stop'](),this['tweenScale']=null),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.1),this['tweenScale']['start']();

},'enable':function(_0x1b87c4){
if(!this['enabled']||!_0x1b87c4)this['enabled']=_0x1b87c4,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['clickImage']=this['idleImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-generic','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonGeneric['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3053f4,_0x392b4f,_0x1b9927){
this['parent'](_0x3053f4,_0x392b4f,_0x1b9927),this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'],ig['global']['wm']||(_0x1b9927['div_layer_name']?(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),this['div_layer_name']=_0x1b9927['div_layer_name']):this['div_layer_name']='more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'enable':function(_0xbbde6){
_0xbbde6?this['show']():this['hide']();
if(!this['enabled']||!_0xbbde6)this['enabled']=_0xbbde6,this['isOver']=!0x1;

},'show':function(){
var _0x1bc992=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1bc992&&ig['domHandler']['show'](_0x1bc992);

},'hide':function(){
var _0x278541=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x278541&&ig['domHandler']['hide'](_0x278541);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x16efa6){
this['objectArray']['push'](_0x16efa6);

},'clickObject':function(_0x1eb334){
this['isFirstPressed']&&'function'==typeof _0x1eb334['clicked']&&(_0x1eb334['clicked'](),this['addToClickedObjectList'](_0x1eb334)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1eb334['clicking']&&_0x1eb334['clicking'](),this['isReleased']&&'function'==typeof _0x1eb334['released']&&(_0x1eb334['released'](),this['removeFromClickedObjectList'](_0x1eb334));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x2ad223=null,_0x1da1f6=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1da1f6&&(_0x1da1f6=this['objectArray'][a]['zIndex'],_0x2ad223=this['objectArray'][a]);
if(null!=_0x2ad223)null!=this['hoveringItem']?this['hoveringItem']!=_0x2ad223&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2ad223['over']&&_0x2ad223['over']()):'function'==typeof _0x2ad223['over']&&_0x2ad223['over'](),this['hoveringItem']=_0x2ad223,this['clickObject'](_0x2ad223),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2ad223=0x0;
_0x2ad223<this['clickedObjectList']['length'];
_0x2ad223++)_0x1da1f6=this['clickedObjectList'][_0x2ad223],'function'==typeof _0x1da1f6['releasedOutside']&&_0x1da1f6['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x3eebde){
this['clickedObjectList']['push'](_0x3eebde);

},'removeFromClickedObjectList':function(_0x2a940e){
for(var _0x542aff=[],_0x22d296=0x0;
_0x22d296<this['clickedObjectList']['length'];
_0x22d296++){
var _0xb7e342=this['clickedObjectList'][_0x22d296];
_0xb7e342!=_0x2a940e&&_0x542aff['push'](_0xb7e342);

}this['clickedObjectList']=_0x542aff;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x5225c4,_0x357a4e,_0x1893f1){
this['parent'](_0x5225c4,_0x357a4e,_0x1893f1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x227166,_0x2eaea7,_0x46a0e7){
this['parent'](_0x227166,_0x2eaea7,_0x46a0e7),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x12ec60){
for(k in dynamicClickableEntityDivs)if(k==_0x12ec60)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5348cf,_0x4ab57d,_0xc4099f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5348cf)?(ig['game']['showOverlay']([_0x5348cf]),$('#'+_0x5348cf)['find']('[href]')['attr']('href',_0x4ab57d)):this['createClickableOutboundLayer'](_0x5348cf,_0x4ab57d,'media/graphics/misc/invisible.png',_0xc4099f));

},'createClickableOutboundLayer':function(_0x2b2595,_0x5d12a8,_0x43ee1f,_0x586544){
var _0x4e0a36=ig['$new']('div');
_0x4e0a36['id']=_0x2b2595,document['body']['appendChild'](_0x4e0a36),$('#'+_0x4e0a36['id'])['css']('float','left'),$('#'+_0x4e0a36['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x4e0a36['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x4e0a36['id'])['css']('position','absolute');
var _0x1f2f36=w/0x2-destW/0x2,_0x280737=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4e0a36['id'])['css']('left',this['pos']['x']),$('#'+_0x4e0a36['id'])['css']('top',this['pos']['y'])):($('#'+_0x4e0a36['id'])['css']('left',_0x1f2f36+this['pos']['x']*multiplier),$('#'+_0x4e0a36['id'])['css']('top',_0x280737+this['pos']['y']*multiplier)),_0x586544?$('#'+_0x4e0a36['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5d12a8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x43ee1f+'\x27></a>'):$('#'+_0x4e0a36['id'])['html']('<a\x20href=\x27'+_0x5d12a8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x43ee1f+'\x27></a>'),dynamicClickableEntityDivs[_0x2b2595]={

},dynamicClickableEntityDivs[_0x2b2595]['width']=$('#'+_0x4e0a36['id'])['width'](),dynamicClickableEntityDivs[_0x2b2595]['height']=$('#'+_0x4e0a36['id'])['height'](),dynamicClickableEntityDivs[_0x2b2595]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2b2595]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2487e2=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2487e2['length'];
i++)_0x2487e2[i]!=this&&(_0x2487e2[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x445a18=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x445a18['length'];
i++)_0x445a18[i]!=this&&(_0x445a18[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.transitions.grid')['defines'](function(){
Grid=ig['Class']['extend']({
'init':function(){
this['gridPos']={
'x':0x0,'y':0x0
},this['gridHSpeed']=-0x64,this['gridVSpeed']=0x14,this['gridWidth']=0x514,this['gridHeight']=0x320,this['prevAlpha']=0x1,this['gradientColorStop1']='#38AEF8',this['gradientColorStop2']='#8EDDFE';

},'update':function(){
this['gridPos']['x']+=ig['system']['tick']*this['gridHSpeed'],this['gridPos']['y']+=ig['system']['tick']*this['gridVSpeed'],this['gridPos']['x']<-this['gridWidth']&&(this['gridPos']['x']+=this['gridWidth']),this['gridPos']['y']>this['gridHeight']&&(this['gridPos']['y']-=this['gridHeight']);

},'draw':function(_0x5b477b,_0x64134e){
this['prevAlpha']=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=_0x5b477b;
for(var _0x5a3633=~~(ig['system']['width']/_0x64134e['width'])+0x1,_0x357b60=~~(ig['system']['height']/_0x64134e['height'])+0x1,_0x5a3633=_0x357b60>_0x5a3633?_0x357b60:_0x5a3633,_0x369574=_0x357b60=0x0,_0x84b4fe=0x0;
_0x84b4fe<_0x5a3633;
_0x84b4fe++)_0x64134e['draw'](this['gridPos']['x']+_0x357b60,this['gridPos']['y']+_0x369574),_0x64134e['draw'](this['gridPos']['x']+_0x357b60+this['gridWidth'],this['gridPos']['y']+_0x369574),_0x64134e['draw'](this['gridPos']['x']+_0x357b60,this['gridPos']['y']-this['gridHeight']+_0x369574),_0x64134e['draw'](this['gridPos']['x']+_0x357b60+this['gridWidth'],this['gridPos']['y']-this['gridHeight']+_0x369574),0x1<ig['responsive']['scaleY']?_0x369574+=_0x64134e['height']:_0x357b60+=_0x64134e['width'];
ig['system']['context']['globalAlpha']=this['prevAlpha'];

}
});

}),ig['baked']=!0x0,ig['module']('game.data.level-data')['defines'](function(){
LevelData=ig['Class']['extend']({
'road':{
'LENGTH':{
'NONE':0x0,'SHORT':0x19,'MEDIUM':0x32,'LONG':0x50
},'HILL':{
'NONE':0x0,'LOW':0xa,'MEDIUM':0x14,'HIGH':0x1e
},'CURVE':{
'NONE':0x0,'EASY':0x2,'MEDIUM':0x4,'HARD':0x6
}
},'speedUpSizeOffset':0.28,'levelData':[],'enabledTracks':[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa],'track1':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x19,-0x4,0xa],[0x32,0x4,0x0],[0x19,0x4,-0x14],[0x19,-0x4,0xa],[0x19,0x4,0xa],[0x19,-0x4,0x0],[0x19,-0x4,-0x14],[0x19,0x4,0xa],[0x19,0x0,0x0]],'track2':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x32,-0x4,0x1e],[0x32,0x4,-0xa],[0x19,0x0,-0xa],[0x32,-0x2,0x14],[0x32,0x6,-0xa],[0x19,0x2,-0xa],[0x32,-0x4,0xa],[0x19,0x4,0xa],[0x32,-0x2,-0x1e]],'track3':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x32,0x2,0x1e],[0x32,-0x2,0x1e],[0x19,-0x2,-0x1e],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,-0x2,0x1e],[0x32,0x6,-0x1e],[0x19,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x14],[0x19,0x0,-0x1e],[0x32,0x2,0xa]],'track4':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,0x4,-0x1e],[0x32,-0x2,0x1e],[0x32,0x2,-0x1e],[0x32,-0x6,0x1e],[0x32,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x0],[0x32,0x6,0x1e],[0x19,-0x2,-0x1e]],'track5':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x2,0x1e],[0x32,-0x4,0x1e],[0x32,0x4,-0x1e],[0x50,0x4,-0x1e],[0x32,-0x6,0x1e],[0x19,-0x6,0x1e],[0x32,0x6,-0x1e],[0x19,-0x4,0x14],[0x32,-0x6,-0x1e],[0x32,0x2,-0x1e]],'track6':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,0x0],[0x19,-0x6,-0x14],[0x32,0x6,-0x14],[0x19,0x4,0x0],[0x19,-0x6,0xa],[0x32,0x6,0x1e],[0x19,-0x4,-0xa],[0x19,0x6,-0x14],[0x19,-0x6,0x0],[0x32,-0x6,-0x14],[0x19,0x2,0x1e],[0x32,0x6,-0xa],[0x19,-0x6,0xa]],'track7':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x4,0x14],[0x32,-0x4,0x0],[0x19,-0x4,-0xa],[0x19,-0x2,-0x1e],[0x19,0x6,0x1e],[0x32,0x4,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,0x0],[0x19,0x6,0x0],[0x32,0x6,-0x14],[0x19,-0x6,0x1e],[0x19,-0x6,-0x14],[0x19,0x6,0x1e],[0x32,-0x4,-0xa]],'track8':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,-0x1e],[0x19,-0x6,0xa],[0x32,0x6,-0x14],[0x19,0x4,0x1e],[0x19,-0x6,-0xa],[0x32,0x6,0x1e],[0x19,0x4,-0x1e],[0x50,-0x6,0x14],[0x19,0x4,-0x14],[0x19,-0x6,0xa],[0x50,0x6,-0xa],[0x19,-0x6,0x14],[0x19,-0x6,-0x14]],'track9':[[0xa,0x0,0x0],[0x19,0x4,0x0],[0x32,-0x4,0x1e],[0x50,0x6,0x0],[0x50,-0x6,-0x14],[0x32,0x6,0x14],[0x19,-0x4,0x14],[0x19,-0x6,0x14],[0x50,0x6,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,-0x14],[0x19,-0x6,-0x14],[0x19,0x2,0x14],[0x32,-0x2,-0x14]],'track10':[[0xa,0x0,0x0],[0x19,-0x6,0x14],[0x19,0x4,0x1e],[0x19,-0x2,0xa],[0x32,0x6,-0x1e],[0x19,-0x6,-0x1e],[0x19,-0x4,-0x14],[0x32,-0x6,0x0],[0x50,0x6,0xa],[0x19,-0x6,-0x14],[0x32,0x6,0xa],[0x32,-0x6,-0xa],[0x19,-0x6,0x0],[0x19,0x6,0x14],[0x19,0x4,0xa]],'trackDefault':[[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0]],'speedUpStartingSegmentSpawnPos':0x78,'speedUpSegmentSpawnDistance':0x6e,'fuelStartingSegmentPos':0xb4,'fuelSegmentSpawnDistance':0xb4,'init':function(){
this['segmentLength']=0xc8,this['roadRotation']=0x0,this['groundSlice']=0x10,this['groundSliceCount']=0x0,this['initLevels']();

},'initLevels':function(){
for(var _0x260be5=0x0;
_0x260be5<this['enabledTracks']['length'];
_0x260be5++)this['initLevel'](this['enabledTracks'][_0x260be5]);

},'getTotalEnabledTracks':function(){
return this['enabledTracks']['length'];

},'resetTempData':function(){
this['tempSegments']=[],this['groundSliceCount']=this['roadRotation']=0x0,this['tempEndLineDistance']=this['tempEndLineSegment']=null,this['tempTrackLength']=0x0;

},'initLevel':function(_0x16c454){
var _0x5f480f={

};
this['resetTempData'](),this['initRoad'](_0x16c454),_0x5f480f['segments']=this['tempSegments'],_0x5f480f['endLineSegment']=this['tempEndLineSegment'],_0x5f480f['endLineDistance']=this['tempEndLineDistance'],_0x5f480f['trackLength']=this['tempTrackLength'],this['levelData']['push'](_0x5f480f);

},'initRoad':function(_0x2683c0){
_0x2683c0=this['track'+_0x2683c0],null==_0x2683c0&&(_0x2683c0=this['trackDefault']);
for(var _0x14cb61,_0x4e5588=0x0;
_0x4e5588<_0x2683c0['length'];
_0x4e5588++)_0x14cb61=_0x2683c0[_0x4e5588],this['addSegmentData'](_0x14cb61[0x0],_0x14cb61[0x1],_0x14cb61[0x2]);
this['setEndLineSegment'](),this['tempTrackLength']=this['tempSegments']['length']*this['segmentLength'];

},'initSpeedUp':function(){
for(var _0x57e7b4=this['speedUpStartingSegmentSpawnPos'];
_0x57e7b4<this['tempEndLineSegment']['index'];
_0x57e7b4+=this['speedUpSegmentSpawnDistance'])this['addSpeedUp'](_0x57e7b4,-0.5+Math['random'](0x64));

},'addSegmentData':function(_0x5dad76,_0x3f9e7b,_0x2e81b9){
this['addRoad'](_0x5dad76,_0x5dad76,_0x5dad76,_0x3f9e7b,_0x2e81b9);

},'addStraight':function(_0x13ce8a){
_0x13ce8a=_0x13ce8a||this['road']['LENGTH']['MEDIUM'],this['addRoad'](_0x13ce8a,_0x13ce8a,_0x13ce8a,0x0);

},'addHillCurve':function(_0x54af58,_0x553aba,_0x5c9c16){
_0x54af58=_0x54af58||this['road']['LENGTH']['MEDIUM'],_0x553aba=_0x553aba||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x54af58,_0x54af58,_0x54af58,_0x553aba,_0x5c9c16||0x0);

},'addHill':function(_0x6764ff,_0x1d4fc0){
_0x6764ff=_0x6764ff||this['road']['LENGTH']['MEDIUM'],_0x1d4fc0=_0x1d4fc0||this['road']['HILL']['MEDIUM'],this['addRoad'](_0x6764ff,_0x6764ff,_0x6764ff,0x0,_0x1d4fc0);

},'addCurve':function(_0x44066c,_0x24fd40){
_0x44066c=_0x44066c||this['road']['LENGTH']['MEDIUM'],_0x24fd40=_0x24fd40||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x44066c,_0x44066c,_0x44066c,_0x24fd40);

},'addDownhillToEnd':function(_0x1d1f62){
_0x1d1f62=_0x1d1f62||0xc8,this['addRoad'](_0x1d1f62,_0x1d1f62,_0x1d1f62,-this['road']['CURVE']['EASY'],-this['lastY']()/this['segmentLength']);

},'addLowRollingHills':function(_0x158e7c,_0x27c6b0){
_0x158e7c=_0x158e7c||this['road']['LENGTH']['SHORT'],_0x27c6b0=_0x27c6b0||this['road']['HILL']['LOW'],this['addRoad'](_0x158e7c,_0x158e7c,_0x158e7c,0x0,_0x27c6b0/0x2),this['addRoad'](_0x158e7c,_0x158e7c,_0x158e7c,0x0,-_0x27c6b0),this['addRoad'](_0x158e7c,_0x158e7c,_0x158e7c,0x0,_0x27c6b0),this['addRoad'](_0x158e7c,_0x158e7c,_0x158e7c,0x0,0x0),this['addRoad'](_0x158e7c,_0x158e7c,_0x158e7c,0x0,_0x27c6b0/0x2),this['addRoad'](_0x158e7c,_0x158e7c,_0x158e7c,0x0,0x0);

},'addSCurves':function(){
this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['MEDIUM']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['MEDIUM']);

},'addRoad':function(_0x29ea70,_0x1741ad,_0x58e9c2,_0x20b427,_0x4d0692){
var _0x4cffd2=this['lastY']();
_0x4d0692=_0x4cffd2+this['toInt'](_0x4d0692,0x0)*this['segmentLength'];
var _0x57615e,_0x5dd8f9=_0x29ea70+_0x1741ad+_0x58e9c2;
for(_0x57615e=0x0;
_0x57615e<_0x29ea70;
_0x57615e++)this['addSegment'](this['easeIn'](0x0,_0x20b427,_0x57615e/_0x29ea70),this['easeInOut'](_0x4cffd2,_0x4d0692,_0x57615e/_0x5dd8f9));
for(_0x57615e=0x0;
_0x57615e<_0x1741ad;
_0x57615e++)this['addSegment'](_0x20b427,this['easeInOut'](_0x4cffd2,_0x4d0692,(_0x29ea70+_0x57615e)/_0x5dd8f9));
for(_0x57615e=0x0;
_0x57615e<_0x58e9c2;
_0x57615e++)this['addSegment'](this['easeInOut'](_0x20b427,0x0,_0x57615e/_0x58e9c2),this['easeInOut'](_0x4cffd2,_0x4d0692,(_0x29ea70+_0x1741ad+_0x57615e)/_0x5dd8f9));

},'addSpeedUp':function(_0x1c4d03,_0x262fab){
_0x1c4d03-=0x5;
if(this['tempSegments']['length']>_0x1c4d03+0x3){
for(var _0x4f0974=0x0;
0x5>_0x4f0974;
_0x4f0974++)this['tempSegments'][_0x1c4d03+_0x4f0974]['speedUpData']['enabled']=!0x0,this['tempSegments'][_0x1c4d03+_0x4f0974]['speedUpData']['sliceCount']=0x4-_0x4f0974,this['tempSegments'][_0x1c4d03+_0x4f0974]['speedUpData']['offset']=_0x262fab,this['tempSegments'][_0x1c4d03+_0x4f0974]['speedUpData']['minOffset']=_0x262fab-this['speedUpSizeOffset'],this['tempSegments'][_0x1c4d03+_0x4f0974]['speedUpData']['maxOffset']=_0x262fab+this['speedUpSizeOffset'];

}
},'addSpeedUp2':function(_0x3697b3,_0x3be3df,_0x182b70){
_0x3697b3-=0x5;
for(var _0xa65885=0x0;
0x5>_0xa65885;
_0xa65885++)_0x182b70[_0x3697b3+_0xa65885]['speedUpData']['enabled']=!0x0,_0x182b70[_0x3697b3+_0xa65885]['speedUpData']['sliceCount']=0x4-_0xa65885,_0x182b70[_0x3697b3+_0xa65885]['speedUpData']['offset']=_0x3be3df,_0x182b70[_0x3697b3+_0xa65885]['speedUpData']['minOffset']=_0x3be3df-this['speedUpSizeOffset'],_0x182b70[_0x3697b3+_0xa65885]['speedUpData']['maxOffset']=_0x3be3df+this['speedUpSizeOffset'];

},'addSegment':function(_0x2cc2e9,_0x213c38){
var _0x3fa8d2=this['tempSegments']['length'];
this['roadRotation']+=0.24544562015*_0x2cc2e9,this['tempSegments']['push']({
'index':_0x3fa8d2,'p1':{
'world':{
'y':this['lastY'](),'z':_0x3fa8d2*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x213c38,'z':(_0x3fa8d2+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x2cc2e9,'segmentRotation':this['roadRotation'],'groundSliceCount':this['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
}),this['groundSliceCount']--,0x0>this['groundSliceCount']&&(this['groundSliceCount']=this['groundSlice']-0x1);

},'setEndLineSegment':function(){
this['tempEndLineSegment']=this['tempSegments'][this['tempSegments']['length']-0x1],this['tempEndLineDistance']=this['tempEndLineSegment']['index']*this['segmentLength'];

},'lastY':function(){
return 0x0==this['tempSegments']['length']?0x0:this['tempSegments'][this['tempSegments']['length']-0x1]['p2']['world']['y'];

},'toInt':function(_0x12d3ee,_0x51417e){
if(null!==_0x12d3ee){
var _0x3782c3=parseInt(_0x12d3ee,0xa);
if(!isNaN(_0x3782c3))return _0x3782c3;

}return this['toInt'](_0x51417e,0x0);

},'easeIn':function(_0x503812,_0x469e51,_0x27b10e){
return _0x503812+(_0x469e51-_0x503812)*Math['pow'](_0x27b10e,0x2);

},'easeOut':function(_0x5f44f9,_0x5e8b29,_0x3526f5){
return _0x5f44f9+(_0x5e8b29-_0x5f44f9)*(0x1-Math['pow'](0x1-_0x3526f5,0x2));

},'easeInOut':function(_0x41686f,_0x522157,_0xc6fc8d){
return _0x41686f+(_0x522157-_0x41686f)*(-Math['cos'](_0xc6fc8d*Math['PI'])/0x2+0.5);

},'getFixedPRN':function(_0x376f68,_0x40b2d4){
var _0xe307fb=0x64*_0x376f68+_0x40b2d4+0x6d2b79f5,_0xe307fb=Math['imul'](_0xe307fb^_0xe307fb>>>0xf,_0xe307fb|0x1),_0xe307fb=_0xe307fb^_0xe307fb+Math['imul'](_0xe307fb^_0xe307fb>>>0x7,_0xe307fb|0x3d);
return((_0xe307fb^_0xe307fb>>>0xe)>>>0x0)/0x100000000;

},'getLevelData':function(_0x374933){
if(_0x374933<=this['levelData']['length']&&0x0<_0x374933){
_0x374933=this['levelData'][_0x374933-0x1];
for(var _0x347757={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x5a407b=0x0;
_0x5a407b<_0x374933['segments']['length'];
_0x5a407b++)_0x347757['segments']['push']({
'index':_0x5a407b,'p1':{
'world':{
'y':_0x374933['segments'][_0x5a407b]['p1']['world']['y'],'z':_0x374933['segments'][_0x5a407b]['p1']['world']['z']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x374933['segments'][_0x5a407b]['p2']['world']['y'],'z':_0x374933['segments'][_0x5a407b]['p2']['world']['z']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0x374933['segments'][_0x5a407b]['curve'],'segmentRotation':_0x374933['segments'][_0x5a407b]['segmentRotation'],'groundSliceCount':_0x374933['segments'][_0x5a407b]['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x347757['endLineSegment']=_0x347757['segments'][_0x347757['segments']['length']-0x1],_0x347757['endLineDistance']=_0x374933['endLineDistance'],_0x347757['trackLength']=_0x374933['trackLength'],_0x347757;

}return null;

},'resetSegments':function(_0x495280){
for(var _0x42024b=0x0;
_0x42024b<_0x495280['length'];
_0x42024b++)_0x495280[_0x42024b]['sprites']=[],_0x495280[_0x42024b]['cars']=[],_0x495280[_0x42024b]['smokes']=[],_0x495280[_0x42024b]['speedups']=[],_0x495280[_0x42024b]['collectibles']=[];

},'copyLevel':function(_0xc38a13,_0x3f9fec){
for(var _0x4a879e={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x236075=0x0;
_0x236075<_0xc38a13['segments']['length'];
_0x236075++)_0x4a879e['segments']['push']({
'index':_0x3f9fec['index']+0x1+_0x236075,'p1':{
'world':{
'y':_0x3f9fec['p2']['world']['y']+_0xc38a13['segments'][_0x236075]['p1']['world']['y'],'z':_0x3f9fec['p2']['world']['z']+_0x236075*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x3f9fec['p2']['world']['y']+_0xc38a13['segments'][_0x236075]['p2']['world']['y'],'z':_0x3f9fec['p2']['world']['z']+(_0x236075+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'collectibles':[],'curve':_0xc38a13['segments'][_0x236075]['curve']+_0x3f9fec['curve'],'segmentRotation':_0xc38a13['segments'][_0x236075]['segmentRotation']+_0x3f9fec['segmentRotation'],'groundSliceCount':_0xc38a13['segments'][_0x236075]['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x4a879e['endLineSegment']=_0x4a879e['segments'][_0x4a879e['segments']['length']-0x1],_0x4a879e['endLineDistance']=_0xc38a13['endLineDistance'],_0x4a879e['trackLength']=_0xc38a13['trackLength'],_0x4a879e;

},'getNextLevel':function(_0x72ba0e,_0x2085d2){
return this['copyLevel'](this['levelData'][_0x72ba0e-0x1],_0x2085d2);

},'initSpeedUpPlatform':function(_0xaec180,_0x3358d7){
for(var _0x558023=_0x3358d7;
_0x558023<_0xaec180['length'];
_0x558023++)_0x558023<this['speedUpStartingSegmentSpawnPos']||0x0==(_0x558023-this['speedUpStartingSegmentSpawnPos'])%this['speedUpSegmentSpawnDistance']&&this['addSpeedUp2'](_0x558023,-0.5+Math['random'](),_0xaec180);

},'getFuelSpawnPoints':function(_0x5d0f99,_0xa3da0a){
return this['getSpawnPoints'](_0x5d0f99,_0xa3da0a,this['fuelStartingSegmentPos'],this['fuelSegmentSpawnDistance']);

},'getSpawnPoints':function(_0x18f37b,_0x32f8e1,_0x3162d0,_0x4f2665){
for(var _0x18df4b=[];
_0x32f8e1<_0x18f37b;
_0x32f8e1++)0x0==(_0x32f8e1-_0x3162d0)%_0x4f2665&&0x0<=_0x32f8e1-_0x3162d0&&_0x18df4b['push'](_0x32f8e1);
return _0x18df4b;

}
});

}),ig['baked']=!0x0,ig['module']('game.utilities.name-and-avatar')['defines'](function(){
NameAndAvatar=ig['Class']['extend']({
'BOT_NAMES':'Adam\x20amanda19\x20ashley91\x20Astroboy\x20Ava\x20Bender\x20Brian\x20bubbles\x20C-3PO\x20caroline\x20cody95\x20DaviD\x20DIANE\x20Dracoola\x20EDI\x20eric108\x20EVE\x20F3LIX\x20GLaDOS\x20HAL-9000\x20james07\x20jeanxo\x20Jessica\x20Johnny5\x20JoycE\x20julie404\x20KAT13\x20KEVIN\x20Kira\x20KITT\x20lisa\x20michael\x20nic0le\x20nich0las\x20REbEcCa\x20rose\x20RuSSeLL\x20scott\x20SHODAN\x20Siri\x20steven\x20Teddy\x20Tedomi\x20THOR\x20tinacook\x20WALL-E\x20Zorro\x20Abe\x20Abraham\x20Abigail\x20Alex\x20Alexander\x20Adelaide\x20Arch\x20Archie\x20Allie\x20Alice\x20Augustus\x20Barbara\x20Bart\x20Bartholomew\x20Becky\x20Cager\x20Bella\x20Isabella\x20Chan\x20Elizabeth\x20Con\x20Cornelius\x20Beth\x20Cuddy\x20Betty\x20Cyrus\x20Richard\x20Derrick\x20Barney\x20Sabrina\x20Robert\x20Carrie\x20Dyer\x20Cassie\x20Cassandra\x20Cindy\x20Cynthia\x20Luciana\x20Fanny\x20Nathaniel\x20Clara\x20Clarinda\x20Fate\x20Cleophas\x20Fred\x20Frederick\x20Connie\x20Constance\x20Eugene\x20Crece\x20Gus\x20August\x20Harold\x20Henry\x20Philadelphia\x20Hamilton\x20Damaris\x20Hank\x20Dolly\x20Dorothy\x20Harry\x20Theodosia\x20Edie\x20Isaac\x20Ellen\x20Eleanor\x20Jack\x20Jackson\x20John\x20Jacob\x20Marietta\x20Jeremy\x20Jerry\x20Gerald\x20Jude\x20Frankie\x20Frances\x20Flora\x20Hezekiah\x20Kit\x20Christopher\x20Larry\x20Lawrence\x20Virginia\x20Malcolm\x20Nate\x20Edwin\x20Edward\x20Harriet\x20Newton\x20Ollie\x20Oliver\x20Hermione\x20Patrick\x20Aquilla\x20Quill\x20Jenny\x20Jane\x20Janet\x20Rias\x20Zachariah\x20Judy\x20Sandy\x20Julie\x20Julia\x20Kate\x20Kathleen\x20Tad\x20Christina\x20Ming\x20Kitty\x20Azariah\x20Ismael\x20Virgil\x20Theo\x20William\x20Angeline\x20Wiley\x20Olive\x20Charlotte\x20Lollie\x20Amanda\x20Mary\x20Margaret\x20Martha\x20Amelia\x20Jemima\x20Mini\x20Anna\x20Agnes\x20Helen\x20Nancy\x20Joan\x20Phil\x20Rana\x20Ratna\x20Monica\x20Irene\x20Cecily\x20Susan\x20Susannah\x20Natalie\x20Zaha\x20Song\x20Dijk\x20Dipsi\x20Lala\x20Karim\x20Paul\x20Whyne\x20Riawan\x20Ridwan\x20Kamil'['split']('\x20'),'NO_AVAILABLE_NAME':'NO\x20AVAILABLE\x20NAME','init':function(){
this['resetAvailableNames']();

},'resetAvailableNames':function(){
this['availableNameIndex']=[];
for(var _0x5cab6f=0x0;
_0x5cab6f<this['BOT_NAMES']['length'];
_0x5cab6f++)this['availableNameIndex']['push'](_0x5cab6f);

},'getRandomName':function(){
return this['BOT_NAMES'][Math['floor'](Math['random']()*this['BOT_NAMES']['length'])];

},'getNonRepeatingRandomName':function(){
if(0x0<this['availableNameIndex']['length']){
randomIndex=Math['floor'](Math['random']()*this['availableNameIndex']['length']);
var _0x90118c=this['BOT_NAMES'][this['availableNameIndex'][randomIndex]];
return this['availableNameIndex']['splice'](randomIndex,0x1),_0x90118c;

}return this['NO_AVAILABLE_NAME'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x494ec9,_0x3eaee8,_0x55f841){
this['parent'](_0x494ec9,_0x3eaee8,_0x55f841),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x1a4532,_0x3c95be,_0x32e43f,_0x36c715,_0xaf9be1){
return _0x1a4532={
'x':_0x3c95be,'y':_0x32e43f,'width':_0x36c715,'height':_0xaf9be1,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x1a4532
},this['objects']['push'](_0x1a4532),_0x1a4532;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x57bc02=ig['system']['tick'];
_0x57bc02>0x1/0x3c&&(_0x57bc02=0x1/0x3c),this['updateLocalTween'](_0x57bc02),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x37fef9){

}
},'addLocalDelayedCall':function(_0x55906f,_0x24a5e8){
this['addLocalTweenTo'](null,{

},_0x55906f,this['easeNone'],0x0,_0x24a5e8);

},'addLocalTweenTo':function(_0x5f2125,_0x152861,_0x656c7a,_0x551d54,_0x584a76,_0x3bb5de){
'undefined'==typeof _0x584a76&&(_0x584a76=0x0),'undefined'==typeof _0x551d54&&(_0x551d54=this['easeNone']),'undefined'==typeof _0x3bb5de&&(_0x3bb5de=null),_0x656c7a={
'obj':_0x5f2125,'endProperties':_0x152861,'duration':_0x656c7a,'easing':_0x551d54,'delay':_0x584a76,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x3bb5de
};
for(var _0x187ada in _0x152861)Object['hasOwnProperty']['call'](_0x152861,_0x187ada)&&(_0x656c7a['startProperties'][_0x187ada]=_0x5f2125[_0x187ada],_0x656c7a['deltaProperties'][_0x187ada]=_0x152861[_0x187ada]-_0x5f2125[_0x187ada]);
this['localTweens']['push'](_0x656c7a);

},'updateLocalTween':function(_0x379f43){
for(var _0xac7402=0x0;
_0xac7402<this['localTweens']['length'];
_0xac7402++){
var _0x1a013b=this['localTweens'][_0xac7402];
if(0x0<_0x1a013b['delay'])_0x1a013b['delay']-=_0x379f43;
else{
_0x1a013b['elapsed']+=_0x379f43;
for(var _0x3d95be in _0x1a013b['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x1a013b['deltaProperties'],_0x3d95be)){
var _0xe7ca75=_0x1a013b['deltaProperties'][_0x3d95be],_0x252ccb=_0x1a013b['startProperties'][_0x3d95be],_0x57f38e=_0x1a013b['easing'],_0x55428c=_0x1a013b['elapsed']/_0x1a013b['duration'];
0x1<_0x55428c&&(_0x55428c=0x1),_0x55428c=_0x57f38e(_0x55428c),_0x1a013b['obj'][_0x3d95be]=_0x252ccb+_0xe7ca75*_0x55428c;

}if(_0x1a013b['elapsed']>=_0x1a013b['duration']&&(this['localTweens']['splice'](_0xac7402,0x1),_0xac7402--,_0x1a013b['onComplete']))_0x1a013b['onComplete']();

}
}
},'quadOut':function(_0x25fbbe){
return-_0x25fbbe*(_0x25fbbe-0x2);

},'quartOut':function(_0x59bc6e){
return-(--_0x59bc6e*_0x59bc6e*_0x59bc6e*_0x59bc6e-0x1);

},'backOut':function(_0x62f4bd){
return(_0x62f4bd-=0x1)*_0x62f4bd*(2.70158*_0x62f4bd+1.70158)+0x1;

},'easeNone':function(_0x53ac34){
return _0x53ac34;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x514a32=ig['system']['context'];
_0x514a32['fillStyle']='#ffffff',_0x514a32['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x514a32=0x0;
_0x514a32<this['objects']['length'];
_0x514a32++){
var _0x23c008=this['objects'][_0x514a32];
0x1<_0x23c008['alpha']&&(_0x23c008['alpha']=0x1);
if(0x0!=_0x23c008['scaleX']&&0x0!=_0x23c008['scaleY']&&0x0<_0x23c008['alpha'])this[_0x23c008['drawFunctionName']](_0x23c008);

}
}
},'drawLogoShield':function(_0x5d229f){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x540e8a=this['logoCanvas']['getContext']('2d'),_0x38cac3=_0x5d229f['width']*_0x5d229f['scaleX'],_0xe8cad0=_0x5d229f['height']*_0x5d229f['scaleY'],_0x33ec8c=0x0,_0x413200=0x0;
_0x540e8a['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x540e8a['save'](),_0x540e8a['fillStyle']='#e35026',_0x540e8a['beginPath'](),_0x540e8a['moveTo'](_0x33ec8c+0.06*_0x38cac3,_0x413200),_0x540e8a['lineTo'](_0x33ec8c+0.94*_0x38cac3,_0x413200),_0x540e8a['lineTo'](_0x33ec8c+0.86*_0x38cac3,_0x413200+0.89*_0xe8cad0),_0x540e8a['lineTo'](_0x33ec8c+0.5*_0x38cac3,_0x413200+_0xe8cad0),_0x540e8a['lineTo'](_0x33ec8c+0.14*_0x38cac3,_0x413200+0.89*_0xe8cad0),_0x540e8a['closePath'](),_0x540e8a['fill'](),_0x540e8a['fillStyle']='#ee652b',_0x540e8a['beginPath'](),_0x540e8a['moveTo'](_0x33ec8c+0.5*_0x38cac3,_0x413200+0.07*_0xe8cad0),_0x540e8a['lineTo'](_0x33ec8c+0.86*_0x38cac3,_0x413200+0.07*_0xe8cad0),_0x540e8a['lineTo'](_0x33ec8c+0.79*_0x38cac3,_0x413200+0.84*_0xe8cad0),_0x540e8a['lineTo'](_0x33ec8c+0.5*_0x38cac3,_0x413200+0.92*_0xe8cad0),_0x540e8a['closePath'](),_0x540e8a['fill'](),_0x540e8a['restore'](),_0x33ec8c=ig['system']['width']/0x2+_0x5d229f['x']-_0x38cac3/0x2,_0x413200=ig['system']['height']/0x2+_0x5d229f['y']-_0xe8cad0/0x2,_0x540e8a=ig['system']['context'],_0x540e8a['globalAlpha']=_0x5d229f['alpha'],_0x540e8a['drawImage'](this['logoCanvas'],0x0,0x0,_0x38cac3,_0xe8cad0,_0x33ec8c,_0x413200,_0x38cac3,_0xe8cad0),_0x540e8a['globalAlpha']=0x1;

},'drawLetterM':function(_0x2e5d9c){
var _0x1c08f7=ig['system']['context'],_0x16b8be=_0x2e5d9c['width']*_0x2e5d9c['scaleX'],_0x2a7912=_0x2e5d9c['height']*_0x2e5d9c['scaleY'],_0x31be0e=ig['system']['width']/0x2+_0x2e5d9c['x']-_0x16b8be/0x2,_0x1822c0=ig['system']['height']/0x2+_0x2e5d9c['y']-_0x2a7912/0x2;
_0x1c08f7['save'](),_0x1c08f7['globalAlpha']=_0x2e5d9c['alpha'],_0x1c08f7['fillStyle']='#ffffff',_0x1c08f7['beginPath'](),_0x1c08f7['moveTo'](_0x31be0e+0.25*_0x16b8be,_0x1822c0+0.2*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.4*_0x16b8be,_0x1822c0+0.2*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.5*_0x16b8be,_0x1822c0+0.37*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.6*_0x16b8be,_0x1822c0+0.2*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.75*_0x16b8be,_0x1822c0+0.2*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.75*_0x16b8be,_0x1822c0+0.7*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.6*_0x16b8be,_0x1822c0+0.7*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.6*_0x16b8be,_0x1822c0+0.45*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.5*_0x16b8be,_0x1822c0+0.63*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.4*_0x16b8be,_0x1822c0+0.45*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.4*_0x16b8be,_0x1822c0+0.7*_0x2a7912),_0x1c08f7['lineTo'](_0x31be0e+0.25*_0x16b8be,_0x1822c0+0.7*_0x2a7912),_0x1c08f7['closePath'](),_0x1c08f7['fill'](),_0x1c08f7['globalAlpha']=0x1,_0x1c08f7['restore']();

},'drawText':function(_0x2d7210){
if(ig['splashLogoFontLoaded']){
var _0x1b311a=ig['system']['context'],_0x58d8cb=_0x2d7210['height']*_0x2d7210['scaleY'],_0x1062cd=ig['system']['width']/0x2+_0x2d7210['x'],_0x4809c7=ig['system']['height']/0x2+_0x2d7210['y'];
_0x1b311a['save'](),_0x1b311a['globalAlpha']=_0x2d7210['alpha'],_0x2d7210=Math['round'](0x73/0x98*_0x58d8cb);
var _0x58b4e8=Math['round'](0x3e/0x98*_0x58d8cb);
_0x1b311a['textAlign']='left',_0x1b311a['fillStyle']='#316198',_0x1b311a['font']=_0x2d7210+'px\x20logofont',_0x1b311a_0x1b311a['font']=_0x58b4e8+'px\x20logofont',_0x1b311a['fillText']('HTML5\x20gaming\x20solutions',_0x1062cd-0.02*_0x58b4e8,_0x4809c7+_0x58d8cb-0.1*_0x58b4e8),_0x1b311a['globalAlpha']=0x1,_0x1b311a['restore']();

}
},'drawCover':function(_0x20bf4c){
var _0x3efa9f=ig['system']['context'],_0x131fb7=ig['system']['width']/0x2+_0x20bf4c['x'];
_0x3efa9f['save'](),_0x3efa9f['globalAlpha']=_0x20bf4c['alpha'],_0x3efa9f['fillStyle']='#ffffff',_0x3efa9f['fillRect'](_0x131fb7-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x3efa9f['globalAlpha']=0x1,_0x3efa9f['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x2230d2=function(_0x4c5c14,_0x275d60){
document['addEventListener']?_0x4c5c14['addEventListener']('scroll',_0x275d60,!0x1):_0x4c5c14['attachEvent']('scroll',_0x275d60);

},_0x25e0b3=function(_0x219d30){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x219d30)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x1d5eb4=function(_0x305945,_0x128a8b){
_0x305945['a']['style']['cssText']='max-width:none;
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
font:'+_0x128a8b+';
';

},_0x545818=function(_0x5b067c){
var _0x4f29a2=_0x5b067c['a']['offsetWidth'],_0x4cc911=_0x4f29a2+0x64;
return _0x5b067c['f']['style']['width']=_0x4cc911+'px',_0x5b067c['c']['scrollLeft']=_0x4cc911,_0x5b067c['b']['scrollLeft']=_0x5b067c['b']['scrollWidth']+0x64,_0x5b067c['g']!==_0x4f29a2?(_0x5b067c['g']=_0x4f29a2,!0x0):!0x1;

},_0x52bbc5=function(_0x932d19,_0x53ea39){
function _0x2208d0(){
var _0xe98f71=_0x3f71bf;
_0x545818(_0xe98f71)&&_0xe98f71['a']['parentNode']&&_0x53ea39(_0xe98f71['g']);

}var _0x3f71bf=_0x932d19;
_0x2230d2(_0x932d19['b'],_0x2208d0),_0x2230d2(_0x932d19['c'],_0x2208d0),_0x545818(_0x932d19);

},_0x4cb931=function(_0x579241,_0x4dda2e){
var _0x2afe56=_0x4dda2e||{

};
this['family']=_0x579241,this['style']=_0x2afe56['style']||'normal',this['weight']=_0x2afe56['weight']||'normal',this['stretch']=_0x2afe56['stretch']||'normal';

},_0x47cc11=function(){
return null===_0x1ba38f&&(_0x1ba38f=!!document['fonts']),_0x1ba38f;

},_0x143398=function(){
if(null===_0x1bea2b){
var _0x214b2c=document['createElement']('div');
try{
_0x214b2c['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3c7e59){

}_0x1bea2b=''!==_0x214b2c['style']['font'];

}return _0x1bea2b;

},_0x36bc=function(_0x50527a,_0x4d17ce){
return[_0x50527a['style'],_0x50527a['weight'],_0x143398()?_0x50527a['stretch']:'','100px',_0x4d17ce]['join']('\x20');

},_0x598d1c=null,_0x5824fc=null,_0x1bea2b=null,_0x1ba38f=null;
_0x4cb931['prototype']['load']=function(_0x1fde01,_0x59daf4){
var _0x2c22a5=this,_0x4f6466=_0x1fde01||'BESbswy',_0x1cfd84=0x0,_0x3d0a88=_0x59daf4||0xbb8,_0x1080a7=new Date()['getTime']();
return new Promise(function(_0x596cc2,_0x3be81f){
var _0x46df22;
if(_0x46df22=_0x47cc11())null===_0x5824fc&&(_0x47cc11()&&/Apple/['test'](window['navigator']['vendor'])?(_0x46df22=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5824fc=!!_0x46df22&&0x25b>parseInt(_0x46df22[0x1],0xa)):_0x5824fc=!0x1),_0x46df22=!_0x5824fc;
if(_0x46df22){
_0x46df22=new Promise(function(_0x1e7305,_0x40d39b){
function _0x7eff9f(){
new Date()['getTime']()-_0x1080a7>=_0x3d0a88?_0x40d39b(Error(''+_0x3d0a88+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x36bc(_0x2c22a5,'\x22'+_0x2c22a5['family']+'\x22'),_0x4f6466)['then'](function(_0xdd1248){
0x1<=_0xdd1248['length']?_0x1e7305():setTimeout(_0x7eff9f,0x19);

},_0x40d39b);

}_0x7eff9f();

});
var _0x7497a5=new Promise(function(_0x305db8,_0x541e09){
_0x1cfd84=setTimeout(function(){
_0x541e09(Error(''+_0x3d0a88+'ms\x20timeout\x20exceeded'));

},_0x3d0a88);

});
Promise['race']([_0x7497a5,_0x46df22])['then'](function(){
clearTimeout(_0x1cfd84),_0x596cc2(_0x2c22a5);

},_0x3be81f);

}else{
var _0xf47337=function(){
function _0x18abac(){
var _0x253f34;
if(_0x253f34=-0x1!=_0x4cfb56&&-0x1!=_0xd5fe53||-0x1!=_0x4cfb56&&-0x1!=_0x37e222||-0x1!=_0xd5fe53&&-0x1!=_0x37e222)(_0x253f34=_0x4cfb56!=_0xd5fe53&&_0x4cfb56!=_0x37e222&&_0xd5fe53!=_0x37e222)||(null===_0x598d1c&&(_0x253f34=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x598d1c=!!_0x253f34&&(0x218>parseInt(_0x253f34[0x1],0xa)||0x218===parseInt(_0x253f34[0x1],0xa)&&0xb>=parseInt(_0x253f34[0x2],0xa))),_0x253f34=_0x598d1c&&(_0x4cfb56==_0x504536&&_0xd5fe53==_0x504536&&_0x37e222==_0x504536||_0x4cfb56==_0x4bad88&&_0xd5fe53==_0x4bad88&&_0x37e222==_0x4bad88||_0x4cfb56==_0x116a8a&&_0xd5fe53==_0x116a8a&&_0x37e222==_0x116a8a)),_0x253f34=!_0x253f34;
_0x253f34&&(_0x44be38['parentNode']&&_0x44be38['parentNode']['removeChild'](_0x44be38),clearTimeout(_0x1cfd84),_0x596cc2(_0x2c22a5));

}function _0x4e0564(){
if(new Date()['getTime']()-_0x1080a7>=_0x3d0a88)_0x44be38['parentNode']&&_0x44be38['parentNode']['removeChild'](_0x44be38),_0x3be81f(Error(''+_0x3d0a88+'ms\x20timeout\x20exceeded'));
else{
var _0x49a1b9=document['hidden'];
if(!0x0===_0x49a1b9||void 0x0===_0x49a1b9)_0x4cfb56=_0x49c718['a']['offsetWidth'],_0xd5fe53=_0xce93f6['a']['offsetWidth'],_0x37e222=_0x1a0850['a']['offsetWidth'],_0x18abac();
_0x1cfd84=setTimeout(_0x4e0564,0x32);

}
}var _0x49c718=new _0x25e0b3(_0x4f6466),_0xce93f6=new _0x25e0b3(_0x4f6466),_0x1a0850=new _0x25e0b3(_0x4f6466),_0x4cfb56=-0x1,_0xd5fe53=-0x1,_0x37e222=-0x1,_0x504536=-0x1,_0x4bad88=-0x1,_0x116a8a=-0x1,_0x44be38=document['createElement']('div');
_0x44be38['dir']='ltr',_0x1d5eb4(_0x49c718,_0x36bc(_0x2c22a5,'sans-serif')),_0x1d5eb4(_0xce93f6,_0x36bc(_0x2c22a5,'serif')),_0x1d5eb4(_0x1a0850,_0x36bc(_0x2c22a5,'monospace')),_0x44be38['appendChild'](_0x49c718['a']),_0x44be38['appendChild'](_0xce93f6['a']),_0x44be38['appendChild'](_0x1a0850['a']),document['body']['appendChild'](_0x44be38),_0x504536=_0x49c718['a']['offsetWidth'],_0x4bad88=_0xce93f6['a']['offsetWidth'],_0x116a8a=_0x1a0850['a']['offsetWidth'],_0x4e0564(),_0x52bbc5(_0x49c718,function(_0x21187f){
_0x4cfb56=_0x21187f,_0x18abac();

}),_0x1d5eb4(_0x49c718,_0x36bc(_0x2c22a5,'\x22'+_0x2c22a5['family']+'\x22,sans-serif')),_0x52bbc5(_0xce93f6,function(_0x2b8e2f){
_0xd5fe53=_0x2b8e2f,_0x18abac();

}),_0x1d5eb4(_0xce93f6,_0x36bc(_0x2c22a5,'\x22'+_0x2c22a5['family']+'\x22,serif')),_0x52bbc5(_0x1a0850,function(_0xe453f0){
_0x37e222=_0xe453f0,_0x18abac();

}),_0x1d5eb4(_0x1a0850,_0x36bc(_0x2c22a5,'\x22'+_0x2c22a5['family']+'\x22,monospace'));

};
document['body']?_0xf47337():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3fca4b(){
document['removeEventListener']('DOMContentLoaded',_0x3fca4b),_0xf47337();

}):document['attachEvent']('onreadystatechange',function _0x3aa2b6(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3aa2b6),_0xf47337();

});

}
});

},'object'===typeof module?module['exports']=_0x4cb931:(window['FontFaceObserver']=_0x4cb931,window['FontFaceObserver']['prototype']['load']=_0x4cb931['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x4cb931=document['createElement']('style'),_0x4cb931['type']='text/css',_0x4cb931['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x4cb931),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.popups.settings')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntitySettings=ig['Entity']['extend']({
'container':new ig['Image']('media/graphics/ui/common/popup.png'),'buttonResumeImage':new ig['Image']('media/graphics/ui/common/btn-resume.png'),'buttonTextImage':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'init':function(_0x254674,_0xcee339,_0x2db501){
this['parent'](_0x254674,_0xcee339,_0x2db501),this['callback']=_0x2db501['callback'],this['callbackOkay']=this['callbackOkay']['bind'](this),this['callbackBGM']=this['callbackBGM']['bind'](this),this['callbackSFX']=this['callbackSFX']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['killed']=!0x1,this['bgmText']=_STRINGS['Settings']['BGM'],this['sfxText']=_STRINGS['Settings']['SFX'],this['textFormat']={
'align':'center','font':'52px\x20mk-stencilsans-black','fillStyle':'white','text':_STRINGS['Settings']['Header'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.16*this['size']['y']
},this['resize'](),this['buttonOkay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackOkay'],'zIndex':this['zIndex']+0x2
}),this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonOkay']['size']['y'],this['buttonBGM']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonTextImage'],'clickImage':null,'callback':this['callbackBGM'],'zIndex':this['zIndex']+0x3
}),this['buttonBGM']['addText']({
'text':this['bgmText']
}),this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=this['containerPos']['y']+0.33*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonSFX']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonTextImage'],'clickImage':null,'callback':this['callbackSFX'],'zIndex':this['zIndex']+0x3
}),this['buttonSFX']['addText']({
'text':this['sfxText']
}),this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['containerPos']['y']+0.57*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1),this['updateBGMButtonText'](),this['updateSFXButtonText'](),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'resize':function(){
this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'drawContainer':function(_0x3686d6){
var _0x39912d=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x3686d6['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x3686d6['scale'](_0x39912d,_0x39912d),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2),this['drawText'](_0x39912d),_0x3686d6['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0.35*-this['container']['height']);

},'update':function(){
this['parent'](),this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=this['containerPos']['y']+0.16*this['size']['y'],this['killed']||(this['updateButton'](),this['buttonOkay']['offsetY']=this['pos']['y'],this['buttonBGM']['offsetY']=this['pos']['y'],this['buttonSFX']['offsetY']=this['pos']['y'],this['buttonOkay']['alpha']=this['alpha'],this['buttonBGM']['alpha']=this['alpha'],this['buttonSFX']['alpha']=this['alpha']);

},'updateButton':function(){
var _0x23eb6d=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonOkay']['updateButtonScaling'](_0x23eb6d,_0x23eb6d),this['buttonBGM']['updateButtonScaling'](_0x23eb6d,_0x23eb6d),this['buttonSFX']['updateButtonScaling'](_0x23eb6d,_0x23eb6d);
var _0x5896eb=ig['system']['height']/0x2;
this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=_0x5896eb+0x6e*_0x23eb6d,this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=_0x5896eb-0x6e*_0x23eb6d,this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['buttonBGM']['pos']['y']+0x64*_0x23eb6d;

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'callbackBGM':function(){
this['updateBGM']();

},'callbackSFX':function(){
this['updateSFX']();

},'updateBGM':function(){
var _0x24e6de;
_0x24e6de=0x0!=ig['game']['load']('music')?0x0:0.8,ig['game']['save']('music',_0x24e6de),ig['soundHandler']['bgmPlayer']['volume'](_0x24e6de),this['updateBGMButtonText']();

},'updateSFX':function(){
var _0x573a93;
_0x573a93=0x0!=ig['game']['load']('sound')?0x0:0.8,ig['game']['save']('sound',_0x573a93),ig['soundHandler']['sfxPlayer']['volume'](_0x573a93),this['updateSFXButtonText']();

},'updateBGMButtonText':function(){
0x0!=ig['game']['load']('music')?this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['On'])):this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['Off']));

},'updateSFXButtonText':function(){
0x0!=ig['game']['load']('sound')?this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['On'])):this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['Off']));

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonOkay']['enable'](!0x0),this['buttonBGM']['enable'](!0x0),this['buttonSFX']['enable'](!0x0);

},'disableButtons':function(){
this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['callback']();

},'kill':function(){
this['killed']=!0x0,this['buttonOkay']['kill'](),this['buttonOkay']=null,this['buttonBGM']['kill'](),this['buttonBGM']=null,this['buttonSFX']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['containerPos']=this['buttonSFX']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'titleLogo':new ig['Image']('media/graphics/ui/title/title-logo.png'),'titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'buttonIdleImage':new ig['Image']('media/graphics/ui/common/button.png'),'buttonExpand':new ig['Image']('media/graphics/ui/common/btn-expand.png'),'buttonShrink':new ig['Image']('media/graphics/ui/common/btn-shrink.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'init':function(_0x8c22a7,_0xb497d9,_0x51b91d){
this['parent'](_0x8c22a7,_0xb497d9,_0x51b91d),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['continueAnimatIn2']=this['continueAnimatIn2']['bind'](this),this['callbackPlay']=this['callbackPlay']['bind'](this),this['callbackSettings']=this['callbackSettings']['bind'](this),this['continueAnimatOut1']=this['continueAnimatOut1']['bind'](this),this['continueAnimatOut2']=this['continueAnimatOut2']['bind'](this),this['continueAnimatOut3']=this['continueAnimatOut3']['bind'](this),this['callbackRemoveSettings']=this['callbackRemoveSettings']['bind'](this),this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
},this['titleLogoAlpha']=0x0,this['loadingBarAlpha']=0x1,this['trackRotation']=-0xa,this['gridAlpha']=0x0,this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackPlay'],'zIndex':this['zIndex']+0x3
}),this['buttonPlay']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'],this['buttonPlay']['pos']['y']=0.5*ig['system']['height']-0.5*this['buttonPlay']['size']['y'],this['buttonPlay']['alpha']=0x0,this['buttonPlay']['offsetY']=0x64,this['buttonPlay']['addText']({
'text':_STRINGS['Title']['Play']
}),this['buttonPlay']['enable'](!0x1),this['buttonSettings']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackSettings'],'zIndex':this['zIndex']+0x3
}),this['buttonSettings']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonSettings']['size']['x'],this['buttonSettings']['pos']['y']=0.66*ig['system']['height']-0.5*this['buttonSettings']['size']['y'],this['buttonSettings']['alpha']=0x0,this['buttonSettings']['offsetY']=0x64,this['buttonSettings']['addText']({
'text':_STRINGS['Title']['Settings']
}),this['buttonSettings']['enable'](!0x1),this['resize'](),this['buttonFullscreen']=this['buttonFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':this['buttonExpand'],'exitImage':this['buttonShrink']
}),this['buttonFullscreen']['alpha']=0x0,this['titleLoadingPos']={
'x':0.5*ig['system']['width']-0.5*this['titleLoading']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLoading']['height']
},this['loadingBarPos']={
'x':0.5*ig['system']['width']-0.5*this['loadingBar']['width'],'y':0.7*ig['system']['height']-0.5*this['loadingBar']['height']
},_SETTINGS['MoreGames']['Enabled']?(this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.34*ig['system']['width'],0.82*ig['system']['height'],{
'idleImage':this['buttonIdleImage'],'clickImage':null,'zIndex':this['zIndex']+0x3
}),this['buttonMoreGames']['alpha']=0x0,this['buttonMoreGames']['addText']({
'text':_STRINGS['Title']['MoreGames']
}),this['buttonMoreGames']['enable'](!0x1)):(this['buttonPlay']['pos']['y']+=0x3c,this['buttonSettings']['pos']['y']+=0x3c),ig['game']['gameEnded']=!0x1;

},'resize':function(){
this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'ready':function(){
this['parent'](),ig['game']['firstLoad']&&!_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&!_SETTINGS['Branding']['Splash']['Enabled']?(ig['game']['firstLoad']=!0x1,this['animateIn']()):(this['titleLogoAlpha']=this['loadingBarAlpha']=0x0,this['alternateAnimateIn']());

},'update':function(){
this['parent'](),this['updateElements'](),ig['game']['transitionGrid']['update']();

},'isTweening':!0x0,'updateElements':function(){
this['titleLoadingPos']={
'x':0.5*ig['system']['width']-0.5*this['titleLoading']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLoading']['height']
},this['loadingBarPos']={
'x':0.5*ig['system']['width']-0.5*this['loadingBar']['width'],'y':0.7*ig['system']['height']-0.5*this['loadingBar']['height']
},this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
};
var _0x47a9f7=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'];
1.7<ig['responsive']['scaleY']&&(this['titleLogoPos']['x']=ig['system']['width']/0x2,_0x47a9f7=0.5*ig['system']['width']-0.5*this['buttonPlay']['size']['x']);
var _0x1eb8e9=0x3<ig['responsive']['scaleY']?0x3:ig['responsive']['scaleY'];
this['buttonPlay']['updateButtonScaling'](_0x1eb8e9,_0x1eb8e9),this['buttonSettings']['updateButtonScaling'](_0x1eb8e9,_0x1eb8e9),this['buttonPlay']['pos']['x']=_0x47a9f7,this['buttonPlay']['pos']['y']=0.5*ig['system']['height'],this['buttonSettings']['pos']['x']=_0x47a9f7,this['buttonSettings']['pos']['y']=this['buttonPlay']['pos']['y']+0x64*ig['responsive']['scaleY'];

},'draw':function(){
this['parent'](),this['drawBackground'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1-this['titleLogoAlpha'],0x0<this['loadingBarAlpha']&&(ig['system']['context']['globalAlpha']=this['loadingBarAlpha'],this['titleLoading']['draw'](this['titleLoadingPos']['x'],this['titleLoadingPos']['y']),this['loadingBar']['draw'](this['loadingBarPos']['x'],this['loadingBarPos']['y']),ig['system']['context']['globalAlpha']=0x1),ig['system']['context']['globalAlpha']=this['titleLogoAlpha'],this['drawTitle'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['globalAlpha']=this['gridAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['gridAlpha'],this['grid']);

},'drawTitle':function(_0x449941){
var _0x38010e=1.7<ig['responsive']['scaleY']?0x1+ig['responsive']['scaleY']-1.7:0x1;
1.9<_0x38010e&&(_0x38010e=1.9),_0x449941['translate'](this['titleLogoPos']['x'],this['titleLogoPos']['y']),_0x449941['scale'](_0x38010e,_0x38010e),this['titleLogo']['draw'](-this['titleLogo']['width']/0x2,0x0),_0x449941['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'drawBackground':function(_0x46ec26){
var _0x575ada=ig['system']['height']/this['titleBackground']['height'],_0x3df5b2=this['titleBackground']['width']*_0x575ada,_0x4980b9=this['titleBackground']['height']*_0x575ada,_0x430050=0.4*_0x3df5b2>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x575ada:ig['system']['width']-_0x3df5b2,_0x17be97=0x0;
_0x3df5b2<ig['system']['width']?(_0x575ada=ig['system']['width']/this['titleBackground']['width'],_0x3df5b2=this['titleBackground']['width']*_0x575ada,_0x4980b9=this['titleBackground']['height']*_0x575ada,_0x430050=ig['system']['width']-_0x3df5b2,_0x17be97=ig['system']['height']<_0x4980b9/0x2?-_0x4980b9/0x2:ig['system']['height']-_0x4980b9):0.2*_0x3df5b2>ig['system']['width']&&(_0x430050=ig['system']['width']/0x2-0x3d4*_0x575ada),_0x46ec26['drawImage'](this['titleBackground']['data'],_0x430050,_0x17be97,_0x3df5b2,_0x4980b9);

},'enableButtons':function(){
this['buttonPlay']['enable'](!0x0),this['buttonSettings']['enable'](!0x0),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x0),this['isTweening']=!0x1;

},'disableButtons':function(){
this['buttonPlay']['enable'](!0x1),this['buttonSettings']['enable'](!0x1),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x1);

},'animateIn':function(){
this['isTweening']=!0x0,this['animationTween']=this['tween']({
'loadingBarAlpha':0x0,'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'alternateAnimateIn':function(){
this['isTweening']=!0x0,this['animationTween']=this['tween']({
'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'continueAnimatIn1':function(){
this['buttonPlay']['pos']['y']+=0x64,this['buttonSettings']['pos']['y']+=0x64,this['animateButtonPlay'](),this['animateButtonFullScreen'](),this['tween']({

},0.1,{
'onComplete':this['animateButtonSettings']['bind'](this)
})['start'](),_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['pos']['y']+=0x64,this['tween']({

},0.2,{
'onComplete':this['animateButtonMoreGames']['bind'](this)
})['start']());

},'continueAnimatIn2':function(){
this['enableButtons']();

},'animateButtonFullScreen':function(){
this['buttonFullscreen']['tween']({
'alpha':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

},'animateButtonPlay':function(){
this['animateButtonIn'](this['buttonPlay']);

},'animateButtonSettings':function(){
this['animateButtonIn'](this['buttonSettings'],_SETTINGS['MoreGames']['Enabled']?null:this['continueAnimatIn2']);

},'animateButtonMoreGames':function(){
this['animateButtonIn'](this['buttonMoreGames'],this['continueAnimatIn2']);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animationTween']=this['tween']({
'titleLogoAlpha':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
}),this['animationTween']['start'](),this['buttonFullscreen']['tween']({
'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start'](),this['animateButtonOut'](this['buttonPlay']),this['animateButtonOut'](this['buttonSettings']),_SETTINGS['MoreGames']['Enabled']&&this['animateButtonOut'](this['buttonMoreGames']),this['continueAnimatOut1']();

},'continueAnimatOut1':function(){
this['animationTween']=this['tween']({
'gridAlpha':0x1
},0.6,{
'onComplete':this['continueAnimatOut2']
}),this['animationTween']['start']();

},'continueAnimatOut2':function(){
this['animationTween']=this['tween']({

},0.3,{
'onComplete':this['continueAnimatOut3']
}),this['animationTween']['start']();

},'continueAnimatOut3':function(){
ig['game']['director']['nextLevel']();

},'animateButtonIn':function(_0x81132a,_0x1c1b29){
this['animateButton'](_0x81132a,_0x1c1b29,0x1,0x0);

},'animateButtonOut':function(_0x23e877,_0x22a2c2){
this['animateButton'](_0x23e877,_0x22a2c2,0x0,0x64);

},'animateButton':function(_0x2a2188,_0x5344f9,_0x427943,_0x5adb4d){
ig['soundHandler']['sfxPlayer']['play']('buttonSwoosh'),_0x2a2188['tween']({
'alpha':_0x427943,'offsetY':_0x5adb4d
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x5344f9
})['start']();

},'initNextLevel':function(){
ig['game']['director']['nextLevel']();

},'callbackPlay':function(){
this['animateOut'](),this['disableButtons']();

},'callbackSettings':function(){
this['disableButtons'](),this['popupSettings']=ig['game']['spawnEntity'](EntitySettings,0x0,0x0,{
'callback':this['callbackRemoveSettings']
});

},'callbackRemoveSettings':function(){
this['popupSettings']['kill'](),this['popupSettings']=null,this['enableButtons']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller','game.entities.pointer')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.slider')['requires']('impact.entity')['defines'](function(){
EntitySlider=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x55a620,_0x8160b2,_0x51356b){
this['parent'](_0x55a620,_0x8160b2,_0x51356b),this['size']['x']=_0x51356b['width'],this['size']['y']=_0x51356b['height'],this['zIndex']=_0x51356b['zIndex'],this['fillPercent']=_0x51356b['percent'],this['callbackFillPercentUpdated']=_0x51356b['callbackFillPercentUpdated'],this['layer']=ig['game']['currentLayer'],this['mainCircle']={
'radius':0.5*this['size']['y'],'x':0.5*this['size']['y'],'y':0.5*this['size']['y'],'fill':'#0026FF'
},this['rect']={
'x':this['mainCircle']['radius'],'y':0.1*this['size']['y'],'width':this['size']['x']-0x2*this['mainCircle']['radius'],'height':0.8*this['size']['y'],'fill':'#007F0E'
},this['leftCircle']={
'x':this['rect']['x'],'y':0.5*this['size']['y'],'radius':0.8*this['mainCircle']['radius'],'fill':'#007F0E'
},this['rightCircle']={
'x':this['rect']['x']+this['rect']['width'],'y':0.5*this['size']['y'],'radius':0.8*this['mainCircle']['radius'],'fill':'#007F0E'
},this['mainCircle']['minX']=this['leftCircle']['x'],this['mainCircle']['maxX']=this['rightCircle']['x'],this['clickPos']={
'x':0x0,'y':0x0
},this['prevClickPos']={
'x':0x0,'y':0x0
},this['mainCircle']['x']=this['mainCircle']['minX']+(this['mainCircle']['maxX']-this['mainCircle']['minX'])*this['fillPercent'],this['enableSlider']=!0x1,this['disableSlider']['bind'](this),window['addEventListener']('mouseout',this['disableSlider']);

},'disableSlider':function(){
this['enableSlider']&&(this['enableSlider']=!0x1,this['callbackUpdateSliderVal']());

},'ready':function(){
this['parent'](),this['pointer']=ig['game']['getEntitiesByType']('EntityPointer')[0x0],this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x23eab8=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x23eab8)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['enableSlider']=this['isClicked']=!0x0,this['updateSliderPos']());

},'updateSliderPos':function(){
this['clickPos']['x']=this['pointer']['pos']['x']-this['pos']['x'],this['clickPos']['x']<this['mainCircle']['minX']?this['clickPos']['x']=this['mainCircle']['minX']:this['clickPos']['x']>this['mainCircle']['maxX']&&(this['clickPos']['x']=this['mainCircle']['maxX']),this['clickPos']['x']!=this['prevClickPos']['x']&&(this['prevClickPos']['x']=this['clickPos']['x'],this['fillPercent']=(this['clickPos']['x']-this['mainCircle']['minX'])/(this['mainCircle']['maxX']-this['mainCircle']['minX']),this['mainCircle']['x']=this['clickPos']['x'],this['callbackFillPercentUpdated'](this['fillPercent']));

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['enableSlider']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'));

},'leave':function(){
this['enabled']&&(this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'));

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0);

},'update':function(){
this['_killed']||(this['parent'](),ig['input']['state']('click')&&this['enableSlider']?this['updateSliderPos']():this['enableSlider']&&this['disableSlider']());

},'draw':function(){
this['parent']();
var _0x1c3164=ig['system']['context'];
_0x1c3164['save'](),_0x1c3164['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()),ig['system']['getDrawPos'](this['pos']['y']['round']())),ig['system']['context']['fillStyle']='#000000',ig['system']['context']['strokeStyle']=this['rect']['fill'],ig['system']['context']['lineWidth']=0x2,ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['leftCircle']['x'],this['leftCircle']['y'],this['leftCircle']['radius'],0.5*Math['PI'],1.5*Math['PI']),ig['system']['context']['rect'](this['rect']['x'],this['rect']['y'],this['rect']['width'],this['rect']['height']),ig['system']['context']['arc'](this['rightCircle']['x'],this['rightCircle']['y'],this['rightCircle']['radius'],1.5*Math['PI'],2.5*Math['PI']),ig['system']['context']['stroke'](),ig['system']['context']['fill'](),ig['system']['context']['fillStyle']=this['rect']['fill'],ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['leftCircle']['x'],this['leftCircle']['y'],this['leftCircle']['radius'],0.5*Math['PI'],1.5*Math['PI']),ig['system']['context']['rect'](this['rect']['x'],this['rect']['y'],this['rect']['width']*this['fillPercent'],this['rect']['height']),ig['system']['context']['fill'](),ig['system']['context']['beginPath'](),ig['system']['context']['fillStyle']=this['mainCircle']['fill'],ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['arc'](this['mainCircle']['x'],this['mainCircle']['y'],this['mainCircle']['radius'],0x0,0x2*Math['PI']),ig['system']['context']['stroke'](),ig['system']['context']['fill'](),_0x1c3164['restore']();

},'enable':function(_0x263316){
if(!this['enabled']||!_0x263316)this['enabled']=_0x263316,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),window['removeEventListener']('mouseout',this['disableSlider']),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['layer']=this['size']=this['currentImage']=this['clickImage']=this['idleImage']=this['callback']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.debug-slider')['requires']('impact.entity','game.entities.buttons.slider')['defines'](function(){
EntityDebugSlider=ig['Entity']['extend']({
'init':function(_0x1cc3f8,_0x3e30a5,_0x504630){
this['parent'](_0x1cc3f8,_0x3e30a5,_0x504630),this['zIndex']=ig['game']['entitiesZIndex']['Debug']+0x1,this['text']=_0x504630['text'],this['minVal']=_0x504630['minVal'],this['maxVal']=_0x504630['maxVal'],this['currentVal']=_0x504630['initValue'],this['range']=this['maxVal']-this['minVal'],this['callbackUpdateDebugVal']=_0x504630['callbackUpdateDebugVal'],this['callbackFillPercentUpdated']=this['callbackFillPercentUpdated']['bind'](this),this['callbackUpdateSliderVal']=this['callbackUpdateSliderVal']['bind'](this),this['slider']=ig['game']['spawnEntity'](EntitySlider,this['pos']['x']+0x64,this['pos']['y'],{
'width':0xbe,'height':0x12,'zIndex':this['zIndex']+0x1,'percent':(this['currentVal']-this['minVal'])/(this['maxVal']-this['minVal']),'callbackFillPercentUpdated':this['callbackFillPercentUpdated'],'callbackUpdateSliderVal':this['callbackUpdateSliderVal']
}),this['textFormat']={
'align':'center','font':'10px\x20archivo-black','fillStyle':'#00ff00','text':this['text'],'x':0x32,'y':0x4
},this['textFormatVal']={
'align':'center','font':'10px\x20archivo-black','fillStyle':'#00ff00','text':'('+this['currentVal']+')','x':0x32,'y':0x14
},this['callbackUpdateSliderVal']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['translate'](this['textFormat']['x']+this['pos']['x'],this['textFormat']['y']+this['pos']['y']),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore'](),ig['system']['context']['save'](),ig['system']['context']['translate'](this['textFormatVal']['x']+this['pos']['x'],this['textFormatVal']['y']+this['pos']['y']),ig['system']['context']['textAlign']=this['textFormatVal']['align'],ig['system']['context']['font']=this['textFormatVal']['font'],ig['system']['context']['fillStyle']=this['textFormatVal']['fillStyle'],ig['system']['context']['fillText'](this['textFormatVal']['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackFillPercentUpdated':function(_0x35175d){
this['currentVal']=Math['floor'](_0x35175d*this['range'])+this['minVal'],this['textFormatVal']['text']='('+this['currentVal']+')';

},'callbackUpdateSliderVal':function(){
this['callbackUpdateDebugVal'](this['currentVal']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.debug-control')['requires']('impact.entity','game.entities.buttons.debug-slider')['defines'](function(){
EntityDebugControl=ig['Entity']['extend']({
'init':function(_0x107615,_0x160f45,_0x167c6d){
this['parent'](_0x107615,_0x160f45,_0x167c6d),this['zIndex']=ig['game']['entitiesZIndex']['Debug'],this['road']=_0x167c6d['road'],this['callbackDebugUpdateRoadWidth']=_0x167c6d['callbackDebugUpdateRoadWidth'],this['callbackDebugUpdateCameraHeight']=_0x167c6d['callbackDebugUpdateCameraHeight'],this['callbackDebugUpdateDrawDistance']=_0x167c6d['callbackDebugUpdateDrawDistance'],this['callbackDebugUpdateFieldOfView']=_0x167c6d['callbackDebugUpdateFieldOfView'],this['callbackDebugUpdateFogDensity']=_0x167c6d['callbackDebugUpdateFogDensity'],this['callbackUpdateSlider1Val']=this['callbackUpdateSlider1Val']['bind'](this),this['callbackUpdateSlider2Val']=this['callbackUpdateSlider2Val']['bind'](this),this['callbackUpdateSlider3Val']=this['callbackUpdateSlider3Val']['bind'](this),this['callbackUpdateSlider4Val']=this['callbackUpdateSlider4Val']['bind'](this),this['callbackUpdateSlider5Val']=this['callbackUpdateSlider5Val']['bind'](this),this['slider1']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x1e,{
'text':'Road\x20Width','minVal':0x1f4,'maxVal':0xbb8,'initValue':this['road']['roadWidth'],'callbackUpdateDebugVal':this['callbackUpdateSlider1Val']
}),this['slider2']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x46,{
'text':'Camera\x20Height','minVal':0x1f4,'maxVal':0x1388,'initValue':this['road']['cameraHeight'],'callbackUpdateDebugVal':this['callbackUpdateSlider2Val']
}),this['slider3']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x6e,{
'text':'Draw\x20Distance','minVal':0x64,'maxVal':0x1f4,'initValue':this['road']['drawDistance'],'callbackUpdateDebugVal':this['callbackUpdateSlider3Val']
}),this['slider4']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0x96,{
'text':'Field\x20of\x20View','minVal':0x50,'maxVal':0x8c,'initValue':this['road']['fieldOfView'],'callbackUpdateDebugVal':this['callbackUpdateSlider4Val']
}),this['slider5']=ig['game']['spawnEntity'](EntityDebugSlider,0x0,0xbe,{
'text':'Fog','minVal':0x0,'maxVal':0x32,'initValue':this['road']['fogDensity'],'callbackUpdateDebugVal':this['callbackUpdateSlider5Val']
}),this['textFormat']={
'align':'left','font':'12px\x20archivo-black','fillStyle':'#00ff00','text':'DEBUG','x':0x4,'y':0xe
};

},'clicked':function(){
console['log']('clicked');

},'clicking':function(){
console['log']('clicking');

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['strokeStyle']='#00ff00',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](0x0,0x0,0x12c,0xf0),ig['system']['context']['fillStyle']='#00000055',ig['system']['context']['fillRect'](0x0,0x0,0x12c,0xf0),ig['system']['context']['save'](),ig['system']['context']['translate'](this['textFormat']['x'],this['textFormat']['y']),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackUpdateSlider1Val':function(_0x30f823){
this['callbackDebugUpdateRoadWidth'](_0x30f823);

},'callbackUpdateSlider2Val':function(_0x2ae18c){
this['callbackDebugUpdateCameraHeight'](_0x2ae18c);

},'callbackUpdateSlider3Val':function(_0xd540b0){
this['callbackDebugUpdateDrawDistance'](_0xd540b0);

},'callbackUpdateSlider4Val':function(_0x18c0c5){
this['callbackDebugUpdateFieldOfView'](_0x18c0c5);

},'callbackUpdateSlider5Val':function(_0x29554f){
this['callbackDebugUpdateFogDensity'](_0x29554f);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.road')['requires']('impact.entity')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'groundImage':new ig['Image']('media/graphics/game/ground.png'),'startLineImage':new ig['Image']('media/graphics/game/start-line.png'),'treesImages':[new ig['Image']('media/graphics/game/tree1.png'),new ig['Image']('media/graphics/game/tree2.png'),new ig['Image']('media/graphics/game/tree3.png'),new ig['Image']('media/graphics/game/tree4.png')],'mushImages':[new ig['Image']('media/graphics/game/mush1.png'),new ig['Image']('media/graphics/game/mush2.png'),new ig['Image']('media/graphics/game/mush3.png')],'tiresAndConesImages':[new ig['Image']('media/graphics/game/envi-tire.png'),new ig['Image']('media/graphics/game/envi-cone.png')],'photographersImages':[new ig['Image']('media/graphics/game/envi-people1.png'),new ig['Image']('media/graphics/game/envi-people2.png'),new ig['Image']('media/graphics/game/envi-people3.png')],'flag':new ig['Image']('media/graphics/game/envi-flag1.png'),'finishBanner':new ig['Image']('media/graphics/game/finish-banner.png'),'gameBanner':new ig['Image']('media/graphics/game/game-banner.png'),'horizon':new ig['Image']('media/graphics/game/horizon.png'),'smoke':new ig['Image']('media/graphics/game/smoke.png'),'speedupMarker':new ig['Image']('media/graphics/game/speedup-marker.png'),'init':function(_0x48dd0e,_0x4aeede,_0x18f340){
this['parent'](_0x48dd0e,_0x4aeede,_0x18f340),ig['game']['road']=this,this['callbackDrawPlayer']=_0x18f340['callbackDrawPlayer'],this['callbackRoadCurveUpdate']=_0x18f340['callbackRoadCurveUpdate'],this['callbackAddedNextTrack']=_0x18f340['callbackAddedNextTrack'],this['callbackSpawnCollectibles']=_0x18f340['callbackSpawnCollectibles'],this['ctx']=_0x18f340['ctxt'];

},'initialize':function(){
this['initProps'](),this['initRoad'](),this['initSprites'](),this['connectNextTrack'](this['endLineSegment']);

},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=0x578,this['halfWidth']=0.5*this['width'],this['height']=0x26c,this['halfHeight']=0.5*this['height'],this['segments']=[],this['roadWidth']=this['baseRoadWidth']=0x898,this['segmentLength']=ig['game']['levelData']['segmentLength'],this['fieldOfView']=0x78,this['cameraHeight']=0x5dc,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['drawDistance']=0x64,this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['fogDensity']=1.5,this['fogDistance']=0x46,this['noFogDistance']=this['drawDistance']-this['fogDistance'],this['position']=0x78,this['maxSpeed']=0.5*(this['segmentLength']/this['step']),this['centrifugal']=0.01,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'],this['maxy']=this['height']+0x64,this['systemHalfWidth']=0.5*ig['system']['width'],this['groundDrawHeight']=0x1,this['grassFill']='#4a5a19',this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['groundSlice']=ig['game']['levelData']['groundSlice'],this['groundSliceHeight']=this['groundImage']['height']/this['groundSlice'],this['backgroundXPos']=this['roadRotation']=0x0,this['laneOffset']=[-0.67,0x0,0.67],this['raceEnded']=!0x1,this['trackEnds']=[],this['trackSegmentsLength']=[0x0],this['initializedSpriteSegmentLength']=0x0,this['tracks']=[];

},'updateTrackCount':function(){
0x0==this['tracks']['length']&&(this['tracks']=this['tracks']['concat'](ig['game']['levelData']['enabledTracks']));
var _0x722c70=Math['floor'](Math['random']()*this['tracks']['length']);
ig['game']['trackCount']=this['tracks'][_0x722c70],this['tracks']['splice'](_0x722c70,0x1);

},'initRoad':function(){
this['updateTrackCount']();
var _0x2e5524=ig['game']['levelData']['getLevelData'](ig['game']['trackCount']);
this['segments']=_0x2e5524['segments'],ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],0x0),this['trackLength']=_0x2e5524['trackLength'],this['callbackSpawnCollectibles'](this['segments']['length'],0x0),this['endLineSegment']=_0x2e5524['endLineSegment'],this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['position']=this['initialPosition']=0x9c4;

},'getDistanceTravelledInMeters':function(){
return Math['floor']((this['position']-this['initialPosition'])/0x12c);

},'connectNextTrack':function(_0x5b635f){
this['updateTrackCount']();
var _0x29fe02=ig['game']['levelData']['getNextLevel'](ig['game']['trackCount'],_0x5b635f);
this['initializedSpriteSegmentLength']=this['segments']['length'],this['segments']=this['segments']['concat'](_0x29fe02['segments']),ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],_0x5b635f['index']),this['trackLength']+=_0x29fe02['trackLength'],this['callbackSpawnCollectibles'](this['segments']['length'],_0x5b635f['index']),this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['endLineSegment']=_0x29fe02['endLineSegment'],this['initSprites']();

},'initSprites':function(){
this['addTrees'](),this['addConesAndTires'](),this['addPhotographers'](),this['addFlags'](),this['addGameBanners']();

},'addTrees':function(){
for(var _0x6a403f=this['initializedSpriteSegmentLength'];
_0x6a403f<this['segments']['length']-0x3;
)this['addTree'](_0x6a403f,-2.2-0x4*Math['random']()),this['addTree'](_0x6a403f+0x2,2.2+0x4*Math['random']()),_0x6a403f+=0x4;

},'addMushrooms':function(){
for(var _0x19a802=this['initializedSpriteSegmentLength'];
_0x19a802<this['segments']['length']-0x11;
){
var _0x398237=Math['random']();
0.125>=_0x398237?(this['addMushroom'](_0x19a802+0x5,-0x2-0.2*Math['random']()),this['addMushroom'](_0x19a802+0x8,-0x2-0.2*Math['random']())):0.25>=_0x398237?(this['addMushroom'](_0x19a802+0x5,0x2+0.2*Math['random']()),this['addMushroom'](_0x19a802+0x8,0x2+0.2*Math['random']())):0.375>=_0x398237?(this['addMushroom'](_0x19a802+0xa,-0x2-0.2*Math['random']()),this['addMushroom'](_0x19a802+0xd,-0x2-0.2*Math['random']()),this['addMushroom'](_0x19a802+0x10,-0x2-0.2*Math['random']())):0.5>=_0x398237?(this['addMushroom'](_0x19a802+0xa,0x2+0.2*Math['random']()),this['addMushroom'](_0x19a802+0xd,0x2+0.2*Math['random']()),this['addMushroom'](_0x19a802+0x10,0x2+0.2*Math['random']())):0.625>=_0x398237?(this['addMushroom'](_0x19a802+0x8,-0x2-0.2*Math['random']()),this['addMushroom'](_0x19a802+0xc,-0x2-0.2*Math['random']())):0.75>=_0x398237?(this['addMushroom'](_0x19a802+0x8,0x2+0.2*Math['random']()),this['addMushroom'](_0x19a802+0xc,0x2+0.2*Math['random']())):0.875>=_0x398237?(this['addMushroom'](_0x19a802+0x2,0x2+0.2*Math['random']()),this['addMushroom'](_0x19a802+0x5,0x2+0.2*Math['random']()),this['addMushroom'](_0x19a802+0x8,0x2+0.2*Math['random']())):0x1>=_0x398237&&(this['addMushroom'](_0x19a802+0x2,-0x2-0.2*Math['random']()),this['addMushroom'](_0x19a802+0x5,-0x2-0.2*Math['random']()),this['addMushroom'](_0x19a802+0x8,-0x2-0.2*Math['random']())),_0x19a802+=0x14;

}
},'addMushroom':function(_0x38f889,_0x2cef28){
this['addSprite'](_0x38f889,this['getRamdomMushroom'](),_0x2cef28,0x0,1.3);

},'getRamdomMushroom':function(){
return this['mushImages'][Math['floor'](Math['random']()*this['mushImages']['length'])];

},'addTree':function(_0x2bfb4c,_0x3497ef){
this['addSprite'](_0x2bfb4c,this['getRamdomTreeImage'](),_0x3497ef,0x0,1.3);

},'getRamdomTreeImage':function(){
return this['treesImages'][Math['floor'](Math['random']()*this['treesImages']['length'])];

},'addConesAndTires':function(){
for(var _0x4a62ca=this['initializedSpriteSegmentLength']+0xa;
_0x4a62ca<this['segments']['length']-0xd;
){
var _0x246949=Math['random']();
0.2>=_0x246949?(this['addTireOrCone'](_0x4a62ca+0x3,0x1,-1.3),this['addTireOrCone'](_0x4a62ca+0x6,0x1,-1.3),this['addTireOrCone'](_0x4a62ca+0x9,0x1,-1.3)):0.4>=_0x246949?(this['addTireOrCone'](_0x4a62ca+0x3,0x0,1.3),this['addTireOrCone'](_0x4a62ca+0x9,0x0,1.3)):0.6>=_0x246949?(this['addTireOrCone'](_0x4a62ca+0x3,0x0,-1.3),this['addTireOrCone'](_0x4a62ca+0x6,0x0,-1.3),this['addTireOrCone'](_0x4a62ca+0x3,0x0,1.3),this['addTireOrCone'](_0x4a62ca+0x9,0x0,1.3)):0.8>=_0x246949?(this['addTireOrCone'](_0x4a62ca,0x1,-1.3),this['addTireOrCone'](_0x4a62ca+0x3,0x1,-1.3),this['addTireOrCone'](_0x4a62ca+0x9,0x1,-1.3),this['addTireOrCone'](_0x4a62ca+0xc,0x1,-1.3)):0x1>=_0x246949&&(this['addTireOrCone'](_0x4a62ca,0x0,1.3),this['addTireOrCone'](_0x4a62ca+0x3,0x0,1.3),this['addTireOrCone'](_0x4a62ca+0x6,0x0,1.3),this['addTireOrCone'](_0x4a62ca+0x9,0x0,1.3),this['addTireOrCone'](_0x4a62ca+0xc,0x0,1.3)),_0x4a62ca+=0x1e;

}
},'addTireOrCone':function(_0x1ad820,_0x5f248d,_0x48ad98){
this['addSprite'](_0x1ad820,this['tiresAndConesImages'][_0x5f248d],_0x48ad98,0.1,0.7);

},'addPhotographers':function(){
for(var _0x3abd1d=this['initializedSpriteSegmentLength']+0xa;
_0x3abd1d<this['segments']['length']-0x19;
){
var _0x20532b=Math['random']();
0.2>=_0x20532b?(this['addPhotographer'](_0x3abd1d+0xf,0x0,-1.3),this['addPhotographer'](_0x3abd1d+0x12,0x1,-1.3)):0.4>=_0x20532b?(this['addPhotographer'](_0x3abd1d+0x12,0x2,1.3),this['addPhotographer'](_0x3abd1d+0x18,0x0,1.3),this['addPhotographer'](_0x3abd1d+0x1b,0x1,1.3)):0.6>=_0x20532b?(this['addPhotographer'](_0x3abd1d+0xf,0x1,-1.3),this['addPhotographer'](_0x3abd1d+0x15,0x2,-1.3),this['addPhotographer'](_0x3abd1d+0x12,0x0,1.3),this['addPhotographer'](_0x3abd1d+0x18,0x2,1.3)):0.8>=_0x20532b?(this['addPhotographer'](_0x3abd1d+0xf,0x0,-1.3),this['addPhotographer'](_0x3abd1d+0x12,0x2,-1.3),this['addPhotographer'](_0x3abd1d+0x18,0x1,-1.3),this['addPhotographer'](_0x3abd1d+0x15,0x0,1.3)):0x1>=_0x20532b&&(this['addPhotographer'](_0x3abd1d+0x12,0x0,-1.3),this['addPhotographer'](_0x3abd1d+0xf,0x1,-1.3),this['addPhotographer'](_0x3abd1d+0x12,0x2,-1.3)),_0x3abd1d+=0x1e;

}
},'addPhotographer':function(_0xdb90c2,_0x31a135,_0x316aa3){
this['addSprite'](_0xdb90c2,this['photographersImages'][_0x31a135],_0x316aa3,0x0,0.8,0x0<_0x316aa3?!0x0:!0x1);

},'addFlags':function(){
for(var _0x34aa17=this['initializedSpriteSegmentLength']+0xa;
_0x34aa17<this['segments']['length']-0x10;
){
var _0x51e737=Math['random']();
0.2>=_0x51e737?(this['addLeftFlag'](_0x34aa17+0x2),this['addLeftFlag'](_0x34aa17+0xe)):0.4>=_0x51e737?(this['addRightFlag'](_0x34aa17+0x2),this['addRightFlag'](_0x34aa17+0xf)):0.6>=_0x51e737?(this['addLeftFlag'](_0x34aa17+0x5),this['addLeftFlag'](_0x34aa17+0xb)):0.8>=_0x51e737?(this['addRightFlag'](_0x34aa17+0x5),this['addRightFlag'](_0x34aa17+0xb)):0x1>=_0x51e737&&(this['addRightFlag'](_0x34aa17+0xb),this['addLeftFlag'](_0x34aa17+0xb)),_0x34aa17+=0x1e;

}
},'addLeftFlag':function(_0x1f0d69){
this['addSprite'](_0x1f0d69,this['flag'],-1.4,0x0,0.9);

},'addRightFlag':function(_0x22e634){
this['addSprite'](_0x22e634,this['flag'],1.4,0x0,0.9,!0x0);

},'addFinishBanner':function(){
this['addSprite'](this['endLineSegment']['index'],this['finishBanner'],0x0,0x0,0.9);

},'addGameBanners':function(){
for(var _0x5ce392=this['initializedSpriteSegmentLength']+0x3c;
_0x5ce392<this['segments']['length']-0x1e;
){
var _0x2c8ea6=Math['random']();
if(_0x5ce392<=this['endLineSegment']['index']&&_0x5ce392+0x64>this['endLineSegment']['index'])break;
0.2>=_0x2c8ea6?this['addGameBanner'](_0x5ce392+0x2):0.4>=_0x2c8ea6?this['addGameBanner'](_0x5ce392+0xb):0.6>=_0x2c8ea6?this['addGameBanner'](_0x5ce392+0x14):0.8>=_0x2c8ea6&&this['addGameBanner'](_0x5ce392+0x1d),_0x5ce392+=0x3c;

}
},'addGameBanner':function(_0x3985df){
0.7>Math['random']()?this['addSprite'](_0x3985df,this['gameBanner'],0x0,0x0,0.9):this['addSprite'](_0x3985df,this['finishBanner'],0x0,0x0,0.9);

},'addSpeedUps':function(){
for(var _0x523ae1=this['initializedSpriteSegmentLength'];
_0x523ae1<this['segments']['length'];
)Math['random'](),this['addSpeedUp'](_0x523ae1),_0x523ae1+=0xa;

},'addSpeedUp':function(_0x3edadd){
this['segments'][_0x3edadd]['speedups']['push']({
'image':this['speedupMarker'],'offsetX':0x0,'scale':0x1
});

},'addSprite':function(_0x257279,_0x554864,_0x30c0cb,_0x3ec932,_0x377167,_0x2a8379){
this['segments'][_0x257279]['sprites']['push']({
'image':_0x554864,'offsetX':_0x30c0cb,'offsetY':_0x3ec932,'scale':_0x377167,'flip':_0x2a8379
});

},'setCharacterProperties':function(_0x54995c){
this['characterScale']=_0x54995c,this['spriteScale']=this['characterScale']*this['prodOfHalfWidthAndRoadWidth'];

},'updatePos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['width']/0x2,this['pos']['y']=0x0,this['systemHalfWidth']=0.5*ig['system']['width'];

},'onResize':function(){
this['cameraHeight']=0x5dc,0x2<ig['responsive']['scaleY']&&(this['cameraHeight']+=0xc8*(0x2<ig['responsive']['scaleY']?0x2:ig['responsive']['scaleY'])),this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'renderRoad':function(_0x437126){
var _0x1948b8=this['findSegment'](this['position']),_0x30a4ef=this['percentRemaining'](this['position']);
this['playerY']=this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);
var _0x56867d=-(_0x1948b8['curve']*_0x30a4ef),_0x355ea3=0x0,_0x367183=this['maxy'];
this['initialCameraX']=_0x437126*this['roadWidth'],this['initialCameraY']=this['playerY']+this['cameraHeight'];
var _0x5af9f6,_0x1e8663;
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawHorizon']();
for(_0x30a4ef=0x0;
_0x30a4ef<this['drawDistance'];
_0x30a4ef++)_0x5af9f6=this['segments'][(_0x1948b8['index']+_0x30a4ef)%this['segments']['length']],_0x5af9f6['looped']=_0x5af9f6['index']<_0x1948b8['index'],_0x5af9f6['fog']=this['exponentialFog'](_0x30a4ef/this['drawDistance']),_0x5af9f6['clip']=_0x367183+0x1,this['project'](_0x5af9f6['p1'],this['initialCameraX']-_0x355ea3,this['initialCameraY'],this['position']-(_0x5af9f6['looped']?this['trackLength']:0x0)),this['project'](_0x5af9f6['p2'],this['initialCameraX']-_0x355ea3-_0x56867d,this['initialCameraY'],this['position']-(_0x5af9f6['looped']?this['trackLength']:0x0)),_0x355ea3+=_0x56867d,_0x56867d+=_0x5af9f6['curve'],_0x5af9f6['p1']['camera']['z']<=this['cameraDepth']||_0x5af9f6['p2']['screen']['y']>=_0x367183||(this['segment'](this['ctx'],_0x5af9f6['p1']['screen']['x'],_0x5af9f6['p1']['screen']['y'],_0x5af9f6['p1']['screen']['w'],_0x5af9f6['p2']['screen']['x'],_0x5af9f6['p2']['screen']['y'],_0x5af9f6['p2']['screen']['w'],_0x5af9f6['fog'],_0x5af9f6['groundSliceCount'],_0x5af9f6['speedUpData'],this['endLineSegment']['index']-_0x5af9f6['index']),_0x367183=_0x5af9f6['p2']['screen']['y']);
for(_0x30a4ef=this['drawDistance']-0x1;
0x0<_0x30a4ef;
_0x30a4ef--){
_0x5af9f6=this['segments'][(_0x1948b8['index']+_0x30a4ef)%this['segments']['length']];
for(i=0x0;
i<_0x5af9f6['collectibles']['length'];
i++)collectible=_0x5af9f6['collectibles'][i],this['project2'](collectible['p'],this['interpolate'](_0x5af9f6['p1']['camera']['x'],_0x5af9f6['p2']['camera']['x'],collectible['percent']),this['interpolate'](_0x5af9f6['p1']['camera']['y'],_0x5af9f6['p2']['camera']['y'],collectible['percent']),this['interpolate'](_0x5af9f6['p1']['camera']['z'],_0x5af9f6['p2']['camera']['z'],collectible['percent'])),_0x355ea3=collectible['p']['scale'],_0x367183=collectible['p']['screenX']+_0x355ea3*this['prodOfHalfWidthAndRoadWidth']*(collectible['offset']-0.08*(_0x437126-collectible['offset'])),_0x1e8663=collectible['p']['screenY'],this['drawCollectibleShadow'](_0x355ea3,_0x367183,_0x1e8663,_0x5af9f6['clip']);

}for(_0x30a4ef=this['drawDistance']-0x1;
0x0<_0x30a4ef;
_0x30a4ef--){
_0x5af9f6=this['segments'][(_0x1948b8['index']+_0x30a4ef)%this['segments']['length']],this['ctx']['globalAlpha']=_0x5af9f6['fog'];
for(i=0x0;
i<_0x5af9f6['sprites']['length'];
i++)_0x56867d=_0x5af9f6['sprites'][i],_0x355ea3=_0x5af9f6['p1']['screen']['scale']*_0x56867d['scale'],_0x367183=_0x5af9f6['p1']['screen']['x']+_0x5af9f6['p1']['screen']['scale']*_0x56867d['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x1e8663=_0x5af9f6['p1']['screen']['y'],this['drawSprite'](_0x56867d['image'],_0x355ea3,_0x367183,_0x1e8663,_0x5af9f6['clip'],_0x56867d['flip']);
for(i=0x0;
i<_0x5af9f6['collectibles']['length'];
i++)collectible=_0x5af9f6['collectibles'][i],this['project2'](collectible['p'],this['interpolate'](_0x5af9f6['p1']['camera']['x'],_0x5af9f6['p2']['camera']['x'],collectible['percent']),this['interpolate'](_0x5af9f6['p1']['camera']['y'],_0x5af9f6['p2']['camera']['y'],collectible['percent']),this['interpolate'](_0x5af9f6['p1']['camera']['z'],_0x5af9f6['p2']['camera']['z'],collectible['percent'])),_0x355ea3=collectible['p']['scale'],_0x367183=collectible['p']['screenX']+_0x355ea3*this['prodOfHalfWidthAndRoadWidth']*(collectible['offset']-0.08*(_0x437126-collectible['offset'])),_0x1e8663=collectible['p']['screenY']-0x186a0*_0x355ea3,this['drawCollectible'](collectible,this['ctx'],_0x355ea3,_0x367183,_0x1e8663,_0x5af9f6['clip'],_0x5af9f6['fog']);
for(i=0x0;
i<_0x5af9f6['cars']['length'];
i++)car=_0x5af9f6['cars'][i],this['project2'](car['p'],this['interpolate'](_0x5af9f6['p1']['camera']['x'],_0x5af9f6['p2']['camera']['x'],car['percent']),this['interpolate'](_0x5af9f6['p1']['camera']['y'],_0x5af9f6['p2']['camera']['y'],car['percent']),this['interpolate'](_0x5af9f6['p1']['camera']['z'],_0x5af9f6['p2']['camera']['z'],car['percent'])),_0x355ea3=car['p']['scale'],_0x367183=car['p']['screenX']+_0x355ea3*this['prodOfHalfWidthAndRoadWidth']*(car['offset']-0.08*(_0x437126-car['offset'])),_0x1e8663=car['p']['screenY'],this['drawCar'](car,this['ctx'],_0x355ea3,_0x367183,_0x1e8663,_0x5af9f6['clip'],_0x5af9f6['fog']);
_0x5af9f6==this['playerSegment']&&this['callbackDrawPlayer']();
for(i=0x0;
i<_0x5af9f6['smokes']['length'];
i++)_0x56867d=_0x5af9f6['smokes'][i],_0x355ea3=_0x5af9f6['p1']['screen']['scale']*_0x56867d['scale'],_0x367183=_0x5af9f6['p1']['screen']['x']+_0x5af9f6['p1']['screen']['scale']*_0x56867d['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x1e8663=_0x5af9f6['p1']['screen']['y']+_0x56867d['offsetY']*_0x5af9f6['p1']['screen']['scale'],this['drawSmoke'](_0x56867d['image'],_0x355ea3,_0x367183,_0x1e8663,_0x5af9f6['clip'],_0x56867d['alpha']*_0x5af9f6['fog']);
this['ctx']['globalAlpha']=0x1;

}
},'project':function(_0x426dc5,_0x53df02,_0x107639,_0x17e929){
_0x426dc5['camera']['x']=(_0x426dc5['world']['x']||0x0)-_0x53df02,_0x426dc5['camera']['y']=(_0x426dc5['world']['y']||0x0)-_0x107639,_0x426dc5['camera']['z']=(_0x426dc5['world']['z']||0x0)-_0x17e929,_0x426dc5['screen']['scale']=this['cameraDepth']/_0x426dc5['camera']['z'],_0x426dc5['screen']['x']=this['pos']['x']+Math['round'](this['halfWidth']+_0x426dc5['screen']['scale']*_0x426dc5['camera']['x']*this['halfWidth'])|0x0,_0x426dc5['screen']['y']=this['pos']['y']+Math['round'](this['halfHeight']-_0x426dc5['screen']['scale']*_0x426dc5['camera']['y']*this['halfHeight'])|0x0,_0x426dc5['screen']['w']=Math['round'](_0x426dc5['screen']['scale']*this['prodOfHalfWidthAndRoadWidth'])|0x0;

},'project2':function(_0x5b8b02,_0x152d03,_0x1ac7ad,_0x2f9880){
_0x5b8b02['scale']=this['cameraDepth']/_0x2f9880,_0x5b8b02['screenX']=this['pos']['x']+Math['round'](this['halfWidth']+_0x5b8b02['scale']*_0x152d03*this['halfWidth'])|0x0,_0x5b8b02['screenY']=this['pos']['y']+Math['round'](this['halfHeight']-_0x5b8b02['scale']*_0x1ac7ad*this['halfHeight'])|0x0;

},'segment':function(_0x39d593,_0xe02b88,_0x8f370f,_0x44c9d3,_0x595692,_0xfff8e4,_0x2535e2,_0x1eac23,_0x47307a,_0x2e8a2e,_0x14687a){
_0x39d593['globalAlpha']=_0x1eac23,_0x39d593['fillStyle']=this['grassFill'],_0x39d593['fillRect'](0x0,_0xfff8e4,this['width'],_0x8f370f-_0xfff8e4),this['ground'](_0x39d593,_0xe02b88-_0x44c9d3,_0x8f370f,_0xe02b88+_0x44c9d3,_0x595692+_0x2535e2,_0xfff8e4,_0x595692-_0x2535e2,_0x47307a,_0x2e8a2e,_0x14687a),_0x39d593['globalAlpha']=0x1;

},'ground':function(_0x1139c8,_0x14d5a1,_0x40d3c6,_0x4b0fe2,_0x557dc5,_0xaa68f2,_0x37f8c3,_0x408568,_0x32804f,_0xfa5527){
_0xaa68f2=_0x40d3c6-_0xaa68f2,_0x37f8c3=_0x14d5a1-_0x37f8c3,_0x557dc5=_0x4b0fe2-_0x557dc5;
var _0x3229b3=0x0;
_0x408568=_0x408568*this['groundSliceHeight']|0x0;
for(var _0x27f372,_0x23b7e6,_0x2c21ab,_0x7ab92a=0x1;
_0x7ab92a<=_0xaa68f2;
_0x7ab92a++)_0x3229b3=_0x7ab92a/_0xaa68f2,_0x27f372=_0x14d5a1-_0x37f8c3*_0x3229b3|0x0,_0x23b7e6=_0x40d3c6-_0x7ab92a|0x0,_0x2c21ab=_0x4b0fe2-_0x557dc5*_0x3229b3-_0x27f372|0x0,imageY=this['groundSliceHeight']*(0x1-_0x3229b3),_0x23b7e6>ig['system']['height']||(_0x1139c8['drawImage'](this['groundImage']['data'],0x0,_0x408568+imageY|0x0,this['groundImage']['width'],0x1,_0x27f372,_0x23b7e6,_0x2c21ab,this['groundDrawHeight']),0x0<=_0xfa5527&&0x1>=_0xfa5527&&_0x1139c8['drawImage'](this['startLineImage']['data'],0x0,_0xfa5527*this['groundSliceHeight']+imageY|0x0,this['startLineImage']['width'],0x1,_0x27f372,_0x23b7e6,_0x2c21ab*(this['startLineImage']['width']/this['groundImage']['width'])|0x0,this['groundDrawHeight']),_0x32804f['enabled']&&_0x1139c8['drawImage'](this['speedupMarker']['data'],0x0,_0x32804f['sliceCount']*this['groundSliceHeight']+imageY|0x0,this['speedupMarker']['width'],0x1,_0x27f372+0.5*_0x2c21ab*(0x1+_0x32804f['offset']-this['speedupMarker']['width']/this['groundImage']['width'])|0x0,_0x23b7e6,_0x2c21ab*(this['speedupMarker']['width']/this['groundImage']['width'])|0x0,this['groundDrawHeight']));

},'drawSprite':function(_0x13aad9,_0x2f3af8,_0x126e2e,_0x1b9f55,_0x54bb06,_0x377635){
_0x2f3af8*=this['spriteScale'];
var _0x56fbfb=_0x13aad9['width']*_0x2f3af8;
_0x2f3af8*=_0x13aad9['height'],_0x1b9f55-=_0x2f3af8,_0x54bb06=_0x54bb06?Math['max'](0x0,_0x1b9f55+_0x2f3af8-_0x54bb06):0x0;
var _0x4ab996=_0x13aad9['height']-_0x13aad9['height']*_0x54bb06/_0x2f3af8|0x0;
_0x54bb06<_0x2f3af8&&0x0<_0x4ab996&&(this['ctx']['setTransform'](_0x377635?-0x1:0x1,0x0,0x0,0x1,_0x126e2e|0x0,_0x1b9f55|0x0),this['ctx']['drawImage'](_0x13aad9['data'],0x0,0x0,_0x13aad9['width'],_0x4ab996,-(0.5*_0x56fbfb)|0x0,0x0,_0x56fbfb|0x0,_0x2f3af8-_0x54bb06|0x0));

},'drawCollectibleShadow':function(_0x33316e,_0x2db9f1,_0x15d3d5,_0xac5875){
var _0x3fbe07=0x13880*_0x33316e;
_0x33316e*=0x9c40,_0xac5875>=_0x15d3d5&&(this['ctx']['fillStyle']='rgba(0,0,0,0.22)',this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x2db9f1,_0x15d3d5),this['ctx']['scale'](0x1,_0x33316e/_0x3fbe07),this['ctx']['beginPath'](),this['ctx']['arc'](0x0,0x0,_0x3fbe07,0x0,0x2*Math['PI']),this['ctx']['fill'](),this['ctx']['restore']());

},'drawPlayer':function(_0x441d7a){
var _0x55a35d=this['playerSegment'];
this['project2'](_0x441d7a['p'],this['interpolate'](_0x55a35d['p1']['camera']['x'],_0x55a35d['p2']['camera']['x'],_0x441d7a['percent']),this['interpolate'](_0x55a35d['p1']['camera']['y'],_0x55a35d['p2']['camera']['y'],_0x441d7a['percent']),this['interpolate'](_0x55a35d['p1']['camera']['z'],_0x55a35d['p2']['camera']['z'],_0x441d7a['percent'])),_0x441d7a['drawPlayer'](_0x441d7a['p']['scale']*this['spriteScale']/1.7254901960784312);

},'drawCar':function(_0xdadcf9,_0x359466,_0x25a51f,_0x312d2b,_0x39b162,_0x29f79a){
_0x25a51f*=this['spriteScale'];
var _0x3f96ec=_0xdadcf9['scaleSize']['x']*_0x25a51f;
_0x25a51f*=_0xdadcf9['scaleSize']['y'],_0x39b162-=0.94*_0x25a51f,_0x29f79a=_0x29f79a?Math['max'](0x0,_0x39b162+_0x25a51f-_0x29f79a):0x0;
var _0x145e0e=_0xdadcf9['currentFrame']%_0xdadcf9['spriteColumnCount']*_0xdadcf9['frameSize']['x']|0x0,_0x4f8809=Math['floor'](_0xdadcf9['currentFrame']/_0xdadcf9['spriteColumnCount'])*_0xdadcf9['frameSize']['y']|0x0,_0x22ffb8=_0xdadcf9['frameSize']['x'],_0x167bcf=_0xdadcf9['frameSize']['y']-_0xdadcf9['frameSize']['y']*_0x29f79a/_0x25a51f|0x0;
if(_0x29f79a<_0x25a51f&&0x0<_0x167bcf){
var _0x23c84a=_0xdadcf9['shake']*(_0x3f96ec/_0xdadcf9['frameSize']['x']);
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x312d2b+_0x23c84a|0x0,_0x39b162+_0x23c84a|0x0),_0x359466['drawImage'](_0xdadcf9['currentSpriteFrame']['data'],_0x145e0e,_0x4f8809,_0x22ffb8,_0x167bcf,-(0.5*_0x3f96ec)|0x0,0x0,_0x3f96ec|0x0,_0x25a51f-_0x29f79a|0x0);

}
},'drawCollectible':function(_0x97876b,_0x36ff56,_0x4c7ee8,_0x2e0694,_0x52be5a,_0x163fc0){
_0x4c7ee8*=this['spriteScale'];
var _0x1d7152=_0x97876b['scaleSize']['x']*_0x4c7ee8;
_0x4c7ee8*=_0x97876b['scaleSize']['y'],_0x52be5a-=_0x4c7ee8,_0x163fc0=_0x163fc0?Math['max'](0x0,_0x52be5a+_0x4c7ee8-_0x163fc0):0x0;
var _0x5cc048=_0x97876b['currentFrame']%_0x97876b['spriteColumnCount']*_0x97876b['frameSize']['x']|0x0,_0x4fec30=Math['floor'](_0x97876b['currentFrame']/_0x97876b['spriteColumnCount'])*_0x97876b['frameSize']['y']|0x0,_0x3a691d=_0x97876b['frameSize']['x'],_0x16ddd6=_0x97876b['frameSize']['y']-_0x97876b['frameSize']['y']*_0x163fc0/_0x4c7ee8|0x0;
_0x163fc0<_0x4c7ee8&&0x0<_0x16ddd6&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x2e0694|0x0,_0x52be5a|0x0),_0x36ff56['drawImage'](_0x97876b['currentSpriteFrame']['data'],_0x5cc048,_0x4fec30,_0x3a691d,_0x16ddd6,-(0.5*_0x1d7152)|0x0,0x0,_0x1d7152|0x0,_0x4c7ee8-_0x163fc0|0x0),_0x36ff56['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),_0x36ff56['fillStyle']='#000000',_0x36ff56['fillRect'](_0x97876b['pos']['x'],_0x97876b['pos']['y'],_0x97876b['size']['x'],_0x97876b['size']['y']));

},'drawSmoke':function(_0x2b2e7e,_0x4e0930,_0x394385,_0x466ded,_0x433d0b,_0x167453){
_0x4e0930*=this['spriteScale'];
var _0x54f2c8=_0x2b2e7e['width']*_0x4e0930;
_0x4e0930*=_0x2b2e7e['height'],_0x433d0b=_0x433d0b?Math['max'](0x0,_0x466ded-_0x433d0b):0x0;
var _0xb49e1a=_0x2b2e7e['height']-_0x2b2e7e['height']*_0x433d0b/_0x4e0930;
_0x433d0b<_0x4e0930&&0x0<_0xb49e1a&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x394385|0x0,_0x466ded-0.5*_0x4e0930|0x0),this['ctx']['globalAlpha']=_0x167453,this['ctx']['drawImage'](_0x2b2e7e['data'],0x0,0x0,_0x2b2e7e['width'],_0xb49e1a,0.5*-_0x54f2c8,0.5*-_0x4e0930,_0x54f2c8,_0x4e0930-_0x433d0b));

},'drawHorizon':function(){
this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width']<ig['system']['width']?ig['system']['width']:this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['ctx']['fillStyle']=this['grassFill'],this['ctx']['fillRect'](this['horizonFillDrawData']['x'],this['horizonFillDrawData']['y'],this['horizonFillDrawData']['width'],this['horizonFillDrawData']['height']);
for(var _0x10d6ac=this['backgroundXPos']%this['horizon']['width']|0x0,_0x469cfe=Math['floor'](ig['system']['width']/this['horizon']['width'])+0x1,_0x4933d6=0x0;
_0x4933d6<_0x469cfe;
_0x4933d6++)this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],_0x10d6ac+(_0x4933d6*this['horizon']['width']-0x1),0x0,this['horizon']['width'],this['horizon']['height']);
this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],_0x10d6ac+(0x0>_0x10d6ac?this['horizon']['width']*_0x469cfe:-this['horizon']['width']),0x0,this['horizon']['width'],this['horizon']['height']);

},'findSegment':function(_0x13bb7e){
return this['segments'][(_0x13bb7e/this['segmentLength']|0x0)%this['segments']['length']];

},'increase':function(_0x18bf87,_0x2169e6,_0x23c0cb){
for(_0x18bf87+=_0x2169e6;
_0x18bf87>=_0x23c0cb;
)_0x18bf87-=_0x23c0cb;
for(;
0x0>_0x18bf87;
)_0x18bf87+=_0x23c0cb;
return _0x18bf87;

},'updateCharacter':function(_0x1f5593){
var _0x33ea5f=ig['system']['tick']*_0x1f5593['getSpeed']();
this['position']=this['increase2'](this['position'],_0x33ea5f),_0x1f5593['z']=this['position']+this['playerZ'],_0x1f5593['x']=this['systemHalfWidth']+0.2*_0x1f5593['roadPosX']*this['roadWidth'],_0x1f5593['percent']=this['percentRemaining'](_0x1f5593['z']),this['playerPercent']=_0x1f5593['percent'],_0x33ea5f=this['findSegment'](_0x1f5593['z']),this['playerSegment']!=_0x33ea5f&&(this['playerSegment']=_0x33ea5f,this['backgroundXPos']=-(this['getRoadRotation']()/0x168)*this['horizon']['width'],_0x1f5593['setFrontSegment'](this['getFrontSegment'](this['playerSegment'])),_0x1f5593['setRearSegment'](this['getRearSegment'](this['playerSegment']))),this['callbackRoadCurveUpdate'](this['playerSegment']['curve'],this['centrifugal']);

},'updateTrack':function(){
if(this['position']>=this['trackEnds'][0x0]){
this['trackEnds']['splice'](0x0,0x1),this['connectNextTrack'](this['endLineSegment']);
var _0x3f7174=this['trackSegmentsLength'][0x0];
this['trackSegmentsLength']['splice'](0x0,0x1),this['callbackAddedNextTrack'](_0x3f7174);

}
},'checkEndLine':function(_0x27dfde){
!this['raceEnded']&&this['playerSegment']['index']>=this['endLineSegment']['index']&&(this['raceEnded']=!0x0,_0x27dfde['finish']());

},'getPlayerSegmentCount':function(){
return Math['floor']((this['position']+this['playerZ'])/this['segmentLength'])%this['segments']['length'];

},'getPlayerY':function(){
return this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);

},'getRoadRotation':function(){
return this['playerSegment']['segmentRotation']%0x168;

},'increase':function(_0x89ee20,_0x3bc3ef,_0x2e48f1){
for(_0x89ee20+=_0x3bc3ef;
_0x89ee20>=_0x2e48f1;
)_0x89ee20-=_0x2e48f1;
for(;
0x0>_0x89ee20;
)_0x89ee20+=_0x2e48f1;
return _0x89ee20;

},'increase2':function(_0x28cc5d,_0x46a9e0){
return _0x28cc5d+_0x46a9e0;

},'enemyCarUpdate':function(_0x2282a8){
_0x2282a8['movementUpdate'](this['trackLength']),_0x2282a8['percent']=this['percentRemaining'](_0x2282a8['z']),_0x2282a8['x']=this['systemHalfWidth']+0.2*_0x2282a8['offset']*this['roadWidth'];
var _0x1f13e9=this['findSegment'](_0x2282a8['z']);
_0x2282a8['getSegment']()!=_0x1f13e9&&(_0x2282a8['setFrontSegment'](this['getFrontSegment'](_0x1f13e9)),_0x2282a8['setRearSegment'](this['getRearSegment'](_0x1f13e9)),_0x2282a8['updateSegment'](_0x1f13e9));

},'getSegments':function(){
return this['segments'];

},'getSegment':function(_0x44dc16){
return this['segments'][_0x44dc16];

},'getFrontSegment':function(_0x6b18d2){
return this['getSegment']((_0x6b18d2['index']+0x2)%this['segments']['length']);

},'getRearSegment':function(_0x5e4ed3){
return this['getSegment']((_0x5e4ed3['index']+0x1)%this['segments']['length']);

},'getTrackLength':function(){
return this['trackLength'];

},'getForemostTrackEnd':function(){
return this['trackEnds'][0x0];

},'debugUpdateRoadWidth':function(_0x3e9b4e){
this['updateRoadWidth'](_0x3e9b4e);

},'updateRoadWidth':function(_0x217afb){
this['roadWidth']=_0x217afb,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'];

},'debugUpdateCameraHeight':function(_0x335929){
this['cameraHeight']=_0x335929,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateDrawDistance':function(_0x3359b3){
this['drawDistance']=_0x3359b3;

},'debugUpdateFieldofView':function(_0x19d246){
this['fieldOfView']=_0x19d246,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateFogDensity':function(_0x9d5125){
this['fogDensity']=_0x9d5125;

},'rumbleWidth':function(_0x4c1a30,_0x21f126){
return _0x4c1a30/Math['max'](0x4,1.5*_0x21f126);

},'getRoadWidth':function(_0x2ee1e1,_0x167378){
return 0x2*_0x2ee1e1/_0x167378;

},'laneMarkerWidth':function(_0x574c08,_0x38171d){
return _0x574c08/Math['max'](0x20,0x8*_0x38171d);

},'sideMarkerWidth':function(_0x34f9b8,_0x5b2441){
return _0x34f9b8/Math['max'](0x20,0x8*_0x5b2441);

},'sideShadowWidth':function(_0x461905){
return 0.28*_0x461905;

},'exponentialFog':function(_0x49294c){
return 0x1/Math['pow'](Math['E'],_0x49294c*_0x49294c*this['fogDensity']);

},'randomChoice':function(_0x353392){
return _0x353392[this['randomInt'](0x0,_0x353392['length']-0x1)];

},'interpolate':function(_0x49e3d3,_0xe8338e,_0x1ae6d9){
return _0x49e3d3+(_0xe8338e-_0x49e3d3)*_0x1ae6d9;

},'percentRemaining':function(_0xe07276){
return _0xe07276%this['segmentLength']/this['segmentLength'];

},'randomInt':function(_0x38f6a6,_0x4228b1){
return Math['round'](this['interpolate'](_0x38f6a6,_0x4228b1,Math['random']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.character')['requires']('impact.entity')['defines'](function(){
EntityCharacter=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/red.png'),'smoke':new ig['Image']('media/graphics/game/smoke.png'),'fuelIcon':new ig['Image']('media/graphics/game/fuel.png'),'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'finished':!0x1,'finishTime':null,'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'accelerating':!0x1,'player':!0x0,'name':_STRINGS['Results']['Player'],'currentRank':0x0,'carBoostSFXDuration':0x1,'p':{

},'init':function(_0x47c256,_0x442583,_0x1e90c0){
this['parent'](_0x47c256,_0x442583,_0x1e90c0),this['initProps'](_0x1e90c0),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']),this['carBoostSFXTimer']=new ig['Timer'](this['carBoostSFXDuration']);

},'initProps':function(_0x46b8c5){
this['ctx']=_0x46b8c5['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['callbackSpawnSmoke']=_0x46b8c5['callbackSpawnSmoke'],this['callbackShake']=_0x46b8c5['callbackShake'],this['collisionEnabled']=!0x1,this['fuelFrameWidth']=0x104,this['fuelFrameHeight']=0xf4,this['numberOfFuelFrames']=0xc,this['animFuelFrame']=this['currentFuelFrame']=0x0,this['fuelAnimeSpeed']=0x14,this['fuelColumnCount']=0x6,this['fuelIconAnimating']=!0x1,this['fuelAnimationVerticalSpeed']=0xc8,this['fuelAnimationAlphaOutSpeed']=0x2,this['fuelAnimationY']=this['fuelAnimationAlpha']=0x0,this['fuel']=this['maxFuel']=0x64,this['fuelConsumptionSpeed']=0x3,this['collectibleFuelVal']=0x19,this['rvFuelVal']=0x46,this['frameSize']={
'x':0x129,'y':0xa0
},this['spriteColumnCount']=0x3,this['currentFrame']=0x5,this['currentLap']=0x1,this['baseLength']=0x186,this['baseWidth']=0x9b,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['touchControlDirection']=this['Direction']['STRAIGHT'],this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.2,this['speedUpLimit']=0x5,this['gameSpeedMultiplier']=0x1,this['rearSegment']=this['frontSegment']=null,this['gameWidth']=_0x46b8c5['gameWidth'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x46b8c5['gameHeight'],this['gameResolution']=_0x46b8c5['gameResolution'],this['gameRoadWidth']=_0x46b8c5['gameRoadWidth'],this['gameCameraDepth']=_0x46b8c5['gameCameraDepth'],this['gamePlayerZ']=_0x46b8c5['gamePlayerZ'],this['maxSpeed']=this['baseMaxSpeed']=_0x46b8c5['maxSpeed'],this['maxSlowSpeed']=0.6*this['maxSpeed'],this['speedUpAdditionalSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier']-this['baseMaxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x7,this['decel']=0.2*this['baseMaxSpeed'],this['x']=this['z']=0x0,this['noFuelDecel']=0.6*this['baseMaxSpeed'],this['currentRank']=0x9,this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0x8,this['horizontalMovementPercent']=0x0,this['horLimit']=this['laneLimit']=0.8,this['slowSideLane']=0.96*this['laneLimit'],this['roadPosX']=0.35,this['scale']={
'x':0.5,'y':0.5
},this['characterScale']=0.34*(0x1/(this['frameSize']['x']*this['scale']['x'])),this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=0x0,this['shakeSpeed']=0x78,this['collided']=this['onCollision']=!0x1,this['currentCollisionSide']=null,this['paused']=!0x1,ig['soundHandler']['sfxPlayer']['soundList']['carLoop']['_loop']=!0x0;

},'onResize':function(_0x679527){
this['gameCameraDepth']=_0x679527['cameraDepth'],this['gamePlayerZ']=_0x679527['playerZ'],this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},_0x679527['spriteScale']=this['characterScale']*_0x679527['prodOfHalfWidthAndRoadWidth'];

},'update':function(){
this['parent'](),this['paused']||(this['fuelAnimationUpdate'](),this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['fuelUpdate'](),this['horizontalMovementUpdate'](),this['speedUpUpdate'](),this['accelerationUpdate'](),0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['getSmokeOffset']()),this['smokeTimer']['reset']())));

},'updateProp':function(_0x5077e1){
this['gameWidth']=_0x5077e1['width'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x5077e1['height'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
};

},'fuelUpdate':function(){
0x0<this['fuel']&&(this['fuel']-=this['fuelConsumptionSpeed']*this['gameSpeedMultiplier']*ig['system']['tick'],0x0>=this['fuel']&&(this['fuel']=0x0),this['callbackFuelPercentUpdate'](this['fuel']/this['maxFuel']));

},'enableCollision':function(){
this['collisionEnabled']=!0x0;

},'touchAndKeyboardControlUpdate':function(){
if(this['currentDirection']!=this['Direction']['LEFT']&&(ig['input']['pressed']('left')||this['touchControlDirection']==this['Direction']['LEFT']))this['currentDirection']=this['Direction']['LEFT'];
else{
if(this['currentDirection']!=this['Direction']['RIGHT']&&(ig['input']['pressed']('right')||this['touchControlDirection']==this['Direction']['RIGHT']))this['currentDirection']=this['Direction']['RIGHT'];

}this['currentDirection']==this['Direction']['LEFT']&&!ig['input']['state']('left')&&this['touchControlDirection']!=this['Direction']['LEFT']?(this['horizontalMovementPercent']=-0.7,this['currentDirection']=this['Direction']['STRAIGHT']):this['currentDirection']==this['Direction']['RIGHT']&&!ig['input']['state']('right')&&this['touchControlDirection']!=this['Direction']['RIGHT']&&(this['horizontalMovementPercent']=0.7,this['currentDirection']=this['Direction']['STRAIGHT']),this['touchControlDirection']=this['Direction']['STRAIGHT'],this['currentDirection']==this['Direction']['STRAIGHT']&&0x0!=this['horizontalMovementPercent']?0x0<this['horizontalMovementPercent']?(this['horizontalMovementPercent']+=-this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x0>this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x0)):(this['horizontalMovementPercent']+=this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x0<this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x0)):this['currentDirection']==this['Direction']['LEFT']&&-0x1!=this['horizontalMovementPercent']?(this['horizontalMovementPercent']+=-this['horizontalPercentMovementSpeed']*ig['system']['tick'],-0x1>this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=-0x1)):this['currentDirection']==this['Direction']['RIGHT']&&0x1!=this['horizontalMovementPercent']&&(this['horizontalMovementPercent']+=this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x1<this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x1));

},'steeringWheelUpdate':function(){
ig['steeringWheel']['poll'](),this['horizontalMovementPercent']=ig['steeringWheel']['steering'],ig['steeringWheel']['clearPressed']();

},'horizontalMovementUpdate':function(){
ig['steeringWheel']['isSupported']?this['steeringWheelUpdate']():this['touchAndKeyboardControlUpdate'](),this['roadPosX']+=1.4*this['horizontalMovementPercent']*(this['currentSpeed']/this['baseMaxSpeed'])*this['gameSpeedMultiplier']*ig['system']['tick'],this['currentFrame']=0x0==this['horizontalMovementPercent']?0x5:0x0<this['horizontalMovementPercent']?0x5-Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])):0x5+Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])),this['collided']?(this['currentCollisionSide']==this['CollisionSide']['LEFT']&&this['roadPosX']<this['horLimit']?(this['roadPosX']=this['horLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['currentCollisionSide']==this['CollisionSide']['RIGHT']&&this['roadPosX']>this['horLimit']&&(this['roadPosX']=this['horLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3)),this['currentCollisionSide']=null):this['roadPosX']<-this['laneLimit']?(this['roadPosX']=-this['laneLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['roadPosX']>this['laneLimit']&&(this['roadPosX']=this['laneLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3));

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.01*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'accelerationUpdate':function(){
0x0>=this['fuel']?(this['currentSpeed']=this['decceleration'](this['currentSpeed'],this['noFuelDecel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['roadPosX']<this['slowSideLane']&&this['roadPosX']>-this['slowSideLane']&&this['currentCollisionSide']!=this['CollisionSide']['FRONT']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSlowSpeed']?(this['currentSpeed']=this['decceleration'](this['currentSpeed'],this['decel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],this['maxSlowSpeed'],this['maxSpeed'])):this['currentSpeed']<this['maxSlowSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.7*this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSlowSpeed'])),this['collided']?(this['onCollision']=!0x0,this['collided']=!0x1):this['onCollision']=!0x1;

},'updateCollisionBox':function(_0x18626a){
this['length']=this['baseLength']*_0x18626a,this['width']=this['baseWidth']*_0x18626a,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0,ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'pause':function(){
this['paused']=!0x0,this['speedUpTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['speedUpTimer']['unpause']();

},'curveUpdate':function(_0x472f94,_0x14ad98){
this['roadPosX']-=0x18*(_0x472f94*_0x14ad98*(this['currentSpeed']/this['baseMaxSpeed'])*ig['system']['tick'])*this['gameSpeedMultiplier'];

},'updateHitbox':function(_0x36632d){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x36632d;

},'getSmokeOffset':function(){
return 0x5==this['currentFrame']?0x0:0x5>this['currentFrame']?0.06*-(0x1-this['currentFrame']/0x4):0.06*((this['currentFrame']-0x5)/0x4);

},'getSegment':function(){
return this['segment'];

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'acceleration':function(_0x4c4ee5,_0x476062,_0xf3de45){
return _0x4c4ee5+_0x476062*_0xf3de45;

},'decceleration':function(_0x34051a,_0x451095,_0x387904){
return _0x34051a-_0x451095*_0x387904;

},'limit':function(_0xbcf721,_0x5e39cb,_0x1c515a){
return Math['max'](_0x5e39cb,Math['min'](_0xbcf721,_0x1c515a));

},'drawPlayer':function(_0x554780){
void 0x0==_0x554780&&(_0x554780=0x1),this['drawSprite'](_0x554780);

},'drawSprite':function(_0x5a9e38){
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,ig['system']['width']/0x2+this['shake']|0x0,this['initialDestPos']['y']+this['shake']|0x0),this['ctx']['drawImage'](this['image']['data'],this['currentFrame']%this['spriteColumnCount']*this['frameSize']['x']|0x0,Math['floor'](this['currentFrame']/this['spriteColumnCount'])*this['frameSize']['y']|0x0,this['frameSize']['x'],this['frameSize']['y'],-this['initialDestSize']['wHalf']*_0x5a9e38,0x0,this['initialDestSize']['w']*_0x5a9e38,this['initialDestSize']['h']*_0x5a9e38),this['drawFuelIcon'](_0x5a9e38);

},'drawFuelIcon':function(_0x50949a){
this['fuelIconAnimating']&&(this['ctx']['globalAlpha']=this['fuelAnimationAlpha'],this['ctx']['drawImage'](this['fuelIcon']['data'],this['currentFuelFrame']%this['fuelColumnCount']*this['fuelFrameWidth'],Math['floor'](this['currentFuelFrame']/this['fuelColumnCount'])*this['fuelFrameHeight'],this['fuelFrameWidth'],this['fuelFrameHeight'],0.25*-this['fuelFrameWidth']*_0x50949a,(this['fuelAnimationY']-this['fuelFrameHeight']/0x2)*_0x50949a,0.5*this['fuelFrameWidth']*_0x50949a,0.5*this['fuelFrameHeight']*_0x50949a),this['ctx']['globalAlpha']=0x1);

},'moveLeft':function(){
this['touchControlDirection']=this['Direction']['LEFT'];

},'moveRight':function(){
this['touchControlDirection']=this['Direction']['RIGHT'];

},'moveStraight':function(){
this['touchControlDirection']=this['Direction']['STRAIGHT'];

},'check':function(_0x4c7de9){
this['collisionEnabled']&&(_0x4c7de9 instanceof EntityCollectible?_0x4c7de9['isCollected']()||_0x4c7de9['collect']():(this['collided']=!0x0,_0x4c7de9['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x4c7de9['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x4c7de9['pos']['y']+_0x4c7de9['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:_0x4c7de9['pos']['x']<this['pos']['x']?(this['horLimit']=_0x4c7de9['offset']+0.21,this['currentCollisionSide']=this['CollisionSide']['LEFT']):(this['horLimit']=_0x4c7de9['offset']-0.21,this['currentCollisionSide']=this['CollisionSide']['RIGHT']),!this['onCollision']&&this['currentCollisionSide']!=this['CollisionSide']['BACK']&&(ig['soundHandler']['sfxPlayer']['play']('carBump'),this['callbackShake']())));

},'slowDown':function(_0x1841d9){
this['currentSpeed']=0.84*_0x1841d9;

},'speedUp':function(){
0x0<this['carBoostSFXTimer']['delta']()&&(ig['soundHandler']['sfxPlayer']['play']('carBoost'),this['carBoostSFXTimer']['reset']()),this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSpeedUpMaxPercentage':function(){
return this['currentSpeed']<=this['baseMaxSpeed']?0x0:(this['currentSpeed']-this['baseMaxSpeed'])/this['speedUpAdditionalSpeed'];

},'setRank':function(_0x2ce094){
_0x2ce094!=this['currentRank']&&(this['currentRank']=_0x2ce094);

},'stopCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['stop']('carLoop');

},'resumeCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'setFrontSegment':function(_0x2d8810){
this['frontSegment']=_0x2d8810;

},'setRearSegment':function(_0x34adeb){
this['rearSegment']=_0x34adeb;

},'getCharacterRank':function(){
return this['currentRank']+0x1;

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x1c6942){
this['finishTime']=_0x1c6942;

},'getFinishTime':function(){
return this['finishTime'];

},'getSegmentIndex':function(){
return this['segment']['index'];

},'addFuel':function(){
this['fuel']+=this['collectibleFuelVal'],this['fuel']>this['maxFuel']&&(this['fuel']=this['maxFuel']),this['animateFuelIcon']();

},'addRVFuel':function(){
this['fuel']+=this['rvFuelVal'],this['fuel']>this['maxFuel']&&(this['fuel']=this['maxFuel']),this['animateFuelIcon']();

},'noFuel':function(){
return 0x0==this['fuel'];

},'isMoving':function(){
return 0x0<this['currentSpeed'];

},'animateFuelIcon':function(){
this['fuelIconAnimating']=!0x0,this['fuelAnimationAlpha']=0x1,this['fuelAnimationY']=0x0;

},'fuelAnimationUpdate':function(){
this['fuelIconAnimating']&&(this['animFuelFrame']+=this['fuelAnimeSpeed']*ig['system']['tick'],this['animFuelFrame']>=this['numberOfFuelFrames']&&(this['animFuelFrame']-=this['numberOfFuelFrames']),this['currentFuelFrame']=Math['floor'](this['animFuelFrame']),this['fuelAnimationY']-=this['fuelAnimationVerticalSpeed']*ig['system']['tick'],this['fuelAnimationAlpha']-=this['fuelAnimationAlphaOutSpeed']*ig['system']['tick'],0x0>=this['fuelAnimationAlpha']&&(this['fuelAnimationAlpha']=0x0,this['fuelIconAnimating']=!0x1));

},'updateGameRoadWidth':function(_0x12a0b5){
this['gameRoadWidth']=_0x12a0b5,this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']['w']=this['frameSize']['x']*this['destScale']|0x0,this['initialDestSize']['h']=this['frameSize']['y']*this['destScale']|0x0,this['initialDestSize']['wHalf']=0.5*this['initialDestSize']['w']|0x0,this['initialDestPos']['x']=this['gameHalfWidth'],this['initialDestPos']['y']=this['gameHeight']-this['initialDestSize']['h'];

},'interpolate':function(_0x272240,_0x1c055e,_0x59fdc8){
return _0x272240+(_0x1c055e-_0x272240)*_0x59fdc8;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.lens-flare')['requires']('impact.entity')['defines'](function(){
EntityLensFlare=ig['Entity']['extend']({
'flareImage1':new ig['Image']('media/graphics/game/flare/flare1.png'),'flareImage2':new ig['Image']('media/graphics/game/flare/flare2.png'),'flareImage3':new ig['Image']('media/graphics/game/flare/flare3.png'),'flareImage4':new ig['Image']('media/graphics/game/flare/flare4.png'),'flareImage5':new ig['Image']('media/graphics/game/flare/flare5.png'),'flareImage6':new ig['Image']('media/graphics/game/flare/flare6.png'),'flareImage7':new ig['Image']('media/graphics/game/flare/flare7.png'),'init':function(_0x5646ca,_0x4f8f6e,_0x82cfcb){
this['parent'](_0x5646ca,_0x4f8f6e,_0x82cfcb),this['zIndex']=ig['game']['entitiesZIndex']['Game']+0xa,this['baseMainPoint']={
'x':0.5*ig['system']['width'],'y':0.15*ig['system']['height']
},this['mainPoint']={
'x':this['baseMainPoint']['x'],'y':this['baseMainPoint']['y']
},this['rotationOffset']=-0x1e+0x3c*Math['random'](),this['baseTargetPoint']={
'x':0.45*ig['system']['width'],'y':0.8*ig['system']['height']
},this['targetPoint']={
'x':this['baseTargetPoint']['x'],'y':this['baseTargetPoint']['y']
},this['mainPointHorLength']=0x32,this['targetHorLength']=this['mainPointVerLength']=0xa,this['midPoint']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']
},this['flareRadius']=Math['sqrt'](Math['pow'](this['targetPoint']['x']-this['mainPoint']['x'],0x2)+Math['pow'](this['targetPoint']['y']-this['mainPoint']['y'],0x2)),this['newFlareAngle']=this['flareAngle']=Math['atan2'](this['targetPoint']['y']-this['mainPoint']['y'],this['targetPoint']['x']-this['mainPoint']['x']),this['flares']=[{
'image':this['flareImage1'],'alpha':0.5,'x':0xc8,'y':-0x8c,'p':0.2,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage2'],'alpha':0.5,'x':-0x32,'y':-0x8c,'p':0.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage3'],'alpha':0.5,'x':0x28,'y':0x28,'p':0.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage4'],'alpha':0.5,'x':0x28,'y':-0x140,'p':1.2,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage5'],'alpha':0.5,'x':-0x1e,'y':-0x208,'p':1.6,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage6'],'alpha':0.5,'x':-0x1e,'y':-0x2d0,'p':2.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage7'],'alpha':0.5,'x':0xa0,'y':-0x398,'p':2.4,'drawX':0x0,'drawY':0x0
}],this['cosAngle']=Math['cos'](this['flareAngle']),this['sinAngle']=Math['sin'](this['flareAngle']);

},'update':function(){
this['parent'](),this['newFlareAngle']=Math['atan2'](this['targetPoint']['y']-this['mainPoint']['y'],this['targetPoint']['x']-this['mainPoint']['x']),this['flareRadius']=Math['sqrt'](Math['pow'](this['targetPoint']['x']-this['mainPoint']['x'],0x2)+Math['pow'](this['targetPoint']['y']-this['mainPoint']['y'],0x2)),this['newFlareAngle']!=this['flareAngle']&&(this['flareAngle']=this['newFlareAngle'],this['cosAngle']=Math['cos'](this['flareAngle']),this['sinAngle']=Math['sin'](this['flareAngle'])),this['updateFlares']();

},'updateFlares':function(){
for(var _0xcfca58=0x0;
_0xcfca58<this['flares']['length'];
_0xcfca58++){
var _0x37318b=this['flares'][_0xcfca58];
_0x37318b['drawX']=this['mainPoint']['x']+this['cosAngle']*this['flareRadius']*_0x37318b['p']+_0x37318b['x'],_0x37318b['drawY']=this['mainPoint']['y']+this['sinAngle']*this['flareRadius']*_0x37318b['p']+_0x37318b['y'];

}
},'updatePos':function(_0x64c805,_0x37f53d,_0x1be5bd){
this['roadRotation']=(_0x1be5bd+this['rotationOffset'])*Math['PI']/0xb4,this['mainPoint']['x']=this['baseMainPoint']['x']-_0x64c805*this['mainPointHorLength']-0x2bc*Math['sin'](this['roadRotation']),this['mainPoint']['y']=this['baseMainPoint']['y']+_0x37f53d/0xbb8*this['mainPointVerLength']-0xc8*Math['sin'](this['roadRotation']),this['targetPoint']['x']=this['baseTargetPoint']['x'],this['targetPoint']['y']=this['baseTargetPoint']['y'];

},'draw':function(){
this['parent']();

},'parentDraw':function(_0x2529b9){
if(!(0x0>Math['cos'](this['roadRotation']))){
var _0x343c29=0x0,_0x4c1cf8=Math['abs'](Math['sin'](this['roadRotation']));
0.2>_0x4c1cf8&&(_0x343c29=(0.2-_0x4c1cf8)/0.2),0x0!=_0x343c29&&(_0x2529b9['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawFlares'](_0x2529b9,_0x343c29),_0x2529b9['globalAlpha']=0x1);

}
},'drawFlares':function(_0x4b0a8e,_0x2af0b1){
for(var _0x4b5e90=0x0;
_0x4b5e90<this['flares']['length'];
_0x4b5e90++){
var _0x34c207=this['flares'][_0x4b5e90];
_0x4b0a8e['globalAlpha']=_0x2af0b1*_0x34c207['alpha'],_0x4b0a8e['drawImage'](_0x34c207['image']['data'],_0x34c207['drawX']-0.5*_0x34c207['image']['width'],_0x34c207['drawY']-0.5*_0x34c207['image']['height']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.map')['requires']('impact.entity')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'mapBG':new ig['Image']('media/graphics/ui/game/map-mini.png'),'mapBGTop':new ig['Image']('media/graphics/ui/game/map-mini-top.png'),'arrow':new ig['Image']('media/graphics/ui/game/arrow.png'),'init':function(_0x127def,_0x2204e2,_0x25b19a){
this['parent'](_0x127def,_0x2204e2,_0x25b19a),this['enemyCars']=_0x25b19a['enemyCars'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['size']={
'x':this['mapBG']['width'],'y':this['mapBG']['height']
},this['roadSegments']=_0x25b19a['roadSegments'],this['endSegment']=_0x25b19a['endSegment'],this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}],this['alpha']=0x1,this['prevPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['gridSize']=0x2d,this['gridCount']=0xc,this['gridLength']=this['gridSize']*this['gridCount'],this['gridPosY']=this['gridPosX']=0x0,this['gridGradientColorStop1']='rgba(255,255,255,0.4)',this['gridGradientColorStop2']='rgba(14,19,35,0)',this['trackFill']='#DBDBDB',this['enemyCarFill']='#A0A0A0',this['enemyCarOutline']='#404040',this['maxY']=this['minY']=this['maxX']=this['minX']=0x0;
for(_0x127def=0x2;
_0x127def<this['roadSegments']['length'];
_0x127def++)_0x2204e2=this['roadSegments'][_0x127def]['segmentRotation']*(Math['PI']/0xb4),this['mapPoints']['push']({
'x':this['mapPoints'][_0x127def-0x1]['x']+Math['sin'](_0x2204e2),'y':this['mapPoints'][_0x127def-0x1]['y']-Math['cos'](_0x2204e2),'rotation':_0x2204e2
}),this['updateXY'](this['mapPoints'][_0x127def]);
this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['size']['x']/this['size']['y'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['pos']['y']+0.5*this['size']['y']+0.5*this['verLength']*this['mapSizeMultiplier']
},this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},this['mapSegmentClip']=this['charRoadPosX']=this['pSegmentCount']=0x0,this['resize']();

},'trackUpdate':function(_0xfcead7,_0x328014){
this['roadSegments']=_0xfcead7,this['mapSegmentClip']=_0x328014,this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}];
for(var _0x111501=0x2;
_0x111501<this['roadSegments']['length'];
_0x111501++){
var _0x340e13=this['roadSegments'][_0x111501]['segmentRotation']*(Math['PI']/0xb4);
this['mapPoints']['push']({
'x':this['mapPoints'][_0x111501-0x1]['x']+Math['sin'](_0x340e13),'y':this['mapPoints'][_0x111501-0x1]['y']-Math['cos'](_0x340e13),'rotation':_0x340e13
}),this['updateXY'](this['mapPoints'][_0x111501]);

}
},'updateXY':function(_0x23bdde){
this['minX']>_0x23bdde['x']?this['minX']=_0x23bdde['x']:this['maxX']<_0x23bdde['x']&&(this['maxX']=_0x23bdde['x']),this['minY']>_0x23bdde['y']?this['minY']=_0x23bdde['y']:this['maxY']<_0x23bdde['y']&&(this['maxY']=_0x23bdde['y']);

},'updateScale':function(_0x27d264){
this['scale']=_0x27d264;

},'resize':function(){
var _0x186a94=1.8<ig['responsive']['scaleY']?1.8:ig['responsive']['scaleY'];
0x1<ig['responsive']['scaleX']&&(_0x186a94=2.4<ig['responsive']['scaleX']?2.4:ig['responsive']['scaleX']),this['updateScale'](_0x186a94);
var _0x8327b1=this['size']['x']*_0x186a94-this['size']['x'],_0x42ff8d=this['size']['y']*_0x186a94-this['size']['y'];
this['pos']['x']=ig['system']['width']-0xa*_0x186a94-this['size']['x'],this['pos']['y']=0xa*_0x186a94,0x1<_0x186a94&&(this['pos']['x']-=_0x8327b1/0x2,this['pos']['y']+=_0x42ff8d/0x2),this['updateGradientAndGridStartingPos']();

},'update':function(){
this['parent']();
if(this['prevPos']['x']!=this['pos']['x']||this['prevPos']['y']!=this['pos']['y'])this['prevPos']['x']=this['pos']['x'],this['prevPos']['y']=this['pos']['y'],this['updateGradientAndGridStartingPos']();

},'updateGradientAndGridStartingPos':function(){
this['grd']=ig['system']['context']['createRadialGradient'](0x0,0x0,0x0,0x0,0x0,this['size']['x']/0x2),this['grd']['addColorStop'](0.4,this['gridGradientColorStop1']),this['grd']['addColorStop'](0.9,this['gridGradientColorStop2']),this['gridHorStartingPos']={
'x':0.5*-this['gridLength'],'y':0.5*-this['gridLength']+this['gridSize']
},this['gridVerStartingPos']={
'x':0.5*-this['gridLength']+this['gridSize'],'y':0.5*-this['gridLength']
},this['mapPos']={
'x':0x0,'y':0x0
};

},'drawGrid':function(_0xe8086f,_0xed73a4){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeStyle']=this['grd'];
var _0x1dcbe5=Math['sqrt'](Math['pow'](this['mapPoints'][this['pSegmentCount']]['x'],0x2)+Math['pow'](this['mapPoints'][this['pSegmentCount']]['y'],0x2)),_0x1c19ea=Math['atan'](this['mapPoints'][this['pSegmentCount']]['x']/this['mapPoints'][this['pSegmentCount']]['y']);
this['gridPosX']=-_0x1dcbe5*Math['sin'](0.523599-_0x1c19ea),this['gridPosY']=_0x1dcbe5*Math['cos'](0.523599-_0x1c19ea),0x0<this['mapPoints'][this['pSegmentCount']]['y']&&(this['gridPosY']=-this['gridPosY'],this['gridPosX']=-this['gridPosX']);
for(_0x1dcbe5=0x0;
_0x1dcbe5<this['gridCount']-0x1;
_0x1dcbe5++)ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridHorStartingPos']['x']+_0xe8086f+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0xed73a4+_0x1dcbe5*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridHorStartingPos']['x']+_0xe8086f+this['gridLength']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0xed73a4+_0x1dcbe5*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridVerStartingPos']['x']+_0xe8086f+_0x1dcbe5*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0xed73a4+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridVerStartingPos']['x']+_0xe8086f+_0x1dcbe5*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0xed73a4+this['gridLength']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();
ig['system']['context']['restore']();

},'updateCarPos':function(_0x4f270b,_0x484c41){
this['pSegmentCount']=_0x4f270b,this['charRoadPosX']=_0x484c41;

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'];
var _0x5636fd=this['size']['x']/0x2,_0x54c786=this['size']['y']/0x2;
ig['system']['context']['translate'](this['pos']['x']+_0x5636fd,this['pos']['y']+_0x54c786),ig['system']['context']['scale'](this['scale'],this['scale']),this['mapBG']['draw'](-_0x5636fd,-_0x54c786),this['drawGrid'](0x0,0x0),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](-_0x5636fd,-_0x54c786),ig['system']['context']['lineTo'](-_0x5636fd+0x118,-_0x54c786),ig['system']['context']['lineTo'](-_0x5636fd+0x118,-_0x54c786+0x118),ig['system']['context']['lineTo'](-_0x5636fd+0x24,-_0x54c786+0x118),ig['system']['context']['lineTo'](-_0x5636fd,-_0x54c786+0xf4),ig['system']['context']['clip'](),ig['system']['context']['translate'](this['mapPos']['x'],this['mapPos']['y']),ig['system']['context']['rotate'](0.523599),ig['system']['context']['translate'](-this['mapPos']['x'],-this['mapPos']['y']),ig['system']['context']['translate'](this['mapPos']['x']-this['mapPoints'][this['pSegmentCount']]['x'],this['mapPos']['y']-this['mapPoints'][this['pSegmentCount']]['y']),ig['system']['context']['strokeStyle']=this['trackFill'],ig['system']['context']['lineWidth']=0x16*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['mapPoints'][this['mapSegmentClip']]['x'],this['mapPoints'][this['mapSegmentClip']]['y']);
for(_0x5d1738=this['mapSegmentClip']+0x1;
_0x5d1738<this['mapPoints']['length']-0x2;
_0x5d1738++)ig['system']['context']['lineTo'](this['mapPoints'][_0x5d1738]['x']*this['mapSizeMultiplier'],this['mapPoints'][_0x5d1738]['y']*this['mapSizeMultiplier']);
ig['system']['context']['stroke']();
for(var _0x5d1738=0x0;
_0x5d1738<this['enemyCars']['length'];
_0x5d1738++){
var _0x59ab0e=this['enemyCars'][_0x5d1738],_0x25d1da=_0x59ab0e['getSegmentIndex']();
_0x25d1da<this['mapSegmentClip']||(_0x25d1da=this['mapPoints'][_0x25d1da],ig['system']['context']['globalAlpha']=this['alpha']*_0x59ab0e['alpha'],ig['system']['context']['fillStyle']=this['enemyCarFill'],ig['system']['context']['strokeStyle']=this['enemyCarOutline'],ig['system']['context']['lineWidth']=0x2,ig['system']['context']['beginPath'](),ig['system']['context']['arc'](_0x25d1da['x']*this['mapSizeMultiplier']+0xc*Math['cos'](_0x25d1da['rotation'])*_0x59ab0e['offset'],_0x25d1da['y']*this['mapSizeMultiplier']+0xc*Math['sin'](_0x25d1da['rotation'])*_0x59ab0e['offset'],0x7*this['mapSizeMultiplier'],0x0,0x2*Math['PI']),ig['system']['context']['fill'](),ig['system']['context']['stroke']());

}ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['translate'](this['mapPoints'][this['pSegmentCount']]['x']*this['mapSizeMultiplier']+0xc*Math['cos'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX'],this['mapPoints'][this['pSegmentCount']]['y']*this['mapSizeMultiplier']+0xc*Math['sin'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX']),ig['system']['context']['rotate'](this['mapPoints'][this['pSegmentCount']]['rotation']),this['arrow']['draw'](0.5*-this['arrow']['width'],0.5*-this['arrow']['height']),ig['system']['context']['restore'](),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['translate'](this['pos']['x']+_0x5636fd,this['pos']['y']+_0x54c786),ig['system']['context']['scale'](this['scale'],this['scale']),this['mapBGTop']['draw'](-_0x5636fd,-_0x54c786),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy')['requires']('impact.entity')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'cars':[new ig['Image']('media/graphics/game/green.png'),new ig['Image']('media/graphics/game/blue.png'),new ig['Image']('media/graphics/game/white.png'),new ig['Image']('media/graphics/game/yellow.png')],'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'accelerating':!0x1,'finished':!0x1,'finishTime':null,'p':{

},'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'player':!0x1,'init':function(_0x144bcb,_0x4a4bf7,_0x58324f){
this['parent'](_0x144bcb,_0x4a4bf7,_0x58324f),this['initProps'](_0x58324f),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x354633){
this['ctx']=_0x354633['ctxt'],this['callbackSpawnSmoke']=_0x354633['callbackSpawnSmoke'],this['carCount']=_0x354633['carCount'],this['repositionCarToTheFront']=_0x354633['repositionCarToTheFront'],this['continueAlphaAnimation']=this['continueAlphaAnimation']['bind'](this),this['alphaAnimationCompleted']=this['alphaAnimationCompleted']['bind'](this),this['name']=_0x354633['name'],this['animatingAlpha']=!0x1,this['currentLap']=this['alpha']=0x1,this['totalLaps']=_0x354633['totalLaps'],this['currentSpriteFrame']=this['cars'][this['carCount']%this['cars']['length']],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':0x129,'y':0xa0
},this['frameSize']={
'x':0x129,'y':0xa0
},this['spriteColumnCount']=0x3,this['currentFrame']=0x0,this['frameCount']=0x2,this['rearSegment']=this['frontSegment']=this['currentSegment']=null,this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.1,this['speedUpLimit']=0x3,this['gameSpeedMultiplier']=0x1,this['currentCollisionSide']=null,this['baseLength']=0x186,this['baseWidth']=0x9b,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['playerX']=0x0,this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['Direction']['STRAIGHT'],this['z']=_0x354633['z'],this['smokeZDistance']=0xa,this['smokeZ']=this['z']+this['smokeZDistance'],this['offset']=_0x354633['offset'],this['offsetLimit']=0.6,this['targetOffset']=this['offset'],this['percent']=0x0,this['scale']=0.5,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['maxSpeed']=this['baseMaxSpeed']=_0x354633['maxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x6,this['decel']=0.5*this['baseMaxSpeed'],this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0xa,this['horizontalMovementPercent']=0x0,this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=this['roadPosX']=0x0,this['shakeSpeed']=0x78,this['paused']=this['collided']=this['slowedDown']=!0x1,this['loop']=0x0,this['laneChangeMinDelay']=0x1,this['laneChangeMaxDelay']=0x3,this['currentLaneChangeDelay']=0x0,this['horSpeed']=0.2,this['changingLane']=!0x1,this['updateLaneChangeDelay'](),this['changeLaneTimer']=new ig['Timer'](this['currentLaneChangeDelay']);

},'updateCollisionBox':function(_0x1c9a05){
this['length']=this['baseLength']*_0x1c9a05,this['width']=this['baseWidth']*_0x1c9a05,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0;

},'updateLaneChangeDelay':function(){
this['currentLaneChangeDelay']=this['laneChangeMinDelay']+Math['random']()*(this['laneChangeMaxDelay']-this['laneChangeMinDelay']);

},'pause':function(){
this['animationTween']&&this['animationTween']['pause'](),this['paused']=!0x0;

},'resume':function(){
this['animationTween']&&this['animationTween']['resume'](),this['paused']=!0x1;

},'smokeUpdate':function(){
0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['z']-0x64,this['offset']+this['getSmokeOffset']()),this['smokeTimer']['reset']());

},'getSmokeOffset':function(){
return 0x0;

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.05*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'movementUpdate':function(){
this['speedUpUpdate'](),this['z']=this['increase'](this['z'],ig['system']['tick']*this['getSpeed']());

},'curveUpdate':function(_0x3c056e,_0x95ed79){
this['roadPosX']-=_0x3c056e*_0x95ed79*(this['currentSpeed']/this['baseMaxSpeed']);

},'updateHitbox':function(_0x38408c){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x38408c,!this['finished']&&Math['floor'](this['z']/_0x38408c)>this['currentLap']&&(this['currentLap']=Math['floor'](this['z']/_0x38408c),this['currentLap']>this['totalLaps']&&this['finish']());

},'update':function(){
this['parent'](),this['paused']||(this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['changeLaneCheck'](),this['changeLaneUpdate'](),this['accelerationUpdate'](),this['smokeUpdate']()));

},'changeLaneCheck':function(){
!this['changingLane']&&0x0<=this['changeLaneTimer']['delta']()&&(this['changingLane']=!0x0,0.4>=Math['random']()?(this['targetOffset']=this['playerX'],this['targetOffset']<-this['offsetLimit']?this['targetOffset']=-this['offsetLimit']:this['targetOffset']>this['offsetLimit']&&(this['targetOffset']=this['offsetLimit'])):this['targetOffset']=-this['offsetLimit']+0x2*Math['random']()*this['offsetLimit']);

},'changeLaneUpdate':function(){
if(this['changingLane']&&this['offset']!=this['targetOffset']){
var _0x2f0f3c=this['currentSpeed']/this['baseMaxSpeed']*ig['system']['tick']*this['horSpeed']*this['gameSpeedMultiplier'];
this['offset']<this['targetOffset']?(this['offset']+=_0x2f0f3c,this['offset']>this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']())):(this['offset']-=_0x2f0f3c,this['offset']<this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']()));

}
},'resetChangeLaneHandler':function(){
this['updateLaneChangeDelay'](),this['changeLaneTimer']['set'](this['currentLaneChangeDelay']),this['changingLane']=!0x1;

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'accelerationUpdate':function(){
this['slowedDown']?this['slowedDown']=!0x1:this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick'])),this['collided']=!0x1;

},'slowDown':function(_0x473623){
this['currentSpeed']=0.9*_0x473623;

},'acceleration':function(_0x396e91,_0x195b58,_0x30fe8f){
return _0x396e91+_0x195b58*_0x30fe8f;

},'limit':function(_0x1a6ff0,_0x1cc009,_0xb72c2f){
return Math['max'](_0x1cc009,Math['min'](_0x1a6ff0,_0xb72c2f));

},'updateSpriteFrame':function(_0x41fed3){
this['playerX']=_0x41fed3,_0x41fed3=(this['offset']-_0x41fed3)/0.8,0x1<_0x41fed3?_0x41fed3=0x1:-0x1>_0x41fed3&&(_0x41fed3=-0x1),this['currentFrame']=0x0==_0x41fed3?0x5:0x0>_0x41fed3?0x5-Math['floor'](0x4*Math['abs'](_0x41fed3)):0x5+Math['floor'](0x4*Math['abs'](_0x41fed3)),this['offset']<this['targetOffset']?(this['currentFrame']-=0x1,0x0>this['currentFrame']&&(this['currentFrame']=0x0)):this['offset']>this['targetOffset']&&(this['currentFrame']+=0x1,0xa<this['currentFrame']&&(this['currentFrame']=0xa));

},'draw':function(){
this['parent']();

},'check':function(_0x3f9b9b){
_0x3f9b9b instanceof EntityCollectible||(this['collided']=!0x0,_0x3f9b9b['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x3f9b9b['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x3f9b9b['pos']['y']+_0x3f9b9b['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:this['horizontalCollision']());

},'horizontalCollision':function(){
this['changingLane']&&(this['targetOffset']=this['offset'],this['resetChangeLaneHandler']());

},'increase':function(_0x2260d1,_0x11f8f9){
return _0x2260d1+_0x11f8f9;

},'speedUp':function(){
this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x2523a6){
this['currentSegment']=_0x2523a6,this['currentSegment']['cars']['push'](this);

},'updateSegment':function(_0x1d22a6){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x1d22a6,this['currentSegment']['cars']['push'](this);

},'setFrontSegment':function(_0x475da2){
this['frontSegment']=_0x475da2;

},'setRearSegment':function(_0x41748a){
this['rearSegment']=_0x41748a;

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x247a5f){
this['finishTime']=_0x247a5f;

},'getFinishTime':function(){
return this['finishTime'];

},'startAlphaAnimation':function(){
this['animatingAlpha']=!0x0,this['animationTween']&&this['animationTween']['stop'](),this['animationTween']=this['tween']({
'alpha':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAlphaAnimation']
}),this['animationTween']['start']();

},'continueAlphaAnimation':function(){
this['repositionCarToTheFront'](this),this['animationTween']=this['tween']({
'alpha':0x1
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['alphaAnimationCompleted']
}),this['animationTween']['start']();

},'alphaAnimationCompleted':function(){
this['animationTween']&&this['animationTween']['stop'](),this['animationTween']=null,this['animatingAlpha']=!0x1;

},'isAnimating':function(){
return this['animatingAlpha'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.smoke')['requires']('impact.entity')['defines'](function(){
EntitySmoke=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/smoke.png'),'init':function(_0x3caafe,_0x5b3613,_0x377371){
this['parent'](_0x3caafe,_0x5b3613,_0x377371),this['initProps'](_0x377371);

},'initProps':function(_0x457ae2){
this['ctx']=_0x457ae2['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['z']=_0x457ae2['z'],this['offsetX']=_0x457ae2['offset'],this['offsetY']=0x64,this['percent']=0x0,this['scale']=0.5,this['alpha']=0.75,this['duration']=0.2,this['smokeTimer']=new ig['Timer'](this['duration']),this['maxSpeed']=this['baseMaxSpeed']=_0x457ae2['maxSpeed'],this['animating']=!0x0,this['paused']=!0x1;

},'reset':function(_0x117f0d,_0x2a8091){
this['z']=_0x117f0d,this['offsetX']=_0x2a8091,this['alpha']=0.75,this['animating']=!0x0,this['smokeTimer']['reset'](),this['paused']=!0x1;

},'movementUpdate':function(){
this['z']+=ig['system']['tick']*this['maxSpeed'];

},'curveUpdate':function(_0x4f1ffe,_0x544a8d){
this['roadPosX']-=_0x4f1ffe*_0x544a8d*(this['currentSpeed']/this['baseMaxSpeed']);

},'update':function(){
this['parent'](),this['animating']&&(0x0>this['smokeTimer']['delta']()?this['alpha']=0.75*(-this['smokeTimer']['delta']()/this['duration']):(this['alpha']=0x0,this['stop']()));

},'stop':function(){
this['animating']=!0x1,this['callbackReturnSmoke'](this);

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed'];

},'accelerationUpdate':function(){
this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick']));

},'acceleration':function(_0x4100c2,_0xb0975d,_0x25c002){
return _0x4100c2+_0xb0975d*_0x25c002;

},'limit':function(_0x4b7cc0,_0x49e4e3,_0x22b202){
return Math['max'](_0x49e4e3,Math['min'](_0x4b7cc0,_0x22b202));

},'updateSpriteFrame':function(_0x419764){
_0x419764=(this['offset']-_0x419764)/0.8,0x1<_0x419764?_0x419764=0x1:-0x1>_0x419764&&(_0x419764=-0x1),this['currentFrame']=0x0==_0x419764?0x5:0x0>_0x419764?0x5-Math['floor'](0x4*Math['abs'](_0x419764)):0x5+Math['floor'](0x4*Math['abs'](_0x419764));

},'draw':function(){
this['parent']();

},'pause':function(){
this['paused']=!0x0,this['smokeTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['smokeTimer']['unpause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.pause')['requires']('impact.entity','game.entities.popups.settings','game.entities.buttons.button-generic')['defines'](function(){
EntityPause=EntitySettings['extend']({
'buttonHomeImage':new ig['Image']('media/graphics/ui/common/btn-home.png'),'buttonRetryImage':new ig['Image']('media/graphics/ui/common/btn-retry.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'PauseInputs':{
'RESUME':0x0,'RETRY':0x1,'HOME':0x2
},'init':function(_0x2d31cf,_0x2e3f1f,_0x17555e){
this['parent'](_0x2d31cf,_0x2e3f1f,_0x17555e),this['currentPauseInput']=null,this['callbackHome']=this['callbackHome']['bind'](this),this['callbackRetry']=this['callbackRetry']['bind'](this),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.75*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRetryImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.25*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1),this['transition']=!0x1,this['transitionAlpha']=0x0;

},'resize':function(){
this['parent'](),this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'update':function(){
this['transition']&&ig['game']['transitionGrid']['update'](),this['killed']||(this['buttonHome']['offsetY']=this['pos']['y'],this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha'],this['buttonRetry']['alpha']=this['alpha']),this['parent']();

},'updateButton':function(){
if(!this['killed']){
this['parent']();
var _0x1939de=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x1939de,_0x1939de),this['buttonRetry']['updateButtonScaling'](_0x1939de,_0x1939de);
var _0x96a80=ig['system']['height']/0x2,_0x319aeb=ig['system']['width']/0x2;
this['buttonHome']['pos']['x']=_0x319aeb+0x78*_0x1939de-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=_0x96a80+0x6e*_0x1939de,this['buttonRetry']['pos']['x']=_0x319aeb-0x78*_0x1939de-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=_0x96a80+0x6e*_0x1939de;

}
},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'enableButtons':function(){
this['parent'](),this['buttonHome']['enable'](!0x0),this['buttonRetry']['enable'](!0x0);

},'disableButtons':function(){
this['parent'](),this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1);

},'callbackOkay':function(){
this['currentPauseInput']=this['PauseInputs']['RESUME'],this['parent']();

},'callbackHome':function(){
this['currentPauseInput']=this['PauseInputs']['HOME'],this['disableButtons'](),this['animateOut']();

},'callbackRetry':function(){
this['currentPauseInput']=this['PauseInputs']['RETRY'],this['disableButtons'](),this['animateTransition']();

},'animateOutCompleted':function(){
this['currentPauseInput']==this['PauseInputs']['RESUME']?this['callback']():this['currentPauseInput']==this['PauseInputs']['RETRY']?ig['game']['director']['reloadLevel']():ig['game']['director']['jumpTo'](LevelTitle);

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'kill':function(){
this['buttonRetry']['kill'](),this['buttonRetry']=null,this['buttonHome']['kill'](),this['buttonHome']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.speedup-lines')['requires']('impact.entity')['defines'](function(){
EntitySpeedupLines=ig['Entity']['extend']({
'init':function(_0x3dc9f1,_0x5f59a0,_0x3380f6){
this['parent'](_0x3dc9f1,_0x5f59a0,_0x3380f6),this['initProps']();

},'initProps':function(){
this['enabled']=!0x0,this['paused']=!0x1,this['alpha']=0x1,this['cw']=ig['system']['width'],this['ch']=ig['system']['height'],this['numberOfLines']=0x1e,this['minLife']=0x1f4,this['maxLife']=0x384,this['minSpeed']=0x2,this['maxSpeed']=0x4,this['minAlpha']=0.25,this['maxAlpha']=0x1,this['minSize']=0x14,this['maxSize']=0x28,this['minInRad']=0xc8,this['maxInRad']=0x190,this['fillColor']='rgb(255,\x20255,\x20255)',this['lines']=[];
for(var _0x5a68bc=0x0;
_0x5a68bc<this['numberOfLines'];
_0x5a68bc++){
var _0x3b3da7=this['createLineObject']();
_0x3b3da7['xx']=Math['cos'](_0x3b3da7['angle']),_0x3b3da7['xy']=Math['sin'](_0x3b3da7['angle']),this['lines']['push'](_0x3b3da7);

}this['midPoint']={
'x':0.5*this['cw'],'y':0.5*this['ch']
};

},'update':function(){
this['parent'](),this['midPoint']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']
};
for(var _0xc1dde5=0x0;
_0xc1dde5<this['lines']['length'];
_0xc1dde5++)this['updateLine'](this['lines'][_0xc1dde5]),0.1>this['lines'][_0xc1dde5]['alpha']&&this['resetLine'](this['lines'][_0xc1dde5]);

},'draw':function(){
this['parent']();
if(this['enabled']){
var _0x5f3831=ig['system']['context'];
_0x5f3831['fillStyle']=this['fillColor'];
for(var _0x40b82b=0x0;
_0x40b82b<this['lines']['length'];
_0x40b82b++)this['drawLine'](_0x5f3831,this['lines'][_0x40b82b]);
_0x5f3831['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),_0x5f3831['globalAlpha']=0x1;

}
},'updateLine':function(_0x4e2433){
this['paused']||(_0x4e2433['curLife']-=_0x4e2433['speed'],_0x4e2433['inRadius']+=0x4*_0x4e2433['speed'],_0x4e2433['alpha']*=_0x4e2433['curLife']/_0x4e2433['life'],_0x4e2433['size']*=_0x4e2433['curLife']/_0x4e2433['life']);

},'drawLine':function(_0x3e185f,_0x4cccec){
_0x3e185f['setTransform'](_0x4cccec['xx'],_0x4cccec['xy'],-_0x4cccec['xy'],_0x4cccec['xx'],this['midPoint']['x'],this['midPoint']['y']),_0x3e185f['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),_0x3e185f['beginPath'](),_0x3e185f['moveTo'](0x0,_0x4cccec['inRadius']),_0x3e185f['lineTo'](_0x4cccec['size'],_0x4cccec['outRadius']),_0x3e185f['lineTo'](-_0x4cccec['size'],_0x4cccec['outRadius']),_0x3e185f['globalAlpha']=_0x4cccec['alpha']*this['alpha'],_0x3e185f['fill']();

},'rand':function(_0x50cf2d,_0x3df652){
return _0x50cf2d+Math['random']()*(_0x3df652-_0x50cf2d);

},'createLineObject':function(){
var _0x20c1f8=this['rand'](this['minLife'],this['maxLife']);
return{
'speed':this['rand'](this['minSpeed'],this['maxSpeed']),'life':_0x20c1f8,'curLife':_0x20c1f8,'alpha':this['rand'](this['minAlpha'],this['maxAlpha']),'angle':Math['PI']*this['rand'](0x0,0x2),'size':this['rand'](this['minSize'],this['maxSize']),'inRadius':this['rand'](this['minInRad'],this['maxInRad']),'outRadius':this['cw']
};

},'resetLine':function(_0x47baf0){
var _0x2256b6=this['rand'](this['minLife'],this['maxLife']);
_0x47baf0['speed']=this['rand'](this['minSpeed'],this['maxSpeed']),_0x47baf0['life']=_0x2256b6,_0x47baf0['curLife']=_0x2256b6,_0x47baf0['alpha']=this['rand'](this['minAlpha'],this['maxAlpha']),_0x47baf0['angle']=Math['PI']*this['rand'](0x0,0x2),_0x47baf0['size']=this['rand'](this['minSize'],this['maxSize']),_0x47baf0['inRadius']=this['rand'](this['minInRad'],this['maxInRad']),_0x47baf0['outRadius']=this['cw'],_0x47baf0['xx']=Math['cos'](_0x47baf0['angle']),_0x47baf0['xy']=Math['sin'](_0x47baf0['angle']);

},'enable':function(){
this['enabled']=!0x0;

},'disable':function(){
this['enabled']=!0x1;

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.interactive-box')['requires']('impact.entity')['defines'](function(){
EntityInteractiveBox=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'enabled':!0x0,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'init':function(_0x218b3e,_0x2e176b,_0x477034){
this['parent'](_0x218b3e,_0x2e176b,_0x477034),_0x477034['callbackPressed']&&(this['callbackPressed']=_0x477034['callbackPressed']),this['size']=_0x477034['size'];

},'setIgnorePause':function(_0x14fd2f){
this['ignorePause']=_0x14fd2f;

},'ready':function(){
this['parent']();

},'clicked':function(){
this['callbackPressed']();

},'clicking':function(){
this['callbackPressed']();

},'released':function(){

},'leave':function(){

},'over':function(){

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'callback':function(){

},'disable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'enable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['layer']=this['size']=this['callback']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/ui/game/ctrl-asset.png'),'init':function(_0x3cf0ea,_0x1edfcd,_0x206711){
this['parent'](_0x3cf0ea,_0x1edfcd,_0x206711),this['callbackRemoveTutorial']=_0x206711['callbackRemoveTutorial'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x1,this['rotation']=0.02*-Math['PI'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['halfSize']={
'x':0.5*this['image']['width']|0x0,'y':0.5*this['image']['height']|0x0
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(!(ig['ua']['mobile']||0x0==this['alpha'])){
var _0x433c23=Math['cos'](this['rotation'])*this['scale'],_0x53052e=Math['sin'](this['rotation'])*this['scale'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](_0x433c23,_0x53052e,-_0x53052e,_0x433c23,this['pos']['x']+this['halfSize']['x']|0x0,this['pos']['y']+this['halfSize']['y']|0x0),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

}
},'animate':function(){
this['tween']({
'alpha':0x1,'scale':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tweenAnim']=this['tween']({
'rotation':0.02*Math['PI']
},0.2,{
'loop':0x2,'loopCount':0xc,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOut']['bind'](this)
}),this['tweenAnim']['start']();

},'animateOut':function(){
this['tweenAnim']=this['tween']({
'alpha':0x0,'scale':0.5
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['callbackRemoveTutorial']
}),this['tweenAnim']['start']();

},'pause':function(){
this['tweenAnim']&&this['tweenAnim']['pause']();

},'resume':function(){
this['tweenAnim']&&this['tweenAnim']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.ready-set-go-indicator')['requires']('impact.entity')['defines'](function(){
EntityReadySetGoIndicator=ig['Entity']['extend']({
'init':function(_0x55d4a3,_0x436ab5,_0x4cbe56){
this['parent'](_0x55d4a3,_0x436ab5,_0x4cbe56),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x0,this['callbackReadySetGoAnimationCompleted']=_0x4cbe56['callbackReadySetGoAnimationCompleted'],this['initProps']();

},'startCountdownAnimation':function(){
ig['soundHandler']['sfxPlayer']['play']('rev1'),this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation1']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation1':function(){
this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueCountdownAnimation2']['bind'](this),'delay':0.45
}),this['animationTween']['start']();

},'continueCountdownAnimation2':function(){
ig['soundHandler']['sfxPlayer']['play']('rev2'),this['textFormatShadow']['text']=_STRINGS['Game']['Set'],this['textFormat']['text']=_STRINGS['Game']['Set'],this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation3']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation3':function(){
ig['soundHandler']['sfxPlayer']['play']('rev4'),this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueCountdownAnimation4']['bind'](this),'delay':0.45
}),this['animationTween']['start']();

},'continueCountdownAnimation4':function(){
this['textFormat']['text']=_STRINGS['Game']['Go'],this['textFormatShadow']['text']=_STRINGS['Game']['Go'],ig['soundHandler']['sfxPlayer']['play']('rev3'),this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation5']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation5':function(){
this['callbackReadySetGoAnimationCompleted'](),this['animationTween']=this['tween']({

},0.5,{
'onComplete':this['continueCountdownAnimation6']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation6':function(){
this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
}),this['animationTween']['start']();

},'initProps':function(){
this['textFormatShadow']={
'align':'center','font':'140px\x20mk-stencilsans-black','fillStyle':'#ffffff','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x3c,'lineWidth':0x14,'strokeStyle':'#011B3B','strokeOffset':{
'x':0x0,'y':0x0
}
},this['textFormat']={
'align':'center','font':'140px\x20mk-stencilsans-black','fillStyle':'#053AEC','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x3c,'lineWidth':0x10,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent'](),this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0.6*ig['system']['height'];

},'draw':function(){
this['parent']();
if(0x0!=this['alpha']){
var _0x102b52=2.15<ig['responsive']['scaleY']?2.15:ig['responsive']['scaleY'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['textFormat']['x']|0x0,this['pos']['y']+this['textFormat']['y']|0x0),ig['system']['context']['scale'](_0x102b52,_0x102b52),this['drawText'](this['textFormatShadow']),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

}
},'drawText':function(_0xe80ee4){
ig['system']['context']['textAlign']=_0xe80ee4['align'],ig['system']['context']['font']=_0xe80ee4['font'],ig['system']['context']['fillStyle']=_0xe80ee4['fillStyle'],ig['system']['context']['lineWidth']=_0xe80ee4['lineWidth'],ig['system']['context']['strokeStyle']=_0xe80ee4['strokeStyle'],ig['system']['context']['strokeText'](_0xe80ee4['text'],_0xe80ee4['strokeOffset']['y']|0x0,_0xe80ee4['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0xe80ee4['text'],0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityFuelIndicator=ig['Entity']['extend']({
'fuelBar':new ig['Image']('media/graphics/ui/game/fuel-bar.png'),'fuelFill':new ig['Image']('media/graphics/ui/game/fuel-fill.png'),'init':function(_0x24c208,_0xaa13b7,_0x16a1fd){
this['parent'](_0x24c208,_0xaa13b7,_0x16a1fd),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['alpha']=this['scale']=0x1,this['size']['x']=this['fuelBar']['width'],this['size']['y']=this['fuelBar']['height'],this['animPercent']=this['percent']=0x1,this['animSpeed']=0.3,this['resize']();

},'resize':function(){
var _0x176988=ig['responsive']['scaleY'];
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0x3c*_0x176988,2.05<_0x176988&&(_0x176988=2.05),1.66<_0x176988?(this['pos']['x']=(0xa+this['size']['x']/0x2)*_0x176988,this['pos']['y']=0xb4*_0x176988):1.3<_0x176988&&(this['pos']['x']=0x12c*_0x176988),0x1<ig['responsive']['scaleX']&&(_0x176988=ig['responsive']['scaleX'],0x3<_0x176988&&(_0x176988=0x3),this['pos']['y']=0x14+this['size']['y']/0x2*_0x176988),this['maxResponsiveScale']=_0x176988;

},'update':function(){
this['parent'](),this['percent']<this['animPercent']?(this['animPercent']-=this['animSpeed']*ig['system']['tick'],this['percent']>this['animPercent']&&(this['animPercent']=this['percent'])):this['percent']>this['animPercent']&&(this['animPercent']+=this['animSpeed']*ig['system']['tick'],this['percent']<this['animPercent']&&(this['animPercent']=this['percent']));

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,this['pos']['x'],this['pos']['y']),ig['system']['context']['scale'](this['maxResponsiveScale'],this['maxResponsiveScale']),this['fuelBar']['draw'](-this['size']['x']/0x2,-this['size']['y']/0x2),ig['system']['context']['rect'](-this['size']['x']/0x2+0x49,-this['size']['y']/0x2+0x17,0x114*this['animPercent'],0x1f),ig['system']['context']['clip'](),this['fuelFill']['draw'](-this['size']['x']/0x2,-this['size']['y']/0x2),ig['system']['context']['restore']();

},'updatePercent':function(_0x42d051){
this['percent']=_0x42d051;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.game-over')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'container':new ig['Image']('media/graphics/ui/common/popup.png'),'buttonResumeImage':new ig['Image']('media/graphics/ui/common/btn-retry.png'),'buttonHomeImage':new ig['Image']('media/graphics/ui/common/btn-home.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'GameOverInputs':{
'RETRY':0x0,'HOME':0x1
},'init':function(_0x65103b,_0x33bde7,_0x2923e1){
this['parent'](_0x65103b,_0x33bde7,_0x2923e1),this['score']=_0x2923e1['score'],this['callbackRetry']=this['callbackRetry']['bind'](this),this['callbackHome']=this['callbackHome']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['highScore']=ig['game']['load']('highScore');
if(null==this['highScore']||this['highScore']<this['score'])this['highScore']=this['score'],ig['game']['save']('highScore',this['highScore']);
this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','font':'56px\x20mk-stencilsans-black','fillStyle':'white','text':_STRINGS['Results']['GameOver'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.2*this['size']['y']
},this['scoreTextFormat']={
'align':'center','font':'34px\x20mk-stencilsans-black','fillStyle':'white','text':_STRINGS['Results']['Score'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.34*this['size']['y']
},this['scoreValTextFormat']={
'align':'center','font':'58px\x20noir-pro-bold','fillStyle':'white','text':this['score'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.47*this['size']['y']
},this['bestTextFormat']={
'align':'center','font':'34px\x20mk-stencilsans-black','fillStyle':'white','text':_STRINGS['Results']['Best'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.58*this['size']['y']
},this['bestValTextFormat']={
'align':'center','font':'44px\x20noir-pro-bold','fillStyle':'white','text':this['highScore'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.68*this['size']['y']
},this['resize'](),this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.3*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.7*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']['enable'](!0x1),this['buttonHome']['enable'](!0x1),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),this['drawText'](this['textFormat']),this['drawText'](this['scoreTextFormat']),this['drawText'](this['bestTextFormat']),this['drawText'](this['scoreValTextFormat']),this['drawText'](this['bestValTextFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),ig['system']['context']['globalAlpha']=0x1);

},'resize':function(){
this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'update':function(){
this['parent'](),this['killed']||(this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=0.35*-this['container']['height'],this['scoreTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['scoreTextFormat']['y']=0.2*-this['container']['height'],this['scoreValTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['scoreValTextFormat']['y']=0.07*-this['container']['height'],this['bestTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['bestTextFormat']['y']=0.04*this['container']['height'],this['bestValTextFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['bestValTextFormat']['y']=0.14*this['container']['height'],this['transition']&&ig['game']['transitionGrid']['update'](),this['updateButton'](),this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonRetry']['alpha']=this['alpha'],this['buttonHome']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha']);

},'updateButton':function(){
var _0x521455=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x521455,_0x521455),this['buttonRetry']['updateButtonScaling'](_0x521455,_0x521455);
var _0x3c6c8c=ig['system']['height']/0x2,_0x3b2562=0x3c*_0x521455;
this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-_0x3b2562-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=_0x3c6c8c+0x6e*_0x521455,this['buttonHome']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']+_0x3b2562-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=_0x3c6c8c+0x6e*_0x521455;

},'drawText':function(_0x117819){
ig['system']['context']['textAlign']=_0x117819['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0x117819['font'],ig['system']['context']['fillStyle']=_0x117819['fillStyle'],ig['system']['context']['fillText'](_0x117819['text'],0x0,_0x117819['y']);

},'drawContainer':function(_0x23a90b){
var _0x54d7d2=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x23a90b['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x23a90b['scale'](_0x54d7d2,_0x54d7d2),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2);

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonRetry']['enable'](!0x0),this['buttonHome']['enable'](!0x0);

},'disableButtons':function(){
this['buttonRetry']['enable'](!0x1),this['buttonHome']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['currentGameOverInput']==this['GameOverInputs']['RETRY']?ig['game']['director']['reloadLevel']():ig['game']['director']['jumpTo'](LevelTitle);

},'kill':function(){
this['killed']=!0x0,this['buttonRetry']['kill'](),this['buttonRetry']=null,this['buttonHome']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['textFormat']=this['containerPos']=this['size']=this['buttonHome']=null,this['parent']();

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'callbackRetry':function(){
this['currentGameOverInput']=this['GameOverInputs']['RETRY'],this['disableButtons'](),this['animateTransition']();

},'callbackHome':function(){
this['currentGameOverInput']=this['GameOverInputs']['HOME'],this['disableButtons'](),this['animateOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.collectible')['requires']('impact.entity')['defines'](function(){
EntityCollectible=ig['Entity']['extend']({
'collectibleImage':new ig['Image']('media/graphics/game/fuel.png'),'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'p':{

},'init':function(_0x187499,_0xf39f4e,_0x462e4b){
this['parent'](_0x187499,_0xf39f4e,_0x462e4b),this['initProps'](_0x462e4b),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x5adfe4){
this['ctx']=_0x5adfe4['ctxt'],this['collected']=!0x1,this['currentSpriteFrame']=this['collectibleImage'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['frameSize']={
'x':0x104,'y':0xf4
},this['spriteColumnCount']=0x6,this['animFrame']=this['currentFrame']=0x0,this['animSpeed']=0xa,this['maxFrame']=0xc,this['currentSegment']=null,this['baseLength']=0x64,this['baseWidth']=0x1e,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['z']=_0x5adfe4['z'],this['percent']=0.5,this['scale']=0.4,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['paused']=!0x1;

},'updateCollisionBox':function(_0x56391f){
this['length']=this['baseLength']*_0x56391f,this['width']=this['baseWidth']*_0x56391f,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

},'updateHitbox':function(_0x36611e){
this['x']=0.5*ig['system']['width']+0.2*this['offset']*ig['game']['road']['roadWidth'],this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x36611e;

},'update':function(){
this['parent'](),!this['collected']&&!this['paused']&&(this['animFrame']+=this['animSpeed']*ig['system']['tick'],this['animFrame']>=this['maxFrame']&&(this['animFrame']-=this['maxFrame']),this['currentFrame']=Math['floor'](this['animFrame']));

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x32b14a){
this['currentSegment']=_0x32b14a,this['currentSegment']['collectibles']['push'](this);

},'updateSegment':function(_0x33b316){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x33b316,this['currentSegment']['cars']['push'](this);

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'collect':function(){
this['collected']=!0x0,ig['soundHandler']['sfxPlayer']['play']('fuel'),this['currentSegment']['collectibles']['splice'](this['currentSegment']['collectibles']['indexOf'](this),0x1),this['callbackCollectibleCollected'](this);

},'isCollected':function(){
return this['collected'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.distance-indicator')['requires']('impact.entity')['defines'](function(){
EntityDistanceIndicator=ig['Entity']['extend']({
'init':function(_0x312890,_0x48038c,_0x56bc7d){
this['parent'](_0x312890,_0x48038c,_0x56bc7d),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['alpha']=this['scale']=0x1,this['currentDistance']=0x0,this['initProps'](_0x56bc7d['initialCharRank']),this['resize']();

},'initProps':function(){
this['textFormat']={
'align':'center','font':'36px\x20noir-pro-bold','fillStyle':'#0E1323','text':_STRINGS['Game']['Meters']['replace']('%i',this['currentDistance']),'x':0x0,'y':0x0,'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'resize':function(){
this['maxResponsiveScale']=this['manager']['maxResponsiveScale'],this['pos']['x']=this['manager']['pos']['x']+0x1e*this['maxResponsiveScale'],this['pos']['y']=this['manager']['pos']['y']+0.6*this['manager']['size']['y']*this['maxResponsiveScale'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawText'](this['textFormat']);

},'drawText':function(_0x1ba058){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x1ba058['x']|0x0,this['pos']['y']+this['offset']['y']+_0x1ba058['y']|0x0),ig['system']['context']['scale'](this['maxResponsiveScale'],this['maxResponsiveScale']),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x1ba058['align'],ig['system']['context']['font']=_0x1ba058['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x1ba058['fillStyle'],ig['system']['context']['lineWidth']=_0x1ba058['lineWidth'],ig['system']['context']['strokeStyle']=_0x1ba058['strokeStyle'],ig['system']['context']['strokeText'](_0x1ba058['text'],_0x1ba058['x']+_0x1ba058['strokeOffset']['y']|0x0,_0x1ba058['y']+_0x1ba058['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x1ba058['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

},'updateDistance':function(_0x5645d4){
_0x5645d4!=this['currentDistance']&&(this['currentDistance']=_0x5645d4,this['textFormat']['text']=_STRINGS['Game']['Meters']['replace']('%i',this['currentDistance']),0x0==this['currentDistance']%0x64&&(this['scale']=1.2,this['animationTween']=this['tween']({
'scale':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
}),this['animationTween']['start']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-prompt')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVPrompt=ig['Entity']['extend']({
'container':new ig['Image']('media/graphics/ui/common/popup-mini.png'),'buttonImage':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'rvIcon':new ig['Image']('media/graphics/ui/common/rv-icon.png'),'GameOverInputs':{
'YES':0x0,'NO':0x1
},'init':function(_0x15a9e7,_0x1ed7e4,_0xa4cab7){
this['parent'](_0x15a9e7,_0x1ed7e4,_0xa4cab7),this['callbackRVPrompt']=_0xa4cab7['callbackRVPrompt'],this['callbackYes']=this['callbackYes']['bind'](this),this['callbackNo']=this['callbackNo']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['textFormat']={
'align':'center','font':'56px\x20mk-stencilsans-black','fillStyle':'white','text':_STRINGS['RewardedVideo']['MoreFuel'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.26*this['size']['y']
},this['resize'](),this['buttonYes']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonImage'],'clickImage':null,'callback':this['callbackYes'],'zIndex':this['zIndex']+0x2
}),this['buttonYes']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonYes']['size']['x'],this['buttonYes']['pos']['y']=this['containerPos']['y']+0.46*this['size']['y']-0.5*this['buttonYes']['size']['y'],this['buttonYes']['addText']({
'text':_STRINGS['RewardedVideo']['Yes']
}),this['buttonYes']['addIcon'](this['rvIcon'],-0x14,0xc),this['buttonNo']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonImage'],'clickImage':null,'callback':this['callbackNo'],'zIndex':this['zIndex']+0x2
}),this['buttonNo']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonNo']['size']['x'],this['buttonNo']['pos']['y']=this['containerPos']['y']+0.76*this['size']['y']-0.5*this['buttonNo']['size']['y'],this['buttonNo']['addText']({
'text':_STRINGS['RewardedVideo']['No']
}),this['buttonYes']['enable'](!0x1),this['buttonNo']['enable'](!0x1),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'resize':function(){
this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)');

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=0.3*-this['container']['height'],this['killed']||(this['transition']&&ig['game']['transitionGrid']['update'](),this['updateButton'](),this['buttonYes']['offsetY']=this['pos']['y'],this['buttonYes']['alpha']=this['alpha'],this['buttonNo']['offsetY']=this['pos']['y'],this['buttonNo']['alpha']=this['alpha']);

},'updateButton':function(){
var _0x2580f2=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonNo']['updateButtonScaling'](_0x2580f2,_0x2580f2),this['buttonYes']['updateButtonScaling'](_0x2580f2,_0x2580f2);
var _0x18bc27=ig['system']['height']/0x2;
this['buttonYes']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonYes']['size']['x'],this['buttonYes']['pos']['y']=_0x18bc27-0x32*_0x2580f2,this['buttonNo']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonNo']['size']['x'],this['buttonNo']['pos']['y']=_0x18bc27+0x32*_0x2580f2;

},'drawText':function(_0x4a4c70){
ig['system']['context']['textAlign']=_0x4a4c70['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0x4a4c70['font'],ig['system']['context']['fillStyle']=_0x4a4c70['fillStyle'],ig['system']['context']['fillText'](_0x4a4c70['text'],0x0,_0x4a4c70['y']);

},'drawContainer':function(_0x2c91ea){
var _0x48f80e=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x2c91ea['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x2c91ea['scale'](_0x48f80e,_0x48f80e),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2);

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonYes']['enable'](!0x0),this['buttonNo']['enable'](!0x0);

},'disableButtons':function(){
this['buttonYes']['enable'](!0x1),this['buttonNo']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['callbackRVPrompt'](this['currentGameOverInput']==this['GameOverInputs']['YES']);

},'kill':function(){
this['killed']=!0x0,this['buttonYes']['kill'](),this['buttonYes']=null,this['buttonNo']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['buttonNo']=null,this['parent']();

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'callbackYes':function(){
this['currentGameOverInput']=this['GameOverInputs']['YES'],this['disableButtons'](),this['animateOut']();

},'callbackNo':function(){
this['currentGameOverInput']=this['GameOverInputs']['NO'],this['disableButtons'](),this['animateOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-message')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVMessage=ig['Entity']['extend']({
'init':function(_0xf178e0,_0x3eb4cf,_0x4f546e){
this['parent'](_0xf178e0,_0x3eb4cf,_0x4f546e),this['zIndex']=ig['game']['entitiesZIndex']['RVMessage'],this['callbackRVMessage']=_0x4f546e['callbackRVMessage'],this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['successful']=_0x4f546e['successful'],this['animateOutDelay']=0x2,this['textFormat']={
'align':'center','font':'52px\x20mk-stencilsans-black','fillStyle':'#053AEC','text':this['successful']?_STRINGS['RewardedVideo']['Successful']:_STRINGS['RewardedVideo']['NotAvailable'],'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height'],'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
},this['alpha']=0x0,ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']='rgba(0,\x200,\x200,\x200.2)',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawText'](this['textFormat']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['textFormat']['x']=ig['system']['width']/0x2,this['textFormat']['y']=ig['system']['height']/0x2;

},'drawText':function(_0x15c830){
var _0xc4e22f=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+_0x15c830['x'],this['pos']['y']+_0x15c830['y']),ig['system']['context']['scale'](_0xc4e22f,_0xc4e22f),ig['system']['context']['textAlign']=_0x15c830['align'],ig['system']['context']['font']=_0x15c830['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x15c830['fillStyle'],ig['system']['context']['lineWidth']=_0x15c830['lineWidth'],ig['system']['context']['strokeStyle']=_0x15c830['strokeStyle'],ig['system']['context']['strokeText'](_0x15c830['text'],_0x15c830['strokeOffset']['y']|0x0,_0x15c830['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x15c830['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
this['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['animateOut']();

},'animateOut':function(){
this['tween']({
'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted'],'delay':this['animateOutDelay']
})['start']();

},'animateOutCompleted':function(){
this['callbackRVMessage'](this['successful']);

},'kill':function(){
this['killed']=!0x0,this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['size']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.low-fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityLowFuelIndicator=ig['Entity']['extend']({
'init':function(_0x191cee,_0x580125,_0x1bf03c){
this['parent'](_0x191cee,_0x580125,_0x1bf03c),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0x1,this['alpha']=0x0,this['startBlinkAnim']=this['startBlinkAnim']['bind'](this),this['continueBlinkAnim1']=this['continueBlinkAnim1']['bind'](this),this['continueBlinkAnim2']=this['continueBlinkAnim2']['bind'](this),this['textFormat']={
'align':'center','font':'22px\x20noir-pro-bold','fillStyle':'#ffffff','text':_STRINGS['Game']['LowFuel'],'x':0x0,'y':0x0,'lineWidth':0x3,'strokeStyle':'#0E1323','strokeOffset':{
'x':0x0,'y':0x0
}
},this['blinkAnimationEnabled']=!0x1,this['resize']();

},'resize':function(){
this['maxResponsiveScale']=this['manager']['maxResponsiveScale'],this['pos']['x']=this['manager']['pos']['x']+0x1e*this['maxResponsiveScale'],this['pos']['y']=this['manager']['pos']['y'];

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawText'](this['textFormat']);

},'drawText':function(_0x5b0e33){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x5b0e33['x']|0x0,this['pos']['y']+this['offset']['y']+_0x5b0e33['y']|0x0),ig['system']['context']['scale'](this['maxResponsiveScale'],this['maxResponsiveScale']),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x5b0e33['align'],ig['system']['context']['font']=_0x5b0e33['font'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']=_0x5b0e33['fillStyle'],ig['system']['context']['lineWidth']=_0x5b0e33['lineWidth'],ig['system']['context']['strokeStyle']=_0x5b0e33['strokeStyle'],ig['system']['context']['strokeText'](_0x5b0e33['text'],_0x5b0e33['x']+_0x5b0e33['strokeOffset']['y']|0x0,_0x5b0e33['y']+_0x5b0e33['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x5b0e33['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

},'isAnimating':function(){
return this['blinkAnimationEnabled'];

},'startBlinkAnim':function(){
this['blinkAnimationEnabled']=!0x0,this['textFormat']['text']=_STRINGS['Game']['LowFuel'],this['alpha']=0x0,this['continueBlinkAnim1']();

},'continueBlinkAnim1':function(){
this['alphaTweenAnim']=this['tween']({
'alpha':0x1
},0.3,{
'onComplete':this['continueBlinkAnim2']
}),this['alphaTweenAnim']['start']();

},'continueBlinkAnim2':function(){
this['alphaTweenAnim']=this['tween']({
'alpha':0x0
},0.3,{
'onComplete':this['continueBlinkAnim1'],'delay':0.6
}),this['alphaTweenAnim']['start']();

},'stopBlinkAnim':function(){
this['blinkAnimationEnabled']=!0x1,this['alphaTweenAnim']&&this['alphaTweenAnim']['stop'](),0x0!=this['alpha']&&(this['alphaTweenAnim']=this['tween']({
'alpha':0x0
},0.3,{

}),this['alphaTweenAnim']['start']());

},'showEmptyFuel':function(){
this['blinkAnimationEnabled']=!0x1,this['alphaTweenAnim']&&this['alphaTweenAnim']['stop'](),this['alphaTweenAnim']=null,this['textFormat']['text']=_STRINGS['Game']['FuelEmpty'],this['alpha']=0x1;

},'pause':function(){
this['alphaTweenAnim']&&this['alphaTweenAnim']['pause']();

},'resume':function(){
this['alphaTweenAnim']&&this['alphaTweenAnim']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.collectible-fuel')['requires']('impact.entity','game.entities.game.collectible')['defines'](function(){
EntityCollectibleFuel=EntityCollectible['extend']({
'collectibleImage':new ig['Image']('media/graphics/game/fuel.png'),'init':function(_0xaa8786,_0x691fa7,_0x18da08){
this['parent'](_0xaa8786,_0x691fa7,_0x18da08);

},'initProps':function(_0x2c8c54){
this['parent'](_0x2c8c54),this['frameSize']={
'x':0x104,'y':0xf4
},this['spriteColumnCount']=0x6,this['animFrame']=this['currentFrame']=0x0,this['animSpeed']=0xa,this['maxFrame']=0xc,this['baseLength']=0x64,this['baseWidth']=0x1e,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
};

},'collect':function(){
this['parent'](),ig['soundHandler']['sfxPlayer']['play']('fuel');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.debug-control','game.entities.game.road','game.entities.game.character','game.entities.game.lens-flare','game.entities.game.map','game.entities.game.enemy','game.entities.game.smoke','game.entities.buttons.button-generic','game.entities.popups.pause','game.entities.game.speedup-lines','game.entities.buttons.interactive-box','game.entities.game.tutorial','game.entities.game.ready-set-go-indicator','game.entities.game.fuel-indicator','game.entities.popups.game-over','game.entities.game.collectible','game.entities.game.distance-indicator','game.entities.popups.rv-prompt','game.entities.popups.rv-message','game.entities.game.low-fuel-indicator','game.entities.game.collectible-fuel')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'buttonPauseImage':new ig['Image']('media/graphics/ui/common/btn-pause.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'GameState':{
'PAUSE':0x0,'PLAYING':0x1,'RACEENDED':0x2
},'init':function(_0x5f4f25,_0x5b219c,_0x19d652){
this['parent'](_0x5f4f25,_0x5b219c,_0x19d652),ig['game']['gameController']=this,this['bindFunctions'](),this['initProps'](),this['initGameCanvas'](),this['initEntities'](),this['gameTimer']=new ig['Timer'](0x0),this['resize']();

},'initProps':function(){
ig['game']['gameEnded']=!0x1,this['debugControlEnabled']=ig['game']['rewardPrompted']=!0x1,this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['currentState']=this['GameState']['PLAYING'],this['numberOfLaps']=0x1,this['rotation']=0x0,this['overlayAlpha']=0x1,this['shaking']=!0x1,this['shakeDuration']=0.6,this['shakeCount']=0xe,this['shakeIntensity']=this['currentShakeTweenVal']=0x0,this['minShakeIntensityLimit']=0x2,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit']=0x8,this['zoomAnimEnabled']=!0x1,this['additionalRoadWidth']=0x0,this['gameSpeedMultiplier']=0x1,this['fakeFinishTimeBase']=0x32,this['fakeFinishTimeRange']=0x28a,this['stretchLength']=0x32,this['canvasRotationPoint']={
'x':ig['system']['halfWidth'],'y':ig['responsive']['originalHeight']
},this['enemyCarStartingZ']=0x1770,this['enemyCarZIncrement']=0x1388,this['enemyCarDistanceAllowanceToRespawn']=0x61a8,this['collectibles']=[],this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
};

},'bindFunctions':function(){
this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['callbackSpawnSmoke']=this['callbackSpawnSmoke']['bind'](this),this['callbackSpawnCharacterSmoke']=this['callbackSpawnCharacterSmoke']['bind'](this),this['callbackReturnSmoke']=this['callbackReturnSmoke']['bind'](this),this['callbackDrawPlayer']=this['callbackDrawPlayer']['bind'](this),this['callbackPause']=this['callbackPause']['bind'](this),this['callbackRemovePause']=this['callbackRemovePause']['bind'](this),this['callbackShake']=this['callbackShake']['bind'](this),this['callbackShakeAnimationCompleted']=this['callbackShakeAnimationCompleted']['bind'](this),this['callbackReadySetGoAnimationCompleted']=this['callbackReadySetGoAnimationCompleted']['bind'](this),this['callbackFuelPercentUpdate']=this['callbackFuelPercentUpdate']['bind'](this),this['callbackCollectibleFuelCollected']=this['callbackCollectibleFuelCollected']['bind'](this),this['callbackAddedNextTrack']=this['callbackAddedNextTrack']['bind'](this),this['callbackSpawnCollectibles']=this['callbackSpawnCollectibles']['bind'](this),this['repositionCarToTheFront']=this['repositionCarToTheFront']['bind'](this),this['callbackRVPrompt']=this['callbackRVPrompt']['bind'](this),this['callbackRVMessage']=this['callbackRVMessage']['bind'](this);

},'initGameCanvas':function(){
this['cvst']=document['createElement']('canvas'),this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['ctxt']=this['cvst']['getContext']('2d');

},'initEntities':function(){
this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{
'callbackRoadCurveUpdate':this['callbackRoadCurveUpdate']['bind'](this),'callbackDrawPlayer':this['callbackDrawPlayer'],'ctxt':this['ctxt'],'callbackAddedNextTrack':this['callbackAddedNextTrack'],'callbackSpawnCollectibles':this['callbackSpawnCollectibles']
}),this['road']['initialize'](),this['initCars'](),this['road']['setCharacterProperties'](this['character']['characterScale']),this['road']['updateCharacter'](this['character']),this['buttonPause']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonPauseImage'],'clickImage':null,'callback':this['callbackPause'],'zIndex':this['zIndex']+0x3
}),this['buttonPausePos']={
'x':0x14,'y':0x14
},this['buttonPause']['pos']['x']=this['buttonPausePos']['x'],this['buttonPause']['pos']['y']=this['buttonPausePos']['y'],this['buttonPause']['alpha']=0x0,this['updatePauseButtonSize'](),this['screenButton']=ig['game']['spawnEntity'](EntityInteractiveBox,0x0,0x0,{
'size':{
'x':ig['system']['width'],'y':ig['system']['height']
},'callbackPressed':this['callbackPressed']['bind'](this)
}),this['screenButton']['disable'](),this['map']=ig['game']['spawnEntity'](EntityMap,ig['system']['width']-0x12c,0x14,{
'roadSegments':this['road']['getSegments'](),'endSegment':this['road']['endLineSegment'],'enemyCars':this['enemyCars']
}),this['map']['alpha']=0x0,this['lensFlare']=ig['game']['spawnEntity'](EntityLensFlare,0x0,0x0),this['speedUpLines']=ig['game']['spawnEntity'](EntitySpeedupLines,0x0,0x0,{
'zIndex':ig['game']['entitiesZIndex']['Game']+0xb
}),this['speedUpLines']['disable'](),this['fuelIndicator']=ig['game']['spawnEntity'](EntityFuelIndicator,0x0,0x0),this['fuelIndicator']['alpha']=0x0,this['distanceIndicator']=ig['game']['spawnEntity'](EntityDistanceIndicator,0x0,0x0,{
'manager':this['fuelIndicator']
}),this['distanceIndicator']['alpha']=0x0,this['readySetGoIndicator']=ig['game']['spawnEntity'](EntityReadySetGoIndicator,0x0,0x0,{
'callbackReadySetGoAnimationCompleted':this['callbackReadySetGoAnimationCompleted']
}),this['readySetGoIndicator']['pos']['x']=0.5*ig['system']['width'],this['readySetGoIndicator']['pos']['y']=0.5*ig['system']['height'],this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'callbackRemoveTutorial':this['callbackRemoveTutorial']['bind'](this)
}),this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y'],this['tutorial']['alpha']=0x0,this['lowFuelIndicator']=ig['game']['spawnEntity'](EntityLowFuelIndicator,0x0,0x0,{
'manager':this['fuelIndicator']
}),this['disableButtons'](),this['debugControlEnabled']&&(this['debug']=ig['game']['spawnEntity'](EntityDebugControl,0x0,0x0,{
'callbackDebugUpdateRoadWidth':this['callbackDebugUpdateRoadWidth']['bind'](this),'callbackDebugUpdateCameraHeight':this['callbackDebugUpdateCameraHeight']['bind'](this),'callbackDebugUpdateDrawDistance':this['callbackDebugUpdateDrawDistance']['bind'](this),'callbackDebugUpdateFieldOfView':this['callbackDebugUpdateFieldOfView']['bind'](this),'callbackDebugUpdateFogDensity':this['callbackDebugUpdateFogDensity']['bind'](this),'road':this['road']
}));

},'initCars':function(){
this['smokes']=[],this['freeSmokes']=[],this['cars']=[],this['character']=ig['game']['spawnEntity'](EntityCharacter,0x0,0x0,{
'gameWidth':this['road']['width'],'gameHeight':this['road']['height'],'gameResolution':this['road']['resolution'],'gameRoadWidth':this['road']['roadWidth'],'gameCameraDepth':this['road']['cameraDepth'],'gamePlayerZ':this['road']['playerZ'],'maxSpeed':this['road']['maxSpeed'],'ctxt':this['ctxt'],'callbackSpawnSmoke':this['callbackSpawnCharacterSmoke'],'callbackShake':this['callbackShake'],'callbackFuelPercentUpdate':this['callbackFuelPercentUpdate']
}),this['initEnemyCars'](),this['initCarRankings']();

},'initEnemyCars':function(){
this['numberOfEnemyCars']=0xe,this['currentCarNumber']=this['numberOfEnemyCars']+0x1,this['enemyCars']=[];
for(var _0x7f764f=[],_0x3e056b=this['enemyCarStartingZ'],_0x1d3179=this['enemyCarZIncrement'],_0x3bd15f=0.95*this['road']['maxSpeed'],_0x899ada=0x0;
_0x899ada<this['numberOfEnemyCars'];
_0x899ada++)_0x7f764f['push'](_0x899ada+0x1);
for(_0x899ada=0x0;
_0x899ada<this['numberOfEnemyCars'];
_0x899ada++){
var _0x511d3e=Math['floor'](Math['random']()*_0x7f764f['length']),_0x511d3e=_0x7f764f['splice'](_0x511d3e,0x1)[0x0],_0x511d3e=ig['game']['spawnEntity'](EntityEnemy,0x0,0x0,{
'z':_0x3e056b+_0x899ada*_0x1d3179,'callbackSpawnSmoke':this['callbackSpawnSmoke'],'maxSpeed':_0x3bd15f+0x0*_0x899ada,'offset':0x0==_0x899ada%0x2?-0.35:0.35,'carCount':_0x511d3e,'repositionCarToTheFront':this['repositionCarToTheFront'],'name':'\x20','totalLaps':0x0
});
_0x511d3e['setSegment'](this['road']['findSegment'](_0x511d3e['z'])),_0x511d3e['setFrontSegment'](this['road']['getFrontSegment'](_0x511d3e['getSegment']())),_0x511d3e['setRearSegment'](this['road']['getRearSegment'](_0x511d3e['getSegment']())),this['enemyCars']['push'](_0x511d3e);

}
},'isSpawnFuel':!0x1,'spawnFuel':function(_0x64c396){
this['isSpawnFuel']=!this['isSpawnFuel'],!0x1!=this['isSpawnFuel']&&(_0x64c396=ig['game']['spawnEntity'](EntityCollectibleFuel,0x0,0x0,{
'z':_0x64c396*this['road']['segmentLength'],'offset':-0.5+Math['random'](),'callbackCollectibleCollected':this['callbackCollectibleFuelCollected']
}),_0x64c396['setSegment'](this['road']['findSegment'](_0x64c396['z'])),_0x64c396['x']=0.5*ig['system']['width']+0.2*_0x64c396['offset']*this['road']['roadWidth'],_0x64c396['updateHitbox'](this['road']['trackLength']),this['collectibles']['push'](_0x64c396));

},'initCarRankings':function(){
this['carRankings']=[];
for(var _0x260100=0x0;
_0x260100<this['enemyCars']['length'];
_0x260100++)this['carRankings']['push'](this['enemyCars'][_0x260100]);
this['carRankings']['push'](this['character']);

},'ready':function(){
this['parent'](),this['animateIn']();

},'startRace':function(){
this['enableButtons'](),this['character']['startAcceleration'](),this['character']['enableCollision'](),this['startEnemyCarsAcceleration'](),this['gameTimer']['reset']();

},'startEnemyCarsAcceleration':function(){
for(var _0x21681b=0x0;
_0x21681b<this['enemyCars']['length'];
_0x21681b++)this['enemyCars'][_0x21681b]['startAcceleration']();

},'pauseSmokes':function(){
for(var _0x2425b4=0x0;
_0x2425b4<this['smokes']['length'];
_0x2425b4++)this['smokes'][_0x2425b4]['pause']();

},'resumeSmokes':function(){
for(var _0x25e16f=0x0;
_0x25e16f<this['smokes']['length'];
_0x25e16f++)this['smokes'][_0x25e16f]['resume']();

},'pauseEnemyCars':function(){
for(var _0x38d7e5=0x0;
_0x38d7e5<this['enemyCars']['length'];
_0x38d7e5++)this['enemyCars'][_0x38d7e5]['pause']();

},'resumeEnemyCars':function(){
for(var _0x652768=0x0;
_0x652768<this['enemyCars']['length'];
_0x652768++)this['enemyCars'][_0x652768]['resume']();

},'pauseCollectibles':function(){
for(var _0x1490f9=0x0;
_0x1490f9<this['collectibles']['length'];
_0x1490f9++)this['collectibles'][_0x1490f9]['pause']();

},'resumeCollectibles':function(){
for(var _0x1e8608=0x0;
_0x1e8608<this['collectibles']['length'];
_0x1e8608++)this['collectibles'][_0x1e8608]['resume']();

},'checkCollision':function(){
this['character']['updateHitbox'](this['road']['trackLength']);
for(var _0x1568b8=this['enemyCars']['length']-0x1;
0x0<=_0x1568b8;
_0x1568b8--)this['enemyCars'][_0x1568b8]['updateHitbox'](this['road']['trackLength']);
if(!ig['game']['gameEnded']){
(this['checkSpeedUpCollision'](this['character']['frontSegment']['speedUpData'],this['character']['roadPosX'])||this['checkSpeedUpCollision'](this['character']['rearSegment']['speedUpData'],this['character']['roadPosX']))&&this['character']['speedUp']();
for(_0x1568b8=this['enemyCars']['length']-0x1;
0x0<=_0x1568b8;
_0x1568b8--){
var _0x31260e=this['enemyCars'][_0x1568b8];
(this['checkSpeedUpCollision'](_0x31260e['frontSegment']['speedUpData'],_0x31260e['offset'])||this['checkSpeedUpCollision'](_0x31260e['rearSegment']['speedUpData'],_0x31260e['offset']))&&_0x31260e['speedUp']();

}
}
},'checkSpeedUpCollision':function(_0x1bd7b8,_0x3b9f55){
return _0x1bd7b8['enabled']&&_0x1bd7b8['minOffset']<=_0x3b9f55&&_0x1bd7b8['maxOffset']>=_0x3b9f55?!0x0:!0x1;

},'spawnSmoke':function(_0x5e8d1a,_0x4398e4){
var _0x5e2939;
0x0>_0x5e8d1a||(0x0==this['freeSmokes']['length']?_0x5e2939=ig['game']['spawnEntity'](EntitySmoke,0x0,0x0,{
'z':_0x5e8d1a,'offset':_0x4398e4,'callbackReturnSmoke':this['callbackReturnSmoke']
}):(_0x5e2939=this['freeSmokes']['pop'](),_0x5e2939['reset'](_0x5e8d1a,_0x4398e4)),this['road']['findSegment'](_0x5e2939['z'])['smokes']['push'](_0x5e2939),this['smokes']['push'](_0x5e2939));

},'animateZoom':function(){
this['zoomAnimEnabled']=!0x0,this['animationTween']=this['tween']({
'additionalRoadWidth':0x3e8,'gameSpeedMultiplier':0.2
},1.8,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimateZoom1']['bind'](this)
}),this['animationTween']['start']();

},'continueAnimateZoom1':function(){
this['animationTween']=this['tween']({
'additionalRoadWidth':0x0,'gameSpeedMultiplier':0x1
},1.8,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueAnimateZoom2']['bind'](this)
}),this['animationTween']['start']();

},'continueAnimateZoom2':function(){
this['zoomAnimEnabled']=!0x1;

},'callbackSpawnSmoke':function(_0x162752,_0x1edf44){
this['spawnSmoke'](_0x162752,_0x1edf44+0.05);

},'callbackSpawnCharacterSmoke':function(_0x519aa7){
this['spawnSmoke'](this['road']['position']+0x320,this['character']['roadPosX']+_0x519aa7+0.05);

},'callbackReturnSmoke':function(_0x2bcaf3){
var _0x552547=this['smokes']['indexOf'](_0x2bcaf3);
-0x1!=_0x552547&&this['smokes']['splice'](_0x552547,0x1);
var _0x49f37d=this['road']['findSegment'](_0x2bcaf3['z']),_0x552547=_0x49f37d['smokes']['indexOf'](_0x2bcaf3);
-0x1!=_0x552547&&_0x49f37d['smokes']['splice'](_0x552547,0x1),this['freeSmokes']['push'](_0x2bcaf3);

},'update':function(){
this['parent'](),0x0!=this['overlayAlpha']&&ig['game']['transitionGrid']['update'](),this['road']['updatePos'](),this['character']['updateProp'](this['road']),this['currentState']==this['GameState']['PLAYING']&&(this['shaking']&&(this['shakeIntensity']=this['currentShakeIntensitylimit']*Math['sin'](this['currentShakeTweenVal'])),this['carRankingUpdate'](),this['road']['updateCharacter'](this['character']),this['road']['updateTrack'](),this['updateDistance'](),this['updateEnemyCars'](),this['map']['updateCarPos'](this['road']['getPlayerSegmentCount'](),this['character']['roadPosX']),this['lensFlare']['updatePos'](this['character']['roadPosX'],this['road']['getPlayerY'](),this['road']['getRoadRotation']()),this['checkCollision'](),this['speedupLinesUpdate'](),this['charFuelCheck']());

},'resize':function(){
this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['road']['onResize'](),this['character']['onResize'](this['road']),this['tutorial']&&(this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y']),this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['updatePauseButtonSize'](),this['screenButton']['size']['x']=ig['system']['width'],this['screenButton']['size']['y']=ig['system']['height'];
for(var _0x3b05d2=0x0;
_0x3b05d2<this['collectibles']['length'];
_0x3b05d2++)this['collectibles'][_0x3b05d2]['updateHitbox'](this['road']['trackLength']);

},'updatePauseButtonSize':function(){
var _0x201e8b=0x3<ig['responsive']['scaleY']?0x3:ig['responsive']['scaleY'];
0x1<ig['responsive']['scaleX']&&(_0x201e8b=0x3<ig['responsive']['scaleX']?0x3:ig['responsive']['scaleX']),this['buttonPause']['updateButtonScaling'](_0x201e8b,_0x201e8b);

},'charFuelCheck':function(){
this['character']['noFuel']()&&!this['character']['isMoving']()&&this['endRace'](!0x0);

},'updateDistance':function(){
this['distanceIndicator']['updateDistance'](this['road']['getDistanceTravelledInMeters']());

},'carRankingUpdate':function(){
ig['game']['gameEnded']||(this['carRankings']['sort'](function(_0x341a0a,_0x226f1d){
return _0x226f1d['z']+this['road']['trackLength']-(_0x341a0a['z']+this['road']['trackLength']);

}['bind'](this)),this['character']['setRank'](this['carRankings']['indexOf'](this['character'])));

},'updateEnemyCars':function(){
for(var _0x3e5f81=this['enemyCars']['length']-0x1;
0x0<=_0x3e5f81;
_0x3e5f81--){
var _0x4ca60c=this['enemyCars'][_0x3e5f81];
this['road']['enemyCarUpdate'](_0x4ca60c),_0x4ca60c['updateSpriteFrame'](this['character']['roadPosX']),!_0x4ca60c['isAnimating']()&&_0x4ca60c['z']<this['character']['z']-this['enemyCarDistanceAllowanceToRespawn']&&_0x4ca60c['startAlphaAnimation']();

}
},'repositionCarToTheFront':function(_0x4d5f4d){
_0x4d5f4d['z']=this['carRankings'][0x0]['z']+this['enemyCarZIncrement'];

},'speedupLinesUpdate':function(){
var _0x208419=this['character']['getSpeedUpMaxPercentage']();
0x0==_0x208419&&this['speedUpLines']['enabled']?this['speedUpLines']['disable']():0x0<_0x208419&&(this['speedUpLines']['enabled']||this['speedUpLines']['enable'](),this['speedUpLines']['alpha']=_0x208419);

},'callbackDrawPlayer':function(){
this['character']['drawPlayer']();

},'draw':function(){
this['parent'](),this['ctxt']['clearRect'](0x0,0x0,this['cvst']['width'],this['cvst']['height']),this['road']['renderRoad'](this['character']['roadPosX']),this['lensFlare']['parentDraw'](this['ctxt']),this['drawGameCanvas']();

},'drawGameCanvas':function(){
var _0x3c4ee8=Math['cos'](this['rotation']),_0x5ca521=Math['sin'](this['rotation']);
this['stretchLength']=0x32*(Math['floor'](ig['system']['width']/ ig['responsive']['originalWidth'])+0x1),this['canvasRotationPoint']['x']=~~ig['system']['width']/0x2,this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':~~ig['system']['height']
},this['rightCanvasStretchData']={
'x':~~ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':~~ig['system']['width']+this['stretchLength'],'height':~~ig['system']['height'],'sx':~~ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':~~ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':~~ig['system']['width'],'height':this['stretchLength'],'sy':~~ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':~~ig['system']['width'],'height':this['stretchLength']
},ig['system']['context']['setTransform'](_0x3c4ee8,_0x5ca521,-_0x5ca521,_0x3c4ee8,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['setTransform'](_0x3c4ee8,_0x5ca521,-_0x5ca521,_0x3c4ee8,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['drawImage'](this['cvst'],0x1,0x1,0x1,~~ig['system']['height'],this['leftCanvasStretchData']['x'],this['leftCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['leftCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,~~ig['system']['height'],this['rightCanvasStretchData']['x'],this['rightCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['rightCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x1,0x1,~~ig['system']['width'],0x1,this['topCanvasStretchData']['x'],this['topCanvasStretchData']['y'],~~this['topCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x1,this['bottomCanvasStretchData']['sy'],~~ig['system']['width'],0x1,this['bottomCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['bottomCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),this['shaking']&&(ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,0x1,this['leftCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,0x1,this['rightCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],0x1,0x1,this['leftCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],this['bottomCanvasStretchData']['sy'],0x1,0x1,this['rightCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['bottomCanvasStretchData']['height'])),ig['system']['context']['drawImage'](this['cvst'],-ig['system']['width']/0x2,-this['canvasRotationPoint']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),0x0!=this['overlayAlpha']&&(ig['system']['context']['globalAlpha']=this['overlayAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['overlayAlpha'],this['grid']),ig['system']['context']['globalAlpha']=0x1);

},'animateIn':function(){
this['animationTween']=this['tween']({
'overlayAlpha':0x0
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'enableButtons':function(){
this['buttonPause']['enable'](!0x0),this['screenButton']['enable']();

},'disableButtons':function(){
this['buttonPause']['enable'](!0x1),this['screenButton']['disable']();

},'continueAnimatIn1':function(){
ig['soundHandler']['sfxPlayer']['play']('readySetGo'),this['buttonPause']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['map']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['fuelIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['distanceIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tutorial']['animate'](),this['readySetGoIndicator']['startCountdownAnimation']();

},'callbackDebugUpdateRoadWidth':function(_0x111bd2){
this['road']['debugUpdateRoadWidth'](_0x111bd2),this['character']['gameRoadWidth']=this['road']['roadWidth'],this['character']['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);
for(_0x111bd2=0x0;
_0x111bd2<this['enemyCars']['length'];
_0x111bd2++)this['enemyCars'][_0x111bd2]['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);

},'callbackDebugUpdateCameraHeight':function(_0xafed5c){
this['road']['debugUpdateCameraHeight'](_0xafed5c),this['character']['gamePlayerZ']=this['road']['playerZ'];

},'callbackDebugUpdateDrawDistance':function(_0x5a3826){
this['road']['debugUpdateDrawDistance'](_0x5a3826);

},'callbackDebugUpdateFieldOfView':function(_0x422024){
this['road']['debugUpdateFieldofView'](_0x422024);

},'callbackDebugUpdateFogDensity':function(_0xbc3d9){
this['road']['debugUpdateFogDensity'](_0xbc3d9);

},'callbackRoadCurveUpdate':function(_0x4fa249,_0x2a22b9){
this['character']['curveUpdate'](_0x4fa249,_0x2a22b9),this['rotation']=Math['PI']*(0.01*_0x4fa249+0.02*this['character']['horizontalMovementPercent']),0.06<this['rotation']?this['rotation']=0.06:-0.06>this['rotation']&&(this['rotation']=-0.06);

},'endRace':function(_0x424908){
ig['game']['gameEnded']||(this['currentState']=this['GameState']['RACEENDED'],ig['game']['gameEnded']=!0x0,this['character']['stopCarLoopSFX'](),this['disableButtons'](),this['pause'](),_0x424908?this['spawnGameOverScreen']():_SETTINGS['RewardedVideo']['Enabled']&&!ig['game']['rewardPrompted']&&this['spawnRVPrompt']());

},'callbackRVPrompt':function(_0x310bda){
this['popupRVPrompt']['kill'](),this['popupRVPrompt']=null,_0x310bda?ig['game']['showRewardedVideo']():(ig['game']['gameEnded']=!0x1,this['resume']());

},'callbackRVMessage':function(_0x2a49fa){
this['popupRVMessage']['kill'](),this['popupRVMessage']=null,_0x2a49fa?this['grantRVReward']():this['spawnGameOverScreen']();

},'grantRVReward':function(){
this['character']['addRVFuel'](),ig['soundHandler']['sfxPlayer']['play']('fuel'),this['lowFuelIndicator']['stopBlinkAnim'](),ig['game']['gameEnded']=!0x1,this['resume']();

},'showRVSuccessfulMessage':function(){
this['popupRVMessage']=ig['game']['spawnEntity'](EntityRVMessage,0x0,0x0,{
'successful':!0x0,'callbackRVMessage':this['callbackRVMessage']
});

},'showRVNotAvailableMessage':function(){
this['popupRVMessage']=ig['game']['spawnEntity'](EntityRVMessage,0x0,0x0,{
'successful':!0x1,'callbackRVMessage':this['callbackRVMessage']
});

},'spawnRVPrompt':function(){
ig['soundHandler']['sfxPlayer']['play']('postgame'),ig['game']['rewardPrompted']=!0x0,this['popupRVPrompt']=ig['game']['spawnEntity'](EntityRVPrompt,0x0,0x0,{
'callbackRVPrompt':this['callbackRVPrompt']
});

},'spawnGameOverScreen':function(){
ig['soundHandler']['sfxPlayer']['play']('finish'),this['popupGameOver']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'score':this['road']['getDistanceTravelledInMeters']()
});

},'updateCarsWithoutTime':function(){
for(var _0xe064e9=this['carRankings'][0x0]['getFinishTime'](),_0x3d4cc3,_0x1e4ca3=(this['numberOfLaps']+0x1)*this['road']['trackLength'],_0x222f7d=0x1;
_0x222f7d<this['carRankings']['length'];
_0x222f7d++)_0x3d4cc3=this['carRankings'][_0x222f7d]['getFinishTime'](),null==_0x3d4cc3?(_0x3d4cc3=_0xe064e9+(_0x1e4ca3-this['carRankings'][_0x222f7d]['z'])/0x5dc,this['carRankings'][_0x222f7d]['setFinishTime'](_0x3d4cc3)):_0xe064e9=_0x3d4cc3;

},'callbackShake':function(){
this['shake']();

},'shake':function(){
this['shaking']||(this['shaking']=!0x0,this['currentShakeTweenVal']=0x0,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit'],this['shakeTween']=this['tween']({
'currentShakeTweenVal':this['shakeCount']*Math['PI'],'currentShakeIntensitylimit':this['minShakeIntensityLimit']
},this['shakeDuration'],{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':this['callbackShakeAnimationCompleted']
}),this['shakeTween']['start']());

},'callbackShakeAnimationCompleted':function(){
this['shaking']=!0x1,this['shakeTween']=null;

},'callbackRemoveTutorial':function(){
this['tutorial']['kill'](),this['tutorial']=null;

},'callbackReadySetGoAnimationCompleted':function(){
this['startRace']();

},'callbackPressed':function(){
ig['game']['io']['getClickPos']()['x']<=0.5*ig['system']['width']?this['character']['moveLeft']():this['character']['moveRight']();

},'pause':function(){
this['gameTimer']['pause'](),this['character']['stopCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['pause'](),this['disableButtons'](),this['character']['pause'](),this['pauseEnemyCars'](),this['pauseCollectibles'](),this['pauseSmokes'](),this['speedUpLines']['pause'](),this['lowFuelIndicator']['pause'](),this['tutorial']&&this['tutorial']['pause']();

},'callbackPause':function(){
this['pause'](),this['popupPause']=ig['game']['spawnEntity'](EntityPause,0x0,0x0,{
'callback':this['callbackRemovePause']
}),this['currentState']=this['GameState']['PAUSED'];

},'callbackRemovePause':function(){
this['resume'](),this['popupPause']['kill'](),this['popupPause']=null;

},'resume':function(){
this['gameTimer']['unpause'](),this['character']['resumeCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['resume'](),this['enableButtons'](),this['character']['resume'](),this['resumeEnemyCars'](),this['resumeCollectibles'](),this['resumeSmokes'](),this['speedUpLines']['resume'](),this['lowFuelIndicator']['resume'](),this['tutorial']&&this['tutorial']['resume'](),this['currentState']=this['GameState']['PLAYING'];

},'callbackFuelPercentUpdate':function(_0x176fe3){
0.1>=_0x176fe3?this['lowFuelIndicator']['isAnimating']()||this['lowFuelIndicator']['startBlinkAnim']():this['lowFuelIndicator']['isAnimating']()&&this['lowFuelIndicator']['stopBlinkAnim'](),this['fuelIndicator']['updatePercent'](_0x176fe3),0x0==_0x176fe3&&(this['lowFuelIndicator']['showEmptyFuel'](),_SETTINGS['RewardedVideo']['Enabled']&&!ig['game']['rewardPrompted']&&this['endRace'](!0x1));

},'callbackCollectibleFuelCollected':function(_0x23eca7){
this['character']['addFuel'](),this['destroyCollectible'](_0x23eca7);

},'destroyCollectible':function(_0x52fdd7){
this['collectibles']['splice'](this['collectibles']['indexOf'](_0x52fdd7),0x1),_0x52fdd7['kill']();

},'callbackAddedNextTrack':function(_0x3e02d2){
this['map']['trackUpdate'](this['road']['getSegments'](),_0x3e02d2);

},'spawnFuels':function(_0x456bf7){
for(var _0x36a33b=0x0;
_0x36a33b<_0x456bf7['length'];
_0x36a33b++)this['spawnFuel'](_0x456bf7[_0x36a33b]);

},'callbackSpawnCollectibles':function(_0x2eb14d,_0x4c8e3b){
var _0x5015b0=ig['game']['levelData']['getFuelSpawnPoints'](_0x2eb14d,_0x4c8e3b);
this['spawnFuels'](_0x5015b0);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-fill-generic')['requires']('impact.entity')['defines'](function(){
EntityButtonFillGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x1742c8,_0x1d3d85,_0x42bb18){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x1742c8,_0x1d3d85,_0x42bb18),this['callback']=_0x42bb18['callback'],this['size']=_0x42bb18['size'],this['fill']=_0x42bb18['fill'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x42bb18['zIndex']?ig['game']['currentLayer']+0x3:_0x42bb18['zIndex'],this['scaleX0']=this['scale']['x'],this['scaleY0']=this['scale']['y'],this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateButtonScaling':function(_0x3259c5){
this['scaleY0']=this['scaleX0']=_0x3259c5,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x5d17c9=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x5d17c9)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025),this['tweenScale']['start']());

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['isClicked']=!0x1,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['buttonCallback']();

}['bind'](this)
}),this['tweenScale']['start']());

},'leave':function(){
this['enabled']&&(this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025),this['tweenScale']['start']());

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX2'],'y':this['scaleY2']
}
},0.025),this['tweenScale']['start']());

},'update':function(){
this['_killed']||this['parent']();

},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'draw':function(){
var _0x30a3f2=ig['system']['context'];
_0x30a3f2['setTransform'](this['scale']['x'],0x0,0x0,this['scale']['y'],this['pos']['x']+this['offsetX']+0.5*this['imageSize']['x']*(0x1-this['scale']['x'])|0x0,this['pos']['y']+this['offsetY']+0.5*this['imageSize']['y']*(0x1-this['scale']['y']))|0x0,_0x30a3f2['globalAlpha']=this['alpha'],_0x30a3f2['fillStyle']=this['fill'],_0x30a3f2['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']),this['withText']&&this['drawText'](),this['overlayEnabled']&&(_0x30a3f2['fillStyle']='#404040',_0x30a3f2['globalAlpha']=0.6*this['alpha'],_0x30a3f2['fillRect'](0x0,0x0,this['size']['x'],this['size']['y'])),_0x30a3f2['globalAlpha']=0x1,_0x30a3f2['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'addText':function(_0x453fa8){
this['withText']=!0x0,this['updateTextFormat'](_0x453fa8);

},'updateTextFormat':function(_0x346650){
this['textFormat']={
'align':_0x346650['align']?_0x346650['align']:'center','font':_0x346650['font']?_0x346650['font']:'18px\x20archivo-black','fillStyle':_0x346650['fillStyle']?_0x346650['fillStyle']:'#FFFFFF','text':_0x346650['text']?_0x346650['text']:'DEFAULT','lineWidth':_0x346650['lineWidth']?_0x346650['lineWidth']:0x0,'strokeStyle':_0x346650['strokeStyle']?_0x346650['strokeStyle']:'#000000','strokeOffset':_0x346650['strokeOffset']?_0x346650['strokeOffset']:{
'x':0x0,'y':0x0
},'x':0.5*this['size']['x']+(_0x346650['offset']?_0x346650['offset']['x']:0x0),'y':0.5*this['size']['y']+0x2+(_0x346650['offset']?_0x346650['offset']['y']:0x0)
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x3ba503){
null!=this['textFormat']&&(this['textFormat']['text']=_0x3ba503);

},'buttonCallback':function(){
null!=this['callback']&&this['callback'](this);

},'enableTween':function(){
this['tweenEnabled']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX3'],'y':this['scaleY3']
}
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['tweenScale']['start']();

},'disableTween':function(){
this['tweenEnabled']=!0x1,null!=this['tweenScale']&&(this['tweenScale']['stop'](),this['tweenScale']=null),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.1),this['tweenScale']['start']();

},'enable':function(_0x231afb){
if(!this['enabled']||!_0x231afb)this['enabled']=_0x231afb,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.track-creator-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings','game.entities.buttons.button-fill-generic')['defines'](function(){
EntityTrackCreatorController=ig['Entity']['extend']({
'init':function(_0x3a119d,_0x4936b1,_0x2c8d4f){
this['parent'](_0x3a119d,_0x4936b1,_0x2c8d4f),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['trackRotation']=0x46,this['callbackSegmentLengthUpdate']=this['callbackSegmentLengthUpdate']['bind'](this),this['callbackCurveDifficultyUpdate']=this['callbackCurveDifficultyUpdate']['bind'](this),this['callbackHillElevationUpdate']=this['callbackHillElevationUpdate']['bind'](this),this['callbackAddSegment']=this['callbackAddSegment']['bind'](this),this['callbackRemoveSegment']=this['callbackRemoveSegment']['bind'](this),this['callbackCurveDirectionUpdate']=this['callbackCurveDirectionUpdate']['bind'](this),this['callbackExport']=this['callbackExport']['bind'](this),this['callbackImport']=this['callbackImport']['bind'](this),this['size']={
'x':ig['system']['width'],'y':ig['system']['height']
},this['headerTextFormat']={
'align':'left','font':'72px\x20archivo-black','fillStyle':'#ffffff','text':'Track\x20Creator','x':0x32,'y':0x50
},this['lengthTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Length','x':0x334,'y':0x8c
},this['curveTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Curve\x20Difficulty','x':0x334,'y':0xf0
},this['hillTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Hill\x20Elevation\x20','x':0x334,'y':0x154
},this['trackContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track','x':0x32,'y':0x71
},this['newSegmentContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'New\x20Segment','x':0x258,'y':0x71
},this['hillContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track\x20Hill\x20Elevation','x':0x32,'y':0x1ba
},this['trackDataContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track\x20Data\x20-\x20Update\x20\x27%\x27\x20to\x20a\x20new\x20or\x20existing\x20track\x20number\x20(Copy\x20the\x20data\x20to\x20the\x20level-data\x20class)','x':0x32,'y':0x20a
},this['backgroundFill']='#404040',this['trackRectContainerPos']={
'x':0x32,'y':0x78
},this['trackRectContainerSize']={
'width':0x1f4,'height':0x12c
},this['trackRectCointainerFill']='#A0A0A0',this['newSegmentContainerPos']={
'x':0x258,'y':0x78
},this['newSegmentContainerSize']={
'width':0xc8,'height':0xc8
},this['newSegmentCointainerFill']='#A0A0A0',this['hillRectContainerPos']={
'x':0x32,'y':0x1c2
},this['hillRectContainerSize']={
'width':0x1f4,'height':0x32
},this['hillRectCointainerFill']='#A0A0A0',this['buttonLengthShort']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['SHORT'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthShort']['addText']({
'text':'SHORT'
}),this['buttonLengthMedium']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3ca,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthMedium']['addText']({
'text':'MEDIUM'
}),this['buttonLengthLong']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x460,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['LONG'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthLong']['addText']({
'text':'LONG'
}),this['trackLengthButtons']=[this['buttonLengthShort'],this['buttonLengthMedium'],this['buttonLengthLong']],this['activeTrackLengthButton']=this['buttonLengthShort'],this['buttonLengthMedium']['enableOverlay'](),this['buttonLengthLong']['enableOverlay'](),this['buttonCurveDifficultyLeft']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x100,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':-0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyLeft']['addText']({
'text':'LEFT','font':'14px\x20archivo-black','offset':{
'x':0x0,'y':-0x2
}
}),this['buttonCurveDifficultyRight']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x118,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyRight']['addText']({
'text':'RIGHT','font':'14px\x20archivo-black','offset':{
'x':0x0,'y':-0x2
}
}),this['activeCurveDirectionButton']=this['buttonCurveDifficultyRight'],this['buttonCurveDifficultyLeft']['enableOverlay'](),this['buttonCurveDifficultyNone']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x37f,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['NONE'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyNone']['addText']({
'text':'NONE'
}),this['buttonCurveDifficultyEasy']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3de,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['EASY'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyEasy']['addText']({
'text':'EASY'
}),this['buttonCurveDifficultyMedium']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x43d,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyMedium']['addText']({
'text':'MEDIUM'
}),this['buttonCurveDifficultyHard']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x49c,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['HARD'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyHard']['addText']({
'text':'HARD'
}),this['curveDifficultyButtons']=[this['buttonCurveDifficultyNone'],this['buttonCurveDifficultyEasy'],this['buttonCurveDifficultyMedium'],this['buttonCurveDifficultyHard']],this['activeCurveDifficultyButton']=this['buttonCurveDifficultyNone'],this['buttonCurveDifficultyEasy']['enableOverlay'](),this['buttonCurveDifficultyMedium']['enableOverlay'](),this['buttonCurveDifficultyHard']['enableOverlay'](),this['buttonHillElev1']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x33e,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['HIGH'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev1']['addText']({
'text':'-30'
}),this['buttonHillElev2']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x37a,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev2']['addText']({
'text':'-20'
}),this['buttonHillElev3']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3b6,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['LOW'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev3']['addText']({
'text':'-10'
}),this['buttonHillElev4']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3fc,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['NONE'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev4']['addText']({
'text':'0'
}),this['buttonHillElev5']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x442,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['LOW'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev5']['addText']({
'text':'10'
}),this['buttonHillElev6']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x47e,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev6']['addText']({
'text':'20'
}),this['buttonHillElev7']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x4ba,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['HIGH'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev7']['addText']({
'text':'30'
}),this['hillElevButtons']=[this['buttonHillElev1'],this['buttonHillElev2'],this['buttonHillElev3'],this['buttonHillElev4'],this['buttonHillElev5'],this['buttonHillElev6'],this['buttonHillElev7']],this['activeHillElevButton']=this['buttonHillElev4'],this['buttonHillElev1']['enableOverlay'](),this['buttonHillElev2']['enableOverlay'](),this['buttonHillElev3']['enableOverlay'](),this['buttonHillElev5']['enableOverlay'](),this['buttonHillElev6']['enableOverlay'](),this['buttonHillElev7']['enableOverlay'](),this['newSegmentColor']='#007F0E',this['buttonAddSegment']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x258,0x14a,{
'size':{
'x':0xc8,'y':0x28
},'fill':this['newSegmentColor'],'callback':this['callbackAddSegment'],'zIndex':this['zIndex']+0x3
}),this['buttonAddSegment']['addText']({
'text':'ADD\x20SEGMENT'
}),this['lastSegmentColor']='#FF6A00',this['buttonRemoveSegment']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x258,0x17c,{
'size':{
'x':0xc8,'y':0x28
},'fill':this['lastSegmentColor'],'callback':this['callbackRemoveSegment'],'zIndex':this['zIndex']+0x3
}),this['buttonRemoveSegment']['addText']({
'text':'REMOVE\x20LAST\x20SEG'
}),this['buttonExportTrackData']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3c0,0x230,{
'size':{
'x':0xfa,'y':0x32
},'fill':'#004A7F','callback':this['callbackExport'],'zIndex':this['zIndex']+0x3
}),this['buttonExportTrackData']['addText']({
'text':'GENERATE\x20TRACK\x20DATA'
}),this['buttonImportTrackData']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3c0,0x26c,{
'size':{
'x':0xfa,'y':0x32
},'fill':'#004A7F','callback':this['callbackImport'],'zIndex':this['zIndex']+0x3
}),this['buttonImportTrackData']['addText']({
'text':'IMPORT\x20TRACK\x20DATA'
}),this['segmentRotations']=[],this['segmentRotation']=0x0,this['segmentYs']=[],this['segmentY']=0x0,this['trackData']=[],this['trackSegmentRotations']=[],this['trackSegmentYs']=[],this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}],this['initializeDiv'](),this['updateSegmentTrack']();

},'callbackExport':function(){
for(var _0x381679='track%\x20:\x20[',_0x2787f5=0x0;
_0x2787f5<this['trackData']['length'];
_0x2787f5++){
var _0x5ce339=this['trackData'][_0x2787f5];
0x0!=_0x2787f5&&(_0x381679+=','),_0x381679+='['+_0x5ce339['length']+','+_0x5ce339['curve']+','+_0x5ce339['hill']+']';

}this['textarea']['value']=_0x381679+'],';

},'callbackImport':function(){
var _0x4e46f3=this['textarea']['value'],_0x5c2322=_0x4e46f3['indexOf']('[['),_0x2a296d=_0x4e46f3['indexOf'](']]')+0x2,_0x4e46f3=_0x4e46f3['slice'](_0x5c2322,_0x2a296d);
this['reset']();
if(''!=_0x4e46f3){
_0x4e46f3=JSON['parse'](_0x4e46f3);
for(_0x5c2322=0x0;
_0x5c2322<_0x4e46f3['length'];
_0x5c2322++)this['addRoad'](_0x4e46f3[_0x5c2322][0x0],_0x4e46f3[_0x5c2322][0x0],_0x4e46f3[_0x5c2322][0x0],_0x4e46f3[_0x5c2322][0x1],_0x4e46f3[_0x5c2322][0x2]),this['addSegmentData'](_0x4e46f3[_0x5c2322][0x0],_0x4e46f3[_0x5c2322][0x1],_0x4e46f3[_0x5c2322][0x2]),this['updateMaintrack']();
this['updateSegmentTrack'](),this['updateMaintrack']();

}
},'initializeDiv':function(){
this['windowRatio']=window['innerWidth']/window['innerHeight'],this['divPos']={
'x':-0x24e,'y':0xaa
},this['div']=document['createElement']('div'),this['div']['style']['zIndex']='2000',this['div']['style']['position']='relative',this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textAreaSize']={
'width':0x320,'height':0x9a
},this['textarea']=document['createElement']('TEXTAREA');
var _0x5978ee=document['createTextNode']('track\x20data...');
this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['appendChild'](_0x5978ee),this['div']['appendChild'](this['textarea']),document['getElementById']('game')['appendChild'](this['div']);

},'ready':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']=this['backgroundFill'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']=this['trackRectCointainerFill'],ig['system']['context']['fillRect'](this['trackRectContainerPos']['x'],this['trackRectContainerPos']['y'],this['trackRectContainerSize']['width'],this['trackRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['hillRectContainerFill'],ig['system']['context']['fillRect'](this['hillRectContainerPos']['x'],this['hillRectContainerPos']['y'],this['hillRectContainerSize']['width'],this['hillRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['newSegmentCointainerFill'],ig['system']['context']['fillRect'](this['newSegmentContainerPos']['x'],this['newSegmentContainerPos']['y'],this['newSegmentContainerSize']['width'],this['newSegmentContainerSize']['height']),this['drawText'](this['headerTextFormat']),this['drawText'](this['lengthTextFormat']),this['drawText'](this['curveTextFormat']),this['drawText'](this['hillTextFormat']),this['drawText'](this['trackContainerTextFormat']),this['drawText'](this['newSegmentContainerTextFormat']),this['drawText'](this['hillContainerTextFormat']),this['drawText'](this['trackDataContainerTextFormat']),this['drawMainTrack'](),this['drawSegmentTrack'](),this['drawHill']();

},'drawHill':function(){
if(!(0x0>=this['hillPoints']['length'])){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x4,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['hillPoints'][0x0]['x'],this['hillPoints'][0x0]['y']);
for(var _0x4d3289=0x0;
_0x4d3289<this['hillPoints']['length'];
_0x4d3289++)ig['system']['context']['lineTo'](this['hillPoints'][_0x4d3289]['x'],this['hillPoints'][_0x4d3289]['y']);
ig['system']['context']['strokeStyle']='#B200FF',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

}
},'drawMainTrack':function(){
ig['system']['context']['save']();
for(var _0x26c18f=0x0;
_0x26c18f<this['segments']['length']-0x1;
_0x26c18f++){
var _0x11baf0=this['segments'][_0x26c18f];
ig['system']['context']['lineWidth']=0x14*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x11baf0[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x1;
j<_0x11baf0['length'];
j++)ig['system']['context']['lineTo'](_0x11baf0[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}for(_0x26c18f=0x0;
_0x26c18f<this['segments']['length'];
_0x26c18f++){
_0x11baf0=this['segments'][_0x26c18f],ig['system']['context']['lineWidth']=0x12*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x11baf0[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x0;
j<_0x11baf0['length'];
j++)ig['system']['context']['lineTo'](_0x11baf0[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
_0x26c18f<this['segments']['length']-0x2?(ig['system']['context']['strokeStyle']='#ffffff',ig['system']['context']['globalAlpha']=0x1):_0x26c18f<this['segments']['length']-0x1?(ig['system']['context']['strokeStyle']=this['lastSegmentColor'],ig['system']['context']['globalAlpha']=0x1):(ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['globalAlpha']=0.3),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}0x1<this['segments']['length']&&(_0x11baf0=this['segments'][0x0],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x11baf0[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x11baf0[0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),_0x11baf0=this['segments'][this['segments']['length']-0x2],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x11baf0[_0x11baf0['length']-0x1]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[_0x11baf0['length']-0x1]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x11baf0[_0x11baf0['length']-0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x11baf0[_0x11baf0['length']-0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath']()),ig['system']['context']['restore']();

},'drawSegmentTrack':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=0.3,ig['system']['context']['lineWidth']=0x12*this['segmentMapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']);
for(i=0x1;
i<this['segmentPoints']['length']-0x2;
i++)ig['system']['context']['lineTo'](this['segmentPoints'][i]['x']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['x'],this['segmentPoints'][i]['y']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['y']);
ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']),ig['system']['context']['lineTo'](this['segmentPoints'][0x3]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x3]['y']+this['segmentMapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

},'update':function(){
this['parent']();
var _0x20cbdb=window['innerWidth']/window['innerHeight'];
this['windowRatio']!=_0x20cbdb&&(this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['windowRatio']=_0x20cbdb);

},'drawText':function(_0x1eea05){
ig['system']['context']['save'](),ig['system']['context']['translate'](_0x1eea05['x'],_0x1eea05['y']),ig['system']['context']['textAlign']=_0x1eea05['align'],ig['system']['context']['font']=_0x1eea05['font'],ig['system']['context']['fillStyle']=_0x1eea05['fillStyle'],ig['system']['context']['fillText'](_0x1eea05['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackSegmentLengthUpdate':function(_0x1e0e78){
if(_0x1e0e78!=this['activeTrackLengthButton']){
for(var _0x25e704=0x0;
_0x25e704<this['trackLengthButtons']['length'];
_0x25e704++){
var _0x2dc136=this['trackLengthButtons'][_0x25e704];
_0x2dc136==_0x1e0e78?(this['activeTrackLengthButton']=_0x2dc136,_0x2dc136['disableOverlay']()):_0x2dc136['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackCurveDifficultyUpdate':function(_0x1f558a){
if(_0x1f558a!=this['activeCurveDifficultyButton']){
for(var _0x464df1=0x0;
_0x464df1<this['curveDifficultyButtons']['length'];
_0x464df1++){
var _0x1b47c7=this['curveDifficultyButtons'][_0x464df1];
_0x1b47c7==_0x1f558a?(this['activeCurveDifficultyButton']=_0x1b47c7,_0x1b47c7['disableOverlay']()):_0x1b47c7['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackHillElevationUpdate':function(_0x51524){
if(_0x51524!=this['activeHillElevButton']){
for(var _0x27b1d4=0x0;
_0x27b1d4<this['hillElevButtons']['length'];
_0x27b1d4++){
var _0x5ee4ff=this['hillElevButtons'][_0x27b1d4];
_0x5ee4ff==_0x51524?(this['activeHillElevButton']=_0x5ee4ff,_0x5ee4ff['disableOverlay']()):_0x5ee4ff['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackAddSegment':function(){
this['addSegmentData'](this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addSegmentData':function(_0xa59805,_0x8ea73,_0x1a4c8e){
this['trackData']['push']({
'length':_0xa59805,'curve':_0x8ea73,'hill':_0x1a4c8e
}),_0x8ea73=[];
if(0x0==this['trackSegmentRotations']['length'])this['trackSegmentRotations']['push'](this['segmentRotations']);
else{
for(_0xa59805=0x0;
_0xa59805<this['segmentRotations']['length'];
_0xa59805++)_0x1a4c8e=this['trackSegmentRotations'][this['trackSegmentRotations']['length']-0x1],_0x8ea73['push'](_0x1a4c8e[_0x1a4c8e['length']-0x1]+this['segmentRotations'][_0xa59805]);
this['trackSegmentRotations']['push'](_0x8ea73);

}_0x8ea73=[];
if(0x0==this['trackSegmentYs']['length'])this['trackSegmentYs']['push'](this['segmentYs']);
else{
for(_0xa59805=0x0;
_0xa59805<this['segmentYs']['length'];
_0xa59805++)_0x1a4c8e=this['trackSegmentYs'][this['trackSegmentYs']['length']-0x1],_0x8ea73['push'](_0x1a4c8e[_0x1a4c8e['length']-0x1]+this['segmentYs'][_0xa59805]);
this['trackSegmentYs']['push'](_0x8ea73);

}
},'callbackRemoveSegment':function(){
this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop'](),this['updateMaintrack']();

},'reset':function(){
for(;
0x0<this['segments']['length'];
)this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop']();
this['updateMaintrack']();

},'updateXY':function(_0x24746d){
this['minX']>_0x24746d['x']?this['minX']=_0x24746d['x']:this['maxX']<_0x24746d['x']&&(this['maxX']=_0x24746d['x']),this['minY']>_0x24746d['y']?this['minY']=_0x24746d['y']:this['maxY']<_0x24746d['y']&&(this['maxY']=_0x24746d['y']);

},'updateSegmentXY':function(_0x5e2af5){
this['segmentMinX']>_0x5e2af5['x']?this['segmentMinX']=_0x5e2af5['x']:this['segmentMaxX']<_0x5e2af5['x']&&(this['segmentMaxX']=_0x5e2af5['x']),this['segmentMinY']>_0x5e2af5['y']?this['segmentMinY']=_0x5e2af5['y']:this['segmentMaxY']<_0x5e2af5['y']&&(this['segmentMaxY']=_0x5e2af5['y']);

},'updateSegmentTrack':function(){
this['addRoad'](this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addRoad':function(_0x5c7f65,_0x16088d,_0x1f227f,_0x63ab96,_0x39b90f){
this['segmentRotation']=0x0,this['segmentRotations']=[],this['segmentY']=0x0,this['segmentYs']=[0x0],_0x39b90f=0x0+this['toInt'](_0x39b90f,0x0)*ig['game']['levelData']['segmentLength'];
var _0xf29ac1,_0x205a0f=_0x5c7f65+_0x16088d+_0x1f227f;
for(_0xf29ac1=0x0;
_0xf29ac1<_0x5c7f65;
_0xf29ac1++)this['addSegment'](this['easeIn'](0x0,_0x63ab96,_0xf29ac1/_0x5c7f65),this['easeInOut'](0x0,_0x39b90f,_0xf29ac1/_0x205a0f));
for(_0xf29ac1=0x0;
_0xf29ac1<_0x16088d;
_0xf29ac1++)this['addSegment'](_0x63ab96,this['easeInOut'](0x0,_0x39b90f,(_0x5c7f65+_0xf29ac1)/_0x205a0f));
for(_0xf29ac1=0x0;
_0xf29ac1<_0x1f227f;
_0xf29ac1++)this['addSegment'](this['easeInOut'](_0x63ab96,0x0,_0xf29ac1/_0x1f227f),this['easeInOut'](0x0,_0x39b90f,(_0x5c7f65+_0x16088d+_0xf29ac1)/_0x205a0f));
this['segmentPoints']=[{
'x':0x0,'y':0x0
}],this['segmentMaxY']=this['segmentMinY']=this['segmentMaxX']=this['segmentMinX']=0x0,this['segmentMapXMax']=0.8*this['newSegmentContainerSize']['width'],this['segmentMapYMax']=0.8*this['newSegmentContainerSize']['height'];
for(_0x5c7f65=0x1;
_0x5c7f65<this['segmentRotations']['length'];
_0x5c7f65++)_0x16088d=(this['segmentRotations'][_0x5c7f65]+this['trackRotation'])*(Math['PI']/0xb4),this['segmentPoints']['push']({
'x':this['segmentPoints'][_0x5c7f65-0x1]['x']+Math['sin'](_0x16088d),'y':this['segmentPoints'][_0x5c7f65-0x1]['y']-Math['cos'](_0x16088d)
}),this['updateSegmentXY'](this['segmentPoints'][_0x5c7f65]);
this['segmentHorLength']=this['segmentMaxX']-this['segmentMinX'],this['segmentVerLength']=this['segmentMaxY']-this['segmentMinY'],_0x5c7f65=this['segmentMapXMax']/this['segmentMapYMax'],_0x16088d=this['segmentHorLength']/this['segmentVerLength'],this['segmentMapSizeMultiplier']=0x1,this['segmentMapSizeMultiplier']=_0x5c7f65<_0x16088d?this['segmentMapYMax']/this['segmentHorLength']:this['segmentMapXMax']/this['segmentVerLength'],0x1<this['segmentMapSizeMultiplier']&&(this['segmentMapSizeMultiplier']=0x1),this['segmentMapPos']={
'x':this['newSegmentContainerPos']['x']+0.5*this['newSegmentContainerSize']['width']-(this['segmentMinX']+0.5*this['segmentHorLength'])*this['segmentMapSizeMultiplier'],'y':this['newSegmentContainerPos']['y']+0.5*this['newSegmentContainerSize']['height']-(this['segmentMinY']+0.5*this['segmentVerLength'])*this['segmentMapSizeMultiplier']
};

},'addSegment':function(_0x127411,_0x3993e1){
this['segmentRotation']+=0.24544562015*_0x127411,this['segmentRotations']['push'](this['segmentRotation']),this['segmentY']=_0x3993e1,this['segmentYs']['push'](this['segmentY']);

},'callbackCurveDirectionUpdate':function(_0x4f7ff7){
this['activeCurveDirectionButton']!=_0x4f7ff7&&(this['activeCurveDirectionButton']=_0x4f7ff7,this['activeCurveDirectionButton']['disableOverlay'](),this['buttonCurveDifficultyLeft']!=_0x4f7ff7?this['buttonCurveDifficultyLeft']['enableOverlay']():this['buttonCurveDifficultyRight']['enableOverlay'](),this['updateSegmentTrack']());

},'updateMaintrack':function(){
this['segments']=[],this['maxY']=this['minY']=this['maxX']=this['minX']=0x0,this['mapXMax']=0.65*this['trackRectContainerSize']['width'],this['mapYMax']=0.65*this['trackRectContainerSize']['height'];
for(var _0x1f0494={
'x':0x0,'y':0x0
},_0x10d571=0x0,_0x655391=0x0;
_0x655391<this['trackSegmentRotations']['length'];
_0x655391++){
var _0x54cdf8=[];
_0x54cdf8['push'](_0x1f0494);
for(var _0x43b1ba=0x1;
_0x43b1ba<this['trackSegmentRotations'][_0x655391]['length'];
_0x43b1ba++){
var _0x10d571=this['trackSegmentRotations'][_0x655391][_0x43b1ba],_0x441187=(_0x10d571+this['trackRotation'])*(Math['PI']/0xb4),_0x1f0494={
'x':_0x1f0494['x']+Math['sin'](_0x441187),'y':_0x1f0494['y']-Math['cos'](_0x441187)
};
_0x54cdf8['push'](_0x1f0494),this['updateXY'](_0x1f0494);

}this['segments']['push'](_0x54cdf8);

}_0x54cdf8=[],_0x54cdf8['push'](_0x1f0494);
for(_0x655391=0x0;
_0x655391<this['segmentRotations']['length'];
_0x655391++)_0x441187=(_0x10d571+this['segmentRotations'][_0x655391]+this['trackRotation'])*(Math['PI']/0xb4),_0x1f0494={
'x':_0x1f0494['x']+Math['sin'](_0x441187),'y':_0x1f0494['y']-Math['cos'](_0x441187)
},_0x54cdf8['push'](_0x1f0494),this['updateXY'](_0x1f0494);
this['segments']['push'](_0x54cdf8),this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['mapXMax']/this['mapYMax'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapSizeMultiplier']=this['sizeRatio']>this['mapRatio']?this['mapYMax']/this['verLength']:this['mapXMax']/this['horLength'],this['mapPos']={
'x':this['trackRectContainerPos']['x']+0.5*this['trackRectContainerSize']['width']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['trackRectContainerPos']['y']+0.5*this['trackRectContainerSize']['height']-(this['minY']+0.5*this['verLength'])*this['mapSizeMultiplier']
},this['updateHillPoints']();

},'updateHillPoints':function(){
if(0x0==this['trackSegmentYs']['length'])this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
for(var _0xc2eb65=0x0,_0x526931=0x0,_0x4cb6c1=0x0,_0x3bf23d=0x0;
_0x3bf23d<this['trackSegmentYs']['length'];
_0x3bf23d++)for(var _0x59ec38=this['trackSegmentYs'][_0x3bf23d],_0x49ed41=0x0;
_0x49ed41<_0x59ec38['length'];
_0x49ed41++){
var _0x39c9b8=-_0x59ec38[_0x49ed41];
_0x39c9b8>_0x526931&&(_0x526931=_0x39c9b8),_0x39c9b8<_0xc2eb65&&(_0xc2eb65=_0x39c9b8),_0x4cb6c1++;

}if(0x0==_0x526931-_0xc2eb65)this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
var _0x3caa13=this['hillRectContainerSize']['width']/_0x4cb6c1,_0xc2eb65=_0x526931>Math['abs'](_0xc2eb65)?0.5*this['hillRectContainerSize']['height']/_0x526931:0.5*this['hillRectContainerSize']['height']/Math['abs'](_0xc2eb65);
this['hillPoints']=[];
for(var _0x4cb6c1=0x0,_0x526931=this['hillRectContainerPos']['x'],_0x5a1d6c=this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height'],_0x3bf23d=0x0;
_0x3bf23d<this['trackSegmentYs']['length'];
_0x3bf23d++){
_0x59ec38=this['trackSegmentYs'][_0x3bf23d];
for(_0x49ed41=0x0;
_0x49ed41<_0x59ec38['length'];
_0x49ed41++)_0x39c9b8=-_0x59ec38[_0x49ed41],this['hillPoints']['push']({
'x':_0x526931+_0x4cb6c1*_0x3caa13,'y':_0x5a1d6c+_0xc2eb65*_0x39c9b8
}),_0x4cb6c1++;

}
}
}
},'toInt':function(_0x5bb2be,_0x73a1ef){
if(null!==_0x5bb2be){
var _0x3dfc05=parseInt(_0x5bb2be,0xa);
if(!isNaN(_0x3dfc05))return _0x3dfc05;

}return this['toInt'](_0x73a1ef,0x0);

},'easeIn':function(_0x315521,_0x4fec98,_0x59d8c3){
return _0x315521+(_0x4fec98-_0x315521)*Math['pow'](_0x59d8c3,0x2);

},'easeOut':function(_0x5068f6,_0x391667,_0x153394){
return _0x5068f6+(_0x391667-_0x5068f6)*(0x1-Math['pow'](0x1-_0x153394,0x2));

},'easeInOut':function(_0x4633c9,_0x5f1c88,_0x52fb3f){
return _0x4633c9+(_0x5f1c88-_0x4633c9)*(-Math['cos'](_0x52fb3f*Math['PI'])/0x2+0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.track-creator')['requires']('impact.image','game.entities.controllers.track-creator-controller','game.entities.pointer')['defines'](function(){
TrackCreator={
'entities':[{
'type':'EntityTrackCreatorController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.io.steering-wheel','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.transitions.grid','game.data.level-data','game.utilities.name-and-avatar','game.levels.opening','game.levels.title','game.levels.game','game.levels.track-creator')['defines'](function(){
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
'name':'MJS-Rally-Racing','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'entitiesZIndex':{
'Controller':0x0,'Game':0x64,'UI':0x12c,'Popup':0x190,'Tutorial':0x1f4,'RVMessage':0x226,'Debug':0x258
},'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right'),ig['input']['bind'](ig['KEY']['A'],'left'),ig['input']['bind'](ig['KEY']['D'],'right'),this['transitionGrid']=new Grid(),this['firstLoad']=!![],this['gameEnded']=![],this['trackCount']=0x1,this['initGameData'](),ig['system']['halfWidth']=ig['system']['width']*0.5|0x0,ig['system']['halfHeight']=ig['system']['height']*0.5|0x0,ig['steeringWheel']=new ig['SteeringWheelInput'](),ig['steeringWheel']['start'](),this['finalize']();

},'initGameData':function(){
this['levelData']=new LevelData();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'highScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x4d943c=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x4d943c,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x4d943c);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x2b9a3e){
console['log'](_0x2b9a3e);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4ceb6c){
console['log'](_0x4ceb6c),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music')),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!![]);

},'rewardedVideoResult':function(_0x2b3e9c){
_0x2b3e9c?ig['game']['gameController']['showRVSuccessfulMessage']():ig['game']['gameController']['showRVNotAvailableMessage']();

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0xe5c591){
for(i=0x0;
i<_0xe5c591['length'];
i++){
if($('#'+_0xe5c591[i]))$('#'+_0xe5c591[i])['show']();
if(document['getElementById'](_0xe5c591[i]))document['getElementById'](_0xe5c591[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x140457){
for(i=0x0;
i<_0x140457['length'];
i++){
if($('#'+_0x140457[i]))$('#'+_0x140457[i])['hide']();
if(document['getElementById'](_0x140457[i]))document['getElementById'](_0x140457[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['fpsCount'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):((~~innerWidth!=this['_screenW']||~~innerHeight!=this['_screenH'])&&this['resizeEntities'](),this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'resizeEntities':function(){
this['_screenW']=~~innerWidth,this['_screenH']=~~innerHeight;
for(var _0x67f1ed=0x0;
_0x67f1ed<this['entities']['length'];
_0x67f1ed++){
this['entities'][_0x67f1ed]['resize']instanceof Function&&this['entities'][_0x67f1ed]['resize']();

}
},'updateWhilePaused':function(){
for(var _0x3f7b15=0x0;
_0x3f7b15<this['entities']['length'];
_0x3f7b15++){
this['entities'][_0x3f7b15]['ignorePause']&&this['entities'][_0x3f7b15]['update']();

}
},'checkWhilePaused':function(){
var _0x2b6a5a={

};
for(var _0x110c3f=0x0;
_0x110c3f<this['entities']['length'];
_0x110c3f++){
var _0x410adf=this['entities'][_0x110c3f];
if(_0x410adf['ignorePause']){
if(_0x410adf['type']==ig['Entity']['TYPE']['NONE']&&_0x410adf['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x410adf['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x35ce35={

},_0x3e4cd9=Math['floor'](_0x410adf['pos']['x']/this['cellSize']),_0x45168e=Math['floor'](_0x410adf['pos']['y']/this['cellSize']),_0x9f4890=Math['floor']((_0x410adf['pos']['x']+_0x410adf['size']['x'])/this['cellSize'])+0x1,_0x57f6b8=Math['floor']((_0x410adf['pos']['y']+_0x410adf['size']['y'])/this['cellSize'])+0x1;
for(var _0x3b0a48=_0x3e4cd9;
_0x3b0a48<_0x9f4890;
_0x3b0a48++){
for(var _0x1aad2e=_0x45168e;
_0x1aad2e<_0x57f6b8;
_0x1aad2e++){
if(!_0x2b6a5a[_0x3b0a48])_0x2b6a5a[_0x3b0a48]={

},_0x2b6a5a[_0x3b0a48][_0x1aad2e]=[_0x410adf];
else{
if(!_0x2b6a5a[_0x3b0a48][_0x1aad2e])_0x2b6a5a[_0x3b0a48][_0x1aad2e]=[_0x410adf];
else{
var _0x9f254e=_0x2b6a5a[_0x3b0a48][_0x1aad2e];
for(var _0x294d3b=0x0;
_0x294d3b<_0x9f254e['length'];
_0x294d3b++){
_0x410adf['touches'](_0x9f254e[_0x294d3b])&&!_0x35ce35[_0x9f254e[_0x294d3b]['id']]&&(_0x35ce35[_0x9f254e[_0x294d3b]['id']]=!![],ig['Entity']['checkPair'](_0x410adf,_0x9f254e[_0x294d3b]));

}_0x9f254e['push'](_0x410adf);

}
}
}
}
}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'fpsDraw':function(){
ig['system']['context']['save'](),ig['system']['context']['textAlign']='right',ig['system']['context']['font']='20px\x20archivo-black',ig['system']['context']['fillStyle']='#00ff00',ig['system']['context']['fillText'](ig['game']['fps'],ig['system']['width']-0x32,0x32),ig['system']['context']['restore']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x232fc6,_0x3d2070,_0x151f12){
var _0x517eb5=_0x232fc6['canvas'];
_0x232fc6['clearRect'](0x0,0x0,_0x3d2070,_0x151f12),_0x517eb5['style']['display']='none',_0x517eb5['offsetHeight'],_0x517eb5['style']['display']='inherit';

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
},'debugCL':function(_0xa5fc47){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0xa5fc47)):(this['debug']['length']<0x32?this['debug']['push'](_0xa5fc47):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0xa5fc47)),this['debugLine']++),console['log'](_0xa5fc47);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x595047=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x595047,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x595047,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
