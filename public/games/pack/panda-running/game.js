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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','HighScore':'High\x20Score','Time':'Time'
},'Results':{
'Title':'High\x20score'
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
}
},MobileAdInGamePreroll={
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
var _0x1edd25=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x5ee2ca=_0x1edd25['MobileAdInGamePreroll'],_0x378430=_0x5ee2ca+_0x1edd25['MobileAdInGamePreroll2'],_0x1edd25=_0x378430+_0x1edd25['MobileAdInGamePreroll3'],_0x45c630=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x45c630),_0x45c630<=_0x5ee2ca?this['selectedOverlayName']='MobileAdInGamePreroll':_0x45c630<=_0x378430?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x45c630<=_0x1edd25&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x38c6b5){
var _0x2d2247=_0x38c6b5,_0x3da449=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2d2247+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x2d2247--,0x0>_0x2d2247&&(clearInterval(_0x3da449),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x4a740b=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x464ce8=_0x4a740b['MobileAdInGameHeader'],_0x385429=_0x464ce8+_0x4a740b['MobileAdInGameHeader2'],_0x4a740b=_0x385429+_0x4a740b['MobileAdInGameHeader3'],_0x3306b2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3306b2),_0x3306b2<=_0x464ce8?this['selectedOverlayName']='MobileAdInGameHeader':_0x3306b2<=_0x385429?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3306b2<=_0x4a740b&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x23bc5a){
var _0x113db3=setInterval(function(){
_0x23bc5a--,0x0>_0x23bc5a&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x113db3));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x11f8e3=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5d8a22=_0x11f8e3['MobileAdInGameFooter'],_0x15d2c7=_0x5d8a22+_0x11f8e3['MobileAdInGameFooter2'],_0x11f8e3=_0x15d2c7+_0x11f8e3['MobileAdInGameFooter3'],_0x135b6d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x135b6d),_0x135b6d<=_0x5d8a22?this['selectedOverlayName']='MobileAdInGameFooter':_0x135b6d<=_0x15d2c7?this['selectedOverlayName']='MobileAdInGameFooter2':_0x135b6d<=_0x11f8e3&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3a2829){
var _0x5b1929=setInterval(function(){
_0x3a2829--,0x0>_0x3a2829&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x5b1929));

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
var _0x21d96e=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x5d0266=_0x21d96e['MobileAdInGameEnd'],_0x27b831=_0x5d0266+_0x21d96e['MobileAdInGameEnd2'],_0x21d96e=_0x27b831+_0x21d96e['MobileAdInGameEnd3'],_0x2fe22f=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2fe22f),_0x2fe22f<=_0x5d0266?this['selectedOverlayName']='MobileAdInGameEnd':_0x2fe22f<=_0x27b831?this['selectedOverlayName']='MobileAdInGameEnd2':_0x2fe22f<=_0x21d96e&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x179862){
var _0x57b9b0=_0x179862,_0x247191=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x57b9b0+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x57b9b0--,0x0>_0x57b9b0&&(clearInterval(_0x247191),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x154017,_0x2e88ce){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x154017['document']?_0x2e88ce(_0x154017,!0x0):function(_0x3da626){
if(!_0x3da626['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2e88ce(_0x3da626);

}:_0x2e88ce(_0x154017);

}('undefined'!=typeof window?window:this,function(_0x4e07df,_0x13dcbc){
function _0x2332e5(_0x5a874e,_0x270e48){
_0x270e48=_0x270e48||_0x3cfe3a;
var _0x12451a=_0x270e48['createElement']('script');
_0x12451a['text']=_0x5a874e,_0x270e48['head']['appendChild'](_0x12451a)['parentNode']['removeChild'](_0x12451a);

}function _0x402352(_0x299e7d){
var _0x5906ed=!!_0x299e7d&&'length'in _0x299e7d&&_0x299e7d['length'],_0x1f8120=_0xf0c964['type'](_0x299e7d);
return'function'!==_0x1f8120&&!_0xf0c964['isWindow'](_0x299e7d)&&('array'===_0x1f8120||0x0===_0x5906ed||'number'==typeof _0x5906ed&&0x0<_0x5906ed&&_0x5906ed-0x1 in _0x299e7d);

}function _0x5b9aac(_0x312d6b,_0x517ffa){
return _0x312d6b['nodeName']&&_0x312d6b['nodeName']['toLowerCase']()===_0x517ffa['toLowerCase']();

}function _0x2ca71f(_0x82afd3,_0x2d7438,_0x17d335){
return _0xf0c964['isFunction'](_0x2d7438)?_0xf0c964['grep'](_0x82afd3,function(_0x574c16,_0x5696d2){
return!!_0x2d7438['call'](_0x574c16,_0x5696d2,_0x574c16)!==_0x17d335;

}):_0x2d7438['nodeType']?_0xf0c964['grep'](_0x82afd3,function(_0x2640be){
return _0x2640be===_0x2d7438!==_0x17d335;

}):'string'!=typeof _0x2d7438?_0xf0c964['grep'](_0x82afd3,function(_0x3100ef){
return-0x1<_0x120c6b['call'](_0x2d7438,_0x3100ef)!==_0x17d335;

}):_0x42507f['test'](_0x2d7438)?_0xf0c964['filter'](_0x2d7438,_0x82afd3,_0x17d335):(_0x2d7438=_0xf0c964['filter'](_0x2d7438,_0x82afd3),_0xf0c964['grep'](_0x82afd3,function(_0x790da0){
return-0x1<_0x120c6b['call'](_0x2d7438,_0x790da0)!==_0x17d335&&0x1===_0x790da0['nodeType'];

}));

}function _0x524ce4(_0x4dc292,_0x10db3a){
for(;
(_0x4dc292=_0x4dc292[_0x10db3a])&&0x1!==_0x4dc292['nodeType'];
);
return _0x4dc292;

}function _0x53972f(_0x3ad3fd){
return _0x3ad3fd;

}function _0x33eb9e(_0x505c14){
throw _0x505c14;

}function _0x460452(_0x1fbe76,_0x1a0a55,_0x40180f,_0x35fbdf){
var _0x4c53b6;
try{
_0x1fbe76&&_0xf0c964['isFunction'](_0x4c53b6=_0x1fbe76['promise'])?_0x4c53b6['call'](_0x1fbe76)['done'](_0x1a0a55)['fail'](_0x40180f):_0x1fbe76&&_0xf0c964['isFunction'](_0x4c53b6=_0x1fbe76['then'])?_0x4c53b6['call'](_0x1fbe76,_0x1a0a55,_0x40180f):_0x1a0a55['apply'](void 0x0,[_0x1fbe76]['slice'](_0x35fbdf));

}catch(_0x3acbd9){
_0x40180f['apply'](void 0x0,[_0x3acbd9]);

}
}function _0x1b6b33(){
_0x3cfe3a['removeEventListener']('DOMContentLoaded',_0x1b6b33),_0x4e07df['removeEventListener']('load',_0x1b6b33),_0xf0c964['ready']();

}function _0x3c70ae(){
this['expando']=_0xf0c964['expando']+_0x3c70ae['uid']++;

}function _0xe1cd24(_0x596f30,_0x1f3c85,_0x120857){
var _0x2fd268;
if(void 0x0===_0x120857&&0x1===_0x596f30['nodeType']){
if(_0x2fd268='data-'+_0x1f3c85['replace'](_0x249287,'-$&')['toLowerCase'](),_0x120857=_0x596f30['getAttribute'](_0x2fd268),'string'==typeof _0x120857){
try{
_0x120857='true'===_0x120857||'false'!==_0x120857&&('null'===_0x120857?null:_0x120857===+_0x120857+''?+_0x120857:_0x411608['test'](_0x120857)?JSON['parse'](_0x120857):_0x120857);

}catch(_0x457bbd){

}_0x17fd33['set'](_0x596f30,_0x1f3c85,_0x120857);

}else _0x120857=void 0x0;

}return _0x120857;

}function _0x30fbe0(_0x3bd48e,_0x3773a5,_0x320775,_0x5276a1){
var _0x4723,_0x248506=0x1,_0x418011=0x14,_0x5aa1cd=_0x5276a1?function(){
return _0x5276a1['cur']();

}:function(){
return _0xf0c964['css'](_0x3bd48e,_0x3773a5,'');

},_0x59ed8c=_0x5aa1cd(),_0x591aff=_0x320775&&_0x320775[0x3]||(_0xf0c964['cssNumber'][_0x3773a5]?'':'px'),_0x20915f=(_0xf0c964['cssNumber'][_0x3773a5]||'px'!==_0x591aff&&+_0x59ed8c)&&_0x1fd570['exec'](_0xf0c964['css'](_0x3bd48e,_0x3773a5));
if(_0x20915f&&_0x20915f[0x3]!==_0x591aff){
_0x591aff=_0x591aff||_0x20915f[0x3],_0x320775=_0x320775||[],_0x20915f=+_0x59ed8c||0x1;
do _0x248506=_0x248506||'.5',_0x20915f/=_0x248506,_0xf0c964['style'](_0x3bd48e,_0x3773a5,_0x20915f+_0x591aff);
while(_0x248506!==(_0x248506=_0x5aa1cd()/_0x59ed8c)&&0x1!==_0x248506&&--_0x418011);

}return _0x320775&&(_0x20915f=+_0x20915f||+_0x59ed8c||0x0,_0x4723=_0x320775[0x1]?_0x20915f+(_0x320775[0x1]+0x1)*_0x320775[0x2]:+_0x320775[0x2],_0x5276a1&&(_0x5276a1['unit']=_0x591aff,_0x5276a1['start']=_0x20915f,_0x5276a1['end']=_0x4723)),_0x4723;

}function _0x52c72c(_0x55995f,_0x49fb14){
for(var _0x27f9c0,_0x53de5a,_0x377cbb=[],_0x5861da=0x0,_0x41f6f8=_0x55995f['length'];
_0x5861da<_0x41f6f8;
_0x5861da++)if(_0x53de5a=_0x55995f[_0x5861da],_0x53de5a['style']){
if(_0x27f9c0=_0x53de5a['style']['display'],_0x49fb14){
if('none'===_0x27f9c0&&(_0x377cbb[_0x5861da]=_0x43c837['get'](_0x53de5a,'display')||null,_0x377cbb[_0x5861da]||(_0x53de5a['style']['display']='')),''===_0x53de5a['style']['display']&&_0x299be6(_0x53de5a)){
_0x27f9c0=_0x377cbb;
var _0x38ac5b=_0x5861da,_0x54d993,_0x318c13=void 0x0;
_0x54d993=_0x53de5a['ownerDocument'];
var _0x1936ea=_0x53de5a['nodeName'];
_0x54d993=(_0x53de5a=_0x300fd6[_0x1936ea])?_0x53de5a:(_0x318c13=_0x54d993['body']['appendChild'](_0x54d993['createElement'](_0x1936ea)),_0x53de5a=_0xf0c964['css'](_0x318c13,'display'),_0x318c13['parentNode']['removeChild'](_0x318c13),'none'===_0x53de5a&&(_0x53de5a='block'),_0x300fd6[_0x1936ea]=_0x53de5a,_0x53de5a),_0x27f9c0[_0x38ac5b]=_0x54d993;

}
}else'none'!==_0x27f9c0&&(_0x377cbb[_0x5861da]='none',_0x43c837['set'](_0x53de5a,'display',_0x27f9c0));

}for(_0x5861da=0x0;
_0x5861da<_0x41f6f8;
_0x5861da++)null!=_0x377cbb[_0x5861da]&&(_0x55995f[_0x5861da]['style']['display']=_0x377cbb[_0x5861da]);
return _0x55995f;

}function _0x108f71(_0x4386d7,_0xc1153){
var _0x31c47f;
return _0x31c47f='undefined'!=typeof _0x4386d7['getElementsByTagName']?_0x4386d7['getElementsByTagName'](_0xc1153||'*'):'undefined'!=typeof _0x4386d7['querySelectorAll']?_0x4386d7['querySelectorAll'](_0xc1153||'*'):[],void 0x0===_0xc1153||_0xc1153&&_0x5b9aac(_0x4386d7,_0xc1153)?_0xf0c964['merge']([_0x4386d7],_0x31c47f):_0x31c47f;

}function _0x3a4dd6(_0xf05bd6,_0x5a3685){
for(var _0x1252e4=0x0,_0x2aa3e1=_0xf05bd6['length'];
_0x1252e4<_0x2aa3e1;
_0x1252e4++)_0x43c837['set'](_0xf05bd6[_0x1252e4],'globalEval',!_0x5a3685||_0x43c837['get'](_0x5a3685[_0x1252e4],'globalEval'));

}function _0x283310(_0x20605c,_0x4d516e,_0x499cfd,_0x1a8ef7,_0x47b068){
for(var _0x3d7be9,_0x30b054,_0xd3a5a2,_0x10980a,_0x283cb6=_0x4d516e['createDocumentFragment'](),_0x45b89b=[],_0x3bdcbd=0x0,_0x1f8a4c=_0x20605c['length'];
_0x3bdcbd<_0x1f8a4c;
_0x3bdcbd++)if(_0x3d7be9=_0x20605c[_0x3bdcbd],_0x3d7be9||0x0===_0x3d7be9){
if('object'===_0xf0c964['type'](_0x3d7be9))_0xf0c964['merge'](_0x45b89b,_0x3d7be9['nodeType']?[_0x3d7be9]:_0x3d7be9);
else{
if(_0x4f5744['test'](_0x3d7be9)){
_0x30b054=_0x30b054||_0x283cb6['appendChild'](_0x4d516e['createElement']('div')),_0xd3a5a2=(_0x49a570['exec'](_0x3d7be9)||['',''])[0x1]['toLowerCase'](),_0xd3a5a2=_0x1be74e[_0xd3a5a2]||_0x1be74e['_default'],_0x30b054['innerHTML']=_0xd3a5a2[0x1]+_0xf0c964['htmlPrefilter'](_0x3d7be9)+_0xd3a5a2[0x2];
for(_0xd3a5a2=_0xd3a5a2[0x0];
_0xd3a5a2--;
)_0x30b054=_0x30b054['lastChild'];
_0xf0c964['merge'](_0x45b89b,_0x30b054['childNodes']),_0x30b054=_0x283cb6['firstChild'],_0x30b054['textContent']='';

}else _0x45b89b['push'](_0x4d516e['createTextNode'](_0x3d7be9));

}
}_0x283cb6['textContent']='';
for(_0x3bdcbd=0x0;
_0x3d7be9=_0x45b89b[_0x3bdcbd++];
)if(_0x1a8ef7&&-0x1<_0xf0c964['inArray'](_0x3d7be9,_0x1a8ef7))_0x47b068&&_0x47b068['push'](_0x3d7be9);
else{
if(_0x10980a=_0xf0c964['contains'](_0x3d7be9['ownerDocument'],_0x3d7be9),_0x30b054=_0x108f71(_0x283cb6['appendChild'](_0x3d7be9),'script'),_0x10980a&&_0x3a4dd6(_0x30b054),_0x499cfd){
for(_0xd3a5a2=0x0;
_0x3d7be9=_0x30b054[_0xd3a5a2++];
)_0x1daf4f['test'](_0x3d7be9['type']||'')&&_0x499cfd['push'](_0x3d7be9);

}
}return _0x283cb6;

}function _0x4da280(){
return!0x0;

}function _0x316cf9(){
return!0x1;

}function _0x30a3e4(){
try{
return _0x3cfe3a['activeElement'];

}catch(_0x5cffd9){

}
}function _0x4bad01(_0x4eef37,_0x1fd153,_0x5b00a3,_0x4a1c3c,_0x379800,_0x19efbb){
var _0x2fb202,_0x5772dd;
if('object'==typeof _0x1fd153){
'string'!=typeof _0x5b00a3&&(_0x4a1c3c=_0x4a1c3c||_0x5b00a3,_0x5b00a3=void 0x0);
for(_0x5772dd in _0x1fd153)_0x4bad01(_0x4eef37,_0x5772dd,_0x5b00a3,_0x4a1c3c,_0x1fd153[_0x5772dd],_0x19efbb);
return _0x4eef37;

}if(null==_0x4a1c3c&&null==_0x379800?(_0x379800=_0x5b00a3,_0x4a1c3c=_0x5b00a3=void 0x0):null==_0x379800&&('string'==typeof _0x5b00a3?(_0x379800=_0x4a1c3c,_0x4a1c3c=void 0x0):(_0x379800=_0x4a1c3c,_0x4a1c3c=_0x5b00a3,_0x5b00a3=void 0x0)),!0x1===_0x379800)_0x379800=_0x316cf9;
else{
if(!_0x379800)return _0x4eef37;

}return 0x1===_0x19efbb&&(_0x2fb202=_0x379800,_0x379800=function(_0x56d123){
return _0xf0c964()['off'](_0x56d123),_0x2fb202['apply'](this,arguments);

},_0x379800['guid']=_0x2fb202['guid']||(_0x2fb202['guid']=_0xf0c964['guid']++)),_0x4eef37['each'](function(){
_0xf0c964['event']['add'](this,_0x1fd153,_0x379800,_0x4a1c3c,_0x5b00a3);

});

}function _0x255e9d(_0x599e3f,_0x3a1c3e){
return _0x5b9aac(_0x599e3f,'table')&&_0x5b9aac(0xb!==_0x3a1c3e['nodeType']?_0x3a1c3e:_0x3a1c3e['firstChild'],'tr')?_0xf0c964('>tbody',_0x599e3f)[0x0]||_0x599e3f:_0x599e3f;

}function _0x2a7237(_0x5bbdf0){
return _0x5bbdf0['type']=(null!==_0x5bbdf0['getAttribute']('type'))+'/'+_0x5bbdf0['type'],_0x5bbdf0;

}function _0x277935(_0x56de95){
var _0x28f5e1=_0xc06992['exec'](_0x56de95['type']);
return _0x28f5e1?_0x56de95['type']=_0x28f5e1[0x1]:_0x56de95['removeAttribute']('type'),_0x56de95;

}function _0x157204(_0x59824b,_0x1eb871){
var _0xff4a29,_0x84f0f0,_0x53b8f3,_0x42f4fd,_0x217e51,_0x31892a;
if(0x1===_0x1eb871['nodeType']){
if(_0x43c837['hasData'](_0x59824b)&&(_0xff4a29=_0x43c837['access'](_0x59824b),_0x84f0f0=_0x43c837['set'](_0x1eb871,_0xff4a29),_0x31892a=_0xff4a29['events']))for(_0x53b8f3 in(delete _0x84f0f0['handle'],_0x84f0f0['events']={

},_0x31892a)){
_0xff4a29=0x0;
for(_0x84f0f0=_0x31892a[_0x53b8f3]['length'];
_0xff4a29<_0x84f0f0;
_0xff4a29++)_0xf0c964['event']['add'](_0x1eb871,_0x53b8f3,_0x31892a[_0x53b8f3][_0xff4a29]);

}_0x17fd33['hasData'](_0x59824b)&&(_0x42f4fd=_0x17fd33['access'](_0x59824b),_0x217e51=_0xf0c964['extend']({

},_0x42f4fd),_0x17fd33['set'](_0x1eb871,_0x217e51));

}
}function _0x330e08(_0x1fbb39,_0x377d80,_0x18ebe1,_0x471ba1){
_0x377d80=_0x4c6810['apply']([],_0x377d80);
var _0xe4371b,_0x2ae804,_0x48970f,_0x5ce5dc,_0x168728=0x0,_0x15dcf1=_0x1fbb39['length'],_0x339915=_0x15dcf1-0x1,_0x5113aa=_0x377d80[0x0],_0x18c8ad=_0xf0c964['isFunction'](_0x5113aa);
if(_0x18c8ad||0x1<_0x15dcf1&&'string'==typeof _0x5113aa&&!_0x968faa['checkClone']&&_0x5e15ed['test'](_0x5113aa))return _0x1fbb39['each'](function(_0x63c422){
var _0x713789=_0x1fbb39['eq'](_0x63c422);
_0x18c8ad&&(_0x377d80[0x0]=_0x5113aa['call'](this,_0x63c422,_0x713789['html']())),_0x330e08(_0x713789,_0x377d80,_0x18ebe1,_0x471ba1);

});
if(_0x15dcf1&&(_0xe4371b=_0x283310(_0x377d80,_0x1fbb39[0x0]['ownerDocument'],!0x1,_0x1fbb39,_0x471ba1),_0x2ae804=_0xe4371b['firstChild'],0x1===_0xe4371b['childNodes']['length']&&(_0xe4371b=_0x2ae804),_0x2ae804||_0x471ba1)){
_0x2ae804=_0xf0c964['map'](_0x108f71(_0xe4371b,'script'),_0x2a7237);
for(_0x48970f=_0x2ae804['length'];
_0x168728<_0x15dcf1;
_0x168728++)_0x5ce5dc=_0xe4371b,_0x168728!==_0x339915&&(_0x5ce5dc=_0xf0c964['clone'](_0x5ce5dc,!0x0,!0x0),_0x48970f&&_0xf0c964['merge'](_0x2ae804,_0x108f71(_0x5ce5dc,'script'))),_0x18ebe1['call'](_0x1fbb39[_0x168728],_0x5ce5dc,_0x168728);
if(_0x48970f){
_0xe4371b=_0x2ae804[_0x2ae804['length']-0x1]['ownerDocument'],_0xf0c964['map'](_0x2ae804,_0x277935);
for(_0x168728=0x0;
_0x168728<_0x48970f;
_0x168728++)_0x5ce5dc=_0x2ae804[_0x168728],_0x1daf4f['test'](_0x5ce5dc['type']||'')&&!_0x43c837['access'](_0x5ce5dc,'globalEval')&&_0xf0c964['contains'](_0xe4371b,_0x5ce5dc)&&(_0x5ce5dc['src']?_0xf0c964['_evalUrl']&&_0xf0c964['_evalUrl'](_0x5ce5dc['src']):_0x2332e5(_0x5ce5dc['textContent']['replace'](_0x5321a0,''),_0xe4371b));

}
}return _0x1fbb39;

}function _0x44749f(_0x232a4d,_0x197118,_0x2cf901){
for(var _0x2ca2db=_0x197118?_0xf0c964['filter'](_0x197118,_0x232a4d):_0x232a4d,_0xe026b3=0x0;
null!=(_0x197118=_0x2ca2db[_0xe026b3]);
_0xe026b3++)_0x2cf901||0x1!==_0x197118['nodeType']||_0xf0c964['cleanData'](_0x108f71(_0x197118)),_0x197118['parentNode']&&(_0x2cf901&&_0xf0c964['contains'](_0x197118['ownerDocument'],_0x197118)&&_0x3a4dd6(_0x108f71(_0x197118,'script')),_0x197118['parentNode']['removeChild'](_0x197118));
return _0x232a4d;

}function _0x605e14(_0x58758f,_0x115318,_0x23eaa4){
var _0x1f64ef,_0x446114,_0x2eb1f4,_0x1e8bd1,_0x3365ac=_0x58758f['style'];
return _0x23eaa4=_0x23eaa4||_0x11fedd(_0x58758f),_0x23eaa4&&(_0x1e8bd1=_0x23eaa4['getPropertyValue'](_0x115318)||_0x23eaa4[_0x115318],''!==_0x1e8bd1||_0xf0c964['contains'](_0x58758f['ownerDocument'],_0x58758f)||(_0x1e8bd1=_0xf0c964['style'](_0x58758f,_0x115318)),!_0x968faa['pixelMarginRight']()&&_0x260116['test'](_0x1e8bd1)&&_0x3f4a81['test'](_0x115318)&&(_0x1f64ef=_0x3365ac['width'],_0x446114=_0x3365ac['minWidth'],_0x2eb1f4=_0x3365ac['maxWidth'],_0x3365ac['minWidth']=_0x3365ac['maxWidth']=_0x3365ac['width']=_0x1e8bd1,_0x1e8bd1=_0x23eaa4['width'],_0x3365ac['width']=_0x1f64ef,_0x3365ac['minWidth']=_0x446114,_0x3365ac['maxWidth']=_0x2eb1f4)),void 0x0!==_0x1e8bd1?_0x1e8bd1+'':_0x1e8bd1;

}function _0xc0a1d8(_0x1f2acf,_0x5776ce){
return{
'get':function(){
return _0x1f2acf()?void delete this['get']:(this['get']=_0x5776ce)['apply'](this,arguments);

}
};

}function _0x11333b(_0x555c86){
var _0x287836=_0xf0c964['cssProps'][_0x555c86];
if(!_0x287836){
var _0x287836=_0xf0c964['cssProps'],_0x412812;
_0xce9ff3:if(_0x412812=_0x555c86,!(_0x412812 in _0x135bac)){
for(var _0x591e93=_0x412812[0x0]['toUpperCase']()+_0x412812['slice'](0x1),_0x318bbc=_0x443705['length'];
_0x318bbc--;
)if(_0x412812=_0x443705[_0x318bbc]+_0x591e93,_0x412812 in _0x135bac)break _0xce9ff3;
_0x412812=void 0x0;

}_0x287836=_0x287836[_0x555c86]=_0x412812||_0x555c86;

}return _0x287836;

}function _0x2f0b75(_0x25e513,_0x318752,_0x491cb8){
return(_0x25e513=_0x1fd570['exec'](_0x318752))?Math['max'](0x0,_0x25e513[0x2]-(_0x491cb8||0x0))+(_0x25e513[0x3]||'px'):_0x318752;

}function _0x55d3b6(_0x5cb484,_0x38dec7,_0x273b16,_0x510f03,_0x600867){
var _0x34ed86=0x0;
for(_0x38dec7=_0x273b16===(_0x510f03?'border':'content')?0x4:'width'===_0x38dec7?0x1:0x0;
0x4>_0x38dec7;
_0x38dec7+=0x2)'margin'===_0x273b16&&(_0x34ed86+=_0xf0c964['css'](_0x5cb484,_0x273b16+_0x5db7f3[_0x38dec7],!0x0,_0x600867)),_0x510f03?('content'===_0x273b16&&(_0x34ed86-=_0xf0c964['css'](_0x5cb484,'padding'+_0x5db7f3[_0x38dec7],!0x0,_0x600867)),'margin'!==_0x273b16&&(_0x34ed86-=_0xf0c964['css'](_0x5cb484,'border'+_0x5db7f3[_0x38dec7]+'Width',!0x0,_0x600867))):(_0x34ed86+=_0xf0c964['css'](_0x5cb484,'padding'+_0x5db7f3[_0x38dec7],!0x0,_0x600867),'padding'!==_0x273b16&&(_0x34ed86+=_0xf0c964['css'](_0x5cb484,'border'+_0x5db7f3[_0x38dec7]+'Width',!0x0,_0x600867)));
return _0x34ed86;

}function _0x556d69(_0x39206e,_0x5217f9,_0x180226){
var _0x365822,_0x475769=_0x11fedd(_0x39206e),_0x495385=_0x605e14(_0x39206e,_0x5217f9,_0x475769),_0x29ad0c='border-box'===_0xf0c964['css'](_0x39206e,'boxSizing',!0x1,_0x475769);
return _0x260116['test'](_0x495385)?_0x495385:(_0x365822=_0x29ad0c&&(_0x968faa['boxSizingReliable']()||_0x495385===_0x39206e['style'][_0x5217f9]),'auto'===_0x495385&&(_0x495385=_0x39206e['offset'+_0x5217f9[0x0]['toUpperCase']()+_0x5217f9['slice'](0x1)]),_0x495385=parseFloat(_0x495385)||0x0,_0x495385+_0x55d3b6(_0x39206e,_0x5217f9,_0x180226||(_0x29ad0c?'border':'content'),_0x365822,_0x475769)+'px');

}function _0x3cf98f(_0x9eaa16,_0x233ed1,_0x1832b4,_0x27a8d3,_0x415331){
return new _0x3cf98f['prototype']['init'](_0x9eaa16,_0x233ed1,_0x1832b4,_0x27a8d3,_0x415331);

}function _0x2ba638(){
_0x4003d0&&(!0x1===_0x3cfe3a['hidden']&&_0x4e07df['requestAnimationFrame']?_0x4e07df['requestAnimationFrame'](_0x2ba638):_0x4e07df['setTimeout'](_0x2ba638,_0xf0c964['fx']['interval']),_0xf0c964['fx']['tick']());

}function _0x2cde48(){
return _0x4e07df['setTimeout'](function(){
_0x214486=void 0x0;

}),_0x214486=_0xf0c964['now']();

}function _0x15aa29(_0x4f5bf2,_0x3cdc68){
var _0x333ea4,_0x130815=0x0,_0x2d4b3c={
'height':_0x4f5bf2
};
for(_0x3cdc68=_0x3cdc68?0x1:0x0;
0x4>_0x130815;
_0x130815+=0x2-_0x3cdc68)_0x333ea4=_0x5db7f3[_0x130815],_0x2d4b3c['margin'+_0x333ea4]=_0x2d4b3c['padding'+_0x333ea4]=_0x4f5bf2;
return _0x3cdc68&&(_0x2d4b3c['opacity']=_0x2d4b3c['width']=_0x4f5bf2),_0x2d4b3c;

}function _0x27c860(_0x2899e2,_0x524565,_0x29775b){
for(var _0x316731,_0x2ab4d2=(_0x5dd401['tweeners'][_0x524565]||[])['concat'](_0x5dd401['tweeners']['*']),_0x3cd533=0x0,_0x5323d2=_0x2ab4d2['length'];
_0x3cd533<_0x5323d2;
_0x3cd533++)if(_0x316731=_0x2ab4d2[_0x3cd533]['call'](_0x29775b,_0x524565,_0x2899e2))return _0x316731;

}function _0x5dd401(_0x391a3a,_0x347add,_0x49a6e3){
var _0x5c81e4,_0x3f6902,_0x36daff=0x0,_0x352816=_0x5dd401['prefilters']['length'],_0x2fcf65=_0xf0c964['Deferred']()['always'](function(){
delete _0x19eca6['elem'];

}),_0x19eca6=function(){
if(_0x3f6902)return!0x1;
for(var _0x240585=_0x214486||_0x2cde48(),_0x240585=Math['max'](0x0,_0x13687a['startTime']+_0x13687a['duration']-_0x240585),_0x5a889c=0x1-(_0x240585/_0x13687a['duration']||0x0),_0x49a92b=0x0,_0xa6fb39=_0x13687a['tweens']['length'];
_0x49a92b<_0xa6fb39;
_0x49a92b++)_0x13687a['tweens'][_0x49a92b]['run'](_0x5a889c);
return _0x2fcf65['notifyWith'](_0x391a3a,[_0x13687a,_0x5a889c,_0x240585]),0x1>_0x5a889c&&_0xa6fb39?_0x240585:(_0xa6fb39||_0x2fcf65['notifyWith'](_0x391a3a,[_0x13687a,0x1,0x0]),_0x2fcf65['resolveWith'](_0x391a3a,[_0x13687a]),!0x1);

},_0x13687a=_0x2fcf65['promise']({
'elem':_0x391a3a,'props':_0xf0c964['extend']({

},_0x347add),'opts':_0xf0c964['extend'](!0x0,{
'specialEasing':{

},'easing':_0xf0c964['easing']['_default']
},_0x49a6e3),'originalProperties':_0x347add,'originalOptions':_0x49a6e3,'startTime':_0x214486||_0x2cde48(),'duration':_0x49a6e3['duration'],'tweens':[],'createTween':function(_0x2934f0,_0x5008d7){
var _0x16c61e=_0xf0c964['Tween'](_0x391a3a,_0x13687a['opts'],_0x2934f0,_0x5008d7,_0x13687a['opts']['specialEasing'][_0x2934f0]||_0x13687a['opts']['easing']);
return _0x13687a['tweens']['push'](_0x16c61e),_0x16c61e;

},'stop':function(_0xf21596){
var _0x53e559=0x0,_0x48ed3c=_0xf21596?_0x13687a['tweens']['length']:0x0;
if(_0x3f6902)return this;
for(_0x3f6902=!0x0;
_0x53e559<_0x48ed3c;
_0x53e559++)_0x13687a['tweens'][_0x53e559]['run'](0x1);
return _0xf21596?(_0x2fcf65['notifyWith'](_0x391a3a,[_0x13687a,0x1,0x0]),_0x2fcf65['resolveWith'](_0x391a3a,[_0x13687a,_0xf21596])):_0x2fcf65['rejectWith'](_0x391a3a,[_0x13687a,_0xf21596]),this;

}
});
_0x347add=_0x13687a['props'],_0x49a6e3=_0x13687a['opts']['specialEasing'];
var _0x25544a,_0x88ad2c,_0x1ac27e,_0x180444;
for(_0x5c81e4 in _0x347add)if(_0x25544a=_0xf0c964['camelCase'](_0x5c81e4),_0x88ad2c=_0x49a6e3[_0x25544a],_0x1ac27e=_0x347add[_0x5c81e4],Array['isArray'](_0x1ac27e)&&(_0x88ad2c=_0x1ac27e[0x1],_0x1ac27e=_0x347add[_0x5c81e4]=_0x1ac27e[0x0]),_0x5c81e4!==_0x25544a&&(_0x347add[_0x25544a]=_0x1ac27e,delete _0x347add[_0x5c81e4]),_0x180444=_0xf0c964['cssHooks'][_0x25544a],_0x180444&&'expand'in _0x180444){
for(_0x5c81e4 in(_0x1ac27e=_0x180444['expand'](_0x1ac27e),delete _0x347add[_0x25544a],_0x1ac27e))_0x5c81e4 in _0x347add||(_0x347add[_0x5c81e4]=_0x1ac27e[_0x5c81e4],_0x49a6e3[_0x5c81e4]=_0x88ad2c);

}else _0x49a6e3[_0x25544a]=_0x88ad2c;
for(;
_0x36daff<_0x352816;
_0x36daff++)if(_0x5c81e4=_0x5dd401['prefilters'][_0x36daff]['call'](_0x13687a,_0x391a3a,_0x347add,_0x13687a['opts']))return _0xf0c964['isFunction'](_0x5c81e4['stop'])&&(_0xf0c964['_queueHooks'](_0x13687a['elem'],_0x13687a['opts']['queue'])['stop']=_0xf0c964['proxy'](_0x5c81e4['stop'],_0x5c81e4)),_0x5c81e4;
return _0xf0c964['map'](_0x347add,_0x27c860,_0x13687a),_0xf0c964['isFunction'](_0x13687a['opts']['start'])&&_0x13687a['opts']['start']['call'](_0x391a3a,_0x13687a),_0x13687a['progress'](_0x13687a['opts']['progress'])['done'](_0x13687a['opts']['done'],_0x13687a['opts']['complete'])['fail'](_0x13687a['opts']['fail'])['always'](_0x13687a['opts']['always']),_0xf0c964['fx']['timer'](_0xf0c964['extend'](_0x19eca6,{
'elem':_0x391a3a,'anim':_0x13687a,'queue':_0x13687a['opts']['queue']
})),_0x13687a;

}function _0x294f9f(_0x7aa560){
return(_0x7aa560['match'](_0x4f1e1a)||[])['join']('\x20');

}function _0x290bd5(_0x576905){
return _0x576905['getAttribute']&&_0x576905['getAttribute']('class')||'';

}function _0x17a28b(_0x11c2e2,_0x453fc6,_0x514749,_0x5453ac){
var _0xdbbd4d;
if(Array['isArray'](_0x453fc6))_0xf0c964['each'](_0x453fc6,function(_0x275f74,_0x22f199){
_0x514749||_0x106807['test'](_0x11c2e2)?_0x5453ac(_0x11c2e2,_0x22f199):_0x17a28b(_0x11c2e2+'['+('object'==typeof _0x22f199&&null!=_0x22f199?_0x275f74:'')+']',_0x22f199,_0x514749,_0x5453ac);

});
else{
if(_0x514749||'object'!==_0xf0c964['type'](_0x453fc6))_0x5453ac(_0x11c2e2,_0x453fc6);
else{
for(_0xdbbd4d in _0x453fc6)_0x17a28b(_0x11c2e2+'['+_0xdbbd4d+']',_0x453fc6[_0xdbbd4d],_0x514749,_0x5453ac);

}
}
}function _0x3e0551(_0x3ceea3){
return function(_0x4dc99d,_0x4d5030){
'string'!=typeof _0x4dc99d&&(_0x4d5030=_0x4dc99d,_0x4dc99d='*');
var _0x5f28b6,_0x1e3e28=0x0,_0x3d8351=_0x4dc99d['toLowerCase']()['match'](_0x4f1e1a)||[];
if(_0xf0c964['isFunction'](_0x4d5030)){
for(;
_0x5f28b6=_0x3d8351[_0x1e3e28++];
)'+'===_0x5f28b6[0x0]?(_0x5f28b6=_0x5f28b6['slice'](0x1)||'*',(_0x3ceea3[_0x5f28b6]=_0x3ceea3[_0x5f28b6]||[])['unshift'](_0x4d5030)):(_0x3ceea3[_0x5f28b6]=_0x3ceea3[_0x5f28b6]||[])['push'](_0x4d5030);

}
};

}function _0x59b2aa(_0x4bc804,_0x4c0732,_0x43c049,_0x11d427){
function _0x3b742d(_0x46bc1a){
var _0x5a2187;
return _0x25d859[_0x46bc1a]=!0x0,_0xf0c964['each'](_0x4bc804[_0x46bc1a]||[],function(_0x1dbf20,_0x1893f9){
var _0xcd15a1=_0x1893f9(_0x4c0732,_0x43c049,_0x11d427);
return'string'!=typeof _0xcd15a1||_0x489b90||_0x25d859[_0xcd15a1]?_0x489b90?!(_0x5a2187=_0xcd15a1):void 0x0:(_0x4c0732['dataTypes']['unshift'](_0xcd15a1),_0x3b742d(_0xcd15a1),!0x1);

}),_0x5a2187;

}var _0x25d859={

},_0x489b90=_0x4bc804===_0x847a5;
return _0x3b742d(_0x4c0732['dataTypes'][0x0])||!_0x25d859['*']&&_0x3b742d('*');

}function _0x54aaf9(_0x2c248f,_0x1701b3){
var _0x3641de,_0x212bc0,_0x3d66f0=_0xf0c964['ajaxSettings']['flatOptions']||{

};
for(_0x3641de in _0x1701b3)void 0x0!==_0x1701b3[_0x3641de]&&((_0x3d66f0[_0x3641de]?_0x2c248f:_0x212bc0||(_0x212bc0={

}))[_0x3641de]=_0x1701b3[_0x3641de]);
return _0x212bc0&&_0xf0c964['extend'](!0x0,_0x2c248f,_0x212bc0),_0x2c248f;

}var _0x15492b=[],_0x3cfe3a=_0x4e07df['document'],_0x4da657=Object['getPrototypeOf'],_0x3139c1=_0x15492b['slice'],_0x4c6810=_0x15492b['concat'],_0x469137=_0x15492b['push'],_0x120c6b=_0x15492b['indexOf'],_0x54fe3c={

},_0x2d8431=_0x54fe3c['toString'],_0x26b7ea=_0x54fe3c['hasOwnProperty'],_0x3f6376=_0x26b7ea['toString'],_0x113de7=_0x3f6376['call'](Object),_0x968faa={

},_0xf0c964=function(_0x3023f4,_0x2e3bc5){
return new _0xf0c964['fn']['init'](_0x3023f4,_0x2e3bc5);

},_0xbd637d=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1cad52=/^-ms-/,_0x5111e7=/-([a-z])/g,_0x5a5681=function(_0x2cf49a,_0x3c1f37){
return _0x3c1f37['toUpperCase']();

};
_0xf0c964['fn']=_0xf0c964['prototype']={
'jquery':'3.2.1','constructor':_0xf0c964,'length':0x0,'toArray':function(){
return _0x3139c1['call'](this);

},'get':function(_0x2690ea){
return null==_0x2690ea?_0x3139c1['call'](this):0x0>_0x2690ea?this[_0x2690ea+this['length']]:this[_0x2690ea];

},'pushStack':function(_0x29d7f0){
return _0x29d7f0=_0xf0c964['merge'](this['constructor'](),_0x29d7f0),(_0x29d7f0['prevObject']=this,_0x29d7f0);

},'each':function(_0xbd534c){
return _0xf0c964['each'](this,_0xbd534c);

},'map':function(_0x2a9a41){
return this['pushStack'](_0xf0c964['map'](this,function(_0xa4661f,_0x6b7067){
return _0x2a9a41['call'](_0xa4661f,_0x6b7067,_0xa4661f);

}));

},'slice':function(){
return this['pushStack'](_0x3139c1['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3c402c){
var _0x47ca72=this['length'];
return _0x3c402c=+_0x3c402c+(0x0>_0x3c402c?_0x47ca72:0x0),this['pushStack'](0x0<=_0x3c402c&&_0x3c402c<_0x47ca72?[this[_0x3c402c]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x469137,'sort':_0x15492b['sort'],'splice':_0x15492b['splice']
},_0xf0c964['extend']=_0xf0c964['fn']['extend']=function(){
var _0x3318c0,_0x267226,_0x1ff024,_0x382374,_0x368257,_0xdd6e7f,_0x51a36a=arguments[0x0]||{

},_0x52f79f=0x1,_0x3a929f=arguments['length'],_0x218c95=!0x1;
'boolean'==typeof _0x51a36a&&(_0x218c95=_0x51a36a,_0x51a36a=arguments[_0x52f79f]||{

},_0x52f79f++),'object'==typeof _0x51a36a||_0xf0c964['isFunction'](_0x51a36a)||(_0x51a36a={

});
for(_0x52f79f===_0x3a929f&&(_0x51a36a=this,_0x52f79f--);
_0x52f79f<_0x3a929f;
_0x52f79f++)if(null!=(_0x3318c0=arguments[_0x52f79f])){
for(_0x267226 in _0x3318c0)_0x1ff024=_0x51a36a[_0x267226],_0x382374=_0x3318c0[_0x267226],_0x51a36a!==_0x382374&&(_0x218c95&&_0x382374&&(_0xf0c964['isPlainObject'](_0x382374)||(_0x368257=Array['isArray'](_0x382374)))?(_0x368257?(_0x368257=!0x1,_0xdd6e7f=_0x1ff024&&Array['isArray'](_0x1ff024)?_0x1ff024:[]):_0xdd6e7f=_0x1ff024&&_0xf0c964['isPlainObject'](_0x1ff024)?_0x1ff024:{

},_0x51a36a[_0x267226]=_0xf0c964['extend'](_0x218c95,_0xdd6e7f,_0x382374)):void 0x0!==_0x382374&&(_0x51a36a[_0x267226]=_0x382374));

}return _0x51a36a;

},_0xf0c964['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x15c8ca){
throw Error(_0x15c8ca);

},'noop':function(){

},'isFunction':function(_0xf4812){
return'function'===_0xf0c964['type'](_0xf4812);

},'isWindow':function(_0x17d9f8){
return null!=_0x17d9f8&&_0x17d9f8===_0x17d9f8['window'];

},'isNumeric':function(_0x3c8795){
var _0x242e10=_0xf0c964['type'](_0x3c8795);
return('number'===_0x242e10||'string'===_0x242e10)&&!isNaN(_0x3c8795-parseFloat(_0x3c8795));

},'isPlainObject':function(_0x3e691f){
var _0x103d67,_0x5cc63e;
return!(!_0x3e691f||'[object\x20Object]'!==_0x2d8431['call'](_0x3e691f))&&(!(_0x103d67=_0x4da657(_0x3e691f))||(_0x5cc63e=_0x26b7ea['call'](_0x103d67,'constructor')&&_0x103d67['constructor'],'function'==typeof _0x5cc63e&&_0x3f6376['call'](_0x5cc63e)===_0x113de7));

},'isEmptyObject':function(_0x3f4e7f){
for(var _0x14f2bd in _0x3f4e7f)return!0x1;
return!0x0;

},'type':function(_0x1fe353){
return null==_0x1fe353?_0x1fe353+'':'object'==typeof _0x1fe353||'function'==typeof _0x1fe353?_0x54fe3c[_0x2d8431['call'](_0x1fe353)]||'object':typeof _0x1fe353;

},'globalEval':function(_0x1b6ab7){
_0x2332e5(_0x1b6ab7);

},'camelCase':function(_0x32deb5){
return _0x32deb5['replace'](_0x1cad52,'ms-')['replace'](_0x5111e7,_0x5a5681);

},'each':function(_0xde0a66,_0x30deab){
var _0x265712,_0x9b3a85=0x0;
if(_0x402352(_0xde0a66)){
for(_0x265712=_0xde0a66['length'];
_0x9b3a85<_0x265712&&!0x1!==_0x30deab['call'](_0xde0a66[_0x9b3a85],_0x9b3a85,_0xde0a66[_0x9b3a85]);
_0x9b3a85++);

}else{
for(_0x9b3a85 in _0xde0a66)if(!0x1===_0x30deab['call'](_0xde0a66[_0x9b3a85],_0x9b3a85,_0xde0a66[_0x9b3a85]))break;

}return _0xde0a66;

},'trim':function(_0x41dcb1){
return null==_0x41dcb1?'':(_0x41dcb1+'')['replace'](_0xbd637d,'');

},'makeArray':function(_0x2f198d,_0x1e0a32){
var _0x36c37d=_0x1e0a32||[];
return null!=_0x2f198d&&(_0x402352(Object(_0x2f198d))?_0xf0c964['merge'](_0x36c37d,'string'==typeof _0x2f198d?[_0x2f198d]:_0x2f198d):_0x469137['call'](_0x36c37d,_0x2f198d)),_0x36c37d;

},'inArray':function(_0x524f59,_0x1cfd00,_0x298361){
return null==_0x1cfd00?-0x1:_0x120c6b['call'](_0x1cfd00,_0x524f59,_0x298361);

},'merge':function(_0x57daf1,_0x19a84c){
for(var _0x76da6e=+_0x19a84c['length'],_0x335b5c=0x0,_0x92596d=_0x57daf1['length'];
_0x335b5c<_0x76da6e;
_0x335b5c++)_0x57daf1[_0x92596d++]=_0x19a84c[_0x335b5c];
return _0x57daf1['length']=_0x92596d,_0x57daf1;

},'grep':function(_0x38942f,_0x3662ba,_0x2ee8a1){
for(var _0x136ec0=[],_0x47e2e7=0x0,_0x2d6adb=_0x38942f['length'],_0x4e8bca=!_0x2ee8a1;
_0x47e2e7<_0x2d6adb;
_0x47e2e7++)_0x2ee8a1=!_0x3662ba(_0x38942f[_0x47e2e7],_0x47e2e7),_0x2ee8a1!==_0x4e8bca&&_0x136ec0['push'](_0x38942f[_0x47e2e7]);
return _0x136ec0;

},'map':function(_0x1385e9,_0x46ca24,_0x5ee30f){
var _0x4d670c,_0x114fab,_0x458ebc=0x0,_0x1c4b0c=[];
if(_0x402352(_0x1385e9)){
for(_0x4d670c=_0x1385e9['length'];
_0x458ebc<_0x4d670c;
_0x458ebc++)_0x114fab=_0x46ca24(_0x1385e9[_0x458ebc],_0x458ebc,_0x5ee30f),null!=_0x114fab&&_0x1c4b0c['push'](_0x114fab);

}else{
for(_0x458ebc in _0x1385e9)_0x114fab=_0x46ca24(_0x1385e9[_0x458ebc],_0x458ebc,_0x5ee30f),null!=_0x114fab&&_0x1c4b0c['push'](_0x114fab);

}return _0x4c6810['apply']([],_0x1c4b0c);

},'guid':0x1,'proxy':function(_0x1e9595,_0x3cb017){
var _0x501c7e,_0x2e2665,_0x259562;
if('string'==typeof _0x3cb017&&(_0x501c7e=_0x1e9595[_0x3cb017],_0x3cb017=_0x1e9595,_0x1e9595=_0x501c7e),_0xf0c964['isFunction'](_0x1e9595))return _0x2e2665=_0x3139c1['call'](arguments,0x2),_0x259562=function(){
return _0x1e9595['apply'](_0x3cb017||this,_0x2e2665['concat'](_0x3139c1['call'](arguments)));

},_0x259562['guid']=_0x1e9595['guid']=_0x1e9595['guid']||_0xf0c964['guid']++,_0x259562;

},'now':Date['now'],'support':_0x968faa
}),'function'==typeof Symbol&&(_0xf0c964['fn'][Symbol['iterator']]=_0x15492b[Symbol['iterator']]),_0xf0c964['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5170db,_0x419e8a){
_0x54fe3c['[object\x20'+_0x419e8a+']']=_0x419e8a['toLowerCase']();

});
var _0x11979c,_0x26cd95=_0x4e07df,_0xc6c05a=function(_0x4def5d,_0x2141d4,_0x56795d,_0x2c6075){
var _0x5ab217,_0x5bf5b6,_0x447982,_0x156e13,_0xf8dc82,_0x1125f0=_0x2141d4&&_0x2141d4['ownerDocument'],_0x644121=_0x2141d4?_0x2141d4['nodeType']:0x9;
if(_0x56795d=_0x56795d||[],'string'!=typeof _0x4def5d||!_0x4def5d||0x1!==_0x644121&&0x9!==_0x644121&&0xb!==_0x644121)return _0x56795d;
if(!_0x2c6075&&((_0x2141d4?_0x2141d4['ownerDocument']||_0x2141d4:_0x168bd9)!==_0x3a3001&&_0x30f391(_0x2141d4),_0x2141d4=_0x2141d4||_0x3a3001,_0x3979f0)){
if(0xb!==_0x644121&&(_0x156e13=_0x13410c['exec'](_0x4def5d))){
if(_0x5ab217=_0x156e13[0x1]){
if(0x9===_0x644121){
if(!(_0x5bf5b6=_0x2141d4['getElementById'](_0x5ab217)))return _0x56795d;
if(_0x5bf5b6['id']===_0x5ab217)return _0x56795d['push'](_0x5bf5b6),_0x56795d;

}else{
if(_0x1125f0&&(_0x5bf5b6=_0x1125f0['getElementById'](_0x5ab217))&&_0x13f97f(_0x2141d4,_0x5bf5b6)&&_0x5bf5b6['id']===_0x5ab217)return _0x56795d['push'](_0x5bf5b6),_0x56795d;

}
}else{
if(_0x156e13[0x2])return _0x2124b9['apply'](_0x56795d,_0x2141d4['getElementsByTagName'](_0x4def5d)),_0x56795d;
if((_0x5ab217=_0x156e13[0x3])&&_0x53a673['getElementsByClassName']&&_0x2141d4['getElementsByClassName'])return _0x2124b9['apply'](_0x56795d,_0x2141d4['getElementsByClassName'](_0x5ab217)),_0x56795d;

}
}if(_0x53a673['qsa']&&!_0x3a1d52[_0x4def5d+'\x20']&&(!_0xc811b3||!_0xc811b3['test'](_0x4def5d))){
if(0x1!==_0x644121)_0x1125f0=_0x2141d4,_0xf8dc82=_0x4def5d;
else{
if('object'!==_0x2141d4['nodeName']['toLowerCase']()){
(_0x447982=_0x2141d4['getAttribute']('id'))?_0x447982=_0x447982['replace'](_0x1d9c53,_0x511d81):_0x2141d4['setAttribute']('id',_0x447982=_0x150e11),_0x5bf5b6=_0x3255b4(_0x4def5d);
for(_0x5ab217=_0x5bf5b6['length'];
_0x5ab217--;
)_0x5bf5b6[_0x5ab217]='#'+_0x447982+'\x20'+_0x13aaca(_0x5bf5b6[_0x5ab217]);
_0xf8dc82=_0x5bf5b6['join'](','),_0x1125f0=_0xb5fff2['test'](_0x4def5d)&&_0x53757c(_0x2141d4['parentNode'])||_0x2141d4;

}
}if(_0xf8dc82)try{
return _0x2124b9['apply'](_0x56795d,_0x1125f0['querySelectorAll'](_0xf8dc82)),_0x56795d;

}catch(_0x58c958){

}finally{
_0x447982===_0x150e11&&_0x2141d4['removeAttribute']('id');

}
}
}return _0x5e2c0e(_0x4def5d['replace'](_0x143feb,'$1'),_0x2141d4,_0x56795d,_0x2c6075);

},_0x5d6dfd=function(){
function _0x551c46(_0x579dd5,_0x55a5ee){
return _0x1ef5af['push'](_0x579dd5+'\x20')>_0x532502['cacheLength']&&delete _0x551c46[_0x1ef5af['shift']()],_0x551c46[_0x579dd5+'\x20']=_0x55a5ee;

}var _0x1ef5af=[];
return _0x551c46;

},_0x3d697b=function(_0x307ac2){
return _0x307ac2[_0x150e11]=!0x0,_0x307ac2;

},_0x4701bd=function(_0x249dca){
var _0x234f31=_0x3a3001['createElement']('fieldset');
try{
return!!_0x249dca(_0x234f31);

}catch(_0xf2c485){
return!0x1;

}finally{
_0x234f31['parentNode']&&_0x234f31['parentNode']['removeChild'](_0x234f31);

}
},_0x556f45=function(_0x3b2cd5,_0x2edcf0){
for(var _0x286ac3=_0x3b2cd5['split']('|'),_0x613754=_0x286ac3['length'];
_0x613754--;
)_0x532502['attrHandle'][_0x286ac3[_0x613754]]=_0x2edcf0;

},_0x182745=function(_0x34e86f,_0x1de04d){
var _0x31778e=_0x1de04d&&_0x34e86f,_0x115513=_0x31778e&&0x1===_0x34e86f['nodeType']&&0x1===_0x1de04d['nodeType']&&_0x34e86f['sourceIndex']-_0x1de04d['sourceIndex'];
if(_0x115513)return _0x115513;
if(_0x31778e){
for(;
_0x31778e=_0x31778e['nextSibling'];
)if(_0x31778e===_0x1de04d)return-0x1;

}return _0x34e86f?0x1:-0x1;

},_0xb9b0c9=function(_0x539a07){
return function(_0x5a517b){
return'input'===_0x5a517b['nodeName']['toLowerCase']()&&_0x5a517b['type']===_0x539a07;

};

},_0x58a418=function(_0x3b491c){
return function(_0x291232){
var _0x4039d3=_0x291232['nodeName']['toLowerCase']();
return('input'===_0x4039d3||'button'===_0x4039d3)&&_0x291232['type']===_0x3b491c;

};

},_0x12a777=function(_0x2af75b){
return function(_0x2c2ed1){
return'form'in _0x2c2ed1?_0x2c2ed1['parentNode']&&!0x1===_0x2c2ed1['disabled']?'label'in _0x2c2ed1?'label'in _0x2c2ed1['parentNode']?_0x2c2ed1['parentNode']['disabled']===_0x2af75b:_0x2c2ed1['disabled']===_0x2af75b:_0x2c2ed1['isDisabled']===_0x2af75b||_0x2c2ed1['isDisabled']!==!_0x2af75b&&_0x57e701(_0x2c2ed1)===_0x2af75b:_0x2c2ed1['disabled']===_0x2af75b:'label'in _0x2c2ed1&&_0x2c2ed1['disabled']===_0x2af75b;

};

},_0x384110=function(_0x2037d7){
return _0x3d697b(function(_0x5a9a20){
return _0x5a9a20=+_0x5a9a20,_0x3d697b(function(_0x349ff0,_0x8a7054){
for(var _0xb9563b,_0x1d642a=_0x2037d7([],_0x349ff0['length'],_0x5a9a20),_0x4645af=_0x1d642a['length'];
_0x4645af--;
)_0x349ff0[_0xb9563b=_0x1d642a[_0x4645af]]&&(_0x349ff0[_0xb9563b]=!(_0x8a7054[_0xb9563b]=_0x349ff0[_0xb9563b]));

});

});

},_0x53757c=function(_0xd89e52){
return _0xd89e52&&'undefined'!=typeof _0xd89e52['getElementsByTagName']&&_0xd89e52;

},_0x421784=function(){

},_0x13aaca=function(_0x26c68f){
for(var _0x154366=0x0,_0x1e4bda=_0x26c68f['length'],_0x58b5e3='';
_0x154366<_0x1e4bda;
_0x154366++)_0x58b5e3+=_0x26c68f[_0x154366]['value'];
return _0x58b5e3;

},_0x2b252d=function(_0x528ff2,_0x605a38,_0x3a405a){
var _0x1c2ef0=_0x605a38['dir'],_0x20faa7=_0x605a38['next'],_0x4876e1=_0x20faa7||_0x1c2ef0,_0x4a61ba=_0x3a405a&&'parentNode'===_0x4876e1,_0x5ac351=_0x366e53++;
return _0x605a38['first']?function(_0x263c5f,_0x98139b,_0x2ed346){
for(;
_0x263c5f=_0x263c5f[_0x1c2ef0];
)if(0x1===_0x263c5f['nodeType']||_0x4a61ba)return _0x528ff2(_0x263c5f,_0x98139b,_0x2ed346);
return!0x1;

}:function(_0x1d96c2,_0x1789fe,_0x26e407){
var _0x1d87bd,_0x416aae,_0x3c2422,_0x36536f=[_0x3ec399,_0x5ac351];
if(_0x26e407)for(;
_0x1d96c2=_0x1d96c2[_0x1c2ef0];
){
if((0x1===_0x1d96c2['nodeType']||_0x4a61ba)&&_0x528ff2(_0x1d96c2,_0x1789fe,_0x26e407))return!0x0;

}else{
for(;
_0x1d96c2=_0x1d96c2[_0x1c2ef0];
)if(0x1===_0x1d96c2['nodeType']||_0x4a61ba){
if(_0x3c2422=_0x1d96c2[_0x150e11]||(_0x1d96c2[_0x150e11]={

}),_0x416aae=_0x3c2422[_0x1d96c2['uniqueID']]||(_0x3c2422[_0x1d96c2['uniqueID']]={

}),_0x20faa7&&_0x20faa7===_0x1d96c2['nodeName']['toLowerCase']())_0x1d96c2=_0x1d96c2[_0x1c2ef0]||_0x1d96c2;
else{
if((_0x1d87bd=_0x416aae[_0x4876e1])&&_0x1d87bd[0x0]===_0x3ec399&&_0x1d87bd[0x1]===_0x5ac351)return _0x36536f[0x2]=_0x1d87bd[0x2];
if(_0x416aae[_0x4876e1]=_0x36536f,_0x36536f[0x2]=_0x528ff2(_0x1d96c2,_0x1789fe,_0x26e407))return!0x0;

}
}
}return!0x1;

};

},_0x2a71cd=function(_0x3b8d5f){
return 0x1<_0x3b8d5f['length']?function(_0x106825,_0x1c1416,_0x19cb47){
for(var _0x101844=_0x3b8d5f['length'];
_0x101844--;
)if(!_0x3b8d5f[_0x101844](_0x106825,_0x1c1416,_0x19cb47))return!0x1;
return!0x0;

}:_0x3b8d5f[0x0];

},_0x32ec41=function(_0x3488f4,_0xb3da50,_0x4d7fa8,_0x115b64,_0x152df3){
for(var _0x31f219,_0x47c749=[],_0x435f66=0x0,_0x49eb5f=_0x3488f4['length'],_0x49825a=null!=_0xb3da50;
_0x435f66<_0x49eb5f;
_0x435f66++)(_0x31f219=_0x3488f4[_0x435f66])&&(_0x4d7fa8&&!_0x4d7fa8(_0x31f219,_0x115b64,_0x152df3)||(_0x47c749['push'](_0x31f219),_0x49825a&&_0xb3da50['push'](_0x435f66)));
return _0x47c749;

},_0x4fb938=function(_0x1b07e9,_0xec15b8,_0x552ca2,_0x436d07,_0x2feb93,_0x3598ce){
return _0x436d07&&!_0x436d07[_0x150e11]&&(_0x436d07=_0x4fb938(_0x436d07)),_0x2feb93&&!_0x2feb93[_0x150e11]&&(_0x2feb93=_0x4fb938(_0x2feb93,_0x3598ce)),_0x3d697b(function(_0x50302c,_0x20e5d9,_0x4f7f17,_0x589017){
var _0x13dddc,_0x207a60,_0x33a87a=[],_0x7d6326=[],_0x6b393c=_0x20e5d9['length'],_0x2351fe;
if(!(_0x2351fe=_0x50302c)){
_0x2351fe=_0xec15b8||'*';
for(var _0xe5ded9=_0x4f7f17['nodeType']?[_0x4f7f17]:_0x4f7f17,_0xa7668e=[],_0xc2923=0x0,_0x37df93=_0xe5ded9['length'];
_0xc2923<_0x37df93;
_0xc2923++)_0xc6c05a(_0x2351fe,_0xe5ded9[_0xc2923],_0xa7668e);
_0x2351fe=_0xa7668e;

}_0x2351fe=!_0x1b07e9||!_0x50302c&&_0xec15b8?_0x2351fe:_0x32ec41(_0x2351fe,_0x33a87a,_0x1b07e9,_0x4f7f17,_0x589017),_0xe5ded9=_0x552ca2?_0x2feb93||(_0x50302c?_0x1b07e9:_0x6b393c||_0x436d07)?[]:_0x20e5d9:_0x2351fe;
if(_0x552ca2&&_0x552ca2(_0x2351fe,_0xe5ded9,_0x4f7f17,_0x589017),_0x436d07){
_0x13dddc=_0x32ec41(_0xe5ded9,_0x7d6326),_0x436d07(_0x13dddc,[],_0x4f7f17,_0x589017);
for(_0x4f7f17=_0x13dddc['length'];
_0x4f7f17--;
)(_0x207a60=_0x13dddc[_0x4f7f17])&&(_0xe5ded9[_0x7d6326[_0x4f7f17]]=!(_0x2351fe[_0x7d6326[_0x4f7f17]]=_0x207a60));

}if(_0x50302c){
if(_0x2feb93||_0x1b07e9){
if(_0x2feb93){
_0x13dddc=[];
for(_0x4f7f17=_0xe5ded9['length'];
_0x4f7f17--;
)(_0x207a60=_0xe5ded9[_0x4f7f17])&&_0x13dddc['push'](_0x2351fe[_0x4f7f17]=_0x207a60);
_0x2feb93(null,_0xe5ded9=[],_0x13dddc,_0x589017);

}for(_0x4f7f17=_0xe5ded9['length'];
_0x4f7f17--;
)(_0x207a60=_0xe5ded9[_0x4f7f17])&&-0x1<(_0x13dddc=_0x2feb93?_0x117494(_0x50302c,_0x207a60):_0x33a87a[_0x4f7f17])&&(_0x50302c[_0x13dddc]=!(_0x20e5d9[_0x13dddc]=_0x207a60));

}
}else _0xe5ded9=_0x32ec41(_0xe5ded9===_0x20e5d9?_0xe5ded9['splice'](_0x6b393c,_0xe5ded9['length']):_0xe5ded9),_0x2feb93?_0x2feb93(null,_0x20e5d9,_0xe5ded9,_0x589017):_0x2124b9['apply'](_0x20e5d9,_0xe5ded9);

});

},_0x38d907=function(_0x58b3cb){
var _0x4a1ae4,_0x1a2012,_0x152e20,_0x5f0173=_0x58b3cb['length'],_0x29fbd5=_0x532502['relative'][_0x58b3cb[0x0]['type']];
_0x1a2012=_0x29fbd5||_0x532502['relative']['\x20'];
for(var _0x7aeb12=_0x29fbd5?0x1:0x0,_0x3ecc26=_0x2b252d(function(_0xad4a23){
return _0xad4a23===_0x4a1ae4;

},_0x1a2012,!0x0),_0xb93741=_0x2b252d(function(_0x5891ec){
return-0x1<_0x117494(_0x4a1ae4,_0x5891ec);

},_0x1a2012,!0x0),_0x727c77=[function(_0x3a4cd3,_0x6d338d,_0x4a0041){
return _0x3a4cd3=!_0x29fbd5&&(_0x4a0041||_0x6d338d!==_0x2f03dc)||((_0x4a1ae4=_0x6d338d)['nodeType']?_0x3ecc26(_0x3a4cd3,_0x6d338d,_0x4a0041):_0xb93741(_0x3a4cd3,_0x6d338d,_0x4a0041)),(_0x4a1ae4=null,_0x3a4cd3);

}];
_0x7aeb12<_0x5f0173;
_0x7aeb12++)if(_0x1a2012=_0x532502['relative'][_0x58b3cb[_0x7aeb12]['type']])_0x727c77=[_0x2b252d(_0x2a71cd(_0x727c77),_0x1a2012)];
else{
if(_0x1a2012=_0x532502['filter'][_0x58b3cb[_0x7aeb12]['type']]['apply'](null,_0x58b3cb[_0x7aeb12]['matches']),_0x1a2012[_0x150e11]){
for(_0x152e20=++_0x7aeb12;
_0x152e20<_0x5f0173&&!_0x532502['relative'][_0x58b3cb[_0x152e20]['type']];
_0x152e20++);
return _0x4fb938(0x1<_0x7aeb12&&_0x2a71cd(_0x727c77),0x1<_0x7aeb12&&_0x13aaca(_0x58b3cb['slice'](0x0,_0x7aeb12-0x1)['concat']({
'value':'\x20'===_0x58b3cb[_0x7aeb12-0x2]['type']?'*':''
}))['replace'](_0x143feb,'$1'),_0x1a2012,_0x7aeb12<_0x152e20&&_0x38d907(_0x58b3cb['slice'](_0x7aeb12,_0x152e20)),_0x152e20<_0x5f0173&&_0x38d907(_0x58b3cb=_0x58b3cb['slice'](_0x152e20)),_0x152e20<_0x5f0173&&_0x13aaca(_0x58b3cb));

}_0x727c77['push'](_0x1a2012);

}return _0x2a71cd(_0x727c77);

},_0x9da351,_0x53a673,_0x532502,_0x3b8640,_0x551e4a,_0x3255b4,_0x2e9267,_0x5e2c0e,_0x2f03dc,_0x2bc9eb,_0x5ef450,_0x30f391,_0x3a3001,_0x290870,_0x3979f0,_0xc811b3,_0x485d0e,_0x3366b0,_0x13f97f,_0x150e11='sizzle'+0x1*new Date(),_0x168bd9=_0x26cd95['document'],_0x3ec399=0x0,_0x366e53=0x0,_0x5dad88=_0x5d6dfd(),_0x28c12b=_0x5d6dfd(),_0x3a1d52=_0x5d6dfd(),_0x3aa276=function(_0x271cee,_0x4a7530){
return _0x271cee===_0x4a7530&&(_0x5ef450=!0x0),0x0;

},_0x373268={

}['hasOwnProperty'],_0x51909d=[],_0x48a173=_0x51909d['pop'],_0x2b88ec=_0x51909d['push'],_0x2124b9=_0x51909d['push'],_0x151716=_0x51909d['slice'],_0x117494=function(_0x41f5e6,_0x44f104){
for(var _0x5189ea=0x0,_0x4900ec=_0x41f5e6['length'];
_0x5189ea<_0x4900ec;
_0x5189ea++)if(_0x41f5e6[_0x5189ea]===_0x44f104)return _0x5189ea;
return-0x1;

},_0x181d4a=/[\x20\t\r\n\f]+/g,_0x143feb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x391525=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x2995a6=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5e148b=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x520abe=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x1b180b=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x4fb82a={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x335c0c=/^(?:input|select|textarea|button)$/i,_0xfa1ce5=/^h\d$/i,_0xa7bb6e=/^[^{
]+\{
\s*\[native \w/,_0x13410c=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0xb5fff2=/[+~]/,_0x27c21c=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3f5513=function(_0x590814,_0x339f4c,_0x53f332){
return _0x590814='0x'+_0x339f4c-0x10000,_0x590814!==_0x590814||_0x53f332?_0x339f4c:0x0>_0x590814?String['fromCharCode'](_0x590814+0x10000):String['fromCharCode'](_0x590814>>0xa|0xd800,0x3ff&_0x590814|0xdc00);

},_0x1d9c53=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x511d81=function(_0x2d53e6,_0x92e8c2){
return _0x92e8c2?'\x00'===_0x2d53e6?'�':_0x2d53e6['slice'](0x0,-0x1)+'\x5c'+_0x2d53e6['charCodeAt'](_0x2d53e6['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x2d53e6;

},_0x356f40=function(){
_0x30f391();

},_0x57e701=_0x2b252d(function(_0x113c69){
return!0x0===_0x113c69['disabled']&&('form'in _0x113c69||'label'in _0x113c69);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x2124b9['apply'](_0x51909d=_0x151716['call'](_0x168bd9['childNodes']),_0x168bd9['childNodes']),_0x51909d[_0x168bd9['childNodes']['length']]['nodeType'];

}catch(_0x2191d0){
_0x2124b9={
'apply':_0x51909d['length']?function(_0x44bbb4,_0x541b7b){
_0x2b88ec['apply'](_0x44bbb4,_0x151716['call'](_0x541b7b));

}:function(_0x30a5cf,_0x3bbe1c){
for(var _0x7109e0=_0x30a5cf['length'],_0xe97bf5=0x0;
_0x30a5cf[_0x7109e0++]=_0x3bbe1c[_0xe97bf5++];
);
_0x30a5cf['length']=_0x7109e0-0x1;

}
};

}_0x53a673=_0xc6c05a['support']={

},_0x551e4a=_0xc6c05a['isXML']=function(_0x2853d6){
return _0x2853d6=_0x2853d6&&(_0x2853d6['ownerDocument']||_0x2853d6)['documentElement'],!!_0x2853d6&&'HTML'!==_0x2853d6['nodeName'];

},_0x30f391=_0xc6c05a['setDocument']=function(_0x1b7630){
var _0x48dd2c,_0x5667ab;
return _0x1b7630=_0x1b7630?_0x1b7630['ownerDocument']||_0x1b7630:_0x168bd9,_0x1b7630!==_0x3a3001&&0x9===_0x1b7630['nodeType']&&_0x1b7630['documentElement']?(_0x3a3001=_0x1b7630,_0x290870=_0x3a3001['documentElement'],_0x3979f0=!_0x551e4a(_0x3a3001),_0x168bd9!==_0x3a3001&&(_0x5667ab=_0x3a3001['defaultView'])&&_0x5667ab['top']!==_0x5667ab&&(_0x5667ab['addEventListener']?_0x5667ab['addEventListener']('unload',_0x356f40,!0x1):_0x5667ab['attachEvent']&&_0x5667ab['attachEvent']('onunload',_0x356f40)),_0x53a673['attributes']=_0x4701bd(function(_0x517f2a){
return _0x517f2a['className']='i',!_0x517f2a['getAttribute']('className');

}),_0x53a673['getElementsByTagName']=_0x4701bd(function(_0x376205){
return _0x376205['appendChild'](_0x3a3001['createComment']('')),!_0x376205['getElementsByTagName']('*')['length'];

}),_0x53a673['getElementsByClassName']=_0xa7bb6e['test'](_0x3a3001['getElementsByClassName']),_0x53a673['getById']=_0x4701bd(function(_0xb0dfd3){
return _0x290870['appendChild'](_0xb0dfd3)['id']=_0x150e11,!_0x3a3001['getElementsByName']||!_0x3a3001['getElementsByName'](_0x150e11)['length'];

}),_0x53a673['getById']?(_0x532502['filter']['ID']=function(_0x32fb51){
var _0x3c3bed=_0x32fb51['replace'](_0x27c21c,_0x3f5513);
return function(_0x22e8f6){
return _0x22e8f6['getAttribute']('id')===_0x3c3bed;

};

},_0x532502['find']['ID']=function(_0x31c7e6,_0x1f5f00){
if('undefined'!=typeof _0x1f5f00['getElementById']&&_0x3979f0){
var _0x319c47=_0x1f5f00['getElementById'](_0x31c7e6);
return _0x319c47?[_0x319c47]:[];

}
}):(_0x532502['filter']['ID']=function(_0x3dd8ab){
var _0x3713ec=_0x3dd8ab['replace'](_0x27c21c,_0x3f5513);
return function(_0x37f926){
return(_0x37f926='undefined'!=typeof _0x37f926['getAttributeNode']&&_0x37f926['getAttributeNode']('id'))&&_0x37f926['value']===_0x3713ec;

};

},_0x532502['find']['ID']=function(_0x50f1ce,_0x1b5feb){
if('undefined'!=typeof _0x1b5feb['getElementById']&&_0x3979f0){
var _0x36ced7,_0x5c0a90,_0x218fd6,_0x318a68=_0x1b5feb['getElementById'](_0x50f1ce);
if(_0x318a68){
if(_0x36ced7=_0x318a68['getAttributeNode']('id'),_0x36ced7&&_0x36ced7['value']===_0x50f1ce)return[_0x318a68];
_0x218fd6=_0x1b5feb['getElementsByName'](_0x50f1ce);
for(_0x5c0a90=0x0;
_0x318a68=_0x218fd6[_0x5c0a90++];
)if(_0x36ced7=_0x318a68['getAttributeNode']('id'),_0x36ced7&&_0x36ced7['value']===_0x50f1ce)return[_0x318a68];

}return[];

}
}),_0x532502['find']['TAG']=_0x53a673['getElementsByTagName']?function(_0x2bb971,_0xd39106){
return'undefined'!=typeof _0xd39106['getElementsByTagName']?_0xd39106['getElementsByTagName'](_0x2bb971):_0x53a673['qsa']?_0xd39106['querySelectorAll'](_0x2bb971):void 0x0;

}:function(_0x557ccf,_0x3cfbd1){
var _0x1a5dff,_0x56af0b=[],_0x174aa8=0x0,_0x21ed90=_0x3cfbd1['getElementsByTagName'](_0x557ccf);
if('*'===_0x557ccf){
for(;
_0x1a5dff=_0x21ed90[_0x174aa8++];
)0x1===_0x1a5dff['nodeType']&&_0x56af0b['push'](_0x1a5dff);
return _0x56af0b;

}return _0x21ed90;

},_0x532502['find']['CLASS']=_0x53a673['getElementsByClassName']&&function(_0x12b729,_0x5ec60f){
if('undefined'!=typeof _0x5ec60f['getElementsByClassName']&&_0x3979f0)return _0x5ec60f['getElementsByClassName'](_0x12b729);

},_0x485d0e=[],_0xc811b3=[],(_0x53a673['qsa']=_0xa7bb6e['test'](_0x3a3001['querySelectorAll']))&&(_0x4701bd(function(_0x52c535){
_0x290870['appendChild'](_0x52c535)['innerHTML']='<a\x20id=\x27'+_0x150e11+'\x27></a><select\x20id=\x27'+_0x150e11+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x52c535['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0xc811b3['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x52c535['querySelectorAll']('[selected]')['length']||_0xc811b3['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x52c535['querySelectorAll']('[id~='+_0x150e11+'-]')['length']||_0xc811b3['push']('~='),_0x52c535['querySelectorAll'](':checked')['length']||_0xc811b3['push'](':checked'),_0x52c535['querySelectorAll']('a#'+_0x150e11+'+*')['length']||_0xc811b3['push']('.#.+[+~]');

}),_0x4701bd(function(_0x363eec){
_0x363eec['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x23c55c=_0x3a3001['createElement']('input');
_0x23c55c['setAttribute']('type','hidden'),_0x363eec['appendChild'](_0x23c55c)['setAttribute']('name','D'),_0x363eec['querySelectorAll']('[name=d]')['length']&&_0xc811b3['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x363eec['querySelectorAll'](':enabled')['length']&&_0xc811b3['push'](':enabled',':disabled'),_0x290870['appendChild'](_0x363eec)['disabled']=!0x0,0x2!==_0x363eec['querySelectorAll'](':disabled')['length']&&_0xc811b3['push'](':enabled',':disabled'),_0x363eec['querySelectorAll']('*,:x'),_0xc811b3['push'](',.*:');

})),(_0x53a673['matchesSelector']=_0xa7bb6e['test'](_0x3366b0=_0x290870['matches']||_0x290870['webkitMatchesSelector']||_0x290870['mozMatchesSelector']||_0x290870['oMatchesSelector']||_0x290870['msMatchesSelector']))&&_0x4701bd(function(_0xdad8ad){
_0x53a673['disconnectedMatch']=_0x3366b0['call'](_0xdad8ad,'*'),_0x3366b0['call'](_0xdad8ad,'[s!=\x27\x27]:x'),_0x485d0e['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0xc811b3=_0xc811b3['length']&&RegExp(_0xc811b3['join']('|')),_0x485d0e=_0x485d0e['length']&&RegExp(_0x485d0e['join']('|')),_0x48dd2c=_0xa7bb6e['test'](_0x290870['compareDocumentPosition']),_0x13f97f=_0x48dd2c||_0xa7bb6e['test'](_0x290870['contains'])?function(_0x53d823,_0x44f447){
var _0x9b931e=0x9===_0x53d823['nodeType']?_0x53d823['documentElement']:_0x53d823,_0x5b6e53=_0x44f447&&_0x44f447['parentNode'];
return _0x53d823===_0x5b6e53||!(!_0x5b6e53||0x1!==_0x5b6e53['nodeType']||!(_0x9b931e['contains']?_0x9b931e['contains'](_0x5b6e53):_0x53d823['compareDocumentPosition']&&0x10&_0x53d823['compareDocumentPosition'](_0x5b6e53)));

}:function(_0x4d4948,_0x507981){
if(_0x507981){
for(;
_0x507981=_0x507981['parentNode'];
)if(_0x507981===_0x4d4948)return!0x0;

}return!0x1;

},_0x3aa276=_0x48dd2c?function(_0x4d21d2,_0x3c2b37){
if(_0x4d21d2===_0x3c2b37)return _0x5ef450=!0x0,0x0;
var _0x433ca2=!_0x4d21d2['compareDocumentPosition']-!_0x3c2b37['compareDocumentPosition'];
return _0x433ca2?_0x433ca2:(_0x433ca2=(_0x4d21d2['ownerDocument']||_0x4d21d2)===(_0x3c2b37['ownerDocument']||_0x3c2b37)?_0x4d21d2['compareDocumentPosition'](_0x3c2b37):0x1,0x1&_0x433ca2||!_0x53a673['sortDetached']&&_0x3c2b37['compareDocumentPosition'](_0x4d21d2)===_0x433ca2?_0x4d21d2===_0x3a3001||_0x4d21d2['ownerDocument']===_0x168bd9&&_0x13f97f(_0x168bd9,_0x4d21d2)?-0x1:_0x3c2b37===_0x3a3001||_0x3c2b37['ownerDocument']===_0x168bd9&&_0x13f97f(_0x168bd9,_0x3c2b37)?0x1:_0x2bc9eb?_0x117494(_0x2bc9eb,_0x4d21d2)-_0x117494(_0x2bc9eb,_0x3c2b37):0x0:0x4&_0x433ca2?-0x1:0x1);

}:function(_0x182a47,_0x440eeb){
if(_0x182a47===_0x440eeb)return _0x5ef450=!0x0,0x0;
var _0x32dbd0,_0x342d5b=0x0;
_0x32dbd0=_0x182a47['parentNode'];
var _0x573155=_0x440eeb['parentNode'],_0x4178da=[_0x182a47],_0x272272=[_0x440eeb];
if(!_0x32dbd0||!_0x573155)return _0x182a47===_0x3a3001?-0x1:_0x440eeb===_0x3a3001?0x1:_0x32dbd0?-0x1:_0x573155?0x1:_0x2bc9eb?_0x117494(_0x2bc9eb,_0x182a47)-_0x117494(_0x2bc9eb,_0x440eeb):0x0;
if(_0x32dbd0===_0x573155)return _0x182745(_0x182a47,_0x440eeb);
for(_0x32dbd0=_0x182a47;
_0x32dbd0=_0x32dbd0['parentNode'];
)_0x4178da['unshift'](_0x32dbd0);
for(_0x32dbd0=_0x440eeb;
_0x32dbd0=_0x32dbd0['parentNode'];
)_0x272272['unshift'](_0x32dbd0);
for(;
_0x4178da[_0x342d5b]===_0x272272[_0x342d5b];
)_0x342d5b++;
return _0x342d5b?_0x182745(_0x4178da[_0x342d5b],_0x272272[_0x342d5b]):_0x4178da[_0x342d5b]===_0x168bd9?-0x1:_0x272272[_0x342d5b]===_0x168bd9?0x1:0x0;

},_0x3a3001):_0x3a3001;

},_0xc6c05a['matches']=function(_0x53e4f1,_0x131fdd){
return _0xc6c05a(_0x53e4f1,null,null,_0x131fdd);

},_0xc6c05a['matchesSelector']=function(_0x46ddf1,_0x4479e2){
if((_0x46ddf1['ownerDocument']||_0x46ddf1)!==_0x3a3001&&_0x30f391(_0x46ddf1),_0x4479e2=_0x4479e2['replace'](_0x5e148b,'=\x27$1\x27]'),_0x53a673['matchesSelector']&&_0x3979f0&&!_0x3a1d52[_0x4479e2+'\x20']&&(!_0x485d0e||!_0x485d0e['test'](_0x4479e2))&&(!_0xc811b3||!_0xc811b3['test'](_0x4479e2)))try{
var _0x11e745=_0x3366b0['call'](_0x46ddf1,_0x4479e2);
if(_0x11e745||_0x53a673['disconnectedMatch']||_0x46ddf1['document']&&0xb!==_0x46ddf1['document']['nodeType'])return _0x11e745;

}catch(_0x363663){

}return 0x0<_0xc6c05a(_0x4479e2,_0x3a3001,null,[_0x46ddf1])['length'];

},_0xc6c05a['contains']=function(_0x46c948,_0x18f309){
return(_0x46c948['ownerDocument']||_0x46c948)!==_0x3a3001&&_0x30f391(_0x46c948),_0x13f97f(_0x46c948,_0x18f309);

},_0xc6c05a['attr']=function(_0x5521be,_0x35324e){
(_0x5521be['ownerDocument']||_0x5521be)!==_0x3a3001&&_0x30f391(_0x5521be);
var _0x5e1af7=_0x532502['attrHandle'][_0x35324e['toLowerCase']()],_0x5e1af7=_0x5e1af7&&_0x373268['call'](_0x532502['attrHandle'],_0x35324e['toLowerCase']())?_0x5e1af7(_0x5521be,_0x35324e,!_0x3979f0):void 0x0;
return void 0x0!==_0x5e1af7?_0x5e1af7:_0x53a673['attributes']||!_0x3979f0?_0x5521be['getAttribute'](_0x35324e):(_0x5e1af7=_0x5521be['getAttributeNode'](_0x35324e))&&_0x5e1af7['specified']?_0x5e1af7['value']:null;

},_0xc6c05a['escape']=function(_0x3265ab){
return(_0x3265ab+'')['replace'](_0x1d9c53,_0x511d81);

},_0xc6c05a['error']=function(_0x399ac3){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x399ac3);

},_0xc6c05a['uniqueSort']=function(_0x3ff741){
var _0x51e16d,_0x338c90=[],_0x229acc=0x0,_0x3bfb85=0x0;
if(_0x5ef450=!_0x53a673['detectDuplicates'],_0x2bc9eb=!_0x53a673['sortStable']&&_0x3ff741['slice'](0x0),_0x3ff741['sort'](_0x3aa276),_0x5ef450){
for(;
_0x51e16d=_0x3ff741[_0x3bfb85++];
)_0x51e16d===_0x3ff741[_0x3bfb85]&&(_0x229acc=_0x338c90['push'](_0x3bfb85));
for(;
_0x229acc--;
)_0x3ff741['splice'](_0x338c90[_0x229acc],0x1);

}return _0x2bc9eb=null,_0x3ff741;

},_0x3b8640=_0xc6c05a['getText']=function(_0x3fa4b3){
var _0x9a7a1a,_0x56153f='',_0x5de2a9=0x0;
if(_0x9a7a1a=_0x3fa4b3['nodeType']){
if(0x1===_0x9a7a1a||0x9===_0x9a7a1a||0xb===_0x9a7a1a){
if('string'==typeof _0x3fa4b3['textContent'])return _0x3fa4b3['textContent'];
for(_0x3fa4b3=_0x3fa4b3['firstChild'];
_0x3fa4b3;
_0x3fa4b3=_0x3fa4b3['nextSibling'])_0x56153f+=_0x3b8640(_0x3fa4b3);

}else{
if(0x3===_0x9a7a1a||0x4===_0x9a7a1a)return _0x3fa4b3['nodeValue'];

}
}else{
for(;
_0x9a7a1a=_0x3fa4b3[_0x5de2a9++];
)_0x56153f+=_0x3b8640(_0x9a7a1a);

}return _0x56153f;

},_0x532502=_0xc6c05a['selectors']={
'cacheLength':0x32,'createPseudo':_0x3d697b,'match':_0x4fb82a,'attrHandle':{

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
'ATTR':function(_0x4e5598){
return _0x4e5598[0x1]=_0x4e5598[0x1]['replace'](_0x27c21c,_0x3f5513),_0x4e5598[0x3]=(_0x4e5598[0x3]||_0x4e5598[0x4]||_0x4e5598[0x5]||'')['replace'](_0x27c21c,_0x3f5513),'~='===_0x4e5598[0x2]&&(_0x4e5598[0x3]='\x20'+_0x4e5598[0x3]+'\x20'),_0x4e5598['slice'](0x0,0x4);

},'CHILD':function(_0x22c314){
return _0x22c314[0x1]=_0x22c314[0x1]['toLowerCase'](),'nth'===_0x22c314[0x1]['slice'](0x0,0x3)?(_0x22c314[0x3]||_0xc6c05a['error'](_0x22c314[0x0]),_0x22c314[0x4]=+(_0x22c314[0x4]?_0x22c314[0x5]+(_0x22c314[0x6]||0x1):0x2*('even'===_0x22c314[0x3]||'odd'===_0x22c314[0x3])),_0x22c314[0x5]=+(_0x22c314[0x7]+_0x22c314[0x8]||'odd'===_0x22c314[0x3])):_0x22c314[0x3]&&_0xc6c05a['error'](_0x22c314[0x0]),_0x22c314;

},'PSEUDO':function(_0x4ee3a0){
var _0x2d46b0,_0x1739af=!_0x4ee3a0[0x6]&&_0x4ee3a0[0x2];
return _0x4fb82a['CHILD']['test'](_0x4ee3a0[0x0])?null:(_0x4ee3a0[0x3]?_0x4ee3a0[0x2]=_0x4ee3a0[0x4]||_0x4ee3a0[0x5]||'':_0x1739af&&_0x520abe['test'](_0x1739af)&&(_0x2d46b0=_0x3255b4(_0x1739af,!0x0))&&(_0x2d46b0=_0x1739af['indexOf'](')',_0x1739af['length']-_0x2d46b0)-_0x1739af['length'])&&(_0x4ee3a0[0x0]=_0x4ee3a0[0x0]['slice'](0x0,_0x2d46b0),_0x4ee3a0[0x2]=_0x1739af['slice'](0x0,_0x2d46b0)),_0x4ee3a0['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x3fcd63){
var _0x51748f=_0x3fcd63['replace'](_0x27c21c,_0x3f5513)['toLowerCase']();
return'*'===_0x3fcd63?function(){
return!0x0;

}:function(_0x2d6a5c){
return _0x2d6a5c['nodeName']&&_0x2d6a5c['nodeName']['toLowerCase']()===_0x51748f;

};

},'CLASS':function(_0x2a5ad7){
var _0x48fdd9=_0x5dad88[_0x2a5ad7+'\x20'];
return _0x48fdd9||(_0x48fdd9=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2a5ad7+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5dad88(_0x2a5ad7,function(_0x376dba){
return _0x48fdd9['test']('string'==typeof _0x376dba['className']&&_0x376dba['className']||'undefined'!=typeof _0x376dba['getAttribute']&&_0x376dba['getAttribute']('class')||'');

});

},'ATTR':function(_0x4f7baa,_0x2bc29c,_0xd0bcf8){
return function(_0x2ebbf4){
return _0x2ebbf4=_0xc6c05a['attr'](_0x2ebbf4,_0x4f7baa),null==_0x2ebbf4?'!='===_0x2bc29c:!_0x2bc29c||(_0x2ebbf4+='','='===_0x2bc29c?_0x2ebbf4===_0xd0bcf8:'!='===_0x2bc29c?_0x2ebbf4!==_0xd0bcf8:'^='===_0x2bc29c?_0xd0bcf8&&0x0===_0x2ebbf4['indexOf'](_0xd0bcf8):'*='===_0x2bc29c?_0xd0bcf8&&-0x1<_0x2ebbf4['indexOf'](_0xd0bcf8):'$='===_0x2bc29c?_0xd0bcf8&&_0x2ebbf4['slice'](-_0xd0bcf8['length'])===_0xd0bcf8:'~='===_0x2bc29c?-0x1<('\x20'+_0x2ebbf4['replace'](_0x181d4a,'\x20')+'\x20')['indexOf'](_0xd0bcf8):'|='===_0x2bc29c&&(_0x2ebbf4===_0xd0bcf8||_0x2ebbf4['slice'](0x0,_0xd0bcf8['length']+0x1)===_0xd0bcf8+'-'));

};

},'CHILD':function(_0x59f671,_0x21d7df,_0xb61c35,_0x40b77d,_0x24c188){
var _0xab966e='nth'!==_0x59f671['slice'](0x0,0x3),_0x2b1cdc='last'!==_0x59f671['slice'](-0x4),_0x4f69e1='of-type'===_0x21d7df;
return 0x1===_0x40b77d&&0x0===_0x24c188?function(_0x131ce2){
return!!_0x131ce2['parentNode'];

}:function(_0x1bf258,_0x4fd096,_0x136982){
var _0x23a7e2,_0x305ba2,_0x5a0253,_0x5b70dc,_0xd83c46,_0x42e0d2;
_0x4fd096=_0xab966e!==_0x2b1cdc?'nextSibling':'previousSibling';
var _0x9220be=_0x1bf258['parentNode'],_0x18a6a6=_0x4f69e1&&_0x1bf258['nodeName']['toLowerCase']();
_0x136982=!_0x136982&&!_0x4f69e1;
var _0x3b89c6=!0x1;
if(_0x9220be){
if(_0xab966e){
for(;
_0x4fd096;
){
for(_0x5b70dc=_0x1bf258;
_0x5b70dc=_0x5b70dc[_0x4fd096];
)if(_0x4f69e1?_0x5b70dc['nodeName']['toLowerCase']()===_0x18a6a6:0x1===_0x5b70dc['nodeType'])return!0x1;
_0x42e0d2=_0x4fd096='only'===_0x59f671&&!_0x42e0d2&&'nextSibling';

}return!0x0;

}if(_0x42e0d2=[_0x2b1cdc?_0x9220be['firstChild']:_0x9220be['lastChild']],_0x2b1cdc&&_0x136982){
_0x5b70dc=_0x9220be,_0x5a0253=_0x5b70dc[_0x150e11]||(_0x5b70dc[_0x150e11]={

}),_0x305ba2=_0x5a0253[_0x5b70dc['uniqueID']]||(_0x5a0253[_0x5b70dc['uniqueID']]={

}),_0x23a7e2=_0x305ba2[_0x59f671]||[],_0x3b89c6=(_0xd83c46=_0x23a7e2[0x0]===_0x3ec399&&_0x23a7e2[0x1])&&_0x23a7e2[0x2];
for(_0x5b70dc=_0xd83c46&&_0x9220be['childNodes'][_0xd83c46];
_0x5b70dc=++_0xd83c46&&_0x5b70dc&&_0x5b70dc[_0x4fd096]||(_0x3b89c6=_0xd83c46=0x0)||_0x42e0d2['pop']();
)if(0x1===_0x5b70dc['nodeType']&&++_0x3b89c6&&_0x5b70dc===_0x1bf258){
_0x305ba2[_0x59f671]=[_0x3ec399,_0xd83c46,_0x3b89c6];
break;

}
}else{
if(_0x136982&&(_0x5b70dc=_0x1bf258,_0x5a0253=_0x5b70dc[_0x150e11]||(_0x5b70dc[_0x150e11]={

}),_0x305ba2=_0x5a0253[_0x5b70dc['uniqueID']]||(_0x5a0253[_0x5b70dc['uniqueID']]={

}),_0x23a7e2=_0x305ba2[_0x59f671]||[],_0xd83c46=_0x23a7e2[0x0]===_0x3ec399&&_0x23a7e2[0x1],_0x3b89c6=_0xd83c46),!0x1===_0x3b89c6){
for(;
(_0x5b70dc=++_0xd83c46&&_0x5b70dc&&_0x5b70dc[_0x4fd096]||(_0x3b89c6=_0xd83c46=0x0)||_0x42e0d2['pop']())&&(!(_0x4f69e1?_0x5b70dc['nodeName']['toLowerCase']()===_0x18a6a6:0x1===_0x5b70dc['nodeType'])||!++_0x3b89c6||!(_0x136982&&(_0x5a0253=_0x5b70dc[_0x150e11]||(_0x5b70dc[_0x150e11]={

}),_0x305ba2=_0x5a0253[_0x5b70dc['uniqueID']]||(_0x5a0253[_0x5b70dc['uniqueID']]={

}),_0x305ba2[_0x59f671]=[_0x3ec399,_0x3b89c6]),_0x5b70dc===_0x1bf258));
);

}
}return _0x3b89c6-=_0x24c188,_0x3b89c6===_0x40b77d||0x0===_0x3b89c6%_0x40b77d&&0x0<=_0x3b89c6/_0x40b77d;

}
};

},'PSEUDO':function(_0x238a41,_0x5499da){
var _0xfb0429,_0x4788f2=_0x532502['pseudos'][_0x238a41]||_0x532502['setFilters'][_0x238a41['toLowerCase']()]||_0xc6c05a['error']('unsupported\x20pseudo:\x20'+_0x238a41);
return _0x4788f2[_0x150e11]?_0x4788f2(_0x5499da):0x1<_0x4788f2['length']?(_0xfb0429=[_0x238a41,_0x238a41,'',_0x5499da],_0x532502['setFilters']['hasOwnProperty'](_0x238a41['toLowerCase']())?_0x3d697b(function(_0x2395db,_0xcb3531){
for(var _0x37936b,_0x1d4180=_0x4788f2(_0x2395db,_0x5499da),_0x2eb553=_0x1d4180['length'];
_0x2eb553--;
)_0x37936b=_0x117494(_0x2395db,_0x1d4180[_0x2eb553]),_0x2395db[_0x37936b]=!(_0xcb3531[_0x37936b]=_0x1d4180[_0x2eb553]);

}):function(_0xd78706){
return _0x4788f2(_0xd78706,0x0,_0xfb0429);

}):_0x4788f2;

}
},'pseudos':{
'not':_0x3d697b(function(_0x36e7c8){
var _0x1eae10=[],_0x11cfde=[],_0x34b407=_0x2e9267(_0x36e7c8['replace'](_0x143feb,'$1'));
return _0x34b407[_0x150e11]?_0x3d697b(function(_0x29d329,_0x437e6b,_0x229b6b,_0x3a5557){
var _0x5a5543;
_0x229b6b=_0x34b407(_0x29d329,null,_0x3a5557,[]);
for(_0x3a5557=_0x29d329['length'];
_0x3a5557--;
)(_0x5a5543=_0x229b6b[_0x3a5557])&&(_0x29d329[_0x3a5557]=!(_0x437e6b[_0x3a5557]=_0x5a5543));

}):function(_0x45c993,_0x267969,_0x4500c3){
return _0x1eae10[0x0]=_0x45c993,_0x34b407(_0x1eae10,null,_0x4500c3,_0x11cfde),_0x1eae10[0x0]=null,!_0x11cfde['pop']();

};

}),'has':_0x3d697b(function(_0x42acfe){
return function(_0x462512){
return 0x0<_0xc6c05a(_0x42acfe,_0x462512)['length'];

};

}),'contains':_0x3d697b(function(_0x14d83e){
return _0x14d83e=_0x14d83e['replace'](_0x27c21c,_0x3f5513),function(_0x223b80){
return-0x1<(_0x223b80['textContent']||_0x223b80['innerText']||_0x3b8640(_0x223b80))['indexOf'](_0x14d83e);

};

}),'lang':_0x3d697b(function(_0x4d6ef1){
return _0x1b180b['test'](_0x4d6ef1||'')||_0xc6c05a['error']('unsupported\x20lang:\x20'+_0x4d6ef1),_0x4d6ef1=_0x4d6ef1['replace'](_0x27c21c,_0x3f5513)['toLowerCase'](),function(_0x34ba29){
var _0x43b39b;
do if(_0x43b39b=_0x3979f0?_0x34ba29['lang']:_0x34ba29['getAttribute']('xml:lang')||_0x34ba29['getAttribute']('lang'))return _0x43b39b=_0x43b39b['toLowerCase'](),_0x43b39b===_0x4d6ef1||0x0===_0x43b39b['indexOf'](_0x4d6ef1+'-');
while((_0x34ba29=_0x34ba29['parentNode'])&&0x1===_0x34ba29['nodeType']);
return!0x1;

};

}),'target':function(_0x166221){
var _0x483be3=_0x26cd95['location']&&_0x26cd95['location']['hash'];
return _0x483be3&&_0x483be3['slice'](0x1)===_0x166221['id'];

},'root':function(_0x5b503d){
return _0x5b503d===_0x290870;

},'focus':function(_0xb6b59){
return _0xb6b59===_0x3a3001['activeElement']&&(!_0x3a3001['hasFocus']||_0x3a3001['hasFocus']())&&!(!_0xb6b59['type']&&!_0xb6b59['href']&&!~_0xb6b59['tabIndex']);

},'enabled':_0x12a777(!0x1),'disabled':_0x12a777(!0x0),'checked':function(_0x3c279e){
var _0x582b4e=_0x3c279e['nodeName']['toLowerCase']();
return'input'===_0x582b4e&&!!_0x3c279e['checked']||'option'===_0x582b4e&&!!_0x3c279e['selected'];

},'selected':function(_0x1babb8){
return _0x1babb8['parentNode']&&_0x1babb8['parentNode']['selectedIndex'],!0x0===_0x1babb8['selected'];

},'empty':function(_0x2b8eb6){
for(_0x2b8eb6=_0x2b8eb6['firstChild'];
_0x2b8eb6;
_0x2b8eb6=_0x2b8eb6['nextSibling'])if(0x6>_0x2b8eb6['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x515aff){
return!_0x532502['pseudos']['empty'](_0x515aff);

},'header':function(_0x200c2a){
return _0xfa1ce5['test'](_0x200c2a['nodeName']);

},'input':function(_0x4512a6){
return _0x335c0c['test'](_0x4512a6['nodeName']);

},'button':function(_0x25d856){
var _0x66ca11=_0x25d856['nodeName']['toLowerCase']();
return'input'===_0x66ca11&&'button'===_0x25d856['type']||'button'===_0x66ca11;

},'text':function(_0x4e022e){
var _0x33915d;
return'input'===_0x4e022e['nodeName']['toLowerCase']()&&'text'===_0x4e022e['type']&&(null==(_0x33915d=_0x4e022e['getAttribute']('type'))||'text'===_0x33915d['toLowerCase']());

},'first':_0x384110(function(){
return[0x0];

}),'last':_0x384110(function(_0x4914d5,_0x25bd66){
return[_0x25bd66-0x1];

}),'eq':_0x384110(function(_0x253422,_0x2bb3e8,_0x4e5b10){
return[0x0>_0x4e5b10?_0x4e5b10+_0x2bb3e8:_0x4e5b10];

}),'even':_0x384110(function(_0x494d94,_0x56a069){
for(var _0x3877a0=0x0;
_0x3877a0<_0x56a069;
_0x3877a0+=0x2)_0x494d94['push'](_0x3877a0);
return _0x494d94;

}),'odd':_0x384110(function(_0x868a14,_0x28c664){
for(var _0x11a067=0x1;
_0x11a067<_0x28c664;
_0x11a067+=0x2)_0x868a14['push'](_0x11a067);
return _0x868a14;

}),'lt':_0x384110(function(_0x190610,_0x129cd6,_0x37829e){
for(_0x129cd6=0x0>_0x37829e?_0x37829e+_0x129cd6:_0x37829e;
0x0<=--_0x129cd6;
)_0x190610['push'](_0x129cd6);
return _0x190610;

}),'gt':_0x384110(function(_0x58b24c,_0x280315,_0x24c3d2){
for(_0x24c3d2=0x0>_0x24c3d2?_0x24c3d2+_0x280315:_0x24c3d2;
++_0x24c3d2<_0x280315;
)_0x58b24c['push'](_0x24c3d2);
return _0x58b24c;

})
}
},_0x532502['pseudos']['nth']=_0x532502['pseudos']['eq'];
for(_0x9da351 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x532502['pseudos'][_0x9da351]=_0xb9b0c9(_0x9da351);
for(_0x9da351 in{
'submit':!0x0,'reset':!0x0
})_0x532502['pseudos'][_0x9da351]=_0x58a418(_0x9da351);
_0x421784['prototype']=_0x532502['filters']=_0x532502['pseudos'],_0x532502['setFilters']=new _0x421784(),_0x3255b4=_0xc6c05a['tokenize']=function(_0xe7ef02,_0x239e32){
var _0x196615,_0x48afcd,_0x2655ca,_0x2cd32e,_0x3f868f,_0x363af3,_0x441a02;
if(_0x3f868f=_0x28c12b[_0xe7ef02+'\x20'])return _0x239e32?0x0:_0x3f868f['slice'](0x0);
_0x3f868f=_0xe7ef02,_0x363af3=[];
for(_0x441a02=_0x532502['preFilter'];
_0x3f868f;
){
_0x196615&&!(_0x48afcd=_0x391525['exec'](_0x3f868f))||(_0x48afcd&&(_0x3f868f=_0x3f868f['slice'](_0x48afcd[0x0]['length'])||_0x3f868f),_0x363af3['push'](_0x2655ca=[])),_0x196615=!0x1,(_0x48afcd=_0x2995a6['exec'](_0x3f868f))&&(_0x196615=_0x48afcd['shift'](),_0x2655ca['push']({
'value':_0x196615,'type':_0x48afcd[0x0]['replace'](_0x143feb,'\x20')
}),_0x3f868f=_0x3f868f['slice'](_0x196615['length']));
for(_0x2cd32e in _0x532502['filter'])!(_0x48afcd=_0x4fb82a[_0x2cd32e]['exec'](_0x3f868f))||_0x441a02[_0x2cd32e]&&!(_0x48afcd=_0x441a02[_0x2cd32e](_0x48afcd))||(_0x196615=_0x48afcd['shift'](),_0x2655ca['push']({
'value':_0x196615,'type':_0x2cd32e,'matches':_0x48afcd
}),_0x3f868f=_0x3f868f['slice'](_0x196615['length']));
if(!_0x196615)break;

}return _0x239e32?_0x3f868f['length']:_0x3f868f?_0xc6c05a['error'](_0xe7ef02):_0x28c12b(_0xe7ef02,_0x363af3)['slice'](0x0);

},_0x11979c=(_0x2e9267=_0xc6c05a['compile']=function(_0x78e32c,_0x3484e0){
var _0x17c228,_0xa2c328=[],_0x46cb53=[],_0x17927c=_0x3a1d52[_0x78e32c+'\x20'];
if(!_0x17927c){
_0x3484e0||(_0x3484e0=_0x3255b4(_0x78e32c));
for(_0x17c228=_0x3484e0['length'];
_0x17c228--;
)_0x17927c=_0x38d907(_0x3484e0[_0x17c228]),_0x17927c[_0x150e11]?_0xa2c328['push'](_0x17927c):_0x46cb53['push'](_0x17927c);
_0x17c228=_0x3a1d52;
var _0xd282be=0x0<_0xa2c328['length'],_0x5edeaa=0x0<_0x46cb53['length'],_0x17927c=function(_0x56d0e4,_0x96f551,_0x1cfc08,_0x563513,_0x3cb4fd){
var _0x2a07cd,_0x52c953,_0x4c469a,_0x45a477=0x0,_0x4fd820='0',_0x56b8bb=_0x56d0e4&&[],_0x425255=[],_0xa59b3=_0x2f03dc,_0x5f2925=_0x56d0e4||_0x5edeaa&&_0x532502['find']['TAG']('*',_0x3cb4fd),_0x2ad545=_0x3ec399+=null==_0xa59b3?0x1:Math['random']()||0.1,_0x5d4511=_0x5f2925['length'];
for(_0x3cb4fd&&(_0x2f03dc=_0x96f551===_0x3a3001||_0x96f551||_0x3cb4fd);
_0x4fd820!==_0x5d4511&&null!=(_0x2a07cd=_0x5f2925[_0x4fd820]);
_0x4fd820++){
if(_0x5edeaa&&_0x2a07cd){
_0x52c953=0x0;
for(_0x96f551||_0x2a07cd['ownerDocument']===_0x3a3001||(_0x30f391(_0x2a07cd),_0x1cfc08=!_0x3979f0);
_0x4c469a=_0x46cb53[_0x52c953++];
)if(_0x4c469a(_0x2a07cd,_0x96f551||_0x3a3001,_0x1cfc08)){
_0x563513['push'](_0x2a07cd);
break;

}_0x3cb4fd&&(_0x3ec399=_0x2ad545);

}_0xd282be&&((_0x2a07cd=!_0x4c469a&&_0x2a07cd)&&_0x45a477--,_0x56d0e4&&_0x56b8bb['push'](_0x2a07cd));

}if(_0x45a477+=_0x4fd820,_0xd282be&&_0x4fd820!==_0x45a477){
for(_0x52c953=0x0;
_0x4c469a=_0xa2c328[_0x52c953++];
)_0x4c469a(_0x56b8bb,_0x425255,_0x96f551,_0x1cfc08);
if(_0x56d0e4){
if(0x0<_0x45a477){
for(;
_0x4fd820--;
)_0x56b8bb[_0x4fd820]||_0x425255[_0x4fd820]||(_0x425255[_0x4fd820]=_0x48a173['call'](_0x563513));

}_0x425255=_0x32ec41(_0x425255);

}_0x2124b9['apply'](_0x563513,_0x425255),_0x3cb4fd&&!_0x56d0e4&&0x0<_0x425255['length']&&0x1<_0x45a477+_0xa2c328['length']&&_0xc6c05a['uniqueSort'](_0x563513);

}return _0x3cb4fd&&(_0x3ec399=_0x2ad545,_0x2f03dc=_0xa59b3),_0x56b8bb;

},_0x17927c=_0xd282be?_0x3d697b(_0x17927c):_0x17927c,_0x17927c=_0x17c228(_0x78e32c,_0x17927c);
_0x17927c['selector']=_0x78e32c;

}return _0x17927c;

},_0x5e2c0e=_0xc6c05a['select']=function(_0x21016c,_0x22d6de,_0x206202,_0x3f549e){
var _0x3fbac6,_0x4c282e,_0x5a774a,_0xcbb5e7,_0x5249f5,_0x1bdf72='function'==typeof _0x21016c&&_0x21016c,_0x27f191=!_0x3f549e&&_0x3255b4(_0x21016c=_0x1bdf72['selector']||_0x21016c);
if(_0x206202=_0x206202||[],0x1===_0x27f191['length']){
if(_0x4c282e=_0x27f191[0x0]=_0x27f191[0x0]['slice'](0x0),0x2<_0x4c282e['length']&&'ID'===(_0x5a774a=_0x4c282e[0x0])['type']&&0x9===_0x22d6de['nodeType']&&_0x3979f0&&_0x532502['relative'][_0x4c282e[0x1]['type']]){
if(_0x22d6de=(_0x532502['find']['ID'](_0x5a774a['matches'][0x0]['replace'](_0x27c21c,_0x3f5513),_0x22d6de)||[])[0x0],!_0x22d6de)return _0x206202;
_0x1bdf72&&(_0x22d6de=_0x22d6de['parentNode']),_0x21016c=_0x21016c['slice'](_0x4c282e['shift']()['value']['length']);

}for(_0x3fbac6=_0x4fb82a['needsContext']['test'](_0x21016c)?0x0:_0x4c282e['length'];
_0x3fbac6--&&!(_0x5a774a=_0x4c282e[_0x3fbac6],_0x532502['relative'][_0xcbb5e7=_0x5a774a['type']]);
)if((_0x5249f5=_0x532502['find'][_0xcbb5e7])&&(_0x3f549e=_0x5249f5(_0x5a774a['matches'][0x0]['replace'](_0x27c21c,_0x3f5513),_0xb5fff2['test'](_0x4c282e[0x0]['type'])&&_0x53757c(_0x22d6de['parentNode'])||_0x22d6de))){
if(_0x4c282e['splice'](_0x3fbac6,0x1),_0x21016c=_0x3f549e['length']&&_0x13aaca(_0x4c282e),!_0x21016c)return _0x2124b9['apply'](_0x206202,_0x3f549e),_0x206202;
break;

}
}return(_0x1bdf72||_0x2e9267(_0x21016c,_0x27f191))(_0x3f549e,_0x22d6de,!_0x3979f0,_0x206202,!_0x22d6de||_0xb5fff2['test'](_0x21016c)&&_0x53757c(_0x22d6de['parentNode'])||_0x22d6de),_0x206202;

},_0x53a673['sortStable']=_0x150e11['split']('')['sort'](_0x3aa276)['join']('')===_0x150e11,_0x53a673['detectDuplicates']=!!_0x5ef450,_0x30f391(),_0x53a673['sortDetached']=_0x4701bd(function(_0x2b5528){
return 0x1&_0x2b5528['compareDocumentPosition'](_0x3a3001['createElement']('fieldset'));

}),_0x4701bd(function(_0x24dd25){
return _0x24dd25['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x24dd25['firstChild']['getAttribute']('href');

})||_0x556f45('type|href|height|width',function(_0x198cc7,_0x3d95ab,_0x661757){
if(!_0x661757)return _0x198cc7['getAttribute'](_0x3d95ab,'type'===_0x3d95ab['toLowerCase']()?0x1:0x2);

}),_0x53a673['attributes']&&_0x4701bd(function(_0x4de5b8){
return _0x4de5b8['innerHTML']='<input/>',_0x4de5b8['firstChild']['setAttribute']('value',''),''===_0x4de5b8['firstChild']['getAttribute']('value');

})||_0x556f45('value',function(_0x3fee0e,_0x5db8d1,_0x34326f){
if(!_0x34326f&&'input'===_0x3fee0e['nodeName']['toLowerCase']())return _0x3fee0e['defaultValue'];

}),_0x4701bd(function(_0x1886de){
return null==_0x1886de['getAttribute']('disabled');

})||_0x556f45('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x13a8b0,_0xc2767b,_0x55d07b){
var _0x4ac132;
if(!_0x55d07b)return!0x0===_0x13a8b0[_0xc2767b]?_0xc2767b['toLowerCase']():(_0x4ac132=_0x13a8b0['getAttributeNode'](_0xc2767b))&&_0x4ac132['specified']?_0x4ac132['value']:null;

}),_0xc6c05a),_0xf0c964['find']=_0x11979c,_0xf0c964['expr']=_0x11979c['selectors'],_0xf0c964['expr'][':']=_0xf0c964['expr']['pseudos'],_0xf0c964['uniqueSort']=_0xf0c964['unique']=_0x11979c['uniqueSort'],_0xf0c964['text']=_0x11979c['getText'],_0xf0c964['isXMLDoc']=_0x11979c['isXML'],_0xf0c964['contains']=_0x11979c['contains'],_0xf0c964['escapeSelector']=_0x11979c['escape'];
var _0x5c6fa8=function(_0x33954d,_0x8eaa36,_0x1aa18f){
for(var _0x1b9ad3=[],_0x517e90=void 0x0!==_0x1aa18f;
(_0x33954d=_0x33954d[_0x8eaa36])&&0x9!==_0x33954d['nodeType'];
)if(0x1===_0x33954d['nodeType']){
if(_0x517e90&&_0xf0c964(_0x33954d)['is'](_0x1aa18f))break;
_0x1b9ad3['push'](_0x33954d);

}return _0x1b9ad3;

},_0x2c74ae=function(_0x247a48,_0x223e74){
for(var _0x5dbba3=[];
_0x247a48;
_0x247a48=_0x247a48['nextSibling'])0x1===_0x247a48['nodeType']&&_0x247a48!==_0x223e74&&_0x5dbba3['push'](_0x247a48);
return _0x5dbba3;

},_0x4c049d=_0xf0c964['expr']['match']['needsContext'],_0x1ad4a2=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x42507f=/^.[^:#\[\.,]*$/;
_0xf0c964['filter']=function(_0x1c96e3,_0x5d7d6c,_0x1f6d45){
var _0x5b2c3c=_0x5d7d6c[0x0];
return _0x1f6d45&&(_0x1c96e3=':not('+_0x1c96e3+')'),0x1===_0x5d7d6c['length']&&0x1===_0x5b2c3c['nodeType']?_0xf0c964['find']['matchesSelector'](_0x5b2c3c,_0x1c96e3)?[_0x5b2c3c]:[]:_0xf0c964['find']['matches'](_0x1c96e3,_0xf0c964['grep'](_0x5d7d6c,function(_0x485885){
return 0x1===_0x485885['nodeType'];

}));

},_0xf0c964['fn']['extend']({
'find':function(_0x2f2e0a){
var _0x1a7754,_0x3098ab,_0x39e2c3=this['length'],_0x333471=this;
if('string'!=typeof _0x2f2e0a)return this['pushStack'](_0xf0c964(_0x2f2e0a)['filter'](function(){
for(_0x1a7754=0x0;
_0x1a7754<_0x39e2c3;
_0x1a7754++)if(_0xf0c964['contains'](_0x333471[_0x1a7754],this))return!0x0;

}));
_0x3098ab=this['pushStack']([]);
for(_0x1a7754=0x0;
_0x1a7754<_0x39e2c3;
_0x1a7754++)_0xf0c964['find'](_0x2f2e0a,_0x333471[_0x1a7754],_0x3098ab);
return 0x1<_0x39e2c3?_0xf0c964['uniqueSort'](_0x3098ab):_0x3098ab;

},'filter':function(_0xebaf51){
return this['pushStack'](_0x2ca71f(this,_0xebaf51||[],!0x1));

},'not':function(_0xf57963){
return this['pushStack'](_0x2ca71f(this,_0xf57963||[],!0x0));

},'is':function(_0x3f4f82){
return!!_0x2ca71f(this,'string'==typeof _0x3f4f82&&_0x4c049d['test'](_0x3f4f82)?_0xf0c964(_0x3f4f82):_0x3f4f82||[],!0x1)['length'];

}
});
var _0x3d2fee,_0x3d52cb=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xf0c964['fn']['init']=function(_0x414a,_0x1dab41,_0x4efb9b){
var _0x5c7020,_0x56d4ae;
if(!_0x414a)return this;
if(_0x4efb9b=_0x4efb9b||_0x3d2fee,'string'==typeof _0x414a){
if(_0x5c7020='<'===_0x414a[0x0]&&'>'===_0x414a[_0x414a['length']-0x1]&&0x3<=_0x414a['length']?[null,_0x414a,null]:_0x3d52cb['exec'](_0x414a),!_0x5c7020||!_0x5c7020[0x1]&&_0x1dab41)return!_0x1dab41||_0x1dab41['jquery']?(_0x1dab41||_0x4efb9b)['find'](_0x414a):this['constructor'](_0x1dab41)['find'](_0x414a);
if(_0x5c7020[0x1]){
if(_0x1dab41=_0x1dab41 instanceof _0xf0c964?_0x1dab41[0x0]:_0x1dab41,_0xf0c964['merge'](this,_0xf0c964['parseHTML'](_0x5c7020[0x1],_0x1dab41&&_0x1dab41['nodeType']?_0x1dab41['ownerDocument']||_0x1dab41:_0x3cfe3a,!0x0)),_0x1ad4a2['test'](_0x5c7020[0x1])&&_0xf0c964['isPlainObject'](_0x1dab41)){
for(_0x5c7020 in _0x1dab41)_0xf0c964['isFunction'](this[_0x5c7020])?this[_0x5c7020](_0x1dab41[_0x5c7020]):this['attr'](_0x5c7020,_0x1dab41[_0x5c7020]);

}return this;

}return _0x56d4ae=_0x3cfe3a['getElementById'](_0x5c7020[0x2]),_0x56d4ae&&(this[0x0]=_0x56d4ae,this['length']=0x1),this;

}return _0x414a['nodeType']?(this[0x0]=_0x414a,this['length']=0x1,this):_0xf0c964['isFunction'](_0x414a)?void 0x0!==_0x4efb9b['ready']?_0x4efb9b['ready'](_0x414a):_0x414a(_0xf0c964):_0xf0c964['makeArray'](_0x414a,this);

})['prototype']=_0xf0c964['fn'],_0x3d2fee=_0xf0c964(_0x3cfe3a);
var _0x403a61=/^(?:parents|prev(?:Until|All))/,_0x2dbd50={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xf0c964['fn']['extend']({
'has':function(_0x5a5e66){
var _0x217ac6=_0xf0c964(_0x5a5e66,this),_0x2098bf=_0x217ac6['length'];
return this['filter'](function(){
for(var _0x3af4fe=0x0;
_0x3af4fe<_0x2098bf;
_0x3af4fe++)if(_0xf0c964['contains'](this,_0x217ac6[_0x3af4fe]))return!0x0;

});

},'closest':function(_0xa2c5be,_0x3fb17f){
var _0x8821b2,_0x1585d9=0x0,_0x116391=this['length'],_0x605d67=[],_0x574e32='string'!=typeof _0xa2c5be&&_0xf0c964(_0xa2c5be);
if(!_0x4c049d['test'](_0xa2c5be)){
for(;
_0x1585d9<_0x116391;
_0x1585d9++)for(_0x8821b2=this[_0x1585d9];
_0x8821b2&&_0x8821b2!==_0x3fb17f;
_0x8821b2=_0x8821b2['parentNode'])if(0xb>_0x8821b2['nodeType']&&(_0x574e32?-0x1<_0x574e32['index'](_0x8821b2):0x1===_0x8821b2['nodeType']&&_0xf0c964['find']['matchesSelector'](_0x8821b2,_0xa2c5be))){
_0x605d67['push'](_0x8821b2);
break;

}
}return this['pushStack'](0x1<_0x605d67['length']?_0xf0c964['uniqueSort'](_0x605d67):_0x605d67);

},'index':function(_0x48e753){
return _0x48e753?'string'==typeof _0x48e753?_0x120c6b['call'](_0xf0c964(_0x48e753),this[0x0]):_0x120c6b['call'](this,_0x48e753['jquery']?_0x48e753[0x0]:_0x48e753):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x123b57,_0x502a60){
return this['pushStack'](_0xf0c964['uniqueSort'](_0xf0c964['merge'](this['get'](),_0xf0c964(_0x123b57,_0x502a60))));

},'addBack':function(_0x50aa3e){
return this['add'](null==_0x50aa3e?this['prevObject']:this['prevObject']['filter'](_0x50aa3e));

}
}),_0xf0c964['each']({
'parent':function(_0x1bee09){
return(_0x1bee09=_0x1bee09['parentNode'])&&0xb!==_0x1bee09['nodeType']?_0x1bee09:null;

},'parents':function(_0x11236d){
return _0x5c6fa8(_0x11236d,'parentNode');

},'parentsUntil':function(_0x583d19,_0x5888ea,_0x56fa9e){
return _0x5c6fa8(_0x583d19,'parentNode',_0x56fa9e);

},'next':function(_0x361ccc){
return _0x524ce4(_0x361ccc,'nextSibling');

},'prev':function(_0x10d1d3){
return _0x524ce4(_0x10d1d3,'previousSibling');

},'nextAll':function(_0x428cab){
return _0x5c6fa8(_0x428cab,'nextSibling');

},'prevAll':function(_0x48f64){
return _0x5c6fa8(_0x48f64,'previousSibling');

},'nextUntil':function(_0x107427,_0x17be69,_0x5115b8){
return _0x5c6fa8(_0x107427,'nextSibling',_0x5115b8);

},'prevUntil':function(_0xc48544,_0x11f1d0,_0x39af60){
return _0x5c6fa8(_0xc48544,'previousSibling',_0x39af60);

},'siblings':function(_0x2f69cf){
return _0x2c74ae((_0x2f69cf['parentNode']||{

})['firstChild'],_0x2f69cf);

},'children':function(_0x42295a){
return _0x2c74ae(_0x42295a['firstChild']);

},'contents':function(_0x57b306){
return _0x5b9aac(_0x57b306,'iframe')?_0x57b306['contentDocument']:(_0x5b9aac(_0x57b306,'template')&&(_0x57b306=_0x57b306['content']||_0x57b306),_0xf0c964['merge']([],_0x57b306['childNodes']));

}
},function(_0x449056,_0x113194){
_0xf0c964['fn'][_0x449056]=function(_0x4d680f,_0x40b328){
var _0x3c8f52=_0xf0c964['map'](this,_0x113194,_0x4d680f);
return'Until'!==_0x449056['slice'](-0x5)&&(_0x40b328=_0x4d680f),_0x40b328&&'string'==typeof _0x40b328&&(_0x3c8f52=_0xf0c964['filter'](_0x40b328,_0x3c8f52)),0x1<this['length']&&(_0x2dbd50[_0x449056]||_0xf0c964['uniqueSort'](_0x3c8f52),_0x403a61['test'](_0x449056)&&_0x3c8f52['reverse']()),this['pushStack'](_0x3c8f52);

};

});
var _0x4f1e1a=/[^\x20\t\r\n\f]+/g;
_0xf0c964['Callbacks']=function(_0x43e586){
var _0x56d71e;
if('string'==typeof _0x43e586){
var _0x11c708={

};
_0x56d71e=(_0xf0c964['each'](_0x43e586['match'](_0x4f1e1a)||[],function(_0x42713a,_0x192659){
_0x11c708[_0x192659]=!0x0;

}),_0x11c708);

}else _0x56d71e=_0xf0c964['extend']({

},_0x43e586);
_0x43e586=_0x56d71e;
var _0x591ba9,_0x3c1e45,_0x496128,_0x12312f,_0x3c58e5=[],_0xdebb70=[],_0x3bc473=-0x1,_0x43657a=function(){
_0x12312f=_0x12312f||_0x43e586['once'];
for(_0x496128=_0x591ba9=!0x0;
_0xdebb70['length'];
_0x3bc473=-0x1)for(_0x3c1e45=_0xdebb70['shift']();
++_0x3bc473<_0x3c58e5['length'];
)!0x1===_0x3c58e5[_0x3bc473]['apply'](_0x3c1e45[0x0],_0x3c1e45[0x1])&&_0x43e586['stopOnFalse']&&(_0x3bc473=_0x3c58e5['length'],_0x3c1e45=!0x1);
_0x43e586['memory']||(_0x3c1e45=!0x1),_0x591ba9=!0x1,_0x12312f&&(_0x3c58e5=_0x3c1e45?[]:'');

},_0x170213={
'add':function(){
return _0x3c58e5&&(_0x3c1e45&&!_0x591ba9&&(_0x3bc473=_0x3c58e5['length']-0x1,_0xdebb70['push'](_0x3c1e45)),function _0x1e5f95(_0x462c38){
_0xf0c964['each'](_0x462c38,function(_0x271319,_0x53d4d6){
_0xf0c964['isFunction'](_0x53d4d6)?_0x43e586['unique']&&_0x170213['has'](_0x53d4d6)||_0x3c58e5['push'](_0x53d4d6):_0x53d4d6&&_0x53d4d6['length']&&'string'!==_0xf0c964['type'](_0x53d4d6)&&_0x1e5f95(_0x53d4d6);

});

}(arguments),_0x3c1e45&&!_0x591ba9&&_0x43657a()),this;

},'remove':function(){
return _0xf0c964['each'](arguments,function(_0x23accd,_0x17dddf){
for(var _0x3fbde4;
-0x1<(_0x3fbde4=_0xf0c964['inArray'](_0x17dddf,_0x3c58e5,_0x3fbde4));
)_0x3c58e5['splice'](_0x3fbde4,0x1),_0x3fbde4<=_0x3bc473&&_0x3bc473--;

}),this;

},'has':function(_0x16b1c7){
return _0x16b1c7?-0x1<_0xf0c964['inArray'](_0x16b1c7,_0x3c58e5):0x0<_0x3c58e5['length'];

},'empty':function(){
return _0x3c58e5&&(_0x3c58e5=[]),this;

},'disable':function(){
return _0x12312f=_0xdebb70=[],_0x3c58e5=_0x3c1e45='',this;

},'disabled':function(){
return!_0x3c58e5;

},'lock':function(){
return _0x12312f=_0xdebb70=[],_0x3c1e45||_0x591ba9||(_0x3c58e5=_0x3c1e45=''),this;

},'locked':function(){
return!!_0x12312f;

},'fireWith':function(_0x2a1a30,_0x290ab9){
return _0x12312f||(_0x290ab9=_0x290ab9||[],_0x290ab9=[_0x2a1a30,_0x290ab9['slice']?_0x290ab9['slice']():_0x290ab9],_0xdebb70['push'](_0x290ab9),_0x591ba9||_0x43657a()),this;

},'fire':function(){
return _0x170213['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x496128;

}
};
return _0x170213;

},_0xf0c964['extend']({
'Deferred':function(_0xcb9e89){
var _0x14f84e=[['notify','progress',_0xf0c964['Callbacks']('memory'),_0xf0c964['Callbacks']('memory'),0x2],['resolve','done',_0xf0c964['Callbacks']('once\x20memory'),_0xf0c964['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xf0c964['Callbacks']('once\x20memory'),_0xf0c964['Callbacks']('once\x20memory'),0x1,'rejected']],_0x256c70='pending',_0x410c56={
'state':function(){
return _0x256c70;

},'always':function(){
return _0x492ead['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x44c846){
return _0x410c56['then'](null,_0x44c846);

},'pipe':function(){
var _0x3eac2e=arguments;
return _0xf0c964['Deferred'](function(_0x31297a){
_0xf0c964['each'](_0x14f84e,function(_0x3cf3ad,_0x107191){
var _0x4f6ca3=_0xf0c964['isFunction'](_0x3eac2e[_0x107191[0x4]])&&_0x3eac2e[_0x107191[0x4]];
_0x492ead[_0x107191[0x1]](function(){
var _0x24f950=_0x4f6ca3&&_0x4f6ca3['apply'](this,arguments);
_0x24f950&&_0xf0c964['isFunction'](_0x24f950['promise'])?_0x24f950['promise']()['progress'](_0x31297a['notify'])['done'](_0x31297a['resolve'])['fail'](_0x31297a['reject']):_0x31297a[_0x107191[0x0]+'With'](this,_0x4f6ca3?[_0x24f950]:arguments);

});

}),_0x3eac2e=null;

})['promise']();

},'then':function(_0x2a65e4,_0x1d4e47,_0x511da7){
function _0x5ad486(_0x62d0ec,_0x405f5c,_0x2a3ffe,_0x1723ef){
return function(){
var _0xad2cdd=this,_0x3254ac=arguments,_0x1d835f=function(){
var _0x343f04,_0x2d6cb0;
if(!(_0x62d0ec<_0x556592)){
if(_0x343f04=_0x2a3ffe['apply'](_0xad2cdd,_0x3254ac),_0x343f04===_0x405f5c['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2d6cb0=_0x343f04&&('object'==typeof _0x343f04||'function'==typeof _0x343f04)&&_0x343f04['then'],_0xf0c964['isFunction'](_0x2d6cb0)?_0x1723ef?_0x2d6cb0['call'](_0x343f04,_0x5ad486(_0x556592,_0x405f5c,_0x53972f,_0x1723ef),_0x5ad486(_0x556592,_0x405f5c,_0x33eb9e,_0x1723ef)):(_0x556592++,_0x2d6cb0['call'](_0x343f04,_0x5ad486(_0x556592,_0x405f5c,_0x53972f,_0x1723ef),_0x5ad486(_0x556592,_0x405f5c,_0x33eb9e,_0x1723ef),_0x5ad486(_0x556592,_0x405f5c,_0x53972f,_0x405f5c['notifyWith']))):(_0x2a3ffe!==_0x53972f&&(_0xad2cdd=void 0x0,_0x3254ac=[_0x343f04]),(_0x1723ef||_0x405f5c['resolveWith'])(_0xad2cdd,_0x3254ac));

}
},_0x24aa3c=_0x1723ef?_0x1d835f:function(){
try{
_0x1d835f();

}catch(_0x561023){
_0xf0c964['Deferred']['exceptionHook']&&_0xf0c964['Deferred']['exceptionHook'](_0x561023,_0x24aa3c['stackTrace']),_0x62d0ec+0x1>=_0x556592&&(_0x2a3ffe!==_0x33eb9e&&(_0xad2cdd=void 0x0,_0x3254ac=[_0x561023]),_0x405f5c['rejectWith'](_0xad2cdd,_0x3254ac));

}
};
_0x62d0ec?_0x24aa3c():(_0xf0c964['Deferred']['getStackHook']&&(_0x24aa3c['stackTrace']=_0xf0c964['Deferred']['getStackHook']()),_0x4e07df['setTimeout'](_0x24aa3c));

};

}var _0x556592=0x0;
return _0xf0c964['Deferred'](function(_0xb430a4){
_0x14f84e[0x0][0x3]['add'](_0x5ad486(0x0,_0xb430a4,_0xf0c964['isFunction'](_0x511da7)?_0x511da7:_0x53972f,_0xb430a4['notifyWith'])),_0x14f84e[0x1][0x3]['add'](_0x5ad486(0x0,_0xb430a4,_0xf0c964['isFunction'](_0x2a65e4)?_0x2a65e4:_0x53972f)),_0x14f84e[0x2][0x3]['add'](_0x5ad486(0x0,_0xb430a4,_0xf0c964['isFunction'](_0x1d4e47)?_0x1d4e47:_0x33eb9e));

})['promise']();

},'promise':function(_0x3e942f){
return null!=_0x3e942f?_0xf0c964['extend'](_0x3e942f,_0x410c56):_0x410c56;

}
},_0x492ead={

};
return _0xf0c964['each'](_0x14f84e,function(_0x5240c2,_0x1c4f6d){
var _0x32e4d0=_0x1c4f6d[0x2],_0x540c9f=_0x1c4f6d[0x5];
_0x410c56[_0x1c4f6d[0x1]]=_0x32e4d0['add'],_0x540c9f&&_0x32e4d0['add'](function(){
_0x256c70=_0x540c9f;

},_0x14f84e[0x3-_0x5240c2][0x2]['disable'],_0x14f84e[0x0][0x2]['lock']),_0x32e4d0['add'](_0x1c4f6d[0x3]['fire']),_0x492ead[_0x1c4f6d[0x0]]=function(){
return _0x492ead[_0x1c4f6d[0x0]+'With'](this===_0x492ead?void 0x0:this,arguments),this;

},_0x492ead[_0x1c4f6d[0x0]+'With']=_0x32e4d0['fireWith'];

}),_0x410c56['promise'](_0x492ead),_0xcb9e89&&_0xcb9e89['call'](_0x492ead,_0x492ead),_0x492ead;

},'when':function(_0x3e1a3e){
var _0x2880d7=arguments['length'],_0x569b53=_0x2880d7,_0x5d8786=Array(_0x569b53),_0x423a23=_0x3139c1['call'](arguments),_0x1d9faa=_0xf0c964['Deferred'](),_0x2c915b=function(_0x1e99e1){
return function(_0x2a2a7c){
_0x5d8786[_0x1e99e1]=this,_0x423a23[_0x1e99e1]=0x1<arguments['length']?_0x3139c1['call'](arguments):_0x2a2a7c,--_0x2880d7||_0x1d9faa['resolveWith'](_0x5d8786,_0x423a23);

};

};
if(0x1>=_0x2880d7&&(_0x460452(_0x3e1a3e,_0x1d9faa['done'](_0x2c915b(_0x569b53))['resolve'],_0x1d9faa['reject'],!_0x2880d7),'pending'===_0x1d9faa['state']()||_0xf0c964['isFunction'](_0x423a23[_0x569b53]&&_0x423a23[_0x569b53]['then'])))return _0x1d9faa['then']();
for(;
_0x569b53--;
)_0x460452(_0x423a23[_0x569b53],_0x2c915b(_0x569b53),_0x1d9faa['reject']);
return _0x1d9faa['promise']();

}
});
var _0x437c18=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xf0c964['Deferred']['exceptionHook']=function(_0x5179ab,_0x1b55d5){
_0x4e07df['console']&&_0x4e07df['console']['warn']&&_0x5179ab&&_0x437c18['test'](_0x5179ab['name'])&&_0x4e07df['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5179ab['message'],_0x5179ab['stack'],_0x1b55d5);

},_0xf0c964['readyException']=function(_0x53e4d0){
_0x4e07df['setTimeout'](function(){
throw _0x53e4d0;

});

};
var _0x255415=_0xf0c964['Deferred']();
_0xf0c964['fn']['ready']=function(_0x21ba5d){
return _0x255415['then'](_0x21ba5d)['catch'](function(_0xf51cc0){
_0xf0c964['readyException'](_0xf51cc0);

}),this;

},_0xf0c964['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2d8215){
(!0x0===_0x2d8215?--_0xf0c964['readyWait']:_0xf0c964['isReady'])||(_0xf0c964['isReady']=!0x0,!0x0!==_0x2d8215&&0x0<--_0xf0c964['readyWait']||_0x255415['resolveWith'](_0x3cfe3a,[_0xf0c964]));

}
}),_0xf0c964['ready']['then']=_0x255415['then'],'complete'===_0x3cfe3a['readyState']||'loading'!==_0x3cfe3a['readyState']&&!_0x3cfe3a['documentElement']['doScroll']?_0x4e07df['setTimeout'](_0xf0c964['ready']):(_0x3cfe3a['addEventListener']('DOMContentLoaded',_0x1b6b33),_0x4e07df['addEventListener']('load',_0x1b6b33));
var _0x210331=function(_0x2c3856,_0x526de2,_0x14a01a,_0x1aa525,_0x5c5891,_0x4822cd,_0x506821){
var _0x1e92f9=0x0,_0x596f17=_0x2c3856['length'],_0x1c4d6e=null==_0x14a01a;
if('object'===_0xf0c964['type'](_0x14a01a)){
for(_0x1e92f9 in(_0x5c5891=!0x0,_0x14a01a))_0x210331(_0x2c3856,_0x526de2,_0x1e92f9,_0x14a01a[_0x1e92f9],!0x0,_0x4822cd,_0x506821);

}else{
if(void 0x0!==_0x1aa525&&(_0x5c5891=!0x0,_0xf0c964['isFunction'](_0x1aa525)||(_0x506821=!0x0),_0x1c4d6e&&(_0x506821?(_0x526de2['call'](_0x2c3856,_0x1aa525),_0x526de2=null):(_0x1c4d6e=_0x526de2,_0x526de2=function(_0x3e5357,_0x3711b8,_0x4d950d){
return _0x1c4d6e['call'](_0xf0c964(_0x3e5357),_0x4d950d);

})),_0x526de2)){
for(;
_0x1e92f9<_0x596f17;
_0x1e92f9++)_0x526de2(_0x2c3856[_0x1e92f9],_0x14a01a,_0x506821?_0x1aa525:_0x1aa525['call'](_0x2c3856[_0x1e92f9],_0x1e92f9,_0x526de2(_0x2c3856[_0x1e92f9],_0x14a01a)));

}
}return _0x5c5891?_0x2c3856:_0x1c4d6e?_0x526de2['call'](_0x2c3856):_0x596f17?_0x526de2(_0x2c3856[0x0],_0x14a01a):_0x4822cd;

},_0x143e3b=function(_0x41c3b9){
return 0x1===_0x41c3b9['nodeType']||0x9===_0x41c3b9['nodeType']||!+_0x41c3b9['nodeType'];

};
_0x3c70ae['uid']=0x1,_0x3c70ae['prototype']={
'cache':function(_0xad9b16){
var _0x2b9ccf=_0xad9b16[this['expando']];
return _0x2b9ccf||(_0x2b9ccf={

},_0x143e3b(_0xad9b16)&&(_0xad9b16['nodeType']?_0xad9b16[this['expando']]=_0x2b9ccf:Object['defineProperty'](_0xad9b16,this['expando'],{
'value':_0x2b9ccf,'configurable':!0x0
}))),_0x2b9ccf;

},'set':function(_0x5242bc,_0xdb4e39,_0x31e03c){
var _0x16288a;
_0x5242bc=this['cache'](_0x5242bc);
if('string'==typeof _0xdb4e39)_0x5242bc[_0xf0c964['camelCase'](_0xdb4e39)]=_0x31e03c;
else{
for(_0x16288a in _0xdb4e39)_0x5242bc[_0xf0c964['camelCase'](_0x16288a)]=_0xdb4e39[_0x16288a];

}return _0x5242bc;

},'get':function(_0x3c421f,_0x132313){
return void 0x0===_0x132313?this['cache'](_0x3c421f):_0x3c421f[this['expando']]&&_0x3c421f[this['expando']][_0xf0c964['camelCase'](_0x132313)];

},'access':function(_0x53b92f,_0x11f1ea,_0xd2d0cc){
return void 0x0===_0x11f1ea||_0x11f1ea&&'string'==typeof _0x11f1ea&&void 0x0===_0xd2d0cc?this['get'](_0x53b92f,_0x11f1ea):(this['set'](_0x53b92f,_0x11f1ea,_0xd2d0cc),void 0x0!==_0xd2d0cc?_0xd2d0cc:_0x11f1ea);

},'remove':function(_0x2fd6a5,_0x292bf2){
var _0x2292ac,_0x2b502f=_0x2fd6a5[this['expando']];
if(void 0x0!==_0x2b502f){
if(void 0x0!==_0x292bf2){
Array['isArray'](_0x292bf2)?_0x292bf2=_0x292bf2['map'](_0xf0c964['camelCase']):(_0x292bf2=_0xf0c964['camelCase'](_0x292bf2),_0x292bf2=_0x292bf2 in _0x2b502f?[_0x292bf2]:_0x292bf2['match'](_0x4f1e1a)||[]);
for(_0x2292ac=_0x292bf2['length'];
_0x2292ac--;
)delete _0x2b502f[_0x292bf2[_0x2292ac]];

}(void 0x0===_0x292bf2||_0xf0c964['isEmptyObject'](_0x2b502f))&&(_0x2fd6a5['nodeType']?_0x2fd6a5[this['expando']]=void 0x0:delete _0x2fd6a5[this['expando']]);

}
},'hasData':function(_0x599087){
return _0x599087=_0x599087[this['expando']],void 0x0!==_0x599087&&!_0xf0c964['isEmptyObject'](_0x599087);

}
};
var _0x43c837=new _0x3c70ae(),_0x17fd33=new _0x3c70ae(),_0x411608=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x249287=/[A-Z]/g;
_0xf0c964['extend']({
'hasData':function(_0x13098b){
return _0x17fd33['hasData'](_0x13098b)||_0x43c837['hasData'](_0x13098b);

},'data':function(_0x3438f0,_0x50a136,_0x4be1c6){
return _0x17fd33['access'](_0x3438f0,_0x50a136,_0x4be1c6);

},'removeData':function(_0x4fc490,_0x2bd2c9){
_0x17fd33['remove'](_0x4fc490,_0x2bd2c9);

},'_data':function(_0x1b24b0,_0xa076c5,_0x2a6cf3){
return _0x43c837['access'](_0x1b24b0,_0xa076c5,_0x2a6cf3);

},'_removeData':function(_0x192d21,_0x1091e4){
_0x43c837['remove'](_0x192d21,_0x1091e4);

}
}),_0xf0c964['fn']['extend']({
'data':function(_0x22dd0a,_0x51cc10){
var _0xce7105,_0x29e069,_0x3fd7ca,_0x1a2c94=this[0x0],_0x1f97e0=_0x1a2c94&&_0x1a2c94['attributes'];
if(void 0x0===_0x22dd0a){
if(this['length']&&(_0x3fd7ca=_0x17fd33['get'](_0x1a2c94),0x1===_0x1a2c94['nodeType']&&!_0x43c837['get'](_0x1a2c94,'hasDataAttrs'))){
for(_0xce7105=_0x1f97e0['length'];
_0xce7105--;
)_0x1f97e0[_0xce7105]&&(_0x29e069=_0x1f97e0[_0xce7105]['name'],0x0===_0x29e069['indexOf']('data-')&&(_0x29e069=_0xf0c964['camelCase'](_0x29e069['slice'](0x5)),_0xe1cd24(_0x1a2c94,_0x29e069,_0x3fd7ca[_0x29e069])));
_0x43c837['set'](_0x1a2c94,'hasDataAttrs',!0x0);

}return _0x3fd7ca;

}return'object'==typeof _0x22dd0a?this['each'](function(){
_0x17fd33['set'](this,_0x22dd0a);

}):_0x210331(this,function(_0x1ea56e){
var _0x1521a3;
if(_0x1a2c94&&void 0x0===_0x1ea56e){
if((_0x1521a3=_0x17fd33['get'](_0x1a2c94,_0x22dd0a),void 0x0!==_0x1521a3)||(_0x1521a3=_0xe1cd24(_0x1a2c94,_0x22dd0a),void 0x0!==_0x1521a3))return _0x1521a3;

}else this['each'](function(){
_0x17fd33['set'](this,_0x22dd0a,_0x1ea56e);

});

},null,_0x51cc10,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x261d88){
return this['each'](function(){
_0x17fd33['remove'](this,_0x261d88);

});

}
}),_0xf0c964['extend']({
'queue':function(_0x4f2267,_0x47375a,_0x32ca2e){
var _0x3a0853;
if(_0x4f2267)return _0x47375a=(_0x47375a||'fx')+'queue',_0x3a0853=_0x43c837['get'](_0x4f2267,_0x47375a),_0x32ca2e&&(!_0x3a0853||Array['isArray'](_0x32ca2e)?_0x3a0853=_0x43c837['access'](_0x4f2267,_0x47375a,_0xf0c964['makeArray'](_0x32ca2e)):_0x3a0853['push'](_0x32ca2e)),_0x3a0853||[];

},'dequeue':function(_0x1b152a,_0x202fbc){
_0x202fbc=_0x202fbc||'fx';
var _0x3e8712=_0xf0c964['queue'](_0x1b152a,_0x202fbc),_0x2d3590=_0x3e8712['length'],_0x3098d1=_0x3e8712['shift'](),_0x25402a=_0xf0c964['_queueHooks'](_0x1b152a,_0x202fbc),_0x1cc26f=function(){
_0xf0c964['dequeue'](_0x1b152a,_0x202fbc);

};
'inprogress'===_0x3098d1&&(_0x3098d1=_0x3e8712['shift'](),_0x2d3590--),_0x3098d1&&('fx'===_0x202fbc&&_0x3e8712['unshift']('inprogress'),delete _0x25402a['stop'],_0x3098d1['call'](_0x1b152a,_0x1cc26f,_0x25402a)),!_0x2d3590&&_0x25402a&&_0x25402a['empty']['fire']();

},'_queueHooks':function(_0x2504e0,_0xcee3ad){
var _0x356984=_0xcee3ad+'queueHooks';
return _0x43c837['get'](_0x2504e0,_0x356984)||_0x43c837['access'](_0x2504e0,_0x356984,{
'empty':_0xf0c964['Callbacks']('once\x20memory')['add'](function(){
_0x43c837['remove'](_0x2504e0,[_0xcee3ad+'queue',_0x356984]);

})
});

}
}),_0xf0c964['fn']['extend']({
'queue':function(_0x1a00b4,_0x47591a){
var _0x5bbe4a=0x2;
return'string'!=typeof _0x1a00b4&&(_0x47591a=_0x1a00b4,_0x1a00b4='fx',_0x5bbe4a--),arguments['length']<_0x5bbe4a?_0xf0c964['queue'](this[0x0],_0x1a00b4):void 0x0===_0x47591a?this:this['each'](function(){
var _0x4699d0=_0xf0c964['queue'](this,_0x1a00b4,_0x47591a);
_0xf0c964['_queueHooks'](this,_0x1a00b4),'fx'===_0x1a00b4&&'inprogress'!==_0x4699d0[0x0]&&_0xf0c964['dequeue'](this,_0x1a00b4);

});

},'dequeue':function(_0x5df156){
return this['each'](function(){
_0xf0c964['dequeue'](this,_0x5df156);

});

},'clearQueue':function(_0x403d9b){
return this['queue'](_0x403d9b||'fx',[]);

},'promise':function(_0x375582,_0xda2b2d){
var _0x5208c8,_0x56bae1=0x1,_0x3aadc7=_0xf0c964['Deferred'](),_0x572e1e=this,_0x283402=this['length'],_0x2b43b9=function(){
--_0x56bae1||_0x3aadc7['resolveWith'](_0x572e1e,[_0x572e1e]);

};
'string'!=typeof _0x375582&&(_0xda2b2d=_0x375582,_0x375582=void 0x0);
for(_0x375582=_0x375582||'fx';
_0x283402--;
)(_0x5208c8=_0x43c837['get'](_0x572e1e[_0x283402],_0x375582+'queueHooks'))&&_0x5208c8['empty']&&(_0x56bae1++,_0x5208c8['empty']['add'](_0x2b43b9));
return _0x2b43b9(),_0x3aadc7['promise'](_0xda2b2d);

}
});
var _0x195e95=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1fd570=RegExp('^(?:([+-])=|)('+_0x195e95+')([a-z%]*)$','i'),_0x5db7f3=['Top','Right','Bottom','Left'],_0x299be6=function(_0x4807d0,_0x51786a){
return _0x4807d0=_0x51786a||_0x4807d0,'none'===_0x4807d0['style']['display']||''===_0x4807d0['style']['display']&&_0xf0c964['contains'](_0x4807d0['ownerDocument'],_0x4807d0)&&'none'===_0xf0c964['css'](_0x4807d0,'display');

},_0x1c9e63=function(_0x3ba81b,_0x2e5756,_0x4c6efc,_0x2b90cf){
var _0x245308,_0x3a74d4={

};
for(_0x245308 in _0x2e5756)_0x3a74d4[_0x245308]=_0x3ba81b['style'][_0x245308],_0x3ba81b['style'][_0x245308]=_0x2e5756[_0x245308];
_0x4c6efc=_0x4c6efc['apply'](_0x3ba81b,_0x2b90cf||[]);
for(_0x245308 in _0x2e5756)_0x3ba81b['style'][_0x245308]=_0x3a74d4[_0x245308];
return _0x4c6efc;

},_0x300fd6={

};
_0xf0c964['fn']['extend']({
'show':function(){
return _0x52c72c(this,!0x0);

},'hide':function(){
return _0x52c72c(this);

},'toggle':function(_0x3b99d4){
return'boolean'==typeof _0x3b99d4?_0x3b99d4?this['show']():this['hide']():this['each'](function(){
_0x299be6(this)?_0xf0c964(this)['show']():_0xf0c964(this)['hide']();

});

}
});
var _0x284953=/^(?:checkbox|radio)$/i,_0x49a570=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1daf4f=/^$|\/(?:java|ecma)script/i,_0x1be74e={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x1be74e['optgroup']=_0x1be74e['option'],_0x1be74e['tbody']=_0x1be74e['tfoot']=_0x1be74e['colgroup']=_0x1be74e['caption']=_0x1be74e['thead'],_0x1be74e['th']=_0x1be74e['td'];
var _0x4f5744=/<|&#?\w+;
/,_0x388f35=_0x3cfe3a['createDocumentFragment']()['appendChild'](_0x3cfe3a['createElement']('div')),_0x5797ff=_0x3cfe3a['createElement']('input');
_0x5797ff['setAttribute']('type','radio'),_0x5797ff['setAttribute']('checked','checked'),_0x5797ff['setAttribute']('name','t'),_0x388f35['appendChild'](_0x5797ff),_0x968faa['checkClone']=_0x388f35['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x388f35['innerHTML']='<textarea>x</textarea>',_0x968faa['noCloneChecked']=!!_0x388f35['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x4d0237=_0x3cfe3a['documentElement'],_0x7756d8=/^key/,_0x2afa81=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x40ff04=/^([^.]*)(?:\.(.+)|)/;
_0xf0c964['event']={
'global':{

},'add':function(_0x112a09,_0x1a8ce8,_0x5b4782,_0x34a64d,_0x5d247b){
var _0x18969e,_0x21a53f,_0x4744f8,_0x2efd93,_0x2dafab,_0x3afa6a,_0x319ade,_0x20d7ad,_0x587148,_0x1758cf;
if(_0x2dafab=_0x43c837['get'](_0x112a09)){
_0x5b4782['handler']&&(_0x18969e=_0x5b4782,_0x5b4782=_0x18969e['handler'],_0x5d247b=_0x18969e['selector']),_0x5d247b&&_0xf0c964['find']['matchesSelector'](_0x4d0237,_0x5d247b),_0x5b4782['guid']||(_0x5b4782['guid']=_0xf0c964['guid']++),(_0x2efd93=_0x2dafab['events'])||(_0x2efd93=_0x2dafab['events']={

}),(_0x21a53f=_0x2dafab['handle'])||(_0x21a53f=_0x2dafab['handle']=function(_0x59a275){
return'undefined'!=typeof _0xf0c964&&_0xf0c964['event']['triggered']!==_0x59a275['type']?_0xf0c964['event']['dispatch']['apply'](_0x112a09,arguments):void 0x0;

}),_0x1a8ce8=(_0x1a8ce8||'')['match'](_0x4f1e1a)||[''];
for(_0x2dafab=_0x1a8ce8['length'];
_0x2dafab--;
)_0x4744f8=_0x40ff04['exec'](_0x1a8ce8[_0x2dafab])||[],_0x587148=_0x1758cf=_0x4744f8[0x1],_0x4744f8=(_0x4744f8[0x2]||'')['split']('.')['sort'](),_0x587148&&(_0x319ade=_0xf0c964['event']['special'][_0x587148]||{

},_0x587148=(_0x5d247b?_0x319ade['delegateType']:_0x319ade['bindType'])||_0x587148,_0x319ade=_0xf0c964['event']['special'][_0x587148]||{

},_0x3afa6a=_0xf0c964['extend']({
'type':_0x587148,'origType':_0x1758cf,'data':_0x34a64d,'handler':_0x5b4782,'guid':_0x5b4782['guid'],'selector':_0x5d247b,'needsContext':_0x5d247b&&_0xf0c964['expr']['match']['needsContext']['test'](_0x5d247b),'namespace':_0x4744f8['join']('.')
},_0x18969e),(_0x20d7ad=_0x2efd93[_0x587148])||(_0x20d7ad=_0x2efd93[_0x587148]=[],_0x20d7ad['delegateCount']=0x0,_0x319ade['setup']&&!0x1!==_0x319ade['setup']['call'](_0x112a09,_0x34a64d,_0x4744f8,_0x21a53f)||_0x112a09['addEventListener']&&_0x112a09['addEventListener'](_0x587148,_0x21a53f)),_0x319ade['add']&&(_0x319ade['add']['call'](_0x112a09,_0x3afa6a),_0x3afa6a['handler']['guid']||(_0x3afa6a['handler']['guid']=_0x5b4782['guid'])),_0x5d247b?_0x20d7ad['splice'](_0x20d7ad['delegateCount']++,0x0,_0x3afa6a):_0x20d7ad['push'](_0x3afa6a),_0xf0c964['event']['global'][_0x587148]=!0x0);

}
},'remove':function(_0x5bdf4a,_0x4a29d8,_0x4074c0,_0x23b80e,_0x50d4f2){
var _0x580ecf,_0x128af3,_0x499417,_0x2cd64b,_0x1e4df9,_0x410682,_0x49763f,_0x4b269b,_0x391af8,_0x3dc74c,_0x2bb222,_0x2d5a3e=_0x43c837['hasData'](_0x5bdf4a)&&_0x43c837['get'](_0x5bdf4a);
if(_0x2d5a3e&&(_0x2cd64b=_0x2d5a3e['events'])){
_0x4a29d8=(_0x4a29d8||'')['match'](_0x4f1e1a)||[''];
for(_0x1e4df9=_0x4a29d8['length'];
_0x1e4df9--;
)if(_0x499417=_0x40ff04['exec'](_0x4a29d8[_0x1e4df9])||[],_0x391af8=_0x2bb222=_0x499417[0x1],_0x3dc74c=(_0x499417[0x2]||'')['split']('.')['sort'](),_0x391af8){
_0x49763f=_0xf0c964['event']['special'][_0x391af8]||{

},_0x391af8=(_0x23b80e?_0x49763f['delegateType']:_0x49763f['bindType'])||_0x391af8,_0x4b269b=_0x2cd64b[_0x391af8]||[],_0x499417=_0x499417[0x2]&&RegExp('(^|\x5c.)'+_0x3dc74c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x128af3=_0x580ecf=_0x4b269b['length'];
_0x580ecf--;
)_0x410682=_0x4b269b[_0x580ecf],!_0x50d4f2&&_0x2bb222!==_0x410682['origType']||_0x4074c0&&_0x4074c0['guid']!==_0x410682['guid']||_0x499417&&!_0x499417['test'](_0x410682['namespace'])||_0x23b80e&&_0x23b80e!==_0x410682['selector']&&('**'!==_0x23b80e||!_0x410682['selector'])||(_0x4b269b['splice'](_0x580ecf,0x1),_0x410682['selector']&&_0x4b269b['delegateCount']--,_0x49763f['remove']&&_0x49763f['remove']['call'](_0x5bdf4a,_0x410682));
_0x128af3&&!_0x4b269b['length']&&(_0x49763f['teardown']&&!0x1!==_0x49763f['teardown']['call'](_0x5bdf4a,_0x3dc74c,_0x2d5a3e['handle'])||_0xf0c964['removeEvent'](_0x5bdf4a,_0x391af8,_0x2d5a3e['handle']),delete _0x2cd64b[_0x391af8]);

}else{
for(_0x391af8 in _0x2cd64b)_0xf0c964['event']['remove'](_0x5bdf4a,_0x391af8+_0x4a29d8[_0x1e4df9],_0x4074c0,_0x23b80e,!0x0);

}_0xf0c964['isEmptyObject'](_0x2cd64b)&&_0x43c837['remove'](_0x5bdf4a,'handle\x20events');

}
},'dispatch':function(_0x46fcdd){
var _0x2237a6=_0xf0c964['event']['fix'](_0x46fcdd),_0x1a9b53,_0x420ff6,_0x336ffc,_0x26cffe,_0x46b6b5,_0x52561f,_0xb167cc=Array(arguments['length']);
_0x420ff6=(_0x43c837['get'](this,'events')||{

})[_0x2237a6['type']]||[];
var _0x38ba0b=_0xf0c964['event']['special'][_0x2237a6['type']]||{

};
_0xb167cc[0x0]=_0x2237a6;
for(_0x1a9b53=0x1;
_0x1a9b53<arguments['length'];
_0x1a9b53++)_0xb167cc[_0x1a9b53]=arguments[_0x1a9b53];
if(_0x2237a6['delegateTarget']=this,!_0x38ba0b['preDispatch']||!0x1!==_0x38ba0b['preDispatch']['call'](this,_0x2237a6)){
_0x52561f=_0xf0c964['event']['handlers']['call'](this,_0x2237a6,_0x420ff6);
for(_0x1a9b53=0x0;
(_0x26cffe=_0x52561f[_0x1a9b53++])&&!_0x2237a6['isPropagationStopped']();
){
_0x2237a6['currentTarget']=_0x26cffe['elem'];
for(_0x420ff6=0x0;
(_0x46b6b5=_0x26cffe['handlers'][_0x420ff6++])&&!_0x2237a6['isImmediatePropagationStopped']();
)_0x2237a6['rnamespace']&&!_0x2237a6['rnamespace']['test'](_0x46b6b5['namespace'])||(_0x2237a6['handleObj']=_0x46b6b5,_0x2237a6['data']=_0x46b6b5['data'],_0x336ffc=((_0xf0c964['event']['special'][_0x46b6b5['origType']]||{

})['handle']||_0x46b6b5['handler'])['apply'](_0x26cffe['elem'],_0xb167cc),void 0x0!==_0x336ffc&&!0x1===(_0x2237a6['result']=_0x336ffc)&&(_0x2237a6['preventDefault'](),_0x2237a6['stopPropagation']()));

}return _0x38ba0b['postDispatch']&&_0x38ba0b['postDispatch']['call'](this,_0x2237a6),_0x2237a6['result'];

}
},'handlers':function(_0x498dea,_0x2e4594){
var _0x5a788e,_0x141cc4,_0x4901d3,_0x5d100e,_0x1a841a,_0x4add9a=[],_0x504e08=_0x2e4594['delegateCount'],_0x5478a4=_0x498dea['target'];
if(_0x504e08&&_0x5478a4['nodeType']&&!('click'===_0x498dea['type']&&0x1<=_0x498dea['button'])){
for(;
_0x5478a4!==this;
_0x5478a4=_0x5478a4['parentNode']||this)if(0x1===_0x5478a4['nodeType']&&('click'!==_0x498dea['type']||!0x0!==_0x5478a4['disabled'])){
_0x5d100e=[],_0x1a841a={

};
for(_0x5a788e=0x0;
_0x5a788e<_0x504e08;
_0x5a788e++)_0x141cc4=_0x2e4594[_0x5a788e],_0x4901d3=_0x141cc4['selector']+'\x20',void 0x0===_0x1a841a[_0x4901d3]&&(_0x1a841a[_0x4901d3]=_0x141cc4['needsContext']?-0x1<_0xf0c964(_0x4901d3,this)['index'](_0x5478a4):_0xf0c964['find'](_0x4901d3,this,null,[_0x5478a4])['length']),_0x1a841a[_0x4901d3]&&_0x5d100e['push'](_0x141cc4);
_0x5d100e['length']&&_0x4add9a['push']({
'elem':_0x5478a4,'handlers':_0x5d100e
});

}
}return _0x5478a4=this,_0x504e08<_0x2e4594['length']&&_0x4add9a['push']({
'elem':_0x5478a4,'handlers':_0x2e4594['slice'](_0x504e08)
}),_0x4add9a;

},'addProp':function(_0x39e7fb,_0x50e2ba){
Object['defineProperty'](_0xf0c964['Event']['prototype'],_0x39e7fb,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xf0c964['isFunction'](_0x50e2ba)?function(){
if(this['originalEvent'])return _0x50e2ba(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x39e7fb];

},'set':function(_0x5d4b92){
Object['defineProperty'](this,_0x39e7fb,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x5d4b92
});

}
});

},'fix':function(_0x513c54){
return _0x513c54[_0xf0c964['expando']]?_0x513c54:new _0xf0c964['Event'](_0x513c54);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x30a3e4()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x30a3e4()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5b9aac(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xc63466){
return _0x5b9aac(_0xc63466['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x34e807){
void 0x0!==_0x34e807['result']&&_0x34e807['originalEvent']&&(_0x34e807['originalEvent']['returnValue']=_0x34e807['result']);

}
}
}
},_0xf0c964['removeEvent']=function(_0xedbab5,_0x3a5f65,_0x1aada9){
_0xedbab5['removeEventListener']&&_0xedbab5['removeEventListener'](_0x3a5f65,_0x1aada9);

},_0xf0c964['Event']=function(_0x56947d,_0x559ff0){
return this instanceof _0xf0c964['Event']?(_0x56947d&&_0x56947d['type']?(this['originalEvent']=_0x56947d,this['type']=_0x56947d['type'],this['isDefaultPrevented']=_0x56947d['defaultPrevented']||void 0x0===_0x56947d['defaultPrevented']&&!0x1===_0x56947d['returnValue']?_0x4da280:_0x316cf9,this['target']=_0x56947d['target']&&0x3===_0x56947d['target']['nodeType']?_0x56947d['target']['parentNode']:_0x56947d['target'],this['currentTarget']=_0x56947d['currentTarget'],this['relatedTarget']=_0x56947d['relatedTarget']):this['type']=_0x56947d,_0x559ff0&&_0xf0c964['extend'](this,_0x559ff0),this['timeStamp']=_0x56947d&&_0x56947d['timeStamp']||_0xf0c964['now'](),void(this[_0xf0c964['expando']]=!0x0)):new _0xf0c964['Event'](_0x56947d,_0x559ff0);

},_0xf0c964['Event']['prototype']={
'constructor':_0xf0c964['Event'],'isDefaultPrevented':_0x316cf9,'isPropagationStopped':_0x316cf9,'isImmediatePropagationStopped':_0x316cf9,'isSimulated':!0x1,'preventDefault':function(){
var _0x145c06=this['originalEvent'];
this['isDefaultPrevented']=_0x4da280,_0x145c06&&!this['isSimulated']&&_0x145c06['preventDefault']();

},'stopPropagation':function(){
var _0x27d417=this['originalEvent'];
this['isPropagationStopped']=_0x4da280,_0x27d417&&!this['isSimulated']&&_0x27d417['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x26093b=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4da280,_0x26093b&&!this['isSimulated']&&_0x26093b['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0xf0c964['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x31ff28){
var _0xd165bd=_0x31ff28['button'];
return null==_0x31ff28['which']&&_0x7756d8['test'](_0x31ff28['type'])?null!=_0x31ff28['charCode']?_0x31ff28['charCode']:_0x31ff28['keyCode']:!_0x31ff28['which']&&void 0x0!==_0xd165bd&&_0x2afa81['test'](_0x31ff28['type'])?0x1&_0xd165bd?0x1:0x2&_0xd165bd?0x3:0x4&_0xd165bd?0x2:0x0:_0x31ff28['which'];

}
},_0xf0c964['event']['addProp']),_0xf0c964['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x457db4,_0x161c75){
_0xf0c964['event']['special'][_0x457db4]={
'delegateType':_0x161c75,'bindType':_0x161c75,'handle':function(_0x464453){
var _0x3b1215,_0x26ddac=_0x464453['relatedTarget'],_0x5be3d1=_0x464453['handleObj'];
return _0x26ddac&&(_0x26ddac===this||_0xf0c964['contains'](this,_0x26ddac))||(_0x464453['type']=_0x5be3d1['origType'],_0x3b1215=_0x5be3d1['handler']['apply'](this,arguments),_0x464453['type']=_0x161c75),_0x3b1215;

}
};

}),_0xf0c964['fn']['extend']({
'on':function(_0x350dac,_0x2e4124,_0x5aedae,_0x556377){
return _0x4bad01(this,_0x350dac,_0x2e4124,_0x5aedae,_0x556377);

},'one':function(_0x392fe5,_0x407ad0,_0x5bd2f1,_0x1ad286){
return _0x4bad01(this,_0x392fe5,_0x407ad0,_0x5bd2f1,_0x1ad286,0x1);

},'off':function(_0xb04736,_0x5c5b5f,_0xc68311){
var _0x5d7e3d,_0x4bc4c6;
if(_0xb04736&&_0xb04736['preventDefault']&&_0xb04736['handleObj'])return _0x5d7e3d=_0xb04736['handleObj'],_0xf0c964(_0xb04736['delegateTarget'])['off'](_0x5d7e3d['namespace']?_0x5d7e3d['origType']+'.'+_0x5d7e3d['namespace']:_0x5d7e3d['origType'],_0x5d7e3d['selector'],_0x5d7e3d['handler']),this;
if('object'==typeof _0xb04736){
for(_0x4bc4c6 in _0xb04736)this['off'](_0x4bc4c6,_0x5c5b5f,_0xb04736[_0x4bc4c6]);
return this;

}return!0x1!==_0x5c5b5f&&'function'!=typeof _0x5c5b5f||(_0xc68311=_0x5c5b5f,_0x5c5b5f=void 0x0),!0x1===_0xc68311&&(_0xc68311=_0x316cf9),this['each'](function(){
_0xf0c964['event']['remove'](this,_0xb04736,_0xc68311,_0x5c5b5f);

});

}
});
var _0x31a5f2=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x301d9b=/<script|<style|<link/i,_0x5e15ed=/checked\s*(?:[^=]|=\s*.checked.)/i,_0xc06992=/^true\/(.*)/,_0x5321a0=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xf0c964['extend']({
'htmlPrefilter':function(_0x5512ae){
return _0x5512ae['replace'](_0x31a5f2,'<$1></$2>');

},'clone':function(_0x4e7938,_0xf0307f,_0x2df56e){
var _0xfe8a19,_0x23e094,_0x2cce1c,_0x87879f,_0xb8301f=_0x4e7938['cloneNode'](!0x0),_0x313ecd=_0xf0c964['contains'](_0x4e7938['ownerDocument'],_0x4e7938);
if(!_0x968faa['noCloneChecked']&&!(0x1!==_0x4e7938['nodeType']&&0xb!==_0x4e7938['nodeType']||_0xf0c964['isXMLDoc'](_0x4e7938))){
_0x87879f=_0x108f71(_0xb8301f),_0x2cce1c=_0x108f71(_0x4e7938),_0xfe8a19=0x0;
for(_0x23e094=_0x2cce1c['length'];
_0xfe8a19<_0x23e094;
_0xfe8a19++){
var _0x3c95be=_0x2cce1c[_0xfe8a19],_0x175068=_0x87879f[_0xfe8a19],_0x2a63cd=_0x175068['nodeName']['toLowerCase']();
'input'===_0x2a63cd&&_0x284953['test'](_0x3c95be['type'])?_0x175068['checked']=_0x3c95be['checked']:'input'!==_0x2a63cd&&'textarea'!==_0x2a63cd||(_0x175068['defaultValue']=_0x3c95be['defaultValue']);

}
}if(_0xf0307f){
if(_0x2df56e){
_0x2cce1c=_0x2cce1c||_0x108f71(_0x4e7938),_0x87879f=_0x87879f||_0x108f71(_0xb8301f),_0xfe8a19=0x0;
for(_0x23e094=_0x2cce1c['length'];
_0xfe8a19<_0x23e094;
_0xfe8a19++)_0x157204(_0x2cce1c[_0xfe8a19],_0x87879f[_0xfe8a19]);

}else _0x157204(_0x4e7938,_0xb8301f);

}return _0x87879f=_0x108f71(_0xb8301f,'script'),0x0<_0x87879f['length']&&_0x3a4dd6(_0x87879f,!_0x313ecd&&_0x108f71(_0x4e7938,'script')),_0xb8301f;

},'cleanData':function(_0x19a422){
for(var _0x218a83,_0x5de309,_0x597af2,_0x25f9dd=_0xf0c964['event']['special'],_0x15c9b4=0x0;
void 0x0!==(_0x5de309=_0x19a422[_0x15c9b4]);
_0x15c9b4++)if(_0x143e3b(_0x5de309)){
if(_0x218a83=_0x5de309[_0x43c837['expando']]){
if(_0x218a83['events']){
for(_0x597af2 in _0x218a83['events'])_0x25f9dd[_0x597af2]?_0xf0c964['event']['remove'](_0x5de309,_0x597af2):_0xf0c964['removeEvent'](_0x5de309,_0x597af2,_0x218a83['handle']);

}_0x5de309[_0x43c837['expando']]=void 0x0;

}_0x5de309[_0x17fd33['expando']]&&(_0x5de309[_0x17fd33['expando']]=void 0x0);

}
}
}),_0xf0c964['fn']['extend']({
'detach':function(_0x59ff82){
return _0x44749f(this,_0x59ff82,!0x0);

},'remove':function(_0xb5caa0){
return _0x44749f(this,_0xb5caa0);

},'text':function(_0x40cd4a){
return _0x210331(this,function(_0x4999fe){
return void 0x0===_0x4999fe?_0xf0c964['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x4999fe);

});

},null,_0x40cd4a,arguments['length']);

},'append':function(){
return _0x330e08(this,arguments,function(_0x1eb521){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x255e9d(this,_0x1eb521)['appendChild'](_0x1eb521);

});

},'prepend':function(){
return _0x330e08(this,arguments,function(_0x3994bb){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x4518f4=_0x255e9d(this,_0x3994bb);
_0x4518f4['insertBefore'](_0x3994bb,_0x4518f4['firstChild']);

}
});

},'before':function(){
return _0x330e08(this,arguments,function(_0xa1930e){
this['parentNode']&&this['parentNode']['insertBefore'](_0xa1930e,this);

});

},'after':function(){
return _0x330e08(this,arguments,function(_0x496da1){
this['parentNode']&&this['parentNode']['insertBefore'](_0x496da1,this['nextSibling']);

});

},'empty':function(){
for(var _0x50a181,_0x1df2b2=0x0;
null!=(_0x50a181=this[_0x1df2b2]);
_0x1df2b2++)0x1===_0x50a181['nodeType']&&(_0xf0c964['cleanData'](_0x108f71(_0x50a181,!0x1)),_0x50a181['textContent']='');
return this;

},'clone':function(_0x2ee657,_0x156dc1){
return _0x2ee657=null!=_0x2ee657&&_0x2ee657,_0x156dc1=null==_0x156dc1?_0x2ee657:_0x156dc1,this['map'](function(){
return _0xf0c964['clone'](this,_0x2ee657,_0x156dc1);

});

},'html':function(_0x39a9f1){
return _0x210331(this,function(_0x1e5240){
var _0x5c796d=this[0x0]||{

},_0x2ea490=0x0,_0x1388b7=this['length'];
if(void 0x0===_0x1e5240&&0x1===_0x5c796d['nodeType'])return _0x5c796d['innerHTML'];
if('string'==typeof _0x1e5240&&!_0x301d9b['test'](_0x1e5240)&&!_0x1be74e[(_0x49a570['exec'](_0x1e5240)||['',''])[0x1]['toLowerCase']()]){
_0x1e5240=_0xf0c964['htmlPrefilter'](_0x1e5240);
try{
for(;
_0x2ea490<_0x1388b7;
_0x2ea490++)_0x5c796d=this[_0x2ea490]||{

},0x1===_0x5c796d['nodeType']&&(_0xf0c964['cleanData'](_0x108f71(_0x5c796d,!0x1)),_0x5c796d['innerHTML']=_0x1e5240);
_0x5c796d=0x0;

}catch(_0x158407){

}
}_0x5c796d&&this['empty']()['append'](_0x1e5240);

},null,_0x39a9f1,arguments['length']);

},'replaceWith':function(){
var _0x437d97=[];
return _0x330e08(this,arguments,function(_0xe1d285){
var _0x16e73d=this['parentNode'];
0x0>_0xf0c964['inArray'](this,_0x437d97)&&(_0xf0c964['cleanData'](_0x108f71(this)),_0x16e73d&&_0x16e73d['replaceChild'](_0xe1d285,this));

},_0x437d97);

}
}),_0xf0c964['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x89c0f5,_0x2888d1){
_0xf0c964['fn'][_0x89c0f5]=function(_0x155a6c){
for(var _0x10ff0f=[],_0xaa630b=_0xf0c964(_0x155a6c),_0x2e72f1=_0xaa630b['length']-0x1,_0x382ffb=0x0;
_0x382ffb<=_0x2e72f1;
_0x382ffb++)_0x155a6c=_0x382ffb===_0x2e72f1?this:this['clone'](!0x0),_0xf0c964(_0xaa630b[_0x382ffb])[_0x2888d1](_0x155a6c),_0x469137['apply'](_0x10ff0f,_0x155a6c['get']());
return this['pushStack'](_0x10ff0f);

};

});
var _0x3f4a81=/^margin/,_0x260116=RegExp('^('+_0x195e95+')(?!px)[a-z%]+$','i'),_0x11fedd=function(_0x10f8a1){
var _0x2248c9=_0x10f8a1['ownerDocument']['defaultView'];
return _0x2248c9&&_0x2248c9['opener']||(_0x2248c9=_0x4e07df),_0x2248c9['getComputedStyle'](_0x10f8a1);

},_0xfdc47f=function(){
if(_0x1b763c){
_0x1b763c['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x1b763c['innerHTML']='',_0x4d0237['appendChild'](_0xb7531f);
var _0x155d48=_0x4e07df['getComputedStyle'](_0x1b763c);
_0x4cdea2='1%'!==_0x155d48['top'],_0x48d603='2px'===_0x155d48['marginLeft'],_0x338b58='4px'===_0x155d48['width'],_0x1b763c['style']['marginRight']='50%',_0x1c85cd='4px'===_0x155d48['marginRight'],_0x4d0237['removeChild'](_0xb7531f),_0x1b763c=null;

}
},_0x4cdea2,_0x338b58,_0x1c85cd,_0x48d603,_0xb7531f=_0x3cfe3a['createElement']('div'),_0x1b763c=_0x3cfe3a['createElement']('div');
_0x1b763c['style']&&(_0x1b763c['style']['backgroundClip']='content-box',_0x1b763c['cloneNode'](!0x0)['style']['backgroundClip']='',_0x968faa['clearCloneStyle']='content-box'===_0x1b763c['style']['backgroundClip'],_0xb7531f['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xb7531f['appendChild'](_0x1b763c),_0xf0c964['extend'](_0x968faa,{
'pixelPosition':function(){
return _0xfdc47f(),_0x4cdea2;

},'boxSizingReliable':function(){
return _0xfdc47f(),_0x338b58;

},'pixelMarginRight':function(){
return _0xfdc47f(),_0x1c85cd;

},'reliableMarginLeft':function(){
return _0xfdc47f(),_0x48d603;

}
})),!0x0;
var _0x4206f6=/^(none|table(?!-c[ea]).+)/,_0x5b1759=/^--/,_0x42df1b={
'position':'absolute','visibility':'hidden','display':'block'
},_0x52f86f={
'letterSpacing':'0','fontWeight':'400'
},_0x443705=['Webkit','Moz','ms'],_0x135bac=_0x3cfe3a['createElement']('div')['style'];
_0xf0c964['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5b3ea3,_0x26beca){
if(_0x26beca){
var _0x2d23b7=_0x605e14(_0x5b3ea3,'opacity');
return''===_0x2d23b7?'1':_0x2d23b7;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x382879,_0x39f433,_0x33d276,_0x8d8e5a){
if(_0x382879&&0x3!==_0x382879['nodeType']&&0x8!==_0x382879['nodeType']&&_0x382879['style']){
var _0x54eca9,_0x589ce9,_0x15d6df,_0x31748e=_0xf0c964['camelCase'](_0x39f433),_0x56fae3=_0x5b1759['test'](_0x39f433),_0x357aec=_0x382879['style'];
return _0x56fae3||(_0x39f433=_0x11333b(_0x31748e)),_0x15d6df=_0xf0c964['cssHooks'][_0x39f433]||_0xf0c964['cssHooks'][_0x31748e],void 0x0===_0x33d276?_0x15d6df&&'get'in _0x15d6df&&void 0x0!==(_0x54eca9=_0x15d6df['get'](_0x382879,!0x1,_0x8d8e5a))?_0x54eca9:_0x357aec[_0x39f433]:(_0x589ce9=typeof _0x33d276,'string'===_0x589ce9&&(_0x54eca9=_0x1fd570['exec'](_0x33d276))&&_0x54eca9[0x1]&&(_0x33d276=_0x30fbe0(_0x382879,_0x39f433,_0x54eca9),_0x589ce9='number'),null!=_0x33d276&&_0x33d276===_0x33d276&&('number'===_0x589ce9&&(_0x33d276+=_0x54eca9&&_0x54eca9[0x3]||(_0xf0c964['cssNumber'][_0x31748e]?'':'px')),_0x968faa['clearCloneStyle']||''!==_0x33d276||0x0!==_0x39f433['indexOf']('background')||(_0x357aec[_0x39f433]='inherit'),_0x15d6df&&'set'in _0x15d6df&&void 0x0===(_0x33d276=_0x15d6df['set'](_0x382879,_0x33d276,_0x8d8e5a))||(_0x56fae3?_0x357aec['setProperty'](_0x39f433,_0x33d276):_0x357aec[_0x39f433]=_0x33d276)),void 0x0);

}
},'css':function(_0x4a09c6,_0x41d378,_0x2df2f4,_0xcaf1e2){
var _0x2bff59,_0x553aa6,_0x3b14a2,_0x5f27a3=_0xf0c964['camelCase'](_0x41d378);
return _0x5b1759['test'](_0x41d378)||(_0x41d378=_0x11333b(_0x5f27a3)),_0x3b14a2=_0xf0c964['cssHooks'][_0x41d378]||_0xf0c964['cssHooks'][_0x5f27a3],_0x3b14a2&&'get'in _0x3b14a2&&(_0x2bff59=_0x3b14a2['get'](_0x4a09c6,!0x0,_0x2df2f4)),void 0x0===_0x2bff59&&(_0x2bff59=_0x605e14(_0x4a09c6,_0x41d378,_0xcaf1e2)),'normal'===_0x2bff59&&_0x41d378 in _0x52f86f&&(_0x2bff59=_0x52f86f[_0x41d378]),''===_0x2df2f4||_0x2df2f4?(_0x553aa6=parseFloat(_0x2bff59),!0x0===_0x2df2f4||isFinite(_0x553aa6)?_0x553aa6||0x0:_0x2bff59):_0x2bff59;

}
}),_0xf0c964['each'](['height','width'],function(_0x23c876,_0x42dceb){
_0xf0c964['cssHooks'][_0x42dceb]={
'get':function(_0x1ed353,_0x12e892,_0x168f2f){
if(_0x12e892)return!_0x4206f6['test'](_0xf0c964['css'](_0x1ed353,'display'))||_0x1ed353['getClientRects']()['length']&&_0x1ed353['getBoundingClientRect']()['width']?_0x556d69(_0x1ed353,_0x42dceb,_0x168f2f):_0x1c9e63(_0x1ed353,_0x42df1b,function(){
return _0x556d69(_0x1ed353,_0x42dceb,_0x168f2f);

});

},'set':function(_0x2442e4,_0x37db60,_0x33a249){
var _0x45def0,_0x32f253=_0x33a249&&_0x11fedd(_0x2442e4);
return _0x33a249=_0x33a249&&_0x55d3b6(_0x2442e4,_0x42dceb,_0x33a249,'border-box'===_0xf0c964['css'](_0x2442e4,'boxSizing',!0x1,_0x32f253),_0x32f253),(_0x33a249&&(_0x45def0=_0x1fd570['exec'](_0x37db60))&&'px'!==(_0x45def0[0x3]||'px')&&(_0x2442e4['style'][_0x42dceb]=_0x37db60,_0x37db60=_0xf0c964['css'](_0x2442e4,_0x42dceb)),_0x2f0b75(_0x2442e4,_0x37db60,_0x33a249));

}
};

}),_0xf0c964['cssHooks']['marginLeft']=_0xc0a1d8(_0x968faa['reliableMarginLeft'],function(_0x198623,_0x5bd3f0){
if(_0x5bd3f0)return(parseFloat(_0x605e14(_0x198623,'marginLeft'))||_0x198623['getBoundingClientRect']()['left']-_0x1c9e63(_0x198623,{
'marginLeft':0x0
},function(){
return _0x198623['getBoundingClientRect']()['left'];

}))+'px';

}),_0xf0c964['each']({
'margin':'','padding':'','border':'Width'
},function(_0x15b829,_0x78cf66){
_0xf0c964['cssHooks'][_0x15b829+_0x78cf66]={
'expand':function(_0x48c1b5){
var _0x8d52e=0x0,_0x6f350c={

};
for(_0x48c1b5='string'==typeof _0x48c1b5?_0x48c1b5['split']('\x20'):[_0x48c1b5];
0x4>_0x8d52e;
_0x8d52e++)_0x6f350c[_0x15b829+_0x5db7f3[_0x8d52e]+_0x78cf66]=_0x48c1b5[_0x8d52e]||_0x48c1b5[_0x8d52e-0x2]||_0x48c1b5[0x0];
return _0x6f350c;

}
},_0x3f4a81['test'](_0x15b829)||(_0xf0c964['cssHooks'][_0x15b829+_0x78cf66]['set']=_0x2f0b75);

}),_0xf0c964['fn']['extend']({
'css':function(_0x18c9a5,_0x8a6270){
return _0x210331(this,function(_0x377e7e,_0x42f127,_0x559da2){
var _0x24a8b6,_0xe63d92={

},_0x3fa927=0x0;
if(Array['isArray'](_0x42f127)){
_0x559da2=_0x11fedd(_0x377e7e);
for(_0x24a8b6=_0x42f127['length'];
_0x3fa927<_0x24a8b6;
_0x3fa927++)_0xe63d92[_0x42f127[_0x3fa927]]=_0xf0c964['css'](_0x377e7e,_0x42f127[_0x3fa927],!0x1,_0x559da2);
return _0xe63d92;

}return void 0x0!==_0x559da2?_0xf0c964['style'](_0x377e7e,_0x42f127,_0x559da2):_0xf0c964['css'](_0x377e7e,_0x42f127);

},_0x18c9a5,_0x8a6270,0x1<arguments['length']);

}
}),_0xf0c964['Tween']=_0x3cf98f,_0x3cf98f['prototype']={
'constructor':_0x3cf98f,'init':function(_0x2dbd2c,_0x4ba144,_0x839cdf,_0x5f3760,_0x27e008,_0x38fd0f){
this['elem']=_0x2dbd2c,this['prop']=_0x839cdf,this['easing']=_0x27e008||_0xf0c964['easing']['_default'],this['options']=_0x4ba144,this['start']=this['now']=this['cur'](),this['end']=_0x5f3760,this['unit']=_0x38fd0f||(_0xf0c964['cssNumber'][_0x839cdf]?'':'px');

},'cur':function(){
var _0x26a2f8=_0x3cf98f['propHooks'][this['prop']];
return _0x26a2f8&&_0x26a2f8['get']?_0x26a2f8['get'](this):_0x3cf98f['propHooks']['_default']['get'](this);

},'run':function(_0x42fa43){
var _0x2d4b3b,_0x2e8b2a=_0x3cf98f['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x2d4b3b=_0xf0c964['easing'][this['easing']](_0x42fa43,this['options']['duration']*_0x42fa43,0x0,0x1,this['options']['duration']):this['pos']=_0x2d4b3b=_0x42fa43,this['now']=(this['end']-this['start'])*_0x2d4b3b+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2e8b2a&&_0x2e8b2a['set']?_0x2e8b2a['set'](this):_0x3cf98f['propHooks']['_default']['set'](this),this;

}
},_0x3cf98f['prototype']['init']['prototype']=_0x3cf98f['prototype'],_0x3cf98f['propHooks']={
'_default':{
'get':function(_0x295919){
var _0x62c0f0;
return 0x1!==_0x295919['elem']['nodeType']||null!=_0x295919['elem'][_0x295919['prop']]&&null==_0x295919['elem']['style'][_0x295919['prop']]?_0x295919['elem'][_0x295919['prop']]:(_0x62c0f0=_0xf0c964['css'](_0x295919['elem'],_0x295919['prop'],''),_0x62c0f0&&'auto'!==_0x62c0f0?_0x62c0f0:0x0);

},'set':function(_0x4136a9){
_0xf0c964['fx']['step'][_0x4136a9['prop']]?_0xf0c964['fx']['step'][_0x4136a9['prop']](_0x4136a9):0x1!==_0x4136a9['elem']['nodeType']||null==_0x4136a9['elem']['style'][_0xf0c964['cssProps'][_0x4136a9['prop']]]&&!_0xf0c964['cssHooks'][_0x4136a9['prop']]?_0x4136a9['elem'][_0x4136a9['prop']]=_0x4136a9['now']:_0xf0c964['style'](_0x4136a9['elem'],_0x4136a9['prop'],_0x4136a9['now']+_0x4136a9['unit']);

}
}
},_0x3cf98f['propHooks']['scrollTop']=_0x3cf98f['propHooks']['scrollLeft']={
'set':function(_0x467211){
_0x467211['elem']['nodeType']&&_0x467211['elem']['parentNode']&&(_0x467211['elem'][_0x467211['prop']]=_0x467211['now']);

}
},_0xf0c964['easing']={
'linear':function(_0x2fbb6b){
return _0x2fbb6b;

},'swing':function(_0x3b232c){
return 0.5-Math['cos'](_0x3b232c*Math['PI'])/0x2;

},'_default':'swing'
},_0xf0c964['fx']=_0x3cf98f['prototype']['init'],_0xf0c964['fx']['step']={

};
var _0x214486,_0x4003d0,_0x383479=/^(?:toggle|show|hide)$/,_0x577e25=/queueHooks$/;
_0xf0c964['Animation']=_0xf0c964['extend'](_0x5dd401,{
'tweeners':{
'*':[function(_0x1a8a3c,_0x123cc6){
var _0x51801f=this['createTween'](_0x1a8a3c,_0x123cc6);
return _0x30fbe0(_0x51801f['elem'],_0x1a8a3c,_0x1fd570['exec'](_0x123cc6),_0x51801f),_0x51801f;

}]
},'tweener':function(_0x1f0402,_0x1cc3ff){
_0xf0c964['isFunction'](_0x1f0402)?(_0x1cc3ff=_0x1f0402,_0x1f0402=['*']):_0x1f0402=_0x1f0402['match'](_0x4f1e1a);
for(var _0x29e2c0,_0xc133b6=0x0,_0x3179a1=_0x1f0402['length'];
_0xc133b6<_0x3179a1;
_0xc133b6++)_0x29e2c0=_0x1f0402[_0xc133b6],_0x5dd401['tweeners'][_0x29e2c0]=_0x5dd401['tweeners'][_0x29e2c0]||[],_0x5dd401['tweeners'][_0x29e2c0]['unshift'](_0x1cc3ff);

},'prefilters':[function(_0x54797d,_0x25ce70,_0x509ec8){
var _0x1c28ac,_0x561a45,_0x27587,_0x420d8f,_0x17f274,_0x16da7e,_0x2c33c7,_0x20b98d,_0x2e1774='width'in _0x25ce70||'height'in _0x25ce70,_0x577af9=this,_0x2adae2={

},_0x4f7b0a=_0x54797d['style'],_0x2a015a=_0x54797d['nodeType']&&_0x299be6(_0x54797d),_0xefab45=_0x43c837['get'](_0x54797d,'fxshow');
_0x509ec8['queue']||(_0x420d8f=_0xf0c964['_queueHooks'](_0x54797d,'fx'),null==_0x420d8f['unqueued']&&(_0x420d8f['unqueued']=0x0,_0x17f274=_0x420d8f['empty']['fire'],_0x420d8f['empty']['fire']=function(){
_0x420d8f['unqueued']||_0x17f274();

}),_0x420d8f['unqueued']++,_0x577af9['always'](function(){
_0x577af9['always'](function(){
_0x420d8f['unqueued']--,_0xf0c964['queue'](_0x54797d,'fx')['length']||_0x420d8f['empty']['fire']();

});

}));
for(_0x1c28ac in _0x25ce70)if(_0x561a45=_0x25ce70[_0x1c28ac],_0x383479['test'](_0x561a45)){
if(delete _0x25ce70[_0x1c28ac],_0x27587=_0x27587||'toggle'===_0x561a45,_0x561a45===(_0x2a015a?'hide':'show')){
if('show'!==_0x561a45||!_0xefab45||void 0x0===_0xefab45[_0x1c28ac])continue;
_0x2a015a=!0x0;

}_0x2adae2[_0x1c28ac]=_0xefab45&&_0xefab45[_0x1c28ac]||_0xf0c964['style'](_0x54797d,_0x1c28ac);

}if(_0x16da7e=!_0xf0c964['isEmptyObject'](_0x25ce70),_0x16da7e||!_0xf0c964['isEmptyObject'](_0x2adae2)){
for(_0x1c28ac in(_0x2e1774&&0x1===_0x54797d['nodeType']&&(_0x509ec8['overflow']=[_0x4f7b0a['overflow'],_0x4f7b0a['overflowX'],_0x4f7b0a['overflowY']],_0x2c33c7=_0xefab45&&_0xefab45['display'],null==_0x2c33c7&&(_0x2c33c7=_0x43c837['get'](_0x54797d,'display')),_0x20b98d=_0xf0c964['css'](_0x54797d,'display'),'none'===_0x20b98d&&(_0x2c33c7?_0x20b98d=_0x2c33c7:(_0x52c72c([_0x54797d],!0x0),_0x2c33c7=_0x54797d['style']['display']||_0x2c33c7,_0x20b98d=_0xf0c964['css'](_0x54797d,'display'),_0x52c72c([_0x54797d]))),('inline'===_0x20b98d||'inline-block'===_0x20b98d&&null!=_0x2c33c7)&&'none'===_0xf0c964['css'](_0x54797d,'float')&&(_0x16da7e||(_0x577af9['done'](function(){
_0x4f7b0a['display']=_0x2c33c7;

}),null==_0x2c33c7&&(_0x20b98d=_0x4f7b0a['display'],_0x2c33c7='none'===_0x20b98d?'':_0x20b98d)),_0x4f7b0a['display']='inline-block')),_0x509ec8['overflow']&&(_0x4f7b0a['overflow']='hidden',_0x577af9['always'](function(){
_0x4f7b0a['overflow']=_0x509ec8['overflow'][0x0],_0x4f7b0a['overflowX']=_0x509ec8['overflow'][0x1],_0x4f7b0a['overflowY']=_0x509ec8['overflow'][0x2];

})),_0x16da7e=!0x1,_0x2adae2))_0x16da7e||(_0xefab45?'hidden'in _0xefab45&&(_0x2a015a=_0xefab45['hidden']):_0xefab45=_0x43c837['access'](_0x54797d,'fxshow',{
'display':_0x2c33c7
}),_0x27587&&(_0xefab45['hidden']=!_0x2a015a),_0x2a015a&&_0x52c72c([_0x54797d],!0x0),_0x577af9['done'](function(){
_0x2a015a||_0x52c72c([_0x54797d]),_0x43c837['remove'](_0x54797d,'fxshow');
for(_0x1c28ac in _0x2adae2)_0xf0c964['style'](_0x54797d,_0x1c28ac,_0x2adae2[_0x1c28ac]);

})),_0x16da7e=_0x27c860(_0x2a015a?_0xefab45[_0x1c28ac]:0x0,_0x1c28ac,_0x577af9),_0x1c28ac in _0xefab45||(_0xefab45[_0x1c28ac]=_0x16da7e['start'],_0x2a015a&&(_0x16da7e['end']=_0x16da7e['start'],_0x16da7e['start']=0x0));

}
}],'prefilter':function(_0x567716,_0x43cdb0){
_0x43cdb0?_0x5dd401['prefilters']['unshift'](_0x567716):_0x5dd401['prefilters']['push'](_0x567716);

}
}),_0xf0c964['speed']=function(_0x4138ae,_0x43519c,_0x1208f9){
var _0x45434d=_0x4138ae&&'object'==typeof _0x4138ae?_0xf0c964['extend']({

},_0x4138ae):{
'complete':_0x1208f9||!_0x1208f9&&_0x43519c||_0xf0c964['isFunction'](_0x4138ae)&&_0x4138ae,'duration':_0x4138ae,'easing':_0x1208f9&&_0x43519c||_0x43519c&&!_0xf0c964['isFunction'](_0x43519c)&&_0x43519c
};
return _0xf0c964['fx']['off']?_0x45434d['duration']=0x0:'number'!=typeof _0x45434d['duration']&&(_0x45434d['duration']in _0xf0c964['fx']['speeds']?_0x45434d['duration']=_0xf0c964['fx']['speeds'][_0x45434d['duration']]:_0x45434d['duration']=_0xf0c964['fx']['speeds']['_default']),null!=_0x45434d['queue']&&!0x0!==_0x45434d['queue']||(_0x45434d['queue']='fx'),_0x45434d['old']=_0x45434d['complete'],_0x45434d['complete']=function(){
_0xf0c964['isFunction'](_0x45434d['old'])&&_0x45434d['old']['call'](this),_0x45434d['queue']&&_0xf0c964['dequeue'](this,_0x45434d['queue']);

},_0x45434d;

},_0xf0c964['fn']['extend']({
'fadeTo':function(_0x44199d,_0xea8d30,_0xc581d4,_0x3bddfa){
return this['filter'](_0x299be6)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0xea8d30
},_0x44199d,_0xc581d4,_0x3bddfa);

},'animate':function(_0x3b7404,_0x1ab750,_0x39a00b,_0x4a0d6b){
var _0x4ebfed=_0xf0c964['isEmptyObject'](_0x3b7404),_0x560897=_0xf0c964['speed'](_0x1ab750,_0x39a00b,_0x4a0d6b);
return _0x1ab750=function(){
var _0x1ec52f=_0x5dd401(this,_0xf0c964['extend']({

},_0x3b7404),_0x560897);
(_0x4ebfed||_0x43c837['get'](this,'finish'))&&_0x1ec52f['stop'](!0x0);

},(_0x1ab750['finish']=_0x1ab750,_0x4ebfed||!0x1===_0x560897['queue']?this['each'](_0x1ab750):this['queue'](_0x560897['queue'],_0x1ab750));

},'stop':function(_0x51a794,_0x57a29a,_0x5042dd){
var _0x1849d7=function(_0x508dfa){
var _0x5cb5e0=_0x508dfa['stop'];
delete _0x508dfa['stop'],_0x5cb5e0(_0x5042dd);

};
return'string'!=typeof _0x51a794&&(_0x5042dd=_0x57a29a,_0x57a29a=_0x51a794,_0x51a794=void 0x0),_0x57a29a&&!0x1!==_0x51a794&&this['queue'](_0x51a794||'fx',[]),this['each'](function(){
var _0x247dc4=!0x0,_0x307d13=null!=_0x51a794&&_0x51a794+'queueHooks',_0x171196=_0xf0c964['timers'],_0x33c165=_0x43c837['get'](this);
if(_0x307d13)_0x33c165[_0x307d13]&&_0x33c165[_0x307d13]['stop']&&_0x1849d7(_0x33c165[_0x307d13]);
else{
for(_0x307d13 in _0x33c165)_0x33c165[_0x307d13]&&_0x33c165[_0x307d13]['stop']&&_0x577e25['test'](_0x307d13)&&_0x1849d7(_0x33c165[_0x307d13]);

}for(_0x307d13=_0x171196['length'];
_0x307d13--;
)_0x171196[_0x307d13]['elem']!==this||null!=_0x51a794&&_0x171196[_0x307d13]['queue']!==_0x51a794||(_0x171196[_0x307d13]['anim']['stop'](_0x5042dd),_0x247dc4=!0x1,_0x171196['splice'](_0x307d13,0x1));
!_0x247dc4&&_0x5042dd||_0xf0c964['dequeue'](this,_0x51a794);

});

},'finish':function(_0x463057){
return!0x1!==_0x463057&&(_0x463057=_0x463057||'fx'),this['each'](function(){
var _0x1e7d34,_0x3c57ec=_0x43c837['get'](this),_0x13d424=_0x3c57ec[_0x463057+'queue'];
_0x1e7d34=_0x3c57ec[_0x463057+'queueHooks'];
var _0x28b2be=_0xf0c964['timers'],_0x537959=_0x13d424?_0x13d424['length']:0x0;
_0x3c57ec['finish']=!0x0,_0xf0c964['queue'](this,_0x463057,[]),_0x1e7d34&&_0x1e7d34['stop']&&_0x1e7d34['stop']['call'](this,!0x0);
for(_0x1e7d34=_0x28b2be['length'];
_0x1e7d34--;
)_0x28b2be[_0x1e7d34]['elem']===this&&_0x28b2be[_0x1e7d34]['queue']===_0x463057&&(_0x28b2be[_0x1e7d34]['anim']['stop'](!0x0),_0x28b2be['splice'](_0x1e7d34,0x1));
for(_0x1e7d34=0x0;
_0x1e7d34<_0x537959;
_0x1e7d34++)_0x13d424[_0x1e7d34]&&_0x13d424[_0x1e7d34]['finish']&&_0x13d424[_0x1e7d34]['finish']['call'](this);
delete _0x3c57ec['finish'];

});

}
}),_0xf0c964['each'](['toggle','show','hide'],function(_0x1e4553,_0x11fb95){
var _0x2b974c=_0xf0c964['fn'][_0x11fb95];
_0xf0c964['fn'][_0x11fb95]=function(_0x1ed73c,_0x597eff,_0x4bbc83){
return null==_0x1ed73c||'boolean'==typeof _0x1ed73c?_0x2b974c['apply'](this,arguments):this['animate'](_0x15aa29(_0x11fb95,!0x0),_0x1ed73c,_0x597eff,_0x4bbc83);

};

}),_0xf0c964['each']({
'slideDown':_0x15aa29('show'),'slideUp':_0x15aa29('hide'),'slideToggle':_0x15aa29('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x29b662,_0x302f6a){
_0xf0c964['fn'][_0x29b662]=function(_0x158f2a,_0xfc0d66,_0x1c8fa6){
return this['animate'](_0x302f6a,_0x158f2a,_0xfc0d66,_0x1c8fa6);

};

}),_0xf0c964['timers']=[],_0xf0c964['fx']['tick']=function(){
var _0x5a4f2c,_0x3c6ff5=0x0,_0x1f473a=_0xf0c964['timers'];
for(_0x214486=_0xf0c964['now']();
_0x3c6ff5<_0x1f473a['length'];
_0x3c6ff5++)_0x5a4f2c=_0x1f473a[_0x3c6ff5],_0x5a4f2c()||_0x1f473a[_0x3c6ff5]!==_0x5a4f2c||_0x1f473a['splice'](_0x3c6ff5--,0x1);
_0x1f473a['length']||_0xf0c964['fx']['stop'](),_0x214486=void 0x0;

},_0xf0c964['fx']['timer']=function(_0x435ab7){
_0xf0c964['timers']['push'](_0x435ab7),_0xf0c964['fx']['start']();

},_0xf0c964['fx']['interval']=0xd,_0xf0c964['fx']['start']=function(){
_0x4003d0||(_0x4003d0=!0x0,_0x2ba638());

},_0xf0c964['fx']['stop']=function(){
_0x4003d0=null;

},_0xf0c964['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0xf0c964['fn']['delay']=function(_0x267c22,_0x172bfd){
return _0x267c22=_0xf0c964['fx']?_0xf0c964['fx']['speeds'][_0x267c22]||_0x267c22:_0x267c22,_0x172bfd=_0x172bfd||'fx',this['queue'](_0x172bfd,function(_0x568c17,_0xeb6986){
var _0x1898fb=_0x4e07df['setTimeout'](_0x568c17,_0x267c22);
_0xeb6986['stop']=function(){
_0x4e07df['clearTimeout'](_0x1898fb);

};

});

};
var _0x2da5a4=_0x3cfe3a['createElement']('input'),_0x2e015f=_0x3cfe3a['createElement']('select')['appendChild'](_0x3cfe3a['createElement']('option'));
_0x2da5a4['type']='checkbox',_0x968faa['checkOn']=''!==_0x2da5a4['value'],_0x968faa['optSelected']=_0x2e015f['selected'],_0x2da5a4=_0x3cfe3a['createElement']('input'),_0x2da5a4['value']='t',_0x2da5a4['type']='radio',_0x968faa['radioValue']='t'===_0x2da5a4['value'];
var _0x1ed598,_0x482023=_0xf0c964['expr']['attrHandle'];
_0xf0c964['fn']['extend']({
'attr':function(_0x2b4734,_0x298539){
return _0x210331(this,_0xf0c964['attr'],_0x2b4734,_0x298539,0x1<arguments['length']);

},'removeAttr':function(_0x2da943){
return this['each'](function(){
_0xf0c964['removeAttr'](this,_0x2da943);

});

}
}),_0xf0c964['extend']({
'attr':function(_0x8c3c1a,_0x15e7c2,_0x89f5e){
var _0x2f6592,_0x1c7334,_0x34acd4=_0x8c3c1a['nodeType'];
if(0x3!==_0x34acd4&&0x8!==_0x34acd4&&0x2!==_0x34acd4)return'undefined'==typeof _0x8c3c1a['getAttribute']?_0xf0c964['prop'](_0x8c3c1a,_0x15e7c2,_0x89f5e):(0x1===_0x34acd4&&_0xf0c964['isXMLDoc'](_0x8c3c1a)||(_0x1c7334=_0xf0c964['attrHooks'][_0x15e7c2['toLowerCase']()]||(_0xf0c964['expr']['match']['bool']['test'](_0x15e7c2)?_0x1ed598:void 0x0)),void 0x0!==_0x89f5e?null===_0x89f5e?void _0xf0c964['removeAttr'](_0x8c3c1a,_0x15e7c2):_0x1c7334&&'set'in _0x1c7334&&void 0x0!==(_0x2f6592=_0x1c7334['set'](_0x8c3c1a,_0x89f5e,_0x15e7c2))?_0x2f6592:(_0x8c3c1a['setAttribute'](_0x15e7c2,_0x89f5e+''),_0x89f5e):_0x1c7334&&'get'in _0x1c7334&&null!==(_0x2f6592=_0x1c7334['get'](_0x8c3c1a,_0x15e7c2))?_0x2f6592:(_0x2f6592=_0xf0c964['find']['attr'](_0x8c3c1a,_0x15e7c2),null==_0x2f6592?void 0x0:_0x2f6592));

},'attrHooks':{
'type':{
'set':function(_0x3f23d2,_0x1ba537){
if(!_0x968faa['radioValue']&&'radio'===_0x1ba537&&_0x5b9aac(_0x3f23d2,'input')){
var _0x44030b=_0x3f23d2['value'];
return _0x3f23d2['setAttribute']('type',_0x1ba537),_0x44030b&&(_0x3f23d2['value']=_0x44030b),_0x1ba537;

}
}
}
},'removeAttr':function(_0x4b1daf,_0x1ac2cc){
var _0x1f0353,_0x112b96=0x0,_0x357f6f=_0x1ac2cc&&_0x1ac2cc['match'](_0x4f1e1a);
if(_0x357f6f&&0x1===_0x4b1daf['nodeType']){
for(;
_0x1f0353=_0x357f6f[_0x112b96++];
)_0x4b1daf['removeAttribute'](_0x1f0353);

}
}
}),_0x1ed598={
'set':function(_0x552980,_0x563060,_0x3ce4af){
return!0x1===_0x563060?_0xf0c964['removeAttr'](_0x552980,_0x3ce4af):_0x552980['setAttribute'](_0x3ce4af,_0x3ce4af),_0x3ce4af;

}
},_0xf0c964['each'](_0xf0c964['expr']['match']['bool']['source']['match'](/\w+/g),function(_0xdb1c04,_0x5e95a2){
var _0x1b1ddf=_0x482023[_0x5e95a2]||_0xf0c964['find']['attr'];
_0x482023[_0x5e95a2]=function(_0x10afa9,_0x6c3be5,_0x2356fc){
var _0x5d0701,_0x25a78c,_0x49b93b=_0x6c3be5['toLowerCase']();
return _0x2356fc||(_0x25a78c=_0x482023[_0x49b93b],_0x482023[_0x49b93b]=_0x5d0701,_0x5d0701=null!=_0x1b1ddf(_0x10afa9,_0x6c3be5,_0x2356fc)?_0x49b93b:null,_0x482023[_0x49b93b]=_0x25a78c),_0x5d0701;

};

});
var _0x4eebc5=/^(?:input|select|textarea|button)$/i,_0x55afe7=/^(?:a|area)$/i;
_0xf0c964['fn']['extend']({
'prop':function(_0xceb53d,_0x1e29aa){
return _0x210331(this,_0xf0c964['prop'],_0xceb53d,_0x1e29aa,0x1<arguments['length']);

},'removeProp':function(_0x39e603){
return this['each'](function(){
delete this[_0xf0c964['propFix'][_0x39e603]||_0x39e603];

});

}
}),_0xf0c964['extend']({
'prop':function(_0x44aeca,_0x21f862,_0x2e04a0){
var _0x1602b6,_0x291fe1,_0x3b87d9=_0x44aeca['nodeType'];
if(0x3!==_0x3b87d9&&0x8!==_0x3b87d9&&0x2!==_0x3b87d9)return 0x1===_0x3b87d9&&_0xf0c964['isXMLDoc'](_0x44aeca)||(_0x21f862=_0xf0c964['propFix'][_0x21f862]||_0x21f862,_0x291fe1=_0xf0c964['propHooks'][_0x21f862]),void 0x0!==_0x2e04a0?_0x291fe1&&'set'in _0x291fe1&&void 0x0!==(_0x1602b6=_0x291fe1['set'](_0x44aeca,_0x2e04a0,_0x21f862))?_0x1602b6:_0x44aeca[_0x21f862]=_0x2e04a0:_0x291fe1&&'get'in _0x291fe1&&null!==(_0x1602b6=_0x291fe1['get'](_0x44aeca,_0x21f862))?_0x1602b6:_0x44aeca[_0x21f862];

},'propHooks':{
'tabIndex':{
'get':function(_0x5162ef){
var _0x47382b=_0xf0c964['find']['attr'](_0x5162ef,'tabindex');
return _0x47382b?parseInt(_0x47382b,0xa):_0x4eebc5['test'](_0x5162ef['nodeName'])||_0x55afe7['test'](_0x5162ef['nodeName'])&&_0x5162ef['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x968faa['optSelected']||(_0xf0c964['propHooks']['selected']={
'get':function(_0x25b39c){
return _0x25b39c=_0x25b39c['parentNode'],(_0x25b39c&&_0x25b39c['parentNode']&&_0x25b39c['parentNode']['selectedIndex'],null);

},'set':function(_0x5673ed){
_0x5673ed=_0x5673ed['parentNode'],_0x5673ed&&(_0x5673ed['selectedIndex'],_0x5673ed['parentNode']&&_0x5673ed['parentNode']['selectedIndex']);

}
}),_0xf0c964['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xf0c964['propFix'][this['toLowerCase']()]=this;

}),_0xf0c964['fn']['extend']({
'addClass':function(_0x4382fd){
var _0x178d31,_0x50f4be,_0x474aa5,_0x218138,_0x9865bc,_0x32bf26,_0x41dca7=0x0;
if(_0xf0c964['isFunction'](_0x4382fd))return this['each'](function(_0xa1648f){
_0xf0c964(this)['addClass'](_0x4382fd['call'](this,_0xa1648f,_0x290bd5(this)));

});
if('string'==typeof _0x4382fd&&_0x4382fd){
for(_0x178d31=_0x4382fd['match'](_0x4f1e1a)||[];
_0x50f4be=this[_0x41dca7++];
)if(_0x218138=_0x290bd5(_0x50f4be),_0x474aa5=0x1===_0x50f4be['nodeType']&&'\x20'+_0x294f9f(_0x218138)+'\x20'){
for(_0x32bf26=0x0;
_0x9865bc=_0x178d31[_0x32bf26++];
)0x0>_0x474aa5['indexOf']('\x20'+_0x9865bc+'\x20')&&(_0x474aa5+=_0x9865bc+'\x20');
_0x474aa5=_0x294f9f(_0x474aa5),_0x218138!==_0x474aa5&&_0x50f4be['setAttribute']('class',_0x474aa5);

}
}return this;

},'removeClass':function(_0x1cbe18){
var _0xf188cd,_0x5adf91,_0x5c8e3d,_0x4d7fda,_0x36dad8,_0x428391,_0x39a4a1=0x0;
if(_0xf0c964['isFunction'](_0x1cbe18))return this['each'](function(_0x3fa1d6){
_0xf0c964(this)['removeClass'](_0x1cbe18['call'](this,_0x3fa1d6,_0x290bd5(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1cbe18&&_0x1cbe18){
for(_0xf188cd=_0x1cbe18['match'](_0x4f1e1a)||[];
_0x5adf91=this[_0x39a4a1++];
)if(_0x4d7fda=_0x290bd5(_0x5adf91),_0x5c8e3d=0x1===_0x5adf91['nodeType']&&'\x20'+_0x294f9f(_0x4d7fda)+'\x20'){
for(_0x428391=0x0;
_0x36dad8=_0xf188cd[_0x428391++];
)for(;
-0x1<_0x5c8e3d['indexOf']('\x20'+_0x36dad8+'\x20');
)_0x5c8e3d=_0x5c8e3d['replace']('\x20'+_0x36dad8+'\x20','\x20');
_0x5c8e3d=_0x294f9f(_0x5c8e3d),_0x4d7fda!==_0x5c8e3d&&_0x5adf91['setAttribute']('class',_0x5c8e3d);

}
}return this;

},'toggleClass':function(_0x455358,_0x4e1d84){
var _0x5195c4=typeof _0x455358;
return'boolean'==typeof _0x4e1d84&&'string'===_0x5195c4?_0x4e1d84?this['addClass'](_0x455358):this['removeClass'](_0x455358):_0xf0c964['isFunction'](_0x455358)?this['each'](function(_0x3f4a6d){
_0xf0c964(this)['toggleClass'](_0x455358['call'](this,_0x3f4a6d,_0x290bd5(this),_0x4e1d84),_0x4e1d84);

}):this['each'](function(){
var _0x2f2201,_0x397e4d,_0x5a7e36,_0x34e3dd;
if('string'===_0x5195c4){
_0x397e4d=0x0,_0x5a7e36=_0xf0c964(this);
for(_0x34e3dd=_0x455358['match'](_0x4f1e1a)||[];
_0x2f2201=_0x34e3dd[_0x397e4d++];
)_0x5a7e36['hasClass'](_0x2f2201)?_0x5a7e36['removeClass'](_0x2f2201):_0x5a7e36['addClass'](_0x2f2201);

}else void 0x0!==_0x455358&&'boolean'!==_0x5195c4||(_0x2f2201=_0x290bd5(this),_0x2f2201&&_0x43c837['set'](this,'__className__',_0x2f2201),this['setAttribute']&&this['setAttribute']('class',_0x2f2201||!0x1===_0x455358?'':_0x43c837['get'](this,'__className__')||''));

});

},'hasClass':function(_0x47a129){
var _0xe0255f,_0x1597cd=0x0;
for(_0x47a129='\x20'+_0x47a129+'\x20';
_0xe0255f=this[_0x1597cd++];
)if(0x1===_0xe0255f['nodeType']&&-0x1<('\x20'+_0x294f9f(_0x290bd5(_0xe0255f))+'\x20')['indexOf'](_0x47a129))return!0x0;
return!0x1;

}
});
var _0x188d38=/\r/g;
_0xf0c964['fn']['extend']({
'val':function(_0x17f30f){
var _0x2d7ef5,_0x2b1bdd,_0x59a7dd,_0x32a8e=this[0x0];
if(arguments['length'])return _0x59a7dd=_0xf0c964['isFunction'](_0x17f30f),this['each'](function(_0x1a27da){
var _0x3cfd2e;
0x1===this['nodeType']&&(_0x3cfd2e=_0x59a7dd?_0x17f30f['call'](this,_0x1a27da,_0xf0c964(this)['val']()):_0x17f30f,null==_0x3cfd2e?_0x3cfd2e='':'number'==typeof _0x3cfd2e?_0x3cfd2e+='':Array['isArray'](_0x3cfd2e)&&(_0x3cfd2e=_0xf0c964['map'](_0x3cfd2e,function(_0x53d722){
return null==_0x53d722?'':_0x53d722+'';

})),_0x2d7ef5=_0xf0c964['valHooks'][this['type']]||_0xf0c964['valHooks'][this['nodeName']['toLowerCase']()],_0x2d7ef5&&'set'in _0x2d7ef5&&void 0x0!==_0x2d7ef5['set'](this,_0x3cfd2e,'value')||(this['value']=_0x3cfd2e));

});
if(_0x32a8e)return _0x2d7ef5=_0xf0c964['valHooks'][_0x32a8e['type']]||_0xf0c964['valHooks'][_0x32a8e['nodeName']['toLowerCase']()],_0x2d7ef5&&'get'in _0x2d7ef5&&void 0x0!==(_0x2b1bdd=_0x2d7ef5['get'](_0x32a8e,'value'))?_0x2b1bdd:(_0x2b1bdd=_0x32a8e['value'],'string'==typeof _0x2b1bdd?_0x2b1bdd['replace'](_0x188d38,''):null==_0x2b1bdd?'':_0x2b1bdd);

}
}),_0xf0c964['extend']({
'valHooks':{
'option':{
'get':function(_0xd7f6f5){
var _0x347955=_0xf0c964['find']['attr'](_0xd7f6f5,'value');
return null!=_0x347955?_0x347955:_0x294f9f(_0xf0c964['text'](_0xd7f6f5));

}
},'select':{
'get':function(_0x3c1015){
var _0x50d4a5,_0x1cfc6b,_0xbda783=_0x3c1015['options'],_0x19b330=_0x3c1015['selectedIndex'],_0x2a2197='select-one'===_0x3c1015['type'],_0x35735d=_0x2a2197?null:[],_0x546f46=_0x2a2197?_0x19b330+0x1:_0xbda783['length'];
for(_0x1cfc6b=0x0>_0x19b330?_0x546f46:_0x2a2197?_0x19b330:0x0;
_0x1cfc6b<_0x546f46;
_0x1cfc6b++)if(_0x50d4a5=_0xbda783[_0x1cfc6b],(_0x50d4a5['selected']||_0x1cfc6b===_0x19b330)&&!_0x50d4a5['disabled']&&(!_0x50d4a5['parentNode']['disabled']||!_0x5b9aac(_0x50d4a5['parentNode'],'optgroup'))){
if(_0x3c1015=_0xf0c964(_0x50d4a5)['val'](),_0x2a2197)return _0x3c1015;
_0x35735d['push'](_0x3c1015);

}return _0x35735d;

},'set':function(_0x109ddd,_0x2b7e91){
for(var _0x5392f3,_0x1254d3,_0x197707=_0x109ddd['options'],_0x1e61b9=_0xf0c964['makeArray'](_0x2b7e91),_0x52c588=_0x197707['length'];
_0x52c588--;
)_0x1254d3=_0x197707[_0x52c588],(_0x1254d3['selected']=-0x1<_0xf0c964['inArray'](_0xf0c964['valHooks']['option']['get'](_0x1254d3),_0x1e61b9))&&(_0x5392f3=!0x0);
return _0x5392f3||(_0x109ddd['selectedIndex']=-0x1),_0x1e61b9;

}
}
}
}),_0xf0c964['each'](['radio','checkbox'],function(){
_0xf0c964['valHooks'][this]={
'set':function(_0x93dc85,_0x27a6cc){
if(Array['isArray'](_0x27a6cc))return _0x93dc85['checked']=-0x1<_0xf0c964['inArray'](_0xf0c964(_0x93dc85)['val'](),_0x27a6cc);

}
},_0x968faa['checkOn']||(_0xf0c964['valHooks'][this]['get']=function(_0x497bf8){
return null===_0x497bf8['getAttribute']('value')?'on':_0x497bf8['value'];

});

});
var _0x5e7dd6=/^(?:focusinfocus|focusoutblur)$/;
_0xf0c964['extend'](_0xf0c964['event'],{
'trigger':function(_0x42fe75,_0xf2a05d,_0x325027,_0x37db95){
var _0x4af76f,_0x2248a8,_0x28885d,_0x5ecfd9,_0x25cb59,_0x548c03,_0x6ae742,_0x2a9239=[_0x325027||_0x3cfe3a],_0x190156=_0x26b7ea['call'](_0x42fe75,'type')?_0x42fe75['type']:_0x42fe75;
_0x4af76f=_0x26b7ea['call'](_0x42fe75,'namespace')?_0x42fe75['namespace']['split']('.'):[];
if(_0x2248a8=_0x28885d=_0x325027=_0x325027||_0x3cfe3a,0x3!==_0x325027['nodeType']&&0x8!==_0x325027['nodeType']&&!_0x5e7dd6['test'](_0x190156+_0xf0c964['event']['triggered'])&&(-0x1<_0x190156['indexOf']('.')&&(_0x4af76f=_0x190156['split']('.'),_0x190156=_0x4af76f['shift'](),_0x4af76f['sort']()),_0x25cb59=0x0>_0x190156['indexOf'](':')&&'on'+_0x190156,_0x42fe75=_0x42fe75[_0xf0c964['expando']]?_0x42fe75:new _0xf0c964['Event'](_0x190156,'object'==typeof _0x42fe75&&_0x42fe75),_0x42fe75['isTrigger']=_0x37db95?0x2:0x3,_0x42fe75['namespace']=_0x4af76f['join']('.'),_0x42fe75['rnamespace']=_0x42fe75['namespace']?RegExp('(^|\x5c.)'+_0x4af76f['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x42fe75['result']=void 0x0,_0x42fe75['target']||(_0x42fe75['target']=_0x325027),_0xf2a05d=null==_0xf2a05d?[_0x42fe75]:_0xf0c964['makeArray'](_0xf2a05d,[_0x42fe75]),_0x6ae742=_0xf0c964['event']['special'][_0x190156]||{

},_0x37db95||!_0x6ae742['trigger']||!0x1!==_0x6ae742['trigger']['apply'](_0x325027,_0xf2a05d))){
if(!_0x37db95&&!_0x6ae742['noBubble']&&!_0xf0c964['isWindow'](_0x325027)){
_0x5ecfd9=_0x6ae742['delegateType']||_0x190156;
for(_0x5e7dd6['test'](_0x5ecfd9+_0x190156)||(_0x2248a8=_0x2248a8['parentNode']);
_0x2248a8;
_0x2248a8=_0x2248a8['parentNode'])_0x2a9239['push'](_0x2248a8),_0x28885d=_0x2248a8;
_0x28885d===(_0x325027['ownerDocument']||_0x3cfe3a)&&_0x2a9239['push'](_0x28885d['defaultView']||_0x28885d['parentWindow']||_0x4e07df);

}for(_0x4af76f=0x0;
(_0x2248a8=_0x2a9239[_0x4af76f++])&&!_0x42fe75['isPropagationStopped']();
)_0x42fe75['type']=0x1<_0x4af76f?_0x5ecfd9:_0x6ae742['bindType']||_0x190156,(_0x548c03=(_0x43c837['get'](_0x2248a8,'events')||{

})[_0x42fe75['type']]&&_0x43c837['get'](_0x2248a8,'handle'))&&_0x548c03['apply'](_0x2248a8,_0xf2a05d),(_0x548c03=_0x25cb59&&_0x2248a8[_0x25cb59])&&_0x548c03['apply']&&_0x143e3b(_0x2248a8)&&(_0x42fe75['result']=_0x548c03['apply'](_0x2248a8,_0xf2a05d),!0x1===_0x42fe75['result']&&_0x42fe75['preventDefault']());
return _0x42fe75['type']=_0x190156,_0x37db95||_0x42fe75['isDefaultPrevented']()||_0x6ae742['_default']&&!0x1!==_0x6ae742['_default']['apply'](_0x2a9239['pop'](),_0xf2a05d)||!_0x143e3b(_0x325027)||_0x25cb59&&_0xf0c964['isFunction'](_0x325027[_0x190156])&&!_0xf0c964['isWindow'](_0x325027)&&(_0x28885d=_0x325027[_0x25cb59],_0x28885d&&(_0x325027[_0x25cb59]=null),_0xf0c964['event']['triggered']=_0x190156,_0x325027[_0x190156](),_0xf0c964['event']['triggered']=void 0x0,_0x28885d&&(_0x325027[_0x25cb59]=_0x28885d)),_0x42fe75['result'];

}
},'simulate':function(_0x48e2f5,_0x517faf,_0x2aee4a){
_0x48e2f5=_0xf0c964['extend'](new _0xf0c964['Event'](),_0x2aee4a,{
'type':_0x48e2f5,'isSimulated':!0x0
}),_0xf0c964['event']['trigger'](_0x48e2f5,null,_0x517faf);

}
}),_0xf0c964['fn']['extend']({
'trigger':function(_0x344d11,_0x3e1f97){
return this['each'](function(){
_0xf0c964['event']['trigger'](_0x344d11,_0x3e1f97,this);

});

},'triggerHandler':function(_0x1438e7,_0x297ca3){
var _0x268d11=this[0x0];
if(_0x268d11)return _0xf0c964['event']['trigger'](_0x1438e7,_0x297ca3,_0x268d11,!0x0);

}
}),_0xf0c964['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x311733,_0x83d6bd){
_0xf0c964['fn'][_0x83d6bd]=function(_0x583e75,_0x1cef20){
return 0x0<arguments['length']?this['on'](_0x83d6bd,null,_0x583e75,_0x1cef20):this['trigger'](_0x83d6bd);

};

}),_0xf0c964['fn']['extend']({
'hover':function(_0x100d2c,_0x3d94d7){
return this['mouseenter'](_0x100d2c)['mouseleave'](_0x3d94d7||_0x100d2c);

}
}),_0x968faa['focusin']='onfocusin'in _0x4e07df,_0x968faa['focusin']||_0xf0c964['each']({
'focus':'focusin','blur':'focusout'
},function(_0x39a6f8,_0x4893ce){
var _0x34b130=function(_0x4464e1){
_0xf0c964['event']['simulate'](_0x4893ce,_0x4464e1['target'],_0xf0c964['event']['fix'](_0x4464e1));

};
_0xf0c964['event']['special'][_0x4893ce]={
'setup':function(){
var _0x4dab39=this['ownerDocument']||this,_0x5df242=_0x43c837['access'](_0x4dab39,_0x4893ce);
_0x5df242||_0x4dab39['addEventListener'](_0x39a6f8,_0x34b130,!0x0),_0x43c837['access'](_0x4dab39,_0x4893ce,(_0x5df242||0x0)+0x1);

},'teardown':function(){
var _0x1c7a4e=this['ownerDocument']||this,_0x4ccac9=_0x43c837['access'](_0x1c7a4e,_0x4893ce)-0x1;
_0x4ccac9?_0x43c837['access'](_0x1c7a4e,_0x4893ce,_0x4ccac9):(_0x1c7a4e['removeEventListener'](_0x39a6f8,_0x34b130,!0x0),_0x43c837['remove'](_0x1c7a4e,_0x4893ce));

}
};

});
var _0x32ec3=_0x4e07df['location'],_0x1b894a=_0xf0c964['now'](),_0x2544e2=/\?/;
_0xf0c964['parseXML']=function(_0x3e0dbc){
var _0x5cf026;
if(!_0x3e0dbc||'string'!=typeof _0x3e0dbc)return null;
try{
_0x5cf026=new _0x4e07df['DOMParser']()['parseFromString'](_0x3e0dbc,'text/xml');

}catch(_0xd619c9){
_0x5cf026=void 0x0;

}return _0x5cf026&&!_0x5cf026['getElementsByTagName']('parsererror')['length']||_0xf0c964['error']('Invalid\x20XML:\x20'+_0x3e0dbc),_0x5cf026;

};
var _0x106807=/\[\]$/,_0xc5f8a=/\r?\n/g,_0x38b3a6=/^(?:submit|button|image|reset|file)$/i,_0x17189b=/^(?:input|select|textarea|keygen)/i;
_0xf0c964['param']=function(_0x451f33,_0x550c03){
var _0x34356f,_0x48731a=[],_0x154f1a=function(_0x481079,_0x135c2a){
var _0x3fbd84=_0xf0c964['isFunction'](_0x135c2a)?_0x135c2a():_0x135c2a;
_0x48731a[_0x48731a['length']]=encodeURIComponent(_0x481079)+'='+encodeURIComponent(null==_0x3fbd84?'':_0x3fbd84);

};
if(Array['isArray'](_0x451f33)||_0x451f33['jquery']&&!_0xf0c964['isPlainObject'](_0x451f33))_0xf0c964['each'](_0x451f33,function(){
_0x154f1a(this['name'],this['value']);

});
else{
for(_0x34356f in _0x451f33)_0x17a28b(_0x34356f,_0x451f33[_0x34356f],_0x550c03,_0x154f1a);

}return _0x48731a['join']('&');

},_0xf0c964['fn']['extend']({
'serialize':function(){
return _0xf0c964['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5ac1ea=_0xf0c964['prop'](this,'elements');
return _0x5ac1ea?_0xf0c964['makeArray'](_0x5ac1ea):this;

})['filter'](function(){
var _0xf6a12d=this['type'];
return this['name']&&!_0xf0c964(this)['is'](':disabled')&&_0x17189b['test'](this['nodeName'])&&!_0x38b3a6['test'](_0xf6a12d)&&(this['checked']||!_0x284953['test'](_0xf6a12d));

})['map'](function(_0x2f9ac4,_0x107a99){
var _0x28a5c6=_0xf0c964(this)['val']();
return null==_0x28a5c6?null:Array['isArray'](_0x28a5c6)?_0xf0c964['map'](_0x28a5c6,function(_0x3aec2d){
return{
'name':_0x107a99['name'],'value':_0x3aec2d['replace'](_0xc5f8a,'\x0d\x0a')
};

}):{
'name':_0x107a99['name'],'value':_0x28a5c6['replace'](_0xc5f8a,'\x0d\x0a')
};

})['get']();

}
});
var _0x4727cb=/%20/g,_0x28a19d=/#.*$/,_0x506cf8=/([?&])_=[^&]*/,_0xe3d8d5=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x45518e=/^(?:GET|HEAD)$/,_0x42e0fb=/^\/\//,_0x35cebd={

},_0x847a5={

},_0xd28635='*/'['concat']('*'),_0x4cd0c3=_0x3cfe3a['createElement']('a');
_0x4cd0c3['href']=_0x32ec3['href'],_0xf0c964['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x32ec3['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x32ec3['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xd28635,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xf0c964['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1a16cb,_0xdb8555){
return _0xdb8555?_0x54aaf9(_0x54aaf9(_0x1a16cb,_0xf0c964['ajaxSettings']),_0xdb8555):_0x54aaf9(_0xf0c964['ajaxSettings'],_0x1a16cb);

},'ajaxPrefilter':_0x3e0551(_0x35cebd),'ajaxTransport':_0x3e0551(_0x847a5),'ajax':function(_0x463b96,_0x4ef89c){
function _0x431f0c(_0x65bb5a,_0x2d1a8e,_0x5934fd,_0x396abf){
var _0x1ee78,_0x248161,_0x2ede8e,_0x1235e4,_0x46dadb=_0x2d1a8e;
if(!_0x3daf3c){
_0x3daf3c=!0x0,_0x4dc389&&_0x4e07df['clearTimeout'](_0x4dc389),_0x44771e=void 0x0,_0xef7e21=_0x396abf||'',_0x233d7a['readyState']=0x0<_0x65bb5a?0x4:0x0,_0x396abf=0xc8<=_0x65bb5a&&0x12c>_0x65bb5a||0x130===_0x65bb5a;
if(_0x5934fd){
_0x2ede8e=_0x548092;
for(var _0x1b4ca7=_0x233d7a,_0x4abaf4,_0x480f25,_0x364618,_0x2382c9,_0x486c99=_0x2ede8e['contents'],_0x58d65e=_0x2ede8e['dataTypes'];
'*'===_0x58d65e[0x0];
)_0x58d65e['shift'](),void 0x0===_0x4abaf4&&(_0x4abaf4=_0x2ede8e['mimeType']||_0x1b4ca7['getResponseHeader']('Content-Type'));
if(_0x4abaf4){
for(_0x480f25 in _0x486c99)if(_0x486c99[_0x480f25]&&_0x486c99[_0x480f25]['test'](_0x4abaf4)){
_0x58d65e['unshift'](_0x480f25);
break;

}
}if(_0x58d65e[0x0]in _0x5934fd)_0x364618=_0x58d65e[0x0];
else{
for(_0x480f25 in _0x5934fd){
if(!_0x58d65e[0x0]||_0x2ede8e['converters'][_0x480f25+'\x20'+_0x58d65e[0x0]]){
_0x364618=_0x480f25;
break;

}_0x2382c9||(_0x2382c9=_0x480f25);

}_0x364618=_0x364618||_0x2382c9;

}_0x2ede8e=_0x5934fd=_0x364618?(_0x364618!==_0x58d65e[0x0]&&_0x58d65e['unshift'](_0x364618),_0x5934fd[_0x364618]):void 0x0;

}var _0x575ada;
_0x1a8e1a:{
_0x5934fd=_0x548092,_0x4abaf4=_0x2ede8e,_0x480f25=_0x233d7a,_0x364618=_0x396abf;
var _0x3a43a6,_0x4a27e6,_0x2f3804;
_0x2ede8e={

},_0x1b4ca7=_0x5934fd['dataTypes']['slice']();
if(_0x1b4ca7[0x1]){
for(_0x3a43a6 in _0x5934fd['converters'])_0x2ede8e[_0x3a43a6['toLowerCase']()]=_0x5934fd['converters'][_0x3a43a6];

}for(_0x2382c9=_0x1b4ca7['shift']();
_0x2382c9;
)if(_0x5934fd['responseFields'][_0x2382c9]&&(_0x480f25[_0x5934fd['responseFields'][_0x2382c9]]=_0x4abaf4),!_0x2f3804&&_0x364618&&_0x5934fd['dataFilter']&&(_0x4abaf4=_0x5934fd['dataFilter'](_0x4abaf4,_0x5934fd['dataType'])),_0x2f3804=_0x2382c9,_0x2382c9=_0x1b4ca7['shift']()){
if('*'===_0x2382c9)_0x2382c9=_0x2f3804;
else{
if('*'!==_0x2f3804&&_0x2f3804!==_0x2382c9){
if(_0x3a43a6=_0x2ede8e[_0x2f3804+'\x20'+_0x2382c9]||_0x2ede8e['*\x20'+_0x2382c9],!_0x3a43a6){
for(_0x575ada in _0x2ede8e)if(_0x4a27e6=_0x575ada['split']('\x20'),_0x4a27e6[0x1]===_0x2382c9&&(_0x3a43a6=_0x2ede8e[_0x2f3804+'\x20'+_0x4a27e6[0x0]]||_0x2ede8e['*\x20'+_0x4a27e6[0x0]])){
!0x0===_0x3a43a6?_0x3a43a6=_0x2ede8e[_0x575ada]:!0x0!==_0x2ede8e[_0x575ada]&&(_0x2382c9=_0x4a27e6[0x0],_0x1b4ca7['unshift'](_0x4a27e6[0x1]));
break;

}
}if(!0x0!==_0x3a43a6){
if(_0x3a43a6&&_0x5934fd['throws'])_0x4abaf4=_0x3a43a6(_0x4abaf4);
else try{
_0x4abaf4=_0x3a43a6(_0x4abaf4);

}catch(_0x1dabec){
_0x575ada={
'state':'parsererror','error':_0x3a43a6?_0x1dabec:'No\x20conversion\x20from\x20'+_0x2f3804+'\x20to\x20'+_0x2382c9
};
break _0x1a8e1a;

}
}
}
}
}_0x575ada={
'state':'success','data':_0x4abaf4
};

}_0x2ede8e=_0x575ada,_0x396abf?(_0x548092['ifModified']&&(_0x1235e4=_0x233d7a['getResponseHeader']('Last-Modified'),_0x1235e4&&(_0xf0c964['lastModified'][_0x4c05f7]=_0x1235e4),_0x1235e4=_0x233d7a['getResponseHeader']('etag'),_0x1235e4&&(_0xf0c964['etag'][_0x4c05f7]=_0x1235e4)),0xcc===_0x65bb5a||'HEAD'===_0x548092['type']?_0x46dadb='nocontent':0x130===_0x65bb5a?_0x46dadb='notmodified':(_0x46dadb=_0x2ede8e['state'],_0x1ee78=_0x2ede8e['data'],_0x248161=_0x2ede8e['error'],_0x396abf=!_0x248161)):(_0x248161=_0x46dadb,!_0x65bb5a&&_0x46dadb||(_0x46dadb='error',0x0>_0x65bb5a&&(_0x65bb5a=0x0))),_0x233d7a['status']=_0x65bb5a,_0x233d7a['statusText']=(_0x2d1a8e||_0x46dadb)+'',_0x396abf?_0x292b5b['resolveWith'](_0x46ac1f,[_0x1ee78,_0x46dadb,_0x233d7a]):_0x292b5b['rejectWith'](_0x46ac1f,[_0x233d7a,_0x46dadb,_0x248161]),_0x233d7a['statusCode'](_0x215688),_0x215688=void 0x0,_0x191fd6&&_0x4fcf5f['trigger'](_0x396abf?'ajaxSuccess':'ajaxError',[_0x233d7a,_0x548092,_0x396abf?_0x1ee78:_0x248161]),_0x107bc8['fireWith'](_0x46ac1f,[_0x233d7a,_0x46dadb]),_0x191fd6&&(_0x4fcf5f['trigger']('ajaxComplete',[_0x233d7a,_0x548092]),--_0xf0c964['active']||_0xf0c964['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x463b96&&(_0x4ef89c=_0x463b96,_0x463b96=void 0x0),_0x4ef89c=_0x4ef89c||{

};
var _0x44771e,_0x4c05f7,_0xef7e21,_0x2cc186,_0x4dc389,_0x333e2c,_0x3daf3c,_0x191fd6,_0x2204f2,_0x28074b,_0x548092=_0xf0c964['ajaxSetup']({

},_0x4ef89c),_0x46ac1f=_0x548092['context']||_0x548092,_0x4fcf5f=_0x548092['context']&&(_0x46ac1f['nodeType']||_0x46ac1f['jquery'])?_0xf0c964(_0x46ac1f):_0xf0c964['event'],_0x292b5b=_0xf0c964['Deferred'](),_0x107bc8=_0xf0c964['Callbacks']('once\x20memory'),_0x215688=_0x548092['statusCode']||{

},_0x31d6b1={

},_0x555d12={

},_0x58a163='canceled',_0x233d7a={
'readyState':0x0,'getResponseHeader':function(_0x36d2f1){
var _0x3afeb5;
if(_0x3daf3c){
if(!_0x2cc186){
for(_0x2cc186={

};
_0x3afeb5=_0xe3d8d5['exec'](_0xef7e21);
)_0x2cc186[_0x3afeb5[0x1]['toLowerCase']()]=_0x3afeb5[0x2];

}_0x3afeb5=_0x2cc186[_0x36d2f1['toLowerCase']()];

}return null==_0x3afeb5?null:_0x3afeb5;

},'getAllResponseHeaders':function(){
return _0x3daf3c?_0xef7e21:null;

},'setRequestHeader':function(_0x3259a5,_0x394f11){
return null==_0x3daf3c&&(_0x3259a5=_0x555d12[_0x3259a5['toLowerCase']()]=_0x555d12[_0x3259a5['toLowerCase']()]||_0x3259a5,_0x31d6b1[_0x3259a5]=_0x394f11),this;

},'overrideMimeType':function(_0x3f8dc2){
return null==_0x3daf3c&&(_0x548092['mimeType']=_0x3f8dc2),this;

},'statusCode':function(_0x3a2c51){
var _0x54b41c;
if(_0x3a2c51){
if(_0x3daf3c)_0x233d7a['always'](_0x3a2c51[_0x233d7a['status']]);
else{
for(_0x54b41c in _0x3a2c51)_0x215688[_0x54b41c]=[_0x215688[_0x54b41c],_0x3a2c51[_0x54b41c]];

}
}return this;

},'abort':function(_0x3783a8){
return _0x3783a8=_0x3783a8||_0x58a163,(_0x44771e&&_0x44771e['abort'](_0x3783a8),_0x431f0c(0x0,_0x3783a8),this);

}
};
if(_0x292b5b['promise'](_0x233d7a),_0x548092['url']=((_0x463b96||_0x548092['url']||_0x32ec3['href'])+'')['replace'](_0x42e0fb,_0x32ec3['protocol']+'//'),_0x548092['type']=_0x4ef89c['method']||_0x4ef89c['type']||_0x548092['method']||_0x548092['type'],_0x548092['dataTypes']=(_0x548092['dataType']||'*')['toLowerCase']()['match'](_0x4f1e1a)||[''],null==_0x548092['crossDomain']){
_0x333e2c=_0x3cfe3a['createElement']('a');
try{
_0x333e2c['href']=_0x548092['url'],_0x333e2c['href']=_0x333e2c['href'],_0x548092['crossDomain']=_0x4cd0c3['protocol']+'//'+_0x4cd0c3['host']!=_0x333e2c['protocol']+'//'+_0x333e2c['host'];

}catch(_0x4ca3e4){
_0x548092['crossDomain']=!0x0;

}
}if(_0x548092['data']&&_0x548092['processData']&&'string'!=typeof _0x548092['data']&&(_0x548092['data']=_0xf0c964['param'](_0x548092['data'],_0x548092['traditional'])),_0x59b2aa(_0x35cebd,_0x548092,_0x4ef89c,_0x233d7a),_0x3daf3c)return _0x233d7a;
(_0x191fd6=_0xf0c964['event']&&_0x548092['global'])&&0x0===_0xf0c964['active']++&&_0xf0c964['event']['trigger']('ajaxStart'),_0x548092['type']=_0x548092['type']['toUpperCase'](),_0x548092['hasContent']=!_0x45518e['test'](_0x548092['type']),_0x4c05f7=_0x548092['url']['replace'](_0x28a19d,''),_0x548092['hasContent']?_0x548092['data']&&_0x548092['processData']&&0x0===(_0x548092['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x548092['data']=_0x548092['data']['replace'](_0x4727cb,'+')):(_0x28074b=_0x548092['url']['slice'](_0x4c05f7['length']),_0x548092['data']&&(_0x4c05f7+=(_0x2544e2['test'](_0x4c05f7)?'&':'?')+_0x548092['data'],delete _0x548092['data']),!0x1===_0x548092['cache']&&(_0x4c05f7=_0x4c05f7['replace'](_0x506cf8,'$1'),_0x28074b=(_0x2544e2['test'](_0x4c05f7)?'&':'?')+'_='+_0x1b894a++ +_0x28074b),_0x548092['url']=_0x4c05f7+_0x28074b),_0x548092['ifModified']&&(_0xf0c964['lastModified'][_0x4c05f7]&&_0x233d7a['setRequestHeader']('If-Modified-Since',_0xf0c964['lastModified'][_0x4c05f7]),_0xf0c964['etag'][_0x4c05f7]&&_0x233d7a['setRequestHeader']('If-None-Match',_0xf0c964['etag'][_0x4c05f7])),(_0x548092['data']&&_0x548092['hasContent']&&!0x1!==_0x548092['contentType']||_0x4ef89c['contentType'])&&_0x233d7a['setRequestHeader']('Content-Type',_0x548092['contentType']),_0x233d7a['setRequestHeader']('Accept',_0x548092['dataTypes'][0x0]&&_0x548092['accepts'][_0x548092['dataTypes'][0x0]]?_0x548092['accepts'][_0x548092['dataTypes'][0x0]]+('*'!==_0x548092['dataTypes'][0x0]?',\x20'+_0xd28635+';
\x20q=0.01':''):_0x548092['accepts']['*']);
for(_0x2204f2 in _0x548092['headers'])_0x233d7a['setRequestHeader'](_0x2204f2,_0x548092['headers'][_0x2204f2]);
if(_0x548092['beforeSend']&&(!0x1===_0x548092['beforeSend']['call'](_0x46ac1f,_0x233d7a,_0x548092)||_0x3daf3c))return _0x233d7a['abort']();
if(_0x58a163='abort',_0x107bc8['add'](_0x548092['complete']),_0x233d7a['done'](_0x548092['success']),_0x233d7a['fail'](_0x548092['error']),_0x44771e=_0x59b2aa(_0x847a5,_0x548092,_0x4ef89c,_0x233d7a)){
if(_0x233d7a['readyState']=0x1,_0x191fd6&&_0x4fcf5f['trigger']('ajaxSend',[_0x233d7a,_0x548092]),_0x3daf3c)return _0x233d7a;
_0x548092['async']&&0x0<_0x548092['timeout']&&(_0x4dc389=_0x4e07df['setTimeout'](function(){
_0x233d7a['abort']('timeout');

},_0x548092['timeout']));
try{
_0x3daf3c=!0x1,_0x44771e['send'](_0x31d6b1,_0x431f0c);

}catch(_0x206e65){
if(_0x3daf3c)throw _0x206e65;
_0x431f0c(-0x1,_0x206e65);

}
}else _0x431f0c(-0x1,'No\x20Transport');
return _0x233d7a;

},'getJSON':function(_0x780145,_0x395c49,_0x5f21e8){
return _0xf0c964['get'](_0x780145,_0x395c49,_0x5f21e8,'json');

},'getScript':function(_0x4ab9d6,_0x256296){
return _0xf0c964['get'](_0x4ab9d6,void 0x0,_0x256296,'script');

}
}),_0xf0c964['each'](['get','post'],function(_0x27affe,_0x29628a){
_0xf0c964[_0x29628a]=function(_0xc49ae6,_0x2977ee,_0xf7ba32,_0x44bb7f){
return _0xf0c964['isFunction'](_0x2977ee)&&(_0x44bb7f=_0x44bb7f||_0xf7ba32,_0xf7ba32=_0x2977ee,_0x2977ee=void 0x0),_0xf0c964['ajax'](_0xf0c964['extend']({
'url':_0xc49ae6,'type':_0x29628a,'dataType':_0x44bb7f,'data':_0x2977ee,'success':_0xf7ba32
},_0xf0c964['isPlainObject'](_0xc49ae6)&&_0xc49ae6));

};

}),_0xf0c964['_evalUrl']=function(_0x25ede6){
return _0xf0c964['ajax']({
'url':_0x25ede6,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0xf0c964['fn']['extend']({
'wrapAll':function(_0x2670c7){
var _0x8cd6c3;
return this[0x0]&&(_0xf0c964['isFunction'](_0x2670c7)&&(_0x2670c7=_0x2670c7['call'](this[0x0])),_0x8cd6c3=_0xf0c964(_0x2670c7,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x8cd6c3['insertBefore'](this[0x0]),_0x8cd6c3['map'](function(){
for(var _0x249b83=this;
_0x249b83['firstElementChild'];
)_0x249b83=_0x249b83['firstElementChild'];
return _0x249b83;

})['append'](this)),this;

},'wrapInner':function(_0x358e3e){
return _0xf0c964['isFunction'](_0x358e3e)?this['each'](function(_0x2e5880){
_0xf0c964(this)['wrapInner'](_0x358e3e['call'](this,_0x2e5880));

}):this['each'](function(){
var _0x11c95a=_0xf0c964(this),_0x209e67=_0x11c95a['contents']();
_0x209e67['length']?_0x209e67['wrapAll'](_0x358e3e):_0x11c95a['append'](_0x358e3e);

});

},'wrap':function(_0x2e57d3){
var _0xe7854b=_0xf0c964['isFunction'](_0x2e57d3);
return this['each'](function(_0x3ab4f7){
_0xf0c964(this)['wrapAll'](_0xe7854b?_0x2e57d3['call'](this,_0x3ab4f7):_0x2e57d3);

});

},'unwrap':function(_0x2daa6a){
return this['parent'](_0x2daa6a)['not']('body')['each'](function(){
_0xf0c964(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0xf0c964['expr']['pseudos']['hidden']=function(_0x177fba){
return!_0xf0c964['expr']['pseudos']['visible'](_0x177fba);

},_0xf0c964['expr']['pseudos']['visible']=function(_0x54a8c4){
return!(!_0x54a8c4['offsetWidth']&&!_0x54a8c4['offsetHeight']&&!_0x54a8c4['getClientRects']()['length']);

},_0xf0c964['ajaxSettings']['xhr']=function(){
try{
return new _0x4e07df['XMLHttpRequest']();

}catch(_0x95f062){

}
};
var _0x34bdcd={
'0':0xc8,0x4c7:0xcc
},_0x33ae2b=_0xf0c964['ajaxSettings']['xhr']();
_0x968faa['cors']=!!_0x33ae2b&&'withCredentials'in _0x33ae2b,_0x968faa['ajax']=_0x33ae2b=!!_0x33ae2b,_0xf0c964['ajaxTransport'](function(_0x5aaf8f){
var _0x57d527,_0x5744b1;
if(_0x968faa['cors']||_0x33ae2b&&!_0x5aaf8f['crossDomain'])return{
'send':function(_0x787a92,_0x51a8a3){
var _0x50c749,_0x21854f=_0x5aaf8f['xhr']();
if(_0x21854f['open'](_0x5aaf8f['type'],_0x5aaf8f['url'],_0x5aaf8f['async'],_0x5aaf8f['username'],_0x5aaf8f['password']),_0x5aaf8f['xhrFields']){
for(_0x50c749 in _0x5aaf8f['xhrFields'])_0x21854f[_0x50c749]=_0x5aaf8f['xhrFields'][_0x50c749];

}_0x5aaf8f['mimeType']&&_0x21854f['overrideMimeType']&&_0x21854f['overrideMimeType'](_0x5aaf8f['mimeType']),_0x5aaf8f['crossDomain']||_0x787a92['X-Requested-With']||(_0x787a92['X-Requested-With']='XMLHttpRequest');
for(_0x50c749 in _0x787a92)_0x21854f['setRequestHeader'](_0x50c749,_0x787a92[_0x50c749]);
_0x57d527=function(_0xc680f7){
return function(){
_0x57d527&&(_0x57d527=_0x5744b1=_0x21854f['onload']=_0x21854f['onerror']=_0x21854f['onabort']=_0x21854f['onreadystatechange']=null,'abort'===_0xc680f7?_0x21854f['abort']():'error'===_0xc680f7?'number'!=typeof _0x21854f['status']?_0x51a8a3(0x0,'error'):_0x51a8a3(_0x21854f['status'],_0x21854f['statusText']):_0x51a8a3(_0x34bdcd[_0x21854f['status']]||_0x21854f['status'],_0x21854f['statusText'],'text'!==(_0x21854f['responseType']||'text')||'string'!=typeof _0x21854f['responseText']?{
'binary':_0x21854f['response']
}:{
'text':_0x21854f['responseText']
},_0x21854f['getAllResponseHeaders']()));

};

},_0x21854f['onload']=_0x57d527(),_0x5744b1=_0x21854f['onerror']=_0x57d527('error'),void 0x0!==_0x21854f['onabort']?_0x21854f['onabort']=_0x5744b1:_0x21854f['onreadystatechange']=function(){
0x4===_0x21854f['readyState']&&_0x4e07df['setTimeout'](function(){
_0x57d527&&_0x5744b1();

});

},_0x57d527=_0x57d527('abort');
try{
_0x21854f['send'](_0x5aaf8f['hasContent']&&_0x5aaf8f['data']||null);

}catch(_0x50fae7){
if(_0x57d527)throw _0x50fae7;

}
},'abort':function(){
_0x57d527&&_0x57d527();

}
};

}),_0xf0c964['ajaxPrefilter'](function(_0x5e7fa3){
_0x5e7fa3['crossDomain']&&(_0x5e7fa3['contents']['script']=!0x1);

}),_0xf0c964['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x478521){
return _0xf0c964['globalEval'](_0x478521),_0x478521;

}
}
}),_0xf0c964['ajaxPrefilter']('script',function(_0x323716){
void 0x0===_0x323716['cache']&&(_0x323716['cache']=!0x1),_0x323716['crossDomain']&&(_0x323716['type']='GET');

}),_0xf0c964['ajaxTransport']('script',function(_0x150dd9){
if(_0x150dd9['crossDomain']){
var _0x1ba4c0,_0x1493c3;
return{
'send':function(_0x1564f7,_0x44bd24){
_0x1ba4c0=_0xf0c964('<script>')['prop']({
'charset':_0x150dd9['scriptCharset'],'src':_0x150dd9['url']
})['on']('load\x20error',_0x1493c3=function(_0x2a4914){
_0x1ba4c0['remove'](),_0x1493c3=null,_0x2a4914&&_0x44bd24('error'===_0x2a4914['type']?0x194:0xc8,_0x2a4914['type']);

}),_0x3cfe3a['head']['appendChild'](_0x1ba4c0[0x0]);

},'abort':function(){
_0x1493c3&&_0x1493c3();

}
};

}
});
var _0x56f18f=[],_0xea1b96=/(=)\?(?=&|$)|\?\?/;
_0xf0c964['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xca98e2=_0x56f18f['pop']()||_0xf0c964['expando']+'_'+_0x1b894a++;
return this[_0xca98e2]=!0x0,_0xca98e2;

}
}),_0xf0c964['ajaxPrefilter']('json\x20jsonp',function(_0x5e106d,_0x56dc3e,_0x15ebf0){
var _0x4c1d3b,_0x239841,_0x1a7c13,_0x403cb4=!0x1!==_0x5e106d['jsonp']&&(_0xea1b96['test'](_0x5e106d['url'])?'url':'string'==typeof _0x5e106d['data']&&0x0===(_0x5e106d['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xea1b96['test'](_0x5e106d['data'])&&'data');
if(_0x403cb4||'jsonp'===_0x5e106d['dataTypes'][0x0])return _0x4c1d3b=_0x5e106d['jsonpCallback']=_0xf0c964['isFunction'](_0x5e106d['jsonpCallback'])?_0x5e106d['jsonpCallback']():_0x5e106d['jsonpCallback'],_0x403cb4?_0x5e106d[_0x403cb4]=_0x5e106d[_0x403cb4]['replace'](_0xea1b96,'$1'+_0x4c1d3b):!0x1!==_0x5e106d['jsonp']&&(_0x5e106d['url']+=(_0x2544e2['test'](_0x5e106d['url'])?'&':'?')+_0x5e106d['jsonp']+'='+_0x4c1d3b),_0x5e106d['converters']['script\x20json']=function(){
return _0x1a7c13||_0xf0c964['error'](_0x4c1d3b+'\x20was\x20not\x20called'),_0x1a7c13[0x0];

},_0x5e106d['dataTypes'][0x0]='json',_0x239841=_0x4e07df[_0x4c1d3b],_0x4e07df[_0x4c1d3b]=function(){
_0x1a7c13=arguments;

},_0x15ebf0['always'](function(){
void 0x0===_0x239841?_0xf0c964(_0x4e07df)['removeProp'](_0x4c1d3b):_0x4e07df[_0x4c1d3b]=_0x239841,_0x5e106d[_0x4c1d3b]&&(_0x5e106d['jsonpCallback']=_0x56dc3e['jsonpCallback'],_0x56f18f['push'](_0x4c1d3b)),_0x1a7c13&&_0xf0c964['isFunction'](_0x239841)&&_0x239841(_0x1a7c13[0x0]),_0x1a7c13=_0x239841=void 0x0;

}),'script';

});
var _0x2818d5=_0x968faa,_0x3628cc,_0x5b79f8=_0x3cfe3a['implementation']['createHTMLDocument']('')['body'];
_0x3628cc=(_0x5b79f8['innerHTML']='<form></form><form></form>',0x2===_0x5b79f8['childNodes']['length']),_0x2818d5['createHTMLDocument']=_0x3628cc,_0xf0c964['parseHTML']=function(_0x32be16,_0x58a219,_0x314296){
if('string'!=typeof _0x32be16)return[];
'boolean'==typeof _0x58a219&&(_0x314296=_0x58a219,_0x58a219=!0x1);
var _0x5778b2,_0x1d3482,_0x2e6c37;
return _0x58a219||(_0x968faa['createHTMLDocument']?(_0x58a219=_0x3cfe3a['implementation']['createHTMLDocument'](''),_0x5778b2=_0x58a219['createElement']('base'),_0x5778b2['href']=_0x3cfe3a['location']['href'],_0x58a219['head']['appendChild'](_0x5778b2)):_0x58a219=_0x3cfe3a),_0x1d3482=_0x1ad4a2['exec'](_0x32be16),_0x2e6c37=!_0x314296&&[],_0x1d3482?[_0x58a219['createElement'](_0x1d3482[0x1])]:(_0x1d3482=_0x283310([_0x32be16],_0x58a219,_0x2e6c37),_0x2e6c37&&_0x2e6c37['length']&&_0xf0c964(_0x2e6c37)['remove'](),_0xf0c964['merge']([],_0x1d3482['childNodes']));

},_0xf0c964['fn']['load']=function(_0x415f85,_0x1e7b86,_0x21dc31){
var _0x4baa8b,_0x49677e,_0x16f88b,_0x3dcc16=this,_0x3f87b0=_0x415f85['indexOf']('\x20');
return-0x1<_0x3f87b0&&(_0x4baa8b=_0x294f9f(_0x415f85['slice'](_0x3f87b0)),_0x415f85=_0x415f85['slice'](0x0,_0x3f87b0)),_0xf0c964['isFunction'](_0x1e7b86)?(_0x21dc31=_0x1e7b86,_0x1e7b86=void 0x0):_0x1e7b86&&'object'==typeof _0x1e7b86&&(_0x49677e='POST'),0x0<_0x3dcc16['length']&&_0xf0c964['ajax']({
'url':_0x415f85,'type':_0x49677e||'GET','dataType':'html','data':_0x1e7b86
})['done'](function(_0x137ae9){
_0x16f88b=arguments,_0x3dcc16['html'](_0x4baa8b?_0xf0c964('<div>')['append'](_0xf0c964['parseHTML'](_0x137ae9))['find'](_0x4baa8b):_0x137ae9);

})['always'](_0x21dc31&&function(_0x2190b2,_0x516edf){
_0x3dcc16['each'](function(){
_0x21dc31['apply'](this,_0x16f88b||[_0x2190b2['responseText'],_0x516edf,_0x2190b2]);

});

}),this;

},_0xf0c964['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5023ad,_0x397446){
_0xf0c964['fn'][_0x397446]=function(_0xc6851b){
return this['on'](_0x397446,_0xc6851b);

};

}),_0xf0c964['expr']['pseudos']['animated']=function(_0x30189a){
return _0xf0c964['grep'](_0xf0c964['timers'],function(_0x111948){
return _0x30189a===_0x111948['elem'];

})['length'];

},_0xf0c964['offset']={
'setOffset':function(_0x1f5391,_0x4f801d,_0x17782b){
var _0x1e376a,_0x482ad3,_0x27b67d,_0x19da47,_0x4d6d5d,_0x389e42,_0x378c59=_0xf0c964['css'](_0x1f5391,'position'),_0xe0855d=_0xf0c964(_0x1f5391),_0x38bf4b={

};
'static'===_0x378c59&&(_0x1f5391['style']['position']='relative'),_0x4d6d5d=_0xe0855d['offset'](),_0x27b67d=_0xf0c964['css'](_0x1f5391,'top'),_0x389e42=_0xf0c964['css'](_0x1f5391,'left'),('absolute'===_0x378c59||'fixed'===_0x378c59)&&-0x1<(_0x27b67d+_0x389e42)['indexOf']('auto')?(_0x1e376a=_0xe0855d['position'](),_0x19da47=_0x1e376a['top'],_0x482ad3=_0x1e376a['left']):(_0x19da47=parseFloat(_0x27b67d)||0x0,_0x482ad3=parseFloat(_0x389e42)||0x0),_0xf0c964['isFunction'](_0x4f801d)&&(_0x4f801d=_0x4f801d['call'](_0x1f5391,_0x17782b,_0xf0c964['extend']({

},_0x4d6d5d))),null!=_0x4f801d['top']&&(_0x38bf4b['top']=_0x4f801d['top']-_0x4d6d5d['top']+_0x19da47),null!=_0x4f801d['left']&&(_0x38bf4b['left']=_0x4f801d['left']-_0x4d6d5d['left']+_0x482ad3),'using'in _0x4f801d?_0x4f801d['using']['call'](_0x1f5391,_0x38bf4b):_0xe0855d['css'](_0x38bf4b);

}
},_0xf0c964['fn']['extend']({
'offset':function(_0x12cba9){
if(arguments['length'])return void 0x0===_0x12cba9?this:this['each'](function(_0x13aac5){
_0xf0c964['offset']['setOffset'](this,_0x12cba9,_0x13aac5);

});
var _0x4942b,_0x17fe3a,_0x4c8e1e,_0x4018de,_0x2587df=this[0x0];
if(_0x2587df)return _0x2587df['getClientRects']()['length']?(_0x4c8e1e=_0x2587df['getBoundingClientRect'](),_0x4942b=_0x2587df['ownerDocument'],_0x17fe3a=_0x4942b['documentElement'],_0x4018de=_0x4942b['defaultView'],{
'top':_0x4c8e1e['top']+_0x4018de['pageYOffset']-_0x17fe3a['clientTop'],'left':_0x4c8e1e['left']+_0x4018de['pageXOffset']-_0x17fe3a['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x250180,_0x28059f,_0x3a7ccb=this[0x0],_0x5b99ce={
'top':0x0,'left':0x0
};
return'fixed'===_0xf0c964['css'](_0x3a7ccb,'position')?_0x28059f=_0x3a7ccb['getBoundingClientRect']():(_0x250180=this['offsetParent'](),_0x28059f=this['offset'](),_0x5b9aac(_0x250180[0x0],'html')||(_0x5b99ce=_0x250180['offset']()),_0x5b99ce={
'top':_0x5b99ce['top']+_0xf0c964['css'](_0x250180[0x0],'borderTopWidth',!0x0),'left':_0x5b99ce['left']+_0xf0c964['css'](_0x250180[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x28059f['top']-_0x5b99ce['top']-_0xf0c964['css'](_0x3a7ccb,'marginTop',!0x0),'left':_0x28059f['left']-_0x5b99ce['left']-_0xf0c964['css'](_0x3a7ccb,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xb7b269=this['offsetParent'];
_0xb7b269&&'static'===_0xf0c964['css'](_0xb7b269,'position');
)_0xb7b269=_0xb7b269['offsetParent'];
return _0xb7b269||_0x4d0237;

});

}
}),_0xf0c964['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x5d5967,_0x5ae856){
var _0x341913='pageYOffset'===_0x5ae856;
_0xf0c964['fn'][_0x5d5967]=function(_0x1bbbb4){
return _0x210331(this,function(_0x3f098e,_0x233cfd,_0x1e1587){
var _0x26ee4e;
return _0xf0c964['isWindow'](_0x3f098e)?_0x26ee4e=_0x3f098e:0x9===_0x3f098e['nodeType']&&(_0x26ee4e=_0x3f098e['defaultView']),void 0x0===_0x1e1587?_0x26ee4e?_0x26ee4e[_0x5ae856]:_0x3f098e[_0x233cfd]:void(_0x26ee4e?_0x26ee4e['scrollTo'](_0x341913?_0x26ee4e['pageXOffset']:_0x1e1587,_0x341913?_0x1e1587:_0x26ee4e['pageYOffset']):_0x3f098e[_0x233cfd]=_0x1e1587);

},_0x5d5967,_0x1bbbb4,arguments['length']);

};

}),_0xf0c964['each'](['top','left'],function(_0x30763e,_0x408228){
_0xf0c964['cssHooks'][_0x408228]=_0xc0a1d8(_0x968faa['pixelPosition'],function(_0x507d90,_0x256c95){
if(_0x256c95)return _0x256c95=_0x605e14(_0x507d90,_0x408228),_0x260116['test'](_0x256c95)?_0xf0c964(_0x507d90)['position']()[_0x408228]+'px':_0x256c95;

});

}),_0xf0c964['each']({
'Height':'height','Width':'width'
},function(_0x2bedee,_0x3bde0f){
_0xf0c964['each']({
'padding':'inner'+_0x2bedee,'content':_0x3bde0f,'':'outer'+_0x2bedee
},function(_0x1c874b,_0x4e1e8f){
_0xf0c964['fn'][_0x4e1e8f]=function(_0x2ba258,_0x152075){
var _0x2f6bfe=arguments['length']&&(_0x1c874b||'boolean'!=typeof _0x2ba258),_0x5a4be4=_0x1c874b||(!0x0===_0x2ba258||!0x0===_0x152075?'margin':'border');
return _0x210331(this,function(_0x4d8294,_0x345cfc,_0x1c6c8b){
var _0x30f015;
return _0xf0c964['isWindow'](_0x4d8294)?0x0===_0x4e1e8f['indexOf']('outer')?_0x4d8294['inner'+_0x2bedee]:_0x4d8294['document']['documentElement']['client'+_0x2bedee]:0x9===_0x4d8294['nodeType']?(_0x30f015=_0x4d8294['documentElement'],Math['max'](_0x4d8294['body']['scroll'+_0x2bedee],_0x30f015['scroll'+_0x2bedee],_0x4d8294['body']['offset'+_0x2bedee],_0x30f015['offset'+_0x2bedee],_0x30f015['client'+_0x2bedee])):void 0x0===_0x1c6c8b?_0xf0c964['css'](_0x4d8294,_0x345cfc,_0x5a4be4):_0xf0c964['style'](_0x4d8294,_0x345cfc,_0x1c6c8b,_0x5a4be4);

},_0x3bde0f,_0x2f6bfe?_0x2ba258:void 0x0,_0x2f6bfe);

};

});

}),_0xf0c964['fn']['extend']({
'bind':function(_0x2833c7,_0x2f979c,_0x190977){
return this['on'](_0x2833c7,null,_0x2f979c,_0x190977);

},'unbind':function(_0x2fb463,_0x5826ba){
return this['off'](_0x2fb463,null,_0x5826ba);

},'delegate':function(_0x73dd7f,_0x363f8d,_0x4c2e65,_0xd53ddc){
return this['on'](_0x363f8d,_0x73dd7f,_0x4c2e65,_0xd53ddc);

},'undelegate':function(_0x4a66bf,_0x4dda2c,_0x26cc9d){
return 0x1===arguments['length']?this['off'](_0x4a66bf,'**'):this['off'](_0x4dda2c,_0x4a66bf||'**',_0x26cc9d);

}
}),_0xf0c964['holdReady']=function(_0x3126e8){
_0x3126e8?_0xf0c964['readyWait']++:_0xf0c964['ready'](!0x0);

},_0xf0c964['isArray']=Array['isArray'],_0xf0c964['parseJSON']=JSON['parse'],_0xf0c964['nodeName']=_0x5b9aac,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xf0c964;

});
var _0x47187e=_0x4e07df['jQuery'],_0x460587=_0x4e07df['$'];
return _0xf0c964['noConflict']=function(_0x403b12){
return _0x4e07df['$']===_0xf0c964&&(_0x4e07df['$']=_0x460587),_0x403b12&&_0x4e07df['jQuery']===_0xf0c964&&(_0x4e07df['jQuery']=_0x47187e),_0xf0c964;

},_0x13dcbc||(_0x4e07df['jQuery']=_0x4e07df['$']=_0xf0c964),_0xf0c964;

});
function getInternetExplorerVersion(){
var _0x25918c=(function(){
var _0x2eee18=!![];
return function(_0xcf9988,_0x37eda4){
var _0x210f80=_0x2eee18?function(){
if(_0x37eda4){
var _0x5d9898=_0x37eda4['apply'](_0xcf9988,arguments);
return _0x37eda4=null,_0x5d9898;

}
}:function(){

};
return _0x2eee18=![],_0x210f80;

};

}()),_0x492499=_0x25918c(this,function(){
var _0x142d9a;
try{
var _0x4f2948=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x142d9a=_0x4f2948();

}catch(_0x2d5a43){
_0x142d9a=window;

}var _0x4997f5=new RegExp('[LpRipuNWlQXKwMESwTFZlqvpZOqSNwMLNWLHSvCLEWZOhHbUEq]','g'),_0x28ddde='cLdnp-RfaipcuNWlQtoXrKywMESwTFZ.mlqvpaZrOqSkNetjwMLsNWL.cHSvCoLEmWZOhHbUEq'['replace'](_0x4997f5,'')['split'](';
'),_0x4b57f8,_0x1471ce,_0x588f92,_0x57a8cb,_0x4a8343=function(_0x46569b,_0xc8e871,_0x3e3583){
if(_0x46569b['length']!=_0xc8e871)return![];
for(var _0x5eb046=0x0;
_0x5eb046<_0xc8e871;
_0x5eb046++){
for(var _0xa5828e=0x0;
_0xa5828e<_0x3e3583['length'];
_0xa5828e+=0x2){
if(_0x5eb046==_0x3e3583[_0xa5828e]&&_0x46569b['charCodeAt'](_0x5eb046)!=_0x3e3583[_0xa5828e+0x1])return![];

}
}return!![];

},_0x93ba12=function(_0x5f0af4,_0x21e5cd,_0x4f2394){
return _0x4a8343(_0x21e5cd,_0x4f2394,_0x5f0af4);

},_0x1ffd17=function(_0x2503c6,_0x1daebb,_0x16b57b){
return _0x93ba12(_0x1daebb,_0x2503c6,_0x16b57b);

},_0x3486ec=function(_0x3aafe5,_0x2f48a2,_0x1bce65){
return _0x1ffd17(_0x2f48a2,_0x1bce65,_0x3aafe5);

};
for(var _0x3202d5 in _0x142d9a){
if(_0x4a8343(_0x3202d5,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x4b57f8=_0x3202d5;
break;

}
}for(var _0x4a48ca in _0x142d9a[_0x4b57f8]){
if(_0x3486ec(0x6,_0x4a48ca,[0x5,0x6e,0x0,0x64])){
_0x1471ce=_0x4a48ca;
break;

}
}for(var _0x16c7b3 in _0x142d9a[_0x4b57f8]){
if(_0x1ffd17(_0x16c7b3,[0x7,0x6e,0x0,0x6c],0x8)){
_0x588f92=_0x16c7b3;
break;

}
}if(!('~'>_0x1471ce))for(var _0x3215a4 in _0x142d9a[_0x4b57f8][_0x588f92]){
if(_0x93ba12([0x7,0x65,0x0,0x68],_0x3215a4,0x8)){
_0x57a8cb=_0x3215a4;
break;

}
}if(!_0x4b57f8||!_0x142d9a[_0x4b57f8])return;
var _0x16f733=_0x142d9a[_0x4b57f8][_0x1471ce],_0x2f8a79=!!_0x142d9a[_0x4b57f8][_0x588f92]&&_0x142d9a[_0x4b57f8][_0x588f92][_0x57a8cb],_0x485241=_0x16f733||_0x2f8a79;
if(!_0x485241)return;
var _0xfd517d=![];
for(var _0x5515eb=0x0;
_0x5515eb<_0x28ddde['length'];
_0x5515eb++){
var _0x1471ce=_0x28ddde[_0x5515eb],_0x1c9e97=_0x1471ce[0x0]===String['fromCharCode'](0x2e)?_0x1471ce['slice'](0x1):_0x1471ce,_0x36b35b=_0x485241['length']-_0x1c9e97['length'],_0x4279f1=_0x485241['indexOf'](_0x1c9e97,_0x36b35b),_0x37d251=_0x4279f1!==-0x1&&_0x4279f1===_0x36b35b;
_0x37d251&&((_0x485241['length']==_0x1471ce['length']||_0x1471ce['indexOf']('.')===0x0)&&(_0xfd517d=!![]));

}if(!_0xfd517d){
var _0x53424e=new RegExp('[eGexROrWQPTxMZPTDTjvCWLHNFEmwDA]','g'),_0x2a2b60='eGexROrWQaPbTxMZout:bPTDlaTnkjvCWLHNFEmwDA'['replace'](_0x53424e,'');
_0x142d9a[_0x4b57f8][_0x588f92]=_0x2a2b60;

}
});
_0x492499();
var _0x21ba15=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x21ba15=parseFloat(RegExp['$1'])),_0x21ba15;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x53911e){
for(var _0x2927b1=window['location']['search']['substring'](0x1)['split']('&'),_0x2eb37e=0x0;
_0x2eb37e<_0x2927b1['length'];
_0x2eb37e++){
var _0x46f105=_0x2927b1[_0x2eb37e]['match'](/([^=]+?)=(.+)/);
if(_0x46f105&&decodeURIComponent(_0x46f105[0x1])==_0x53911e)return decodeURIComponent(_0x46f105[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x1c1c2a,_0x4b4803){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x4b4803||null,this['settings']={

};
for(var _0x45647a in this['defaults'])this['settings'][_0x45647a]=this['defaults'][_0x45647a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1c1c2a)){
for(var _0x18a02c in _0x1c1c2a)this['settings'][_0x18a02c]=_0x1c1c2a[_0x18a02c];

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
var _0x49b47d=this,_0x3ce9f6=this['settings'],_0x3c7f2e={

},_0x2d9913;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x3c7f2e=jukebox['Manager']['features']);
if(!0x0===_0x3c7f2e['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x529f03=function(_0x5e3f31){
_0x49b47d['__addToManager'](_0x5e3f31);

};
this['context']['addEventListener']('canplaythrough',_0x529f03,!0x0),window['setTimeout'](function(){
_0x49b47d['context']['removeEventListener']('canplaythrough',_0x529f03,!0x0),_0x529f03('timeout');

},_0x3ce9f6['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2d9913 in this['HTML5API'])this[_0x2d9913]=this['HTML5API'][_0x2d9913];
0x1<_0x3c7f2e['channels']?!0x0===_0x3ce9f6['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x3ce9f6['spritemap'][_0x3ce9f6['autoplay']]&&this['play'](_0x3ce9f6['autoplay']):0x1===_0x3c7f2e['channels']&&void 0x0!==_0x3ce9f6['spritemap'][_0x3ce9f6['autoplay']]&&(this['backgroundMusic']=_0x3ce9f6['spritemap'][_0x3ce9f6['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x3ce9f6['autoplay'])),0x1==_0x3c7f2e['channels']&&!0x0!==_0x3ce9f6['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x49b47d['isPlaying']&&(_0x49b47d['pause'](),_0x49b47d['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x49b47d['__wasAutoPaused']&&(_0x49b47d['resume'](),delete _0x49b47d['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x3c7f2e['flashaudio']){
for(_0x2d9913 in this['FLASHAPI'])this[_0x2d9913]=this['FLASHAPI'][_0x2d9913];
_0x3c7f2e=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x3ce9f6['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x3c7f2e),!0x0===_0x3ce9f6['autoplay']?this['play'](0x0):_0x3ce9f6['spritemap'][_0x3ce9f6['autoplay']]&&this['play'](_0x3ce9f6['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x20328b){
var _0x6733d9,_0x3383f1=this['settings']['flashMediaElement'],_0x366a2c,_0x5ef435={
'flashvars':_0x20328b['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x6733d9=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x6733d9);
var _0x1497a8=document['createElement']('object');
_0x1497a8['id']='jukebox-flashstream-'+this['id'],_0x1497a8['setAttribute']('type','application/x-shockwave-flash'),_0x1497a8['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x1497a8['setAttribute']('width','0'),_0x1497a8['setAttribute']('height','0'),_0x5ef435['movie']=_0x3383f1+'?x='+(Date['now']?Date['now']():+new Date()),_0x5ef435['flashvars']=_0x20328b['join']('&amp;
');
for(_0x366a2c in _0x5ef435)_0x20328b=document['createElement']('param'),_0x20328b['setAttribute']('name',_0x366a2c),_0x20328b['setAttribute']('value',_0x5ef435[_0x366a2c]),_0x1497a8['appendChild'](_0x20328b);
_0x6733d9['outerHTML']=_0x1497a8['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x6733d9=document['createElement']('embed'),_0x6733d9['id']='jukebox-flashstream-'+this['id'],_0x6733d9['setAttribute']('type','application/x-shockwave-flash'),_0x6733d9['setAttribute']('width','100'),_0x6733d9['setAttribute']('height','100'),_0x5ef435['play']=!0x1,_0x5ef435['loop']=!0x1,_0x5ef435['src']=_0x3383f1+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x366a2c in _0x5ef435)_0x6733d9['setAttribute'](_0x366a2c,_0x5ef435[_0x366a2c]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x6733d9),this['context']=_0x6733d9;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3d405f=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3d405f,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3d405f-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x746a6e,_0x26e4b9){
if(null!==this['isPlaying']&&!0x0!==_0x26e4b9)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x746a6e,this['id']);
else{
var _0x48814a=this['settings']['spritemap'],_0x42917e;
if(void 0x0!==_0x48814a[_0x746a6e])_0x42917e=_0x48814a[_0x746a6e]['start'];
else{
if('number'===typeof _0x746a6e){
_0x42917e=_0x746a6e;
for(var _0x2d0951 in _0x48814a)if(_0x42917e>=_0x48814a[_0x2d0951]['start']&&_0x42917e<=_0x48814a[_0x2d0951]['end']){
_0x746a6e=_0x2d0951;
break;

}
}
}void 0x0!==_0x42917e&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x48814a[_0x746a6e])&&(this['isPlaying']=this['settings']['spritemap'][_0x746a6e],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x42917e));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x12169f){
_0x12169f='number'===typeof _0x12169f?_0x12169f:this['__lastPosition'];
if(null!==_0x12169f)return this['play'](_0x12169f),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x179d4b){
return this['context']['volume']=_0x179d4b,0.0001>Math['abs'](this['context']['volume']-_0x179d4b)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x38f6aa){
try{
return this['context']['currentTime']=_0x38f6aa,!0x0;

}catch(_0x5c6249){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5f0a9a){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5f0a9a),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x3d171e){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x3d171e):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x158cf8){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x1d4dde in this['defaults'])this['settings'][_0x1d4dde]=this['defaults'][_0x1d4dde];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x158cf8)){
for(var _0x2b8627 in _0x158cf8)this['settings'][_0x2b8627]=_0x158cf8[_0x2b8627];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x3a8caf=window['Audio']&&new Audio();
if(_0x3a8caf&&_0x3a8caf['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x34f5e1=[{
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
}],_0x38b101,_0x33b5dc,_0x38e34d=0x0,_0x163291=_0x34f5e1['length'];
_0x38e34d<_0x163291;
_0x38e34d++)if(_0x33b5dc=_0x34f5e1[_0x38e34d]['e'],_0x34f5e1[_0x38e34d]['m']['length']&&'object'===typeof _0x34f5e1[_0x38e34d]['m']){
for(var _0x122be5=0x0,_0x2e4584=_0x34f5e1[_0x38e34d]['m']['length'];
_0x122be5<_0x2e4584;
_0x122be5++)if(_0x38b101=_0x34f5e1[_0x38e34d]['m'][_0x122be5],''!==_0x3a8caf['canPlayType'](_0x38b101)){
this['codecs'][_0x33b5dc]=_0x38b101;
break;

}else this['codecs'][_0x33b5dc]||(this['codecs'][_0x33b5dc]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x3a8caf['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x3a8caf['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x159c67){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x405718){
return this['__players']&&void 0x0!==this['__players'][_0x405718]?this['__players'][_0x405718]:null;

},'__getClone':function(_0x11a928,_0x27053d){
for(var _0x2656f7 in this['__clones']){
var _0x5588b9=this['__clones'][_0x2656f7];
if(null===_0x5588b9['isPlaying']&&_0x5588b9['origin']===_0x11a928)return _0x5588b9;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x27053d)){
_0x2656f7={

};
for(var _0x357989 in _0x27053d)_0x2656f7[_0x357989]=_0x27053d[_0x357989];
return _0x2656f7['autoplay']=!0x1,_0x357989=new jukebox['Player'](_0x2656f7,_0x11a928),_0x357989['isClone']=!0x0,_0x357989['wasReady']=!0x1,this['__clones'][_0x357989['id']]=_0x357989;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3daf02=this['__queue'][0x0],_0x529dfe=this['__getPlayerById'](_0x3daf02['origin']);
if(null!==_0x529dfe){
var _0x3b5919=this['__getClone'](_0x3daf02['origin'],_0x529dfe['settings']);
null!==_0x3b5919&&(!0x0===this['features']['volume']&&(_0x529dfe=this['__players'][_0x3daf02['origin']])&&_0x3b5919['setVolume'](_0x529dfe['getVolume']()),this['add'](_0x3b5919),_0x3b5919['play'](_0x3daf02['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x3b5919 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3daf02=this['__queue'][0x0],_0x529dfe=this['__getPlayerById'](_0x3daf02['origin']),null!==_0x529dfe&&_0x529dfe['play'](_0x3daf02['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3daf02=this['__players'][_0x3b5919],_0x529dfe=_0x3daf02['getCurrentTime']()||0x0,_0x3daf02['isPlaying']&&!0x1===_0x3daf02['wasReady']?_0x3daf02['wasReady']=_0x3daf02['setCurrentTime'](_0x3daf02['isPlaying']['start']):_0x3daf02['isPlaying']&&!0x0===_0x3daf02['wasReady']?_0x529dfe>_0x3daf02['isPlaying']['end']&&(!0x0===_0x3daf02['isPlaying']['loop']?_0x3daf02['play'](_0x3daf02['isPlaying']['start'],!0x0):_0x3daf02['stop']()):_0x3daf02['isClone']&&null===_0x3daf02['isPlaying']?this['remove'](_0x3daf02):void 0x0!==_0x3daf02['backgroundMusic']&&null===_0x3daf02['isPlaying']&&_0x529dfe>_0x3daf02['backgroundMusic']['end']&&_0x3daf02['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x51ea5f){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x51ea5f)&&(_0x51ea5f=[_0x51ea5f]);
for(var _0x19e58a=0x0,_0x18adec=_0x51ea5f['length'];
_0x19e58a<_0x18adec;
_0x19e58a++){
var _0x4002bf=_0x51ea5f[_0x19e58a],_0x41d453=_0x4002bf['match'](/\.([^\.]*)$/)[0x1];
if(_0x41d453&&this['codecs'][_0x41d453])return _0x4002bf;

}return null;

},'add':function(_0x3309c7){
return _0x3309c7 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3309c7['id']]?(this['__playersLength']++,this['__players'][_0x3309c7['id']]=_0x3309c7,!0x0):!0x1;

},'remove':function(_0x3a7a8e){
return _0x3a7a8e instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x3a7a8e['id']]?(this['__playersLength']--,delete this['__players'][_0x3a7a8e['id']],!0x0):!0x1;

},'addToQueue':function(_0x1e4dc5,_0x9dcd9e){
return('string'===typeof _0x1e4dc5||'number'===typeof _0x1e4dc5)&&void 0x0!==this['__players'][_0x9dcd9e]?(this['__queue']['push']({
'pointer':_0x1e4dc5,'origin':_0x9dcd9e
}),!0x0):!0x1;

}
},(function(){
var _0x330a19=(function(){
var _0x32388d=!![];
return function(_0x1d6738,_0x5dfe22){
var _0x179d51=_0x32388d?function(){
if(_0x5dfe22){
var _0x2cc504=_0x5dfe22['apply'](_0x1d6738,arguments);
return _0x5dfe22=null,_0x2cc504;

}
}:function(){

};
return _0x32388d=![],_0x179d51;

};

}()),_0x46c833=_0x330a19(this,function(){
var _0x1e543a=function(){
var _0x154432;
try{
_0x154432=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2b4f38){
_0x154432=window;

}return _0x154432;

},_0x20eedc=_0x1e543a(),_0x5c22d1=_0x20eedc['console']=_0x20eedc['console']||{

},_0x5d3306=['log','warn','info','error','exception','table','trace'];
for(var _0xc84417=0x0;
_0xc84417<_0x5d3306['length'];
_0xc84417++){
var _0x478cce=_0x330a19['constructor']['prototype']['bind'](_0x330a19),_0xbb6bb7=_0x5d3306[_0xc84417],_0x34de0b=_0x5c22d1[_0xbb6bb7]||_0x478cce;
_0x478cce['__proto__']=_0x330a19['bind'](_0x330a19),_0x478cce['toString']=_0x34de0b['toString']['bind'](_0x34de0b),_0x5c22d1[_0xbb6bb7]=_0x478cce;

}
});
_0x46c833();
var _0x20e9ae=function(){
this['init']();

};
_0x20e9ae['prototype']={
'init':function(){
var _0x5f5d9c=this||_0x39c06c;
return _0x5f5d9c['_counter']=0x3e8,_0x5f5d9c['_html5AudioPool']=[],_0x5f5d9c['html5PoolSize']=0xa,_0x5f5d9c['_codecs']={

},_0x5f5d9c['_howls']=[],_0x5f5d9c['_muted']=!0x1,_0x5f5d9c['_volume']=0x1,_0x5f5d9c['_canPlayEvent']='canplaythrough',_0x5f5d9c['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x5f5d9c['masterGain']=null,_0x5f5d9c['noAudio']=!0x1,_0x5f5d9c['usingWebAudio']=!0x0,_0x5f5d9c['autoSuspend']=!0x1,_0x5f5d9c['ctx']=null,_0x5f5d9c['autoUnlock']=!0x0,_0x5f5d9c['_setup'](),_0x5f5d9c;

},'volume':function(_0x40aa4a){
var _0xf56b9f=this||_0x39c06c;
_0x40aa4a=parseFloat(_0x40aa4a),_0xf56b9f['ctx']||_0x4ec13e();
if('undefined'!==typeof _0x40aa4a&&0x0<=_0x40aa4a&&0x1>=_0x40aa4a){
_0xf56b9f['_volume']=_0x40aa4a;
if(_0xf56b9f['_muted'])return _0xf56b9f;
_0xf56b9f['usingWebAudio']&&_0xf56b9f['masterGain']['gain']['setValueAtTime'](_0x40aa4a,_0x39c06c['ctx']['currentTime']);
for(var _0x2c557a=0x0;
_0x2c557a<_0xf56b9f['_howls']['length'];
_0x2c557a++)if(!_0xf56b9f['_howls'][_0x2c557a]['_webAudio'])for(var _0x27f4ec=_0xf56b9f['_howls'][_0x2c557a]['_getSoundIds'](),_0x224121=0x0;
_0x224121<_0x27f4ec['length'];
_0x224121++){
var _0x8f8cee=_0xf56b9f['_howls'][_0x2c557a]['_soundById'](_0x27f4ec[_0x224121]);
_0x8f8cee&&_0x8f8cee['_node']&&(_0x8f8cee['_node']['volume']=_0x8f8cee['_volume']*_0x40aa4a);

}return _0xf56b9f;

}return _0xf56b9f['_volume'];

},'mute':function(_0x138b81){
var _0x461696=this||_0x39c06c;
_0x461696['ctx']||_0x4ec13e(),_0x461696['_muted']=_0x138b81,_0x461696['usingWebAudio']&&_0x461696['masterGain']['gain']['setValueAtTime'](_0x138b81?0x0:_0x461696['_volume'],_0x39c06c['ctx']['currentTime']);
for(var _0x543480=0x0;
_0x543480<_0x461696['_howls']['length'];
_0x543480++)if(!_0x461696['_howls'][_0x543480]['_webAudio'])for(var _0x1b56f7=_0x461696['_howls'][_0x543480]['_getSoundIds'](),_0x342b73=0x0;
_0x342b73<_0x1b56f7['length'];
_0x342b73++){
var _0x21cf9f=_0x461696['_howls'][_0x543480]['_soundById'](_0x1b56f7[_0x342b73]);
_0x21cf9f&&_0x21cf9f['_node']&&(_0x21cf9f['_node']['muted']=_0x138b81?!0x0:_0x21cf9f['_muted']);

}return _0x461696;

},'stop':function(){
for(var _0x595d89=this||_0x39c06c,_0x232761=0x0;
_0x232761<_0x595d89['_howls']['length'];
_0x232761++)_0x595d89['_howls'][_0x232761]['stop']();
return _0x595d89;

},'unload':function(){
for(var _0x1568a0=this||_0x39c06c,_0x153931=_0x1568a0['_howls']['length']-0x1;
0x0<=_0x153931;
_0x153931--)_0x1568a0['_howls'][_0x153931]['unload']();
return _0x1568a0['usingWebAudio']&&_0x1568a0['ctx']&&'undefined'!==typeof _0x1568a0['ctx']['close']&&(_0x1568a0['ctx']['close'](),_0x1568a0['ctx']=null,_0x4ec13e()),_0x1568a0;

},'codecs':function(_0x322250){
return(this||_0x39c06c)['_codecs'][_0x322250['replace'](/^x-/,'')];

},'_setup':function(){
var _0x4dffa4=this||_0x39c06c;
_0x4dffa4['state']=_0x4dffa4['ctx']?_0x4dffa4['ctx']['state']||'suspended':'suspended',_0x4dffa4['_autoSuspend']();
if(!_0x4dffa4['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x4e4925=new Audio();
'undefined'===typeof _0x4e4925['oncanplaythrough']&&(_0x4dffa4['_canPlayEvent']='canplay');

}catch(_0x3f1834){
_0x4dffa4['noAudio']=!0x0;

}else _0x4dffa4['noAudio']=!0x0;

}try{
_0x4e4925=new Audio(),_0x4e4925['muted']&&(_0x4dffa4['noAudio']=!0x0);

}catch(_0x135d6a){

}return _0x4dffa4['noAudio']||_0x4dffa4['_setupCodecs'](),_0x4dffa4;

},'_setupCodecs':function(){
var _0x2f4893=this||_0x39c06c,_0x2eece5=null;
try{
_0x2eece5='undefined'!==typeof Audio?new Audio():null;

}catch(_0x29f586){
return _0x2f4893;

}if(!_0x2eece5||'function'!==typeof _0x2eece5['canPlayType'])return _0x2f4893;
var _0x27884f=_0x2eece5['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x3ed83c=_0x2f4893['_navigator']&&_0x2f4893['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x3ed83c=_0x3ed83c&&0x21>parseInt(_0x3ed83c[0x0]['split']('/')[0x1],0xa);
return _0x2f4893['_codecs']={
'mp3':!(_0x3ed83c||!_0x27884f&&!_0x2eece5['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x27884f,'opus':!!_0x2eece5['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2eece5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2eece5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2eece5['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2eece5['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2eece5['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2eece5['canPlayType']('audio/x-m4a;
')||_0x2eece5['canPlayType']('audio/m4a;
')||_0x2eece5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x2eece5['canPlayType']('audio/x-m4b;
')||_0x2eece5['canPlayType']('audio/m4b;
')||_0x2eece5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2eece5['canPlayType']('audio/x-mp4;
')||_0x2eece5['canPlayType']('audio/mp4;
')||_0x2eece5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2eece5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2eece5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2eece5['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2eece5['canPlayType']('audio/x-flac;
')||_0x2eece5['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x2f4893;

},'_unlockAudio':function(){
var _0x3f0553=this||_0x39c06c;
if(!_0x3f0553['_audioUnlocked']&&_0x3f0553['ctx']){
_0x3f0553['_audioUnlocked']=!0x1,_0x3f0553['autoUnlock']=!0x1,!_0x3f0553['_mobileUnloaded']&&0xac44!==_0x3f0553['ctx']['sampleRate']&&(_0x3f0553['_mobileUnloaded']=!0x0,_0x3f0553['unload']()),_0x3f0553['_scratchBuffer']=_0x3f0553['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x157ddf=function(){
for(;
_0x3f0553['_html5AudioPool']['length']<_0x3f0553['html5PoolSize'];
)try{
var _0x3c7443=new Audio();
_0x3c7443['_unlocked']=!0x0,_0x3f0553['_releaseHtml5Audio'](_0x3c7443);

}catch(_0x866971){
_0x3f0553['noAudio']=!0x0;
break;

}for(_0x3c7443=0x0;
_0x3c7443<_0x3f0553['_howls']['length'];
_0x3c7443++)if(!_0x3f0553['_howls'][_0x3c7443]['_webAudio'])for(var _0x3f3439=_0x3f0553['_howls'][_0x3c7443]['_getSoundIds'](),_0x44f1ac=0x0;
_0x44f1ac<_0x3f3439['length'];
_0x44f1ac++){
var _0x1a09b5=_0x3f0553['_howls'][_0x3c7443]['_soundById'](_0x3f3439[_0x44f1ac]);
_0x1a09b5&&_0x1a09b5['_node']&&!_0x1a09b5['_node']['_unlocked']&&(_0x1a09b5['_node']['_unlocked']=!0x0,_0x1a09b5['_node']['load']());

}_0x3f0553['_autoResume']();
var _0x144f15=_0x3f0553['ctx']['createBufferSource']();
_0x144f15['buffer']=_0x3f0553['_scratchBuffer'],_0x144f15['connect'](_0x3f0553['ctx']['destination']),'undefined'===typeof _0x144f15['start']?_0x144f15['noteOn'](0x0):_0x144f15['start'](0x0),'function'===typeof _0x3f0553['ctx']['resume']&&_0x3f0553['ctx']['resume'](),_0x144f15['onended']=function(){
_0x144f15['disconnect'](0x0),_0x3f0553['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x157ddf,!0x0),document['removeEventListener']('touchend',_0x157ddf,!0x0),document['removeEventListener']('click',_0x157ddf,!0x0);
for(var _0x40959b=0x0;
_0x40959b<_0x3f0553['_howls']['length'];
_0x40959b++)_0x3f0553['_howls'][_0x40959b]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x157ddf,!0x0),document['addEventListener']('touchend',_0x157ddf,!0x0),document['addEventListener']('click',_0x157ddf,!0x0),_0x3f0553;

}
},'_obtainHtml5Audio':function(){
var _0x50d7ad=this||_0x39c06c;
if(_0x50d7ad['_html5AudioPool']['length'])return _0x50d7ad['_html5AudioPool']['pop']();
return(_0x50d7ad=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x50d7ad instanceof Promise||'function'===typeof _0x50d7ad['then'])&&_0x50d7ad['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x3e84e2){
var _0x5746fa=this||_0x39c06c;
return _0x3e84e2['_unlocked']&&_0x5746fa['_html5AudioPool']['push'](_0x3e84e2),_0x5746fa;

},'_autoSuspend':function(){
var _0x1c94eb=this;
if(_0x1c94eb['autoSuspend']&&_0x1c94eb['ctx']&&'undefined'!==typeof _0x1c94eb['ctx']['suspend']&&_0x39c06c['usingWebAudio']){
for(var _0x430348=0x0;
_0x430348<_0x1c94eb['_howls']['length'];
_0x430348++)if(_0x1c94eb['_howls'][_0x430348]['_webAudio']){
for(var _0x49bbc5=0x0;
_0x49bbc5<_0x1c94eb['_howls'][_0x430348]['_sounds']['length'];
_0x49bbc5++)if(!_0x1c94eb['_howls'][_0x430348]['_sounds'][_0x49bbc5]['_paused'])return _0x1c94eb;

}return _0x1c94eb['_suspendTimer']&&clearTimeout(_0x1c94eb['_suspendTimer']),_0x1c94eb['_suspendTimer']=setTimeout(function(){
if(_0x1c94eb['autoSuspend']){
_0x1c94eb['_suspendTimer']=null,_0x1c94eb['state']='suspending';
var _0x480b93=function(){
_0x1c94eb['state']='suspended',_0x1c94eb['_resumeAfterSuspend']&&(delete _0x1c94eb['_resumeAfterSuspend'],_0x1c94eb['_autoResume']());

};
_0x1c94eb['ctx']['suspend']()['then'](_0x480b93,_0x480b93);

}
},0x7530),_0x1c94eb;

}
},'_autoResume':function(){
var _0x1f23de=this;
if(_0x1f23de['ctx']&&'undefined'!==typeof _0x1f23de['ctx']['resume']&&_0x39c06c['usingWebAudio'])return'running'===_0x1f23de['state']&&'interrupted'!==_0x1f23de['ctx']['state']&&_0x1f23de['_suspendTimer']?(clearTimeout(_0x1f23de['_suspendTimer']),_0x1f23de['_suspendTimer']=null):'suspended'===_0x1f23de['state']||'running'===_0x1f23de['state']&&'interrupted'===_0x1f23de['ctx']['state']?(_0x1f23de['ctx']['resume']()['then'](function(){
_0x1f23de['state']='running';
for(var _0x17bbb8=0x0;
_0x17bbb8<_0x1f23de['_howls']['length'];
_0x17bbb8++)_0x1f23de['_howls'][_0x17bbb8]['_emit']('resume');

}),_0x1f23de['_suspendTimer']&&(clearTimeout(_0x1f23de['_suspendTimer']),_0x1f23de['_suspendTimer']=null)):'suspending'===_0x1f23de['state']&&(_0x1f23de['_resumeAfterSuspend']=!0x0),_0x1f23de;

}
};
var _0x39c06c=new _0x20e9ae(),_0x4469ae=function(_0x52505c){
!_0x52505c['src']||0x0===_0x52505c['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x52505c);

};
_0x4469ae['prototype']={
'init':function(_0xc0c35b){
var _0xcfbff0=this;
return _0x39c06c['ctx']||_0x4ec13e(),_0xcfbff0['_autoplay']=_0xc0c35b['autoplay']||!0x1,_0xcfbff0['_format']='string'!==typeof _0xc0c35b['format']?_0xc0c35b['format']:[_0xc0c35b['format']],_0xcfbff0['_html5']=_0xc0c35b['html5']||!0x1,_0xcfbff0['_muted']=_0xc0c35b['mute']||!0x1,_0xcfbff0['_loop']=_0xc0c35b['loop']||!0x1,_0xcfbff0['_pool']=_0xc0c35b['pool']||0x5,_0xcfbff0['_preload']='boolean'===typeof _0xc0c35b['preload']||'metadata'===_0xc0c35b['preload']?_0xc0c35b['preload']:!0x0,_0xcfbff0['_rate']=_0xc0c35b['rate']||0x1,_0xcfbff0['_sprite']=_0xc0c35b['sprite']||{

},_0xcfbff0['_src']='string'!==typeof _0xc0c35b['src']?_0xc0c35b['src']:[_0xc0c35b['src']],_0xcfbff0['_volume']=void 0x0!==_0xc0c35b['volume']?_0xc0c35b['volume']:0x1,_0xcfbff0['_xhr']={
'method':_0xc0c35b['xhr']&&_0xc0c35b['xhr']['method']?_0xc0c35b['xhr']['method']:'GET','headers':_0xc0c35b['xhr']&&_0xc0c35b['xhr']['headers']?_0xc0c35b['xhr']['headers']:null,'withCredentials':_0xc0c35b['xhr']&&_0xc0c35b['xhr']['withCredentials']?_0xc0c35b['xhr']['withCredentials']:!0x1
},_0xcfbff0['_duration']=0x0,_0xcfbff0['_state']='unloaded',_0xcfbff0['_sounds']=[],_0xcfbff0['_endTimers']={

},_0xcfbff0['_queue']=[],_0xcfbff0['_playLock']=!0x1,_0xcfbff0['_onend']=_0xc0c35b['onend']?[{
'fn':_0xc0c35b['onend']
}]:[],_0xcfbff0['_onfade']=_0xc0c35b['onfade']?[{
'fn':_0xc0c35b['onfade']
}]:[],_0xcfbff0['_onload']=_0xc0c35b['onload']?[{
'fn':_0xc0c35b['onload']
}]:[],_0xcfbff0['_onloaderror']=_0xc0c35b['onloaderror']?[{
'fn':_0xc0c35b['onloaderror']
}]:[],_0xcfbff0['_onplayerror']=_0xc0c35b['onplayerror']?[{
'fn':_0xc0c35b['onplayerror']
}]:[],_0xcfbff0['_onpause']=_0xc0c35b['onpause']?[{
'fn':_0xc0c35b['onpause']
}]:[],_0xcfbff0['_onplay']=_0xc0c35b['onplay']?[{
'fn':_0xc0c35b['onplay']
}]:[],_0xcfbff0['_onstop']=_0xc0c35b['onstop']?[{
'fn':_0xc0c35b['onstop']
}]:[],_0xcfbff0['_onmute']=_0xc0c35b['onmute']?[{
'fn':_0xc0c35b['onmute']
}]:[],_0xcfbff0['_onvolume']=_0xc0c35b['onvolume']?[{
'fn':_0xc0c35b['onvolume']
}]:[],_0xcfbff0['_onrate']=_0xc0c35b['onrate']?[{
'fn':_0xc0c35b['onrate']
}]:[],_0xcfbff0['_onseek']=_0xc0c35b['onseek']?[{
'fn':_0xc0c35b['onseek']
}]:[],_0xcfbff0['_onunlock']=_0xc0c35b['onunlock']?[{
'fn':_0xc0c35b['onunlock']
}]:[],_0xcfbff0['_onresume']=[],_0xcfbff0['_webAudio']=_0x39c06c['usingWebAudio']&&!_0xcfbff0['_html5'],'undefined'!==typeof _0x39c06c['ctx']&&_0x39c06c['ctx']&&_0x39c06c['autoUnlock']&&_0x39c06c['_unlockAudio'](),_0x39c06c['_howls']['push'](_0xcfbff0),_0xcfbff0['_autoplay']&&_0xcfbff0['_queue']['push']({
'event':'play','action':function(){
_0xcfbff0['play']();

}
}),_0xcfbff0['_preload']&&'none'!==_0xcfbff0['_preload']&&_0xcfbff0['load'](),_0xcfbff0;

},'load':function(){
var _0x5c5045=null;
if(_0x39c06c['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x478a8c=0x0;
_0x478a8c<this['_src']['length'];
_0x478a8c++){
var _0x1073a5,_0x470dc;
if(this['_format']&&this['_format'][_0x478a8c])_0x1073a5=this['_format'][_0x478a8c];
else{
_0x470dc=this['_src'][_0x478a8c];
if('string'!==typeof _0x470dc){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x1073a5=/^data:audio\/([^;
,]+);
/i['exec'](_0x470dc))||(_0x1073a5=/\.([^.]+)$/['exec'](_0x470dc['split']('?',0x1)[0x0])),_0x1073a5&&(_0x1073a5=_0x1073a5[0x1]['toLowerCase']());

}_0x1073a5||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x1073a5&&_0x39c06c['codecs'](_0x1073a5)){
_0x5c5045=this['_src'][_0x478a8c];
break;

}
}if(_0x5c5045){
this['_src']=_0x5c5045,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x5c5045['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x545288(this);
if(this['_webAudio']){
var _0x1b302d=this,_0x451d1e=_0x1b302d['_src'];
if(_0x20c92c[_0x451d1e])_0x1b302d['_duration']=_0x20c92c[_0x451d1e]['duration'],_0x3c4674(_0x1b302d);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x451d1e)){
_0x5c5045=atob(_0x451d1e['split'](',')[0x1]),_0x478a8c=new Uint8Array(_0x5c5045['length']);
for(_0x1073a5=0x0;
_0x1073a5<_0x5c5045['length'];
++_0x1073a5)_0x478a8c[_0x1073a5]=_0x5c5045['charCodeAt'](_0x1073a5);
_0x374761(_0x478a8c['buffer'],_0x1b302d);

}else{
var _0x539cfd=new XMLHttpRequest();
_0x539cfd['open'](_0x1b302d['_xhr']['method'],_0x451d1e,!0x0),_0x539cfd['withCredentials']=_0x1b302d['_xhr']['withCredentials'],_0x539cfd['responseType']='arraybuffer',_0x1b302d['_xhr']['headers']&&Object['keys'](_0x1b302d['_xhr']['headers'])['forEach'](function(_0x3cf6b6){
_0x539cfd['setRequestHeader'](_0x3cf6b6,_0x1b302d['_xhr']['headers'][_0x3cf6b6]);

}),_0x539cfd['onload']=function(){
var _0x26bf96=(_0x539cfd['status']+'')[0x0];
'0'!==_0x26bf96&&'2'!==_0x26bf96&&'3'!==_0x26bf96?_0x1b302d['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x539cfd['status']+'.'):_0x374761(_0x539cfd['response'],_0x1b302d);

},_0x539cfd['onerror']=function(){
_0x1b302d['_webAudio']&&(_0x1b302d['_html5']=!0x0,_0x1b302d['_webAudio']=!0x1,_0x1b302d['_sounds']=[],delete _0x20c92c[_0x451d1e],_0x1b302d['load']());

};
try{
_0x539cfd['send']();

}catch(_0x1745c2){
_0x539cfd['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x207394,_0x191579){
var _0x138d8a=this,_0x10e24d=null;
if('number'===typeof _0x207394)_0x10e24d=_0x207394,_0x207394=null;
else{
if('string'===typeof _0x207394&&'loaded'===_0x138d8a['_state']&&!_0x138d8a['_sprite'][_0x207394])return null;
if('undefined'===typeof _0x207394&&(_0x207394='__default',!_0x138d8a['_playLock'])){
for(var _0x244809=0x0,_0x1ac823=0x0;
_0x1ac823<_0x138d8a['_sounds']['length'];
_0x1ac823++)_0x138d8a['_sounds'][_0x1ac823]['_paused']&&!_0x138d8a['_sounds'][_0x1ac823]['_ended']&&(_0x244809++,_0x10e24d=_0x138d8a['_sounds'][_0x1ac823]['_id']);
0x1===_0x244809?_0x207394=null:_0x10e24d=null;

}
}var _0xae41ae=_0x10e24d?_0x138d8a['_soundById'](_0x10e24d):_0x138d8a['_inactiveSound']();
if(!_0xae41ae)return null;
_0x10e24d&&!_0x207394&&(_0x207394=_0xae41ae['_sprite']||'__default');
if('loaded'!==_0x138d8a['_state']){
_0xae41ae['_sprite']=_0x207394,_0xae41ae['_ended']=!0x1;
var _0x3b3e77=_0xae41ae['_id'];
return _0x138d8a['_queue']['push']({
'event':'play','action':function(){
_0x138d8a['play'](_0x3b3e77);

}
}),_0x3b3e77;

}if(_0x10e24d&&!_0xae41ae['_paused'])return _0x191579||_0x138d8a['_loadQueue']('play'),_0xae41ae['_id'];
_0x138d8a['_webAudio']&&_0x39c06c['_autoResume']();
var _0x47e783=Math['max'](0x0,0x0<_0xae41ae['_seek']?_0xae41ae['_seek']:_0x138d8a['_sprite'][_0x207394][0x0]/0x3e8),_0x9d014c=Math['max'](0x0,(_0x138d8a['_sprite'][_0x207394][0x0]+_0x138d8a['_sprite'][_0x207394][0x1])/0x3e8-_0x47e783),_0x29a747=0x3e8*_0x9d014c/Math['abs'](_0xae41ae['_rate']),_0x1fe988=_0x138d8a['_sprite'][_0x207394][0x0]/0x3e8,_0x16d29b=(_0x138d8a['_sprite'][_0x207394][0x0]+_0x138d8a['_sprite'][_0x207394][0x1])/0x3e8;
_0xae41ae['_sprite']=_0x207394,_0xae41ae['_ended']=!0x1;
var _0x220494=function(){
_0xae41ae['_paused']=!0x1,_0xae41ae['_seek']=_0x47e783,_0xae41ae['_start']=_0x1fe988,_0xae41ae['_stop']=_0x16d29b,_0xae41ae['_loop']=!(!_0xae41ae['_loop']&&!_0x138d8a['_sprite'][_0x207394][0x2]);

};
if(_0x47e783>=_0x16d29b)_0x138d8a['_ended'](_0xae41ae);
else{
var _0x28d00a=_0xae41ae['_node'];
if(_0x138d8a['_webAudio'])_0x10e24d=function(){
_0x138d8a['_playLock']=!0x1,_0x220494(),_0x138d8a['_refreshBuffer'](_0xae41ae),_0x28d00a['gain']['setValueAtTime'](_0xae41ae['_muted']||_0x138d8a['_muted']?0x0:_0xae41ae['_volume'],_0x39c06c['ctx']['currentTime']),_0xae41ae['_playStart']=_0x39c06c['ctx']['currentTime'],'undefined'===typeof _0x28d00a['bufferSource']['start']?_0xae41ae['_loop']?_0x28d00a['bufferSource']['noteGrainOn'](0x0,_0x47e783,0x15180):_0x28d00a['bufferSource']['noteGrainOn'](0x0,_0x47e783,_0x9d014c):_0xae41ae['_loop']?_0x28d00a['bufferSource']['start'](0x0,_0x47e783,0x15180):_0x28d00a['bufferSource']['start'](0x0,_0x47e783,_0x9d014c),Infinity!==_0x29a747&&(_0x138d8a['_endTimers'][_0xae41ae['_id']]=setTimeout(_0x138d8a['_ended']['bind'](_0x138d8a,_0xae41ae),_0x29a747)),_0x191579||setTimeout(function(){
_0x138d8a['_emit']('play',_0xae41ae['_id']),_0x138d8a['_loadQueue']();

},0x0);

},'running'===_0x39c06c['state']&&'interrupted'!==_0x39c06c['ctx']['state']?_0x10e24d():(_0x138d8a['_playLock']=!0x0,_0x138d8a['once']('resume',_0x10e24d),_0x138d8a['_clearTimer'](_0xae41ae['_id']));
else{
var _0x5422d8=function(){
_0x28d00a['currentTime']=_0x47e783,_0x28d00a['muted']=_0xae41ae['_muted']||_0x138d8a['_muted']||_0x39c06c['_muted']||_0x28d00a['muted'],_0x28d00a['volume']=_0xae41ae['_volume']*_0x39c06c['volume'](),_0x28d00a['playbackRate']=_0xae41ae['_rate'];
try{
var _0x33c587=_0x28d00a['play']();
_0x33c587&&'undefined'!==typeof Promise&&(_0x33c587 instanceof Promise||'function'===typeof _0x33c587['then'])?(_0x138d8a['_playLock']=!0x0,_0x220494(),_0x33c587['then'](function(){
_0x138d8a['_playLock']=!0x1,_0x28d00a['_unlocked']=!0x0,_0x191579||(_0x138d8a['_emit']('play',_0xae41ae['_id']),_0x138d8a['_loadQueue']());

})['catch'](function(){
_0x138d8a['_playLock']=!0x1,_0x138d8a['_emit']('playerror',_0xae41ae['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0xae41ae['_ended']=!0x0,_0xae41ae['_paused']=!0x0;

})):_0x191579||(_0x138d8a['_playLock']=!0x1,_0x220494(),_0x138d8a['_emit']('play',_0xae41ae['_id']),_0x138d8a['_loadQueue']()),_0x28d00a['playbackRate']=_0xae41ae['_rate'],_0x28d00a['paused']?_0x138d8a['_emit']('playerror',_0xae41ae['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x207394||_0xae41ae['_loop']?_0x138d8a['_endTimers'][_0xae41ae['_id']]=setTimeout(_0x138d8a['_ended']['bind'](_0x138d8a,_0xae41ae),_0x29a747):(_0x138d8a['_endTimers'][_0xae41ae['_id']]=function(){
_0x138d8a['_ended'](_0xae41ae),_0x28d00a['removeEventListener']('ended',_0x138d8a['_endTimers'][_0xae41ae['_id']],!0x1);

},_0x28d00a['addEventListener']('ended',_0x138d8a['_endTimers'][_0xae41ae['_id']],!0x1));

}catch(_0x5533a2){
_0x138d8a['_emit']('playerror',_0xae41ae['_id'],_0x5533a2);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x28d00a['src']&&(_0x28d00a['src']=_0x138d8a['_src'],_0x28d00a['load']()),_0x10e24d=window&&window['ejecta']||!_0x28d00a['readyState']&&_0x39c06c['_navigator']['isCocoonJS'];
if(0x3<=_0x28d00a['readyState']||_0x10e24d)_0x5422d8();
else{
_0x138d8a['_playLock']=!0x0;
var _0x2e11b4=function(){
_0x5422d8(),_0x28d00a['removeEventListener'](_0x39c06c['_canPlayEvent'],_0x2e11b4,!0x1);

};
_0x28d00a['addEventListener'](_0x39c06c['_canPlayEvent'],_0x2e11b4,!0x1),_0x138d8a['_clearTimer'](_0xae41ae['_id']);

}
}return _0xae41ae['_id'];

}
},'pause':function(_0x85f09d,_0x5c185a){
var _0x2dc4db=this;
if('loaded'!==_0x2dc4db['_state']||_0x2dc4db['_playLock'])return _0x2dc4db['_queue']['push']({
'event':'pause','action':function(){
_0x2dc4db['pause'](_0x85f09d);

}
}),_0x2dc4db;
for(var _0x114146=_0x2dc4db['_getSoundIds'](_0x85f09d),_0x493180=0x0;
_0x493180<_0x114146['length'];
_0x493180++){
_0x2dc4db['_clearTimer'](_0x114146[_0x493180]);
var _0x24b5f2=_0x2dc4db['_soundById'](_0x114146[_0x493180]);
if(_0x24b5f2&&!_0x24b5f2['_paused']&&(_0x24b5f2['_seek']=_0x2dc4db['seek'](_0x114146[_0x493180]),_0x24b5f2['_rateSeek']=0x0,_0x24b5f2['_paused']=!0x0,_0x2dc4db['_stopFade'](_0x114146[_0x493180]),_0x24b5f2['_node'])){
if(_0x2dc4db['_webAudio']){
if(!_0x24b5f2['_node']['bufferSource'])continue;
'undefined'===typeof _0x24b5f2['_node']['bufferSource']['stop']?_0x24b5f2['_node']['bufferSource']['noteOff'](0x0):_0x24b5f2['_node']['bufferSource']['stop'](0x0),_0x2dc4db['_cleanBuffer'](_0x24b5f2['_node']);

}else(!isNaN(_0x24b5f2['_node']['duration'])||Infinity===_0x24b5f2['_node']['duration'])&&_0x24b5f2['_node']['pause']();

}_0x5c185a||_0x2dc4db['_emit']('pause',_0x24b5f2?_0x24b5f2['_id']:null);

}return _0x2dc4db;

},'stop':function(_0x235231,_0x18e83f){
var _0x331e51=this;
if('loaded'!==_0x331e51['_state']||_0x331e51['_playLock'])return _0x331e51['_queue']['push']({
'event':'stop','action':function(){
_0x331e51['stop'](_0x235231);

}
}),_0x331e51;
for(var _0x3aed9d=_0x331e51['_getSoundIds'](_0x235231),_0x4670dd=0x0;
_0x4670dd<_0x3aed9d['length'];
_0x4670dd++){
_0x331e51['_clearTimer'](_0x3aed9d[_0x4670dd]);
var _0x560ed4=_0x331e51['_soundById'](_0x3aed9d[_0x4670dd]);
if(_0x560ed4){
_0x560ed4['_seek']=_0x560ed4['_start']||0x0,_0x560ed4['_rateSeek']=0x0,_0x560ed4['_paused']=!0x0,_0x560ed4['_ended']=!0x0,_0x331e51['_stopFade'](_0x3aed9d[_0x4670dd]);
if(_0x560ed4['_node']){
if(_0x331e51['_webAudio'])_0x560ed4['_node']['bufferSource']&&('undefined'===typeof _0x560ed4['_node']['bufferSource']['stop']?_0x560ed4['_node']['bufferSource']['noteOff'](0x0):_0x560ed4['_node']['bufferSource']['stop'](0x0),_0x331e51['_cleanBuffer'](_0x560ed4['_node']));
else{
if(!isNaN(_0x560ed4['_node']['duration'])||Infinity===_0x560ed4['_node']['duration'])_0x560ed4['_node']['currentTime']=_0x560ed4['_start']||0x0,_0x560ed4['_node']['pause'](),Infinity===_0x560ed4['_node']['duration']&&_0x331e51['_clearSound'](_0x560ed4['_node']);

}
}_0x18e83f||_0x331e51['_emit']('stop',_0x560ed4['_id']);

}
}return _0x331e51;

},'mute':function(_0x1acf0d,_0x4635aa){
var _0xeeddfc=this;
if('loaded'!==_0xeeddfc['_state']||_0xeeddfc['_playLock'])return _0xeeddfc['_queue']['push']({
'event':'mute','action':function(){
_0xeeddfc['mute'](_0x1acf0d,_0x4635aa);

}
}),_0xeeddfc;
if('undefined'===typeof _0x4635aa){
if('boolean'===typeof _0x1acf0d)_0xeeddfc['_muted']=_0x1acf0d;
else return _0xeeddfc['_muted'];

}for(var _0x37059a=_0xeeddfc['_getSoundIds'](_0x4635aa),_0x2d1e39=0x0;
_0x2d1e39<_0x37059a['length'];
_0x2d1e39++){
var _0x8fa356=_0xeeddfc['_soundById'](_0x37059a[_0x2d1e39]);
_0x8fa356&&(_0x8fa356['_muted']=_0x1acf0d,_0x8fa356['_interval']&&_0xeeddfc['_stopFade'](_0x8fa356['_id']),_0xeeddfc['_webAudio']&&_0x8fa356['_node']?_0x8fa356['_node']['gain']['setValueAtTime'](_0x1acf0d?0x0:_0x8fa356['_volume'],_0x39c06c['ctx']['currentTime']):_0x8fa356['_node']&&(_0x8fa356['_node']['muted']=_0x39c06c['_muted']?!0x0:_0x1acf0d),_0xeeddfc['_emit']('mute',_0x8fa356['_id']));

}return _0xeeddfc;

},'volume':function(){
var _0x2bb1c8=this,_0x25285c=arguments,_0x5d6089,_0x3405d6;
if(0x0===_0x25285c['length'])return _0x2bb1c8['_volume'];
0x1===_0x25285c['length']||0x2===_0x25285c['length']&&'undefined'===typeof _0x25285c[0x1]?0x0<=_0x2bb1c8['_getSoundIds']()['indexOf'](_0x25285c[0x0])?_0x3405d6=parseInt(_0x25285c[0x0],0xa):_0x5d6089=parseFloat(_0x25285c[0x0]):0x2<=_0x25285c['length']&&(_0x5d6089=parseFloat(_0x25285c[0x0]),_0x3405d6=parseInt(_0x25285c[0x1],0xa));
var _0x21aa79;
if('undefined'!==typeof _0x5d6089&&0x0<=_0x5d6089&&0x1>=_0x5d6089){
if('loaded'!==_0x2bb1c8['_state']||_0x2bb1c8['_playLock'])return _0x2bb1c8['_queue']['push']({
'event':'volume','action':function(){
_0x2bb1c8['volume']['apply'](_0x2bb1c8,_0x25285c);

}
}),_0x2bb1c8;
'undefined'===typeof _0x3405d6&&(_0x2bb1c8['_volume']=_0x5d6089),_0x3405d6=_0x2bb1c8['_getSoundIds'](_0x3405d6);
for(var _0x55bce3=0x0;
_0x55bce3<_0x3405d6['length'];
_0x55bce3++)if(_0x21aa79=_0x2bb1c8['_soundById'](_0x3405d6[_0x55bce3]))_0x21aa79['_volume']=_0x5d6089,_0x25285c[0x2]||_0x2bb1c8['_stopFade'](_0x3405d6[_0x55bce3]),_0x2bb1c8['_webAudio']&&_0x21aa79['_node']&&!_0x21aa79['_muted']?_0x21aa79['_node']['gain']['setValueAtTime'](_0x5d6089,_0x39c06c['ctx']['currentTime']):_0x21aa79['_node']&&!_0x21aa79['_muted']&&(_0x21aa79['_node']['volume']=_0x5d6089*_0x39c06c['volume']()),_0x2bb1c8['_emit']('volume',_0x21aa79['_id']);

}else return(_0x21aa79=_0x3405d6?_0x2bb1c8['_soundById'](_0x3405d6):_0x2bb1c8['_sounds'][0x0])?_0x21aa79['_volume']:0x0;
return _0x2bb1c8;

},'fade':function(_0x48d130,_0x204f09,_0x442e7e,_0x21e06d){
var _0x2ab532=this;
if('loaded'!==_0x2ab532['_state']||_0x2ab532['_playLock'])return _0x2ab532['_queue']['push']({
'event':'fade','action':function(){
_0x2ab532['fade'](_0x48d130,_0x204f09,_0x442e7e,_0x21e06d);

}
}),_0x2ab532;
_0x48d130=Math['min'](Math['max'](0x0,parseFloat(_0x48d130)),0x1),_0x204f09=Math['min'](Math['max'](0x0,parseFloat(_0x204f09)),0x1),_0x442e7e=parseFloat(_0x442e7e),_0x2ab532['volume'](_0x48d130,_0x21e06d);
for(var _0x1f0883=_0x2ab532['_getSoundIds'](_0x21e06d),_0x52b5aa=0x0;
_0x52b5aa<_0x1f0883['length'];
_0x52b5aa++){
var _0x586803=_0x2ab532['_soundById'](_0x1f0883[_0x52b5aa]);
if(_0x586803){
_0x21e06d||_0x2ab532['_stopFade'](_0x1f0883[_0x52b5aa]);
if(_0x2ab532['_webAudio']&&!_0x586803['_muted']){
var _0x5b6b17=_0x39c06c['ctx']['currentTime'],_0xa66bf6=_0x5b6b17+_0x442e7e/0x3e8;
_0x586803['_volume']=_0x48d130,_0x586803['_node']['gain']['setValueAtTime'](_0x48d130,_0x5b6b17),_0x586803['_node']['gain']['linearRampToValueAtTime'](_0x204f09,_0xa66bf6);

}_0x2ab532['_startFadeInterval'](_0x586803,_0x48d130,_0x204f09,_0x442e7e,_0x1f0883[_0x52b5aa],'undefined'===typeof _0x21e06d);

}
}return _0x2ab532;

},'_startFadeInterval':function(_0x1237a5,_0x2cafa6,_0x24205b,_0x206fc4,_0x5cd582,_0x3a0882){
var _0x2c0ad9=this,_0x1028de=_0x2cafa6,_0xac12bb=_0x24205b-_0x2cafa6;
_0x5cd582=Math['abs'](_0xac12bb/0.01),_0x5cd582=Math['max'](0x4,0x0<_0x5cd582?_0x206fc4/_0x5cd582:_0x206fc4);
var _0xe71679=Date['now']();
_0x1237a5['_fadeTo']=_0x24205b,_0x1237a5['_interval']=setInterval(function(){
var _0x491374=(Date['now']()-_0xe71679)/_0x206fc4;
_0xe71679=Date['now'](),_0x1028de+=_0xac12bb*_0x491374,_0x1028de=0x0>_0xac12bb?Math['max'](_0x24205b,_0x1028de):Math['min'](_0x24205b,_0x1028de),_0x1028de=Math['round'](0x64*_0x1028de)/0x64,_0x2c0ad9['_webAudio']?_0x1237a5['_volume']=_0x1028de:_0x2c0ad9['volume'](_0x1028de,_0x1237a5['_id'],!0x0),_0x3a0882&&(_0x2c0ad9['_volume']=_0x1028de);
if(_0x24205b<_0x2cafa6&&_0x1028de<=_0x24205b||_0x24205b>_0x2cafa6&&_0x1028de>=_0x24205b)clearInterval(_0x1237a5['_interval']),_0x1237a5['_interval']=null,_0x1237a5['_fadeTo']=null,_0x2c0ad9['volume'](_0x24205b,_0x1237a5['_id']),_0x2c0ad9['_emit']('fade',_0x1237a5['_id']);

},_0x5cd582);

},'_stopFade':function(_0xca2a38){
var _0x3b08f9=this['_soundById'](_0xca2a38);
return _0x3b08f9&&_0x3b08f9['_interval']&&(this['_webAudio']&&_0x3b08f9['_node']['gain']['cancelScheduledValues'](_0x39c06c['ctx']['currentTime']),clearInterval(_0x3b08f9['_interval']),_0x3b08f9['_interval']=null,this['volume'](_0x3b08f9['_fadeTo'],_0xca2a38),_0x3b08f9['_fadeTo']=null,this['_emit']('fade',_0xca2a38)),this;

},'loop':function(){
var _0x4f0ccf=arguments,_0x3060c7,_0x4cd67d;
if(0x0===_0x4f0ccf['length'])return this['_loop'];
if(0x1===_0x4f0ccf['length']){
if('boolean'===typeof _0x4f0ccf[0x0])this['_loop']=_0x3060c7=_0x4f0ccf[0x0];
else return(_0x4f0ccf=this['_soundById'](parseInt(_0x4f0ccf[0x0],0xa)))?_0x4f0ccf['_loop']:!0x1;

}else 0x2===_0x4f0ccf['length']&&(_0x3060c7=_0x4f0ccf[0x0],_0x4cd67d=parseInt(_0x4f0ccf[0x1],0xa));
_0x4cd67d=this['_getSoundIds'](_0x4cd67d);
for(var _0x37418d=0x0;
_0x37418d<_0x4cd67d['length'];
_0x37418d++)if(_0x4f0ccf=this['_soundById'](_0x4cd67d[_0x37418d])){
if(_0x4f0ccf['_loop']=_0x3060c7,this['_webAudio']&&_0x4f0ccf['_node']&&_0x4f0ccf['_node']['bufferSource']&&(_0x4f0ccf['_node']['bufferSource']['loop']=_0x3060c7))_0x4f0ccf['_node']['bufferSource']['loopStart']=_0x4f0ccf['_start']||0x0,_0x4f0ccf['_node']['bufferSource']['loopEnd']=_0x4f0ccf['_stop'];

}return this;

},'rate':function(){
var _0x2c2986=this,_0x3cf580=arguments,_0x136094,_0x2e2290;
0x0===_0x3cf580['length']?_0x2e2290=_0x2c2986['_sounds'][0x0]['_id']:0x1===_0x3cf580['length']?0x0<=_0x2c2986['_getSoundIds']()['indexOf'](_0x3cf580[0x0])?_0x2e2290=parseInt(_0x3cf580[0x0],0xa):_0x136094=parseFloat(_0x3cf580[0x0]):0x2===_0x3cf580['length']&&(_0x136094=parseFloat(_0x3cf580[0x0]),_0x2e2290=parseInt(_0x3cf580[0x1],0xa));
var _0x1b14b9;
if('number'===typeof _0x136094){
if('loaded'!==_0x2c2986['_state']||_0x2c2986['_playLock'])return _0x2c2986['_queue']['push']({
'event':'rate','action':function(){
_0x2c2986['rate']['apply'](_0x2c2986,_0x3cf580);

}
}),_0x2c2986;
'undefined'===typeof _0x2e2290&&(_0x2c2986['_rate']=_0x136094),_0x2e2290=_0x2c2986['_getSoundIds'](_0x2e2290);
for(var _0x282245=0x0;
_0x282245<_0x2e2290['length'];
_0x282245++)if(_0x1b14b9=_0x2c2986['_soundById'](_0x2e2290[_0x282245])){
_0x2c2986['playing'](_0x2e2290[_0x282245])&&(_0x1b14b9['_rateSeek']=_0x2c2986['seek'](_0x2e2290[_0x282245]),_0x1b14b9['_playStart']=_0x2c2986['_webAudio']?_0x39c06c['ctx']['currentTime']:_0x1b14b9['_playStart']),_0x1b14b9['_rate']=_0x136094,_0x2c2986['_webAudio']&&_0x1b14b9['_node']&&_0x1b14b9['_node']['bufferSource']?_0x1b14b9['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x136094,_0x39c06c['ctx']['currentTime']):_0x1b14b9['_node']&&(_0x1b14b9['_node']['playbackRate']=_0x136094);
var _0x1ae390=_0x2c2986['seek'](_0x2e2290[_0x282245]),_0x1ae390=0x3e8*((_0x2c2986['_sprite'][_0x1b14b9['_sprite']][0x0]+_0x2c2986['_sprite'][_0x1b14b9['_sprite']][0x1])/0x3e8-_0x1ae390)/Math['abs'](_0x1b14b9['_rate']);
if(_0x2c2986['_endTimers'][_0x2e2290[_0x282245]]||!_0x1b14b9['_paused'])_0x2c2986['_clearTimer'](_0x2e2290[_0x282245]),_0x2c2986['_endTimers'][_0x2e2290[_0x282245]]=setTimeout(_0x2c2986['_ended']['bind'](_0x2c2986,_0x1b14b9),_0x1ae390);
_0x2c2986['_emit']('rate',_0x1b14b9['_id']);

}
}else return(_0x1b14b9=_0x2c2986['_soundById'](_0x2e2290))?_0x1b14b9['_rate']:_0x2c2986['_rate'];
return _0x2c2986;

},'seek':function(){
var _0x12e7db=this,_0x44012a=arguments,_0x296a8f,_0x32366c;
0x0===_0x44012a['length']?_0x32366c=_0x12e7db['_sounds'][0x0]['_id']:0x1===_0x44012a['length']?0x0<=_0x12e7db['_getSoundIds']()['indexOf'](_0x44012a[0x0])?_0x32366c=parseInt(_0x44012a[0x0],0xa):_0x12e7db['_sounds']['length']&&(_0x32366c=_0x12e7db['_sounds'][0x0]['_id'],_0x296a8f=parseFloat(_0x44012a[0x0])):0x2===_0x44012a['length']&&(_0x296a8f=parseFloat(_0x44012a[0x0]),_0x32366c=parseInt(_0x44012a[0x1],0xa));
if('undefined'===typeof _0x32366c)return _0x12e7db;
if('loaded'!==_0x12e7db['_state']||_0x12e7db['_playLock'])return _0x12e7db['_queue']['push']({
'event':'seek','action':function(){
_0x12e7db['seek']['apply'](_0x12e7db,_0x44012a);

}
}),_0x12e7db;
var _0x287e50=_0x12e7db['_soundById'](_0x32366c);
if(_0x287e50){
if('number'===typeof _0x296a8f&&0x0<=_0x296a8f){
var _0x4e07ef=_0x12e7db['playing'](_0x32366c);
_0x4e07ef&&_0x12e7db['pause'](_0x32366c,!0x0),_0x287e50['_seek']=_0x296a8f,_0x287e50['_ended']=!0x1,_0x12e7db['_clearTimer'](_0x32366c),!_0x12e7db['_webAudio']&&_0x287e50['_node']&&!isNaN(_0x287e50['_node']['duration'])&&(_0x287e50['_node']['currentTime']=_0x296a8f);
var _0x1c582c=function(){
_0x12e7db['_emit']('seek',_0x32366c),_0x4e07ef&&_0x12e7db['play'](_0x32366c,!0x0);

};
if(_0x4e07ef&&!_0x12e7db['_webAudio']){
var _0x42af29=function(){
_0x12e7db['_playLock']?setTimeout(_0x42af29,0x0):_0x1c582c();

};
setTimeout(_0x42af29,0x0);

}else _0x1c582c();

}else return _0x12e7db['_webAudio']?(_0x296a8f=_0x12e7db['playing'](_0x32366c)?_0x39c06c['ctx']['currentTime']-_0x287e50['_playStart']:0x0,_0x287e50['_seek']+((_0x287e50['_rateSeek']?_0x287e50['_rateSeek']-_0x287e50['_seek']:0x0)+_0x296a8f*Math['abs'](_0x287e50['_rate']))):_0x287e50['_node']['currentTime'];

}return _0x12e7db;

},'playing':function(_0x258df5){
if('number'===typeof _0x258df5)return(_0x258df5=this['_soundById'](_0x258df5))?!_0x258df5['_paused']:!0x1;
for(_0x258df5=0x0;
_0x258df5<this['_sounds']['length'];
_0x258df5++)if(!this['_sounds'][_0x258df5]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x592f35){
var _0x99246e=this['_duration'];
return(_0x592f35=this['_soundById'](_0x592f35))&&(_0x99246e=this['_sprite'][_0x592f35['_sprite']][0x1]/0x3e8),_0x99246e;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x41d9a0=this['_sounds'],_0x319c3b=0x0;
_0x319c3b<_0x41d9a0['length'];
_0x319c3b++)_0x41d9a0[_0x319c3b]['_paused']||this['stop'](_0x41d9a0[_0x319c3b]['_id']),this['_webAudio']||(this['_clearSound'](_0x41d9a0[_0x319c3b]['_node']),_0x41d9a0[_0x319c3b]['_node']['removeEventListener']('error',_0x41d9a0[_0x319c3b]['_errorFn'],!0x1),_0x41d9a0[_0x319c3b]['_node']['removeEventListener'](_0x39c06c['_canPlayEvent'],_0x41d9a0[_0x319c3b]['_loadFn'],!0x1),_0x39c06c['_releaseHtml5Audio'](_0x41d9a0[_0x319c3b]['_node'])),delete _0x41d9a0[_0x319c3b]['_node'],this['_clearTimer'](_0x41d9a0[_0x319c3b]['_id']);
_0x319c3b=_0x39c06c['_howls']['indexOf'](this),0x0<=_0x319c3b&&_0x39c06c['_howls']['splice'](_0x319c3b,0x1),_0x41d9a0=!0x0;
for(_0x319c3b=0x0;
_0x319c3b<_0x39c06c['_howls']['length'];
_0x319c3b++)if(_0x39c06c['_howls'][_0x319c3b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x39c06c['_howls'][_0x319c3b]['_src'])){
_0x41d9a0=!0x1;
break;

}return _0x20c92c&&_0x41d9a0&&delete _0x20c92c[this['_src']],_0x39c06c['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x26ab68,_0x422e94,_0x13f1e5,_0xdaa607){
return _0x26ab68=this['_on'+_0x26ab68],'function'===typeof _0x422e94&&_0x26ab68['push'](_0xdaa607?{
'id':_0x13f1e5,'fn':_0x422e94,'once':_0xdaa607
}:{
'id':_0x13f1e5,'fn':_0x422e94
}),this;

},'off':function(_0x3e9958,_0x4bdb81,_0x250a37){
var _0x3f3b10=this['_on'+_0x3e9958],_0x51bb97=0x0;
'number'===typeof _0x4bdb81&&(_0x250a37=_0x4bdb81,_0x4bdb81=null);
if(_0x4bdb81||_0x250a37)for(_0x51bb97=0x0;
_0x51bb97<_0x3f3b10['length'];
_0x51bb97++){
if(_0x3e9958=_0x250a37===_0x3f3b10[_0x51bb97]['id'],_0x4bdb81===_0x3f3b10[_0x51bb97]['fn']&&_0x3e9958||!_0x4bdb81&&_0x3e9958){
_0x3f3b10['splice'](_0x51bb97,0x1);
break;

}
}else{
if(_0x3e9958)this['_on'+_0x3e9958]=[];
else{
_0x4bdb81=Object['keys'](this);
for(_0x51bb97=0x0;
_0x51bb97<_0x4bdb81['length'];
_0x51bb97++)0x0===_0x4bdb81[_0x51bb97]['indexOf']('_on')&&Array['isArray'](this[_0x4bdb81[_0x51bb97]])&&(this[_0x4bdb81[_0x51bb97]]=[]);

}
}return this;

},'once':function(_0x416d91,_0x3954be,_0x224d22){
return this['on'](_0x416d91,_0x3954be,_0x224d22,0x1),this;

},'_emit':function(_0x3784e1,_0x5e3776,_0x55d178){
for(var _0x590450=this['_on'+_0x3784e1],_0x47b600=_0x590450['length']-0x1;
0x0<=_0x47b600;
_0x47b600--)if(!_0x590450[_0x47b600]['id']||_0x590450[_0x47b600]['id']===_0x5e3776||'load'===_0x3784e1)setTimeout(function(_0x1098c4){
_0x1098c4['call'](this,_0x5e3776,_0x55d178);

}['bind'](this,_0x590450[_0x47b600]['fn']),0x0),_0x590450[_0x47b600]['once']&&this['off'](_0x3784e1,_0x590450[_0x47b600]['fn'],_0x590450[_0x47b600]['id']);
return this['_loadQueue'](_0x3784e1),this;

},'_loadQueue':function(_0x427e44){
if(0x0<this['_queue']['length']){
var _0x1fac68=this['_queue'][0x0];
_0x1fac68['event']===_0x427e44&&(this['_queue']['shift'](),this['_loadQueue']()),_0x427e44||_0x1fac68['action']();

}return this;

},'_ended':function(_0x39b9ed){
var _0x19d9a0=_0x39b9ed['_sprite'];
if(!this['_webAudio']&&_0x39b9ed['_node']&&!_0x39b9ed['_node']['paused']&&!_0x39b9ed['_node']['ended']&&_0x39b9ed['_node']['currentTime']<_0x39b9ed['_stop'])return setTimeout(this['_ended']['bind'](this,_0x39b9ed),0x64),this;
_0x19d9a0=!(!_0x39b9ed['_loop']&&!this['_sprite'][_0x19d9a0][0x2]),this['_emit']('end',_0x39b9ed['_id']),!this['_webAudio']&&_0x19d9a0&&this['stop'](_0x39b9ed['_id'],!0x0)['play'](_0x39b9ed['_id']);
if(this['_webAudio']&&_0x19d9a0){
this['_emit']('play',_0x39b9ed['_id']),_0x39b9ed['_seek']=_0x39b9ed['_start']||0x0,_0x39b9ed['_rateSeek']=0x0,_0x39b9ed['_playStart']=_0x39c06c['ctx']['currentTime'];
var _0x58c542=0x3e8*(_0x39b9ed['_stop']-_0x39b9ed['_start'])/Math['abs'](_0x39b9ed['_rate']);
this['_endTimers'][_0x39b9ed['_id']]=setTimeout(this['_ended']['bind'](this,_0x39b9ed),_0x58c542);

}return this['_webAudio']&&!_0x19d9a0&&(_0x39b9ed['_paused']=!0x0,_0x39b9ed['_ended']=!0x0,_0x39b9ed['_seek']=_0x39b9ed['_start']||0x0,_0x39b9ed['_rateSeek']=0x0,this['_clearTimer'](_0x39b9ed['_id']),this['_cleanBuffer'](_0x39b9ed['_node']),_0x39c06c['_autoSuspend']()),!this['_webAudio']&&!_0x19d9a0&&this['stop'](_0x39b9ed['_id'],!0x0),this;

},'_clearTimer':function(_0x3a151e){
if(this['_endTimers'][_0x3a151e]){
if('function'!==typeof this['_endTimers'][_0x3a151e])clearTimeout(this['_endTimers'][_0x3a151e]);
else{
var _0x3d6783=this['_soundById'](_0x3a151e);
_0x3d6783&&_0x3d6783['_node']&&_0x3d6783['_node']['removeEventListener']('ended',this['_endTimers'][_0x3a151e],!0x1);

}delete this['_endTimers'][_0x3a151e];

}return this;

},'_soundById':function(_0x252d0e){
for(var _0x2cd075=0x0;
_0x2cd075<this['_sounds']['length'];
_0x2cd075++)if(_0x252d0e===this['_sounds'][_0x2cd075]['_id'])return this['_sounds'][_0x2cd075];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3b8d70=0x0;
_0x3b8d70<this['_sounds']['length'];
_0x3b8d70++)if(this['_sounds'][_0x3b8d70]['_ended'])return this['_sounds'][_0x3b8d70]['reset']();
return new _0x545288(this);

},'_drain':function(){
var _0x22e5b6=this['_pool'],_0x4acfa3=0x0,_0x21317c=0x0;
if(!(this['_sounds']['length']<_0x22e5b6)){
for(_0x21317c=0x0;
_0x21317c<this['_sounds']['length'];
_0x21317c++)this['_sounds'][_0x21317c]['_ended']&&_0x4acfa3++;
for(_0x21317c=this['_sounds']['length']-0x1;
0x0<=_0x21317c&&!(_0x4acfa3<=_0x22e5b6);
_0x21317c--)this['_sounds'][_0x21317c]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x21317c]['_node']&&this['_sounds'][_0x21317c]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x21317c,0x1),_0x4acfa3--);

}
},'_getSoundIds':function(_0x4904b){
if('undefined'===typeof _0x4904b){
_0x4904b=[];
for(var _0x5a7c19=0x0;
_0x5a7c19<this['_sounds']['length'];
_0x5a7c19++)_0x4904b['push'](this['_sounds'][_0x5a7c19]['_id']);
return _0x4904b;

}return[_0x4904b];

},'_refreshBuffer':function(_0xde8c99){
_0xde8c99['_node']['bufferSource']=_0x39c06c['ctx']['createBufferSource'](),_0xde8c99['_node']['bufferSource']['buffer']=_0x20c92c[this['_src']],_0xde8c99['_panner']?_0xde8c99['_node']['bufferSource']['connect'](_0xde8c99['_panner']):_0xde8c99['_node']['bufferSource']['connect'](_0xde8c99['_node']);
if(_0xde8c99['_node']['bufferSource']['loop']=_0xde8c99['_loop'])_0xde8c99['_node']['bufferSource']['loopStart']=_0xde8c99['_start']||0x0,_0xde8c99['_node']['bufferSource']['loopEnd']=_0xde8c99['_stop']||0x0;
return _0xde8c99['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xde8c99['_rate'],_0x39c06c['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x402216){
var _0x348a81=_0x39c06c['_navigator']&&0x0<=_0x39c06c['_navigator']['vendor']['indexOf']('Apple');
if(_0x39c06c['_scratchBuffer']&&_0x402216['bufferSource']&&(_0x402216['bufferSource']['onended']=null,_0x402216['bufferSource']['disconnect'](0x0),_0x348a81))try{
_0x402216['bufferSource']['buffer']=_0x39c06c['_scratchBuffer'];

}catch(_0x15765e){

}return _0x402216['bufferSource']=null,this;

},'_clearSound':function(_0x3c7e27){
/MSIE |Trident\//['test'](_0x39c06c['_navigator']&&_0x39c06c['_navigator']['userAgent'])||(_0x3c7e27['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x545288=function(_0x2e5736){
this['_parent']=_0x2e5736,this['init']();

};
_0x545288['prototype']={
'init':function(){
var _0x5d2be1=this['_parent'];
return this['_muted']=_0x5d2be1['_muted'],this['_loop']=_0x5d2be1['_loop'],this['_volume']=_0x5d2be1['_volume'],this['_rate']=_0x5d2be1['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x39c06c['_counter'],_0x5d2be1['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x2ab69e=this['_parent'],_0x570f88=_0x39c06c['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x2ab69e['_webAudio']?(this['_node']='undefined'===typeof _0x39c06c['ctx']['createGain']?_0x39c06c['ctx']['createGainNode']():_0x39c06c['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x570f88,_0x39c06c['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x39c06c['masterGain'])):_0x39c06c['noAudio']||(this['_node']=_0x39c06c['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x39c06c['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x2ab69e['_src'],this['_node']['preload']=!0x0===_0x2ab69e['_preload']?'auto':_0x2ab69e['_preload'],this['_node']['volume']=_0x570f88*_0x39c06c['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x452242=this['_parent'];
return this['_muted']=_0x452242['_muted'],this['_loop']=_0x452242['_loop'],this['_volume']=_0x452242['_volume'],this['_rate']=_0x452242['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x39c06c['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1c9384=this['_parent'];
_0x1c9384['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x1c9384['_sprite'])['length']&&(_0x1c9384['_sprite']={
'__default':[0x0,0x3e8*_0x1c9384['_duration']]
}),'loaded'!==_0x1c9384['_state']&&(_0x1c9384['_state']='loaded',_0x1c9384['_emit']('load'),_0x1c9384['_loadQueue']()),this['_node']['removeEventListener'](_0x39c06c['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x20c92c={

},_0x374761=function(_0xf68c3c,_0x3b030e){
var _0x134777=function(){
_0x3b030e['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x122437=function(_0x2b8dc3){
_0x2b8dc3&&0x0<_0x3b030e['_sounds']['length']?(_0x20c92c[_0x3b030e['_src']]=_0x2b8dc3,_0x3c4674(_0x3b030e,_0x2b8dc3)):_0x134777();

};
'undefined'!==typeof Promise&&0x1===_0x39c06c['ctx']['decodeAudioData']['length']?_0x39c06c['ctx']['decodeAudioData'](_0xf68c3c)['then'](_0x122437)['catch'](_0x134777):_0x39c06c['ctx']['decodeAudioData'](_0xf68c3c,_0x122437,_0x134777);

},_0x3c4674=function(_0x2fcf53,_0x282fd4){
_0x282fd4&&!_0x2fcf53['_duration']&&(_0x2fcf53['_duration']=_0x282fd4['duration']),0x0===Object['keys'](_0x2fcf53['_sprite'])['length']&&(_0x2fcf53['_sprite']={
'__default':[0x0,0x3e8*_0x2fcf53['_duration']]
}),'loaded'!==_0x2fcf53['_state']&&(_0x2fcf53['_state']='loaded',_0x2fcf53['_emit']('load'),_0x2fcf53['_loadQueue']());

},_0x4ec13e=function(){
if(_0x39c06c['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x39c06c['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x39c06c['ctx']=new webkitAudioContext():_0x39c06c['usingWebAudio']=!0x1;

}catch(_0x31f773){
_0x39c06c['usingWebAudio']=!0x1;

}_0x39c06c['ctx']||(_0x39c06c['usingWebAudio']=!0x1);
var _0x5c974c=/iP(hone|od|ad)/['test'](_0x39c06c['_navigator']&&_0x39c06c['_navigator']['platform']),_0x13a441=_0x39c06c['_navigator']&&_0x39c06c['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x13a441=_0x13a441?parseInt(_0x13a441[0x1],0xa):null;
_0x5c974c&&_0x13a441&&0x9>_0x13a441&&(_0x5c974c=/safari/['test'](_0x39c06c['_navigator']&&_0x39c06c['_navigator']['userAgent']['toLowerCase']()),_0x39c06c['_navigator']&&!_0x5c974c&&(_0x39c06c['usingWebAudio']=!0x1)),_0x39c06c['usingWebAudio']&&(_0x39c06c['masterGain']='undefined'===typeof _0x39c06c['ctx']['createGain']?_0x39c06c['ctx']['createGainNode']():_0x39c06c['ctx']['createGain'](),_0x39c06c['masterGain']['gain']['setValueAtTime'](_0x39c06c['_muted']?0x0:_0x39c06c['_volume'],_0x39c06c['ctx']['currentTime']),_0x39c06c['masterGain']['connect'](_0x39c06c['ctx']['destination'])),_0x39c06c['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x39c06c,'Howl':_0x4469ae
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x39c06c,exports['Howl']=_0x4469ae),'undefined'!==typeof global?(global['HowlerGlobal']=_0x20e9ae,global['Howler']=_0x39c06c,global['Howl']=_0x4469ae,global['Sound']=_0x545288):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x20e9ae,window['Howler']=_0x39c06c,window['Howl']=_0x4469ae,window['Sound']=_0x545288);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x2a6b3e){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x4be2f6=this['_howls']['length']-0x1;
0x0<=_0x4be2f6;
_0x4be2f6--)this['_howls'][_0x4be2f6]['stereo'](_0x2a6b3e);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x164191,_0x34d9bd,_0x3f0bc2){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x34d9bd='number'!==typeof _0x34d9bd?this['_pos'][0x1]:_0x34d9bd,_0x3f0bc2='number'!==typeof _0x3f0bc2?this['_pos'][0x2]:_0x3f0bc2;
if('number'===typeof _0x164191)this['_pos']=[_0x164191,_0x34d9bd,_0x3f0bc2],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x91d99e,_0x570e0f,_0x95105b,_0x4c3a65,_0x312220,_0x580fe2){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1e96a4=this['_orientation'];
_0x570e0f='number'!==typeof _0x570e0f?_0x1e96a4[0x1]:_0x570e0f,_0x95105b='number'!==typeof _0x95105b?_0x1e96a4[0x2]:_0x95105b,_0x4c3a65='number'!==typeof _0x4c3a65?_0x1e96a4[0x3]:_0x4c3a65,_0x312220='number'!==typeof _0x312220?_0x1e96a4[0x4]:_0x312220,_0x580fe2='number'!==typeof _0x580fe2?_0x1e96a4[0x5]:_0x580fe2;
if('number'===typeof _0x91d99e)this['_orientation']=[_0x91d99e,_0x570e0f,_0x95105b,_0x4c3a65,_0x312220,_0x580fe2],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x91d99e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x570e0f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x95105b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x4c3a65,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x312220,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x580fe2,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x91d99e,_0x570e0f,_0x95105b,_0x4c3a65,_0x312220,_0x580fe2);
else return _0x1e96a4;
return this;

};
var _0x2ee22b=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x603ec8){
return this['_orientation']=_0x603ec8['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x603ec8['stereo']||null,this['_pos']=_0x603ec8['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x603ec8['coneInnerAngle']?_0x603ec8['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x603ec8['coneOuterAngle']?_0x603ec8['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x603ec8['coneOuterGain']?_0x603ec8['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x603ec8['distanceModel']?_0x603ec8['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x603ec8['maxDistance']?_0x603ec8['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x603ec8['panningModel']?_0x603ec8['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x603ec8['refDistance']?_0x603ec8['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x603ec8['rolloffFactor']?_0x603ec8['rolloffFactor']:0x1
},this['_onstereo']=_0x603ec8['onstereo']?[{
'fn':_0x603ec8['onstereo']
}]:[],this['_onpos']=_0x603ec8['onpos']?[{
'fn':_0x603ec8['onpos']
}]:[],this['_onorientation']=_0x603ec8['onorientation']?[{
'fn':_0x603ec8['onorientation']
}]:[],_0x2ee22b['call'](this,_0x603ec8);

},Howl['prototype']['stereo']=function(_0x11866c,_0x231d51){
var _0x13073=this;
if(!_0x13073['_webAudio'])return _0x13073;
if('loaded'!==_0x13073['_state'])return _0x13073['_queue']['push']({
'event':'stereo','action':function(){
_0x13073['stereo'](_0x11866c,_0x231d51);

}
}),_0x13073;
var _0x21c9f9='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x231d51){
if('number'===typeof _0x11866c)_0x13073['_stereo']=_0x11866c,_0x13073['_pos']=[_0x11866c,0x0,0x0];
else return _0x13073['_stereo'];

}for(var _0x5b8007=_0x13073['_getSoundIds'](_0x231d51),_0x1a84f6=0x0;
_0x1a84f6<_0x5b8007['length'];
_0x1a84f6++){
var _0x3d1def=_0x13073['_soundById'](_0x5b8007[_0x1a84f6]);
if(_0x3d1def){
if('number'===typeof _0x11866c)_0x3d1def['_stereo']=_0x11866c,_0x3d1def['_pos']=[_0x11866c,0x0,0x0],_0x3d1def['_node']&&(_0x3d1def['_pannerAttr']['panningModel']='equalpower',(!_0x3d1def['_panner']||!_0x3d1def['_panner']['pan'])&&_0x25d639(_0x3d1def,_0x21c9f9),'spatial'===_0x21c9f9?'undefined'!==typeof _0x3d1def['_panner']['positionX']?(_0x3d1def['_panner']['positionX']['setValueAtTime'](_0x11866c,Howler['ctx']['currentTime']),_0x3d1def['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x3d1def['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x3d1def['_panner']['setPosition'](_0x11866c,0x0,0x0):_0x3d1def['_panner']['pan']['setValueAtTime'](_0x11866c,Howler['ctx']['currentTime'])),_0x13073['_emit']('stereo',_0x3d1def['_id']);
else return _0x3d1def['_stereo'];

}
}return _0x13073;

},Howl['prototype']['pos']=function(_0x1e85f4,_0x2dd7d5,_0x1523d9,_0x3c2acc){
var _0x8aa04e=this;
if(!_0x8aa04e['_webAudio'])return _0x8aa04e;
if('loaded'!==_0x8aa04e['_state'])return _0x8aa04e['_queue']['push']({
'event':'pos','action':function(){
_0x8aa04e['pos'](_0x1e85f4,_0x2dd7d5,_0x1523d9,_0x3c2acc);

}
}),_0x8aa04e;
_0x2dd7d5='number'!==typeof _0x2dd7d5?0x0:_0x2dd7d5,_0x1523d9='number'!==typeof _0x1523d9?-0.5:_0x1523d9;
if('undefined'===typeof _0x3c2acc){
if('number'===typeof _0x1e85f4)_0x8aa04e['_pos']=[_0x1e85f4,_0x2dd7d5,_0x1523d9];
else return _0x8aa04e['_pos'];

}for(var _0x32ca38=_0x8aa04e['_getSoundIds'](_0x3c2acc),_0x2f5976=0x0;
_0x2f5976<_0x32ca38['length'];
_0x2f5976++){
var _0x40e643=_0x8aa04e['_soundById'](_0x32ca38[_0x2f5976]);
if(_0x40e643){
if('number'===typeof _0x1e85f4)_0x40e643['_pos']=[_0x1e85f4,_0x2dd7d5,_0x1523d9],_0x40e643['_node']&&((!_0x40e643['_panner']||_0x40e643['_panner']['pan'])&&_0x25d639(_0x40e643,'spatial'),'undefined'!==typeof _0x40e643['_panner']['positionX']?(_0x40e643['_panner']['positionX']['setValueAtTime'](_0x1e85f4,Howler['ctx']['currentTime']),_0x40e643['_panner']['positionY']['setValueAtTime'](_0x2dd7d5,Howler['ctx']['currentTime']),_0x40e643['_panner']['positionZ']['setValueAtTime'](_0x1523d9,Howler['ctx']['currentTime'])):_0x40e643['_panner']['setPosition'](_0x1e85f4,_0x2dd7d5,_0x1523d9)),_0x8aa04e['_emit']('pos',_0x40e643['_id']);
else return _0x40e643['_pos'];

}
}return _0x8aa04e;

},Howl['prototype']['orientation']=function(_0x500246,_0x1f4197,_0x1d5358,_0x47ec7a){
var _0x37f271=this;
if(!_0x37f271['_webAudio'])return _0x37f271;
if('loaded'!==_0x37f271['_state'])return _0x37f271['_queue']['push']({
'event':'orientation','action':function(){
_0x37f271['orientation'](_0x500246,_0x1f4197,_0x1d5358,_0x47ec7a);

}
}),_0x37f271;
_0x1f4197='number'!==typeof _0x1f4197?_0x37f271['_orientation'][0x1]:_0x1f4197,_0x1d5358='number'!==typeof _0x1d5358?_0x37f271['_orientation'][0x2]:_0x1d5358;
if('undefined'===typeof _0x47ec7a){
if('number'===typeof _0x500246)_0x37f271['_orientation']=[_0x500246,_0x1f4197,_0x1d5358];
else return _0x37f271['_orientation'];

}for(var _0x4b877d=_0x37f271['_getSoundIds'](_0x47ec7a),_0x4403f8=0x0;
_0x4403f8<_0x4b877d['length'];
_0x4403f8++){
var _0x3be8f3=_0x37f271['_soundById'](_0x4b877d[_0x4403f8]);
if(_0x3be8f3){
if('number'===typeof _0x500246)_0x3be8f3['_orientation']=[_0x500246,_0x1f4197,_0x1d5358],_0x3be8f3['_node']&&(_0x3be8f3['_panner']||(_0x3be8f3['_pos']||(_0x3be8f3['_pos']=_0x37f271['_pos']||[0x0,0x0,-0.5]),_0x25d639(_0x3be8f3,'spatial')),'undefined'!==typeof _0x3be8f3['_panner']['orientationX']?(_0x3be8f3['_panner']['orientationX']['setValueAtTime'](_0x500246,Howler['ctx']['currentTime']),_0x3be8f3['_panner']['orientationY']['setValueAtTime'](_0x1f4197,Howler['ctx']['currentTime']),_0x3be8f3['_panner']['orientationZ']['setValueAtTime'](_0x1d5358,Howler['ctx']['currentTime'])):_0x3be8f3['_panner']['setOrientation'](_0x500246,_0x1f4197,_0x1d5358)),_0x37f271['_emit']('orientation',_0x3be8f3['_id']);
else return _0x3be8f3['_orientation'];

}
}return _0x37f271;

},Howl['prototype']['pannerAttr']=function(){
var _0x2675ba=arguments,_0x4379ce,_0x341a89;
if(!this['_webAudio'])return this;
if(0x0===_0x2675ba['length'])return this['_pannerAttr'];
if(0x1===_0x2675ba['length']){
if('object'===typeof _0x2675ba[0x0])_0x4379ce=_0x2675ba[0x0],'undefined'===typeof _0x341a89&&(_0x4379ce['pannerAttr']||(_0x4379ce['pannerAttr']={
'coneInnerAngle':_0x4379ce['coneInnerAngle'],'coneOuterAngle':_0x4379ce['coneOuterAngle'],'coneOuterGain':_0x4379ce['coneOuterGain'],'distanceModel':_0x4379ce['distanceModel'],'maxDistance':_0x4379ce['maxDistance'],'refDistance':_0x4379ce['refDistance'],'rolloffFactor':_0x4379ce['rolloffFactor'],'panningModel':_0x4379ce['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4379ce['pannerAttr']['coneInnerAngle']?_0x4379ce['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4379ce['pannerAttr']['coneOuterAngle']?_0x4379ce['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4379ce['pannerAttr']['coneOuterGain']?_0x4379ce['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4379ce['pannerAttr']['distanceModel']?_0x4379ce['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4379ce['pannerAttr']['maxDistance']?_0x4379ce['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4379ce['pannerAttr']['refDistance']?_0x4379ce['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4379ce['pannerAttr']['rolloffFactor']?_0x4379ce['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4379ce['pannerAttr']['panningModel']?_0x4379ce['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x2675ba=this['_soundById'](parseInt(_0x2675ba[0x0],0xa)))?_0x2675ba['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x2675ba['length']&&(_0x4379ce=_0x2675ba[0x0],_0x341a89=parseInt(_0x2675ba[0x1],0xa));
_0x341a89=this['_getSoundIds'](_0x341a89);
for(var _0x43f5e8=0x0;
_0x43f5e8<_0x341a89['length'];
_0x43f5e8++)if(_0x2675ba=this['_soundById'](_0x341a89[_0x43f5e8])){
var _0x551006=_0x2675ba['_pannerAttr'],_0x551006={
'coneInnerAngle':'undefined'!==typeof _0x4379ce['coneInnerAngle']?_0x4379ce['coneInnerAngle']:_0x551006['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4379ce['coneOuterAngle']?_0x4379ce['coneOuterAngle']:_0x551006['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4379ce['coneOuterGain']?_0x4379ce['coneOuterGain']:_0x551006['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4379ce['distanceModel']?_0x4379ce['distanceModel']:_0x551006['distanceModel'],'maxDistance':'undefined'!==typeof _0x4379ce['maxDistance']?_0x4379ce['maxDistance']:_0x551006['maxDistance'],'refDistance':'undefined'!==typeof _0x4379ce['refDistance']?_0x4379ce['refDistance']:_0x551006['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4379ce['rolloffFactor']?_0x4379ce['rolloffFactor']:_0x551006['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4379ce['panningModel']?_0x4379ce['panningModel']:_0x551006['panningModel']
},_0x963f89=_0x2675ba['_panner'];
_0x963f89?(_0x963f89['coneInnerAngle']=_0x551006['coneInnerAngle'],_0x963f89['coneOuterAngle']=_0x551006['coneOuterAngle'],_0x963f89['coneOuterGain']=_0x551006['coneOuterGain'],_0x963f89['distanceModel']=_0x551006['distanceModel'],_0x963f89['maxDistance']=_0x551006['maxDistance'],_0x963f89['refDistance']=_0x551006['refDistance'],_0x963f89['rolloffFactor']=_0x551006['rolloffFactor'],_0x963f89['panningModel']=_0x551006['panningModel']):(_0x2675ba['_pos']||(_0x2675ba['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x25d639(_0x2675ba,'spatial'));

}return this;

};
var _0x233bee=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x51562b=this['_parent'];
this['_orientation']=_0x51562b['_orientation'],this['_stereo']=_0x51562b['_stereo'],this['_pos']=_0x51562b['_pos'],this['_pannerAttr']=_0x51562b['_pannerAttr'],_0x233bee['call'](this),this['_stereo']?_0x51562b['stereo'](this['_stereo']):this['_pos']&&_0x51562b['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x44f4de=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x5ae342=this['_parent'];
return this['_orientation']=_0x5ae342['_orientation'],this['_stereo']=_0x5ae342['_stereo'],this['_pos']=_0x5ae342['_pos'],this['_pannerAttr']=_0x5ae342['_pannerAttr'],this['_stereo']?_0x5ae342['stereo'](this['_stereo']):this['_pos']?_0x5ae342['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x5ae342['_refreshBuffer'](this)),_0x44f4de['call'](this);

};
var _0x25d639=function(_0x1a06a3,_0x7a2d4e){
'spatial'===(_0x7a2d4e||'spatial')?(_0x1a06a3['_panner']=Howler['ctx']['createPanner'](),_0x1a06a3['_panner']['coneInnerAngle']=_0x1a06a3['_pannerAttr']['coneInnerAngle'],_0x1a06a3['_panner']['coneOuterAngle']=_0x1a06a3['_pannerAttr']['coneOuterAngle'],_0x1a06a3['_panner']['coneOuterGain']=_0x1a06a3['_pannerAttr']['coneOuterGain'],_0x1a06a3['_panner']['distanceModel']=_0x1a06a3['_pannerAttr']['distanceModel'],_0x1a06a3['_panner']['maxDistance']=_0x1a06a3['_pannerAttr']['maxDistance'],_0x1a06a3['_panner']['refDistance']=_0x1a06a3['_pannerAttr']['refDistance'],_0x1a06a3['_panner']['rolloffFactor']=_0x1a06a3['_pannerAttr']['rolloffFactor'],_0x1a06a3['_panner']['panningModel']=_0x1a06a3['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1a06a3['_panner']['positionX']?(_0x1a06a3['_panner']['positionX']['setValueAtTime'](_0x1a06a3['_pos'][0x0],Howler['ctx']['currentTime']),_0x1a06a3['_panner']['positionY']['setValueAtTime'](_0x1a06a3['_pos'][0x1],Howler['ctx']['currentTime']),_0x1a06a3['_panner']['positionZ']['setValueAtTime'](_0x1a06a3['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1a06a3['_panner']['setPosition'](_0x1a06a3['_pos'][0x0],_0x1a06a3['_pos'][0x1],_0x1a06a3['_pos'][0x2]),'undefined'!==typeof _0x1a06a3['_panner']['orientationX']?(_0x1a06a3['_panner']['orientationX']['setValueAtTime'](_0x1a06a3['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1a06a3['_panner']['orientationY']['setValueAtTime'](_0x1a06a3['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1a06a3['_panner']['orientationZ']['setValueAtTime'](_0x1a06a3['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1a06a3['_panner']['setOrientation'](_0x1a06a3['_orientation'][0x0],_0x1a06a3['_orientation'][0x1],_0x1a06a3['_orientation'][0x2])):(_0x1a06a3['_panner']=Howler['ctx']['createStereoPanner'](),_0x1a06a3['_panner']['pan']['setValueAtTime'](_0x1a06a3['_stereo'],Howler['ctx']['currentTime'])),_0x1a06a3['_panner']['connect'](_0x1a06a3['_node']),_0x1a06a3['_paused']||_0x1a06a3['_parent']['pause'](_0x1a06a3['_id'],!0x0)['play'](_0x1a06a3['_id'],!0x0);

};

}()),!function(_0x2f0652,_0x5532ce){
'object'==typeof exports&&'undefined'!=typeof module?_0x5532ce():'function'==typeof define&&define['amd']?define(_0x5532ce):_0x5532ce();

}(0x0,function(){
function _0x348288(_0x58d8be){
var _0x4c097a=this['constructor'];
return this['then'](function(_0x4a1a56){
return _0x4c097a['resolve'](_0x58d8be())['then'](function(){
return _0x4a1a56;

});

},function(_0x309dec){
return _0x4c097a['resolve'](_0x58d8be())['then'](function(){
return _0x4c097a['reject'](_0x309dec);

});

});

}function _0x559912(){

}function _0xa920c6(_0x12b441){
if(!(this instanceof _0xa920c6))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x12b441)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x4ec28c(_0x12b441,this);

}function _0xa6fe22(_0x196b52,_0x306141){
for(;
0x3===_0x196b52['_state'];
)_0x196b52=_0x196b52['_value'];
0x0!==_0x196b52['_state']?(_0x196b52['_handled']=!0x0,_0xa920c6['_immediateFn'](function(){
var _0x127f55=0x1===_0x196b52['_state']?_0x306141['onFulfilled']:_0x306141['onRejected'];
if(null!==_0x127f55){
var _0x2b49d8;
try{
_0x2b49d8=_0x127f55(_0x196b52['_value']);

}catch(_0x245c48){
return void _0x1c15dd(_0x306141['promise'],_0x245c48);

}_0x7fc6fe(_0x306141['promise'],_0x2b49d8);

}else(0x1===_0x196b52['_state']?_0x7fc6fe:_0x1c15dd)(_0x306141['promise'],_0x196b52['_value']);

})):_0x196b52['_deferreds']['push'](_0x306141);

}function _0x7fc6fe(_0x2c86a2,_0x17c822){
try{
if(_0x17c822===_0x2c86a2)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x17c822&&('object'==typeof _0x17c822||'function'==typeof _0x17c822)){
var _0x380a96=_0x17c822['then'];
if(_0x17c822 instanceof _0xa920c6)return _0x2c86a2['_state']=0x3,_0x2c86a2['_value']=_0x17c822,void _0x9bd85(_0x2c86a2);
if('function'==typeof _0x380a96)return void _0x4ec28c(function(){
_0x380a96['apply'](_0x17c822,arguments);

},_0x2c86a2);

}_0x2c86a2['_state']=0x1,_0x2c86a2['_value']=_0x17c822,_0x9bd85(_0x2c86a2);

}catch(_0x31f861){
_0x1c15dd(_0x2c86a2,_0x31f861);

}
}function _0x1c15dd(_0x66b3cf,_0x33a66f){
_0x66b3cf['_state']=0x2,_0x66b3cf['_value']=_0x33a66f,_0x9bd85(_0x66b3cf);

}function _0x9bd85(_0x2f77bd){
0x2===_0x2f77bd['_state']&&0x0===_0x2f77bd['_deferreds']['length']&&_0xa920c6['_immediateFn'](function(){
_0x2f77bd['_handled']||_0xa920c6['_unhandledRejectionFn'](_0x2f77bd['_value']);

});
for(var _0x499bee=0x0,_0x24c17e=_0x2f77bd['_deferreds']['length'];
_0x24c17e>_0x499bee;
_0x499bee++)_0xa6fe22(_0x2f77bd,_0x2f77bd['_deferreds'][_0x499bee]);
_0x2f77bd['_deferreds']=null;

}function _0x4ec28c(_0x161baa,_0x5b6cf5){
var _0x1417a5=!0x1;
try{
_0x161baa(function(_0x1203d7){
_0x1417a5||(_0x1417a5=!0x0,_0x7fc6fe(_0x5b6cf5,_0x1203d7));

},function(_0x2a74c7){
_0x1417a5||(_0x1417a5=!0x0,_0x1c15dd(_0x5b6cf5,_0x2a74c7));

});

}catch(_0x3c1f0d){
_0x1417a5||(_0x1417a5=!0x0,_0x1c15dd(_0x5b6cf5,_0x3c1f0d));

}
}var _0x5676d9=setTimeout;
_0xa920c6['prototype']['catch']=function(_0x4f9200){
return this['then'](null,_0x4f9200);

},_0xa920c6['prototype']['then']=function(_0x356d83,_0x2853a6){
var _0x105bca=new this['constructor'](_0x559912);
return _0xa6fe22(this,new function(_0x5279b3,_0x1cc4c4,_0xf8a3eb){
this['onFulfilled']='function'==typeof _0x5279b3?_0x5279b3:null,this['onRejected']='function'==typeof _0x1cc4c4?_0x1cc4c4:null,this['promise']=_0xf8a3eb;

}(_0x356d83,_0x2853a6,_0x105bca)),_0x105bca;

},_0xa920c6['prototype']['finally']=_0x348288,_0xa920c6['all']=function(_0x2a2f51){
return new _0xa920c6(function(_0x5da3b3,_0x137692){
function _0x44554e(_0x1a148c,_0x55ae12){
try{
if(_0x55ae12&&('object'==typeof _0x55ae12||'function'==typeof _0x55ae12)){
var _0x3417b0=_0x55ae12['then'];
if('function'==typeof _0x3417b0)return void _0x3417b0['call'](_0x55ae12,function(_0x37f7ec){
_0x44554e(_0x1a148c,_0x37f7ec);

},_0x137692);

}_0x178f5c[_0x1a148c]=_0x55ae12,0x0==--_0x3c0ebc&&_0x5da3b3(_0x178f5c);

}catch(_0xbc53e2){
_0x137692(_0xbc53e2);

}
}if(!_0x2a2f51||'undefined'==typeof _0x2a2f51['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x178f5c=Array['prototype']['slice']['call'](_0x2a2f51);
if(0x0===_0x178f5c['length'])return _0x5da3b3([]);
for(var _0x3c0ebc=_0x178f5c['length'],_0x42fd17=0x0;
_0x178f5c['length']>_0x42fd17;
_0x42fd17++)_0x44554e(_0x42fd17,_0x178f5c[_0x42fd17]);

});

},_0xa920c6['resolve']=function(_0x24333c){
return _0x24333c&&'object'==typeof _0x24333c&&_0x24333c['constructor']===_0xa920c6?_0x24333c:new _0xa920c6(function(_0x3b2d24){
_0x3b2d24(_0x24333c);

});

},_0xa920c6['reject']=function(_0x529352){
return new _0xa920c6(function(_0x13ce65,_0x37b4a0){
_0x37b4a0(_0x529352);

});

},_0xa920c6['race']=function(_0xe9ef2){
return new _0xa920c6(function(_0x171336,_0x40b25f){
for(var _0x3fe41b=0x0,_0x1a7311=_0xe9ef2['length'];
_0x1a7311>_0x3fe41b;
_0x3fe41b++)_0xe9ef2[_0x3fe41b]['then'](_0x171336,_0x40b25f);

});

},_0xa920c6['_immediateFn']='function'==typeof setImmediate&&function(_0x5ba5cc){
setImmediate(_0x5ba5cc);

}||function(_0x34565a){
_0x5676d9(_0x34565a,0x0);

},_0xa920c6['_unhandledRejectionFn']=function(_0x1a8c38){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x1a8c38);

};
var _0x5c5425=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x5c5425?_0x5c5425['Promise']['prototype']['finally']||(_0x5c5425['Promise']['prototype']['finally']=_0x348288):_0x5c5425['Promise']=_0xa920c6;

}),(function(){
function _0x25a44d(_0x106357,_0x1a6db4){
document['addEventListener']?_0x106357['addEventListener']('scroll',_0x1a6db4,!0x1):_0x106357['attachEvent']('scroll',_0x1a6db4);

}function _0x9dda6e(_0x5aa72f){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x5aa72f)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x3e4396(_0x12ba4b,_0x33e26a){
_0x12ba4b['a']['style']['cssText']='max-width:none;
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
font:'+_0x33e26a+';
';

}function _0x500da4(_0x5368a6){
var _0x4f7e7e=_0x5368a6['a']['offsetWidth'],_0x53125f=_0x4f7e7e+0x64;
return _0x5368a6['f']['style']['width']=_0x53125f+'px',_0x5368a6['c']['scrollLeft']=_0x53125f,_0x5368a6['b']['scrollLeft']=_0x5368a6['b']['scrollWidth']+0x64,_0x5368a6['g']!==_0x4f7e7e?(_0x5368a6['g']=_0x4f7e7e,!0x0):!0x1;

}function _0x127d13(_0x1b97a2,_0x21dd03){
function _0xb35e7f(){
var _0x4d8089=_0x6bc509;
_0x500da4(_0x4d8089)&&_0x4d8089['a']['parentNode']&&_0x21dd03(_0x4d8089['g']);

}var _0x6bc509=_0x1b97a2;
_0x25a44d(_0x1b97a2['b'],_0xb35e7f),_0x25a44d(_0x1b97a2['c'],_0xb35e7f),_0x500da4(_0x1b97a2);

}function _0x1bd9c5(_0x48934a,_0x2db579){
var _0x415507=_0x2db579||{

};
this['family']=_0x48934a,this['style']=_0x415507['style']||'normal',this['weight']=_0x415507['weight']||'normal',this['stretch']=_0x415507['stretch']||'normal';

}function _0x59c6e6(){
return null===_0xf4ff62&&(_0xf4ff62=!!document['fonts']),_0xf4ff62;

}function _0x43dcbe(){
if(null===_0x224e28){
var _0x36fb12=document['createElement']('div');
try{
_0x36fb12['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2aa560){

}_0x224e28=''!==_0x36fb12['style']['font'];

}return _0x224e28;

}function _0x4d9efb(_0x41efee,_0x43f367){
return[_0x41efee['style'],_0x41efee['weight'],_0x43dcbe()?_0x41efee['stretch']:'','100px',_0x43f367]['join']('\x20');

}var _0x2b92b0=null,_0x1b1910=null,_0x224e28=null,_0xf4ff62=null;
_0x1bd9c5['prototype']['load']=function(_0xf2257b,_0x22502a){
var _0x2f4e9b=this,_0x384f92=_0xf2257b||'BESbswy',_0x30e834=0x0,_0x283575=_0x22502a||0xbb8,_0x579e0a=new Date()['getTime']();
return new Promise(function(_0x933e4c,_0x266cf5){
var _0xfa3bc3;
if(_0xfa3bc3=_0x59c6e6())null===_0x1b1910&&(_0x59c6e6()&&/Apple/['test'](window['navigator']['vendor'])?(_0xfa3bc3=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1b1910=!!_0xfa3bc3&&0x25b>parseInt(_0xfa3bc3[0x1],0xa)):_0x1b1910=!0x1),_0xfa3bc3=!_0x1b1910;
if(_0xfa3bc3){
_0xfa3bc3=new Promise(function(_0x3a20f3,_0x124ba1){
function _0x5a53cc(){
new Date()['getTime']()-_0x579e0a>=_0x283575?_0x124ba1(Error(''+_0x283575+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x4d9efb(_0x2f4e9b,'\x22'+_0x2f4e9b['family']+'\x22'),_0x384f92)['then'](function(_0xf62ec1){
0x1<=_0xf62ec1['length']?_0x3a20f3():setTimeout(_0x5a53cc,0x19);

},_0x124ba1);

}_0x5a53cc();

});
var _0x34349b=new Promise(function(_0x26eda6,_0x1d4a5d){
_0x30e834=setTimeout(function(){
_0x1d4a5d(Error(''+_0x283575+'ms\x20timeout\x20exceeded'));

},_0x283575);

});
Promise['race']([_0x34349b,_0xfa3bc3])['then'](function(){
clearTimeout(_0x30e834),_0x933e4c(_0x2f4e9b);

},_0x266cf5);

}else{
var _0x26d65e=function(){
function _0x180ef2(){
var _0x1681d1;
if(_0x1681d1=-0x1!=_0x2415e9&&-0x1!=_0x159491||-0x1!=_0x2415e9&&-0x1!=_0x48f700||-0x1!=_0x159491&&-0x1!=_0x48f700)(_0x1681d1=_0x2415e9!=_0x159491&&_0x2415e9!=_0x48f700&&_0x159491!=_0x48f700)||(null===_0x2b92b0&&(_0x1681d1=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2b92b0=!!_0x1681d1&&(0x218>parseInt(_0x1681d1[0x1],0xa)||0x218===parseInt(_0x1681d1[0x1],0xa)&&0xb>=parseInt(_0x1681d1[0x2],0xa))),_0x1681d1=_0x2b92b0&&(_0x2415e9==_0xcedcdd&&_0x159491==_0xcedcdd&&_0x48f700==_0xcedcdd||_0x2415e9==_0x74b6ca&&_0x159491==_0x74b6ca&&_0x48f700==_0x74b6ca||_0x2415e9==_0x3f550d&&_0x159491==_0x3f550d&&_0x48f700==_0x3f550d)),_0x1681d1=!_0x1681d1;
_0x1681d1&&(_0x25768b['parentNode']&&_0x25768b['parentNode']['removeChild'](_0x25768b),clearTimeout(_0x30e834),_0x933e4c(_0x2f4e9b));

}function _0x4ff15a(){
if(new Date()['getTime']()-_0x579e0a>=_0x283575)_0x25768b['parentNode']&&_0x25768b['parentNode']['removeChild'](_0x25768b),_0x266cf5(Error(''+_0x283575+'ms\x20timeout\x20exceeded'));
else{
var _0x4a8db3=document['hidden'];
if(!0x0===_0x4a8db3||void 0x0===_0x4a8db3)_0x2415e9=_0x308a7c['a']['offsetWidth'],_0x159491=_0x1858be['a']['offsetWidth'],_0x48f700=_0x511ba1['a']['offsetWidth'],_0x180ef2();
_0x30e834=setTimeout(_0x4ff15a,0x32);

}
}var _0x308a7c=new _0x9dda6e(_0x384f92),_0x1858be=new _0x9dda6e(_0x384f92),_0x511ba1=new _0x9dda6e(_0x384f92),_0x2415e9=-0x1,_0x159491=-0x1,_0x48f700=-0x1,_0xcedcdd=-0x1,_0x74b6ca=-0x1,_0x3f550d=-0x1,_0x25768b=document['createElement']('div');
_0x25768b['dir']='ltr',_0x3e4396(_0x308a7c,_0x4d9efb(_0x2f4e9b,'sans-serif')),_0x3e4396(_0x1858be,_0x4d9efb(_0x2f4e9b,'serif')),_0x3e4396(_0x511ba1,_0x4d9efb(_0x2f4e9b,'monospace')),_0x25768b['appendChild'](_0x308a7c['a']),_0x25768b['appendChild'](_0x1858be['a']),_0x25768b['appendChild'](_0x511ba1['a']),document['body']['appendChild'](_0x25768b),_0xcedcdd=_0x308a7c['a']['offsetWidth'],_0x74b6ca=_0x1858be['a']['offsetWidth'],_0x3f550d=_0x511ba1['a']['offsetWidth'],_0x4ff15a(),_0x127d13(_0x308a7c,function(_0x32d18e){
_0x2415e9=_0x32d18e,_0x180ef2();

}),_0x3e4396(_0x308a7c,_0x4d9efb(_0x2f4e9b,'\x22'+_0x2f4e9b['family']+'\x22,sans-serif')),_0x127d13(_0x1858be,function(_0x52ed66){
_0x159491=_0x52ed66,_0x180ef2();

}),_0x3e4396(_0x1858be,_0x4d9efb(_0x2f4e9b,'\x22'+_0x2f4e9b['family']+'\x22,serif')),_0x127d13(_0x511ba1,function(_0x1bbb14){
_0x48f700=_0x1bbb14,_0x180ef2();

}),_0x3e4396(_0x511ba1,_0x4d9efb(_0x2f4e9b,'\x22'+_0x2f4e9b['family']+'\x22,monospace'));

};
document['body']?_0x26d65e():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x2e36f7(){
document['removeEventListener']('DOMContentLoaded',_0x2e36f7),_0x26d65e();

}):document['attachEvent']('onreadystatechange',function _0x2c1af8(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x2c1af8),_0x26d65e();

});

}
});

},'object'===typeof module?module['exports']=_0x1bd9c5:(window['FontFaceObserver']=_0x1bd9c5,window['FontFaceObserver']['prototype']['load']=_0x1bd9c5['prototype']['load']);

}()),function(_0x2c3e0e){
Number['prototype']['map']=function(_0x130f54,_0x3b1f94,_0x556d4d,_0x3cdf14){
return _0x556d4d+(_0x3cdf14-_0x556d4d)*((this-_0x130f54)/(_0x3b1f94-_0x130f54));

},Number['prototype']['limit']=function(_0x30fa35,_0x3b63fe){
return Math['min'](_0x3b63fe,Math['max'](_0x30fa35,this));

},Number['prototype']['round']=function(_0x5beba7){
return _0x5beba7=Math['pow'](0xa,_0x5beba7||0x0),Math['round'](this*_0x5beba7)/_0x5beba7;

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

},Array['prototype']['erase']=function(_0x1b9f42){
for(var _0x140de1=this['length'];
_0x140de1--;
)this[_0x140de1]===_0x1b9f42&&this['splice'](_0x140de1,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x7dc28b){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x2131f1=Array['prototype']['slice']['call'](arguments,0x1),_0x534f50=this,_0x9957f5=function(){

},_0x244ac3=function(){
return _0x534f50['apply'](this instanceof _0x9957f5&&_0x7dc28b?this:_0x7dc28b,_0x2131f1['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x9957f5['prototype']=this['prototype'],_0x244ac3['prototype']=new _0x9957f5(),_0x244ac3;

},_0x2c3e0e['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x2c3e0e,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x2c3e0e['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4716d6){
return'#'==_0x4716d6['charAt'](0x0)?document['getElementById'](_0x4716d6['substr'](0x1)):document['getElementsByTagName'](_0x4716d6);

},'$new':function(_0x50dd92){
return document['createElement'](_0x50dd92);

},'copy':function(_0x238e10){
if(!_0x238e10||'object'!=typeof _0x238e10||_0x238e10 instanceof HTMLElement||_0x238e10 instanceof ig['Class'])return _0x238e10;
if(_0x238e10 instanceof Array){
for(var _0x365248=[],_0x3b091b=0x0,_0x90e8f4=_0x238e10['length'];
_0x3b091b<_0x90e8f4;
_0x3b091b++)_0x365248[_0x3b091b]=ig['copy'](_0x238e10[_0x3b091b]);

}else{
for(_0x3b091b in(_0x365248={

},_0x238e10))_0x365248[_0x3b091b]=ig['copy'](_0x238e10[_0x3b091b]);

}return _0x365248;

},'merge':function(_0x510769,_0x5ce342){
for(var _0x41c56e in _0x5ce342){
var _0x14ed0f=_0x5ce342[_0x41c56e];
if('object'!=typeof _0x14ed0f||_0x14ed0f instanceof HTMLElement||_0x14ed0f instanceof ig['Class']||null===_0x14ed0f)_0x510769[_0x41c56e]=_0x14ed0f;
else{
if(!_0x510769[_0x41c56e]||'object'!=typeof _0x510769[_0x41c56e])_0x510769[_0x41c56e]=_0x14ed0f instanceof Array?[]:{

};
ig['merge'](_0x510769[_0x41c56e],_0x14ed0f);

}
}return _0x510769;

},'ksort':function(_0x312db4){
if(!_0x312db4||'object'!=typeof _0x312db4)return[];
var _0x58e7d5=[],_0x948db5=[],_0x22fa39;
for(_0x22fa39 in _0x312db4)_0x58e7d5['push'](_0x22fa39);
_0x58e7d5['sort']();
for(_0x22fa39=0x0;
_0x22fa39<_0x58e7d5['length'];
_0x22fa39++)_0x948db5['push'](_0x312db4[_0x58e7d5[_0x22fa39]]);
return _0x948db5;

},'setVendorAttribute':function(_0x243ebc,_0x521f07,_0x3da2a6){
var _0x4c471a=_0x521f07['charAt'](0x0)['toUpperCase']()+_0x521f07['substr'](0x1);
_0x243ebc[_0x521f07]='undefined'!==typeof _0x243ebc['imageSmoothingEnabled']?_0x243ebc['ms'+_0x4c471a]=_0x243ebc['moz'+_0x4c471a]=_0x243ebc['o'+_0x4c471a]=_0x3da2a6:_0x243ebc['ms'+_0x4c471a]=_0x243ebc['moz'+_0x4c471a]=_0x243ebc['webkit'+_0x4c471a]=_0x243ebc['o'+_0x4c471a]=_0x3da2a6;

},'getVendorAttribute':function(_0x20d4ec,_0x2ecb50){
var _0x1b2d3f=_0x2ecb50['charAt'](0x0)['toUpperCase']()+_0x2ecb50['substr'](0x1);
return'undefined'!==typeof _0x20d4ec['imageSmoothingEnabled']?_0x20d4ec[_0x2ecb50]||_0x20d4ec['ms'+_0x1b2d3f]||_0x20d4ec['moz'+_0x1b2d3f]||_0x20d4ec['o'+_0x1b2d3f]:_0x20d4ec[_0x2ecb50]||_0x20d4ec['ms'+_0x1b2d3f]||_0x20d4ec['moz'+_0x1b2d3f]||_0x20d4ec['webkit'+_0x1b2d3f]||_0x20d4ec['o'+_0x1b2d3f];

},'normalizeVendorAttribute':function(_0x439531,_0x3f22d9){
var _0x3def55=ig['getVendorAttribute'](_0x439531,_0x3f22d9);
!_0x439531[_0x3f22d9]&&_0x3def55&&(_0x439531[_0x3f22d9]=_0x3def55);

},'getImagePixels':function(_0xad9d6a,_0x15b222,_0x2e7579,_0x17078c,_0x11272c){
var _0x527125=ig['$new']('canvas');
_0x527125['width']=_0xad9d6a['width'],_0x527125['height']=_0xad9d6a['height'];
var _0x325ccb=_0x527125['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x527125,_0x325ccb);
var _0x401f10=ig['getVendorAttribute'](_0x325ccb,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x325ccb,'getImageDataHD');
var _0x56c66e=_0xad9d6a['width']/_0x401f10,_0x102c17=_0xad9d6a['height']/_0x401f10;
return _0x527125['width']=Math['ceil'](_0x56c66e),_0x527125['height']=Math['ceil'](_0x102c17),_0x325ccb['drawImage'](_0xad9d6a,0x0,0x0,_0x56c66e,_0x102c17),0x1===_0x401f10?_0x325ccb['getImageData'](_0x15b222,_0x2e7579,_0x17078c,_0x11272c):_0x325ccb['getImageDataHD'](_0x15b222,_0x2e7579,_0x17078c,_0x11272c);

},'module':function(_0x111b12){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x111b12]&&ig['modules'][_0x111b12]['body'])throw'Module\x20\x27'+_0x111b12+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x111b12,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x111b12]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x41b0e7){
ig['_current']['body']=_0x41b0e7,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0xc73c34){
ig['resources']['push'](_0xc73c34);

},'setNocache':function(_0x5cb6d8){
ig['nocache']=_0x5cb6d8?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x36a5da,_0x4959f1){
ig['modules'][_0x36a5da]={
'name':_0x36a5da,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x4e5931=ig['prefix']+ig['lib']+_0x36a5da['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x146507=ig['$new']('script');
_0x146507['type']='text/javascript',_0x146507['src']=_0x4e5931,_0x146507['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x146507['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x36a5da+'\x20at\x20'+_0x4e5931+'\x20required\x20from\x20'+_0x4959f1;

},ig['$']('head')[0x0]['appendChild'](_0x146507);

},'_execModules':function(){
for(var _0x508883=!0x1,_0x2f2bef=0x0;
_0x2f2bef<ig['_loadQueue']['length'];
_0x2f2bef++){
for(var _0x12ec86=ig['_loadQueue'][_0x2f2bef],_0x55490a=!0x0,_0x243f57=0x0;
_0x243f57<_0x12ec86['requires']['length'];
_0x243f57++){
var _0x2670ea=_0x12ec86['requires'][_0x243f57];
ig['modules'][_0x2670ea]?ig['modules'][_0x2670ea]['loaded']||(_0x55490a=!0x1):(_0x55490a=!0x1,ig['_loadScript'](_0x2670ea,_0x12ec86['name']));

}_0x55490a&&_0x12ec86['body']&&(ig['_loadQueue']['splice'](_0x2f2bef,0x1),_0x12ec86['loaded']=!0x0,_0x12ec86['body'](),_0x508883=!0x0,_0x2f2bef--);

}if(_0x508883)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x508883=[];
for(_0x2f2bef=0x0;
_0x2f2bef<ig['_loadQueue']['length'];
_0x2f2bef++){
_0x55490a=[],_0x2670ea=ig['_loadQueue'][_0x2f2bef]['requires'];
for(_0x243f57=0x0;
_0x243f57<_0x2670ea['length'];
_0x243f57++)_0x12ec86=ig['modules'][_0x2670ea[_0x243f57]],(!_0x12ec86||!_0x12ec86['loaded'])&&_0x55490a['push'](_0x2670ea[_0x243f57]);
_0x508883['push'](ig['_loadQueue'][_0x2f2bef]['name']+'\x20(requires:\x20'+_0x55490a['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x508883['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x2c3e0e['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x2c3e0e['innerWidth'],'height':_0x2c3e0e['innerHeight']
},ig['ua']['screen']={
'width':_0x2c3e0e['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x2c3e0e['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x2c3e0e||_0x2c3e0e['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x2c3e0e['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x2c3e0e,'requestAnimationFrame');
if(_0x2c3e0e['requestAnimationFrame']){
var _0x1c680c=0x1,_0x55cc19={

};
_0x2c3e0e['ig']['setAnimation']=function(_0x2e28f3){
var _0x5dcdd0=_0x1c680c++;
_0x55cc19[_0x5dcdd0]=!0x0;
var _0x4bce04=function(){
_0x55cc19[_0x5dcdd0]&&(_0x2c3e0e['requestAnimationFrame'](_0x4bce04),_0x2e28f3());

};
return _0x2c3e0e['requestAnimationFrame'](_0x4bce04),_0x5dcdd0;

},_0x2c3e0e['ig']['clearAnimation']=function(_0x565f8e){
delete _0x55cc19[_0x565f8e];

};

}else _0x2c3e0e['ig']['setAnimation']=function(_0x311126){
return _0x2c3e0e['setInterval'](_0x311126,0x3e8/0x3c);

},_0x2c3e0e['ig']['clearAnimation']=function(_0x2871bb){
_0x2c3e0e['clearInterval'](_0x2871bb);

};
var _0x510223=!0x1,_0xa0cfbd=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5a8eec=0x0;
_0x2c3e0e['ig']['Class']=function(){

};
var _0x2fe62e=function(_0x21c9c8){
var _0x4c6550=this['prototype'],_0x4081bf={

},_0x435415;
for(_0x435415 in _0x21c9c8)'function'==typeof _0x21c9c8[_0x435415]&&'function'==typeof _0x4c6550[_0x435415]&&_0xa0cfbd['test'](_0x21c9c8[_0x435415])?(_0x4081bf[_0x435415]=_0x4c6550[_0x435415],_0x4c6550[_0x435415]=function(_0x343dc7,_0x188e6f){
return function(){
var _0x43099a=this['parent'];
this['parent']=_0x4081bf[_0x343dc7];
var _0x2584a5=_0x188e6f['apply'](this,arguments);
return this['parent']=_0x43099a,_0x2584a5;

};

}(_0x435415,_0x21c9c8[_0x435415])):_0x4c6550[_0x435415]=_0x21c9c8[_0x435415];

};
_0x2c3e0e['ig']['Class']['extend']=function(_0x18b4bd){
function _0x54959e(){
if(!_0x510223){
if(this['staticInstantiate']){
var _0x34d78e=this['staticInstantiate']['apply'](this,arguments);
if(_0x34d78e)return _0x34d78e;

}for(var _0xf2f9b5 in this)'object'==typeof this[_0xf2f9b5]&&(this[_0xf2f9b5]=ig['copy'](this[_0xf2f9b5]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x11e928=this['prototype'];
_0x510223=!0x0;
var _0x1c0ca2=new this();
_0x510223=!0x1;
for(var _0x2c0af9 in _0x18b4bd)_0x1c0ca2[_0x2c0af9]='function'==typeof _0x18b4bd[_0x2c0af9]&&'function'==typeof _0x11e928[_0x2c0af9]&&_0xa0cfbd['test'](_0x18b4bd[_0x2c0af9])?function(_0x37b71c,_0x19277c){
return function(){
var _0xbe6e07=this['parent'];
this['parent']=_0x11e928[_0x37b71c];
var _0x5795ee=_0x19277c['apply'](this,arguments);
return this['parent']=_0xbe6e07,_0x5795ee;

};

}(_0x2c0af9,_0x18b4bd[_0x2c0af9]):_0x18b4bd[_0x2c0af9];
return _0x54959e['prototype']=_0x1c0ca2,_0x54959e['prototype']['constructor']=_0x54959e,_0x54959e['extend']=_0x2c3e0e['ig']['Class']['extend'],_0x54959e['inject']=_0x2fe62e,_0x54959e['classId']=_0x1c0ca2['classId']=++_0x5a8eec,_0x54959e;

},_0x2c3e0e['ImpactMixin']&&ig['merge'](ig,_0x2c3e0e['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x29d369){
return ig['Image']['cache'][_0x29d369]||null;

},'init':function(_0x5a2999){
this['path']=_0x5a2999,this['load']();

},'load':function(_0x1417a7){
this['loaded']?_0x1417a7&&_0x1417a7(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1417a7||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0xc205eb){
var _0x4237d5=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xb933aa=this['width']*_0xc205eb,_0x551725=this['height']*_0xc205eb,_0x54a479=ig['$new']('canvas');
_0x54a479['width']=_0xb933aa,_0x54a479['height']=_0x551725;
for(var _0x5c1fc9=_0x54a479['getContext']('2d'),_0x11f80b=_0x5c1fc9['getImageData'](0x0,0x0,_0xb933aa,_0x551725),_0x4038a1=0x0;
_0x4038a1<_0x551725;
_0x4038a1++)for(var _0x2bd241=0x0;
_0x2bd241<_0xb933aa;
_0x2bd241++){
var _0x231502=0x4*(Math['floor'](_0x4038a1/_0xc205eb)*this['width']+Math['floor'](_0x2bd241/_0xc205eb)),_0xa55e9a=0x4*(_0x4038a1*_0xb933aa+_0x2bd241);
_0x11f80b['data'][_0xa55e9a]=_0x4237d5['data'][_0x231502],_0x11f80b['data'][_0xa55e9a+0x1]=_0x4237d5['data'][_0x231502+0x1],_0x11f80b['data'][_0xa55e9a+0x2]=_0x4237d5['data'][_0x231502+0x2],_0x11f80b['data'][_0xa55e9a+0x3]=_0x4237d5['data'][_0x231502+0x3];

}_0x5c1fc9['putImageData'](_0x11f80b,0x0,0x0),this['data']=_0x54a479;

},'draw':function(_0x10ad1b,_0x5cfbeb,_0x328b75,_0x23af84,_0xb87be0,_0x30618e){
if(this['loaded']){
var _0x490198=ig['system']['scale'];
_0xb87be0=(_0xb87be0?_0xb87be0:this['width'])*_0x490198,_0x30618e=(_0x30618e?_0x30618e:this['height'])*_0x490198,ig['system']['context']['drawImage'](this['data'],_0x328b75?_0x328b75*_0x490198:0x0,_0x23af84?_0x23af84*_0x490198:0x0,_0xb87be0,_0x30618e,ig['system']['getDrawPos'](_0x10ad1b),ig['system']['getDrawPos'](_0x5cfbeb),_0xb87be0,_0x30618e),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x29e166,_0x4bb0f5,_0xb20d3a,_0x2b6455,_0x38f4ec,_0x2b8825,_0x1fc483){
_0x38f4ec=_0x38f4ec?_0x38f4ec:_0x2b6455;
if(this['loaded']&&!(_0x2b6455>this['width']||_0x38f4ec>this['height'])){
var _0x267d11=ig['system']['scale'],_0x3556bc=Math['floor'](_0x2b6455*_0x267d11),_0x3d6af8=Math['floor'](_0x38f4ec*_0x267d11),_0x45efc3=_0x2b8825?-0x1:0x1,_0x46a0cd=_0x1fc483?-0x1:0x1;
if(_0x2b8825||_0x1fc483)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x45efc3,_0x46a0cd);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0xb20d3a*_0x2b6455)%this['width']*_0x267d11,Math['floor'](_0xb20d3a*_0x2b6455/this['width'])*_0x38f4ec*_0x267d11,_0x3556bc,_0x3d6af8,ig['system']['getDrawPos'](_0x29e166)*_0x45efc3-(_0x2b8825?_0x3556bc:0x0),ig['system']['getDrawPos'](_0x4bb0f5)*_0x46a0cd-(_0x1fc483?_0x3d6af8:0x0),_0x3556bc,_0x3d6af8),(_0x2b8825||_0x1fc483)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x4cab95 in ig['Image']['cache'])ig['Image']['cache'][_0x4cab95]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4d70a9){
this['_loadMetrics'](this['data']),this['parent'](_0x4d70a9);

},'widthForString':function(_0x2bfd9e){
if(-0x1!==_0x2bfd9e['indexOf']('\x0a')){
_0x2bfd9e=_0x2bfd9e['split']('\x0a');
for(var _0x35bde2=0x0,_0x292e1a=0x0;
_0x292e1a<_0x2bfd9e['length'];
_0x292e1a++)_0x35bde2=Math['max'](_0x35bde2,this['_widthForLine'](_0x2bfd9e[_0x292e1a]));
return _0x35bde2;

}return this['_widthForLine'](_0x2bfd9e);

},'_widthForLine':function(_0x282703){
for(var _0x591273=0x0,_0x3263c5=0x0;
_0x3263c5<_0x282703['length'];
_0x3263c5++)_0x591273+=this['widthMap'][_0x282703['charCodeAt'](_0x3263c5)-this['firstChar']]+this['letterSpacing'];
return _0x591273;

},'heightForString':function(_0x307155){
return _0x307155['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1d2a44,_0x2bd049,_0x25770a,_0x470758){
'string'!=typeof _0x1d2a44&&(_0x1d2a44=_0x1d2a44['toString']());
if(-0x1!==_0x1d2a44['indexOf']('\x0a')){
_0x1d2a44=_0x1d2a44['split']('\x0a');
for(var _0x5cca51=this['height']+this['lineSpacing'],_0x3eac51=0x0;
_0x3eac51<_0x1d2a44['length'];
_0x3eac51++)this['draw'](_0x1d2a44[_0x3eac51],_0x2bd049,_0x25770a+_0x3eac51*_0x5cca51,_0x470758);

}else{
if(_0x470758==ig['Font']['ALIGN']['RIGHT']||_0x470758==ig['Font']['ALIGN']['CENTER'])_0x3eac51=this['_widthForLine'](_0x1d2a44),_0x2bd049-=_0x470758==ig['Font']['ALIGN']['CENTER']?_0x3eac51/0x2:_0x3eac51;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3eac51=0x0;
_0x3eac51<_0x1d2a44['length'];
_0x3eac51++)_0x470758=_0x1d2a44['charCodeAt'](_0x3eac51),_0x2bd049+=this['_drawChar'](_0x470758-this['firstChar'],_0x2bd049,_0x25770a);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1d2a44['length'];

}
},'_drawChar':function(_0x2e0871,_0x3086cd,_0x4554d1){
if(!this['loaded']||0x0>_0x2e0871||_0x2e0871>=this['indices']['length'])return 0x0;
var _0x17bf91=ig['system']['scale'],_0x54ec73=this['widthMap'][_0x2e0871]*_0x17bf91,_0x54a7be=(this['height']-0x2)*_0x17bf91;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x2e0871]*_0x17bf91,0x0,_0x54ec73,_0x54a7be,ig['system']['getDrawPos'](_0x3086cd),ig['system']['getDrawPos'](_0x4554d1),_0x54ec73,_0x54a7be),this['widthMap'][_0x2e0871]+this['letterSpacing'];

},'_loadMetrics':function(_0x20e297){
this['height']=_0x20e297['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x26d0ca=ig['getImagePixels'](_0x20e297,0x0,_0x20e297['height']-0x1,_0x20e297['width'],0x1),_0x3fa5d0=0x0,_0x5d48d7=0x0,_0x1bc4df=0x0;
_0x1bc4df<_0x20e297['width'];
_0x1bc4df++){
var _0x5ba106=0x4*_0x1bc4df+0x3;
0x7f<_0x26d0ca['data'][_0x5ba106]?_0x5d48d7++:0x80>_0x26d0ca['data'][_0x5ba106]&&_0x5d48d7&&(this['widthMap']['push'](_0x5d48d7),this['indices']['push'](_0x1bc4df-_0x5d48d7),_0x3fa5d0++,_0x5d48d7=0x0);

}this['widthMap']['push'](_0x5d48d7),this['indices']['push'](_0x1bc4df-_0x5d48d7);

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
for(var _0x1210f8=new Audio(),_0x16c99c=0x0;
_0x16c99c<ig['Sound']['use']['length'];
_0x16c99c++){
var _0x41192a=ig['Sound']['use'][_0x16c99c];
if(_0x1210f8['canPlayType'](_0x41192a['mime'])){
this['format']=_0x41192a;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x4ced22,_0x351a37,_0x4942fa){
var _0x1336b1=ig['prefix']+_0x4ced22['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4ced22]){
if(_0x351a37&&this['clips'][_0x4ced22]['length']<ig['Sound']['channels'])for(_0x351a37=this['clips'][_0x4ced22]['length'];
_0x351a37<ig['Sound']['channels'];
_0x351a37++){
var _0x5da1ff=new Audio(_0x1336b1);
_0x5da1ff['load'](),this['clips'][_0x4ced22]['push'](_0x5da1ff);

}return this['clips'][_0x4ced22][0x0];

}var _0x9fef2f=new Audio(_0x1336b1);
_0x4942fa&&(_0x9fef2f['addEventListener']('canplaythrough',function _0xedd4f9(_0x2fef44){
_0x9fef2f['removeEventListener']('canplaythrough',_0xedd4f9,!0x1),_0x4942fa(_0x4ced22,!0x0,_0x2fef44);

},!0x1),_0x9fef2f['addEventListener']('error',function(_0x5e75ca){
_0x4942fa(_0x4ced22,!0x1,_0x5e75ca);

},!0x1)),_0x9fef2f['preload']='auto',_0x9fef2f['load'](),this['clips'][_0x4ced22]=[_0x9fef2f];
if(_0x351a37){
for(_0x351a37=0x1;
_0x351a37<ig['Sound']['channels'];
_0x351a37++)_0x5da1ff=new Audio(_0x1336b1),_0x5da1ff['load'](),this['clips'][_0x4ced22]['push'](_0x5da1ff);

}return _0x9fef2f;

},'get':function(_0x7d3cc9){
_0x7d3cc9=this['clips'][_0x7d3cc9];
for(var _0x48f063=0x0,_0x226a6a;
_0x226a6a=_0x7d3cc9[_0x48f063++];
)if(_0x226a6a['paused']||_0x226a6a['ended'])return _0x226a6a['ended']&&(_0x226a6a['currentTime']=0x0),_0x226a6a;
return _0x7d3cc9[0x0]['pause'](),_0x7d3cc9[0x0]['currentTime']=0x0,_0x7d3cc9[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0xd211db,_0x5cb49d){
if(ig['Sound']['enabled']){
var _0x30e285=ig['soundManager']['load'](_0xd211db instanceof ig['Sound']?_0xd211db['path']:_0xd211db,!0x1);
_0x30e285['loop']=this['_loop'],_0x30e285['volume']=this['_volume'],_0x30e285['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x30e285),_0x5cb49d&&(this['namedTracks'][_0x5cb49d]=_0x30e285),this['currentTrack']||(this['currentTrack']=_0x30e285);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x4fe66f){
if(_0x4fe66f&&this['namedTracks'][_0x4fe66f])_0x4fe66f=this['namedTracks'][_0x4fe66f],_0x4fe66f!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x4fe66f);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x569ad8){
this['_loop']=_0x569ad8;
for(var _0x1ea9e9 in this['tracks'])this['tracks'][_0x1ea9e9]['loop']=_0x569ad8;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4b9a99){
this['_volume']=_0x4b9a99['limit'](0x0,0x1);
for(var _0xabf18e in this['tracks'])this['tracks'][_0xabf18e]['volume']=this['_volume'];

},'fadeOut':function(_0x41ebbb){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x41ebbb),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x164c1b=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x164c1b?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x164c1b;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x570cb9,_0x303f59){
this['path']=_0x570cb9,this['multiChannel']=!0x1!==_0x303f59,this['load']();

},'load':function(_0x50c06c){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x50c06c):ig['addResource'](this):_0x50c06c&&_0x50c06c(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2826bf,_0x50f2e8){
this['gameClass']=_0x2826bf,this['resources']=_0x50f2e8,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x5a4973=0x0;
_0x5a4973<this['resources']['length'];
_0x5a4973++)this['_unloaded']['push'](this['resources'][_0x5a4973]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x5b562b=0x0;
_0x5b562b<this['resources']['length'];
_0x5b562b++)this['loadResource'](this['resources'][_0x5b562b]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3e58b4){
_0x3e58b4['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x3a558d,_0x5b2509){
if(_0x5b2509)this['_unloaded']['erase'](_0x3a558d);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x3a558d;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x147f54){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x147f54||0x0;

},'set':function(_0x5e5576){
this['target']=_0x5e5576||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0xb8ced5=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0xb8ced5;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x506d53=Date['now']();
ig['Timer']['time']+=Math['min']((_0x506d53-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x506d53;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x285de5,_0x1588d3,_0x29635a,_0x45db46,_0x4da8bd){
this['fps']=_0x1588d3,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x285de5),this['resize'](_0x29635a,_0x45db46,_0x4da8bd),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0xf580bc,_0x33767a,_0x1780ee){
this['width']=_0xf580bc,this['height']=_0x33767a,this['scale']=_0x1780ee||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x168520){
this['running']?this['newGameClass']=_0x168520:this['setGameNow'](_0x168520);

},'setGameNow':function(_0x6722c){
ig['game']=new _0x6722c(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x584461){
if('function'==typeof _0x584461['run'])this['delegate']=_0x584461,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x439fba){
this['context']['fillStyle']=_0x439fba,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x5c84c4){
return Math['round'](_0x5c84c4)*this['scale'];

},'SMOOTH':function(_0x361e15){
return Math['round'](_0x361e15*this['scale']);

},'SUBPIXEL':function(_0x369179){
return _0x369179*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x389cd8,_0xb44913){
ig['setVendorAttribute'](_0xb44913,'imageSmoothingEnabled',!0x1),_0x389cd8['style']['imageRendering']='-moz-crisp-edges',_0x389cd8['style']['imageRendering']='-o-crisp-edges',_0x389cd8['style']['imageRendering']='-webkit-optimize-contrast',_0x389cd8['style']['imageRendering']='crisp-edges',_0x389cd8['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x17a3bb,_0x4c743c){
ig['setVendorAttribute'](_0x4c743c,'imageSmoothingEnabled',!0x0),_0x17a3bb['style']['imageRendering']='',_0x17a3bb['style']['msInterpolationMode']='';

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
var _0x211a6d=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x211a6d,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x211a6d,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x211a6d,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0xe67d7c){
var _0x3ff36a=this['bindings'][0x0<(_0xe67d7c['wheelDelta']?_0xe67d7c['wheelDelta']:-0x1*_0xe67d7c['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x3ff36a&&(this['actions'][_0x3ff36a]=!0x0,this['presses'][_0x3ff36a]=!0x0,this['delayedKeyup'][_0x3ff36a]=!0x0,_0xe67d7c['stopPropagation'](),_0xe67d7c['preventDefault']());

},'mousemove':function(_0x4fd498){
var _0x1f81eb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1f81eb=ig['system']['scale']*(_0x1f81eb/ ig['system']['realWidth']),_0x503593={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x503593=ig['system']['canvas']['getBoundingClientRect']()),_0x4fd498=_0x4fd498['touches']?_0x4fd498['touches'][0x0]:_0x4fd498,this['mouse']['x']=(_0x4fd498['clientX']-_0x503593['left'])/_0x1f81eb,this['mouse']['y']=(_0x4fd498['clientY']-_0x503593['top'])/_0x1f81eb;

},'contextmenu':function(_0x385802){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x385802['stopPropagation'](),_0x385802['preventDefault']());

},'keydown':function(_0x22abec){
var _0x4b50b6=_0x22abec['target']['tagName'];
if(!('INPUT'==_0x4b50b6||'TEXTAREA'==_0x4b50b6)){
if(_0x4b50b6='keydown'==_0x22abec['type']?_0x22abec['keyCode']:0x2==_0x22abec['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x22abec['type']||'mousedown'==_0x22abec['type'])&&this['mousemove'](_0x22abec),_0x4b50b6=this['bindings'][_0x4b50b6])this['actions'][_0x4b50b6]=!0x0,this['locks'][_0x4b50b6]||(this['presses'][_0x4b50b6]=!0x0,this['locks'][_0x4b50b6]=!0x0),_0x22abec['stopPropagation'](),_0x22abec['preventDefault']();

}
},'keyup':function(_0x3d61d6){
var _0x211de4=_0x3d61d6['target']['tagName'];
if(!('INPUT'==_0x211de4||'TEXTAREA'==_0x211de4)){
if(_0x211de4=this['bindings']['keyup'==_0x3d61d6['type']?_0x3d61d6['keyCode']:0x2==_0x3d61d6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x211de4]=!0x0,_0x3d61d6['stopPropagation'](),_0x3d61d6['preventDefault']();

}
},'devicemotion':function(_0x48db4b){
this['accel']=_0x48db4b['accelerationIncludingGravity'];

},'bind':function(_0xc956,_0x516970){
0x0>_0xc956?this['initMouse']():0x0<_0xc956&&this['initKeyboard'](),this['bindings'][_0xc956]=_0x516970;

},'bindTouch':function(_0x22ef75,_0x427949){
var _0x38c017=ig['$'](_0x22ef75),_0x325f28=this;
_0x38c017['addEventListener']('touchstart',function(_0x12da62){
_0x325f28['touchStart'](_0x12da62,_0x427949);

},!0x1),_0x38c017['addEventListener']('touchend',function(_0x1f7502){
_0x325f28['touchEnd'](_0x1f7502,_0x427949);

},!0x1),_0x38c017['addEventListener']('MSPointerDown',function(_0xbd72d3){
_0x325f28['touchStart'](_0xbd72d3,_0x427949);

},!0x1),_0x38c017['addEventListener']('MSPointerUp',function(_0x11dd2f){
_0x325f28['touchEnd'](_0x11dd2f,_0x427949);

},!0x1);

},'unbind':function(_0x531d7d){
this['delayedKeyup'][this['bindings'][_0x531d7d]]=!0x0,this['bindings'][_0x531d7d]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x445380){
return this['actions'][_0x445380];

},'pressed':function(_0x270946){
return this['presses'][_0x270946];

},'released':function(_0x510fc5){
return!!this['delayedKeyup'][_0x510fc5];

},'clearPressed':function(){
for(var _0x523785 in this['delayedKeyup'])this['actions'][_0x523785]=!0x1,this['locks'][_0x523785]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x5ef74e,_0x57d184){
return this['actions'][_0x57d184]=!0x0,this['presses'][_0x57d184]=!0x0,_0x5ef74e['stopPropagation'](),_0x5ef74e['preventDefault'](),!0x1;

},'touchEnd':function(_0x109df8,_0x4f7dc7){
return this['delayedKeyup'][_0x4f7dc7]=!0x0,_0x109df8['stopPropagation'](),_0x109df8['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xd67e87,_0x4c4a56,_0x4ec942,_0x52e9d0,_0x44dcf0,_0x3591f5,_0x175b37){
ig['system']=new ig['System'](_0xd67e87,_0x4ec942,_0x52e9d0,_0x44dcf0,_0x3591f5||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x175b37||ig['Loader'])(_0x4c4a56,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x272237,_0x182969,_0x85fda0){
this['width']=_0x182969,this['height']=_0x85fda0,this['image']=new ig['Image'](_0x272237);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0xf9e9ec,_0xd7137a,_0x49f0cf,_0x43f411){
this['sheet']=_0xf9e9ec,this['pivot']={
'x':_0xf9e9ec['width']/0x2,'y':_0xf9e9ec['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0xd7137a,this['sequence']=_0x49f0cf,this['stop']=!!_0x43f411,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x87f2f5){
this['timer']['set'](this['frameTime']*-_0x87f2f5-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x2b38e3=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x2b38e3/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x2b38e3%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1e6d2f,_0x4b82dd){
var _0x2dd3ad=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1e6d2f>ig['system']['width']||_0x4b82dd>ig['system']['height']||(0x0>_0x1e6d2f+_0x2dd3ad||0x0>_0x4b82dd+_0x2dd3ad)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1e6d2f,_0x4b82dd,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1e6d2f+this['pivot']['x']),ig['system']['getDrawPos'](_0x4b82dd+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x19d547,_0x3c64bb,_0x30bf12){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x19d547,this['pos']['y']=this['last']['y']=_0x3c64bb,ig['merge'](this,_0x30bf12);

},'reset':function(_0x3ae51e,_0x4d40ca,_0x38f561){
var _0x5bdfdc=this['constructor']['prototype'];
this['pos']['x']=_0x3ae51e,this['pos']['y']=_0x4d40ca,this['last']['x']=_0x3ae51e,this['last']['y']=_0x4d40ca,this['vel']['x']=_0x5bdfdc['vel']['x'],this['vel']['y']=_0x5bdfdc['vel']['y'],this['accel']['x']=_0x5bdfdc['accel']['x'],this['accel']['y']=_0x5bdfdc['accel']['y'],this['health']=_0x5bdfdc['health'],this['_killed']=_0x5bdfdc['_killed'],this['standing']=_0x5bdfdc['standing'],this['type']=_0x5bdfdc['type'],this['checkAgainst']=_0x5bdfdc['checkAgainst'],this['collides']=_0x5bdfdc['collides'],ig['merge'](this,_0x38f561);

},'addAnim':function(_0x5f3e5c,_0x5da0ce,_0x2701d4,_0x18bbdb){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5f3e5c+'\x20to.';
return _0x5da0ce=new ig['Animation'](this['animSheet'],_0x5da0ce,_0x2701d4,_0x18bbdb),this['anims'][_0x5f3e5c]=_0x5da0ce,this['currentAnim']||(this['currentAnim']=_0x5da0ce),_0x5da0ce;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x25a1c4=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x25a1c4),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x56d83c,_0x2f9dec,_0x40a27e,_0x16b3c3){
return _0x2f9dec?(_0x56d83c+_0x2f9dec*ig['system']['tick'])['limit'](-_0x16b3c3,_0x16b3c3):_0x40a27e?(_0x2f9dec=_0x40a27e*ig['system']['tick'],0x0<_0x56d83c-_0x2f9dec?_0x56d83c-_0x2f9dec:0x0>_0x56d83c+_0x2f9dec?_0x56d83c+_0x2f9dec:0x0):_0x56d83c['limit'](-_0x16b3c3,_0x16b3c3);

},'handleMovementTrace':function(_0x42aeac){
this['standing']=!0x1,_0x42aeac['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x42aeac['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x42aeac['collision']['slope']){
var _0x4efb8d=_0x42aeac['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5a3604=this['vel']['x']*_0x4efb8d['nx']+this['vel']['y']*_0x4efb8d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4efb8d['nx']*_0x5a3604)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4efb8d['ny']*_0x5a3604)*this['bounciness'];

}else _0x5a3604=(this['vel']['x']*_0x4efb8d['x']+this['vel']['y']*_0x4efb8d['y'])/(_0x4efb8d['x']*_0x4efb8d['x']+_0x4efb8d['y']*_0x4efb8d['y']),this['vel']['x']=_0x4efb8d['x']*_0x5a3604,this['vel']['y']=_0x4efb8d['y']*_0x5a3604,_0x4efb8d=Math['atan2'](_0x4efb8d['x'],_0x4efb8d['y']),_0x4efb8d>this['slopeStanding']['min']&&_0x4efb8d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x42aeac['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x392516){
this['health']-=_0x392516,0x0>=this['health']&&this['kill']();

},'touches':function(_0x55e8c2){
return!(this['pos']['x']>=_0x55e8c2['pos']['x']+_0x55e8c2['size']['x']||this['pos']['x']+this['size']['x']<=_0x55e8c2['pos']['x']||this['pos']['y']>=_0x55e8c2['pos']['y']+_0x55e8c2['size']['y']||this['pos']['y']+this['size']['y']<=_0x55e8c2['pos']['y']);

},'distanceTo':function(_0xd9115f){
var _0x207d6c=this['pos']['x']+this['size']['x']/0x2-(_0xd9115f['pos']['x']+_0xd9115f['size']['x']/0x2);
return _0xd9115f=this['pos']['y']+this['size']['y']/0x2-(_0xd9115f['pos']['y']+_0xd9115f['size']['y']/0x2),Math['sqrt'](_0x207d6c*_0x207d6c+_0xd9115f*_0xd9115f);

},'angleTo':function(_0x5aefcc){
return Math['atan2'](_0x5aefcc['pos']['y']+_0x5aefcc['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x5aefcc['pos']['x']+_0x5aefcc['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x515c93,_0x3b8543){
_0x515c93['checkAgainst']&_0x3b8543['type']&&_0x515c93['check'](_0x3b8543),_0x3b8543['checkAgainst']&_0x515c93['type']&&_0x3b8543['check'](_0x515c93),_0x515c93['collides']&&_0x3b8543['collides']&&_0x515c93['collides']+_0x3b8543['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x515c93,_0x3b8543);

},ig['Entity']['solveCollision']=function(_0x31cfd4,_0x39c203){
var _0x10ab6f=null;
if(_0x31cfd4['collides']==ig['Entity']['COLLIDES']['LITE']||_0x39c203['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x10ab6f=_0x31cfd4;
else{
if(_0x39c203['collides']==ig['Entity']['COLLIDES']['LITE']||_0x31cfd4['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x10ab6f=_0x39c203;

}_0x31cfd4['last']['x']+_0x31cfd4['size']['x']>_0x39c203['last']['x']&&_0x31cfd4['last']['x']<_0x39c203['last']['x']+_0x39c203['size']['x']?(_0x31cfd4['last']['y']<_0x39c203['last']['y']?ig['Entity']['seperateOnYAxis'](_0x31cfd4,_0x39c203,_0x10ab6f):ig['Entity']['seperateOnYAxis'](_0x39c203,_0x31cfd4,_0x10ab6f),_0x31cfd4['collideWith'](_0x39c203,'y'),_0x39c203['collideWith'](_0x31cfd4,'y')):_0x31cfd4['last']['y']+_0x31cfd4['size']['y']>_0x39c203['last']['y']&&_0x31cfd4['last']['y']<_0x39c203['last']['y']+_0x39c203['size']['y']&&(_0x31cfd4['last']['x']<_0x39c203['last']['x']?ig['Entity']['seperateOnXAxis'](_0x31cfd4,_0x39c203,_0x10ab6f):ig['Entity']['seperateOnXAxis'](_0x39c203,_0x31cfd4,_0x10ab6f),_0x31cfd4['collideWith'](_0x39c203,'x'),_0x39c203['collideWith'](_0x31cfd4,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x765433,_0x2af682,_0x1a0bb0){
var _0x409a82=_0x765433['pos']['x']+_0x765433['size']['x']-_0x2af682['pos']['x'];
_0x1a0bb0?(_0x1a0bb0['vel']['x']=-_0x1a0bb0['vel']['x']*_0x1a0bb0['bounciness']+(_0x765433===_0x1a0bb0?_0x2af682:_0x765433)['vel']['x'],_0x2af682=ig['game']['collisionMap']['trace'](_0x1a0bb0['pos']['x'],_0x1a0bb0['pos']['y'],_0x1a0bb0==_0x765433?-_0x409a82:_0x409a82,0x0,_0x1a0bb0['size']['x'],_0x1a0bb0['size']['y']),_0x1a0bb0['pos']['x']=_0x2af682['pos']['x']):(_0x1a0bb0=(_0x765433['vel']['x']-_0x2af682['vel']['x'])/0x2,_0x765433['vel']['x']=-_0x1a0bb0,_0x2af682['vel']['x']=_0x1a0bb0,_0x1a0bb0=ig['game']['collisionMap']['trace'](_0x765433['pos']['x'],_0x765433['pos']['y'],-_0x409a82/0x2,0x0,_0x765433['size']['x'],_0x765433['size']['y']),_0x765433['pos']['x']=Math['floor'](_0x1a0bb0['pos']['x']),_0x765433=ig['game']['collisionMap']['trace'](_0x2af682['pos']['x'],_0x2af682['pos']['y'],_0x409a82/0x2,0x0,_0x2af682['size']['x'],_0x2af682['size']['y']),_0x2af682['pos']['x']=Math['ceil'](_0x765433['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5c3778,_0x23a7c3,_0x782da4){
var _0xffdca3=_0x5c3778['pos']['y']+_0x5c3778['size']['y']-_0x23a7c3['pos']['y'];
if(_0x782da4){
_0x23a7c3=_0x5c3778===_0x782da4?_0x23a7c3:_0x5c3778,_0x782da4['vel']['y']=-_0x782da4['vel']['y']*_0x782da4['bounciness']+_0x23a7c3['vel']['y'];
var _0x3c1363=0x0;
_0x782da4==_0x5c3778&&Math['abs'](_0x782da4['vel']['y']-_0x23a7c3['vel']['y'])<_0x782da4['minBounceVelocity']&&(_0x782da4['standing']=!0x0,_0x3c1363=_0x23a7c3['vel']['x']*ig['system']['tick']),_0x5c3778=ig['game']['collisionMap']['trace'](_0x782da4['pos']['x'],_0x782da4['pos']['y'],_0x3c1363,_0x782da4==_0x5c3778?-_0xffdca3:_0xffdca3,_0x782da4['size']['x'],_0x782da4['size']['y']),_0x782da4['pos']['y']=_0x5c3778['pos']['y'],_0x782da4['pos']['x']=_0x5c3778['pos']['x'];

}else ig['game']['gravity']&&(_0x23a7c3['standing']||0x0<_0x5c3778['vel']['y'])?(_0x782da4=ig['game']['collisionMap']['trace'](_0x5c3778['pos']['x'],_0x5c3778['pos']['y'],0x0,-(_0x5c3778['pos']['y']+_0x5c3778['size']['y']-_0x23a7c3['pos']['y']),_0x5c3778['size']['x'],_0x5c3778['size']['y']),_0x5c3778['pos']['y']=_0x782da4['pos']['y'],0x0<_0x5c3778['bounciness']&&_0x5c3778['vel']['y']>_0x5c3778['minBounceVelocity']?_0x5c3778['vel']['y']*=-_0x5c3778['bounciness']:(_0x5c3778['standing']=!0x0,_0x5c3778['vel']['y']=0x0)):(_0x782da4=(_0x5c3778['vel']['y']-_0x23a7c3['vel']['y'])/0x2,_0x5c3778['vel']['y']=-_0x782da4,_0x23a7c3['vel']['y']=_0x782da4,_0x3c1363=_0x23a7c3['vel']['x']*ig['system']['tick'],_0x782da4=ig['game']['collisionMap']['trace'](_0x5c3778['pos']['x'],_0x5c3778['pos']['y'],_0x3c1363,-_0xffdca3/0x2,_0x5c3778['size']['x'],_0x5c3778['size']['y']),_0x5c3778['pos']['y']=_0x782da4['pos']['y'],_0x5c3778=ig['game']['collisionMap']['trace'](_0x23a7c3['pos']['x'],_0x23a7c3['pos']['y'],0x0,_0xffdca3/0x2,_0x23a7c3['size']['x'],_0x23a7c3['size']['y']),_0x23a7c3['pos']['y']=_0x5c3778['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2ce81b,_0x1580d6){
this['tilesize']=_0x2ce81b,this['data']=_0x1580d6,this['height']=_0x1580d6['length'],this['width']=_0x1580d6[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4bd116,_0x3cfafb){
var _0x1c09a7=Math['floor'](_0x4bd116/this['tilesize']),_0x5c4901=Math['floor'](_0x3cfafb/this['tilesize']);
return 0x0<=_0x1c09a7&&_0x1c09a7<this['width']&&0x0<=_0x5c4901&&_0x5c4901<this['height']?this['data'][_0x5c4901][_0x1c09a7]:0x0;

},'setTile':function(_0x248484,_0xf74397,_0x131c60){
_0x248484=Math['floor'](_0x248484/this['tilesize']),_0xf74397=Math['floor'](_0xf74397/this['tilesize']),0x0<=_0x248484&&_0x248484<this['width']&&0x0<=_0xf74397&&_0xf74397<this['height']&&(this['data'][_0xf74397][_0x248484]=_0x131c60);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x16d643,_0x32536d,_0x434c72){
this['parent'](_0x16d643,_0x32536d),this['tiledef']=_0x434c72||ig['CollisionMap']['defaultTileDef'];
for(var _0x5cc931 in this['tiledef'])_0x5cc931|0x0>this['lastSlope']&&(this['lastSlope']=_0x5cc931|0x0);

},'trace':function(_0x3b67fb,_0x4154aa,_0x1ad4f9,_0x2254aa,_0x3dab03,_0x529fcc){
var _0x4504ce={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3b67fb,'y':_0x4154aa
},'tile':{
'x':0x0,'y':0x0
}
},_0xaa0d89=Math['ceil'](Math['max'](Math['abs'](_0x1ad4f9),Math['abs'](_0x2254aa))/this['tilesize']);
if(0x1<_0xaa0d89){
for(var _0xcfb83=_0x1ad4f9/_0xaa0d89,_0x554166=_0x2254aa/_0xaa0d89,_0x1a2271=0x0;
_0x1a2271<_0xaa0d89&&(_0xcfb83||_0x554166)&&!(this['_traceStep'](_0x4504ce,_0x3b67fb,_0x4154aa,_0xcfb83,_0x554166,_0x3dab03,_0x529fcc,_0x1ad4f9,_0x2254aa,_0x1a2271),_0x3b67fb=_0x4504ce['pos']['x'],_0x4154aa=_0x4504ce['pos']['y'],_0x4504ce['collision']['x']&&(_0x1ad4f9=_0xcfb83=0x0),_0x4504ce['collision']['y']&&(_0x2254aa=_0x554166=0x0),_0x4504ce['collision']['slope']);
_0x1a2271++);

}else this['_traceStep'](_0x4504ce,_0x3b67fb,_0x4154aa,_0x1ad4f9,_0x2254aa,_0x3dab03,_0x529fcc,_0x1ad4f9,_0x2254aa,0x0);
return _0x4504ce;

},'_traceStep':function(_0x9f6566,_0x23b519,_0x3ae1fc,_0x2aca60,_0x150990,_0x305c06,_0x329d2d,_0x499fe4,_0x51e5a9,_0xd1ffa0){
_0x9f6566['pos']['x']+=_0x2aca60,_0x9f6566['pos']['y']+=_0x150990;
var _0x42073c=0x0;
if(_0x2aca60){
var _0x1ff0d5=0x0<_0x2aca60?_0x305c06:0x0,_0x11a6b2=0x0>_0x2aca60?this['tilesize']:0x0,_0x42073c=Math['max'](Math['floor'](_0x3ae1fc/this['tilesize']),0x0),_0x44ced0=Math['min'](Math['ceil']((_0x3ae1fc+_0x329d2d)/this['tilesize']),this['height']);
_0x2aca60=Math['floor']((_0x9f6566['pos']['x']+_0x1ff0d5)/this['tilesize']);
var _0x227976=Math['floor']((_0x23b519+_0x1ff0d5)/this['tilesize']);
if(0x0<_0xd1ffa0||_0x2aca60==_0x227976||0x0>_0x227976||_0x227976>=this['width'])_0x227976=-0x1;
if(0x0<=_0x2aca60&&_0x2aca60<this['width']){
for(var _0x58132a=_0x42073c;
_0x58132a<_0x44ced0&&!(-0x1!=_0x227976&&(_0x42073c=this['data'][_0x58132a][_0x227976],0x1<_0x42073c&&_0x42073c<=this['lastSlope']&&this['_checkTileDef'](_0x9f6566,_0x42073c,_0x23b519,_0x3ae1fc,_0x499fe4,_0x51e5a9,_0x305c06,_0x329d2d,_0x227976,_0x58132a)));
_0x58132a++)if(_0x42073c=this['data'][_0x58132a][_0x2aca60],0x1==_0x42073c||_0x42073c>this['lastSlope']||0x1<_0x42073c&&this['_checkTileDef'](_0x9f6566,_0x42073c,_0x23b519,_0x3ae1fc,_0x499fe4,_0x51e5a9,_0x305c06,_0x329d2d,_0x2aca60,_0x58132a)){
if(0x1<_0x42073c&&_0x42073c<=this['lastSlope']&&_0x9f6566['collision']['slope'])break;
_0x9f6566['collision']['x']=!0x0,_0x9f6566['tile']['x']=_0x42073c,_0x23b519=_0x9f6566['pos']['x']=_0x2aca60*this['tilesize']-_0x1ff0d5+_0x11a6b2,_0x499fe4=0x0;
break;

}
}
}if(_0x150990){
_0x1ff0d5=0x0<_0x150990?_0x329d2d:0x0,_0x150990=0x0>_0x150990?this['tilesize']:0x0,_0x42073c=Math['max'](Math['floor'](_0x9f6566['pos']['x']/this['tilesize']),0x0),_0x11a6b2=Math['min'](Math['ceil']((_0x9f6566['pos']['x']+_0x305c06)/this['tilesize']),this['width']),_0x58132a=Math['floor']((_0x9f6566['pos']['y']+_0x1ff0d5)/this['tilesize']),_0x44ced0=Math['floor']((_0x3ae1fc+_0x1ff0d5)/this['tilesize']);
if(0x0<_0xd1ffa0||_0x58132a==_0x44ced0||0x0>_0x44ced0||_0x44ced0>=this['height'])_0x44ced0=-0x1;
if(0x0<=_0x58132a&&_0x58132a<this['height']){
for(_0x2aca60=_0x42073c;
_0x2aca60<_0x11a6b2&&!(-0x1!=_0x44ced0&&(_0x42073c=this['data'][_0x44ced0][_0x2aca60],0x1<_0x42073c&&_0x42073c<=this['lastSlope']&&this['_checkTileDef'](_0x9f6566,_0x42073c,_0x23b519,_0x3ae1fc,_0x499fe4,_0x51e5a9,_0x305c06,_0x329d2d,_0x2aca60,_0x44ced0)));
_0x2aca60++)if(_0x42073c=this['data'][_0x58132a][_0x2aca60],0x1==_0x42073c||_0x42073c>this['lastSlope']||0x1<_0x42073c&&this['_checkTileDef'](_0x9f6566,_0x42073c,_0x23b519,_0x3ae1fc,_0x499fe4,_0x51e5a9,_0x305c06,_0x329d2d,_0x2aca60,_0x58132a)){
if(0x1<_0x42073c&&_0x42073c<=this['lastSlope']&&_0x9f6566['collision']['slope'])break;
_0x9f6566['collision']['y']=!0x0,_0x9f6566['tile']['y']=_0x42073c,_0x9f6566['pos']['y']=_0x58132a*this['tilesize']-_0x1ff0d5+_0x150990;
break;

}
}
}
},'_checkTileDef':function(_0x177abc,_0x502420,_0x9f02ab,_0x58dd78,_0x375706,_0x3f659b,_0x1d9d4d,_0x56cc36,_0x597303,_0x4df1e1){
var _0x34242e=this['tiledef'][_0x502420];
if(!_0x34242e)return!0x1;
_0x502420=(_0x34242e[0x2]-_0x34242e[0x0])*this['tilesize'];
var _0x3fa772=(_0x34242e[0x3]-_0x34242e[0x1])*this['tilesize'],_0x278f76=_0x34242e[0x4];
_0x1d9d4d=_0x9f02ab+_0x375706+(0x0>_0x3fa772?_0x1d9d4d:0x0)-(_0x597303+_0x34242e[0x0])*this['tilesize'],_0x56cc36=_0x58dd78+_0x3f659b+(0x0<_0x502420?_0x56cc36:0x0)-(_0x4df1e1+_0x34242e[0x1])*this['tilesize'];
if(0x0<_0x502420*_0x56cc36-_0x3fa772*_0x1d9d4d){
if(0x0>_0x375706*-_0x3fa772+_0x3f659b*_0x502420)return _0x278f76;
_0x597303=Math['sqrt'](_0x502420*_0x502420+_0x3fa772*_0x3fa772),_0x4df1e1=_0x3fa772/_0x597303,_0x597303=-_0x502420/_0x597303;
var _0x105864=_0x1d9d4d*_0x4df1e1+_0x56cc36*_0x597303,_0x34242e=_0x4df1e1*_0x105864,_0x105864=_0x597303*_0x105864;
if(_0x34242e*_0x34242e+_0x105864*_0x105864>=_0x375706*_0x375706+_0x3f659b*_0x3f659b)return _0x278f76||0.5>_0x502420*(_0x56cc36-_0x3f659b)-_0x3fa772*(_0x1d9d4d-_0x375706);
return _0x177abc['pos']['x']=_0x9f02ab+_0x375706-_0x34242e,_0x177abc['pos']['y']=_0x58dd78+_0x3f659b-_0x105864,_0x177abc['collision']['slope']={
'x':_0x502420,'y':_0x3fa772,'nx':_0x4df1e1,'ny':_0x597303
},!0x0;

}return!0x1;

}
});
var _0x2dc4c3=0x1/0x3,_0x2d0b6b=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x2d0b6b,!0x0],0x6:[0x0,_0x2d0b6b,0x1,_0x2dc4c3,!0x0],0x7:[0x0,_0x2dc4c3,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x2d0b6b,0x1,0x1,0x0,!0x0],0x2b:[_0x2dc4c3,0x1,_0x2d0b6b,0x0,!0x0],0x36:[0x0,0x1,_0x2dc4c3,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x2dc4c3,!0x0],0x1c:[0x0,_0x2dc4c3,0x1,_0x2d0b6b,!0x0],0x1d:[0x0,_0x2d0b6b,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x2dc4c3,0x1,!0x0],0x2c:[_0x2dc4c3,0x0,_0x2d0b6b,0x1,!0x0],0x37:[_0x2d0b6b,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x2dc4c3,0x0,0x0,!0x0],0x11:[0x1,_0x2d0b6b,0x0,_0x2dc4c3,!0x0],0x12:[0x1,0x1,0x0,_0x2d0b6b,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x2dc4c3,0x1,0x0,0x0,!0x0],0x29:[_0x2d0b6b,0x1,_0x2dc4c3,0x0,!0x0],0x34:[0x1,0x1,_0x2d0b6b,0x0,!0x0],0x26:[0x1,_0x2d0b6b,0x0,0x1,!0x0],0x27:[0x1,_0x2dc4c3,0x0,_0x2d0b6b,!0x0],0x28:[0x1,0x0,0x0,_0x2dc4c3,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x2d0b6b,0x1,!0x0],0x2a:[_0x2d0b6b,0x0,_0x2dc4c3,0x1,!0x0],0x35:[_0x2dc4c3,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x254788,_0x3e9489,_0x4637b7,_0x593627){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x254788+_0x4637b7,'y':_0x3e9489+_0x593627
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

},'init':function(_0x47dad6,_0x4b5763,_0x7e5b86){
this['parent'](_0x47dad6,_0x4b5763),this['setTileset'](_0x7e5b86);

},'setTileset':function(_0x237d73){
this['tilesetName']=_0x237d73 instanceof ig['Image']?_0x237d73['path']:_0x237d73,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4da558,_0x3f94b4){
this['scroll']['x']=_0x4da558/this['distance'],this['scroll']['y']=_0x3f94b4/this['distance'];

},'preRenderMapToChunks':function(){
var _0x8fa0d2=this['width']*this['tilesize']*ig['system']['scale'],_0x14f549=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x8fa0d2,_0x14f549),this['chunkSize']);
var _0x48e670=Math['ceil'](_0x8fa0d2/this['chunkSize']),_0x418073=Math['ceil'](_0x14f549/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x1e95aa=0x0;
_0x1e95aa<_0x418073;
_0x1e95aa++){
this['preRenderedChunks'][_0x1e95aa]=[];
for(var _0x3c320d=0x0;
_0x3c320d<_0x48e670;
_0x3c320d++)this['preRenderedChunks'][_0x1e95aa][_0x3c320d]=this['preRenderChunk'](_0x3c320d,_0x1e95aa,_0x3c320d==_0x48e670-0x1?_0x8fa0d2-_0x3c320d*this['chunkSize']:this['chunkSize'],_0x1e95aa==_0x418073-0x1?_0x14f549-_0x1e95aa*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x23176f,_0x256bc1,_0xf3d5e,_0x5e08e9){
var _0x5a6cda=_0xf3d5e/this['tilesize']/ ig['system']['scale']+0x1,_0x4e619a=_0x5e08e9/this['tilesize']/ ig['system']['scale']+0x1,_0x3e4edc=_0x23176f*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2d47fd=_0x256bc1*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x23176f=Math['floor'](_0x23176f*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x256bc1=Math['floor'](_0x256bc1*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x5eced9=ig['$new']('canvas');
_0x5eced9['width']=_0xf3d5e,_0x5eced9['height']=_0x5e08e9,_0x5eced9['retinaResolutionEnabled']=!0x1,_0x5e08e9=_0x5eced9['getContext']('2d'),ig['System']['scaleMode'](_0x5eced9,_0x5e08e9),_0xf3d5e=ig['system']['context'],ig['system']['context']=_0x5e08e9;
for(_0x5e08e9=0x0;
_0x5e08e9<_0x5a6cda;
_0x5e08e9++)for(var _0x4b5c8d=0x0;
_0x4b5c8d<_0x4e619a;
_0x4b5c8d++)if(_0x5e08e9+_0x23176f<this['width']&&_0x4b5c8d+_0x256bc1<this['height']){
var _0x5dd1cd=this['data'][_0x4b5c8d+_0x256bc1][_0x5e08e9+_0x23176f];
_0x5dd1cd&&this['tiles']['drawTile'](_0x5e08e9*this['tilesize']-_0x3e4edc,_0x4b5c8d*this['tilesize']-_0x2d47fd,_0x5dd1cd-0x1,this['tilesize']);

}return ig['system']['context']=_0xf3d5e,_0x5eced9;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3f6ea1=ig['system']['getDrawPos'](this['scroll']['x']),_0x1b9273=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x261a30=this['width']*this['tilesize']*ig['system']['scale'],_0x3f6ea1=(_0x3f6ea1%_0x261a30+_0x261a30)%_0x261a30,_0x261a30=this['height']*this['tilesize']*ig['system']['scale'],_0x1b9273=(_0x1b9273%_0x261a30+_0x261a30)%_0x261a30;
var _0x261a30=Math['max'](Math['floor'](_0x3f6ea1/this['chunkSize']),0x0),_0x3283bb=Math['max'](Math['floor'](_0x1b9273/this['chunkSize']),0x0),_0x4721e2=Math['ceil']((_0x3f6ea1+ig['system']['realWidth'])/this['chunkSize']),_0x5d6080=Math['ceil']((_0x1b9273+ig['system']['realHeight'])/this['chunkSize']),_0x29ed77=this['preRenderedChunks'][0x0]['length'],_0x7b742=this['preRenderedChunks']['length'];
this['repeat']||(_0x4721e2=Math['min'](_0x4721e2,_0x29ed77),_0x5d6080=Math['min'](_0x5d6080,_0x7b742));
for(var _0x25fa4c=0x0;
_0x3283bb<_0x5d6080;
_0x3283bb++){
for(var _0xdcc698=0x0,_0x4d6700=_0x261a30;
_0x4d6700<_0x4721e2;
_0x4d6700++){
var _0x27f701=this['preRenderedChunks'][_0x3283bb%_0x7b742][_0x4d6700%_0x29ed77],_0x532248=-_0x3f6ea1+_0x4d6700*this['chunkSize']-_0xdcc698,_0x52f485=-_0x1b9273+_0x3283bb*this['chunkSize']-_0x25fa4c;
ig['system']['context']['drawImage'](_0x27f701,_0x532248,_0x52f485),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x532248,_0x52f485,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x27f701['width']<this['chunkSize']&&_0x532248+_0x27f701['width']<ig['system']['realWidth']&&(_0xdcc698+=this['chunkSize']-_0x27f701['width'],_0x4721e2++);

}this['repeat']&&_0x27f701['height']<this['chunkSize']&&_0x52f485+_0x27f701['height']<ig['system']['realHeight']&&(_0x25fa4c+=this['chunkSize']-_0x27f701['height'],_0x5d6080++);

}
},'drawTiled':function(){
for(var _0x701467=0x0,_0x2e12f9=null,_0x576840=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2688ec=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x22e1c2=this['scroll']['x']%this['tilesize'],_0x4bb316=this['scroll']['y']%this['tilesize'],_0x5ce265=-_0x22e1c2-this['tilesize'],_0x22e1c2=ig['system']['width']+this['tilesize']-_0x22e1c2,_0x1ea3cc=ig['system']['height']+this['tilesize']-_0x4bb316,_0x351815=-0x1,_0x4bb316=-_0x4bb316-this['tilesize'];
_0x4bb316<_0x1ea3cc;
_0x351815++,_0x4bb316+=this['tilesize']){
var _0x247edd=_0x351815+_0x2688ec;
if(_0x247edd>=this['height']||0x0>_0x247edd){
if(!this['repeat'])continue;
_0x247edd=(_0x247edd%this['height']+this['height'])%this['height'];

}for(var _0x5c2234=-0x1,_0x3ca72c=_0x5ce265;
_0x3ca72c<_0x22e1c2;
_0x5c2234++,_0x3ca72c+=this['tilesize']){
_0x701467=_0x5c2234+_0x576840;
if(_0x701467>=this['width']||0x0>_0x701467){
if(!this['repeat'])continue;
_0x701467=(_0x701467%this['width']+this['width'])%this['width'];

}if(_0x701467=this['data'][_0x247edd][_0x701467])(_0x2e12f9=this['anims'][_0x701467-0x1])?_0x2e12f9['draw'](_0x3ca72c,_0x4bb316):this['tiles']['drawTile'](_0x3ca72c,_0x4bb316,_0x701467-0x1,this['tilesize']);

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

},'loadLevel':function(_0x4cfbb0){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x21d2ce=0x0;
_0x21d2ce<_0x4cfbb0['entities']['length'];
_0x21d2ce++){
var _0x2c40ee=_0x4cfbb0['entities'][_0x21d2ce];
this['spawnEntity'](_0x2c40ee['type'],_0x2c40ee['x'],_0x2c40ee['y'],_0x2c40ee['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x21d2ce=0x0;
_0x21d2ce<_0x4cfbb0['layer']['length'];
_0x21d2ce++)if(_0x2c40ee=_0x4cfbb0['layer'][_0x21d2ce],'collision'==_0x2c40ee['name'])this['collisionMap']=new ig['CollisionMap'](_0x2c40ee['tilesize'],_0x2c40ee['data']);
else{
var _0x144834=new ig['BackgroundMap'](_0x2c40ee['tilesize'],_0x2c40ee['data'],_0x2c40ee['tilesetName']);
_0x144834['anims']=this['backgroundAnims'][_0x2c40ee['tilesetName']]||{

},_0x144834['repeat']=_0x2c40ee['repeat'],_0x144834['distance']=_0x2c40ee['distance'],_0x144834['foreground']=!!_0x2c40ee['foreground'],_0x144834['preRender']=!!_0x2c40ee['preRender'],_0x144834['name']=_0x2c40ee['name'],this['backgroundMaps']['push'](_0x144834);

}for(_0x21d2ce=0x0;
_0x21d2ce<this['entities']['length'];
_0x21d2ce++)this['entities'][_0x21d2ce]['ready']();

},'loadLevelDeferred':function(_0x1b36a4){
this['_levelToLoad']=_0x1b36a4;

},'getMapByName':function(_0x22a503){
if('collision'==_0x22a503)return this['collisionMap'];
for(var _0x268537=0x0;
_0x268537<this['backgroundMaps']['length'];
_0x268537++)if(this['backgroundMaps'][_0x268537]['name']==_0x22a503)return this['backgroundMaps'][_0x268537];
return null;

},'getEntityByName':function(_0x10a33c){
return this['namedEntities'][_0x10a33c];

},'getEntitiesByType':function(_0x427c04){
_0x427c04='string'===typeof _0x427c04?ig['global'][_0x427c04]:_0x427c04;
for(var _0x992e8e=[],_0x260fa6=0x0;
_0x260fa6<this['entities']['length'];
_0x260fa6++){
var _0x9f2b07=this['entities'][_0x260fa6];
_0x9f2b07 instanceof _0x427c04&&!_0x9f2b07['_killed']&&_0x992e8e['push'](_0x9f2b07);

}return _0x992e8e;

},'spawnEntity':function(_0xcd53fc,_0x3bde73,_0xb812d6,_0x349102){
var _0x1391e9='string'===typeof _0xcd53fc?ig['global'][_0xcd53fc]:_0xcd53fc;
if(!_0x1391e9)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0xcd53fc;
return _0xcd53fc=new _0x1391e9(_0x3bde73,_0xb812d6,_0x349102||{

}),this['entities']['push'](_0xcd53fc),_0xcd53fc['name']&&(this['namedEntities'][_0xcd53fc['name']]=_0xcd53fc),_0xcd53fc;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5d342e){
_0x5d342e['name']&&delete this['namedEntities'][_0x5d342e['name']],_0x5d342e['_killed']=!0x0,_0x5d342e['type']=ig['Entity']['TYPE']['NONE'],_0x5d342e['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x5d342e['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x5d342e);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x587881=0x0;
_0x587881<this['_deferredKill']['length'];
_0x587881++)this['_deferredKill'][_0x587881]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x587881]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0xfa62d in this['backgroundAnims']){
var _0x587881=this['backgroundAnims'][_0xfa62d],_0x27c4ab;
for(_0x27c4ab in _0x587881)_0x587881[_0x27c4ab]['update']();

}
},'updateEntities':function(){
for(var _0x51d3ed=0x0;
_0x51d3ed<this['entities']['length'];
_0x51d3ed++){
var _0x1a5b58=this['entities'][_0x51d3ed];
_0x1a5b58['_killed']||_0x1a5b58['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4c52cd;
for(_0x4c52cd=0x0;
_0x4c52cd<this['backgroundMaps']['length'];
_0x4c52cd++){
var _0x44cf46=this['backgroundMaps'][_0x4c52cd];
if(_0x44cf46['foreground'])break;
_0x44cf46['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x44cf46['draw']();

}this['drawEntities']();
for(_0x4c52cd;
_0x4c52cd<this['backgroundMaps']['length'];
_0x4c52cd++)_0x44cf46=this['backgroundMaps'][_0x4c52cd],_0x44cf46['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x44cf46['draw']();

},'drawEntities':function(){
for(var _0x341ce4=0x0;
_0x341ce4<this['entities']['length'];
_0x341ce4++)this['entities'][_0x341ce4]['draw']();

},'checkEntities':function(){
for(var _0x23bca6={

},_0x4fc17b=0x0;
_0x4fc17b<this['entities']['length'];
_0x4fc17b++){
var _0x143990=this['entities'][_0x4fc17b];
if(!(_0x143990['type']==ig['Entity']['TYPE']['NONE']&&_0x143990['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x143990['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x57b57a={

},_0x239794=Math['floor'](_0x143990['pos']['y']/this['cellSize']),_0x32793e=Math['floor']((_0x143990['pos']['x']+_0x143990['size']['x'])/this['cellSize'])+0x1,_0x52bdcb=Math['floor']((_0x143990['pos']['y']+_0x143990['size']['y'])/this['cellSize'])+0x1,_0x87aa93=Math['floor'](_0x143990['pos']['x']/this['cellSize']);
_0x87aa93<_0x32793e;
_0x87aa93++)for(var _0x31cb89=_0x239794;
_0x31cb89<_0x52bdcb;
_0x31cb89++)if(_0x23bca6[_0x87aa93]){
if(_0x23bca6[_0x87aa93][_0x31cb89]){
for(var _0x258922=_0x23bca6[_0x87aa93][_0x31cb89],_0x44e46d=0x0;
_0x44e46d<_0x258922['length'];
_0x44e46d++)_0x143990['touches'](_0x258922[_0x44e46d])&&!_0x57b57a[_0x258922[_0x44e46d]['id']]&&(_0x57b57a[_0x258922[_0x44e46d]['id']]=!0x0,ig['Entity']['checkPair'](_0x143990,_0x258922[_0x44e46d]));
_0x258922['push'](_0x143990);

}else _0x23bca6[_0x87aa93][_0x31cb89]=[_0x143990];

}else _0x23bca6[_0x87aa93]={

},_0x23bca6[_0x87aa93][_0x31cb89]=[_0x143990];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0xb5b308,_0xe4732a){
return _0xb5b308['zIndex']-_0xe4732a['zIndex'];

},'POS_X':function(_0x15e8f3,_0x475e13){
return _0x15e8f3['pos']['x']+_0x15e8f3['size']['x']-(_0x475e13['pos']['x']+_0x475e13['size']['x']);

},'POS_Y':function(_0x2cff7b,_0x56c2aa){
return _0x2cff7b['pos']['y']+_0x2cff7b['size']['y']-(_0x56c2aa['pos']['y']+_0x56c2aa['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x23c4ef=0x1,_0x104113={

};
window['ig']['setAnimation']=function(_0x2d4b52){
var _0x4a3cf7=_0x23c4ef++;
_0x104113[_0x4a3cf7]=!0x0;
var _0x369d13=ig['system']['fps']||0x3c;
performance['now']();
var _0x110078=function(_0x1f1d42){
if(_0x104113[_0x4a3cf7]){
window['requestAnimationFrame'](_0x110078);
for(_0x2d4b52();
performance['now']()-_0x1f1d42<0x3e8/_0x369d13;
);

}
};
return window['requestAnimationFrame'](_0x110078),_0x4a3cf7;

},window['ig']['clearAnimation']=function(_0x3b1287){
delete _0x104113[_0x3b1287];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x29e59d=Date['now'](),_0x1d485b=(_0x29e59d-ig['Timer']['_last'])/0x3e8;
0x0>_0x1d485b&&(_0x1d485b=0x0),ig['Timer']['time']+=Math['min'](_0x1d485b,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x29e59d;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x3fbab6,_0x4cd48f){
_0x4cd48f['imageSmoothingEnabled']=_0x4cd48f['msImageSmoothingEnabled']=_0x4cd48f['mozImageSmoothingEnabled']=_0x4cd48f['oImageSmoothingEnabled']=!0x1,_0x3fbab6['style']['imageRendering']='-moz-crisp-edges',_0x3fbab6['style']['imageRendering']='-o-crisp-edges',_0x3fbab6['style']['imageRendering']='-webkit-optimize-contrast',_0x3fbab6['style']['imageRendering']='crisp-edges',_0x3fbab6['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x40603e,_0x3943b0){
_0x3943b0['imageSmoothingEnabled']=_0x3943b0['msImageSmoothingEnabled']=_0x3943b0['mozImageSmoothingEnabled']=_0x3943b0['oImageSmoothingEnabled']=!0x0,_0x40603e['style']['imageRendering']='',_0x40603e['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x4a05b7=!0x1;
try{
_0x4a05b7=window['self']!==window['top'],!0x1===_0x4a05b7&&(_0x4a05b7=0x0<window['frames']['length']);

}catch(_0x1599c8){
_0x4a05b7=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x36f248){
var _0x1358cf=_0x36f248['target']['tagName'];
if(!('INPUT'==_0x1358cf||'TEXTAREA'==_0x1358cf)){
if(_0x1358cf='keydown'==_0x36f248['type']?_0x36f248['keyCode']:0x2==_0x36f248['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x4a05b7&&0x0>_0x1358cf&&window['focus'](),('touchstart'==_0x36f248['type']||'mousedown'==_0x36f248['type'])&&this['mousemove'](_0x36f248),_0x1358cf=this['bindings'][_0x1358cf])this['actions'][_0x1358cf]=!0x0,this['locks'][_0x1358cf]||(this['presses'][_0x1358cf]=!0x0,this['locks'][_0x1358cf]=!0x0),_0x36f248['stopPropagation'](),_0x36f248['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2edc57){
var _0x2c5002=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x314aaa={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x314aaa=ig['system']['canvas']['getBoundingClientRect']()),_0x2edc57=_0x2edc57['touches']?_0x2edc57['touches'][0x0]:_0x2edc57,this['mouse']['x']=(_0x2edc57['clientX']-_0x314aaa['left'])/_0x2c5002,this['mouse']['y']=(_0x2edc57['clientY']-_0x314aaa['top'])/_0x2c5002;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2cac57){

}
},'keyup':function(_0x270836){
var _0x32c8b8=_0x270836['target']['tagName'];
if(!('INPUT'==_0x32c8b8||'TEXTAREA'==_0x32c8b8)){
if(_0x32c8b8=this['bindings']['keyup'==_0x270836['type']?_0x270836['keyCode']:0x2==_0x270836['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x32c8b8]=!0x0,_0x270836['stopPropagation'](),_0x270836['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x55746e){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x1d0726,_0x4adb85){
this['x']=_0x1d0726||0x0,this['y']=_0x4adb85||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x1fdc32){
return typeof _0x1fdc32===this['valType']&&(this['y']=_0x1fdc32),this['y'];

},'col':function(_0x18158e){
return typeof _0x18158e===this['valType']&&(this['x']=_0x18158e),this['x'];

},'add':function(_0x4fbba0){
return _0x4fbba0 instanceof Vector2?(this['x']+=_0x4fbba0['x'],this['y']+=_0x4fbba0['y']):(this['x']+=_0x4fbba0,this['y']+=_0x4fbba0),this;

},'sub':function(_0x3bbad4){
return _0x3bbad4 instanceof Vector2?(this['x']-=_0x3bbad4['x'],this['y']-=_0x3bbad4['y']):(this['x']-=_0x3bbad4,this['y']-=_0x3bbad4),this;

},'mul':function(_0x44cc20){
return _0x44cc20 instanceof Vector2?(this['x']*=_0x44cc20['x'],this['y']*=_0x44cc20['y']):(this['x']*=_0x44cc20,this['y']*=_0x44cc20),this;

},'div':function(_0x1c90ee){
return _0x1c90ee instanceof Vector2?(0x0!=_0x1c90ee['x']&&(this['x']/=_0x1c90ee['x']),0x0!=_0x1c90ee['y']&&(this['y']/=_0x1c90ee['y'])):0x0!=_0x1c90ee&&(this['x']/=_0x1c90ee,this['y']/=_0x1c90ee),this;

},'equals':function(_0x4dfa3b){
return this['x']==_0x4dfa3b['x']&&this['y']==_0x4dfa3b['y'];

},'dot':function(_0x4d760b){
return this['x']*_0x4d760b['x']+this['y']*_0x4d760b['y'];

},'cross':function(_0x36fa4e){
return this['x']*_0x36fa4e['y']-this['y']*_0x36fa4e['x'];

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

},'angleTo':function(_0x4559f2){
return Math['acos'](this['dot'](_0x4559f2)/(this['length']()*_0x4559f2['length']()));

},'toArray':function(_0x397c1e){
return[this['x'],this['y']]['slice'](0x0,_0x397c1e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x28d6b9,_0x24e6c8){
return this['x']=_0x28d6b9,this['y']=_0x24e6c8,this;

},'unit':function(){
var _0x264e6a=this['length']();
if(0x0<_0x264e6a)return new Vector2(this['x']/_0x264e6a,this['y']/_0x264e6a);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x2475bc=this['x'];
return this['x']=-this['y'],this['y']=_0x2475bc,this;

},'turnLeft':function(){
var _0x468f04=this['x'];
return this['x']=this['y'],this['y']=-_0x468f04,this;

},'rotate':function(_0xdd2a8b){
var _0x103d40=this['clone']();
return this['x']=_0x103d40['x']*Math['cos'](_0xdd2a8b)-_0x103d40['y']*Math['sin'](_0xdd2a8b),this['y']=_0x103d40['x']*Math['sin'](_0xdd2a8b)+_0x103d40['y']*Math['cos'](_0xdd2a8b),this;

}
},Vector2['negative']=function(_0x4a2a3f){
return new Vector2(-_0x4a2a3f['x'],-_0x4a2a3f['y']);

},Vector2['add']=function(_0x429343,_0xd8d315){
return _0xd8d315 instanceof Vector2?new Vector2(_0x429343['x']+_0xd8d315['x'],_0x429343['y']+_0xd8d315['y']):new Vector2(_0x429343['x']+v,_0x429343['y']+v);

},Vector2['subtract']=function(_0x535206,_0x479769){
return _0x479769 instanceof Vector2?new Vector2(_0x535206['x']-_0x479769['x'],_0x535206['y']-_0x479769['y']):new Vector2(_0x535206['x']-v,_0x535206['y']-v);

},Vector2['multiply']=function(_0x494681,_0x461b75){
return _0x461b75 instanceof Vector2?new Vector2(_0x494681['x']*_0x461b75['x'],_0x494681['y']*_0x461b75['y']):new Vector2(_0x494681['x']*v,_0x494681['y']*v);

},Vector2['divide']=function(_0x36f884,_0x257c53){
return _0x257c53 instanceof Vector2?new Vector2(_0x36f884['x']/_0x257c53['x'],_0x36f884['y']/_0x257c53['y']):new Vector2(_0x36f884['x']/v,_0x36f884['y']/v);

},Vector2['equals']=function(_0x739ac2,_0x4f877f){
return _0x739ac2['x']==_0x4f877f['x']&&_0x739ac2['y']==_0x4f877f['y'];

},Vector2['dot']=function(_0xecebd0,_0x47816d){
return _0xecebd0['x']*_0x47816d['x']+_0xecebd0['y']*_0x47816d['y'];

},Vector2['cross']=function(_0x4bf69d,_0x3523fa){
return _0x4bf69d['x']*_0x3523fa['y']-_0x4bf69d['y']*_0x3523fa['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4907b4,_0x4a0e0a,_0x3f6b8e,_0x10882e){
this['r']=_0x4907b4||0x0,this['g']=_0x4a0e0a||0x0,this['b']=_0x3f6b8e||0x0,this['a']=_0x10882e||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x54cfd3=this['r']['toString'](0x10),_0x26842f=this['g']['toString'](0x10),_0x73498d=this['b']['toString'](0x10);
0x2>_0x54cfd3['length'];
)_0x54cfd3='0'+_0x54cfd3;
for(;
0x2>_0x26842f['length'];
)_0x26842f='0'+_0x26842f;
for(;
0x2>_0x73498d['length'];
)_0x73498d='0'+_0x73498d;
return'#'+_0x54cfd3+_0x26842f+_0x73498d;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'arco','source':'media/fonts/arco'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x206593=document['createElement']('style');
_0x206593['type']='text/css';
for(var _0x5774d9='',_0x2203d5=0x0;
_0x2203d5<this['fonts']['length'];
_0x2203d5++)var _0x39cb92=this['fonts'][_0x2203d5],_0x5774d9=_0x5774d9+('@font-face\x20{
font-family:\x20\x27'+_0x39cb92['name']+'\x27;
src:\x20url(\x27'+_0x39cb92['source']+'.eot\x27);
src:\x20url(\x27'+_0x39cb92['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x39cb92['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x39cb92['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x39cb92['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x39cb92['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x206593['appendChild'](document['createTextNode'](_0x5774d9)),document['head']['appendChild'](_0x206593);

}
},'isValid':function(){
for(var _0x171f17=0x0;
_0x171f17<this['fonts']['length'];
_0x171f17++)if(!this['_isValidName'](this['fonts'][_0x171f17]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x10ad9d){
return-0x1==_0x10ad9d['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x526b3e,_0x58168b){
this['onload']=_0x526b3e,this['onerror']=_0x58168b;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x126419=[],_0x3b0603=0x0;
_0x3b0603<this['fontInfo']['fonts']['length'];
_0x3b0603++){
var _0x5f4a05=new FontFaceObserver(this['fontInfo']['fonts'][_0x3b0603]['name']);
_0x126419['push'](_0x5f4a05['load']());

}Promise['all'](_0x126419)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2c19c8,_0x1d0e4f,_0x275add,_0x5b73db){
if(this['JQUERYAVAILABLE'])_0x2c19c8['on'](_0x1d0e4f,_0x275add);
else _0x2c19c8['addEventListener'](_0x1d0e4f,_0x275add,_0x5b73db);

},'create':function(_0x2b637d){
return this['JQUERYAVAILABLE']?$('<'+_0x2b637d+'>'):ig['$new'](_0x2b637d);

},'getElementByClass':function(_0x2abaf6){
return this['JQUERYAVAILABLE']?$('.'+_0x2abaf6):document['getElementsByClassName'](_0x2abaf6);

},'getElementById':function(_0x59c628){
return this['JQUERYAVAILABLE']?0x0<$(_0x59c628)['length']?$(_0x59c628):null:ig['$'](_0x59c628);

},'appendChild':function(_0x4c1893,_0x2cd8fe){
this['JQUERYAVAILABLE']?_0x4c1893['append'](_0x2cd8fe):_0x4c1893['appendChild'](_0x2cd8fe);

},'appendToBody':function(_0x9e10c7){
this['JQUERYAVAILABLE']?$('body')['append'](_0x9e10c7):document['body']['appendChild'](_0x9e10c7);

},'resize':function(_0x43dced,_0x46ffb2,_0x6c6b9){
if(this['JQUERYAVAILABLE'])_0x43dced['width'](_0x46ffb2['toFixed'](0x2)),_0x43dced['height'](_0x6c6b9['toFixed'](0x2));
else{
var _0x29bb18=_0x43dced['style']['visibility'];
_0x46ffb2='width:'+_0x46ffb2['toFixed'](0x2)+'px;
\x20height:'+_0x6c6b9['toFixed'](0x2)+'px;
',this['attr'](_0x43dced,'style',_0x46ffb2),_0x43dced['style']['visibility']=_0x29bb18;

}
},'resizeOffsetLeft':function(_0xf7a990,_0x4d98de,_0x38242c,_0x4b62d7){
if(this['JQUERYAVAILABLE'])_0xf7a990['width'](_0x4d98de['toFixed'](0x2)),_0xf7a990['height'](_0x38242c['toFixed'](0x2)),_0xf7a990['css']('left',_0x4b62d7);
else{
var _0x61a9c5=_0xf7a990['style']['visibility'];
_0x4d98de='width:'+_0x4d98de['toFixed'](0x2)+'px;
\x20height:'+_0x38242c['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4b62d7['toFixed'](0x2)+'px;
',this['attr'](_0xf7a990,'style',_0x4d98de),_0xf7a990['style']['visibility']=_0x61a9c5;

}
},'resizeOffset':function(_0x1796c6,_0x3aab87,_0x4116bf,_0x16042f,_0x2e6872){
if(this['JQUERYAVAILABLE'])_0x1796c6['width'](_0x3aab87['toFixed'](0x2)),_0x1796c6['height'](_0x4116bf['toFixed'](0x2)),_0x1796c6['css']('left',_0x16042f),_0x1796c6['css']('top',_0x2e6872);
else{
var _0x586dfd=_0x1796c6['style']['visibility'];
_0x3aab87='width:'+_0x3aab87['toFixed'](0x2)+'px;
\x20height:'+_0x4116bf['toFixed'](0x2)+'px;
\x20left:\x20'+_0x16042f['toFixed'](0x2)+'px;
\x20top:\x20'+_0x2e6872['toFixed'](0x2)+'px;
',this['attr'](_0x1796c6,'style',_0x3aab87),_0x1796c6['style']['visibility']=_0x586dfd;

}
},'css':function(_0x2ad5d0,_0x26cf40){
if(this['JQUERYAVAILABLE'])_0x2ad5d0['css'](_0x26cf40);
else{
var _0x55bd77='',_0x202744;
for(_0x202744 in _0x26cf40)_0x55bd77+=_0x202744+':'+_0x26cf40[_0x202744]+';
';
this['attr'](_0x2ad5d0,'style',_0x55bd77);

}
},'getOffsets':function(_0x300530){
return this['JQUERYAVAILABLE']?(_0x300530=_0x300530['offset'](),{
'left':_0x300530['left'],'top':_0x300530['top']
}):{
'left':_0x300530['offsetLeft'],'top':_0x300530['offsetTop']
};

},'attr':function(_0x3f0e51,_0x4d7cac,_0x30c40f){
if('undefined'===typeof _0x30c40f)return this['JQUERYAVAILABLE']?_0x3f0e51['attr'](_0x4d7cac):_0x3f0e51['getAttribute'](_0x4d7cac);
this['JQUERYAVAILABLE']?_0x3f0e51['attr'](_0x4d7cac,_0x30c40f):_0x3f0e51['setAttribute'](_0x4d7cac,_0x30c40f);

},'show':function(_0x490858){
_0x490858&&'undefined'!==typeof _0x490858&&(this['JQUERYAVAILABLE']?(_0x490858['show'](),_0x490858['css']('visibility','visible')):_0x490858&&(_0x490858['style']?_0x490858['style']['visibility']='visible':_0x490858[0x0]&&(_0x490858[0x0]['style']['visibility']='visible')));

},'hide':function(_0x1fd25c){
_0x1fd25c&&'undefined'!==typeof _0x1fd25c&&(this['JQUERYAVAILABLE']?(_0x1fd25c['hide'](),_0x1fd25c['css']('visibility','hidden')):_0x1fd25c&&(_0x1fd25c['style']?_0x1fd25c['style']['visibility']='hidden':_0x1fd25c[0x0]&&(_0x1fd25c[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x521b8c){
for(var _0x31e3fe=window['location']['search']['substring'](0x1)['split']('&'),_0x231dde=0x0;
_0x231dde<_0x31e3fe['length'];
_0x231dde++){
var _0x48e5d7=_0x31e3fe[_0x231dde]['match'](/([^=]+?)=(.+)/);
if(_0x48e5d7&&decodeURIComponent(_0x48e5d7[0x1])==_0x521b8c)return decodeURIComponent(_0x48e5d7[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x46c6db=this['getQueryVariable']('device');
if(_0x46c6db)switch(_0x46c6db){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x3b52ca=this['getQueryVariable']('force-rotate');
if(_0x3b52ca)switch(_0x3b52ca){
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
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x2d0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x500)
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
},'init':function(_0x4b101c){
this['domHandler']=_0x4b101c;
if('undefined'===typeof _0x4b101c)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x3333cd=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x3333cd['x'],this['mobile']['actualSize']['y']/_0x3333cd['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x1c7b3a=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x1c7b3a=_0x1c7b3a['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x3333cd['x']*_0x1c7b3a,this['mobile']['actualSize']['y']=_0x3333cd['y']*_0x1c7b3a,this['scaleRatioMultiplier']['x']=_0x1c7b3a,this['scaleRatioMultiplier']['y']=_0x1c7b3a;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x3333cd=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x3333cd['x'],this['desktop']['actualSize']['y']/_0x3333cd['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x1c7b3a=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x1c7b3a=_0x1c7b3a['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x3333cd['x']*_0x1c7b3a,this['desktop']['actualSize']['y']=_0x3333cd['y']*_0x1c7b3a,this['scaleRatioMultiplier']['x']=_0x1c7b3a,this['scaleRatioMultiplier']['y']=_0x1c7b3a);

},'resizeLayers':function(){
for(var _0x2cea62=0x0;
_0x2cea62<this['coreDivsToResize']['length'];
_0x2cea62++){
var _0xff984d=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2cea62]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x5754f2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x184f1f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x5754f2&&(_0x5754f2=0x0),0x0>_0x184f1f&&(_0x184f1f=0x0),ig['domHandler']['resizeOffset'](_0xff984d,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x5754f2,_0x184f1f);
var _0xbdd268=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xff984d,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0xbdd268=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x5754f2=Math['min'](_0xbdd268['x'],_0xbdd268['y']),_0xbdd268=this['mobile']['actualResolution']['y']*_0x5754f2,_0x167b13=this['mobile']['actualResolution']['x']*_0x5754f2,_0x5754f2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0xbdd268/0x2),_0x184f1f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x167b13/0x2);
0x0>_0x5754f2&&(_0x5754f2=0x0),0x0>_0x184f1f&&(_0x184f1f=0x0),ig['domHandler']['resizeOffset'](_0xff984d,Math['floor'](_0xbdd268),Math['floor'](_0x167b13),_0x5754f2,_0x184f1f);

}
}
}else ig['domHandler']['resize'](_0xff984d,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xff984d,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x5754f2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x184f1f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x5754f2&&(_0x5754f2=0x0),0x0>_0x184f1f&&(_0x184f1f=0x0),ig['domHandler']['resizeOffset'](_0xff984d,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5754f2,_0x184f1f));

}for(var _0x46ba34 in this['adsToResize'])_0x2cea62=ig['domHandler']['getElementById']('#'+_0x46ba34),_0xff984d=ig['domHandler']['getElementById']('#'+_0x46ba34+'-Box'),_0xbdd268=(window['innerWidth']-this['adsToResize'][_0x46ba34]['box-width'])/0x2+'px',_0x5754f2=(window['innerHeight']-this['adsToResize'][_0x46ba34]['box-height'])/0x2+'px',_0x2cea62&&ig['domHandler']['css'](_0x2cea62,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xff984d&&ig['domHandler']['css'](_0xff984d,{
'left':_0xbdd268,'top':_0x5754f2
});
_0x2cea62=ig['domHandler']['getElementById']('#canvas'),_0xff984d=ig['domHandler']['getOffsets'](_0x2cea62),_0x2cea62=_0xff984d['left'],_0xff984d=_0xff984d['top'],_0xbdd268=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x46ba34 in this['dynamicClickableEntityDivs']){
_0x5754f2=ig['domHandler']['getElementById']('#'+_0x46ba34);
if(ig['ua']['mobile']){
var _0x167b13=this['dynamicClickableEntityDivs'][_0x46ba34]['entity_pos_x'],_0x3fc597=this['dynamicClickableEntityDivs'][_0x46ba34]['entity_pos_y'],_0x115b4e=this['dynamicClickableEntityDivs'][_0x46ba34]['width'],_0x184f1f=this['dynamicClickableEntityDivs'][_0x46ba34]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x167b13=Math['floor'](_0x2cea62+_0x167b13*this['scaleRatioMultiplier']['x'])+'px',_0x3fc597=Math['floor'](_0xff984d+_0x3fc597*this['scaleRatioMultiplier']['y'])+'px',_0x115b4e=Math['floor'](_0x115b4e*this['scaleRatioMultiplier']['x'])+'px',_0x184f1f=Math['floor'](_0x184f1f*this['scaleRatioMultiplier']['y'])+'px'):(_0x167b13=Math['floor'](_0x167b13*this['sizeRatio']['x'])+'px',_0x3fc597=Math['floor'](_0x3fc597*this['sizeRatio']['y'])+'px',_0x115b4e=Math['floor'](_0x115b4e*this['sizeRatio']['x'])+'px',_0x184f1f=Math['floor'](_0x184f1f*this['sizeRatio']['y'])+'px');

}else _0x167b13=this['dynamicClickableEntityDivs'][_0x46ba34]['entity_pos_x'],_0x3fc597=this['dynamicClickableEntityDivs'][_0x46ba34]['entity_pos_y'],_0x115b4e=this['dynamicClickableEntityDivs'][_0x46ba34]['width'],_0x184f1f=this['dynamicClickableEntityDivs'][_0x46ba34]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x167b13=Math['floor'](_0x167b13*this['sizeRatio']['x'])+'px',_0x3fc597=Math['floor'](_0x3fc597*this['sizeRatio']['y'])+'px',_0x115b4e=Math['floor'](_0x115b4e*this['sizeRatio']['x'])+'px',_0x184f1f=Math['floor'](_0x184f1f*this['sizeRatio']['y'])+'px'):(_0x167b13=Math['floor'](_0x2cea62+_0x167b13*this['scaleRatioMultiplier']['x'])+'px',_0x3fc597=Math['floor'](_0xff984d+_0x3fc597*this['scaleRatioMultiplier']['y'])+'px',_0x115b4e=Math['floor'](_0x115b4e*this['scaleRatioMultiplier']['x'])+'px',_0x184f1f=Math['floor'](_0x184f1f*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x5754f2,{
'float':'left','position':'absolute','left':_0x167b13,'top':_0x3fc597,'width':_0x115b4e,'height':_0x184f1f,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x46ba34]['font-size']&&ig['domHandler']['css'](_0x5754f2,{
'font-size':this['dynamicClickableEntityDivs'][_0x46ba34]['font-size']*_0xbdd268+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2c9938=!0x1,_0x2c9938=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x156fe9=this['domHandler']['getElementById']('#orientate'),_0x3d802b=this['domHandler']['getElementById']('#game');
_0x2c9938?(this['domHandler']['show'](_0x156fe9),this['domHandler']['hide'](_0x3d802b),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x3d802b),this['domHandler']['hide'](_0x156fe9),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1af486 in this['adsToResize']){
var _0x1236fb=ig['domHandler']['getElementById']('#'+_0x1af486),_0x285855=ig['domHandler']['getElementById']('#'+_0x1af486+'-Box'),_0x4c4aff=(window['innerWidth']-this['adsToResize'][_0x1af486]['box-width'])/0x2+'px',_0x366e7f=(window['innerHeight']-this['adsToResize'][_0x1af486]['box-height'])/0x2+'px';
_0x1236fb&&ig['domHandler']['css'](_0x1236fb,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x285855&&ig['domHandler']['css'](_0x285855,{
'left':_0x4c4aff,'top':_0x366e7f
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x348f7d){
return _0x348f7d['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x41033d){
return _0x41033d['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xc8dec1){
return _0xc8dec1['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x7ec328){
window['scrollTo'](0x0,0x1),_0x7ec328['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x5c13c0=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x217c72='ontouchstart'in document['documentElement'];
if(_0x5c13c0&&_0x217c72){
var _0x531730=_0x5c13c0=!0x1,_0x4a6543=0x0,_0x129615=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x5c13c0=!0x0);

}catch(_0x36322b){

}try{
if(_0x5c13c0)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x9c65a5){

}_0x5c13c0=document['head']||document['body'],_0x217c72=document['createElement']('style'),_0x217c72['type']='text/css',_0x217c72['styleSheet']?_0x217c72['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x217c72['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x5c13c0['appendChild'](_0x217c72);
try{
addEventListener('test',null,{
get 'passive'(){
_0x531730=!0x0;

}
});

}catch(_0x6abf14){

}document['addEventListener']('touchstart',function(_0x38e039){
0x1===_0x38e039['touches']['length']&&(_0x4a6543=_0x38e039['touches'][0x0]['clientY'],_0x129615=0x0===window['pageYOffset']);

},!!_0x531730&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x54d9f4){
var _0x178fae;
if(_0x178fae=_0x129615){
_0x129615=!0x1,_0x178fae=_0x54d9f4['touches'][0x0]['clientY'];
var _0x194d9f=_0x178fae-_0x4a6543;
_0x178fae=(_0x4a6543=_0x178fae,0x0<_0x194d9f);

}if(_0x178fae)return _0x54d9f4['preventDefault']();

},!!_0x531730&&{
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
},'run':function(_0x3d7571,_0x51be41){
if(this['apiAvailable'][_0x3d7571])this['apiAvailable'][_0x3d7571](_0x51be41);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x372393){
this['debug']&&console['log']('play\x20sound\x20',_0x372393);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x462e2c){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x462e2c?this['stayMuteFlag']=!0x0:_0x462e2c&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x367e9b){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x367e9b?this['stayMuteFlag']=!0x1:_0x367e9b&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5748de,_0xdf107c){
this['parent'](_0x5748de,_0xdf107c);
for(var _0x16b8e2 in _0x5748de)this['soundList'][_0x16b8e2]=_0x16b8e2,ig['music']['add'](_0x5748de[_0x16b8e2]['path']+'.*',_0x16b8e2);
_0xdf107c&&_0xdf107c['loop']&&(ig['music']['loop']=_0xdf107c['loop']);

},'play':function(_0x50f16a){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x50f16a?ig['music']['play'](_0x50f16a):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0xfb7b33){
console['log']('impactmusic:',_0xfb7b33),ig['music']['volume']=0x0>_0xfb7b33?0x0:isNaN(_0xfb7b33)?0x1:0x1<_0xfb7b33?0x1:_0xfb7b33;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5c8b60){
this['parent'](_0x5c8b60),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x4c4ad1){
this['parent'](_0x4c4ad1),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x2f1da9,_0x12778e){
this['parent'](_0x2f1da9,_0x12778e);
for(var _0x56ebfc in _0x2f1da9){
var _0x2ea3fa=new ig['Sound'](_0x2f1da9[_0x56ebfc]['path']+'.*');
this['soundList'][_0x56ebfc]=_0x2ea3fa;

}
},'play':function(_0x179ddc){
this['stayMuteFlag']||('object'===typeof _0x179ddc?(console['log'](_0x179ddc+'\x20exists'),_0x179ddc['play']()):'string'===typeof _0x179ddc&&this['soundList'][_0x179ddc]['play']());

},'stop':function(_0x53b7b5){
this['parent'](_0x53b7b5),_0x53b7b5['stop']();

},'volume':function(_0x213352){
ig['soundManager']['volume']=0x0>_0x213352?0x0:isNaN(_0x213352)?0x1:0x1<_0x213352?0x1:_0x213352;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0xcf641){
this['parent'](_0xcf641),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x4a30d3){
this['parent'](_0x4a30d3),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x454108,_0x1751d3){
this['parent'](_0x454108,_0x1751d3);
for(var _0x4fc721 in _0x454108){
var _0x4f00fb=_0x454108[_0x4fc721]['path'],_0x4f00fb=new Howl({
'src':[_0x4f00fb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4f00fb+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x4fc721]=_0x4f00fb;

}
},'play':function(_0xf6ac8e){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xf6ac8e?_0xf6ac8e['play']():'string'===typeof _0xf6ac8e&&this['soundList'][_0xf6ac8e]['play']());

},'stop':function(_0x5b1a4f){
this['parent'](_0x5b1a4f),'object'===typeof _0x5b1a4f?_0x5b1a4f['stop']():'string'===typeof _0x5b1a4f&&this['soundList'][_0x5b1a4f]['stop']();

},'volume':function(_0x58b3fb){
for(var _0x47aeb6 in this['soundList']){
if(0x0>_0x58b3fb){
this['soundList'][_0x47aeb6]['volume'](0x0);
break;

}isNaN(_0x58b3fb)?this['soundList'][_0x47aeb6]['volume'](0x1):0x1<_0x58b3fb?this['soundList'][_0x47aeb6]['volume'](0x1):this['soundList'][_0x47aeb6]['volume'](_0x58b3fb);

}
},'getVolume':function(){
for(var _0x4b8216 in this['soundList'])return this['soundList'][_0x4b8216]['volume']();

},'mute':function(_0x7fcef3){
this['parent'](_0x7fcef3),Howler['mute'](!0x0);

},'unmute':function(_0x274519){
this['parent'](_0x274519),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x120479,_0x3a2d0c){
this['parent'](_0x120479,_0x3a2d0c);
for(var _0x13871c in _0x120479){
var _0x1818d5=_0x120479[_0x13871c]['path'],_0x1818d5=new Howl({
'src':[_0x1818d5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1818d5+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x13871c]=_0x1818d5;

}
},'play':function(_0x5ece43){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x5ece43)this['bgmPlaying']=!0x0,_0x5ece43['play']();
else{
if('string'===typeof _0x5ece43)this['bgmPlaying']=!0x0,this['soundList'][_0x5ece43]['play']();
else for(var _0x234c60 in this['soundList']){
this['soundList'][_0x234c60]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x3bab8f){
this['parent'](_0x3bab8f);
if(this['bgmPlaying']){
for(var _0x195364 in this['soundList'])this['soundList'][_0x195364]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xfb0531){
console['log']('howler',_0xfb0531);
for(var _0x57c1fe in this['soundList']){
if(0x0>_0xfb0531){
this['soundList'][_0x57c1fe]['volume'](0x0);
break;

}isNaN(_0xfb0531)?this['soundList'][_0x57c1fe]['volume'](0x1):0x1<_0xfb0531?this['soundList'][_0x57c1fe]['volume'](0x1):this['soundList'][_0x57c1fe]['volume'](_0xfb0531);

}
},'getVolume':function(){
for(var _0x3369b6 in this['soundList'])return this['soundList'][_0x3369b6]['volume']();

},'mute':function(_0x58a2a4){
this['parent'](_0x58a2a4),Howler['mute'](!0x0);

},'unmute':function(_0x142b2a){
this['parent'](_0x142b2a),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1af881,_0x472448){
this['parent'](_0x1af881,_0x472448);
for(var _0x25ae54 in _0x1af881){
this['soundList'][_0x25ae54]=_0x25ae54;
var _0x485aea=_0x1af881[_0x25ae54]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x485aea+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x485aea+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1af881[_0x25ae54]['startMp3'],'end':_0x1af881[_0x25ae54]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1b8e3e){
console['log']('jukebox:',_0x1b8e3e),0x0>=_0x1b8e3e?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1b8e3e)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1b8e3e?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1b8e3e);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x15604d){
this['parent'](_0x15604d),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x2c2fad){
this['parent'](_0x2c2fad),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4b4a77){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1606bb){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4b345f){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4b4a77));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4b4a77,this['initWebAudio'](_0x4b4a77));

},'initWebAudio':function(_0x371e02){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2deb30='start',_0x3b73d6='stop',_0x185211=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x185211['start']&&(_0x2deb30='noteOn'),this['webaudio']['compatibility']['start']=_0x2deb30,'function'!==typeof _0x185211['stop']&&(_0x3b73d6='noteOff'),this['webaudio']['compatibility']['stop']=_0x3b73d6;
for(var _0x32d1c3 in _0x371e02){
this['soundList'][_0x32d1c3]=_0x32d1c3;
var _0x3b73d6=_0x371e02[_0x32d1c3]['path'],_0x2deb30=_0x3b73d6+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2a1c3a=_0x3b73d6+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2a1c3a=_0x2deb30):(_0x3b73d6=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3b73d6['indexOf']('safari')&&-0x1>=_0x3b73d6['indexOf']('chrome')&&(_0x2a1c3a=_0x2deb30),_0x3b73d6['indexOf']('win64')&&(_0x2a1c3a=_0x2deb30));
var _0x47aeff=new XMLHttpRequest();
_0x47aeff['open']('GET',_0x2a1c3a,!0x0),_0x47aeff['responseType']='arraybuffer',_0x47aeff['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x47aeff['response'],function(_0x4010dd){
this['webaudio']['buffer']=_0x4010dd,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2a1c3a+'\x22.');

});

}['bind'](this),_0x47aeff['send']();
if(0x4==_0x47aeff['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x52ca8d){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x371e02));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x497d01=function(){
var _0x423149=webaudio['context'],_0x4de0db=_0x423149['createBuffer'](0x1,0x1,0x5622),_0x23d2a9=_0x423149['createBufferSource']();
_0x23d2a9['buffer']=_0x4de0db,_0x23d2a9['connect'](_0x423149['destination']),'undefined'===typeof _0x23d2a9['start']?_0x23d2a9['noteOn'](0x0):_0x23d2a9['start'](0x0),setTimeout(function(){
(_0x23d2a9['playbackState']===_0x23d2a9['PLAYING_STATE']||_0x23d2a9['playbackState']===_0x23d2a9['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x497d01,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x497d01,!0x1);

}
},'initHTML5Audio':function(_0x45fa4d){
if(this['useHTML5Audio']&&this['audio']){
var _0x3c9dd7=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x3c9dd7['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x3c9dd7['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3c9dd7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3c9dd7['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3c9dd7['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x3c9dd7['canPlayType']('audio/x-m4a;
')||_0x3c9dd7['canPlayType']('audio/m4a;
')||_0x3c9dd7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3c9dd7['canPlayType']('audio/x-mp4;
')||_0x3c9dd7['canPlayType']('audio/mp4;
')||_0x3c9dd7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3c9dd7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x20c5d5 in _0x45fa4d){
this['soundList'][_0x20c5d5]=_0x20c5d5;
var _0x303426=_0x45fa4d[_0x20c5d5]['path'],_0x3c9dd7=_0x303426+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x303426=_0x303426+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x27e196=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x27e196=_0x3c9dd7:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x27e196=_0x303426);
if(_0x27e196){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x27e196=_0x303426):(_0x45fa4d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x45fa4d['indexOf']('safari')&&-0x1>=_0x45fa4d['indexOf']('chrome')&&(_0x27e196=_0x303426)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x27e196,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x27e196,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0xc19f1c=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0xc19f1c,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0xc19f1c,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x4a093e,_0x396a2c){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x396a2c&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1fbee9='start',_0x2cf7c9='stop',_0x3b8076=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3b8076['start']&&(_0x1fbee9='noteOn'),this['webaudio']['compatibility']['start']=_0x1fbee9,'function'!==typeof _0x3b8076['stop']&&(_0x2cf7c9='noteOff'),this['webaudio']['compatibility']['stop']=_0x2cf7c9,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x5a1ef3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4a093e||isNaN(_0x4a093e))_0x4a093e=0x0,this['pausedTime']&&(_0x4a093e=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4a093e,this['webaudio']['buffer']['duration']-_0x4a093e),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4a093e));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4a093e);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x5a1890=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x4a093e)&&(_0x4a093e=0x0,this['pausedTime']&&(_0x4a093e=this['pausedTime'])),_0x1fbee9=this['_duration']-_0x4a093e,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2f74f5=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x2f74f5;

}this['play']();

}['bind'](this),0x3e8*_0x1fbee9+this['playDelay']),0x4===_0x5a1890['readyState']||!_0x5a1890['readyState']&&navigator['isCocoonJS'])_0x5a1890['readyState']=0x4,_0x5a1890['currentTime']=_0x4a093e,_0x5a1890['muted']=this['muteFlag']||_0x5a1890['muted'],_0x5a1890['volume']=this['_volume'],setTimeout(function(){
_0x5a1890['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x6af378=function(){
typeof('function'==this['play'])&&(this['play'](),_0x5a1890['removeEventListener']('canplaythrough',_0x6af378,!0x1));

}['bind'](this);
_0x5a1890['addEventListener']('canplaythrough',_0x6af378,!0x1);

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
var _0x2c9b17=this['audio'];
0x4==_0x2c9b17['readyState']&&(this['pausedTime']=_0x2c9b17['currentTime'],_0x2c9b17['currentTime']=0x0,_0x2c9b17['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x24a543){
if(isNaN(_0x24a543)||null==_0x24a543)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x24a543,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1b4ecc){
this['parent'](_0x1b4ecc),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x517aae){
this['parent'](_0x517aae),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'kittyopeningSound':{
'path':'media/audio/opening/kittyopening'
},'staticSound':{
'path':'media/audio/play/static'
},'openingSound':{
'path':'media/audio/opening/opening'
},'click':{
'path':'media/audio/click'
},'jump':{
'path':'media/audio/jump'
},'step':{
'path':'media/audio/step'
},'thump':{
'path':'media/audio/thump'
},'fight':{
'path':'media/audio/fight'
},'bear':{
'path':'media/audio/bear'
},'speedUp':{
'path':'media/audio/boost'
},'shield':{
'path':'media/audio/shield'
},'die':{
'path':'media/audio/NegativeAlert'
}
},'bgm':{
'background':{
'path':'media/audio/bgm_Jungle','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x590485){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x590485);

},'muteBGM':function(_0x3f7790){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3f7790);

},'unmuteSFX':function(_0x256e28){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x256e28);

},'unmuteBGM':function(_0x27d997){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x27d997);

},'muteAll':function(_0x11dfc9){
this['muteSFX'](_0x11dfc9),this['muteBGM'](_0x11dfc9);

},'unmuteAll':function(_0x27610b){
this['unlockWebAudio'](),this['unmuteSFX'](_0x27610b),this['unmuteBGM'](_0x27610b);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x8abf42;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x1b5573=this['bgmPlayer']['jukeboxPlayer'];
if(_0x1b5573){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x8abf42=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x5b33a6=0.1;
ig['ua']['mobile']&&(_0x5b33a6=0.115,ig['ua']['android']&&(_0x5b33a6=0.45,_0x8abf42&&(_0x5b33a6=0.3))),_0x1b5573['settings']['spritemap']['music']&&(_0x8abf42=_0x1b5573['settings']['spritemap']['music']['end']-_0x5b33a6,_0x1b5573['getCurrentTime']()>=_0x8abf42&&(_0x8abf42=_0x1b5573['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x1b5573['play'](_0x8abf42,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5b33a6)):_0x1b5573['setCurrentTime'](_0x8abf42)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x8abf42=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x5b33a6=0.1,ig['ua']['mobile']&&(_0x5b33a6=0.115,ig['ua']['android']&&(_0x5b33a6=0.45,_0x8abf42&&(_0x5b33a6=0.3))),_0x1b5573=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x1b5573=0.05),ig['music']['currentTrack']&&(_0x8abf42=ig['music']['currentTrack']['duration']-_0x5b33a6,ig['music']['currentTrack']['currentTime']>=_0x8abf42&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x1b5573,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5b33a6)):ig['music']['currentTrack']['currentTime']=_0x1b5573)));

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
var _0x127fec=null;
return this['browserPrefixes']['forEach'](function(_0xffda21){
if(this['getHiddenPropertyName'](_0xffda21)in document)return _0x127fec=_0xffda21;

}['bind'](this)),_0x127fec;

},'getHiddenPropertyName':function(_0x4b0d02){
return _0x4b0d02?_0x4b0d02+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x383461){
return(_0x383461?_0x383461:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x26e383){
return _0x26e383?_0x26e383+'VisibilityState':'visibilityState';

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

},'focus':function(_0x47d950){
window['focus']&&_0x47d950&&window['focus']();

},'handleDelayedEvent':function(_0x146458){
if(!this['hasView']()||'pause'===_0x146458['type']||'pageHide'===_0x146458['type']||'blur'===_0x146458['type']||'focusout'===_0x146458['type']){
if('blur'===_0x146458['type']||'focusout'===_0x146458['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x146458);

}if('focus'===_0x146458['type']||'focusin'===_0x146458['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x146458);

},'startDelayedEventHandler':function(_0x59228){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x11ff57){
this['handleDelayedEvent'](_0x11ff57);

}['bind'](this,_0x59228),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x59228):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x48dcf7){
this['handleDelayedEvent'](_0x48dcf7);

}['bind'](this,_0x59228),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x59228):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1efd14){
this['handleDelayedEvent'](_0x1efd14);

}['bind'](this,_0x59228),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x59228);

},'onChange':function(_0x2546f6){
this['startDelayedEventHandler'](_0x2546f6);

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

},'isSet':function(_0x5efbf0){
return null!==this['get'](_0x5efbf0);

},'initUnset':function(_0x4d7488,_0x26e989){
null===this['get'](_0x4d7488)&&this['set'](_0x4d7488,_0x26e989);

},'get':function(_0x5b52e0){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5b52e0));

}catch(_0x22d314){
return window['localStorage']['getItem'](_0x5b52e0);

}
},'getInt':function(_0x5a3878){
return~~this['get'](_0x5a3878);

},'getFloat':function(_0x233149){
return parseFloat(this['get'](_0x233149));

},'getBool':function(_0x4a3b8c){
return!!this['get'](_0x4a3b8c);

},'key':function(_0x1d8ae1){
return this['isCapable']()?window['localStorage']['key'](_0x1d8ae1):null;

},'set':function(_0xba5b85,_0x3b2d53){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xba5b85,JSON['stringify'](_0x3b2d53));

}catch(_0x51be97){
console['log'](_0x51be97);

}
},'setHighest':function(_0x10e415,_0x2a9d03){
_0x2a9d03>this['getFloat'](_0x10e415)&&this['set'](_0x10e415,_0x2a9d03);

},'remove':function(_0x37496e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x37496e);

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
for(var _0x5bc979 in this['bindings']){
this[_0x5bc979]=_0x5bc979;
for(var _0x1fb976=0x0;
_0x1fb976<this['bindings'][_0x5bc979]['length'];
_0x1fb976++)ig['input']['bind'](this['bindings'][_0x5bc979][_0x1fb976],_0x5bc979);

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
for(var _0x4fb1c5 in this['bindings']){
this[_0x4fb1c5]=_0x4fb1c5;
for(var _0x15fd96=0x0;
_0x15fd96<this['bindings'][_0x4fb1c5]['length'];
_0x15fd96++)ig['input']['bind'](this['bindings'][_0x4fb1c5][_0x15fd96],_0x4fb1c5);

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
var _0x380b2a=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x380b2a&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x380b2a;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2f49f3){
return'object'==typeof _0x2f49f3?_0x2f49f3['pressed']:0x1==_0x2f49f3;

},'buttonDown':function(_0x3ecc04){
if(_0x3ecc04=this['bindings'][_0x3ecc04])this['states'][_0x3ecc04]=!0x0,this['downLocks'][_0x3ecc04]||(this['presses'][_0x3ecc04]=!0x0,this['downLocks'][_0x3ecc04]=!0x0);

},'buttonUp':function(_0x13fe70){
if((_0x13fe70=this['bindings'][_0x13fe70])&&this['downLocks'][_0x13fe70]&&!this['upLocks'][_0x13fe70])this['states'][_0x13fe70]=!0x1,this['releases'][_0x13fe70]=!0x0,this['upLocks'][_0x13fe70]=!0x0;

},'clearPressed':function(){
for(var _0x5b7ed5 in this['releases'])this['states'][_0x5b7ed5]=!0x1,this['downLocks'][_0x5b7ed5]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x3994b9,_0x2d95c5){
this['bindings'][_0x3994b9]=_0x2d95c5;

},'unbind':function(_0x2e92bf){
this['releases'][this['bindings'][_0x2e92bf]]=!0x0,this['bindings'][_0x2e92bf]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x539b7b){
return this['states'][_0x539b7b];

},'pressed':function(_0x14e78c){
return this['presses'][_0x14e78c];

},'released':function(_0x53a756){
return this['releases'][_0x53a756];

},'clamp':function(_0x2b399b,_0x7695b7,_0x193841){
return _0x2b399b<_0x7695b7?_0x7695b7:_0x2b399b>_0x193841?_0x193841:_0x2b399b;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x345b3d in this['bindings']){
for(var _0x1fa8f2=!0x1,_0x2c1401=0x0;
_0x2c1401<this['list']['length'];
_0x2c1401++){
var _0x4261ea=this['list'][_0x2c1401];
if(_0x4261ea&&_0x4261ea['buttons']&&this['buttonPressed'](_0x4261ea['buttons'][_0x345b3d])){
_0x1fa8f2=!0x0;
break;

}
}_0x1fa8f2?this['buttonDown'](_0x345b3d):this['buttonUp'](_0x345b3d);

}for(_0x2c1401=0x0;
_0x2c1401<this['list']['length'];
_0x2c1401++)if((_0x4261ea=this['list'][_0x2c1401])&&_0x4261ea['axes']){
_0x345b3d=_0x4261ea['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x1fa8f2=_0x4261ea['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x191e4a=_0x4261ea['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4261ea=_0x4261ea['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x345b3d)?0x0:_0x345b3d,this['leftStick']['y']+=isNaN(_0x1fa8f2)?0x0:_0x1fa8f2,this['rightStick']['x']+=isNaN(_0x191e4a)?0x0:_0x191e4a,this['rightStick']['y']+=isNaN(_0x4261ea)?0x0:_0x4261ea;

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
for(var _0x42d17e in this['bindings'])for(var _0x301feb=0x0;
_0x301feb<this['bindings'][_0x42d17e]['length'];
_0x301feb++)ig['gamepadInput']['bind'](this['bindings'][_0x42d17e][_0x301feb],_0x42d17e);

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
for(var _0x4a3762=[],_0x397e4c=0x0;
_0x397e4c<ig['multitouchInput']['touches']['length'];
_0x397e4c++){
var _0x4d698a=ig['multitouchInput']['touches'][_0x397e4c];
_0x4a3762['push']({
'x':_0x4d698a['x'],'y':_0x4d698a['y']
});

}return _0x4a3762;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x52de9a){
if(ig['ua']['touchDevice']){
var _0x44823e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1a67a8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x44823e=ig['system']['scale']*(_0x44823e/ ig['system']['realWidth']),_0x1a67a8=ig['system']['scale']*(_0x1a67a8/ ig['system']['realHeight']);
if(_0x52de9a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x52de9a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x21907c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x21907c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1919a5=0x0;
_0x1919a5<_0x52de9a['touches']['length'];
_0x1919a5++){
var _0x2f3631=_0x52de9a['touches'][_0x1919a5];
_0x2f3631&&this['touches']['push']({
'x':(_0x2f3631['clientX']-_0x21907c['left'])/_0x44823e,'y':(_0x2f3631['clientY']-_0x21907c['top'])/_0x1a67a8
});

}
}else this['windowMove'](_0x52de9a);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1b62df){

}
},'touchdown':function(_0xc53e05){
var _0x18bd88=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x499906=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x18bd88=ig['system']['scale']*(_0x18bd88/ ig['system']['realWidth']),_0x499906=ig['system']['scale']*(_0x499906/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0xc53e05);
else{
if(ig['ua']['touchDevice']&&_0xc53e05['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xc53e05['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x50170e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x50170e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xbd933d=0x0;
_0xbd933d<_0xc53e05['touches']['length'];
_0xbd933d++){
var _0x1b68a0=_0xc53e05['touches'][_0xbd933d];
_0x1b68a0&&this['touches']['push']({
'x':(_0x1b68a0['clientX']-_0x50170e['left'])/_0x18bd88,'y':(_0x1b68a0['clientY']-_0x50170e['top'])/_0x499906
});

}
}
}
},'touchup':function(_0x37cb08){
var _0x168063=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x168063=ig['system']['scale']*(_0x168063/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x37cb08);
else{
this['lastEventUp']=_0x37cb08;
var _0x9ed225={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x9ed225=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x37cb08=(_0x37cb08['changedTouches'][0x0]['clientX']-_0x9ed225['left'])/_0x168063;
for(_0x168063=0x0;
_0x168063<this['touches']['length'];
_0x168063++)this['touches'][_0x168063]['x']>=_0x37cb08-0x28&&this['touches'][_0x168063]['x']<=_0x37cb08+0x28&&this['touches']['splice'](_0x168063,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x48a5d0){

}
},'windowKeyDown':function(_0x4df334){
var _0x5b8c34=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x48a2c8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5b8c34=ig['system']['scale']*(_0x5b8c34/ ig['system']['realWidth']),_0x48a2c8=ig['system']['scale']*(_0x48a2c8/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x59658d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x59658d=ig['system']['canvas']['getBoundingClientRect']()),_0x4df334=_0x4df334['changedTouches']?_0x4df334['changedTouches']:[_0x4df334];
for(var _0x46ddac=0x0;
_0x46ddac<_0x4df334['length'];
++_0x46ddac){
for(var _0x4eaa6a=_0x4df334[_0x46ddac],_0x3231cb='undefined'!=typeof _0x4eaa6a['identifier']?_0x4eaa6a['identifier']:'undefined'!=typeof _0x4eaa6a['pointerId']?_0x4eaa6a['pointerId']:0x1,_0x157f60=(_0x4eaa6a['clientX']-_0x59658d['left'])/_0x5b8c34,_0x4eaa6a=(_0x4eaa6a['clientY']-_0x59658d['top'])/_0x48a2c8,_0x654757=0x0;
_0x654757<this['touches']['length'];
++_0x654757)this['touches'][_0x654757]['identifier']==_0x3231cb&&this['touches']['splice'](_0x654757,0x1);
this['touches']['push']({
'x':_0x157f60,'y':_0x4eaa6a,'identifier':_0x3231cb
});

}for(_0x5b8c34=0x0;
_0x5b8c34<this['touches']['length'];
_0x5b8c34++);

}
},'windowKeyUp':function(_0x483c94){
_0x483c94='undefined'!=typeof _0x483c94['identifier']?_0x483c94['identifier']:'undefined'!=typeof _0x483c94['pointerId']?_0x483c94['pointerId']:0x1;
for(var _0x2ce4a5=0x0;
_0x2ce4a5<this['touches']['length'];
++_0x2ce4a5)this['touches'][_0x2ce4a5]['identifier']==_0x483c94&&this['touches']['splice'](_0x2ce4a5,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d5d9c){

}
},'windowMove':function(_0x9c1a90){
var _0xb143cf=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xe6fcd9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xb143cf=ig['system']['scale']*(_0xb143cf/ ig['system']['realWidth']),_0xe6fcd9=ig['system']['scale']*(_0xe6fcd9/ ig['system']['realHeight']),_0xdeeec4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xdeeec4=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x4de332='undefined'!=typeof _0x9c1a90['identifier']?_0x9c1a90['identifier']:'undefined'!=typeof _0x9c1a90['pointerId']?_0x9c1a90['pointerId']:0x1,_0xf0c001=0x0;
_0xf0c001<this['touches']['length'];
++_0xf0c001)if(this['touches'][_0xf0c001]['identifier']==_0x4de332){
var _0x27b02e=(_0x9c1a90['clientY']-_0xdeeec4['top'])/_0xe6fcd9;
this['touches'][_0xf0c001]['x']=(_0x9c1a90['clientX']-_0xdeeec4['left'])/_0xb143cf,this['touches'][_0xf0c001]['y']=_0x27b02e;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x130faf){

}
},'clear':function(){
for(var _0x221fd6=0x0;
_0x221fd6<this['released']['length'];
++_0x221fd6)this['released'][_0x221fd6]&&(this['released']['splice'](_0x221fd6,0x1),_0x221fd6--);

},'pollMultitouch':function(_0x418acf){
!this['multitouchCapable']&&0x1<_0x418acf&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x3c51bb,_0x4f9872){
for(var _0x6660ba=0x0;
_0x6660ba<_0x4f9872['length'];
_0x6660ba++)for(var _0x4b23e7=0x0;
_0x4b23e7<_0x3c51bb['length'];
_0x4b23e7++)_0x3c51bb[_0x4b23e7]['identifier']===_0x4f9872[_0x6660ba]['identifier']&&(_0x3c51bb['splice'](_0x4b23e7,0x1),_0x4b23e7--);

},'updateSizeProperties':function(){
var _0x2ee72e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x31ffdb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x2ee72e/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x31ffdb/ ig['system']['realHeight']);

},'upgrade':function(_0x58ede4,_0x368ef5,_0x3e92b2){
var _0x5376f9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5376f9=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3ed976=(_0x3e92b2['clientX']-_0x5376f9['left'])/this['scaleX'],_0x5376f9=(_0x3e92b2['clientY']-_0x5376f9['top'])/this['scaleY'],_0x2929d2=0x0;
_0x2929d2<_0x58ede4['length'];
_0x2929d2++)if(void 0x0!==typeof _0x58ede4[_0x2929d2]['identifier']&&void 0x0!==typeof _0x3e92b2['identifier']&&_0x3e92b2['identifier']===_0x58ede4[_0x2929d2]['identifier']){
_0x58ede4['splice'](_0x2929d2,0x1),_0x368ef5['push']({
'identifier':_0x3e92b2['identifier'],'x':_0x3ed976,'y':_0x5376f9
});
break;

}
},'updateArray':function(_0x4b56fc,_0x3fb551){
var _0x133eb1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x133eb1=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4fc4a8=(_0x3fb551['clientX']-_0x133eb1['left'])/this['scaleX'],_0x133eb1=(_0x3fb551['clientY']-_0x133eb1['top'])/this['scaleY'],_0x4893d6=0x0;
_0x4893d6<_0x4b56fc['length'];
_0x4893d6++)if(void 0x0!==typeof _0x4b56fc[_0x4893d6]['identifier']&&void 0x0!==typeof _0x3fb551['identifier']&&_0x3fb551['identifier']===_0x4b56fc[_0x4893d6]['identifier']){
_0x4b56fc[_0x4893d6]['x']=_0x4fc4a8,_0x4b56fc[_0x4893d6]['y']=_0x133eb1;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x10ba9d,_0x411d00){
null===this['get'](_0x10ba9d)&&this['set'](_0x10ba9d,_0x411d00);

},'set':function(_0xfdecbf,_0x254a18){
this['tempData'][_0xfdecbf]=JSON['stringify'](_0x254a18);

},'setHighest':function(_0xeebcfe,_0x59e71b){
_0x59e71b>this['getFloat'](_0xeebcfe)&&this['set'](_0xeebcfe,_0x59e71b);

},'get':function(_0x2f34f7){
return'undefined'==typeof this['tempData'][_0x2f34f7]?null:JSON['parse'](this['tempData'][_0x2f34f7]);

},'getInt':function(_0x5be2ad){
return~~this['get'](_0x5be2ad);

},'getFloat':function(_0x23df6a){
return parseFloat(this['get'](_0x23df6a));

},'getBool':function(_0x3c7336){
return!!this['get'](_0x3c7336);

},'isSet':function(_0x50999c){
return null!==this['get'](_0x50999c);

},'remove':function(_0x8accec){
delete this['tempData'][_0x8accec];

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

}catch(_0x452ac2){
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

},'press':function(_0x24191e){
return ig['input']['pressed'](_0x24191e)||this['gamepad']&&this['gamepad']['press'](_0x24191e)?!0x0:!0x1;

},'held':function(_0x4dece2){
return ig['input']['state'](_0x4dece2)||this['gamepad']&&this['gamepad']['state'](_0x4dece2)?!0x0:!0x1;

},'release':function(_0x84a024){
return ig['input']['released'](_0x84a024)||this['gamepad']&&this['gamepad']['released'](_0x84a024)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x37e0b0,_0x46489e,_0xb70169,_0x389308,_0xba471){
return _0x37e0b0['x']>_0x46489e+_0x389308||_0x37e0b0['x']<_0x46489e||_0x37e0b0['y']>_0xb70169+_0xba471||_0x37e0b0['y']<_0xb70169?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4fec6c){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x37f0e2){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x37f0e2):null;

},'storageGet':function(_0x3354f6){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x3354f6):null;

},'storageSet':function(_0xc10f83,_0x227fc3){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0xc10f83,_0x227fc3):null;

},'assert':function(_0xecc7eb,_0x2ab782,_0x3b2a7b){
if(_0x2ab782!==_0x3b2a7b)throw'actualValue:'+_0x2ab782+'\x20not\x20equal\x20to\x20testValue:'+_0x3b2a7b+'\x20at\x20'+_0xecc7eb;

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
var _0x4bdfb8=this['storage']['get'](this['storageName']);
if(null===_0x4bdfb8||'undefined'===typeof _0x4bdfb8)_0x4bdfb8=this['initData']();
for(var _0x745126 in _0x4bdfb8)this['sessionData'][_0x745126]=_0x4bdfb8[_0x745126];
this['storage']['set'](this['storageName'],_0x4bdfb8);

},ig['Game']['prototype']['saveAll']=function(){
var _0xf5fbe4=this['storage']['get'](this['storageName']),_0x3f47b2;
for(_0x3f47b2 in _0xf5fbe4)_0xf5fbe4[_0x3f47b2]=this['sessionData'][_0x3f47b2];
this['storage']['set'](this['storageName'],_0xf5fbe4);

},ig['Game']['prototype']['load']=function(_0x346149){
return this['storage']['get'](this['storageName'])[_0x346149];

},ig['Game']['prototype']['save']=function(_0x13a071,_0x7ef296){
var _0x51e9a3=this['storage']['get'](this['storageName']);
_0x51e9a3[_0x13a071]=_0x7ef296,this['storage']['set'](this['storageName'],_0x51e9a3);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'loaderStatus':0x0,'tapToStartDivId':'tap-to-start','background':new ig['Image']('media/graphics/pixel/bg.png'),'frameBG':new ig['Image']('media/graphics/pixel/slider-bg.png'),'frameFill':new ig['Image']('media/graphics/pixel/slider-bar.png'),'logo':new ig['Image']('media/graphics/pixel/logo.png'),'resources':[],'init':function(_0x478723,_0xfc1955){
this['parent'](_0x478723,_0xfc1955);

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x178cf8){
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
\x20font-family:\x20arco;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x7662ec){
console['log'](_0x7662ec);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x178cf8&&_0x178cf8();

});

}
},'draw':function(){
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['background']['loaded']&&(ig['system']['context']['fillStyle']='#3f2f23',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#60e2e2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5),this['drawBG']();
var _0x485a84=new ig['Image']('media/graphics/pixel/bg-bottom.png'),_0x59ffb9=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2+this['background']['height']/0x2-_0x485a84['height']/0x5,'top-left');
_0x485a84['draw'](_0x59ffb9['x'],_0x59ffb9['y']),_0x485a84=new ig['Image']('media/graphics/pixel/bg-top.png'),_0x59ffb9=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2-this['background']['height']/0x2-_0x485a84['height'],'top-left'),_0x485a84['draw'](_0x59ffb9['x'],_0x59ffb9['y']),_0x59ffb9=ig['system']['context'],_0x59ffb9['save'](),_0x485a84=0.5*(ig['system']['height']+this['logo']['height'])+0x23,_0x59ffb9['drawImage'](this['frameBG']['data'],0.5*(ig['system']['width']-this['frameBG']['width']),_0x485a84,this['frameBG']['width'],this['frameBG']['height']),0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x27c692=this['_drawStatus']*this['frameFill']['width'],_0x2df22a=this['frameFill']['height'];
!(0x0>=_0x27c692)&&!(0x0>=_0x2df22a)&&(_0x59ffb9['drawImage'](this['frameFill']['data'],0x0,0x0,_0x27c692,_0x2df22a,0.5*(ig['system']['width']-this['frameFill']['width']),_0x485a84+(this['frameBG']['height']-this['frameFill']['height'])/0x2,_0x27c692,_0x2df22a),_0x59ffb9['restore'](),this['drawTitle'](),ig['system']['context']['save'](),ig['system']['context']['font']='27px\x20arco',ig['system']['context']['fillText']('preload\x20arco',-0x64,-0x64),ig['system']['context']['restore']());

},'drawBG':function(){
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x1e9f48=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2-this['background']['height']/0x2,'top-left');
this['background']['draw'](_0x1e9f48['x'],_0x1e9f48['y']),this['background']['draw'](_0x1e9f48['x']+this['background']['width'],_0x1e9f48['y']),this['background']['draw'](_0x1e9f48['x']+this['background']['width']+this['background']['width'],_0x1e9f48['y']);

},'drawTitle':function(){
this['logo']['draw']((ig['system']['width']-this['logo']['width'])/0x2,(ig['system']['height']-this['logo']['height'])/0x2-0x50);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x25b5d5){
for(var _0x13484a=0x0;
_0x13484a<this['length'];
++_0x13484a)if(this[_0x13484a]===_0x25b5d5)return _0x13484a;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x217de=[],_0x580265=0x0;
_0x580265<this['tweens']['length'];
_0x580265++)this['tweens'][_0x580265]['update'](),this['tweens'][_0x580265]['complete']||_0x217de['push'](this['tweens'][_0x580265]);
this['tweens']=_0x217de;

}
},ig['Entity']['prototype']['tween']=function(_0x10c19f,_0x31861f,_0x27c2e6){
return _0x10c19f=new ig['Tween'](this,_0x10c19f,_0x31861f,_0x27c2e6),this['tweens']['push'](_0x10c19f),_0x10c19f;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x39f000=0x0;
_0x39f000<this['tweens']['length'];
_0x39f000++)this['tweens'][_0x39f000]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x28326d=0x0;
_0x28326d<this['tweens']['length'];
_0x28326d++)this['tweens'][_0x28326d]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x3fb2dc){
for(var _0xba39bc=0x0;
_0xba39bc<this['tweens']['length'];
_0xba39bc++)this['tweens'][_0xba39bc]['stop'](_0x3fb2dc);

},ig['Tween']=function(_0x403431,_0x359041,_0x3e0cc5,_0x198e77){
var _0x476807={

},_0x4ac407={

},_0x51245c={

},_0x578f67=0x0,_0xc06e7a=!0x1,_0x514f76=!0x1,_0x704df0=!0x1;
this['duration']=_0x3e0cc5,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x198e77),this['loopNum']=this['loopCount'],this['chain']=function(_0x2bfb7d){
_0x704df0=_0x2bfb7d;

},this['initEnd']=function(_0x42954f,_0x12c79b,_0x52d761){
if('object'!==typeof _0x12c79b[_0x42954f])_0x52d761[_0x42954f]=_0x12c79b[_0x42954f];
else{
for(subprop in _0x12c79b[_0x42954f])_0x52d761[_0x42954f]||(_0x52d761[_0x42954f]={

}),this['initEnd'](subprop,_0x12c79b[_0x42954f],_0x52d761[_0x42954f]);

}
},this['initStart']=function(_0x2c5469,_0xfc5d03,_0x198b4f,_0xcb6663){
if('object'!==typeof _0x198b4f[_0x2c5469])'undefined'!==typeof _0xfc5d03[_0x2c5469]&&(_0xcb6663[_0x2c5469]=_0x198b4f[_0x2c5469]);
else{
for(subprop in _0x198b4f[_0x2c5469])_0xcb6663[_0x2c5469]||(_0xcb6663[_0x2c5469]={

}),'undefined'!==typeof _0xfc5d03[_0x2c5469]&&this['initStart'](subprop,_0xfc5d03[_0x2c5469],_0x198b4f[_0x2c5469],_0xcb6663[_0x2c5469]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x578f67=0x0,-0x1==_0x403431['tweens']['indexOf'](this)&&_0x403431['tweens']['push'](this),_0x514f76=!0x0,_0xc06e7a=new ig['Timer']();
for(var _0x3162c5 in _0x359041)this['initEnd'](_0x3162c5,_0x359041,_0x4ac407);
for(_0x3162c5 in _0x4ac407)this['initStart'](_0x3162c5,_0x4ac407,_0x403431,_0x476807),this['initDelta'](_0x3162c5,_0x51245c,_0x403431,_0x4ac407);

},this['initDelta']=function(_0x313be0,_0x4fc441,_0x337108,_0x51ed6d){
if('object'!==typeof _0x51ed6d[_0x313be0])_0x4fc441[_0x313be0]=_0x51ed6d[_0x313be0]-_0x337108[_0x313be0];
else{
for(subprop in _0x51ed6d[_0x313be0])_0x4fc441[_0x313be0]||(_0x4fc441[_0x313be0]={

}),this['initDelta'](subprop,_0x4fc441[_0x313be0],_0x337108[_0x313be0],_0x51ed6d[_0x313be0]);

}
},this['propUpdate']=function(_0x3e0540,_0x32332c,_0x3a4ddf,_0x3f7aef,_0x4a531c){
if('object'!==typeof _0x3a4ddf[_0x3e0540])_0x32332c[_0x3e0540]='undefined'!=typeof _0x3a4ddf[_0x3e0540]?_0x3a4ddf[_0x3e0540]+_0x3f7aef[_0x3e0540]*_0x4a531c:_0x32332c[_0x3e0540];
else{
for(subprop in _0x3a4ddf[_0x3e0540])this['propUpdate'](subprop,_0x32332c[_0x3e0540],_0x3a4ddf[_0x3e0540],_0x3f7aef[_0x3e0540],_0x4a531c);

}
},this['propSet']=function(_0x3f8ba7,_0x56712f,_0x2bbd6a){
if('object'!==typeof _0x56712f[_0x3f8ba7])_0x2bbd6a[_0x3f8ba7]=_0x56712f[_0x3f8ba7];
else{
for(subprop in _0x56712f[_0x3f8ba7])_0x2bbd6a[_0x3f8ba7]||(_0x2bbd6a[_0x3f8ba7]={

}),this['propSet'](subprop,_0x56712f[_0x3f8ba7],_0x2bbd6a[_0x3f8ba7]);

}
},this['update']=function(){
if(!_0x514f76)return!0x1;
if(this['delay']){
if(_0xc06e7a['delta']()<this['delay'])return;
this['delay']=0x0,_0xc06e7a['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x59d9fb=(_0xc06e7a['delta']()+_0x578f67)/this['duration'],_0x59d9fb=0x1<_0x59d9fb?0x1:_0x59d9fb,_0x2ba431=this['easing'](_0x59d9fb);
for(property in _0x51245c)this['propUpdate'](property,_0x403431,_0x476807,_0x51245c,_0x2ba431);
if(0x1<=_0x59d9fb){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x704df0&&_0x704df0['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x476807)this['propSet'](property,_0x476807,_0x403431);
_0x578f67=0x0,_0xc06e7a['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x59d9fb={

},_0x2ba431={

},ig['merge'](_0x59d9fb,_0x4ac407),ig['merge'](_0x2ba431,_0x476807),ig['merge'](_0x476807,_0x59d9fb),ig['merge'](_0x4ac407,_0x2ba431);
for(property in _0x4ac407)this['initDelta'](property,_0x51245c,_0x403431,_0x4ac407);
_0x578f67=0x0,_0xc06e7a['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0xc06e7a&&_0xc06e7a['delta']&&(_0x578f67+=_0xc06e7a['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0xc06e7a&&_0xc06e7a['reset']&&_0xc06e7a['reset']();

},this['stop']=function(_0x5936c4){
_0x5936c4&&(this['loop']=this['complete']=this['paused']=!0x1,_0x578f67+=_0x3e0cc5,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x475652){
return _0x475652;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1509d9){
return _0x1509d9*_0x1509d9;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4b3844){
return-_0x4b3844*(_0x4b3844-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x3591eb){
return 0x1>(_0x3591eb*=0x2)?0.5*_0x3591eb*_0x3591eb:-0.5*(--_0x3591eb*(_0x3591eb-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0xbdf7d3){
return _0xbdf7d3*_0xbdf7d3*_0xbdf7d3;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4ad734){
return--_0x4ad734*_0x4ad734*_0x4ad734+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x21a36a){
return 0x1>(_0x21a36a*=0x2)?0.5*_0x21a36a*_0x21a36a*_0x21a36a:0.5*((_0x21a36a-=0x2)*_0x21a36a*_0x21a36a+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2365d2){
return _0x2365d2*_0x2365d2*_0x2365d2*_0x2365d2;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x4f1130){
return-(--_0x4f1130*_0x4f1130*_0x4f1130*_0x4f1130-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3e8711){
return 0x1>(_0x3e8711*=0x2)?0.5*_0x3e8711*_0x3e8711*_0x3e8711*_0x3e8711:-0.5*((_0x3e8711-=0x2)*_0x3e8711*_0x3e8711*_0x3e8711-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x496c55){
return _0x496c55*_0x496c55*_0x496c55*_0x496c55*_0x496c55;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x1b94f7){
return(_0x1b94f7-=0x1)*_0x1b94f7*_0x1b94f7*_0x1b94f7*_0x1b94f7+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3dba77){
return 0x1>(_0x3dba77*=0x2)?0.5*_0x3dba77*_0x3dba77*_0x3dba77*_0x3dba77*_0x3dba77:0.5*((_0x3dba77-=0x2)*_0x3dba77*_0x3dba77*_0x3dba77*_0x3dba77+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1165d9){
return-Math['cos'](_0x1165d9*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x212088){
return Math['sin'](_0x212088*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x39a5fc){
return-0.5*(Math['cos'](Math['PI']*_0x39a5fc)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x41eb6c){
return 0x0==_0x41eb6c?0x0:Math['pow'](0x2,0xa*(_0x41eb6c-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2a0d42){
return 0x1==_0x2a0d42?0x1:-Math['pow'](0x2,-0xa*_0x2a0d42)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x265179){
return 0x0==_0x265179?0x0:0x1==_0x265179?0x1:0x1>(_0x265179*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x265179-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x265179-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1c1918){
return-(Math['sqrt'](0x1-_0x1c1918*_0x1c1918)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3e0b99){
return Math['sqrt'](0x1- --_0x3e0b99*_0x3e0b99);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x2d45e4){
return 0x1>(_0x2d45e4/=0.5)?-0.5*(Math['sqrt'](0x1-_0x2d45e4*_0x2d45e4)-0x1):0.5*(Math['sqrt'](0x1-(_0x2d45e4-=0x2)*_0x2d45e4)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x48b180){
var _0x1f6892,_0x165b00=0.1,_0x128ecb=0.4;
if(0x0==_0x48b180)return 0x0;
if(0x1==_0x48b180)return 0x1;
return _0x128ecb||(_0x128ecb=0.3),!_0x165b00||0x1>_0x165b00?(_0x165b00=0x1,_0x1f6892=_0x128ecb/0x4):_0x1f6892=_0x128ecb/(0x2*Math['PI'])*Math['asin'](0x1/_0x165b00),-(_0x165b00*Math['pow'](0x2,0xa*(_0x48b180-=0x1))*Math['sin'](0x2*(_0x48b180-_0x1f6892)*Math['PI']/_0x128ecb));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x5a1e14){
var _0x6e2be9,_0x242372=0.1,_0x146337=0.4;
if(0x0==_0x5a1e14)return 0x0;
if(0x1==_0x5a1e14)return 0x1;
return _0x146337||(_0x146337=0.3),!_0x242372||0x1>_0x242372?(_0x242372=0x1,_0x6e2be9=_0x146337/0x4):_0x6e2be9=_0x146337/(0x2*Math['PI'])*Math['asin'](0x1/_0x242372),_0x242372*Math['pow'](0x2,-0xa*_0x5a1e14)*Math['sin'](0x2*(_0x5a1e14-_0x6e2be9)*Math['PI']/_0x146337)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0xf1d1f5){
var _0x1a8de1,_0x5c717c=0.1,_0x5a25f3=0.4;
if(0x0==_0xf1d1f5)return 0x0;
if(0x1==_0xf1d1f5)return 0x1;
return _0x5a25f3||(_0x5a25f3=0.3),!_0x5c717c||0x1>_0x5c717c?(_0x5c717c=0x1,_0x1a8de1=_0x5a25f3/0x4):_0x1a8de1=_0x5a25f3/(0x2*Math['PI'])*Math['asin'](0x1/_0x5c717c),0x1>(_0xf1d1f5*=0x2)?-0.5*_0x5c717c*Math['pow'](0x2,0xa*(_0xf1d1f5-=0x1))*Math['sin'](0x2*(_0xf1d1f5-_0x1a8de1)*Math['PI']/_0x5a25f3):0.5*_0x5c717c*Math['pow'](0x2,-0xa*(_0xf1d1f5-=0x1))*Math['sin'](0x2*(_0xf1d1f5-_0x1a8de1)*Math['PI']/_0x5a25f3)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x77cb7a){
return _0x77cb7a*_0x77cb7a*(2.70158*_0x77cb7a-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x1f2647){
return(_0x1f2647-=0x1)*_0x1f2647*(2.70158*_0x1f2647+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0xed5e28){
return 0x1>(_0xed5e28*=0x2)?0.5*_0xed5e28*_0xed5e28*(3.5949095*_0xed5e28-2.5949095):0.5*((_0xed5e28-=0x2)*_0xed5e28*(3.5949095*_0xed5e28+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x247a16){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x247a16);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x15a5a3){
return(_0x15a5a3/=0x1)<0x1/2.75?7.5625*_0x15a5a3*_0x15a5a3:_0x15a5a3<0x2/2.75?7.5625*(_0x15a5a3-=1.5/2.75)*_0x15a5a3+0.75:_0x15a5a3<2.5/2.75?7.5625*(_0x15a5a3-=2.25/2.75)*_0x15a5a3+0.9375:7.5625*(_0x15a5a3-=2.625/2.75)*_0x15a5a3+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x14cdeb){
return 0.5>_0x14cdeb?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x14cdeb):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x14cdeb-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5aedbf,_0x276c04){
var _0x5a57dc=_0x5aedbf['length']-0x1,_0x4fcdd3=_0x5a57dc*_0x276c04,_0x4232cb=Math['floor'](_0x4fcdd3),_0x94df0b=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x276c04?_0x94df0b(_0x5aedbf[0x0],_0x5aedbf[0x1],_0x4fcdd3):0x1<_0x276c04?_0x94df0b(_0x5aedbf[_0x5a57dc],_0x5aedbf[_0x5a57dc-0x1],_0x5a57dc-_0x4fcdd3):_0x94df0b(_0x5aedbf[_0x4232cb],_0x5aedbf[_0x4232cb+0x1>_0x5a57dc?_0x5a57dc:_0x4232cb+0x1],_0x4fcdd3-_0x4232cb);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x1a84b6){
this['standing']=!0x1,_0x1a84b6['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x1a84b6['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1a84b6['collision']['slope']){
var _0x11ac3e=_0x1a84b6['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1c3128=this['vel']['x']*_0x11ac3e['nx']+this['vel']['y']*_0x11ac3e['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x11ac3e['nx']*_0x1c3128)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x11ac3e['ny']*_0x1c3128)*this['bounciness'];

}else _0x1c3128=(this['vel']['x']*_0x11ac3e['x']+this['vel']['y']*_0x11ac3e['y'])/(_0x11ac3e['x']*_0x11ac3e['x']+_0x11ac3e['y']*_0x11ac3e['y']),this['vel']['x']=_0x11ac3e['x']*_0x1c3128,this['vel']['y']=_0x11ac3e['y']*_0x1c3128,_0x11ac3e=Math['atan2'](_0x11ac3e['x'],_0x11ac3e['y']),_0x11ac3e>this['slopeStanding']['min']&&_0x11ac3e<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x1a84b6['pos']['x'],this['pos']['y']=_0x1a84b6['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3802cc){
for(var _0x4fffc0=0x0;
_0x4fffc0<this['length'];
++_0x4fffc0)if(this[_0x4fffc0]===_0x3802cc)return _0x4fffc0;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x465d8a){
this['_tweens']['push'](_0x465d8a);

},'remove':function(_0x3e3226){
_0x3e3226=this['_tweens']['indexOf'](_0x3e3226),-0x1!==_0x3e3226&&this['_tweens']['splice'](_0x3e3226,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x42f70a=0x0,_0x257d40=null;
_0x42f70a<this['_tweens']['length'];
)_0x257d40=this['_tweens'][_0x42f70a],_0x257d40['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x257d40),_0x257d40['pause']()),_0x42f70a++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4c887c=0x0;
_0x4c887c<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4c887c]['resume'](),_0x4c887c++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x580fdf,_0x3ddded){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x2d0987=0x0;
for(_0x580fdf=void 0x0!==_0x580fdf?_0x580fdf:ig['game']['tweens']['now']();
_0x2d0987<this['_tweens']['length'];
)this['_tweens'][_0x2d0987]['update'](_0x580fdf)||_0x3ddded?_0x2d0987++:this['_tweens']['splice'](_0x2d0987,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x4aee6a){
this['_object']=_0x4aee6a;

},'to':function(_0x4816da,_0x2ba08f){
return this['_valuesEnd']=_0x4816da,void 0x0!==_0x2ba08f&&(this['_duration']=_0x2ba08f),this;

},'start':function(_0x5bbd2b){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x5bbd2b?_0x5bbd2b:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x33b56d in this['_valuesEnd']){
if(this['_valuesEnd'][_0x33b56d]instanceof Array){
if(0x0===this['_valuesEnd'][_0x33b56d]['length'])continue;
this['_valuesEnd'][_0x33b56d]=[this['_object'][_0x33b56d]]['concat'](this['_valuesEnd'][_0x33b56d]);

}void 0x0!==this['_object'][_0x33b56d]&&(this['_valuesStart'][_0x33b56d]=this['_object'][_0x33b56d],!0x1===this['_valuesStart'][_0x33b56d]instanceof Array&&(this['_valuesStart'][_0x33b56d]*=0x1),this['_valuesStartRepeat'][_0x33b56d]=this['_valuesStart'][_0x33b56d]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x1db4e7=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x1db4e7,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x1bd565=0x0,_0x5e0d51=this['_chainedTweens']['length'];
_0x1bd565<_0x5e0d51;
_0x1bd565++)this['_chainedTweens'][_0x1bd565]['stop']();

},'delay':function(_0x1f8305){
return this['_delayTime']=_0x1f8305,this;

},'repeat':function(_0x466676){
return this['_repeat']=_0x466676,this;

},'repeatDelay':function(_0x1479a0){
return this['_repeatDelayTime']=_0x1479a0,this;

},'yoyo':function(_0x47c8aa){
return this['_yoyo']=_0x47c8aa,this;

},'easing':function(_0x378ef5){
return this['_easingFunction']=_0x378ef5,this;

},'interpolation':function(_0x3e4669){
return this['_interpolationFunction']=_0x3e4669,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x5f0708){
return this['_onStartCallback']=_0x5f0708,this;

},'onUpdate':function(_0x2a6b85){
return this['_onUpdateCallback']=_0x2a6b85,this;

},'onComplete':function(_0x166872){
return this['_onCompleteCallback']=_0x166872,this;

},'onStop':function(_0xf8b523){
return this['_onStopCallback']=_0xf8b523,this;

},'onPause':function(_0x446ccd){
return this['_onPauseCallback']=_0x446ccd,this;

},'onResume':function(_0x3a3a6b){
return this['_onResumeCallback']=_0x3a3a6b,this;

},'update':function(_0xd79459){
var _0x692080,_0x1a8ff2,_0x15adf0;
if(_0xd79459<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x1a8ff2=(_0xd79459-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x1a8ff2=0x1<_0x1a8ff2?0x1:_0x1a8ff2,_0x15adf0=this['_easingFunction'](_0x1a8ff2);
for(_0x692080 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x692080]){
var _0x296672=this['_valuesStart'][_0x692080]||0x0,_0x19ea1a=this['_valuesEnd'][_0x692080];
_0x19ea1a instanceof Array?this['_object'][_0x692080]=this['_interpolationFunction'](_0x19ea1a,_0x15adf0):('string'===typeof _0x19ea1a&&(_0x19ea1a='+'===_0x19ea1a['charAt'](0x0)||'-'===_0x19ea1a['charAt'](0x0)?_0x296672+parseFloat(_0x19ea1a):parseFloat(_0x19ea1a)),'number'===typeof _0x19ea1a&&(this['_object'][_0x692080]=_0x296672+(_0x19ea1a-_0x296672)*_0x15adf0));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x15adf0);
if(0x1===_0x1a8ff2){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x692080 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x692080]&&(this['_valuesStartRepeat'][_0x692080]=_valuesStartRepeat[_0x692080]+parseFloat(_valuesEnd[_0x692080])),this['_yoyo']&&(_0x1a8ff2=this['_valuesStartRepeat'][_0x692080],this['_valuesStartRepeat'][_0x692080]=this['_valuesEnd'][_0x692080],this['_valuesEnd'][_0x692080]=_0x1a8ff2),this['_valuesStart'][_0x692080]=this['_valuesStartRepeat'][_0x692080];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xd79459+this['_repeatDelayTime']:_0xd79459+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0xd79459=0x0;
for(_0x692080=this['_chainedTweens']['length'];
_0xd79459<_0x692080;
_0xd79459++)this['_chainedTweens'][_0xd79459]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x499287=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x549761,_0x672187){
var _0x202d27=_0x549761['length']-0x1,_0x1c506a=_0x202d27*_0x672187,_0x5a4647=Math['floor'](_0x1c506a),_0x5bfe50=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x672187?_0x5bfe50(_0x549761[0x0],_0x549761[0x1],_0x1c506a):0x1<_0x672187?_0x5bfe50(_0x549761[_0x202d27],_0x549761[_0x202d27-0x1],_0x202d27-_0x1c506a):_0x5bfe50(_0x549761[_0x5a4647],_0x549761[_0x5a4647+0x1>_0x202d27?_0x202d27:_0x5a4647+0x1],_0x1c506a-_0x5a4647);

},'Bezier':function(_0x4493ff,_0x146579){
for(var _0x2b55df=0x0,_0x1d707c=_0x4493ff['length']-0x1,_0x4c844a=Math['pow'],_0x255c65=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x827471=0x0;
_0x827471<=_0x1d707c;
_0x827471++)_0x2b55df+=_0x4c844a(0x1-_0x146579,_0x1d707c-_0x827471)*_0x4c844a(_0x146579,_0x827471)*_0x4493ff[_0x827471]*_0x255c65(_0x1d707c,_0x827471);
return _0x2b55df;

},'CatmullRom':function(_0x55d092,_0x51b373){
var _0x14dddc=_0x55d092['length']-0x1,_0x24a00b=_0x14dddc*_0x51b373,_0x2e0171=Math['floor'](_0x24a00b),_0x2f066c=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x55d092[0x0]===_0x55d092[_0x14dddc]?(0x0>_0x51b373&&(_0x2e0171=Math['floor'](_0x24a00b=_0x14dddc*(0x1+_0x51b373))),_0x2f066c(_0x55d092[(_0x2e0171-0x1+_0x14dddc)%_0x14dddc],_0x55d092[_0x2e0171],_0x55d092[(_0x2e0171+0x1)%_0x14dddc],_0x55d092[(_0x2e0171+0x2)%_0x14dddc],_0x24a00b-_0x2e0171)):0x0>_0x51b373?_0x55d092[0x0]-(_0x2f066c(_0x55d092[0x0],_0x55d092[0x0],_0x55d092[0x1],_0x55d092[0x1],-_0x24a00b)-_0x55d092[0x0]):0x1<_0x51b373?_0x55d092[_0x14dddc]-(_0x2f066c(_0x55d092[_0x14dddc],_0x55d092[_0x14dddc],_0x55d092[_0x14dddc-0x1],_0x55d092[_0x14dddc-0x1],_0x24a00b-_0x14dddc)-_0x55d092[_0x14dddc]):_0x2f066c(_0x55d092[_0x2e0171?_0x2e0171-0x1:0x0],_0x55d092[_0x2e0171],_0x55d092[_0x14dddc<_0x2e0171+0x1?_0x14dddc:_0x2e0171+0x1],_0x55d092[_0x14dddc<_0x2e0171+0x2?_0x14dddc:_0x2e0171+0x2],_0x24a00b-_0x2e0171);

},'Utils':{
'Linear':function(_0x42eca8,_0x5ceb2f,_0x980b59){
return(_0x5ceb2f-_0x42eca8)*_0x980b59+_0x42eca8;

},'Bernstein':function(_0x4dc314,_0x387327){
var _0x580953=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x580953(_0x4dc314)/_0x580953(_0x387327)/_0x580953(_0x4dc314-_0x387327);

},'Factorial':function(_0x1f6144){
var _0x1db961=0x1;
if(_0x499287[_0x1f6144])return _0x499287[_0x1f6144];
for(var _0x8f320a=_0x1f6144;
0x1<_0x8f320a;
_0x8f320a--)_0x1db961*=_0x8f320a;
return _0x499287[_0x1f6144]=_0x1db961;

},'CatmullRom':function(_0x156648,_0x449da6,_0x5a744c,_0x3d32c3,_0xcf4d38){
_0x156648=0.5*(_0x5a744c-_0x156648),_0x3d32c3=0.5*(_0x3d32c3-_0x449da6);
var _0x581dba=_0xcf4d38*_0xcf4d38;
return(0x2*_0x449da6-0x2*_0x5a744c+_0x156648+_0x3d32c3)*_0xcf4d38*_0x581dba+(-0x3*_0x449da6+0x3*_0x5a744c-0x2*_0x156648-_0x3d32c3)*_0x581dba+_0x156648*_0xcf4d38+_0x449da6;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x2d787e=getQueryVariable('webview');
if(_0x2d787e)switch(_0x2d787e){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x2d787e=getQueryVariable('debug'))switch(_0x2d787e){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x48b264,_0x4fa68c){
this['game']=_0x48b264,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x4fa68c);

},'loadLevel':function(_0x4543aa){
for(var _0x8555b3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x26fc15=ig['domHandler']['getElementById']('#'+_0x8555b3);
ig['domHandler']['hide'](_0x26fc15);

}return this['currentLevel']=_0x4543aa,this['game']['loadLevel'](this['levels'][_0x4543aa]),!0x0;

},'loadLevelWithoutEntities':function(_0x28e17b){
return this['currentLevel']=_0x28e17b,this['game']['loadLevelWithoutEntities'](this['levels'][_0x28e17b]),!0x0;

},'append':function(_0x39de15){
return newLevels=[],'object'===typeof _0x39de15?(_0x39de15['constructor']===[]['constructor']?newLevels=_0x39de15:newLevels[0x0]=_0x39de15,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x218eb2){
var _0x1b6205=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x218eb2&&(_0x1b6205=i);
return 0x0<=_0x1b6205?this['loadLevel'](_0x1b6205):!0x1;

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

},'isSet':function(_0x5e7e69){
return null!==this['get'](_0x5e7e69);

},'initUnset':function(_0x164a12,_0x4c1802){
null===this['get'](_0x164a12)&&this['set'](_0x164a12,_0x4c1802);

},'get':function(_0x25179c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x25179c));

}catch(_0x599764){
return window['localStorage']['getItem'](_0x25179c);

}
},'getInt':function(_0x44aef7){
return~~this['get'](_0x44aef7);

},'getFloat':function(_0x4ece81){
return parseFloat(this['get'](_0x4ece81));

},'getBool':function(_0x2bf6e6){
return!!this['get'](_0x2bf6e6);

},'key':function(_0x4b0dfc){
return this['isCapable']()?window['localStorage']['key'](_0x4b0dfc):null;

},'set':function(_0x5995dc,_0x4c240a){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5995dc,JSON['stringify'](_0x4c240a));

}catch(_0x51f9c1){
console['log'](_0x51f9c1);

}
},'setHighest':function(_0x454d5d,_0x42a95b){
_0x42a95b>this['getFloat'](_0x454d5d)&&this['set'](_0x454d5d,_0x42a95b);

},'remove':function(_0x2b2ba8){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2b2ba8);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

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

}catch(_0x272754){

}
},'requestFullscreen':function(){
var _0x2ecfe7=document['documentElement'];
_0x2ecfe7['requestFullscreen']?_0x2ecfe7['requestFullscreen']():_0x2ecfe7['webkitRequestFullscreen']?_0x2ecfe7['webkitRequestFullscreen']():_0x2ecfe7['mozRequestFullScreen']?_0x2ecfe7['mozRequestFullScreen']():_0x2ecfe7['msRequestFullscreen']?_0x2ecfe7['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x2aea6c){
var _0xba2dfa=ig['Fullscreen']['divs'],_0x5d76a7;
for(_0x5d76a7 in _0xba2dfa)_0xba2dfa=ig['domHandler']['getElementById']('#'+_0x5d76a7),ig['domHandler']['hide'](_0xba2dfa);
return this['parent'](_0x2aea6c);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x11f522=ig['Fullscreen']['divs'],_0x3f22a8;
for(_0x3f22a8 in _0x11f522){
var _0x3215fc=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x4e91fb=ig['domHandler']['getElementById']('#'+_0x3f22a8),_0x38edac=_0x11f522[_0x3f22a8]['entity_pos_x'],_0x341a0e=_0x11f522[_0x3f22a8]['entity_pos_y'],_0x3ac450=_0x11f522[_0x3f22a8]['width'],_0x32339d=_0x11f522[_0x3f22a8]['height'],_0x165d3a=ig['domHandler']['getElementById']('#canvas'),_0x2da599=ig['domHandler']['getOffsets'](_0x165d3a);
ig['ua']['mobile']?(_0x165d3a=_0x2da599['left'],_0x2da599=_0x2da599['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x38edac=Math['floor'](_0x165d3a+_0x38edac*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x341a0e=Math['floor'](_0x2da599+_0x341a0e*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3ac450=Math['floor'](_0x3ac450*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x32339d=Math['floor'](_0x32339d*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x38edac=Math['floor'](_0x38edac*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x341a0e=Math['floor'](_0x341a0e*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3ac450=Math['floor'](_0x3ac450*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x32339d=Math['floor'](_0x32339d*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x165d3a=_0x2da599['left'],_0x2da599=_0x2da599['top'],_0x38edac=Math['floor'](_0x165d3a+_0x38edac*_0x3215fc)+'px',_0x341a0e=Math['floor'](_0x2da599+_0x341a0e*_0x3215fc)+'px',_0x3ac450=Math['floor'](_0x3ac450*_0x3215fc)+'px',_0x32339d=Math['floor'](_0x32339d*_0x3215fc)+'px'),ig['domHandler']['css'](_0x4e91fb,{
'float':'left','position':'absolute','left':_0x38edac,'top':_0x341a0e,'width':_0x3ac450,'height':_0x32339d,'z-index':0x3
}),_0x11f522[_0x3f22a8]['font-size']&&ig['domHandler']['css'](_0x4e91fb,{
'font-size':_0x11f522[_0x3f22a8]['font-size']*_0x3215fc+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x7078b6,_0x2c3896,_0x430792){
this['parent'](_0x7078b6,_0x2c3896,_0x430792),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x1fb595=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1fb595?(ig['domHandler']['show'](_0x1fb595),ig['domHandler']['attr'](_0x1fb595,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x36634e,_0x52b2c9){
_0x36634e=this['pos']['x'],_0x52b2c9=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x36634e&&this['prevPos']['y']===_0x52b2c9)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x36634e,this['prevPos']['y']=_0x52b2c9);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x4d4f10=this['identifier'],_0x337468=this['invisImagePath'],_0x177af3=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x177af3,'id',_0x4d4f10),ig['domHandler']['attr'](_0x177af3,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4184f3=ig['domHandler']['create']('a'),_0x37d0bd=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x37d0bd,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x37d0bd,'src',_0x337468),_0x337468=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xca0142=ig['domHandler']['getElementById']('#canvas'),_0xca0142=ig['domHandler']['getOffsets'](_0xca0142),_0x178f03=_0xca0142['left'],_0x62568=_0xca0142['top'];
console['log'](_0xca0142['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xca0142=Math['floor'](_0x178f03+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x62568=Math['floor'](_0x62568+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x178f03=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x337468=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xca0142=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x62568=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x178f03=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x337468=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xca0142=ig['domHandler']['getElementById']('#canvas'),_0xca0142=ig['domHandler']['getOffsets'](_0xca0142),_0x178f03=_0xca0142['left'],_0x62568=_0xca0142['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xca0142=Math['floor'](_0x178f03+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x62568=Math['floor'](_0x62568+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x178f03=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x337468=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xca0142=Math['floor'](_0x178f03+this['pos']['x']*_0x337468)+'px',_0x62568=Math['floor'](_0x62568+this['pos']['y']*_0x337468)+'px',_0x178f03=Math['floor'](this['size']['x']*_0x337468)+'px',_0x337468=Math['floor'](this['size']['y']*_0x337468)+'px');
ig['domHandler']['css'](_0x177af3,{
'float':'left','position':'absolute','left':_0xca0142,'top':_0x62568,'width':_0x178f03,'height':_0x337468,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x177af3,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4184f3,_0x37d0bd),ig['domHandler']['appendChild'](_0x177af3,_0x4184f3),ig['domHandler']['appendToBody'](_0x177af3),ig['Fullscreen']['divs'][_0x4d4f10]={

},ig['Fullscreen']['divs'][_0x4d4f10]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x4d4f10]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x4d4f10]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x4d4f10]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2050e7,_0x229bd9,_0x69715b){
switch(_0x69715b){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2050e7,_0x229bd9);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2050e7,_0x229bd9);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2050e7,_0x229bd9);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2050e7,_0x229bd9);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2050e7,_0x229bd9);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2050e7,_0x229bd9);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2050e7,_0x229bd9);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2050e7,_0x229bd9);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2050e7,_0x229bd9);
default:return this['toAnchorDefault'](_0x2050e7,_0x229bd9);

}
},'toAnchorDefault':function(_0x26309c,_0x1e35da){
return{
'x':_0x26309c+(this['width']-this['originalWidth'])/0x2,'y':_0x1e35da+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x2d245a,_0x133481){
return{
'x':_0x2d245a+this['halfWidth'],'y':_0x133481+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x147de4,_0xe49c89){
return{
'x':_0x147de4,'y':_0xe49c89+this['halfHeight']
};

},'toAnchorTopCenter':function(_0xcca072,_0x162526){
return{
'x':_0xcca072+this['halfWidth'],'y':_0x162526
};

},'toAnchorRightMiddle':function(_0x9c3b46,_0x24804e){
return{
'x':_0x9c3b46+this['width'],'y':_0x24804e+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x5e4ec7,_0x4abf68){
return{
'x':_0x5e4ec7+this['halfWidth'],'y':_0x4abf68+this['height']
};

},'toAnchorTopLeft':function(_0x5c3c4b,_0xfbfbfa){
return{
'x':_0x5c3c4b,'y':_0xfbfbfa
};

},'toAnchorBottomLeft':function(_0x17f610,_0x221c0d){
return{
'x':_0x17f610,'y':_0x221c0d+this['height']
};

},'toAnchorTopRight':function(_0x4b5589,_0x55aeda){
return{
'x':_0x4b5589+this['width'],'y':_0x55aeda
};

},'toAnchorBottomRight':function(_0x1128b2,_0x594ecb){
return{
'x':_0x1128b2+this['width'],'y':_0x594ecb+this['height']
};

},'drawScaledImage':function(_0x54c230,_0x5698b5,_0x30a74d,_0x473fa9,_0x14c190,_0x9bf52a,_0x57533e){
_0x9bf52a||(_0x9bf52a=0x0),_0x57533e||(_0x57533e=0x0);
var _0x2b3e64=ig['system']['context'];
_0x2b3e64['save'](),_0x2b3e64['translate'](_0x5698b5,_0x30a74d),(0x1!=_0x473fa9||0x1!=_0x14c190)&&_0x2b3e64['scale'](_0x473fa9,_0x14c190),_0x54c230['draw'](-_0x54c230['width']*_0x9bf52a,-_0x54c230['height']*_0x57533e),_0x2b3e64['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x39dd3f=window['innerWidth'],_0x488bcb=window['innerHeight'],_0x588d7e=_0x39dd3f/_0x488bcb,_0x54d1b8=this['originalResolution']['x']/this['originalResolution']['y'],_0x31fb2f=0x0,_0x389d97=0x0;
this['windowSize']=new Vector2(_0x39dd3f,_0x488bcb),_0x588d7e<_0x54d1b8?(_0x31fb2f=this['originalResolution']['x'],_0x389d97=_0x31fb2f/_0x588d7e,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x389d97/this['originalResolution']['y']):(_0x389d97=this['originalResolution']['y'],_0x31fb2f=_0x389d97*_0x588d7e,ig['responsive']['scaleX']=_0x31fb2f/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x39dd3f/_0x31fb2f,_0x488bcb/_0x389d97),this['desktop']['actualResolution']=new Vector2(_0x31fb2f,_0x389d97),this['mobile']['actualResolution']=new Vector2(_0x31fb2f,_0x389d97),this['desktop']['actualSize']=new Vector2(_0x39dd3f,_0x488bcb),this['mobile']['actualSize']=new Vector2(_0x39dd3f,_0x488bcb),ig['responsive']['width']=_0x31fb2f,ig['responsive']['height']=_0x389d97,ig['responsive']['halfWidth']=_0x31fb2f/0x2,ig['responsive']['halfHeight']=_0x389d97/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x335247=0x0;
_0x335247<this['coreDivsToResize']['length'];
_0x335247++){
var _0x43fca3=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x335247]),_0x2117ad=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x120f1c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x2117ad&&(_0x2117ad=0x0),0x0>_0x120f1c&&(_0x120f1c=0x0),ig['domHandler']['resizeOffset'](_0x43fca3,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2117ad,_0x120f1c);

}for(var _0x2273ef in this['adsToResize'])_0x335247=ig['domHandler']['getElementById']('#'+_0x2273ef),_0x43fca3=ig['domHandler']['getElementById']('#'+_0x2273ef+'-Box'),_0x2117ad=(window['innerWidth']-this['adsToResize'][_0x2273ef]['box-width'])/0x2+'px',_0x120f1c=(window['innerHeight']-this['adsToResize'][_0x2273ef]['box-height'])/0x2+'px',_0x335247&&ig['domHandler']['css'](_0x335247,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x43fca3&&ig['domHandler']['css'](_0x43fca3,{
'left':_0x2117ad,'top':_0x120f1c
});
_0x335247=ig['domHandler']['getElementById']('#canvas'),_0x43fca3=ig['domHandler']['getOffsets'](_0x335247),_0x335247=_0x43fca3['left'],_0x43fca3=_0x43fca3['top'],_0x2117ad=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2273ef in this['dynamicClickableEntityDivs'])_0x120f1c=ig['domHandler']['getElementById']('#'+_0x2273ef),ig['domHandler']['css'](_0x120f1c,{
'float':'left','position':'absolute','left':Math['floor'](_0x335247+this['dynamicClickableEntityDivs'][_0x2273ef]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x43fca3+this['dynamicClickableEntityDivs'][_0x2273ef]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2273ef]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2273ef]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2273ef]['font-size']&&ig['domHandler']['css'](_0x120f1c,{
'font-size':this['dynamicClickableEntityDivs'][_0x2273ef]['font-size']*_0x2117ad+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x29a8da=window['innerWidth'],_0x18f02c=window['innerHeight'],_0x122bf7=_0x29a8da/_0x18f02c,_0x12004d=ig['responsive']['originalWidth'],_0x505248=ig['responsive']['originalHeight'],_0x3e5724=_0x12004d/_0x505248,_0x29afd9=Math['max'](_0x12004d,_0x505248);
ig['ua']['mobile']&&(_0x29afd9=0x280),minSize=Math['min'](_0x12004d,_0x505248),_0x122bf7>_0x3e5724?(_0x18f02c>_0x505248&&(_0x18f02c=_0x505248),_0x29a8da=Math['floor'](window['innerWidth']/window['innerHeight']*_0x18f02c),_0x29a8da>_0x29afd9&&(_0x29a8da=_0x29afd9),_0x18f02c=Math['floor'](window['innerHeight']/window['innerWidth']*_0x29a8da)):(_0x29a8da>_0x12004d&&(_0x29a8da=_0x12004d),_0x18f02c=Math['floor'](window['innerHeight']/window['innerWidth']*_0x29a8da),_0x18f02c>_0x29afd9&&(_0x18f02c=_0x29afd9),_0x29a8da=Math['floor'](window['innerWidth']/window['innerHeight']*_0x18f02c)),_0x12004d=_0x122bf7=0x1,window['innerWidth']>_0x29afd9&&(_0x122bf7=window['innerWidth']/_0x29afd9),window['innerHeight']>_0x29afd9&&(_0x12004d=window['innerHeight']/_0x29afd9),wgl['system']['engine']['setSize'](_0x29a8da,_0x18f02c),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x122bf7,_0x12004d)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x29afd9&&(ig['gameScene']['zoomFactor']=_0x29afd9/minSize),ig['wglW']=_0x29a8da,ig['wglH']=_0x18f02c,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x22d6d8,_0x5eb1f7,_0x2768c6){
this['parent'](_0x22d6d8,_0x5eb1f7,_0x2768c6),_0x2768c6['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x22d6d8,this['anchoredPositionY']=_0x5eb1f7;

},'setAnchoredPosition':function(_0x1ae968,_0x52f163,_0xff2c50){
_0xff2c50||(_0xff2c50='default'),this['anchorType']=_0xff2c50,this['anchoredPositionX']=_0x1ae968,this['anchoredPositionY']=_0x52f163;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3837d1=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3837d1['x'],this['pos']['y']=_0x3837d1['y'];

}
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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x40f0d8,_0x1bf9fc,_0x256ebd){
this['parent'](_0x40f0d8,_0x1bf9fc,_0x256ebd),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x40f0d8=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x1bf9fc=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x40f0d8['chain'](_0x1bf9fc),_0x40f0d8['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x50e59c){
for(k in dynamicClickableEntityDivs)if(k==_0x50e59c)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x312712,_0x5dec9b,_0x41d35c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x312712)?(ig['game']['showOverlay']([_0x312712]),$('#'+_0x312712)['find']('[href]')['attr']('href',_0x5dec9b)):this['createClickableOutboundLayer'](_0x312712,_0x5dec9b,'media/graphics/misc/invisible.png',_0x41d35c));

},'createClickableOutboundLayer':function(_0x4642b8,_0x5ded38,_0x38f4ba,_0x29614d){
var _0x82f20a=ig['$new']('div');
_0x82f20a['id']=_0x4642b8,document['body']['appendChild'](_0x82f20a),_0x82f20a=$('#'+_0x82f20a['id']),_0x82f20a['css']('float','left'),_0x82f20a['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x57ad9e=window['innerHeight']/mobileHeight,_0x32b4a2=window['innerWidth']/mobileWidth;
_0x82f20a['css']('left',this['pos']['x']*_0x32b4a2),_0x82f20a['css']('top',this['pos']['y']*_0x57ad9e),_0x82f20a['css']('width',this['size']['x']*_0x32b4a2),_0x82f20a['css']('height',this['size']['y']*_0x57ad9e);

}else _0x57ad9e=w/0x2-destW/0x2,_0x32b4a2=h/0x2-destH/0x2,console['log'](_0x57ad9e,_0x32b4a2),_0x82f20a['css']('left',_0x57ad9e+this['pos']['x']*multiplier),_0x82f20a['css']('top',_0x32b4a2+this['pos']['y']*multiplier),_0x82f20a['css']('width',this['size']['x']*multiplier),_0x82f20a['css']('height',this['size']['y']*multiplier);
_0x29614d?_0x82f20a['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5ded38+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x38f4ba+'\x27></a>'):_0x82f20a['html']('<a\x20href=\x27'+_0x5ded38+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x38f4ba+'\x27></a>'),dynamicClickableEntityDivs[_0x4642b8]={

},dynamicClickableEntityDivs[_0x4642b8]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x4642b8]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x4642b8]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4642b8]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x23191c,_0x5a77b5,_0x126c00){
this['parent'](_0x23191c,_0x5a77b5,_0x126c00),!ig['global']['wm']&&!isNaN(_0x126c00['zIndex'])&&(this['zIndex']=_0x126c00['zIndex']),_0x23191c=Math['floor'](0x100*Math['random']()),_0x5a77b5=Math['floor'](0x100*Math['random']()),_0x126c00=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x23191c+','+_0x126c00+','+_0x5a77b5+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x191828){
this['pos']=new Vector2(_0x191828['pos']['x'],_0x191828['pos']['y']),this['size']=new Vector2(_0x191828['size']['x'],_0x191828['size']['y']);
var _0x52b567='more-games',_0x363162='www.google.com',_0x3c148e=!0x1;
_0x191828['div_layer_name']&&(_0x52b567=_0x191828['div_layer_name']),_0x191828['link']&&(_0x363162=_0x191828['link']),_0x191828['newWindow']&&(_0x3c148e=_0x191828['newWindow']),this['createClickableLayer'](_0x52b567,_0x363162,_0x3c148e);

},'createClickableLayer':function(_0x5f4a33,_0x365493,_0x25d0a6){
this['identifier']=_0x5f4a33;
var _0x506a6b=ig['domHandler']['getElementById']('#'+_0x5f4a33);
_0x506a6b?(ig['domHandler']['show'](_0x506a6b),ig['domHandler']['attr'](_0x506a6b,'href',_0x365493)):this['createClickableOutboundLayer'](_0x5f4a33,_0x365493,this['invisImagePath'],_0x25d0a6);

},'update':function(_0x56215c,_0xa44d5){
this['pos']['x']===_0x56215c&&this['pos']['y']===_0xa44d5||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x255aa1,_0x401eca,_0x249cad,_0x48b325){
var _0x658a35=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x658a35,'id',_0x255aa1);
var _0x8d0130=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x658a35,'mousedown',function(_0x625326){
_0x625326['preventDefault']();

}),_0x48b325?(ig['domHandler']['attr'](_0x8d0130,'href',_0x401eca),ig['domHandler']['attr'](_0x8d0130,'target','_blank')):ig['domHandler']['attr'](_0x8d0130,'href',_0x401eca),_0x401eca=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x401eca,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x401eca,'src',_0x249cad),_0x249cad=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x48b325=ig['domHandler']['getElementById']('#canvas'),_0x48b325=ig['domHandler']['getOffsets'](_0x48b325);
var _0x4b1d2a=_0x48b325['left'],_0x1e5556=_0x48b325['top'];
console['log'](_0x48b325['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x48b325=Math['floor'](_0x4b1d2a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1e5556=Math['floor'](_0x1e5556+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4b1d2a=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x249cad=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x48b325=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1e5556=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4b1d2a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x249cad=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x48b325=ig['domHandler']['getElementById']('#canvas'),_0x48b325=ig['domHandler']['getOffsets'](_0x48b325),_0x4b1d2a=_0x48b325['left'],_0x1e5556=_0x48b325['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x48b325=Math['floor'](_0x4b1d2a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1e5556=Math['floor'](_0x1e5556+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4b1d2a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x249cad=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x48b325=Math['floor'](_0x4b1d2a+this['pos']['x']*_0x249cad)+'px',_0x1e5556=Math['floor'](_0x1e5556+this['pos']['y']*_0x249cad)+'px',_0x4b1d2a=Math['floor'](this['size']['x']*_0x249cad)+'px',_0x249cad=Math['floor'](this['size']['y']*_0x249cad)+'px');
ig['domHandler']['css'](_0x658a35,{
'float':'left','position':'absolute','left':_0x48b325,'top':_0x1e5556,'width':_0x4b1d2a,'height':_0x249cad,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x658a35,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x8d0130,_0x401eca),ig['domHandler']['appendChild'](_0x658a35,_0x8d0130),ig['domHandler']['appendToBody'](_0x658a35),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x255aa1]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x255aa1]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x255aa1]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x255aa1]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x255aa1]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2ab980,_0x3ce5a8,_0x148f75){
this['parent'](_0x2ab980,_0x3ce5a8,_0x148f75);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x148f75&&_0x148f75['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x148f75['div_layer_name']?_0x148f75['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1ba4e7=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1ba4e7);

},'hide':function(){
var _0x38d14d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x38d14d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1f3d25,_0x42aed5,_0x4e6e57){
this['parent'](_0x1f3d25,_0x42aed5,_0x4e6e57);
if(_0x4e6e57)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1f3d25=_0x4e6e57['div_layer_name'],console['log']('settings.centralize:',_0x4e6e57['centralize']),_0x4e6e57['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1f3d25='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1f3d25,'centralize':centralize
});

}catch(_0x3e7777){
console['log'](_0x3e7777);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x56d882,_0x48938c,_0x86e163){
this['parent'](_0x56d882,_0x48938c,_0x86e163),ig['global']['wm']||(this['div_layer_name']=_0x86e163['div_layer_name']?_0x86e163['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x4178a6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4178a6&&ig['domHandler']['show'](_0x4178a6);

},'hide':function(){
var _0xba40d6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xba40d6&&ig['domHandler']['hide'](_0xba40d6);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0xa31441,_0x1639f1,_0x5bd16e){
this['parent'](_0xa31441,_0x1639f1,_0x5bd16e);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent'](),this['updateKittyOpening'](),this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x15f40f){

}
},'draw':function(){
this['parent'](),ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(!ig['wm']){
if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x24a5db){
console['log'](_0x24a5db);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

}
},'drawKittyOpening':function(){
var _0xe92c55=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0xe92c55['addColorStop'](0x0,'#ffed94'),_0xe92c55['addColorStop'](0x1,'#ffcd85'),ig['system']['context']['fillStyle']=_0xe92c55,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['A'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'clicking':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x49ad1d){
this['objectArray']['push'](_0x49ad1d);

},'clickObject':function(_0x402127){
this['isFirstPressed']&&'function'==typeof _0x402127['clicked']&&(_0x402127['clicked'](),this['addToClickedObjectList'](_0x402127)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x402127['clicking']&&(_0x402127['clicking'](),this['clicking']=!0x0),this['isReleased']&&'function'==typeof _0x402127['released']&&(_0x402127['released'](),this['removeFromClickedObjectList'](_0x402127),this['clicking']=!0x1);

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x56df96=null,_0x40a7eb=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x40a7eb&&(_0x40a7eb=this['objectArray'][a]['zIndex'],_0x56df96=this['objectArray'][a]);
if(null!=_0x56df96)null!=this['hoveringItem']?this['hoveringItem']!=_0x56df96&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x56df96['over']&&_0x56df96['over']()):'function'==typeof _0x56df96['over']&&_0x56df96['over'](),this['hoveringItem']=_0x56df96,this['clickObject'](_0x56df96),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x56df96=0x0;
_0x56df96<this['clickedObjectList']['length'];
_0x56df96++)_0x40a7eb=this['clickedObjectList'][_0x56df96],'function'==typeof _0x40a7eb['releasedOutside']&&_0x40a7eb['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click');
if(this['isPressed']=ig['input']['state']('click'))this['clicking']=!0x0;
this['isReleased']&&(this['clicking']=!0x1);

},'addToClickedObjectList':function(_0x59cbe3){
this['clickedObjectList']['push'](_0x59cbe3);

},'removeFromClickedObjectList':function(_0x25962e){
for(var _0x1e3fa1=[],_0x423a7d=0x0;
_0x423a7d<this['clickedObjectList']['length'];
_0x423a7d++){
var _0x50d064=this['clickedObjectList'][_0x423a7d];
_0x50d064!=_0x25962e&&_0x1e3fa1['push'](_0x50d064);

}this['clickedObjectList']=_0x1e3fa1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x38cce6,_0x16a462,_0x53a3e6){
this['parent'](_0x38cce6,_0x16a462,_0x53a3e6);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4a8ebc,_0x3bfd6a,_0x480533){
this['parent'](_0x4a8ebc,_0x3bfd6a,_0x480533),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x252cfc){
for(k in dynamicClickableEntityDivs)if(k==_0x252cfc)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x329a3f,_0x4e30ba,_0xfede70){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x329a3f)?(ig['game']['showOverlay']([_0x329a3f]),$('#'+_0x329a3f)['find']('[href]')['attr']('href',_0x4e30ba)):this['createClickableOutboundLayer'](_0x329a3f,_0x4e30ba,'media/graphics/misc/invisible.png',_0xfede70));

},'createClickableOutboundLayer':function(_0x5bd7c4,_0x4dc8af,_0x2d1c2a,_0x504f59){
var _0x10b1c8=ig['$new']('div');
_0x10b1c8['id']=_0x5bd7c4,document['body']['appendChild'](_0x10b1c8),$('#'+_0x10b1c8['id'])['css']('float','left'),$('#'+_0x10b1c8['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x10b1c8['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x10b1c8['id'])['css']('position','absolute');
var _0x584dfe=w/0x2-destW/0x2,_0x1fb1e4=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x10b1c8['id'])['css']('left',this['pos']['x']),$('#'+_0x10b1c8['id'])['css']('top',this['pos']['y'])):($('#'+_0x10b1c8['id'])['css']('left',_0x584dfe+this['pos']['x']*multiplier),$('#'+_0x10b1c8['id'])['css']('top',_0x1fb1e4+this['pos']['y']*multiplier)),_0x504f59?$('#'+_0x10b1c8['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4dc8af+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2d1c2a+'\x27></a>'):$('#'+_0x10b1c8['id'])['html']('<a\x20href=\x27'+_0x4dc8af+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2d1c2a+'\x27></a>'),dynamicClickableEntityDivs[_0x5bd7c4]={

},dynamicClickableEntityDivs[_0x5bd7c4]['width']=$('#'+_0x10b1c8['id'])['width'](),dynamicClickableEntityDivs[_0x5bd7c4]['height']=$('#'+_0x10b1c8['id'])['height'](),dynamicClickableEntityDivs[_0x5bd7c4]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x5bd7c4]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2cd28e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2cd28e['length'];
i++)_0x2cd28e[i]!=this&&(_0x2cd28e[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2b05b1=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2b05b1['length'];
i++)_0x2b05b1[i]!=this&&(_0x2b05b1[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x18b9b2,_0x17dbb3,_0x5b3e17){
this['parent'](_0x18b9b2,_0x17dbb3,_0x5b3e17),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x32188a,_0x1f11dc,_0x4f4a81,_0x344c4e,_0x40316e){
return _0x32188a={
'x':_0x1f11dc,'y':_0x4f4a81,'width':_0x344c4e,'height':_0x40316e,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x32188a
},this['objects']['push'](_0x32188a),_0x32188a;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x4f9f2c=ig['system']['tick'];
_0x4f9f2c>0x1/0x3c&&(_0x4f9f2c=0x1/0x3c),this['updateLocalTween'](_0x4f9f2c),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5b84c4){

}
},'addLocalDelayedCall':function(_0x5cf71b,_0x31eac6){
this['addLocalTweenTo'](null,{

},_0x5cf71b,this['easeNone'],0x0,_0x31eac6);

},'addLocalTweenTo':function(_0x73a505,_0x1e6a71,_0x5021e9,_0xb9acac,_0x523b10,_0x42c4a6){
'undefined'==typeof _0x523b10&&(_0x523b10=0x0),'undefined'==typeof _0xb9acac&&(_0xb9acac=this['easeNone']),'undefined'==typeof _0x42c4a6&&(_0x42c4a6=null),_0x5021e9={
'obj':_0x73a505,'endProperties':_0x1e6a71,'duration':_0x5021e9,'easing':_0xb9acac,'delay':_0x523b10,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x42c4a6
};
for(var _0x37e019 in _0x1e6a71)Object['hasOwnProperty']['call'](_0x1e6a71,_0x37e019)&&(_0x5021e9['startProperties'][_0x37e019]=_0x73a505[_0x37e019],_0x5021e9['deltaProperties'][_0x37e019]=_0x1e6a71[_0x37e019]-_0x73a505[_0x37e019]);
this['localTweens']['push'](_0x5021e9);

},'updateLocalTween':function(_0x177b18){
for(var _0x4ebc88=0x0;
_0x4ebc88<this['localTweens']['length'];
_0x4ebc88++){
var _0x16644d=this['localTweens'][_0x4ebc88];
if(0x0<_0x16644d['delay'])_0x16644d['delay']-=_0x177b18;
else{
_0x16644d['elapsed']+=_0x177b18;
for(var _0x2dd0f9 in _0x16644d['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x16644d['deltaProperties'],_0x2dd0f9)){
var _0x14a7bf=_0x16644d['deltaProperties'][_0x2dd0f9],_0x2d9416=_0x16644d['startProperties'][_0x2dd0f9],_0x157b44=_0x16644d['easing'],_0x34ab92=_0x16644d['elapsed']/_0x16644d['duration'];
0x1<_0x34ab92&&(_0x34ab92=0x1),_0x34ab92=_0x157b44(_0x34ab92),_0x16644d['obj'][_0x2dd0f9]=_0x2d9416+_0x14a7bf*_0x34ab92;

}if(_0x16644d['elapsed']>=_0x16644d['duration']&&(this['localTweens']['splice'](_0x4ebc88,0x1),_0x4ebc88--,_0x16644d['onComplete']))_0x16644d['onComplete']();

}
}
},'quadOut':function(_0x242860){
return-_0x242860*(_0x242860-0x2);

},'quartOut':function(_0x373b0f){
return-(--_0x373b0f*_0x373b0f*_0x373b0f*_0x373b0f-0x1);

},'backOut':function(_0x5d592f){
return(_0x5d592f-=0x1)*_0x5d592f*(2.70158*_0x5d592f+1.70158)+0x1;

},'easeNone':function(_0x3cc994){
return _0x3cc994;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x496f9a=ig['system']['context'];
_0x496f9a['fillStyle']='#ffffff',_0x496f9a['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x496f9a=0x0;
_0x496f9a<this['objects']['length'];
_0x496f9a++){
var _0x521748=this['objects'][_0x496f9a];
0x1<_0x521748['alpha']&&(_0x521748['alpha']=0x1);
if(0x0!=_0x521748['scaleX']&&0x0!=_0x521748['scaleY']&&0x0<_0x521748['alpha'])this[_0x521748['drawFunctionName']](_0x521748);

}
}
},'drawLogoShield':function(_0x4ee40f){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x4371b1=this['logoCanvas']['getContext']('2d'),_0x13e915=_0x4ee40f['width']*_0x4ee40f['scaleX'],_0x50a0b4=_0x4ee40f['height']*_0x4ee40f['scaleY'],_0x436f3f=0x0,_0x7045db=0x0;
_0x4371b1['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x4371b1['save'](),_0x4371b1['fillStyle']='#e35026',_0x4371b1['beginPath'](),_0x4371b1['moveTo'](_0x436f3f+0.06*_0x13e915,_0x7045db),_0x4371b1['lineTo'](_0x436f3f+0.94*_0x13e915,_0x7045db),_0x4371b1['lineTo'](_0x436f3f+0.86*_0x13e915,_0x7045db+0.89*_0x50a0b4),_0x4371b1['lineTo'](_0x436f3f+0.5*_0x13e915,_0x7045db+_0x50a0b4),_0x4371b1['lineTo'](_0x436f3f+0.14*_0x13e915,_0x7045db+0.89*_0x50a0b4),_0x4371b1['closePath'](),_0x4371b1['fill'](),_0x4371b1['fillStyle']='#ee652b',_0x4371b1['beginPath'](),_0x4371b1['moveTo'](_0x436f3f+0.5*_0x13e915,_0x7045db+0.07*_0x50a0b4),_0x4371b1['lineTo'](_0x436f3f+0.86*_0x13e915,_0x7045db+0.07*_0x50a0b4),_0x4371b1['lineTo'](_0x436f3f+0.79*_0x13e915,_0x7045db+0.84*_0x50a0b4),_0x4371b1['lineTo'](_0x436f3f+0.5*_0x13e915,_0x7045db+0.92*_0x50a0b4),_0x4371b1['closePath'](),_0x4371b1['fill'](),_0x4371b1['restore'](),_0x436f3f=ig['system']['width']/0x2+_0x4ee40f['x']-_0x13e915/0x2,_0x7045db=ig['system']['height']/0x2+_0x4ee40f['y']-_0x50a0b4/0x2,_0x4371b1=ig['system']['context'],_0x4371b1['globalAlpha']=_0x4ee40f['alpha'],_0x4371b1['drawImage'](this['logoCanvas'],0x0,0x0,_0x13e915,_0x50a0b4,_0x436f3f,_0x7045db,_0x13e915,_0x50a0b4),_0x4371b1['globalAlpha']=0x1;

},'drawLetterM':function(_0x224cc5){
var _0x1b4be5=ig['system']['context'],_0x3a0a28=_0x224cc5['width']*_0x224cc5['scaleX'],_0x2a44fb=_0x224cc5['height']*_0x224cc5['scaleY'],_0x320b5c=ig['system']['width']/0x2+_0x224cc5['x']-_0x3a0a28/0x2,_0x167de3=ig['system']['height']/0x2+_0x224cc5['y']-_0x2a44fb/0x2;
_0x1b4be5['save'](),_0x1b4be5['globalAlpha']=_0x224cc5['alpha'],_0x1b4be5['fillStyle']='#ffffff',_0x1b4be5['beginPath'](),_0x1b4be5['moveTo'](_0x320b5c+0.25*_0x3a0a28,_0x167de3+0.2*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.4*_0x3a0a28,_0x167de3+0.2*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.5*_0x3a0a28,_0x167de3+0.37*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.6*_0x3a0a28,_0x167de3+0.2*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.75*_0x3a0a28,_0x167de3+0.2*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.75*_0x3a0a28,_0x167de3+0.7*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.6*_0x3a0a28,_0x167de3+0.7*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.6*_0x3a0a28,_0x167de3+0.45*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.5*_0x3a0a28,_0x167de3+0.63*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.4*_0x3a0a28,_0x167de3+0.45*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.4*_0x3a0a28,_0x167de3+0.7*_0x2a44fb),_0x1b4be5['lineTo'](_0x320b5c+0.25*_0x3a0a28,_0x167de3+0.7*_0x2a44fb),_0x1b4be5['closePath'](),_0x1b4be5['fill'](),_0x1b4be5['globalAlpha']=0x1,_0x1b4be5['restore']();

},'drawText':function(_0x413e73){
if(ig['splashLogoFontLoaded']){
var _0x54f52c=ig['system']['context'],_0x2f0974=_0x413e73['height']*_0x413e73['scaleY'],_0x136ac5=ig['system']['width']/0x2+_0x413e73['x'],_0x23b578=ig['system']['height']/0x2+_0x413e73['y'];
_0x54f52c['save'](),_0x54f52c['globalAlpha']=_0x413e73['alpha'],_0x413e73=Math['round'](0x73/0x98*_0x2f0974);
var _0x1e7bb1=Math['round'](0x3e/0x98*_0x2f0974);
_0x54f52c['textAlign']='left',_0x54f52c['fillStyle']='#316198',_0x54f52c['font']=_0x413e73+'px\x20logofont',_0x54f52c_0x54f52c['font']=_0x1e7bb1+'px\x20logofont',_0x54f52c['fillText']('HTML5\x20gaming\x20solutions',_0x136ac5-0.02*_0x1e7bb1,_0x23b578+_0x2f0974-0.1*_0x1e7bb1),_0x54f52c['globalAlpha']=0x1,_0x54f52c['restore']();

}
},'drawCover':function(_0x102f16){
var _0x22fe10=ig['system']['context'],_0x41d2b3=ig['system']['width']/0x2+_0x102f16['x'];
_0x22fe10['save'](),_0x22fe10['globalAlpha']=_0x102f16['alpha'],_0x22fe10['fillStyle']='#ffffff',_0x22fe10['fillRect'](_0x41d2b3-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x22fe10['globalAlpha']=0x1,_0x22fe10['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x1128c5=function(_0x4cf113,_0x3a4e43){
document['addEventListener']?_0x4cf113['addEventListener']('scroll',_0x3a4e43,!0x1):_0x4cf113['attachEvent']('scroll',_0x3a4e43);

},_0x11fd0e=function(_0x1d7382){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1d7382)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x1475ec=function(_0x4d5c37,_0xd14ff6){
_0x4d5c37['a']['style']['cssText']='max-width:none;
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
font:'+_0xd14ff6+';
';

},_0x1782b5=function(_0x213dc5){
var _0x25059e=_0x213dc5['a']['offsetWidth'],_0x2cc894=_0x25059e+0x64;
return _0x213dc5['f']['style']['width']=_0x2cc894+'px',_0x213dc5['c']['scrollLeft']=_0x2cc894,_0x213dc5['b']['scrollLeft']=_0x213dc5['b']['scrollWidth']+0x64,_0x213dc5['g']!==_0x25059e?(_0x213dc5['g']=_0x25059e,!0x0):!0x1;

},_0x2cfb6f=function(_0x332feb,_0x3c6a56){
function _0x3a4399(){
var _0x4d36d6=_0x24b86a;
_0x1782b5(_0x4d36d6)&&_0x4d36d6['a']['parentNode']&&_0x3c6a56(_0x4d36d6['g']);

}var _0x24b86a=_0x332feb;
_0x1128c5(_0x332feb['b'],_0x3a4399),_0x1128c5(_0x332feb['c'],_0x3a4399),_0x1782b5(_0x332feb);

},_0x132d3c=function(_0x3c3530,_0x1acdbf){
var _0x5505df=_0x1acdbf||{

};
this['family']=_0x3c3530,this['style']=_0x5505df['style']||'normal',this['weight']=_0x5505df['weight']||'normal',this['stretch']=_0x5505df['stretch']||'normal';

},_0x4d8f49=function(){
return null===_0xf0f124&&(_0xf0f124=!!document['fonts']),_0xf0f124;

},_0x1933ce=function(){
if(null===_0x2ff073){
var _0x7849a=document['createElement']('div');
try{
_0x7849a['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0xa47227){

}_0x2ff073=''!==_0x7849a['style']['font'];

}return _0x2ff073;

},_0x3b9a6f=function(_0x4bb37c,_0x1a712b){
return[_0x4bb37c['style'],_0x4bb37c['weight'],_0x1933ce()?_0x4bb37c['stretch']:'','100px',_0x1a712b]['join']('\x20');

},_0x9849b7=null,_0x11b2d7=null,_0x2ff073=null,_0xf0f124=null;
_0x132d3c['prototype']['load']=function(_0x4a62a3,_0xa76d79){
var _0xb41dd=this,_0x1db6c4=_0x4a62a3||'BESbswy',_0x3b6b8e=0x0,_0x512123=_0xa76d79||0xbb8,_0x1073cb=new Date()['getTime']();
return new Promise(function(_0x1f984a,_0x1eabf8){
var _0x1d3cf6;
if(_0x1d3cf6=_0x4d8f49())null===_0x11b2d7&&(_0x4d8f49()&&/Apple/['test'](window['navigator']['vendor'])?(_0x1d3cf6=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x11b2d7=!!_0x1d3cf6&&0x25b>parseInt(_0x1d3cf6[0x1],0xa)):_0x11b2d7=!0x1),_0x1d3cf6=!_0x11b2d7;
if(_0x1d3cf6){
_0x1d3cf6=new Promise(function(_0x4df9b8,_0x2e24ac){
function _0x358266(){
new Date()['getTime']()-_0x1073cb>=_0x512123?_0x2e24ac(Error(''+_0x512123+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3b9a6f(_0xb41dd,'\x22'+_0xb41dd['family']+'\x22'),_0x1db6c4)['then'](function(_0x4b1569){
0x1<=_0x4b1569['length']?_0x4df9b8():setTimeout(_0x358266,0x19);

},_0x2e24ac);

}_0x358266();

});
var _0x508d39=new Promise(function(_0x58dc1c,_0x215e6e){
_0x3b6b8e=setTimeout(function(){
_0x215e6e(Error(''+_0x512123+'ms\x20timeout\x20exceeded'));

},_0x512123);

});
Promise['race']([_0x508d39,_0x1d3cf6])['then'](function(){
clearTimeout(_0x3b6b8e),_0x1f984a(_0xb41dd);

},_0x1eabf8);

}else{
var _0x36de31=function(){
function _0x36de75(){
var _0x1c75d8;
if(_0x1c75d8=-0x1!=_0x4ba164&&-0x1!=_0x4c20ba||-0x1!=_0x4ba164&&-0x1!=_0x1f04bc||-0x1!=_0x4c20ba&&-0x1!=_0x1f04bc)(_0x1c75d8=_0x4ba164!=_0x4c20ba&&_0x4ba164!=_0x1f04bc&&_0x4c20ba!=_0x1f04bc)||(null===_0x9849b7&&(_0x1c75d8=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x9849b7=!!_0x1c75d8&&(0x218>parseInt(_0x1c75d8[0x1],0xa)||0x218===parseInt(_0x1c75d8[0x1],0xa)&&0xb>=parseInt(_0x1c75d8[0x2],0xa))),_0x1c75d8=_0x9849b7&&(_0x4ba164==_0x42e5e3&&_0x4c20ba==_0x42e5e3&&_0x1f04bc==_0x42e5e3||_0x4ba164==_0x13ef75&&_0x4c20ba==_0x13ef75&&_0x1f04bc==_0x13ef75||_0x4ba164==_0x35b506&&_0x4c20ba==_0x35b506&&_0x1f04bc==_0x35b506)),_0x1c75d8=!_0x1c75d8;
_0x1c75d8&&(_0x53e199['parentNode']&&_0x53e199['parentNode']['removeChild'](_0x53e199),clearTimeout(_0x3b6b8e),_0x1f984a(_0xb41dd));

}function _0x298b21(){
if(new Date()['getTime']()-_0x1073cb>=_0x512123)_0x53e199['parentNode']&&_0x53e199['parentNode']['removeChild'](_0x53e199),_0x1eabf8(Error(''+_0x512123+'ms\x20timeout\x20exceeded'));
else{
var _0x54fd26=document['hidden'];
if(!0x0===_0x54fd26||void 0x0===_0x54fd26)_0x4ba164=_0x1983d9['a']['offsetWidth'],_0x4c20ba=_0x3d62e1['a']['offsetWidth'],_0x1f04bc=_0x54b266['a']['offsetWidth'],_0x36de75();
_0x3b6b8e=setTimeout(_0x298b21,0x32);

}
}var _0x1983d9=new _0x11fd0e(_0x1db6c4),_0x3d62e1=new _0x11fd0e(_0x1db6c4),_0x54b266=new _0x11fd0e(_0x1db6c4),_0x4ba164=-0x1,_0x4c20ba=-0x1,_0x1f04bc=-0x1,_0x42e5e3=-0x1,_0x13ef75=-0x1,_0x35b506=-0x1,_0x53e199=document['createElement']('div');
_0x53e199['dir']='ltr',_0x1475ec(_0x1983d9,_0x3b9a6f(_0xb41dd,'sans-serif')),_0x1475ec(_0x3d62e1,_0x3b9a6f(_0xb41dd,'serif')),_0x1475ec(_0x54b266,_0x3b9a6f(_0xb41dd,'monospace')),_0x53e199['appendChild'](_0x1983d9['a']),_0x53e199['appendChild'](_0x3d62e1['a']),_0x53e199['appendChild'](_0x54b266['a']),document['body']['appendChild'](_0x53e199),_0x42e5e3=_0x1983d9['a']['offsetWidth'],_0x13ef75=_0x3d62e1['a']['offsetWidth'],_0x35b506=_0x54b266['a']['offsetWidth'],_0x298b21(),_0x2cfb6f(_0x1983d9,function(_0x19d939){
_0x4ba164=_0x19d939,_0x36de75();

}),_0x1475ec(_0x1983d9,_0x3b9a6f(_0xb41dd,'\x22'+_0xb41dd['family']+'\x22,sans-serif')),_0x2cfb6f(_0x3d62e1,function(_0x4e244a){
_0x4c20ba=_0x4e244a,_0x36de75();

}),_0x1475ec(_0x3d62e1,_0x3b9a6f(_0xb41dd,'\x22'+_0xb41dd['family']+'\x22,serif')),_0x2cfb6f(_0x54b266,function(_0x22cacd){
_0x1f04bc=_0x22cacd,_0x36de75();

}),_0x1475ec(_0x54b266,_0x3b9a6f(_0xb41dd,'\x22'+_0xb41dd['family']+'\x22,monospace'));

};
document['body']?_0x36de31():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x294741(){
document['removeEventListener']('DOMContentLoaded',_0x294741),_0x36de31();

}):document['attachEvent']('onreadystatechange',function _0x59e1c7(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x59e1c7),_0x36de31();

});

}
});

},'object'===typeof module?module['exports']=_0x132d3c:(window['FontFaceObserver']=_0x132d3c,window['FontFaceObserver']['prototype']['load']=_0x132d3c['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x132d3c=document['createElement']('style'),_0x132d3c['type']='text/css',_0x132d3c['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x132d3c),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'image':null,'mute':!0x1,'logo':null,'name':'soundtest','manager':null,'imageName':'','imageName2':'','logoName':'','context':null,'visible':!0x1,'scale':0x0,'autoShow':!0x0,'isMusic':!0x1,'isSfx':!0x1,'disabled':!0x1,'init':function(_0x285731,_0x1dfa0c,_0x30a387){
this['parent'](_0x285731,_0x1dfa0c,_0x30a387),ig['global']['wm']||(this['manager']=_0x30a387['manager'],this['imageName']=_0x30a387['imageName'],this['imageName2']=_0x30a387['imageName2'],this['logoName']=_0x30a387['logoName'],!0x1==ig['game']['mute']&&(this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName']+'.png')),!0x0==ig['game']['mute']&&(this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName2']+'.png')),this['logo']=new ig['Image']('media/graphics/pixel/'+this['logoName']+'.png'),this['context']=ig['system']['context'],this['zIndex']=this['manager']['zIndex']+0x1,this['autoShow']&&this['show']());

},'update':function(){
this['parent'](),!this['isSfx']&&this['isMusic']&&(!0x1==ig['game']['mute']&&(this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName']+'.png')),!0x0==ig['game']['mute']&&(this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName2']+'.png'))),this['isSfx']&&!this['isMusic']&&(!0x1==ig['game']['muteSfx']&&(this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName']+'.png')),!0x0==ig['game']['muteSfx']&&(this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName2']+'.png')));

},'draw':function(){
this['visible']&&(this['parent'](),this['drawLogo'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']),this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']),this['context']['restore']());

},'drawLogo':function(){
this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']),this['context']['drawImage'](this['logo']['data'],0x0,0x0,this['logo']['width'],this['logo']['height'],(this['pos']['x']+0.5*this['logo']['width']*(0x1-this['scale']))/this['scale']-0x96,(this['pos']['y']+0.5*this['logo']['height']*(0x1-this['scale']))/this['scale']-0xf,this['logo']['width'],this['logo']['height']),this['context']['restore']();

},'clicked':function(){
this['disabled']||(console['log']('pressed'),this['isMusic']&&(this['isSfx']=!0x1,ig['game']['mute']?(ig['soundHandler']['unmuteBGM'](!0x0),ig['game']['mute']=!0x1):(ig['soundHandler']['muteBGM'](!0x0),ig['game']['mute']=!0x0)),this['isSfx']&&(this['isMusic']=!0x1,ig['game']['muteSfx']?(ig['soundHandler']['unmuteSFX'](!0x0),ig['game']['muteSfx']=!0x1):(ig['soundHandler']['muteSFX'](!0x0),ig['game']['muteSfx']=!0x0)));

},'clicking':function(){

},'released':function(){

},'hide':function(){
this['hide'](null);

},'hide':function(_0x3c7a05){
this['callback']=_0x3c7a05,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1,this['disabled']=!0x0,this['callback']&&this['callback']();

}['bind'](this)
})['start']();

},'show':function(){
this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['disabled']=!0x1;

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x1d8dd4,_0x327ba6,_0x8220d9){
this['parent'](_0x1d8dd4,_0x327ba6,_0x8220d9);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x2b3163=ig['system']['context'];
_0x2b3163['fillStyle']=this['color']['getHex'](),_0x2b3163['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x46b633,_0x25c846,_0x3ba030){
this['parent'](_0x46b633,_0x25c846,_0x3ba030),ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

},'ready':function(){
this['parent'](),console['log']('ready');

},'initTestCase1':function(){
this['initTestCase1Initialized']=!0x0,this['testEnt']=ig['game']['spawnEntity'](EntityTest,0xc8,0xc8),this['tweenSlow']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x64,'y':0x64
},0x7d0)['easing'](ig['Tween']['Easing']['Bounce']['EaseOut'])['interpolation'](ig['Tween']['Interpolation']['Bezier'])['repeat'](0x2)['yoyo'](!0x0),this['tweenFast']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x12c,'y':0x12c
},0x1f4)['repeat'](0x4)['yoyo'](!0x0),this['tweenSlow']['chain'](this['tweenFast']),this['tweenFast']['chain'](this['tweenSlow']),this['tweenFast']['start']();

},'initTestCase2':function(){
this['initTestCase2Initialized']=!0x0,this['coordsTween']=new ig['TweenDef']({
'x':0x0,'y':0x0
})['to']({
'x':0x64,'y':0x64
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x47890d){
console['log']('Start',_0x47890d),this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x4f12dd){
console['log']('Stop',_0x4f12dd);

}['bind'](this))['onComplete'](function(_0x17b7c4){
console['log']('Complete',_0x17b7c4);

}['bind'](this))['onPause'](function(_0x378683){
console['log']('Pause',_0x378683),this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x6dcd94){
console['log']('Resume',_0x6dcd94);

}['bind'](this))['start']();

},'initTestCase3':function(){
this['initTestCase3Initialized']=!0x0,this['spawnTweenEntity'](),this['spawnTweenControlButtons']();

},'initTestCase4':function(){
this['initTestCase4Initialized']=!0x0,this['testEntityA']=ig['game']['spawnEntity'](EntityTest,0x1c2,0xc8,{
'control':this,'size':new Vector2(0x14,0x28)
}),this['testEntityB']=ig['game']['spawnEntity'](EntityTest,0x1db,0xc8,{
'control':this,'size':new Vector2(0x28,0x14)
}),this['testEntityB']['color']['r']=0xff,this['testEntityB']['color']['g']=0x0,this['testEntityB']['color']['b']=0x0;

},'spawnTweenEntity':function(){
this['tweenEntity']=ig['game']['spawnEntity'](EntityTest,0x37f,0x31,{
'control':this,'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),this['tweenControl']=new ig['TweenDef'](this['tweenEntity']['pos'])['to']({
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
},this['setupTweenControlButtons']();

},'setupTweenControlButtons':function(){
var _0x1e22a5=null;
for(buttonKey in this['tweenControlButtons'])_0x1e22a5=this['tweenControlButtons'][buttonKey],_0x1e22a5['name']=buttonKey,_0x1e22a5['backgroundColor']=_0x1e22a5['color']['getStyle'](),_0x1e22a5['foregroundColor']=_0x1e22a5['color']['getInvertedColor']()['getStyle'](),_0x1e22a5['draw']=function(){
ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),ig['system']['context']['fillStyle']=this['foregroundColor'],ig['system']['context']['font']='18px\x20Arial',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['name'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

};
this['tweenControlButtons']['start']['clicked']=function(){
console['log']('start'),this['control']['tweenControl']['start']();

},this['tweenControlButtons']['start']['clicking']=function(){

},this['tweenControlButtons']['start']['released']=function(){

},this['tweenControlButtons']['stop']['clicked']=function(){
console['log']('stop'),this['control']['tweenControl']['stop']();

},this['tweenControlButtons']['stop']['clicking']=function(){

},this['tweenControlButtons']['stop']['released']=function(){

},this['tweenControlButtons']['pause']['clicked']=function(){
console['log']('pause'),this['control']['tweenControl']['pause']();

},this['tweenControlButtons']['pause']['clicking']=function(){

},this['tweenControlButtons']['pause']['released']=function(){

},this['tweenControlButtons']['resume']['clicked']=function(){
console['log']('resume'),this['control']['tweenControl']['resume']();

},this['tweenControlButtons']['resume']['clicking']=function(){

},this['tweenControlButtons']['resume']['released']=function(){

},this['tweenControlButtons']['end']['clicked']=function(){
console['log']('end'),this['control']['tweenControl']['end']();

},this['tweenControlButtons']['end']['clicking']=function(){

},this['tweenControlButtons']['end']['released']=function(){

},this['tweenControlButtons']['pGame']['clicked']=function(){
ig['game']['pauseGame']();

},this['tweenControlButtons']['pGame']['clicking']=function(){

},this['tweenControlButtons']['pGame']['released']=function(){

};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),!0x0===this['testCase3Initialized']&&this['drawTestCase3Info']();

},'drawTestCase3Info':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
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
},LevelTestDesktopResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

}),ig['baked']=!0x0,ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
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
},LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

}),ig['baked']=!0x0,ig['module']('game.entities.backgrounds.bg')['requires']('impact.entity')['defines'](function(){
EntityBg=ig['Entity']['extend']({
'backgrounds':[{
'image':new ig['Image']('media/graphics/pixel/bg.png')
},{
'image':new ig['Image']('media/graphics/pixel/bg.png')
},{
'image':new ig['Image']('media/graphics/pixel/bg.png')
},{
'image':new ig['Image']('media/graphics/pixel/bg.png')
}],'image':new ig['Image']('media/graphics/pixel/bg.png'),'height':0x400,'speed':0x0,'bgPosX':0x0,'tmpBg':0x0,'init':function(_0x2b0593,_0x699d20,_0x41410b){
this['parent'](_0x2b0593,_0x699d20,_0x41410b),this['speed']=this['controller']['bgSpeed'];
for(_0x2b0593=0x0;
_0x2b0593<this['backgrounds']['length'];
_0x2b0593++)this['tmpBg']=this['backgrounds'][_0x2b0593],this['tmpBg']['x']=_0x2b0593*this['tmpBg']['image']['width'],this['tmpBg']['y']=ig['system']['height']-this['tmpBg']['image']['height'];
this['zIndex']=0x1;

},'update':function(){
this['bgPosX']-=Math['floor'](ig['system']['tick']*this['speed']);

},'draw':function(){
this['parent'](),this['moveBg']();

},'moveBg':function(){
if(this['controller']['state']==states['RUNNING']){
ig['system']['context']['fillStyle']='#3f2f23',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#60e2e2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
for(var _0x5a476d=this['controller']['bgSpeed']*ig['system']['tick'],_0x200676=0x0;
_0x200676<this['backgrounds']['length'];
_0x200676++){
this['tmpBg']=this['backgrounds'][_0x200676],this['tmpBg']['x']-=_0x5a476d;
var _0x2ae697=ig['responsive']['toAnchor'](0x0,ig['responsive']['height']/0x2-this['image']['height']/0x2,'top-left');
this['tmpBg']['image']['draw'](this['tmpBg']['x'],_0x2ae697['y']),this['tmpBg']['image']['draw'](this['tmpBg']['x']+this['image']['width'],_0x2ae697['y']);
var _0x2d216e=new ig['Image']('media/graphics/pixel/bg-bottom.png'),_0x2ae697=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2+this['image']['height']/0x2-_0x2d216e['height']/0x5,'top-left');
_0x2d216e['draw'](_0x2ae697['x']+this['tmpBg']['x'],_0x2ae697['y']),_0x2d216e['draw'](_0x2ae697['x']+_0x2d216e['width']+this['tmpBg']['x'],_0x2ae697['y']),_0x2d216e=new ig['Image']('media/graphics/pixel/bg-top.png'),_0x2ae697=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2-this['image']['height']/0x2-_0x2d216e['height'],'top-left'),_0x2d216e['draw'](_0x2ae697['x']+this['tmpBg']['x'],_0x2ae697['y']);

}for(_0x200676=0x0;
_0x200676<this['backgrounds']['length'];
_0x200676++)this['tmpBg']=this['backgrounds'][_0x200676],0x0>this['tmpBg']['x']+this['tmpBg']['image']['width']&&(_0x5a476d=this['backgrounds'][0x0==_0x200676?this['backgrounds']['length']-0x1:_0x200676-0x1],this['tmpBg']['x']=parseInt(_0x5a476d['x']+_0x5a476d['image']['width'])-0x1);

}else{
ig['system']['context']['fillStyle']='#3f2f23',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#60e2e2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2);
for(_0x200676=0x0;
_0x200676<this['backgrounds']['length'];
_0x200676++)this['tmpBg']=this['backgrounds'][_0x200676],_0x2ae697=ig['responsive']['toAnchor'](0x0,ig['responsive']['height']/0x2-this['image']['height']/0x2,'top-left'),this['tmpBg']['image']['draw'](this['tmpBg']['x'],_0x2ae697['y']),this['tmpBg']['image']['draw'](this['tmpBg']['x']+this['image']['width'],_0x2ae697['y']),_0x2d216e=new ig['Image']('media/graphics/pixel/bg-bottom.png'),_0x2ae697=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2+this['image']['height']/0x2-_0x2d216e['height']/0x5,'top-left'),_0x2d216e['draw'](_0x2ae697['x']+this['tmpBg']['x'],_0x2ae697['y']),_0x2d216e['draw'](_0x2ae697['x']+_0x2d216e['width']+this['tmpBg']['x'],_0x2ae697['y']),_0x2d216e=new ig['Image']('media/graphics/pixel/bg-top.png'),_0x2ae697=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2-this['image']['height']/0x2-_0x2d216e['height'],'top-left'),_0x2d216e['draw'](_0x2ae697['x']+this['tmpBg']['x'],_0x2ae697['y']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.player')['requires']('impact.entity')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'animSheet':new ig['AnimationSheet']('media/graphics/pixel/char-run.png',0x111,0xfc),'flySheet':new ig['AnimationSheet']('media/graphics/pixel/char-fly.png',0x111,0xfc),'fallSheet':new ig['AnimationSheet']('media/graphics/pixel/char-fall.png',0x111,0xfc),'onGround':!0x1,'isJumping':!0x1,'isFallingDown':!0x1,'allowJumpOverPlatform':!0x1,'jumpSpeed':0x708,'jumpSpeedDie':0x5dc,'yPosBeforeJump':0x0,'maxJumpHeight':0x0,'timer':0x0,'stopInAir':!0x1,'stopInAirTime':0.1,'collideWithPlatform':!0x1,'platform':null,'hitObstacle':!0x1,'fallAnimationTimer':0x0,'zIndex':0x5,'run':!0x0,'wasOnPlatform':!0x1,'health':0x3,'fall':null,'checkFalling':!0x1,'isPowerShield':!0x1,'isPowerFly':!0x1,'powerDuration':0x0,'powerFlyDuration':0x0,'shield':new ig['Image']('media/graphics/pixel/shield-effect.png'),'dyingTime':null,'top':!0x1,'hearth':new ig['Image']('media/graphics/pixel/hearth.png'),'powerAlpha':0x1,'powerTween':null,'powerTweenStarted':!0x1,'playerAlpha':0x1,'blinkTween':null,'blinkTweenStarted':!0x1,'blinking':!0x1,'init':function(_0x528a6f,_0x344c92,_0x5945a6){
this['timer']=new ig['Timer'](),this['powerDuration']=new ig['Timer'](),this['powerFlyDuration']=new ig['Timer'](),this['powerFlyDuration']['pause'](),this['size']['x']=0x5a,this['size']['y']=0xcd,this['offset']['x']=0x5a,this['offset']['y']=0x14,this['anims']['run']=new ig['Animation'](this['animSheet'],0.05,[0x0,0x1,0x2,0x3,0x4,0x5]),this['anims']['jump']=new ig['Animation'](this['animSheet'],0.05,[0x1,0x2],!0x0),this['anims']['jumpDown']=new ig['Animation'](this['animSheet'],0.05,[0x0],!0x0),this['anims']['fly']=new ig['Animation'](this['flySheet'],0.05,[0x0,0x1],!0x0),this['anims']['fall']=new ig['Animation'](this['fallSheet'],0.05,[0x0,0x1,0x2,0x3],!0x0),this['anims']['die']=new ig['Animation'](this['fallSheet'],0.05,[0x2,0x3],!0x0),this['currentAnim']=this['anims']['run'],ig['input']['bind'](ig['KEY']['SPACE'],'jump'),this['maxJumpHeight']=1.7*this['size']['y'],this['powerTween']=this['tween']({
'powerAlpha':0x0
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['blinkTween']=this['tween']({
'playerAlpha':0x0
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['parent'](_0x528a6f,_0x344c92,_0x5945a6);

},'draw':function(_0x572b2e,_0x5ee690,_0x4faf6f){
_0x572b2e=ig['system']['context'],_0x572b2e['save'](),_0x572b2e['globalAlpha']=this['powerAlpha'],!this['powerTweenStarted']&&-0x2<=this['powerDuration']['delta']()&&(this['powerTweenStarted']=!0x0,this['powerTween']['start']()),_0x572b2e['restore'](),_0x572b2e=ig['responsive']['toAnchor'](0xa,0xa,'top-left'),0x1==this['health']&&this['hearth']['draw'](_0x572b2e['x'],_0x572b2e['y']),0x2==this['health']&&(this['hearth']['draw'](_0x572b2e['x'],_0x572b2e['y']),this['hearth']['draw'](_0x572b2e['x']+this['hearth']['width'],_0x572b2e['y'])),0x3==this['health']&&(this['hearth']['draw'](_0x572b2e['x'],_0x572b2e['y']),this['hearth']['draw'](_0x572b2e['x']+this['hearth']['width'],_0x572b2e['y']),this['hearth']['draw'](_0x572b2e['x']+this['hearth']['width']+this['hearth']['width'],_0x572b2e['y'])),_0x572b2e=ig['system']['context'],_0x572b2e['save'](),_0x572b2e['globalAlpha']=this['playerAlpha'],!this['blinkTweenStarted']&&!0x0==this['hitObstacle']&&0x0<this['health']&&(this['blinkTweenStarted']=!0x0,this['blinkTween']['start'](),this['blinking']=!0x0),this['parent'](0x0,0x0,_0x4faf6f),!0x0==this['isPowerShield']&&this['shield']['draw'](this['pos']['x']+(this['size']['x']-this['shield']['width'])/0x2,this['pos']['y']+(this['size']['y']-this['shield']['height'])/0x2),_0x572b2e['restore'](),0x2<=this['timer']['delta']()&&!0x0==this['blinkTweenStarted']&&!0x0==this['blinking']&&(this['blinkTween']['stop'](),this['playerAlpha']=0x1,this['blinking']=this['blinkTweenStarted']=!0x1),0x0==this['health']&&(this['blinkTween']['stop'](),this['playerAlpha']=0x1,this['blinking']=this['blinkTweenStarted']=!0x1);

},'update':function(){
this['controller']['state']==states['GAME_OVER']?(this['parent'](),0.5<=this['dyingTime']['delta']()&&(this['doJumpDie'](),this['jumpingDie']()),this['pos']['y']>ig['responsive']['height']&&this['kill']()):this['controller']['state']==states['RUNNING']&&(this['parent'](),this['onGroundCheck'](),this['jumping'](),this['falling'](),this['zIndex']=0x5,this['wasOnPlatform']=!0x1,this['run']&&ig['soundHandler']['sfxPlayer']['soundList']['step']['_sounds'][0x0]['_ended']&&ig['game']['playSfx']('step'),!0x0==this['hitObstacle']&&0x1<this['timer']['delta']()&&(this['controller']['resumeGame'](),this['hitObstacle']=!0x1,this['doRunAnimation']()),0x0==this['health']&&(console['log']('Game\x20Over!!'),this['controller']['gameOver'](),ig['game']['playSfx']('die')),!0x0==this['isPowerShield']&&0x0<=this['powerDuration']['delta']()&&(console['log']('Power\x20done'),this['blinking']=this['isPowerShield']=!0x1),!0x0==this['isPowerFly']&&-0x1<=this['powerFlyDuration']['delta']()&&(console['log']('Power\x20done'),this['isPowerFly']=!0x1,this['powerFlyDuration']['set'](0x0),this['controller']['playerPowerUpSpeedEnd']()),0.25<this['powerFlyDuration']['delta']()&&0.5>this['powerFlyDuration']['delta']()&&this['doFall'](),!0x0==this['isPowerFly']&&-0x1>this['powerFlyDuration']['delta']()&&(this['flyAnimation'](),this['wasOnPlatform']=!0x0,ig['game']['stopSfx']('step'),this['isFallingDown']=!0x1,this['tween']({
'pos':{
'y':ig['responsive']['height']/0x2-0x140
}
},0.35,{
'onComplete':function(){
this['pos']['y']<=ig['responsive']['height']/0x2-0x140&&(this['pos']['y']=ig['responsive']['height']/0x2-0x140);

}['bind'](this)
})['start']()));

},'onGroundCheck':function(){
var _0x3de399=ig['responsive']['height']/0x2+this['controller']['groundHeight'];
this['pos']['y']>=_0x3de399?(this['pos']['y']=_0x3de399,this['onGround']=!0x0):this['onGround']=!0x1;

},'doRunAnimation':function(){
this['hitObstacle']||(this['currentAnim']!=this['anims']['run']&&(this['currentAnim']=this['anims']['run']['rewind']()),this['run']=!0x0);

},'doJump':function(){
if(!0x1==this['isPowerFly']&&!0x1==this['hitObstacle']&&!this['isJumping']&&(!this['isFallingDown']||this['allowJumpOverPlatform']))this['isJumping']=!0x0,this['isFallingDown']=!0x1,ig['game']['stopSfx']('step'),ig['game']['playSfx']('jump'),this['currentAnim']=this['anims']['jump']['rewind'](),this['run']=!0x1,this['jumpSpeed']=0x708;

},'jumping':function(){
!0x0==this['isJumping']&&(this['pos']['y']-=this['jumpSpeed']*ig['system']['tick'],this['jumpSpeed']-=0x157c*ig['system']['tick'],0x0>=this['jumpSpeed']&&this['doFall']());

},'doJumpDie':function(){
this['currentAnim']=this['anims']['die']['rewind'](),this['currentAnim']['gotoFrame'](0x3);

},'jumpingDie':function(){
this['pos']['y']-=this['jumpSpeedDie']*ig['system']['tick'],this['jumpSpeedDie']-=0x1388*ig['system']['tick'],0x1<=ig['system']['tick']&&(this['top']=!0x0),this['dyingTime']['delta']();

},'doFall':function(){
this['isFallingDown']||(this['currentAnim']=this['anims']['jumpDown']['rewind'](),this['isJumping']=!0x1,this['isFallingDown']=!0x0,this['jumpSpeed']=0x2bc,this['wasOnPlatform']=!0x1,this['checkFalling']=!0x0);

},'falling':function(){
this['isFallingDown']&&(this['pos']['y']+=this['jumpSpeed']*ig['system']['tick'],this['jumpSpeed']+=0x4b0*ig['system']['tick'],!0x1==this['wasOnPlatform']&&(this['allowJumpOverPlatform']=!0x1),this['pos']['y']>=ig['responsive']['height']/0x2+this['controller']['groundHeight']&&(this['isFallingDown']=!0x1,this['pos']['y']=ig['responsive']['height']/0x2+this['controller']['groundHeight'],this['checkFalling']=!0x1,this['doRunAnimation']()));

},'fallingWithoutGround':function(){
this['isFallingDown']&&(this['pos']['y']+=this['jumpSpeed']*ig['system']['tick'],this['jumpSpeed']+=0x190*ig['system']['tick'],!0x1==this['wasOnPlatform']&&(this['allowJumpOverPlatform']=!0x1),this['pos']['y']>=ig['responsive']['height']&&this['kill']());

},'hitAnimation':function(){
!0x0==this['hitObstacle']&&(this['currentAnim']=this['anims']['fall']['rewind'](),this['timer']['set']());

},'flyAnimation':function(){
!0x0==this['isPowerFly']&&(this['currentAnim']=this['anims']['fly']);

},'check':function(_0x307606){
if(!((_0x307606 instanceof EntityObstacleSpike||_0x307606 instanceof EntityObstacleBone||_0x307606 instanceof EntityObstacleStone||_0x307606 instanceof EntityObstacleStump||_0x307606 instanceof EntityPowerFly)&&!0x0==this['isPowerFly'])){
if(!0x1==this['isJumping']&&!0x1==this['checkFalling']&&(_0x307606 instanceof EntityObstacleSpike||_0x307606 instanceof EntityObstacleBone||_0x307606 instanceof EntityObstacleStone||_0x307606 instanceof EntityObstacleStump))!0x0==this['isPowerShield']&&(this['powerDuration']['set'](),this['isPowerShield']=!0x1,_0x307606['kill']()),!0x1==this['blinking']&&!0x1==this['isPowerShield']&&0.5<this['powerDuration']['delta']()&&!0x1==this['hitObstacle']&&(ig['game']['stopSfx']('step'),ig['game']['playSfx']('thump'),this['hitObstacle']=!0x0,this['timer']['set'](),this['health']-=0x1,console['log']('HP\x20'+this['health']),0x0<this['health']&&(_0x307606['kill'](),this['hitAnimation'](),ig['game']['stopSfx']('step'),this['controller']['pauseGameFalling'](),this['run']=!0x1),this['blinkTween']['stop'](),this['blinkTweenStarted']=!0x1,this['playerAlpha']=0x1);
_0x307606 instanceof EntityPowerShield&&0x0<this['health']&&(ig['game']['stopSfx']('step'),ig['game']['playSfx']('shield'),this['isPowerShield']=!0x0,_0x307606['kill'](),this['powerDuration']['set'](_0x307606['duration']),this['powerTween']['stop'](),this['powerTweenStarted']=!0x1,this['powerAlpha']=0x1),_0x307606 instanceof EntityPowerFly&&0x0<this['health']&&(ig['game']['stopSfx']('step'),ig['game']['playSfx']('speedUp'),this['controller']['playerPowerUpSpeed'](),this['isPowerFly']=!0x0,_0x307606['kill'](),this['powerFlyDuration']['set'](_0x307606['duration']),this['powerFlyDuration']['unpause']()),!0x0==this['isFallingDown']&&this['pos']['y']+0x32<=_0x307606['pos']['y']&&_0x307606 instanceof EntityPlatform&&!0x1==this['wasOnPlatform']?(this['pos']['y']=_0x307606['pos']['y']-this['size']['y']+0x1e,this['checkFalling']=!0x1,this['wasOnPlatform']=this['allowJumpOverPlatform']=!0x0,this['doRunAnimation']()):this['allowJumpOverPlatform']=!0x1;

}
},'pause':function(){
if((this['isPowerShield']||this['isPowerFly'])&&(null!=this['powerDuration']||null!=this['powerFlyDuration']))this['powerDuration']['pause'](),this['powerFlyDuration']['pause']();

},'resume':function(){
if((this['isPowerShield']||this['isPowerFly'])&&(null!=this['powerDuration']||null!=this['powerFlyDuration']))this['powerDuration']['unpause'](),this['powerFlyDuration']['unpause']();

},'dieAnimation':function(){
this['currentAnim']=this['anims']['die'],this['dyingTime']=new ig['Timer'](0.1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.platform')['requires']('impact.entity')['defines'](function(){
EntityPlatform=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':0x16e,'y':0x5a
},'sizeX':0x16e,'image':new ig['Image']('media/graphics/pixel/platform.png'),'image1':new ig['Image']('media/graphics/pixel/platform2.png'),'image2':new ig['Image']('media/graphics/pixel/platform-right.png'),'zIndex':0x3,'speed':0xa,'bgPosX':0x0,'wasKill':!0x1,'init':function(_0x5d1b81,_0x30d32a,_0x4f145c){
this['parent'](_0x5d1b81,_0x30d32a,_0x4f145c),this['setAnchoredPosition'](-ig['system']['width']/0x2,-ig['system']['height']/0x2,'center-middle');

},'update':function(){
-0x64>0x2*this['sizeX']+this['pos']['x']&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],!0x0==this['controller']['isGameover']&&this['kill']();

},'draw':function(){
this['parent'](),ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),this['image']['draw'](this['pos']['x'],this['pos']['y'],null,null,this['sizeX']),this['image1']['draw'](this['pos']['x']+this['sizeX'],this['pos']['y'],null,null,this['sizeX']-0x50),this['image2']['draw'](this['pos']['x']+0x2*this['sizeX']-0x50,this['pos']['y']+0x3,null,null,0x50);

},'check':function(_0x2725b8){
_0x2725b8 instanceof EntityPlatform&&(this['wasKill']=!0x0,console['log']('coli'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.obstacle_bone')['requires']('impact.entity')['defines'](function(){
EntityObstacleBone=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':0xc2,'y':0x0
},'bone':new ig['Image']('media/graphics/pixel/obs-bone.png'),'spike':new ig['Image']('media/graphics/pixel/obs-spike.png'),'stone':new ig['Image']('media/graphics/pixel/obs-stone.png'),'stump':new ig['Image']('media/graphics/pixel/obs-stump.png'),'zIndex':0x5,'speed':0xa,'init':function(_0x14d5de,_0x3104bf,_0x26b639){
this['parent'](_0x14d5de,_0x3104bf,_0x26b639),this['offset']['x']=0x14;

},'update':function(){
this['pos']['x']<-ig['system']['width']-0x64&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],!0x0==this['controller']['isGameover']&&this['kill']();

},'draw':function(){
this['parent'](),this['bone']['draw'](this['pos']['x']-0x1e,this['pos']['y'],null,null,this['size']['x']+0x14);

},'check':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.obstacle_spike')['requires']('impact.entity')['defines'](function(){
EntityObstacleSpike=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':0xcc,'y':0x0
},'bone':new ig['Image']('media/graphics/pixel/obs-bone.png'),'spike':new ig['Image']('media/graphics/pixel/obs-spike.png'),'stone':new ig['Image']('media/graphics/pixel/obs-stone.png'),'stump':new ig['Image']('media/graphics/pixel/obs-stump.png'),'zIndex':0x4,'speed':0xa,'init':function(_0x54941a,_0xae1310,_0x3d7fe4){
this['parent'](_0x54941a,_0xae1310,_0x3d7fe4),this['offset']['x']=0xa;

},'update':function(){
this['pos']['x']<-ig['system']['width']-0x64&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],!0x0==this['controller']['isGameover']&&this['kill']();

},'draw':function(){
this['parent'](),this['spike']['draw'](this['pos']['x']-0x1e,this['pos']['y'],null,null,this['size']['x']+0xa);

},'check':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.obstacle_stone')['requires']('impact.entity')['defines'](function(){
EntityObstacleStone=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':0xea,'y':0x0
},'bone':new ig['Image']('media/graphics/pixel/obs-bone.png'),'spike':new ig['Image']('media/graphics/pixel/obs-spike.png'),'stone':new ig['Image']('media/graphics/pixel/obs-stone.png'),'stump':new ig['Image']('media/graphics/pixel/obs-stump.png'),'zIndex':0x4,'speed':0xa,'init':function(_0x341693,_0x2cc84c,_0x4793b3){
this['parent'](_0x341693,_0x2cc84c,_0x4793b3);

},'update':function(){
this['pos']['x']<-ig['system']['width']-0x64&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],!0x0==this['controller']['isGameover']&&this['kill']();

},'draw':function(){
this['parent'](),this['stone']['draw'](this['pos']['x']-0xa,this['pos']['y']-0x1e,null,null,this['size']['x']);

},'check':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.obstacle_stump')['requires']('impact.entity')['defines'](function(){
EntityObstacleStump=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':0xf4,'y':0x0
},'bone':new ig['Image']('media/graphics/pixel/obs-bone.png'),'spike':new ig['Image']('media/graphics/pixel/obs-spike.png'),'stone':new ig['Image']('media/graphics/pixel/obs-stone.png'),'stump':new ig['Image']('media/graphics/pixel/obs-stump.png'),'zIndex':0x4,'speed':0xa,'init':function(_0x16c04d,_0x486bbc,_0x3db3f9){
this['parent'](_0x16c04d,_0x486bbc,_0x3db3f9);

},'update':function(){
this['pos']['x']<-ig['system']['width']-0x64&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],!0x0==this['controller']['isGameover']&&this['kill']();

},'draw':function(){
this['parent'](),this['stump']['draw'](this['pos']['x'],this['pos']['y']-0x14,null,null,this['size']['x']);

},'check':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.power_shield')['requires']('impact.entity')['defines'](function(){
EntityPowerShield=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'size':{
'x':0x64,'y':0x64
},'shield':new ig['Image']('media/graphics/pixel/shield.png'),'zIndex':0x5,'speed':0xa,'duration':0x5,'init':function(_0x5040bd,_0x37fb56,_0x50374d){
this['parent'](_0x5040bd,_0x37fb56,_0x50374d);

},'update':function(){
this['pos']['x']<-ig['system']['width']-0x64&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],(!0x0==this['controller']['isGameover']||this['controller']['state']==states['GAME_OVER'])&&this['kill']();

},'draw':function(){
this['shield']['draw'](this['pos']['x'],this['pos']['y'],null,null,this['size']['x']),this['parent']();

},'check':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.power_fly')['requires']('impact.entity')['defines'](function(){
EntityPowerFly=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'size':{
'x':0x64,'y':0x64
},'fly':new ig['Image']('media/graphics/pixel/speed.png'),'zIndex':0x5,'speed':0xa,'duration':0x5,'init':function(_0x38b7b7,_0x572636,_0x1ee0c8){
this['parent'](_0x38b7b7,_0x572636,_0x1ee0c8);

},'update':function(){
this['pos']['x']<-ig['system']['width']-0x64&&this['kill'](),this['pos']['x']-=this['controller']['speed']*ig['system']['tick'],(!0x0==this['controller']['isGameover']||this['controller']['state']==states['GAME_OVER'])&&this['kill']();

},'draw':function(){
this['parent'](),this['fly']['draw'](this['pos']['x'],this['pos']['y'],null,null,this['size']['x']);

},'check':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.platformcontroller')['requires']('impact.entity','game.entities.games.platform','game.entities.games.obstacle_bone','game.entities.games.obstacle_spike','game.entities.games.obstacle_stone','game.entities.games.obstacle_stump','game.entities.games.power_shield','game.entities.games.power_fly')['defines'](function(){
EntityPlatformController=ig['Entity']['extend']({
'zIndex':0x3,'speed':0x1f4,'tile':[],'canBuild':!0x1,'timer':0x0,'distance':0x2d2,'distanceMin':0x2d2,'distanceMax':0xfa0,'platform':null,'obstacle':null,'level':0x0,'hightLevel':0x0,'lowLevel':0x0,'middleLevel':0x0,'tileWidth':0x0,'tileWidthMin':0xc8,'tileWidthMax':0x16e,'timer':new ig['Timer'](),'powerShield':null,'powerFly':null,'isGameover':!0x1,'init':function(_0x4dc71e,_0x403295,_0x1cf2e5){
this['setAnchoredPosition'](0x0,0x0,'top-left'),this['lowLevel']=ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x2,'top-left'),this['middleLevel']=ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x2-0xa0,'top-left'),this['hightLevel']=ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x2-0xfa,'top-left'),this['tileWidth']=Math['floor'](Math['random']()*(this['tileWidthMax']-this['tileWidthMin']+0x1)+this['tileWidthMin']);
var _0x50e0d1=Math['floor'](0x3*Math['random']());
ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x20,'top-left'),0x0==_0x50e0d1&&(this['level']=this['lowLevel']['y'],this['platform']=ig['game']['spawnEntity'](EntityPlatform,ig['system']['width'],this['level']+0xa,{
'controller':this
}),this['platform']['sizeX']=this['tileWidth'],this['platform']['size']['x']=0x2*this['tileWidth']),0x1==_0x50e0d1&&(this['level']=this['hightLevel']['y'],this['platform']=ig['game']['spawnEntity'](EntityPlatform,ig['system']['width'],this['level']+0xa,{
'controller':this
}),this['platform']['sizeX']=this['tileWidth'],this['platform']['size']['x']=0x2*this['tileWidth']),0x2==_0x50e0d1&&(this['level']=this['middleLevel']['y'],this['platform']=ig['game']['spawnEntity'](EntityPlatform,ig['system']['width'],this['level']+0xa,{
'controller':this
}),this['platform']['sizeX']=this['tileWidth'],this['platform']['size']['x']=0x2*this['tileWidth']),this['platform']['setAnchoredPosition'](0x0,0x0,'top-left'),_0x50e0d1=Math['floor'](0x4*Math['random']()),0x0==_0x50e0d1&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleSpike,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a,{
'controller':this
})),0x1==_0x50e0d1&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStone,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a+0x1e,{
'controller':this
})),0x2==_0x50e0d1&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStump,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a+0x14,{
'controller':this
})),0x3==_0x50e0d1&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleBone,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a,{
'controller':this
})),this['powerFly']=ig['game']['spawnEntity'](EntityPowerFly,this['platform']['pos']['x']+this['platform']['sizeX']-0x8c,this['platform']['pos']['y']-0x4b,{
'controller':this
}),this['parent'](_0x4dc71e,_0x403295,_0x1cf2e5);

},'update':function(){
ig['game']['sortEntitiesDeferred'](),this['lowLevel']=ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x2,'top-left'),this['middleLevel']=ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x2-0xa0,'top-left'),this['hightLevel']=ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height']/0x2-0xfa,'top-left'),this['setAnchoredPosition'](0x0,ig['system']['height']/0x2,'top-left'),this['distance']=Math['floor'](Math['random']()*(this['distanceMax']-this['distanceMin']+0x1)+this['distanceMin']),this['spawnPlatform']();

},'spawnPlatform':function(){
if(this['platform']['pos']['x']<ig['system']['width']/0x2){
this['tileWidth']=Math['floor'](Math['random']()*(this['tileWidthMax']-this['tileWidthMin']+0x1)+this['tileWidthMin']);
var _0x190247=Math['floor'](0x3*Math['random']());
ig['responsive']['toAnchor'](ig['system']['width'],ig['system']['height'],'top-left');
if(0x0==_0x190247){
this['level']=this['lowLevel']['y'],this['platform']=ig['game']['spawnEntity'](EntityPlatform,ig['system']['width']+0xb7,this['level']+0xa,{
'controller':this
}),this['platform']['sizeX']=this['tileWidth'],this['platform']['size']['x']=0x2*this['tileWidth'];
var _0x1978ec=Math['floor'](0x4*Math['random']());
0x1==_0x1978ec&&this['spawnObstacle'](),this['RandomPower']();

}0x1==_0x190247&&(this['level']=this['hightLevel']['y'],this['platform']=ig['game']['spawnEntity'](EntityPlatform,ig['system']['width']+0xb7,this['level']+0xa,{
'controller':this
}),this['platform']['sizeX']=this['tileWidth'],this['platform']['size']['x']=0x2*this['tileWidth'],_0x1978ec=Math['floor'](0x4*Math['random']()),0x0==_0x1978ec&&this['spawnObstacle'](),this['RandomPower']()),0x2==_0x190247&&(this['level']=this['middleLevel']['y'],this['platform']=ig['game']['spawnEntity'](EntityPlatform,ig['system']['width']+0xb7,this['level']+0xa,{
'controller':this
}),this['platform']['sizeX']=this['tileWidth'],this['platform']['size']['x']=0x2*this['tileWidth'],_0x1978ec=Math['floor'](0x4*Math['random']()),0x2==_0x1978ec&&this['spawnObstacle'](),this['RandomPower']());

}
},'spawnObstacle':function(){
if(this['obstacle']['pos']['x']<ig['system']['width']){
ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
var _0x32ffc8=Math['floor'](0x4*Math['random']());
0x0==_0x32ffc8&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleBone,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a,{
'controller':this
})),0x1==_0x32ffc8&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleSpike,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a,{
'controller':this
})),0x2==_0x32ffc8&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStone,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a+0x1e,{
'controller':this
})),0x3==_0x32ffc8&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStump,this['platform']['pos']['x']+this['platform']['sizeX'],this['platform']['pos']['y']-0x5a+0x14,{
'controller':this
}));

}
},'RandomPower':function(){
var _0x248624=Math['floor'](0x14*Math['random']());
0x0==_0x248624&&(this['powerShield']=ig['game']['spawnEntity'](EntityPowerShield,this['platform']['pos']['x']+this['platform']['sizeX']-0x78,this['platform']['pos']['y']-0x46,{
'controller':this
})),0x1==_0x248624&&(this['powerFly']=ig['game']['spawnEntity'](EntityPowerFly,this['platform']['pos']['x']+this['platform']['sizeX']-0x78,this['platform']['pos']['y']-0x46,{
'controller':this
}));

},'stopPlatform':function(){
this['speed']=0x0;

},'resumePlatform':function(){
this['speed']=0x1f4;

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.score-panel')['requires']('impact.entity')['defines'](function(){
EntityScorePanel=ig['Entity']['extend']({
'controller':null,'visible':!0x1,'context':null,'scale':0x0,'init':function(_0x6010e7,_0x221f33,_0x2613f1){
this['parent'](_0x6010e7,_0x221f33,_0x2613f1),this['controller']=_0x2613f1['controller'],this['context']=ig['system']['context'];

},'update':function(){
this['parent']();

},'draw':function(){
if(this['visible']){
this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']);
if(ig['system']['width']<ig['system']['height']){
var _0x310086=0x60;
this['pos']['y']=0x5a;

}else _0x310086=0x48,this['pos']['y']=0x46;
this['context']['font']=_0x310086+'px\x20arco,\x20arco',this['context']['textAlign']='center',this['context']['fillStyle']='#382017';
var _0x310086=this['pos']['x']/this['scale'],_0x25e47f=this['pos']['y']/this['scale'];
this['context']['fillText'](this['controller']['score']['toFixed'](0x0),_0x310086,_0x25e47f),this['context']['fillStyle']='rgba(255,255,255,255)',_0x310086-=0x2/this['scale'],_0x25e47f-=0x2/this['scale'],this['context']['fillText'](this['controller']['score']['toFixed'](0x0),_0x310086,_0x25e47f),this['context']['restore']();

}
},'show':function(){
this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'hide':function(){
this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1;

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'manager':null,'imageName':'','image':null,'context':null,'visible':!0x1,'scale':0x0,'autoShow':!0x0,'align':'TOP_LEFT','centerDst':{
'x':0x0,'y':0x0
},'isPopUp':!0x1,'init':function(_0x2244be,_0x30e32b,_0xaf53e2){
this['parent'](_0x2244be,_0x30e32b,_0xaf53e2),this['manager']=_0xaf53e2['manager'],this['imageName']=_0xaf53e2['imageName'],this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName']+'.png'),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['context']=ig['system']['context'],this['setAlign'](),this['zIndex']=this['manager']['zIndex']+0x1,this['autoShow']&&this['show'](),'function'==typeof this['manager']['getCenter']&&(this['centerDst']['x']=this['pos']['x']+this['size']['x']/0x2-this['manager']['getCenter']()['x'],this['centerDst']['y']=this['pos']['y']+this['size']['y']/0x2-this['manager']['getCenter']()['y'],this['isPopUp']=!0x0);

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['image']['width']/0x2,this['pos']['y']-=this['image']['height']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['image']['width'];
break;
case'TOP_MIDDLE':this['pos']['x']-=this['image']['width']/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['image']['width'],this['pos']['y']-=this['image']['height']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['image']['height']/0x2;
break;
case'BOTTOM_MIDDLE':this['pos']['x']-=this['image']['width']/0x2,this['pos']['y']-=this['image']['height'];

}
},'draw':function(){
if(this['visible']){
this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']);
if(this['isPopUp']){
var _0xfed7bb=(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],_0x3d8970=(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],_0xfed7bb=_0xfed7bb-this['centerDst']['x']*(0x1-this['manager']['scale'])/this['scale'],_0x3d8970=_0x3d8970-this['centerDst']['y']*(0x1-this['manager']['scale'])/this['scale'];
this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],_0xfed7bb,_0x3d8970,this['image']['width'],this['image']['height']);

}else this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']);
this['context']['restore']();

}
},'hide':function(){
this['hide'](null);

},'hide':function(_0x23859e){
this['callback']=_0x23859e,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1,this['callback']&&this['callback']();

}['bind'](this)
})['start']();

},'show':function(){
this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-hover-clicked')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonHoverClicked=EntityButton['extend']({
'btnId':'','manager':null,'imageName':'','image':null,'context':null,'align':'CENTER','visible':!0x1,'scale':0x0,'autoShow':!0x0,'centerDst':{
'x':0x0,'y':0x0
},'isPopUp':!0x1,'oldZIndex':-0x1,'pressed':!0x1,'disabled':!0x1,'init':function(_0x2579a8,_0x35b1b2,_0x2a8857){
this['parent'](_0x2579a8,_0x35b1b2,_0x2a8857),this['btnId']=_0x2a8857['btnId'],this['manager']=_0x2a8857['manager'],this['imageName']=_0x2a8857['imageName'],this['image']=new ig['Image']('media/graphics/pixel/'+this['imageName']+'.png'),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['setAlign'](),this['context']=ig['system']['context'],this['oldZIndex']=this['zIndex']=this['manager']['zIndex']+0x1,this['autoShow']?this['show']():this['zIndex']=-0x1,'function'==typeof this['manager']['getCenter']&&(this['centerDst']['x']=this['pos']['x']+this['size']['x']/0x2-this['manager']['getCenter']()['x'],this['centerDst']['y']=this['pos']['y']+this['size']['y']/0x2-this['manager']['getCenter']()['y'],this['isPopUp']=!0x0);

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['image']['width']/0x2,this['pos']['y']-=this['image']['height']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['image']['width'];
break;
case'TOP_MIDDLE':this['pos']['x']-=this['image']['width']/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['image']['width'],this['pos']['y']-=this['image']['height']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['image']['height']/0x2;

}
},'checkRelease':function(){
ig['input']['released']('click')&&this['released']();

},'clicked':function(){
!this['disabled']&&!this['pressed']&&this['visible']&&(this['pressed']=!0x0,this['scale']=0.8);

},'clicking':function(){

},'released':function(){
this['pressed']&&(this['pressed']=!0x1,this['visible']&&'function'===typeof this['manager']['onButtonReleased']&&(this['scale']=0x1,this['manager']['onButtonReleased'](this['btnId']),ig['game']['playSfx']('click')));

},'over':function(){

},'leave':function(){

},'draw':function(){
if(this['visible']){
this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']);
if(this['isPopUp']){
var _0x52c495=(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],_0x180229=(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],_0x52c495=_0x52c495-this['centerDst']['x']*(0x1-this['manager']['scale'])/this['scale'],_0x180229=_0x180229-this['centerDst']['y']*(0x1-this['manager']['scale'])/this['scale'];
this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],_0x52c495,_0x180229,this['image']['width'],this['image']['height']);

}else this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']);
this['context']['restore'](),this['checkRelease']();

}
},'setImage':function(_0x77e625){
this['image']=new ig['Image']('media/graphics/pixel/'+_0x77e625+'.png');

},'hide':function(){
this['disabled']=!0x0,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1,this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']();

},'show':function(){
this['zIndex']=this['oldZIndex'],this['visible']=!0x0,ig['game']['sortEntitiesDeferred'](),this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['disabled']=!0x1;

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.player-snap')['requires']('impact.entity')['defines'](function(){
EntityPlayerSnap=ig['Entity']['extend']({
'visible':!0x1,'scale':0x0,'moveSheet':new ig['AnimationSheet']('media/graphics/pixel/char-panda-dab.png',0x111,0xfc),'snapSheet':new ig['AnimationSheet']('media/graphics/pixel/char-panda-dab.png',0x111,0xfc),'zIndex':0x3e9,'done':!0x1,'timer':new ig['Timer'](),'leftDone':!0x1,'rightDone':!0x1,'snapDone':!0x1,'init':function(_0x588748,_0x1adeca,_0x21b209){
this['parent'](_0x588748,_0x1adeca,_0x21b209),this['anims']['move']=new ig['Animation'](this['moveSheet'],0.05,[0x0],!0x0),this['anims']['snap']=new ig['Animation'](this['snapSheet'],0.05,[0x1],!0x0),this['currentAnim']=this['anims']['snap'];

},'draw':function(){
this['visible']&&this['parent']();

},'update':function(){
this['visible']&&this['parent']();

},'hide':function(){
this['hide'](null);

},'hide':function(_0x18248d){
this['callback']=_0x18248d,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1,this['callback']&&this['callback']();

}['bind'](this)
})['start']();

},'show':function(){
this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'moveLeft':function(){
!0x1==this['done']&&!0x1==this['leftDone']&&(this['tween']({
'pos':{
'x':ig['system']['width']/0x2-0x96
}
},0.25,{
'onComplete':function(){
this['leftDone']=this['done']=!0x0;

}['bind'](this)
})['start'](),this['currentAnim']=this['anims']['move'],this['currentAnim']['flip']['x']=!0x1,this['timer']['set'](0.25));

},'moveRight':function(){
!0x0==this['done']&&0x0<this['timer']['delta']()&&(this['tween']({
'pos':{
'x':ig['system']['width']/0x2-0x7d
}
},0.25,{
'onComplete':function(){
this['timer']['pause'](),this['done']=!0x1,this['rightDone']=!0x0;

}['bind'](this)
})['start'](),this['currentAnim']=this['anims']['move'],this['currentAnim']['flip']['x']=!0x0,this['timer']['set'](0.25));

},'snap':function(){
!0x0==this['rightDone']&&(this['timer']['unpause'](),0x0<this['timer']['delta']()&&(this['currentAnim']['flip']['x']=!0x1,this['currentAnim']=this['anims']['snap'],this['snapDone']=this['rightDone']=!0x1,this['timer']['pause'](),this['timer']['set'](0.25))),!0x1==this['snapDone']&&(this['timer']['unpause'](),0x1<this['timer']['delta']()&&(this['leftDone']=this['done']=!0x1));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-gameover')['requires']('impact.entity','game.entities.title','game.entities.buttons.button-hover-clicked','game.entities.games.player-snap')['defines'](function(){
EntityPopupGameover=ig['Entity']['extend']({
'manager':null,'buttons':{

},'visible':!0x1,'scale':0x0,'context':null,'textPosY':0x0,'title':null,'playerSnap':null,'timer':new ig['Timer'](),'image':new ig['Image']('media/graphics/pixel/panel.png'),'init':function(_0x17b008,_0x52b308,_0x26903a){
this['parent'](_0x17b008,_0x52b308,_0x26903a),this['zIndex']=0x3e8,this['context']=ig['system']['context'],this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['spawnContent'](),this['timer']['pause']();

},'update':function(){
this['parent']();
var _0x43b79c=ig['system']['width']/0x2,_0x247e3b=ig['system']['height']/0x2,_0x247e3b=_0x247e3b-0x7d;
this['title']['setAnchoredPosition'](_0x43b79c-this['title']['size']['x']/0x2,_0x247e3b-0xdc,'top-left'),this['playerSnap']['pos']['y']<_0x247e3b-0x50||this['playerSnap']['pos']['y']>_0x247e3b-0x50?(this['playerSnap']['anchorType']='top-left',this['playerSnap']['anchoredPositionY']=_0x247e3b-0x50):(this['playerSnap']['anchorType']='none',this['playerSnap']['pos']['x']<_0x43b79c-0x80-0x64||this['playerSnap']['pos']['x']>_0x43b79c-0x80+0x64?(this['playerSnap']['anchorType']='top-left',this['playerSnap']['anchoredPositionX']=_0x43b79c-0x80):(this['playerSnap']['anchorType']='none',_0x43b79c=ig['system']['width']/0x2,_0x247e3b=ig['system']['height']/0x2,this['buttons']['home']['setAnchoredPosition'](_0x43b79c-this['buttons']['home']['size']['x']/0x2-0x55,_0x247e3b+this['buttons']['home']['size']['y']/0x2+0x96,'top-left'),this['buttons']['retry']['setAnchoredPosition'](_0x43b79c-this['buttons']['retry']['size']['x']/0x2+0x55,_0x247e3b+this['buttons']['retry']['size']['y']/0x2+0x96,'top-left'),0x0<this['timer']['delta']()&&(this['playerSnap']['moveLeft'](),this['playerSnap']['moveRight'](),this['playerSnap']['snap'](),this['timer']['pause']())));

},'spawnContent':function(){
var _0x39cef2=ig['system']['width']/0x2,_0x57ad92=ig['system']['height']/0x2,_0x57ad92=_0x57ad92-0x7d;
this['title']=ig['game']['spawnEntity'](EntityTitle,_0x39cef2-0x69,_0x57ad92-0x82,{
'manager':this,'imageName':'txt-gameover','align':'TOP_MIDDLE','autoShow':!0x1
}),this['title']['size']['x']=0x110,this['title']['size']['y']=0x9a,this['playerSnap']=ig['game']['spawnEntity'](EntityPlayerSnap,_0x39cef2-0x80,_0x57ad92-0x64,{
'controller':this
}),this['playerSnap']['setAnchoredPosition'](_0x39cef2-0x80,_0x57ad92-0x50,'top-left'),this['textPosY']=_0x57ad92,_0x39cef2-=0x5a,_0x57ad92=ig['system']['height']/0x2,_0x57ad92+=0x69,this['buttons']['home']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x39cef2,_0x57ad92,{
'manager':this,'imageName':'btn-home','btnId':'home','align':'TOP_RIGHT','autoShow':!0x1
}),this['buttons']['home']['size']['x']=0x96,this['buttons']['home']['size']['y']=0x82,this['buttons']['home']['setAnchoredPosition'](_0x39cef2,_0x57ad92,'top-left'),_0x39cef2+=0x78,this['buttons']['retry']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x39cef2,_0x57ad92,{
'manager':this,'imageName':'btn-retry','btnId':'retry','align':'TOP_LEFT','autoShow':!0x1
}),this['buttons']['retry']['size']['x']=0x96,this['buttons']['retry']['size']['y']=0x82,this['buttons']['retry']['setAnchoredPosition'](_0x39cef2,_0x57ad92,'top-left');

},'draw':function(){
if(this['visible']){
this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']);
var _0x2aa3e6=ig['system']['width']/0x2,_0x5163b1=ig['system']['height']/0x2;
this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(_0x2aa3e6-this['image']['width']/0x2+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(_0x5163b1-this['image']['height']/0x2-0x46+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],1.2*this['image']['height']),_0x2aa3e6=ig['system']['width']/0x2/this['scale'],_0x5163b1=ig['responsive']['toAnchor'](-0x46,0x6e,'center-middle'),this['context']['font']='32px\x20arco,\x20arco',this['context']['textAlign']='center',this['context']['fillStyle']='#382017',this['context']['fillText'](_STRINGS['Game']['Score'],_0x2aa3e6-0x46+0x2,_0x5163b1['y']),this['context']['fillStyle']='rgba(255,255,255,255)',this['context']['fillText'](_STRINGS['Game']['Score'],_0x2aa3e6-0x46-0x2/this['scale'],_0x5163b1['y']-0x2/this['scale']),this['context']['font']='44px\x20arco,\x20arco',this['context']['fillStyle']='#382017',this['context']['fillText'](this['manager']['score']['toFixed'](0x0),_0x2aa3e6+0x64+0x2/this['scale'],_0x5163b1['y']+0x1/this['scale']),this['context']['fillStyle']='rgba(255,255,255,255)',this['context']['fillText'](this['manager']['score']['toFixed'](0x0),_0x2aa3e6+0x64-0x2/this['scale'],_0x5163b1['y']+-0x1/this['scale']),this['context']['font']='32px\x20arco,\x20arco',this['context']['fillStyle']='#382017',this['context']['fillText'](_STRINGS['Game']['HighScore'],_0x2aa3e6-0x46+0x2/this['scale'],_0x5163b1['y']+0x38/this['scale']),this['context']['fillStyle']='rgba(255,255,255,255)',this['context']['fillText'](_STRINGS['Game']['HighScore'],_0x2aa3e6-0x46-0x2/this['scale'],_0x5163b1['y']+0x36/this['scale']),this['context']['font']='44px\x20arco,\x20arco',this['context']['fillStyle']='#382017',this['context']['fillText'](ig['game']['sessionData']['highScore']['toFixed'](0x0),_0x2aa3e6+0x64+0x2/this['scale'],_0x5163b1['y']+0x38/this['scale']),this['context']['fillStyle']='rgba(255,255,255,255)',this['context']['fillText'](ig['game']['sessionData']['highScore']['toFixed'](0x0),_0x2aa3e6+0x64-0x2/this['scale'],_0x5163b1['y']+0x36/this['scale']),this['context']['restore']();

}
},'show':function(){
for(var _0x51c0bb in this['buttons'])this['buttons']['hasOwnProperty'](_0x51c0bb)&&this['buttons'][_0x51c0bb]['show']();
this['timer']['set'](0x1),this['title']['show'](),this['playerSnap']['show'](),this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'hide':function(_0x5cc0aa){
for(var _0x250bde in this['buttons'])this['buttons']['hasOwnProperty'](_0x250bde)&&this['buttons'][_0x250bde]['hide']();
this['title']['hide'](function(){
_0x5cc0aa&&_0x5cc0aa();

}['bind'](this)),this['playerSnap']['hide'](function(){
_0x5cc0aa&&_0x5cc0aa();

}['bind'](this)),this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1;

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x1e584c){
switch(_0x1e584c){
case'home':this['hide'](function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this));
break;
case'retry':this['hide'](function(){
ig['game']['director']['reloadLevel']();

}['bind'](this));

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-paused')['requires']('impact.entity','game.entities.title','game.entities.buttons.button-hover-clicked')['defines'](function(){
EntityPopupPaused=ig['Entity']['extend']({
'manager':null,'visible':!0x1,'scale':0x0,'image':new ig['Image']('media/graphics/pixel/panel.png'),'buttons':{

},'align':'TOP_LEFT','musicToggle':null,'sfxToggle':null,'init':function(_0x479215,_0x185d44,_0x2c2ddb){
this['parent'](_0x479215,_0x185d44,_0x2c2ddb),this['zIndex']=0x3e8,this['context']=ig['system']['context'],this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['setAlign'](),this['spawnContent']();

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['image']['width']/0x2,this['pos']['y']-=this['image']['height']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['image']['width'];
break;
case'CENTER_RIGHT':this['pos']['x']-=this['image']['width'],this['pos']['y']-=this['image']['height']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['image']['height']/0x2;

}
},'spawnContent':function(){
var _0x5cc881=this['pos']['x']+this['size']['x']/0x2,_0x524a20=this['pos']['y']+0x3c;
this['musicToggle']=ig['game']['spawnEntity'](EntityButtonSound,_0x5cc881,_0x524a20,{
'manager':this,'imageName':'btn-on','imageName2':'btn-off','logoName':'icn-music','autoShow':!0x1,'isMusic':!0x0
}),this['musicToggle']['size']['x']=0xb6,this['musicToggle']['size']['y']=0x4e,this['sfxToggle']=ig['game']['spawnEntity'](EntityButtonSound,_0x5cc881,_0x524a20,{
'manager':this,'imageName':'btn-on','imageName2':'btn-off','logoName':'icn-sfx','autoShow':!0x1,'isSfx':!0x0
}),this['sfxToggle']['size']['x']=0xb6,this['sfxToggle']['size']['y']=0x4e,this['title']=ig['game']['spawnEntity'](EntityTitle,_0x5cc881-0x69,_0x524a20-0x82,{
'manager':this,'imageName':'txt-pause','align':'TOP_MIDDLE','autoShow':!0x1
}),this['title']['size']['x']=0x124,this['title']['size']['y']=0x56,this['buttons']['resume']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x5cc881,_0x524a20,{
'manager':this,'imageName':'btn-play','btnId':'resume','align':'TOP_MIDDLE','autoShow':!0x1
}),this['buttons']['resume']['setAnchoredPosition'](_0x5cc881-0x1e,_0x524a20+this['title']['size']['y']+0x5a,'top-left'),this['buttons']['resume']['size']['x']=0x96,this['buttons']['resume']['size']['y']=0x82,this['buttons']['home']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x5cc881,_0x524a20,{
'manager':this,'imageName':'btn-home','btnId':'home','align':'TOP_MIDDLE','autoShow':!0x1
}),this['buttons']['home']['size']['x']=0x96,this['buttons']['home']['size']['y']=0x82,this['buttons']['retry']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x5cc881,_0x524a20,{
'manager':this,'imageName':'btn-retry','btnId':'retry','align':'TOP_LEFT','autoShow':!0x1
}),this['buttons']['retry']['setAnchoredPosition'](_0x5cc881+0x32,_0x524a20+this['title']['size']['y']+0x64,'top-left'),this['buttons']['retry']['size']['x']=0x96,this['buttons']['retry']['size']['y']=0x82;

},'update':function(){
this['parent']();
var _0x4072d6=ig['system']['width']/0x2,_0x36ffae=ig['system']['height']/0x2;
this['musicToggle']['setAnchoredPosition'](_0x4072d6-this['musicToggle']['size']['x']/0x2+0x3c,_0x36ffae+0x28,'top-left'),this['sfxToggle']['setAnchoredPosition'](_0x4072d6-this['sfxToggle']['size']['x']/0x2+0x3c,_0x36ffae-0x50,'top-left'),this['title']['setAnchoredPosition'](_0x4072d6-this['title']['size']['x']/0x2,_0x36ffae-0xdc,'top-left'),this['buttons']['home']['setAnchoredPosition'](_0x4072d6-this['buttons']['home']['size']['x']/0x2-0xa5,_0x36ffae+this['buttons']['home']['size']['y']/0x2+0x64,'top-left'),this['buttons']['resume']['setAnchoredPosition'](_0x4072d6-this['buttons']['resume']['size']['x']/0x2,_0x36ffae+this['buttons']['resume']['size']['y']/0x2+0x64,'top-left'),this['buttons']['retry']['setAnchoredPosition'](_0x4072d6-this['buttons']['retry']['size']['x']/0x2+0xa5,_0x36ffae+this['buttons']['retry']['size']['y']/0x2+0x64,'top-left');

},'draw':function(){
this['visible']&&(this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']),this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']),this['context']['restore']());

},'hide':function(_0x1263b6){
this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1,_0x1263b6&&_0x1263b6();

}['bind'](this)
})['start'](),this['hideContents']();

},'show':function(){
this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['showContents']();

}['bind'](this)
})['start'](),this['showContents']();

},'showContents':function(){
this['title']['show'](),this['musicToggle']['show'](),this['sfxToggle']['show']();
for(var _0x5a18ad in this['buttons'])this['buttons']['hasOwnProperty'](_0x5a18ad)&&this['buttons'][_0x5a18ad]['show']();

},'hideContents':function(){
this['title']['hide'](),this['musicToggle']['hide'](),this['sfxToggle']['hide']();
for(var _0xbb7bee in this['buttons'])this['buttons']['hasOwnProperty'](_0xbb7bee)&&this['buttons'][_0xbb7bee]['hide']();

},'getCenter':function(){
return{
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x2
};

},'onButtonReleased':function(_0x1a7524){
switch(_0x1a7524){
case'resume':this['hide'](function(){
this['manager']['resumeGame']();

}['bind'](this));
break;
case'home':this['hide'](function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this));
break;
case'retry':this['hide'](function(){
ig['game']['director']['reloadLevel']();

}['bind'](this));

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.slice')['requires']('impact.entity','game.entities.games.player','game.entities.backgrounds.bg')['defines'](function(){
GameTrailNode=ig['Class']['extend']({
'x':0x0,'y':0x0,'time':0x0,'remainder':0x0,'prev':null,'next':null,'l':0x0,'w':0x1,'dx':0x0,'dy':0x0,'adx':0x0,'ady':0x0,'ndx':0x0,'ndy':0x0,'init':function(_0x357db5,_0x56c084,_0x5b2b73,_0x4ffe15){
this['x']=_0x357db5,this['y']=_0x56c084,this['time']=_0x5b2b73,this['remainder']=_0x4ffe15;

},'setNext':function(_0x419cf8){
this['next']=_0x419cf8,_0x419cf8=this['next']['x']-this['x'];
var _0x5e6c1b=this['next']['y']-this['y'],_0x24c1f4=Math['sqrt'](_0x419cf8*_0x419cf8+_0x5e6c1b*_0x5e6c1b);
this['l']=_0x24c1f4,this['next']['l']=_0x24c1f4,this['next']['dx']=_0x419cf8/_0x24c1f4,this['next']['dy']=_0x5e6c1b/_0x24c1f4,this['next']['ndx']=-this['next']['dy'],this['next']['ndy']=this['next']['dx'],this['prev']?(this['adx']=(this['dx']+this['next']['dx'])/0x2,this['ady']=(this['dy']+this['next']['dy'])/0x2,this['ndx']=-this['ady'],this['ndy']=this['adx']):(this['adx']=this['next']['dx'],this['ady']=this['next']['dy'],this['ndx']=-this['ady'],this['ndy']=this['adx'],this['dx']=this['next']['dx'],this['dy']=this['next']['dy']);

},'setPrev':function(_0x342b31){
this['prev']=_0x342b31;

}
}),EntitySlice=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['BOTH'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'name':'slice','size':{
'x':0x32,'y':0x32
},'zIndex':0x7a120,'nodeList':[],'nodeList2':[],'lineList':[],'pollInterval':0.01,'pollMaxDuration':0.24999,'maxPollInterval':0.1,'nodeMinDistance':0x10,'chains':[],'enabled':!0x1,'pointer':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'justedResolution':!0x1,'plusFly':0x0,'trailPos':0x64,'init':function(_0x5ae604,_0x25a301,_0x2c6d56){
this['parent'](_0x5ae604,_0x25a301,_0x2c6d56),this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'check':function(){

},'clicking':function(){

},'released':function(){

},'draw':function(){
var _0x4493b6=ig['system']['context'];
_0x4493b6['save']();
for(var _0x57c550=0x0;
_0x57c550<this['lineList']['length'];
_0x57c550++)this['drawLineFromNodeList'](this['lineList'][_0x57c550]);
this['justedResolution']=!0x1,this['drawLineFromNodeList'](this['nodeList']),_0x4493b6['restore']();

},'update':function(){
for(var _0x5847a9=ig['system']['clock']['delta'](),_0x12e493=_0x5847a9%this['pollInterval'];
0x0<this['nodeList']['length'];
){
var _0x82969=this['nodeList'][0x0];
if(_0x5847a9-_0x12e493-(_0x82969['time']-_0x82969['remainder'])>=this['pollMaxDuration'])this['nodeList']['splice'](0x0,0x1),0x0<this['nodeList']['length']&&this['nodeList'][0x0]['setPrev'](null);
else break;

}for(var _0x29c198=0x0;
_0x29c198<this['lineList']['length'];
){
for(var _0x2c3553=this['lineList'][_0x29c198];
0x0<_0x2c3553['length'];
)if(_0x82969=_0x2c3553[0x0],_0x5847a9-_0x12e493-(_0x82969['time']-_0x82969['remainder'])>=this['pollMaxDuration'])_0x2c3553['splice'](0x0,0x1),0x0<_0x2c3553['length']&&_0x2c3553[0x0]['setPrev'](null);
else break;
0x0==_0x2c3553['length']?this['lineList']['splice'](0x0,0x1):_0x29c198++;

}if(!(0x0<this['nodeList']['length']&&(_0x29c198=this['nodeList'][this['nodeList']['length']-0x1],_0x5847a9-(_0x29c198['time']-_0x29c198['remainder'])<this['pollInterval']))){
if(this['player']=ig['game']['getEntitiesByType'](EntityPlayer)[0x0],_0x29c198=_0x82969=0x0,null!=this['player']&&(_0x82969=this['player']['pos']['x'],_0x29c198=this['player']['pos']['y']),this['pos']['x']=_0x82969,this['pos']['y']=_0x29c198,null!=this['player']&&this['player']['isPowerFly']&&0x0!=this['player']['health']&&(_0x82969+=0xc8,_0x2c3553=_0x29c198+0x50,!this['justedResolution'])){
if(0x0<this['nodeList']['length']){
var _0x29c198=this['nodeList'][this['nodeList']['length']-0x1],_0x3f2217=_0x82969-_0x29c198['x'],_0x29c198=_0x2c3553-_0x29c198['y'];
if(_0x3f2217*_0x3f2217+_0x29c198*_0x29c198<this['nodeMinDistance'])return;

}_0x5847a9=new GameTrailNode(_0x82969,_0x2c3553,_0x5847a9,_0x12e493),0x0<this['nodeList']['length']&&(_0x29c198=this['nodeList'][this['nodeList']['length']-0x1],_0x29c198['setNext'](_0x5847a9),_0x5847a9['setPrev'](_0x29c198)),this['nodeList']['push'](_0x5847a9),null!=this['nodeList']&&(null!=this['nodeList'][0x0]&&(this['nodeList'][0x0]['x']=69.29999900000001),null!=this['nodeList'][0x1]&&(this['nodeList'][0x1]['x']=73.69999899999999),null!=this['nodeList'][0x2]&&(this['nodeList'][0x2]['x']=80.84999900000003),null!=this['nodeList'][0x3]&&(this['nodeList'][0x3]['x']=91.29999900000001),null!=this['nodeList'][0x4]&&(this['nodeList'][0x4]['x']=95.69999899999999),null!=this['nodeList'][0x5]&&(this['nodeList'][0x5]['x']=315.049999+-0xd2),null!=this['nodeList'][0x6]&&(this['nodeList'][0x6]['x']=320.549999+-0xd2),null!=this['nodeList'][0x7]&&(this['nodeList'][0x7]['x']=327.699999+-0xd2),null!=this['nodeList'][0x8]&&(this['nodeList'][0x8]['x']=335.399999+-0xd2),null!=this['nodeList'][0x9]&&(this['nodeList'][0x9]['x']=132.549999),null!=this['nodeList'][0xa]&&(this['nodeList'][0xa]['x']=139.699999),null!=this['nodeList'][0xb]&&(this['nodeList'][0xb]['x']=359.599999+-0xd2),null!=this['nodeList'][0xc]&&(this['nodeList'][0xc]['x']=154.549999),null!=this['nodeList'][0xd]&&(this['nodeList'][0xd]['x']=161.699999),null!=this['nodeList'][0xe]&&(this['nodeList'][0xe]['x']=378.849999+-0xd2),null!=this['nodeList'][0xf]&&(this['nodeList'][0xf]['x']=175.999999),null!=this['nodeList'][0x10]&&(this['nodeList'][0x10]['x']=395.599999+-0xd2),null!=this['nodeList'][0x11]&&(this['nodeList'][0x11]['x']=193.049999),null!=this['nodeList'][0x12]&&(this['nodeList'][0x12]['x']=198.549999));

}
}
},'drawLineFromNodeList':function(_0x5344d5){
if(_0x5344d5&&!(0x1>=_0x5344d5['length'])){
var _0x2593d9=ig['system']['context'];
_0x2593d9['save'](),_0x2593d9['lineWidth']=0x2,_0x2593d9['strokeStyle']='rgba(255,255,255,0.5)';
for(var _0x1659ca=0xf,_0x4d90c9=0x0;
_0x4d90c9<_0x5344d5['length'];
_0x4d90c9++){
var _0x3d3b72=_0x5344d5[_0x4d90c9],_0x34a227=ig['system']['clock']['delta']()-_0x3d3b72['time'],_0x34a227=_0x34a227/this['pollMaxDuration'];
0x1<_0x34a227&&(_0x34a227=0x1),_0x34a227=0x1-_0x34a227,_0x3d3b72['t']=_0x34a227,_0x3d3b72['w']=_0x1659ca*_0x34a227;

}_0x2593d9['beginPath'](),_0x3d3b72=_0x5344d5[0x0],_0x34a227=_0x3d3b72['x']-_0x3d3b72['dx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']-_0x3d3b72['dy']*_0x3d3b72['w'],_0x2593d9['moveTo'](_0x34a227,_0x3d3b72);
for(_0x4d90c9=0x0;
_0x4d90c9<_0x5344d5['length']-0x1;
_0x4d90c9++)_0x3d3b72=_0x5344d5[_0x4d90c9],_0x34a227=_0x3d3b72['x']+_0x3d3b72['ndx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']+_0x3d3b72['ndy']*_0x3d3b72['w'],_0x2593d9['lineTo'](_0x34a227,_0x3d3b72);
_0x3d3b72=_0x5344d5[_0x5344d5['length']-0x1],_0x1659ca>_0x3d3b72['l']&&(_0x1659ca=_0x3d3b72['l']),_0x34a227=_0x3d3b72['x']+_0x3d3b72['ndx']*_0x3d3b72['w']-_0x3d3b72['dx']*_0x1659ca,_0x3d3b72=_0x3d3b72['y']+_0x3d3b72['ndy']*_0x3d3b72['w']-_0x3d3b72['dy']*_0x1659ca,_0x2593d9['lineTo'](_0x34a227,_0x3d3b72),_0x3d3b72=_0x5344d5[_0x5344d5['length']-0x1],_0x34a227=_0x3d3b72['x']+_0x3d3b72['dx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']+_0x3d3b72['dy']*_0x3d3b72['w'],_0x2593d9['lineTo'](_0x34a227,_0x3d3b72),_0x3d3b72=_0x5344d5[_0x5344d5['length']-0x1],_0x34a227=_0x3d3b72['x']-_0x3d3b72['ndx']*_0x3d3b72['w']-_0x3d3b72['dx']*_0x1659ca,_0x3d3b72=_0x3d3b72['y']-_0x3d3b72['ndy']*_0x3d3b72['w']-_0x3d3b72['dy']*_0x1659ca,_0x2593d9['lineTo'](_0x34a227,_0x3d3b72);
for(_0x4d90c9=_0x5344d5['length']-0x2;
0x0<=_0x4d90c9;
_0x4d90c9--)_0x3d3b72=_0x5344d5[_0x4d90c9],_0x34a227=_0x3d3b72['x']-_0x3d3b72['ndx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']-_0x3d3b72['ndy']*_0x3d3b72['w'],_0x2593d9['lineTo'](_0x34a227,_0x3d3b72);
_0x2593d9['closePath'](),_0x2593d9['fillStyle']='rgba(255,255,255,0.75)',_0x2593d9['fill'](),_0x1659ca=0xa;
for(_0x4d90c9=0x0;
_0x4d90c9<_0x5344d5['length'];
_0x4d90c9++)_0x3d3b72=_0x5344d5[_0x4d90c9],_0x34a227=ig['system']['clock']['delta']()-_0x3d3b72['time'],_0x34a227/=this['pollMaxDuration'],0x1<_0x34a227&&(_0x34a227=0x1),_0x34a227-=0x1,_0x3d3b72['t']=_0x34a227,_0x3d3b72['w']=_0x1659ca*_0x34a227*_0x34a227;
_0x2593d9['beginPath'](),_0x3d3b72=_0x5344d5[0x0],_0x34a227=_0x3d3b72['x']-_0x3d3b72['dx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']-_0x3d3b72['dy']*_0x3d3b72['w'],_0x2593d9['moveTo'](_0x34a227,_0x3d3b72);
for(_0x4d90c9=0x0;
_0x4d90c9<_0x5344d5['length']-0x1;
_0x4d90c9++)_0x3d3b72=_0x5344d5[_0x4d90c9],_0x34a227=_0x3d3b72['x']+_0x3d3b72['ndx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']+_0x3d3b72['ndy']*_0x3d3b72['w'],_0x2593d9['lineTo'](_0x34a227,_0x3d3b72);
_0x3d3b72=_0x5344d5[_0x5344d5['length']-0x1],_0x1659ca>_0x3d3b72['l']&&(_0x1659ca=_0x3d3b72['l']),_0x34a227=_0x3d3b72['x']+_0x3d3b72['ndx']*_0x3d3b72['w']-_0x3d3b72['dx']*_0x1659ca,_0x3d3b72=_0x3d3b72['y']+_0x3d3b72['ndy']*_0x3d3b72['w']-_0x3d3b72['dy']*_0x1659ca,_0x2593d9['lineTo'](_0x34a227,_0x3d3b72),_0x3d3b72=_0x5344d5[_0x5344d5['length']-0x1],_0x34a227=_0x3d3b72['x']+_0x3d3b72['dx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']+_0x3d3b72['dy']*_0x3d3b72['w'],_0x2593d9['lineTo'](_0x34a227,_0x3d3b72),_0x3d3b72=_0x5344d5[_0x5344d5['length']-0x1],_0x34a227=_0x3d3b72['x']-_0x3d3b72['ndx']*_0x3d3b72['w']-_0x3d3b72['dx']*_0x1659ca,_0x3d3b72=_0x3d3b72['y']-_0x3d3b72['ndy']*_0x3d3b72['w']-_0x3d3b72['dy']*_0x1659ca,_0x2593d9['lineTo'](_0x34a227,_0x3d3b72);
for(_0x4d90c9=_0x5344d5['length']-0x2;
0x0<=_0x4d90c9;
_0x4d90c9--)_0x3d3b72=_0x5344d5[_0x4d90c9],_0x34a227=_0x3d3b72['x']-_0x3d3b72['ndx']*_0x3d3b72['w'],_0x3d3b72=_0x3d3b72['y']-_0x3d3b72['ndy']*_0x3d3b72['w'],_0x2593d9['lineTo'](_0x34a227,_0x3d3b72);
_0x2593d9['closePath'](),_0x2593d9['fillStyle']='rgb(255,255,255)',_0x2593d9['fill'](),_0x2593d9['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.games.wind')['requires']('impact.entity')['defines'](function(){
EntityWind=ig['Entity']['extend']({
'zIndex':0x67,'size':{
'x':0xc8,'y':0x70
},'maxVel':{
'x':0x1f4,'y':0x0
},'relativeX':0x0,'relativeY':0x0,'lastScreenWidth':0x0,'lastScreenHeight':0x0,'particles':[],'windColor':'#ffffff','windWidth':0x6,'windLength':0x32,'windDistance':0x50,'alpha':0x0,'newAlpha':0x0,'startPos':0x0,'lastPos':0x0,'velo':0x0,'speed':0x5,'randomPosy':0x0,'init':function(_0x3b3925,_0x2a58ac,_0x35453c){
this['parent'](_0x3b3925,_0x2a58ac,_0x35453c),this['lastPos']=this['startPos']=ig['system']['width']/0x2-0x64,this['newAlpha']=this['getRandom'](0.5,0.8,0x1),this['windLength']=this['getRandom'](0x64,0xb4,0x0),this['speed']=this['getRandom'](0x1*this['controller']['speed']/0x64,1.3*this['controller']['speed']/0x64,0x1);

},'getRandom':function(_0x3b5526,_0x1a28b9,_0x3579f6){
return _0x3b5526=(Math['random']()*(_0x1a28b9-_0x3b5526)+_0x3b5526)['toFixed'](_0x3579f6),parseFloat(_0x3b5526);

},'update':function(){
this['controller']['isPaused']||(this['parent'](),this['startPos']<=ig['system']['width']/0x2-0x64&&(this['velo']-=this['speed']*this['controller']['boost'],this['lastPos']-=1.5,this['tween']({
'alpha':this['newAlpha']
},0x1,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start'](),this['lastPos']<=ig['system']['width']/0x2-0x64-this['windLength']&&(this['lastPos']=this['startPos']-this['windLength'])),0x32>=this['lastPos']+this['velo']&&this['tween']({
'alpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start'](),this['pos']['y']=this['controller']['player']['pos']['y']+this['randomPosy'],this['controller']['player']['isPowerFly']||this['tween']({
'alpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']());

},'draw':function(){
this['parent']();
var _0x46f189=ig['system']['context'];
_0x46f189['save'](),_0x46f189['strokeStyle']=this['windColor'],_0x46f189['lineWidth']=this['windWidth'],_0x46f189['lineCap']='round',_0x46f189['globalAlpha']=this['alpha'],_0x46f189['beginPath'](),_0x46f189['moveTo'](this['startPos']+this['velo'],this['pos']['y']),_0x46f189['lineTo'](this['lastPos']+this['velo'],this['pos']['y']),_0x46f189['stroke'](),_0x46f189['restore']();

},'kill':function(){
this['parent'](),this['controller']['winds']['shift']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.gamecontroller')['requires']('impact.entity','game.entities.backgrounds.bg','game.entities.pointer-selector','game.entities.games.player','game.entities.controllers.platformcontroller','game.entities.games.platform','game.entities.games.obstacle_bone','game.entities.games.obstacle_spike','game.entities.games.obstacle_stone','game.entities.games.obstacle_stump','game.entities.ui.score-panel','game.entities.ui.popup-gameover','game.entities.buttons.button-hover-clicked','game.entities.ui.popup-paused','game.entities.ingame.slice','game.entities.games.wind')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'state':states['RUNNING'],'maxSpeed':0x226,'speed':0x226,'bgSpeed':0x226,'groundHeight':0x64,'obstacleHeight':0xaf,'bg':null,'player':null,'groundPosY':null,'platformController':null,'popupGameOver':null,'buttons':{

},'popups':{

},'obstacle':null,'timer':new ig['Timer'](),'countTime':new ig['Timer'](),'countDown':new ig['Timer'](),'gameOverTimer':null,'startMove':!0x1,'playerEnteringPosX':0x0,'enemyEnteringPosX':0x0,'enteringScene':!0x0,'ran':0x1,'distance':0x1f4,'distanceMin':0x1f4,'distanceMax':0xfa0,'score':0x0,'scorePanel':null,'travelLength':0x0,'isGameover':!0x1,'boost':0x1,'posArr':[],'init':function(_0x2a0990,_0x4726f7,_0x1449d7){
this['parent'](_0x2a0990,_0x4726f7,_0x1449d7),this['setAnchoredPosition'](-ig['system']['width']/0x2,-ig['system']['height']/0x2,'center-middle'),this['size']['x']=ig['system']['width'],this['size']['y']=ig['system']['height'],this['zIndex']=0x2,this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,ig['system']['width'],ig['system']['height']),this['platformController']=ig['game']['spawnEntity'](EntityPlatformController,ig['system']['width'],0x0,{
'controller':this
}),this['scorePanel']=ig['game']['spawnEntity'](EntityScorePanel,ig['system']['width']/0x2,ig['system']['height']/0x8,{
'controller':this
}),this['scorePanel']['zIndex']=0x3e8,this['popupGameOver']=ig['game']['spawnEntity'](EntityPopupGameover,0x0,0x0,{
'manager':this
}),this['buttons']['pause']=ig['game']['spawnEntity'](EntityButtonHoverClicked,ig['system']['width']-0x64,0x14,{
'manager':this,'imageName':'btn-paused','btnId':'pause','align':'TOP_RIGHT'
}),this['buttons']['pause']['zIndex']=0x3e8,this['buttons']['pause']['oldZIndex']=0x3e8,this['buttons']['pause']['size']['x']=0x68,this['buttons']['pause']['size']['y']=0x78,_0x2a0990=ig['system']['width']/0x2,_0x4726f7=ig['system']['height']/0x2,this['popups']['paused']=ig['game']['spawnEntity'](EntityPopupPaused,_0x2a0990,_0x4726f7,{
'manager':this,'align':'CENTER'
}),this['popups']['paused']['hideContents'](),this['initBG'](),this['initPlayer'](),this['initObstacle'](),this['timer']['set'](0x2),this['timer']['pause'](),this['countTime']['set'](),this['countDown']['pause'](),this['speed']=0x226*this['boost'],this['platformController']['speed']=0x226*this['boost'],this['bgSpeed']=0x226*this['boost'],this['posArr']=[0x0,0x0,0x0,0x0,0x0];

},'initBG':function(){
this['bg']=ig['game']['spawnEntity'](EntityBg,0x0,0x0,{
'controller':this
}),this['bg']['setAnchoredPosition'](0x0,0x0,'top-left');

},'initObstacle':function(){
var _0x55d0f8=ig['responsive']['toAnchor'](0x0,ig['system']['height'],'center-middle'),_0x34bdb4=Math['floor'](0x4*Math['random']());
0x0==_0x34bdb4&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleBone,ig['system']['width'],_0x55d0f8['y']+this['obstacleHeight'],{
'controller':this
})),0x1==_0x34bdb4&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleSpike,ig['system']['width'],_0x55d0f8['y']+this['obstacleHeight'],{
'controller':this
})),0x2==_0x34bdb4&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStone,ig['system']['width'],_0x55d0f8['y']+this['obstacleHeight']+0x1e,{
'controller':this
})),0x3==_0x34bdb4&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStump,ig['system']['width'],_0x55d0f8['y']+this['obstacleHeight']+0x14,{
'controller':this
}));

},'initPlayer':function(){
this['player']=ig['game']['spawnEntity'](EntityPlayer,ig['system']['width']/0x2-0x190,ig['system']['height']/0x2+this['groundHeight'],{
'controller':this
}),this['startMove']=!0x0;

},'draw':function(){
this['parent']();

},'update':function(){
ig['game']['sortEntitiesDeferred'](),this['setAnchoredPosition'](ig['system']['width']/0x2-this['size']['x']/0x2,ig['system']['height']/0x2-this['size']['y']/0x2,'top-left'),null!=this['gameOverTimer']&&0x0<=this['gameOverTimer']['delta']()&&this['displayGameOverPopup'](),this['popups']['paused']['setAnchoredPosition'](ig['system']['width']/0x2-this['popups']['paused']['size']['x']/0x2,ig['system']['height']/0x2-this['popups']['paused']['size']['y']/0x2,'top-left');
if(this['state']==states['RUNNING']){
if(this['parent'](),ig['input']['pressed']('jump')&&null!=this['player']&&this['player']['doJump'](),!0x0==this['startMove']&&(this['scorePanel']['visible']||this['scorePanel']['show'](),this['score']+=0.005*ig['system']['tick']*this['speed']),this['scorePanel']['setAnchoredPosition'](0x0,0x46,'top'),this['player']['pos']['x']>ig['system']['width']/0x2-0xc8)this['player']['anchorType']='top-left',this['player']['anchoredPositionX']=ig['system']['width']/0x2-0xc8;
else{
this['player']['anchorType']='none',this['buttons']['pause']['setAnchoredPosition'](-this['buttons']['pause']['size']['x'],0x0,'top-right');
if(this['obstacle']['pos']['x']<ig['system']['width']){
var _0x285598=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['distance']=Math['floor'](Math['random']()*(this['distanceMax']-this['distanceMin']+0x1)+this['distanceMin']);
var _0x43d956=Math['floor'](0x4*Math['random']());
0x0==_0x43d956&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleBone,ig['system']['width']+this['distance'],_0x285598['y']+this['obstacleHeight'],{
'controller':this
})),0x1==_0x43d956&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleSpike,ig['system']['width']+this['distance'],_0x285598['y']+this['obstacleHeight'],{
'controller':this
})),0x2==_0x43d956&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStone,ig['system']['width']+this['distance'],_0x285598['y']+this['obstacleHeight']+0x1e,{
'controller':this
})),0x3==_0x43d956&&(this['obstacle']=ig['game']['spawnEntity'](EntityObstacleStump,ig['system']['width']+this['distance'],_0x285598['y']+this['obstacleHeight']+0x14,{
'controller':this
}));

}0x5<this['countTime']['delta']()&&!this['player']['hitObstacle']&&(this['boost']*=1.2,this['speed']=0x226*this['boost'],this['platformController']['speed']=0x226*this['boost'],this['bgSpeed']=0x226*this['boost'],console['log']('boost+'),this['countTime']['set'](0x0),this['countTime']['pause'](),this['countDown']['set'](0x0),this['countDown']['unpause']()),0xa<this['countDown']['delta']()&&(this['countTime']['unpause'](),this['countDown']['set'](0x0),this['countDown']['pause']()),this['randomSpawnWinds']();

}
}
},'spawnTime':0x0,'winds':[],'ranPosY':0x0,'spawnWind':function(){
this['ranPosY']=this['getRandom'](0x0,0xd2,0x0),this['wind']=ig['game']['spawnEntity'](EntityWind,this['player']['pos']['x'],this['player']['pos']['y'],{
'controller':this,'randomPosy':this['ranPosY']
});

},'randomSpawnWinds':function(){
this['player']['isPowerFly']&&(this['spawnTime']+=ig['system']['tick'],0.05<this['spawnTime']&&(this['spawnWind'](),this['spawnTime']=0x0));

},'getRandom':function(_0x48f91b,_0x1c2f3d,_0x1e803a){
return _0x48f91b=(Math['random']()*(_0x1c2f3d-_0x48f91b)+_0x48f91b)['toFixed'](_0x1e803a),parseFloat(_0x48f91b);

},'gameOver':function(){
this['scorePanel']['hide'](),this['state']=states['GAME_OVER'],this['gameOverTimer']=new ig['Timer'](0x2),this['player']['dieAnimation'](),this['platformController']['stopPlatform'](),this['buttons']['pause']['hide'](),this['speed']=0x0;

},'displayGameOverPopup':function(){
this['isGameover']=!0x0,this['platformController']['isGameover']=!0x0,this['obstacle']['kill'](),null==ig['game']['sessionData']['highScore']&&(ig['game']['sessionData']['highScore']=0x0),this['score']>ig['game']['sessionData']['highScore']&&(ig['game']['save']('highScore',this['score']),ig['game']['sessionData']['highScore']=this['score']),this['gameOverTimer']=null,this['popupGameOver']['show'](),this['buttons']['pause']['hide']();

},'pauseGame':function(){
this['state']=states['PAUSED'],this['platformController']['stopPlatform'](),this['buttons']['pause']['hide'](),this['scorePanel']['hide'](),this['popups']['paused']['show'](),this['player']['pause'](),this['speed']=0x0;

},'pauseGameFalling':function(){
this['platformController']['stopPlatform'](),this['bgSpeed']=0x0,this['player']['pause'](),this['speed']=0x0;

},'resumeGame':function(){
null!=this['gameOverTimer']?(this['gameOverTimer']['unpause'](),this['gameOverTimer']['reset'](),this['state']=states['GAME_OVER']):(this['scorePanel']['show'](),this['state']=states['RUNNING'],this['platformController']['resumePlatform'](),this['buttons']['pause']['show'](),this['player']['resume'](),this['speed']=0x226*this['boost'],this['bgSpeed']=0x226*this['boost'],this['platformController']['speed']=0x226*this['boost'],null!=this['timer']&&this['timer']['unpause']());

},'playerPowerUpSpeed':function(){
this['speed']=1.5*this['speed']*this['boost'],this['platformController']['speed']=1.5*this['platformController']['speed']*this['boost'],this['bgSpeed']=1.5*this['bgSpeed']*this['boost'];

},'playerPowerUpSpeedEnd':function(){
this['speed']=0x226*this['boost'],this['platformController']['speed']=0x226*this['boost'],this['bgSpeed']=0x226*this['boost'];

},'onButtonReleased':function(_0x4cfd89){
switch(_0x4cfd89){
case'pause':this['pauseGame']();

}
},'clicked':function(){
this['state']==states['RUNNING']&&this['player']['doJump']();

}
});

});
var states={
'RUNNING':0x1,'PAUSED':0x2,'GAME_OVER':0x3
};
ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.gamecontroller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x348,'y':0x84
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-hover-clicked-div')['requires']('game.entities.buttons.button-hover-clicked')['defines'](function(){
EntityButtonHoverClickedDiv=EntityButtonHoverClicked['extend']({
'div_layer_name':'MoreGames','clickableLayer':null,'link':'/','newWindow':!0x1,'init':function(_0x332e38,_0x1470db,_0x2a88ad){
this['parent'](_0x332e38,_0x1470db,_0x2a88ad),_SETTINGS[this['div_layer_name']]&&(_SETTINGS[this['div_layer_name']]['Link']&&(this['link']=_SETTINGS[this['div_layer_name']]['Link']),_SETTINGS[this['div_layer_name']]['NewWindow']&&(this['newWindow']=_SETTINGS[this['div_layer_name']]['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this));

},'hide':function(){
var _0x5dde02=document['getElementById'](this['div_layer_name']);
_0x5dde02&&(_0x5dde02['style']['display']='none'),this['parent']();

},'show':function(){
var _0x52bc3d=document['getElementById'](this['div_layer_name']);
_0x52bc3d&&(_0x52bc3d['style']['display']='block'),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.slider')['requires']('impact.entity')['defines'](function(){
EntitySlider=ig['Entity']['extend']({
'manager':null,'iconName':'','icon':{
'image':null,'pos':{
'x':0x0,'y':0x0
},'offset':{
'x':-0x34,'y':0x0
}
},'actualSize':{
'x':0x0,'y':0x0
},'align':'center\x20middle','value':0.5,'type':ig['Entity']['TYPE']['A'],'enabled':!0x0,'updatingValue':!0x1,'pointer':null,'slide':{
'min':0x0,'max':0x0,'length':0x0
},'bar':{
'image':new ig['Image']('media/graphics/pixel/slider-bg.png'),'pos':{
'x':0x0,'y':0x0
}
},'fill':{
'image':new ig['Image']('media/graphics/pixel/slider-bar.png'),'pos':{
'x':0x0,'y':0x0
},'size':{
'x':0x0,'y':0x0
},'offset':{
'x':0x0,'y':-0x1
}
},'knob':{
'image':new ig['Image']('media/graphics/pixel/slider-knob.png'),'pos':{
'x':0x0,'y':0x0
},'margin':{
'min':0x9,'max':0x9
}
},'init':function(_0x123a90,_0x1fc28a,_0x239cba){
this['parent'](_0x123a90,_0x1fc28a,_0x239cba),ig['global']['wm']||(this['context']=ig['system']['context'],this['icon']['image']=new ig['Image']('media/graphics/pixel/'+this['iconName']+'.png'),this['initSize'](),this['initPos'](),this['initSlide']());

},'initSize':function(){
this['size']['x']=this['bar']['image']['width'],this['size']['y']=this['knob']['image']['height'],this['fill']['size']['y']=this['fill']['image']['height'],this['actualSize']['x']=this['size']['x']-this['icon']['offset']['x'],this['actualSize']['y']=this['icon']['image']['height'];

},'initPos':function(){
this['pos']['x']+=(this['actualSize']['x']-this['size']['x'])/0x2,this['pos']['y']+=(this['actualSize']['y']-this['size']['y'])/0x2,this['updateAlign'](),this['bar']['pos']['x']=this['pos']['x'],this['bar']['pos']['y']=this['pos']['y']+(this['size']['y']-this['bar']['image']['height'])/0x2,this['fill']['pos']['x']=this['bar']['pos']['x']+(this['bar']['image']['width']-this['fill']['image']['width'])/0x2+this['fill']['offset']['x'],this['fill']['pos']['y']=this['bar']['pos']['y']+(this['bar']['image']['height']-this['fill']['image']['height'])/0x2+this['fill']['offset']['y'],this['knob']['pos']['x']=this['fill']['pos']['x']+this['fill']['size']['x']-this['knob']['image']['width']/0x2,this['knob']['pos']['y']=this['fill']['pos']['y']+(this['fill']['image']['height']-this['knob']['image']['height'])/0x2,this['icon']['pos']['x']=this['pos']['x']+this['icon']['offset']['x'],this['icon']['pos']['y']=this['pos']['y']+(this['size']['y']-this['icon']['image']['height'])/0x2+this['icon']['offset']['y'];

},'initSlide':function(){
this['slide']['min']=this['fill']['pos']['x']+this['knob']['margin']['min'],this['slide']['max']=this['fill']['pos']['x']+this['fill']['image']['width']-this['knob']['margin']['max'],this['slide']['length']=this['slide']['max']-this['slide']['min'],this['knob']['pos']['x']=this['slide']['min']+this['slide']['length']*this['value']-this['knob']['image']['width']/0x2,this['fill']['size']['x']=this['knob']['pos']['x']-this['fill']['pos']['x']+this['knob']['image']['width']/0x2;

},'updateAlign':function(){
var _0x1e2933=this['align']['split']('\x20');
switch(_0x1e2933[0x0]){
case'center':this['pos']['x']-=this['size']['x']/0x2;
break;
case'right':this['pos']['x']-=this['size']['x'];

}switch(_0x1e2933[0x1]){
case'middle':this['pos']['y']-=this['size']['y']/0x2;
break;
case'bottom':this['pos']['y']-=this['size']['y'];

}
},'update':function(){
this['pressed']&&(this['checkRelease'](),this['updateValue']()),this['parent']();

},'updateValue':function(){
var _0xd6d0ac=this['pointer']['pos']['x']-this['slide']['min'];
0x0>_0xd6d0ac?_0xd6d0ac=0x0:_0xd6d0ac>this['slide']['length']&&(_0xd6d0ac=this['slide']['length']);
var _0x35a4d1=_0xd6d0ac/this['slide']['length'];
this['value']!==_0x35a4d1&&(this['value']=_0x35a4d1,this['manager']['onSliderChanged'](this['index'],this['value'])),this['knob']['pos']['x']=this['slide']['min']+_0xd6d0ac-this['knob']['image']['width']/0x2,this['fill']['size']['x']=this['knob']['pos']['x']-this['fill']['pos']['x']+this['knob']['image']['width']/0x2;

},'checkRelease':function(){
ig['input']['released']('click')&&this['released']();

},'draw':function(){
this['context']['save'](),this['context']['drawImage'](this['bar']['image']['data'],this['pos']['x'],this['pos']['y']),this['fill']['size']['x']&&this['context']['drawImage'](this['fill']['image']['data'],0x0,0x0,this['fill']['size']['x'],this['fill']['size']['y'],this['fill']['pos']['x'],this['fill']['pos']['y'],this['fill']['size']['x'],this['fill']['size']['y']),this['context']['drawImage'](this['knob']['image']['data'],this['knob']['pos']['x'],this['knob']['pos']['y']),this['context']['drawImage'](this['icon']['image']['data'],this['icon']['pos']['x'],this['icon']['pos']['y']),this['context']['restore']();

},'clicked':function(){
console['log']('clicked'),this['enabled']&&(this['pressed']=!0x0);

},'released':function(){
this['pressed']&&(this['pressed']=!0x1,this['manager']['onSliderReleased'](this['index'],this['value']));

},'releasedOutside':function(){
this['released']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.settings-slider')['requires']('game.entities.ui.slider')['defines'](function(){
EntitySettingsSlider=EntitySlider['extend']({
'visible':!0x1,'scale':0x0,'center':{
'parent':{

},'bar':{

},'fill':{

},'knob':{

},'icon':{

}
},'translate':{
'bar':{

},'fill':{

},'knob':{

},'icon':{

}
},'autoShow':!0x0,'init':function(_0xe0d913,_0x5e8c2a,_0x2a3626){
this['parent'](_0xe0d913,_0x5e8c2a,_0x2a3626),this['initTranslate'](),this['autoShow']&&this['show']();

},'initSlide':function(){
this['parent'](),this['translate']['knob']['x']=this['knob']['pos']['x']-this['center']['parent']['x']+this['knob']['image']['width']/0x2;

},'initTranslate':function(){
this['center']['parent']=this['manager']['getCenter'](),this['center']['bar']['x']=-this['bar']['image']['width']/0x2,this['center']['bar']['y']=-this['bar']['image']['height']/0x2,this['center']['fill']['x']=-this['fill']['image']['width']/0x2,this['center']['fill']['y']=-this['fill']['image']['height']/0x2,this['center']['knob']['x']=-this['knob']['image']['width']/0x2,this['center']['knob']['y']=-this['knob']['image']['height']/0x2,this['center']['icon']['x']=-this['icon']['image']['width']/0x2,this['center']['icon']['y']=-this['icon']['image']['height']/0x2,this['translate']['bar']['x']=this['bar']['pos']['x']-this['center']['parent']['x']+this['bar']['image']['width']/0x2,this['translate']['bar']['y']=this['bar']['pos']['y']-this['center']['parent']['y']+this['bar']['image']['height']/0x2,this['translate']['fill']['x']=this['fill']['pos']['x']-this['center']['parent']['x']+this['fill']['image']['width']/0x2,this['translate']['fill']['y']=this['fill']['pos']['y']-this['center']['parent']['y']+this['fill']['image']['height']/0x2,this['translate']['knob']['x']=this['knob']['pos']['x']-this['center']['parent']['x']+this['knob']['image']['width']/0x2,this['translate']['knob']['y']=this['knob']['pos']['y']-this['center']['parent']['y']+this['knob']['image']['height']/0x2,this['translate']['icon']['x']=this['icon']['pos']['x']-this['center']['parent']['x']+this['icon']['image']['width']/0x2,this['translate']['icon']['y']=this['icon']['pos']['y']-this['center']['parent']['y']+this['icon']['image']['height']/0x2;

},'draw':function(){
this['visible']&&(this['drawBar'](),this['drawFill'](),this['drawKnob'](),this['drawIcon']());

},'drawBar':function(){
this['context']['save'](),this['context']['translate'](this['center']['parent']['x'],this['center']['parent']['y']),this['context']['scale'](this['scale'],0x1),this['context']['translate'](this['translate']['bar']['x'],this['translate']['bar']['y']),this['context']['drawImage'](this['bar']['image']['data'],this['center']['bar']['x'],this['center']['bar']['y']),this['context']['restore']();

},'drawFill':function(){
this['fill']['size']['x']&&(this['context']['save'](),this['context']['translate'](this['center']['parent']['x'],this['center']['parent']['y']),this['context']['scale'](this['scale'],0x1),this['context']['translate'](this['translate']['fill']['x'],this['translate']['fill']['y']),this['context']['drawImage'](this['fill']['image']['data'],0x0,0x0,this['fill']['size']['x'],this['fill']['size']['y'],this['center']['fill']['x'],this['center']['fill']['y'],this['fill']['size']['x'],this['fill']['size']['y']),this['context']['restore']());

},'drawKnob':function(){
this['context']['save'](),this['context']['translate'](this['center']['parent']['x'],this['center']['parent']['y']),this['context']['scale'](this['scale'],0x1),this['context']['translate'](this['translate']['knob']['x'],this['translate']['knob']['y']),this['context']['drawImage'](this['knob']['image']['data'],this['center']['knob']['x'],this['center']['knob']['y']),this['context']['restore']();

},'drawIcon':function(){
this['context']['save'](),this['context']['translate'](this['center']['parent']['x'],this['center']['parent']['y']),this['context']['scale'](this['scale'],0x1),this['context']['translate'](this['translate']['icon']['x'],this['translate']['icon']['y']),this['context']['drawImage'](this['icon']['image']['data'],this['center']['icon']['x'],this['center']['icon']['y']),this['context']['restore']();

},'show':function(){
this['visible']=!0x0,this['zIndex']=this['manager']['zIndex']+0x1,ig['game']['sortEntitiesDeferred'](),this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'hide':function(){
this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1,this['zIndex']=-0x1,ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']();

},'updateValue':function(){
var _0x3641f8=this['pointer']['pos']['x']-this['slide']['min'];
0x0>_0x3641f8?_0x3641f8=0x0:_0x3641f8>this['slide']['length']&&(_0x3641f8=this['slide']['length']);
var _0x56b423=_0x3641f8/this['slide']['length'];
if(this['value']!==_0x56b423&&(this['value']=_0x56b423,this['visible']))this['manager']['onSliderChanged'](this['index'],this['value']);
this['knob']['pos']['x']=this['slide']['min']+_0x3641f8-this['knob']['image']['width']/0x2,this['fill']['size']['x']=this['knob']['pos']['x']-this['fill']['pos']['x']+this['knob']['image']['width']/0x2,this['translate']['knob']['x']=this['knob']['pos']['x']-this['center']['parent']['x']+this['knob']['image']['width']/0x2;

},'released':function(){
if(this['pressed']&&(this['pressed']=!0x1,this['visible']))this['manager']['onSliderReleased'](this['index'],this['value']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-settings')['requires']('impact.entity','game.entities.title','game.entities.ui.settings-slider','game.entities.buttons.button-hover-clicked')['defines'](function(){
EntityPopupSettings=ig['Entity']['extend']({
'manager':null,'visible':!0x1,'scale':0x0,'image':new ig['Image']('media/graphics/pixel/panel.png'),'sliders':{

},'buttons':{

},'align':'TOP_LEFT','oriPosTitle':{
'x':0x0,'y':0x0
},'musicToggle':null,'sfxToggle':null,'init':function(_0x372465,_0x2c1d78,_0xbe6510){
this['parent'](_0x372465,_0x2c1d78,_0xbe6510),this['context']=ig['system']['context'],this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['zIndex']=this['manager']['zIndex']+0x1,this['setAlign'](),this['spawnContent']();

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['image']['width']/0x2,this['pos']['y']-=this['image']['height']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['image']['width'];
break;
case'CENTER_RIGHT':this['pos']['x']-=this['image']['width'],this['pos']['y']-=this['image']['height']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['image']['height']/0x2;

}
},'spawnContent':function(){
var _0x1df7f0=ig['system']['width']/0x2,_0x50a2ab=ig['system']['height']/0x2;
this['musicToggle']=ig['game']['spawnEntity'](EntityButtonSound,_0x1df7f0,_0x50a2ab,{
'manager':this,'imageName':'btn-on','imageName2':'btn-off','logoName':'icn-music','autoShow':!0x1,'isMusic':!0x0
}),this['musicToggle']['size']['x']=0xb6,this['musicToggle']['size']['y']=0x4e,this['sfxToggle']=ig['game']['spawnEntity'](EntityButtonSound,_0x1df7f0,_0x50a2ab,{
'manager':this,'imageName':'btn-on','imageName2':'btn-off','logoName':'icn-sfx','autoShow':!0x1,'isSfx':!0x0
}),this['sfxToggle']['size']['x']=0xb6,this['sfxToggle']['size']['y']=0x4e,this['title']=ig['game']['spawnEntity'](EntityTitle,_0x1df7f0-0x69,_0x50a2ab-0x82,{
'manager':this,'imageName':'txt-settings','align':'TOP_MIDDLE','autoShow':!0x1
}),this['title']['size']['x']=0x1c0,this['title']['size']['y']=0x58,this['buttons']['home']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x1df7f0,_0x50a2ab,{
'manager':this,'imageName':'btn-home','btnId':'home','align':'TOP_MIDDLE','autoShow':!0x1
}),this['buttons']['home']['size']['x']=0x96,this['buttons']['home']['size']['y']=0x82;

},'update':function(){
this['parent']();
var _0x41e35d=ig['system']['width']/0x2,_0x1e5657=ig['system']['height']/0x2;
this['musicToggle']['setAnchoredPosition'](_0x41e35d-this['musicToggle']['size']['x']/0x2+0x3c,_0x1e5657+0x28,'top-left'),this['sfxToggle']['setAnchoredPosition'](_0x41e35d-this['sfxToggle']['size']['x']/0x2+0x3c,_0x1e5657-0x50,'top-left'),this['title']['setAnchoredPosition'](_0x41e35d-this['title']['size']['x']/0x2,_0x1e5657-0xdc,'top-left'),this['buttons']['home']['setAnchoredPosition'](_0x41e35d-this['buttons']['home']['size']['x']/0x2,_0x1e5657+this['buttons']['home']['size']['y']/0x2+0x64,'top-left');

},'draw':function(){
this['visible']&&(this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']),this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']),this['context']['restore']());

},'hide':function(){
this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1;

}['bind'](this)
})['start'](),this['hideContents']();

},'show':function(){
this['visible']=!0x0,this['tween']({
'scale':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['showContents']();

}['bind'](this)
})['start'](),this['showContents']();

},'showContents':function(){
this['title']['show'](),this['buttons']['home']['show'](),this['musicToggle']['show'](),this['sfxToggle']['show']();

},'hideContents':function(){
this['title']['hide'](function(){
this['manager']['onPopupSettingClosed']();

}['bind'](this)),this['buttons']['home']['hide'](),this['musicToggle']['hide'](),this['sfxToggle']['hide']();

},'getCenter':function(){
return{
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x2
};

},'onButtonReleased':function(){
this['hide']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.homecontroller')['requires']('impact.entity','game.entities.pointer','game.entities.title','game.entities.buttons.button-hover-clicked','game.entities.buttons.button-hover-clicked-div','game.entities.ui.popup-settings')['defines'](function(){
EntityHomeController=ig['Entity']['extend']({
'background':new ig['Image']('media/graphics/pixel/bg.png'),'background2':new ig['Image']('media/graphics/pixel/bg.png'),'logo':null,'buttons':{

},'popups':{

},'zIndex':0x2,'init':function(_0x202a57,_0x1b1c77,_0x395d43){
this['parent'](_0x202a57,_0x1b1c77,_0x395d43),ig['global']['wm']||(this['context']=ig['system']['context'],this['pointer']=ig['game']['spawnEntity'](EntityPointer,ig['input']['mouse']['x'],ig['input']['mouse']['y'],{
'manager':this
}),this['spawnContent']());

},'spawnContent':function(){
var _0x8ae3b3=ig['system']['width']/0x2,_0x2f0b21=ig['system']['height']/0x2-0xfa;
this['logo']=ig['game']['spawnEntity'](EntityTitle,_0x8ae3b3,_0x2f0b21,{
'manager':this,'imageName':'logo'
}),this['logo']['setAnchoredPosition'](_0x8ae3b3-0xb6,_0x2f0b21,'top-left'),_0x8ae3b3=ig['system']['width']/0x2-0x4b,_0x2f0b21=(ig['system']['height']+0x64)/0x2+0x32,this['buttons']['play']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x8ae3b3,_0x2f0b21,{
'manager':this,'imageName':'btn-play','btnId':'play','align':'CENTER'
}),this['buttons']['play']['size']['x']=0x96,this['buttons']['play']['size']['y']=0x82,this['buttons']['play']['setAnchoredPosition'](_0x8ae3b3,_0x2f0b21,'top-left'),_0x8ae3b3=_0x8ae3b3+this['buttons']['play']['size']['x']/0x2+0xfa,this['buttons']['moreGames']=ig['game']['spawnEntity'](EntityButtonHoverClickedDiv,_0x8ae3b3,_0x2f0b21+0x41,{
'manager':this,'imageName':'btn-moregames','btnId':'moregames','align':'CENTER_RIGHT','div_layer_name':'MoreGames'
}),this['buttons']['moreGames']['size']['x']=0x96,this['buttons']['moreGames']['size']['y']=0x82,_0x8ae3b3=ig['system']['width']/0x2-this['buttons']['play']['size']['x']/0x2-0xfa,this['buttons']['settings']=ig['game']['spawnEntity'](EntityButtonHoverClicked,_0x8ae3b3,_0x2f0b21,{
'manager':this,'imageName':'btn-settings','btnId':'settings','align':'CENTER_LEFT'
}),this['buttons']['settings']['size']['x']=0x96,this['buttons']['settings']['size']['y']=0x82,this['buttons']['settings']['setAnchoredPosition'](_0x8ae3b3,_0x2f0b21,'top-left'),_0x2f0b21=ig['system']['height']/0x2-0x1f4,this['buttons']['fullScreen']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x1e,_0x2f0b21,{
'manager':this,'imageName':'btn-expand','btnId':'fullscreen','align':'TOP_LEFT'
}),this['buttons']['fullScreen']['size']['x']=0x68,this['buttons']['fullScreen']['size']['y']=0x78,_0x8ae3b3=ig['system']['width']/0x2,_0x2f0b21=ig['system']['height']/0x2,this['popups']['settings']=ig['game']['spawnEntity'](EntityPopupSettings,_0x8ae3b3,_0x2f0b21,{
'manager':this,'align':'CENTER'
}),this['popups']['settings']['hideContents']();

},'update':function(){
this['parent']();
var _0x11778c=ig['system']['width']/0x2,_0x25c667=ig['system']['height']/0x2-0xfa;
this['logo']['setAnchoredPosition'](_0x11778c-0.5*this['logo']['size']['x'],_0x25c667,'top-left'),_0x11778c=ig['system']['width']/0x2-this['buttons']['play']['size']['x']/0x2,_0x25c667=(ig['system']['height']+0x64)/0x2+0x32,this['buttons']['play']['setAnchoredPosition'](_0x11778c,_0x25c667,'top-left'),_0x11778c=ig['system']['width']/0x2-this['buttons']['moreGames']['size']['x']/0x2-this['buttons']['play']['size']['x']/0x2+0xfa,this['buttons']['moreGames']['setAnchoredPosition'](_0x11778c,_0x25c667,'top-left'),_0x11778c=ig['system']['width']/0x2-this['buttons']['settings']['size']['x']/0x2+this['buttons']['play']['size']['x']/0x2-0xfa,this['buttons']['settings']['setAnchoredPosition'](_0x11778c,_0x25c667,'top-left'),this['buttons']['fullScreen']['setAnchoredPosition'](0x0,0x0,'top-left'),_0x11778c=ig['system']['width']/0x2,_0x25c667=ig['system']['height']/0x2,this['popups']['settings']['setAnchoredPosition'](_0x11778c-this['popups']['settings']['size']['x']/0x2,_0x25c667-this['popups']['settings']['size']['y']/0x2,'top-left');

},'draw':function(){
this['parent'](),this['background']['loaded']&&this['background2']['loaded']&&(ig['system']['context']['fillStyle']='#3f2f23',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#60e2e2',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']/0x2),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5),this['drawBG']();
var _0x339781=new ig['Image']('media/graphics/pixel/bg-bottom.png'),_0x12324f=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2+this['background']['height']/0x2-_0x339781['height']/0x5,'top-left');
_0x339781['draw'](_0x12324f['x'],_0x12324f['y']),_0x339781=new ig['Image']('media/graphics/pixel/bg-top.png'),_0x12324f=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2-this['background']['height']/0x2-_0x339781['height'],'top-left'),_0x339781['draw'](_0x12324f['x'],_0x12324f['y']);

},'drawBG':function(){
var _0x46e2cf=ig['responsive']['toAnchor'](0x0,ig['system']['height']/0x2-this['background']['height']/0x2,'top-left');
this['background']['draw'](_0x46e2cf['x'],_0x46e2cf['y']),this['background2']['draw'](_0x46e2cf['x']+this['background2']['width'],_0x46e2cf['y']);

},'showContents':function(){
for(var _0xd6199b in this['buttons'])this['buttons']['hasOwnProperty'](_0xd6199b)&&this['buttons'][_0xd6199b]['show']();
this['logo']['show']();

},'hideContents':function(_0x4e387b){
for(var _0x3f6682 in this['buttons'])this['buttons']['hasOwnProperty'](_0x3f6682)&&this['buttons'][_0x3f6682]['hide']();
this['logo']['hide'](function(){
_0x4e387b&&_0x4e387b();

}['bind'](this));

},'onButtonReleased':function(_0x2f54ae){
switch(_0x2f54ae){
case'play':this['hideContents'](function(){
ig['game']['director']['jumpTo'](LevelGame);

}['bind'](this));
break;
case'fullscreen':this['toggleFullscreen']();
break;
case'settings':this['hideContents'](function(){
this['popups']['settings']['show']();

}['bind'](this));

}
},'toggleFullscreen':function(){
var _0xe5e2e0='btn-expand';
ig['Fullscreen']['isFullscreen']()||(_0xe5e2e0='btn-shrink'),this['buttons']['fullScreen']['setImage'](_0xe5e2e0),ig['Fullscreen']['toggleFullscreen']();

},'onPopupSettingClosed':function(){
this['showContents']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.home')['requires']('impact.image','game.entities.controllers.homecontroller')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeController','x':0x2c8,'y':0x100
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.game','game.levels.home')['defines'](function(){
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
'name':'MJS-Panda-Running','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'sound':new ig['Sound']('media/audio/step.ogg'),'mute':![],'muteSfx':![],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':1.2,'music':0.1,'level':0x1,'score':0x0,'highScore':0x0
};

},'setupStorageManager':function(){
this['parent'](),ig['soundHandler']['bgmPlayer']['volume'](this['sessionData']['music']),ig['soundHandler']['sfxPlayer']['volume'](this['sessionData']['sound']);

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x13823b=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x13823b,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x13823b);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x1b8791){
console['log'](_0x1b8791);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x13f8f2){
console['log'](_0x13f8f2),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](0.3),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x360cb1){
for(i=0x0;
i<_0x360cb1['length'];
i++){
if($('#'+_0x360cb1[i]))$('#'+_0x360cb1[i])['show']();
if(document['getElementById'](_0x360cb1[i]))document['getElementById'](_0x360cb1[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0xb7a175){
for(i=0x0;
i<_0xb7a175['length'];
i++){
if($('#'+_0xb7a175[i]))$('#'+_0xb7a175[i])['hide']();
if(document['getElementById'](_0xb7a175[i]))document['getElementById'](_0xb7a175[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x2ee5eb=0x0;
_0x2ee5eb<this['entities']['length'];
_0x2ee5eb++){
this['entities'][_0x2ee5eb]['ignorePause']&&this['entities'][_0x2ee5eb]['update']();

}
},'checkWhilePaused':function(){
var _0x590d1d={

};
for(var _0x33c3c5=0x0;
_0x33c3c5<this['entities']['length'];
_0x33c3c5++){
var _0x116caa=this['entities'][_0x33c3c5];
if(_0x116caa['ignorePause']){
if(_0x116caa['type']==ig['Entity']['TYPE']['NONE']&&_0x116caa['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x116caa['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x3f9b16={

},_0xc94cdb=Math['floor'](_0x116caa['pos']['x']/this['cellSize']),_0xa16aa7=Math['floor'](_0x116caa['pos']['y']/this['cellSize']),_0x523739=Math['floor']((_0x116caa['pos']['x']+_0x116caa['size']['x'])/this['cellSize'])+0x1,_0x14ea64=Math['floor']((_0x116caa['pos']['y']+_0x116caa['size']['y'])/this['cellSize'])+0x1;
for(var _0x26f1dc=_0xc94cdb;
_0x26f1dc<_0x523739;
_0x26f1dc++){
for(var _0x14e56d=_0xa16aa7;
_0x14e56d<_0x14ea64;
_0x14e56d++){
if(!_0x590d1d[_0x26f1dc])_0x590d1d[_0x26f1dc]={

},_0x590d1d[_0x26f1dc][_0x14e56d]=[_0x116caa];
else{
if(!_0x590d1d[_0x26f1dc][_0x14e56d])_0x590d1d[_0x26f1dc][_0x14e56d]=[_0x116caa];
else{
var _0x44683f=_0x590d1d[_0x26f1dc][_0x14e56d];
for(var _0x9f2478=0x0;
_0x9f2478<_0x44683f['length'];
_0x9f2478++){
_0x116caa['touches'](_0x44683f[_0x9f2478])&&!_0x3f9b16[_0x44683f[_0x9f2478]['id']]&&(_0x3f9b16[_0x44683f[_0x9f2478]['id']]=!![],ig['Entity']['checkPair'](_0x116caa,_0x44683f[_0x9f2478]));

}_0x44683f['push'](_0x116caa);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x16050a,_0x97b85d,_0x2fa696){
var _0x34100c=_0x16050a['canvas'];
_0x16050a['clearRect'](0x0,0x0,_0x97b85d,_0x2fa696),_0x34100c['style']['display']='none',_0x34100c['offsetHeight'],_0x34100c['style']['display']='inherit';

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
},'debugCL':function(_0x474ea9){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x474ea9)):(this['debug']['length']<0x32?this['debug']['push'](_0x474ea9):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x474ea9)),this['debugLine']++),console['log'](_0x474ea9);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'playSfx':function(_0x1aee83){
ig['soundHandler']['sfxPlayer']['play'](_0x1aee83);

},'stopSfx':function(_0xbae24d){
ig['soundHandler']['sfxPlayer']['stop'](_0xbae24d);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1c7066=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1c7066,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1c7066,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
