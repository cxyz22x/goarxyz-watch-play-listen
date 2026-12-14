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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','GainScore':'+1','Time':'Time'
},'Ui':{
'Pause':'Pause','Settings':'Settings','on':'on','off':'off'
},'Results':{
'Gameover':'GAME\x20OVER','Score':'SCORE','Best':'BEST'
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
'Version':'1.0.0','Build':'3','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x3cb9f5=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x9f16b1=_0x3cb9f5['MobileAdInGamePreroll'],_0x11864a=_0x9f16b1+_0x3cb9f5['MobileAdInGamePreroll2'],_0x3cb9f5=_0x11864a+_0x3cb9f5['MobileAdInGamePreroll3'],_0x69b82c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x69b82c),_0x69b82c<=_0x9f16b1?this['selectedOverlayName']='MobileAdInGamePreroll':_0x69b82c<=_0x11864a?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x69b82c<=_0x3cb9f5&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x241cb9){
var _0x297577=_0x241cb9,_0x50b783=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x297577+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x297577--,0x0>_0x297577&&(clearInterval(_0x50b783),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x56d94f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x4cd4eb=_0x56d94f['MobileAdInGameHeader'],_0x143190=_0x4cd4eb+_0x56d94f['MobileAdInGameHeader2'],_0x56d94f=_0x143190+_0x56d94f['MobileAdInGameHeader3'],_0x222428=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x222428),_0x222428<=_0x4cd4eb?this['selectedOverlayName']='MobileAdInGameHeader':_0x222428<=_0x143190?this['selectedOverlayName']='MobileAdInGameHeader2':_0x222428<=_0x56d94f&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x6cbe5){
var _0x1867ac=setInterval(function(){
_0x6cbe5--,0x0>_0x6cbe5&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x1867ac));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x45eb8b=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x226d0c=_0x45eb8b['MobileAdInGameFooter'],_0x1abd3c=_0x226d0c+_0x45eb8b['MobileAdInGameFooter2'],_0x45eb8b=_0x1abd3c+_0x45eb8b['MobileAdInGameFooter3'],_0x5f1699=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5f1699),_0x5f1699<=_0x226d0c?this['selectedOverlayName']='MobileAdInGameFooter':_0x5f1699<=_0x1abd3c?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5f1699<=_0x45eb8b&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xe02952){
var _0x2ef513=setInterval(function(){
_0xe02952--,0x0>_0xe02952&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2ef513));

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
var _0x41a3dd=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x37207d=_0x41a3dd['MobileAdInGameEnd'],_0x1da1a1=_0x37207d+_0x41a3dd['MobileAdInGameEnd2'],_0x41a3dd=_0x1da1a1+_0x41a3dd['MobileAdInGameEnd3'],_0x386265=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x386265),_0x386265<=_0x37207d?this['selectedOverlayName']='MobileAdInGameEnd':_0x386265<=_0x1da1a1?this['selectedOverlayName']='MobileAdInGameEnd2':_0x386265<=_0x41a3dd&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4a4092){
var _0x5d6da2=_0x4a4092,_0x24cf11=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5d6da2+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x5d6da2--,0x0>_0x5d6da2&&(clearInterval(_0x24cf11),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x5e6075,_0x260636){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x5e6075['document']?_0x260636(_0x5e6075,!0x0):function(_0x55a6ad){
if(!_0x55a6ad['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x260636(_0x55a6ad);

}:_0x260636(_0x5e6075);

}('undefined'!=typeof window?window:this,function(_0x5f2aef,_0x2807f8){
function _0x5c267d(_0x11d360,_0x574662){
_0x574662=_0x574662||_0x47ff31;
var _0x31efa0=_0x574662['createElement']('script');
_0x31efa0['text']=_0x11d360,_0x574662['head']['appendChild'](_0x31efa0)['parentNode']['removeChild'](_0x31efa0);

}function _0xd728f0(_0x106e6f){
var _0x2fd058=!!_0x106e6f&&'length'in _0x106e6f&&_0x106e6f['length'],_0x774720=_0x479666['type'](_0x106e6f);
return'function'!==_0x774720&&!_0x479666['isWindow'](_0x106e6f)&&('array'===_0x774720||0x0===_0x2fd058||'number'==typeof _0x2fd058&&0x0<_0x2fd058&&_0x2fd058-0x1 in _0x106e6f);

}function _0x2f9cda(_0xc4d07,_0x4d1f41){
return _0xc4d07['nodeName']&&_0xc4d07['nodeName']['toLowerCase']()===_0x4d1f41['toLowerCase']();

}function _0x2baddd(_0x1395f3,_0x267bed,_0x133e11){
return _0x479666['isFunction'](_0x267bed)?_0x479666['grep'](_0x1395f3,function(_0x405260,_0x263ab0){
return!!_0x267bed['call'](_0x405260,_0x263ab0,_0x405260)!==_0x133e11;

}):_0x267bed['nodeType']?_0x479666['grep'](_0x1395f3,function(_0x2f784f){
return _0x2f784f===_0x267bed!==_0x133e11;

}):'string'!=typeof _0x267bed?_0x479666['grep'](_0x1395f3,function(_0x3a9f97){
return-0x1<_0x5dac4c['call'](_0x267bed,_0x3a9f97)!==_0x133e11;

}):_0x527524['test'](_0x267bed)?_0x479666['filter'](_0x267bed,_0x1395f3,_0x133e11):(_0x267bed=_0x479666['filter'](_0x267bed,_0x1395f3),_0x479666['grep'](_0x1395f3,function(_0x499729){
return-0x1<_0x5dac4c['call'](_0x267bed,_0x499729)!==_0x133e11&&0x1===_0x499729['nodeType'];

}));

}function _0x614e02(_0x5114e6,_0x48cf17){
for(;
(_0x5114e6=_0x5114e6[_0x48cf17])&&0x1!==_0x5114e6['nodeType'];
);
return _0x5114e6;

}function _0x2e0f09(_0x2b210f){
return _0x2b210f;

}function _0x1c27e1(_0x2a139d){
throw _0x2a139d;

}function _0x4b5544(_0x335249,_0x1771d6,_0x17df93,_0x983597){
var _0x5e38a4;
try{
_0x335249&&_0x479666['isFunction'](_0x5e38a4=_0x335249['promise'])?_0x5e38a4['call'](_0x335249)['done'](_0x1771d6)['fail'](_0x17df93):_0x335249&&_0x479666['isFunction'](_0x5e38a4=_0x335249['then'])?_0x5e38a4['call'](_0x335249,_0x1771d6,_0x17df93):_0x1771d6['apply'](void 0x0,[_0x335249]['slice'](_0x983597));

}catch(_0x3391d0){
_0x17df93['apply'](void 0x0,[_0x3391d0]);

}
}function _0x5c8b92(){
_0x47ff31['removeEventListener']('DOMContentLoaded',_0x5c8b92),_0x5f2aef['removeEventListener']('load',_0x5c8b92),_0x479666['ready']();

}function _0x7cecdb(){
this['expando']=_0x479666['expando']+_0x7cecdb['uid']++;

}function _0x4217ac(_0x377697,_0x24acbe,_0x5c86d0){
var _0xa5325;
if(void 0x0===_0x5c86d0&&0x1===_0x377697['nodeType']){
if(_0xa5325='data-'+_0x24acbe['replace'](_0x1ca378,'-$&')['toLowerCase'](),_0x5c86d0=_0x377697['getAttribute'](_0xa5325),'string'==typeof _0x5c86d0){
try{
_0x5c86d0='true'===_0x5c86d0||'false'!==_0x5c86d0&&('null'===_0x5c86d0?null:_0x5c86d0===+_0x5c86d0+''?+_0x5c86d0:_0x552ac5['test'](_0x5c86d0)?JSON['parse'](_0x5c86d0):_0x5c86d0);

}catch(_0x4b1a42){

}_0x462aa4['set'](_0x377697,_0x24acbe,_0x5c86d0);

}else _0x5c86d0=void 0x0;

}return _0x5c86d0;

}function _0x47083f(_0x19454d,_0x1f6c5e,_0x38398f,_0x47c68d){
var _0xc2c0d8,_0x4f4231=0x1,_0x408e27=0x14,_0x3c75fc=_0x47c68d?function(){
return _0x47c68d['cur']();

}:function(){
return _0x479666['css'](_0x19454d,_0x1f6c5e,'');

},_0x4b4f89=_0x3c75fc(),_0x1eb50d=_0x38398f&&_0x38398f[0x3]||(_0x479666['cssNumber'][_0x1f6c5e]?'':'px'),_0x507ab8=(_0x479666['cssNumber'][_0x1f6c5e]||'px'!==_0x1eb50d&&+_0x4b4f89)&&_0xa0ae7['exec'](_0x479666['css'](_0x19454d,_0x1f6c5e));
if(_0x507ab8&&_0x507ab8[0x3]!==_0x1eb50d){
_0x1eb50d=_0x1eb50d||_0x507ab8[0x3],_0x38398f=_0x38398f||[],_0x507ab8=+_0x4b4f89||0x1;
do _0x4f4231=_0x4f4231||'.5',_0x507ab8/=_0x4f4231,_0x479666['style'](_0x19454d,_0x1f6c5e,_0x507ab8+_0x1eb50d);
while(_0x4f4231!==(_0x4f4231=_0x3c75fc()/_0x4b4f89)&&0x1!==_0x4f4231&&--_0x408e27);

}return _0x38398f&&(_0x507ab8=+_0x507ab8||+_0x4b4f89||0x0,_0xc2c0d8=_0x38398f[0x1]?_0x507ab8+(_0x38398f[0x1]+0x1)*_0x38398f[0x2]:+_0x38398f[0x2],_0x47c68d&&(_0x47c68d['unit']=_0x1eb50d,_0x47c68d['start']=_0x507ab8,_0x47c68d['end']=_0xc2c0d8)),_0xc2c0d8;

}function _0x383eb5(_0x18e6c2,_0x565377){
for(var _0x493a78,_0x2a63d5,_0x2d7409=[],_0x379d9d=0x0,_0xf8db4=_0x18e6c2['length'];
_0x379d9d<_0xf8db4;
_0x379d9d++)if(_0x2a63d5=_0x18e6c2[_0x379d9d],_0x2a63d5['style']){
if(_0x493a78=_0x2a63d5['style']['display'],_0x565377){
if('none'===_0x493a78&&(_0x2d7409[_0x379d9d]=_0x1e3570['get'](_0x2a63d5,'display')||null,_0x2d7409[_0x379d9d]||(_0x2a63d5['style']['display']='')),''===_0x2a63d5['style']['display']&&_0x27ce7d(_0x2a63d5)){
_0x493a78=_0x2d7409;
var _0x141d1b=_0x379d9d,_0x172e37,_0x4bdc64=void 0x0;
_0x172e37=_0x2a63d5['ownerDocument'];
var _0x53b8c8=_0x2a63d5['nodeName'];
_0x172e37=(_0x2a63d5=_0x10e43d[_0x53b8c8])?_0x2a63d5:(_0x4bdc64=_0x172e37['body']['appendChild'](_0x172e37['createElement'](_0x53b8c8)),_0x2a63d5=_0x479666['css'](_0x4bdc64,'display'),_0x4bdc64['parentNode']['removeChild'](_0x4bdc64),'none'===_0x2a63d5&&(_0x2a63d5='block'),_0x10e43d[_0x53b8c8]=_0x2a63d5,_0x2a63d5),_0x493a78[_0x141d1b]=_0x172e37;

}
}else'none'!==_0x493a78&&(_0x2d7409[_0x379d9d]='none',_0x1e3570['set'](_0x2a63d5,'display',_0x493a78));

}for(_0x379d9d=0x0;
_0x379d9d<_0xf8db4;
_0x379d9d++)null!=_0x2d7409[_0x379d9d]&&(_0x18e6c2[_0x379d9d]['style']['display']=_0x2d7409[_0x379d9d]);
return _0x18e6c2;

}function _0x32a580(_0x2f2b52,_0x444781){
var _0x185757;
return _0x185757='undefined'!=typeof _0x2f2b52['getElementsByTagName']?_0x2f2b52['getElementsByTagName'](_0x444781||'*'):'undefined'!=typeof _0x2f2b52['querySelectorAll']?_0x2f2b52['querySelectorAll'](_0x444781||'*'):[],void 0x0===_0x444781||_0x444781&&_0x2f9cda(_0x2f2b52,_0x444781)?_0x479666['merge']([_0x2f2b52],_0x185757):_0x185757;

}function _0x1355a5(_0x2e5b2b,_0x3c4883){
for(var _0x1c3af9=0x0,_0x2be295=_0x2e5b2b['length'];
_0x1c3af9<_0x2be295;
_0x1c3af9++)_0x1e3570['set'](_0x2e5b2b[_0x1c3af9],'globalEval',!_0x3c4883||_0x1e3570['get'](_0x3c4883[_0x1c3af9],'globalEval'));

}function _0x468a4e(_0x3627a1,_0x2f714f,_0x2b8b1e,_0x55d864,_0x4ac619){
for(var _0x24fb7a,_0x3c939a,_0x8ff03d,_0x4cb378,_0x5ab24a=_0x2f714f['createDocumentFragment'](),_0x323558=[],_0x58608d=0x0,_0x502a8f=_0x3627a1['length'];
_0x58608d<_0x502a8f;
_0x58608d++)if(_0x24fb7a=_0x3627a1[_0x58608d],_0x24fb7a||0x0===_0x24fb7a){
if('object'===_0x479666['type'](_0x24fb7a))_0x479666['merge'](_0x323558,_0x24fb7a['nodeType']?[_0x24fb7a]:_0x24fb7a);
else{
if(_0x3fe0be['test'](_0x24fb7a)){
_0x3c939a=_0x3c939a||_0x5ab24a['appendChild'](_0x2f714f['createElement']('div')),_0x8ff03d=(_0x4433ab['exec'](_0x24fb7a)||['',''])[0x1]['toLowerCase'](),_0x8ff03d=_0x179615[_0x8ff03d]||_0x179615['_default'],_0x3c939a['innerHTML']=_0x8ff03d[0x1]+_0x479666['htmlPrefilter'](_0x24fb7a)+_0x8ff03d[0x2];
for(_0x8ff03d=_0x8ff03d[0x0];
_0x8ff03d--;
)_0x3c939a=_0x3c939a['lastChild'];
_0x479666['merge'](_0x323558,_0x3c939a['childNodes']),_0x3c939a=_0x5ab24a['firstChild'],_0x3c939a['textContent']='';

}else _0x323558['push'](_0x2f714f['createTextNode'](_0x24fb7a));

}
}_0x5ab24a['textContent']='';
for(_0x58608d=0x0;
_0x24fb7a=_0x323558[_0x58608d++];
)if(_0x55d864&&-0x1<_0x479666['inArray'](_0x24fb7a,_0x55d864))_0x4ac619&&_0x4ac619['push'](_0x24fb7a);
else{
if(_0x4cb378=_0x479666['contains'](_0x24fb7a['ownerDocument'],_0x24fb7a),_0x3c939a=_0x32a580(_0x5ab24a['appendChild'](_0x24fb7a),'script'),_0x4cb378&&_0x1355a5(_0x3c939a),_0x2b8b1e){
for(_0x8ff03d=0x0;
_0x24fb7a=_0x3c939a[_0x8ff03d++];
)_0xb2909d['test'](_0x24fb7a['type']||'')&&_0x2b8b1e['push'](_0x24fb7a);

}
}return _0x5ab24a;

}function _0x4f6bcf(){
return!0x0;

}function _0x50887f(){
return!0x1;

}function _0x488098(){
try{
return _0x47ff31['activeElement'];

}catch(_0x32541b){

}
}function _0x4a9ae1(_0x10c2d2,_0x195dcc,_0x4d6906,_0x474e85,_0x5516b9,_0x1f76bb){
var _0x3c73ab,_0x18d952;
if('object'==typeof _0x195dcc){
'string'!=typeof _0x4d6906&&(_0x474e85=_0x474e85||_0x4d6906,_0x4d6906=void 0x0);
for(_0x18d952 in _0x195dcc)_0x4a9ae1(_0x10c2d2,_0x18d952,_0x4d6906,_0x474e85,_0x195dcc[_0x18d952],_0x1f76bb);
return _0x10c2d2;

}if(null==_0x474e85&&null==_0x5516b9?(_0x5516b9=_0x4d6906,_0x474e85=_0x4d6906=void 0x0):null==_0x5516b9&&('string'==typeof _0x4d6906?(_0x5516b9=_0x474e85,_0x474e85=void 0x0):(_0x5516b9=_0x474e85,_0x474e85=_0x4d6906,_0x4d6906=void 0x0)),!0x1===_0x5516b9)_0x5516b9=_0x50887f;
else{
if(!_0x5516b9)return _0x10c2d2;

}return 0x1===_0x1f76bb&&(_0x3c73ab=_0x5516b9,_0x5516b9=function(_0x354eb2){
return _0x479666()['off'](_0x354eb2),_0x3c73ab['apply'](this,arguments);

},_0x5516b9['guid']=_0x3c73ab['guid']||(_0x3c73ab['guid']=_0x479666['guid']++)),_0x10c2d2['each'](function(){
_0x479666['event']['add'](this,_0x195dcc,_0x5516b9,_0x474e85,_0x4d6906);

});

}function _0x48fbb2(_0x1d7ca8,_0x29efdc){
return _0x2f9cda(_0x1d7ca8,'table')&&_0x2f9cda(0xb!==_0x29efdc['nodeType']?_0x29efdc:_0x29efdc['firstChild'],'tr')?_0x479666('>tbody',_0x1d7ca8)[0x0]||_0x1d7ca8:_0x1d7ca8;

}function _0x79caf0(_0x56af31){
return _0x56af31['type']=(null!==_0x56af31['getAttribute']('type'))+'/'+_0x56af31['type'],_0x56af31;

}function _0x4c02b1(_0x238d21){
var _0x4dbd96=_0x360acc['exec'](_0x238d21['type']);
return _0x4dbd96?_0x238d21['type']=_0x4dbd96[0x1]:_0x238d21['removeAttribute']('type'),_0x238d21;

}function _0x28c4f3(_0x23157a,_0x207a91){
var _0x8deaf6,_0x41f323,_0x322e57,_0x7f51ac,_0x1a676c,_0x3e4a9a;
if(0x1===_0x207a91['nodeType']){
if(_0x1e3570['hasData'](_0x23157a)&&(_0x8deaf6=_0x1e3570['access'](_0x23157a),_0x41f323=_0x1e3570['set'](_0x207a91,_0x8deaf6),_0x3e4a9a=_0x8deaf6['events']))for(_0x322e57 in(delete _0x41f323['handle'],_0x41f323['events']={

},_0x3e4a9a)){
_0x8deaf6=0x0;
for(_0x41f323=_0x3e4a9a[_0x322e57]['length'];
_0x8deaf6<_0x41f323;
_0x8deaf6++)_0x479666['event']['add'](_0x207a91,_0x322e57,_0x3e4a9a[_0x322e57][_0x8deaf6]);

}_0x462aa4['hasData'](_0x23157a)&&(_0x7f51ac=_0x462aa4['access'](_0x23157a),_0x1a676c=_0x479666['extend']({

},_0x7f51ac),_0x462aa4['set'](_0x207a91,_0x1a676c));

}
}function _0x2d9b4a(_0x2cfbeb,_0x22f23d,_0x223cd1,_0x461df1){
_0x22f23d=_0x5c66ee['apply']([],_0x22f23d);
var _0x47c659,_0x4dfab3,_0x2435af,_0x70212d,_0x8a1922=0x0,_0x3ed956=_0x2cfbeb['length'],_0x20d596=_0x3ed956-0x1,_0xc9697a=_0x22f23d[0x0],_0x424f2c=_0x479666['isFunction'](_0xc9697a);
if(_0x424f2c||0x1<_0x3ed956&&'string'==typeof _0xc9697a&&!_0x445477['checkClone']&&_0x47aab1['test'](_0xc9697a))return _0x2cfbeb['each'](function(_0x402886){
var _0x1136db=_0x2cfbeb['eq'](_0x402886);
_0x424f2c&&(_0x22f23d[0x0]=_0xc9697a['call'](this,_0x402886,_0x1136db['html']())),_0x2d9b4a(_0x1136db,_0x22f23d,_0x223cd1,_0x461df1);

});
if(_0x3ed956&&(_0x47c659=_0x468a4e(_0x22f23d,_0x2cfbeb[0x0]['ownerDocument'],!0x1,_0x2cfbeb,_0x461df1),_0x4dfab3=_0x47c659['firstChild'],0x1===_0x47c659['childNodes']['length']&&(_0x47c659=_0x4dfab3),_0x4dfab3||_0x461df1)){
_0x4dfab3=_0x479666['map'](_0x32a580(_0x47c659,'script'),_0x79caf0);
for(_0x2435af=_0x4dfab3['length'];
_0x8a1922<_0x3ed956;
_0x8a1922++)_0x70212d=_0x47c659,_0x8a1922!==_0x20d596&&(_0x70212d=_0x479666['clone'](_0x70212d,!0x0,!0x0),_0x2435af&&_0x479666['merge'](_0x4dfab3,_0x32a580(_0x70212d,'script'))),_0x223cd1['call'](_0x2cfbeb[_0x8a1922],_0x70212d,_0x8a1922);
if(_0x2435af){
_0x47c659=_0x4dfab3[_0x4dfab3['length']-0x1]['ownerDocument'],_0x479666['map'](_0x4dfab3,_0x4c02b1);
for(_0x8a1922=0x0;
_0x8a1922<_0x2435af;
_0x8a1922++)_0x70212d=_0x4dfab3[_0x8a1922],_0xb2909d['test'](_0x70212d['type']||'')&&!_0x1e3570['access'](_0x70212d,'globalEval')&&_0x479666['contains'](_0x47c659,_0x70212d)&&(_0x70212d['src']?_0x479666['_evalUrl']&&_0x479666['_evalUrl'](_0x70212d['src']):_0x5c267d(_0x70212d['textContent']['replace'](_0x50db36,''),_0x47c659));

}
}return _0x2cfbeb;

}function _0x59886a(_0xa09f11,_0xe47d3f,_0x15cf7c){
for(var _0x3d24f5=_0xe47d3f?_0x479666['filter'](_0xe47d3f,_0xa09f11):_0xa09f11,_0x466ab7=0x0;
null!=(_0xe47d3f=_0x3d24f5[_0x466ab7]);
_0x466ab7++)_0x15cf7c||0x1!==_0xe47d3f['nodeType']||_0x479666['cleanData'](_0x32a580(_0xe47d3f)),_0xe47d3f['parentNode']&&(_0x15cf7c&&_0x479666['contains'](_0xe47d3f['ownerDocument'],_0xe47d3f)&&_0x1355a5(_0x32a580(_0xe47d3f,'script')),_0xe47d3f['parentNode']['removeChild'](_0xe47d3f));
return _0xa09f11;

}function _0x8785a8(_0x194526,_0x12ff1f,_0x2bfaf8){
var _0x1f491d,_0x2d8cea,_0x544381,_0x4a40be,_0x13b890=_0x194526['style'];
return _0x2bfaf8=_0x2bfaf8||_0x1da6f0(_0x194526),_0x2bfaf8&&(_0x4a40be=_0x2bfaf8['getPropertyValue'](_0x12ff1f)||_0x2bfaf8[_0x12ff1f],''!==_0x4a40be||_0x479666['contains'](_0x194526['ownerDocument'],_0x194526)||(_0x4a40be=_0x479666['style'](_0x194526,_0x12ff1f)),!_0x445477['pixelMarginRight']()&&_0x5f03a5['test'](_0x4a40be)&&_0x41765d['test'](_0x12ff1f)&&(_0x1f491d=_0x13b890['width'],_0x2d8cea=_0x13b890['minWidth'],_0x544381=_0x13b890['maxWidth'],_0x13b890['minWidth']=_0x13b890['maxWidth']=_0x13b890['width']=_0x4a40be,_0x4a40be=_0x2bfaf8['width'],_0x13b890['width']=_0x1f491d,_0x13b890['minWidth']=_0x2d8cea,_0x13b890['maxWidth']=_0x544381)),void 0x0!==_0x4a40be?_0x4a40be+'':_0x4a40be;

}function _0x57667a(_0xba91d5,_0x644eed){
return{
'get':function(){
return _0xba91d5()?void delete this['get']:(this['get']=_0x644eed)['apply'](this,arguments);

}
};

}function _0x48c377(_0x1ff9db){
var _0x1518fa=_0x479666['cssProps'][_0x1ff9db];
if(!_0x1518fa){
var _0x1518fa=_0x479666['cssProps'],_0x1d6ff5;
_0x590179:if(_0x1d6ff5=_0x1ff9db,!(_0x1d6ff5 in _0x21b67a)){
for(var _0x21e83f=_0x1d6ff5[0x0]['toUpperCase']()+_0x1d6ff5['slice'](0x1),_0x4ffc71=_0x16c2b3['length'];
_0x4ffc71--;
)if(_0x1d6ff5=_0x16c2b3[_0x4ffc71]+_0x21e83f,_0x1d6ff5 in _0x21b67a)break _0x590179;
_0x1d6ff5=void 0x0;

}_0x1518fa=_0x1518fa[_0x1ff9db]=_0x1d6ff5||_0x1ff9db;

}return _0x1518fa;

}function _0x278eba(_0xb37973,_0x321c84,_0x45eabb){
return(_0xb37973=_0xa0ae7['exec'](_0x321c84))?Math['max'](0x0,_0xb37973[0x2]-(_0x45eabb||0x0))+(_0xb37973[0x3]||'px'):_0x321c84;

}function _0x5714e0(_0x425db6,_0x5e6c6d,_0x3a87de,_0x5a12f4,_0x5a8c03){
var _0x4f05cf=0x0;
for(_0x5e6c6d=_0x3a87de===(_0x5a12f4?'border':'content')?0x4:'width'===_0x5e6c6d?0x1:0x0;
0x4>_0x5e6c6d;
_0x5e6c6d+=0x2)'margin'===_0x3a87de&&(_0x4f05cf+=_0x479666['css'](_0x425db6,_0x3a87de+_0x4cff1f[_0x5e6c6d],!0x0,_0x5a8c03)),_0x5a12f4?('content'===_0x3a87de&&(_0x4f05cf-=_0x479666['css'](_0x425db6,'padding'+_0x4cff1f[_0x5e6c6d],!0x0,_0x5a8c03)),'margin'!==_0x3a87de&&(_0x4f05cf-=_0x479666['css'](_0x425db6,'border'+_0x4cff1f[_0x5e6c6d]+'Width',!0x0,_0x5a8c03))):(_0x4f05cf+=_0x479666['css'](_0x425db6,'padding'+_0x4cff1f[_0x5e6c6d],!0x0,_0x5a8c03),'padding'!==_0x3a87de&&(_0x4f05cf+=_0x479666['css'](_0x425db6,'border'+_0x4cff1f[_0x5e6c6d]+'Width',!0x0,_0x5a8c03)));
return _0x4f05cf;

}function _0x42ca3b(_0x1165c4,_0x268f02,_0x3ac5c1){
var _0x405bdb,_0x29483b=_0x1da6f0(_0x1165c4),_0x591137=_0x8785a8(_0x1165c4,_0x268f02,_0x29483b),_0x2c808f='border-box'===_0x479666['css'](_0x1165c4,'boxSizing',!0x1,_0x29483b);
return _0x5f03a5['test'](_0x591137)?_0x591137:(_0x405bdb=_0x2c808f&&(_0x445477['boxSizingReliable']()||_0x591137===_0x1165c4['style'][_0x268f02]),'auto'===_0x591137&&(_0x591137=_0x1165c4['offset'+_0x268f02[0x0]['toUpperCase']()+_0x268f02['slice'](0x1)]),_0x591137=parseFloat(_0x591137)||0x0,_0x591137+_0x5714e0(_0x1165c4,_0x268f02,_0x3ac5c1||(_0x2c808f?'border':'content'),_0x405bdb,_0x29483b)+'px');

}function _0xefb455(_0x16db22,_0x1d8f91,_0x7eb468,_0x1e456c,_0x516724){
return new _0xefb455['prototype']['init'](_0x16db22,_0x1d8f91,_0x7eb468,_0x1e456c,_0x516724);

}function _0x1924b3(){
_0x239ab4&&(!0x1===_0x47ff31['hidden']&&_0x5f2aef['requestAnimationFrame']?_0x5f2aef['requestAnimationFrame'](_0x1924b3):_0x5f2aef['setTimeout'](_0x1924b3,_0x479666['fx']['interval']),_0x479666['fx']['tick']());

}function _0x9d488f(){
return _0x5f2aef['setTimeout'](function(){
_0x2b0ec1=void 0x0;

}),_0x2b0ec1=_0x479666['now']();

}function _0x42a513(_0x5b4296,_0x504f13){
var _0x47d06c,_0x411fc3=0x0,_0x2b31f1={
'height':_0x5b4296
};
for(_0x504f13=_0x504f13?0x1:0x0;
0x4>_0x411fc3;
_0x411fc3+=0x2-_0x504f13)_0x47d06c=_0x4cff1f[_0x411fc3],_0x2b31f1['margin'+_0x47d06c]=_0x2b31f1['padding'+_0x47d06c]=_0x5b4296;
return _0x504f13&&(_0x2b31f1['opacity']=_0x2b31f1['width']=_0x5b4296),_0x2b31f1;

}function _0x40f6e1(_0x14b27e,_0x21e600,_0xa92596){
for(var _0xf37e4,_0x1fe7a8=(_0x564875['tweeners'][_0x21e600]||[])['concat'](_0x564875['tweeners']['*']),_0x3e2879=0x0,_0x4452a3=_0x1fe7a8['length'];
_0x3e2879<_0x4452a3;
_0x3e2879++)if(_0xf37e4=_0x1fe7a8[_0x3e2879]['call'](_0xa92596,_0x21e600,_0x14b27e))return _0xf37e4;

}function _0x564875(_0x12a3a0,_0x47b97f,_0x257d30){
var _0x125ea0,_0x4189de,_0x3efb2e=0x0,_0x77615b=_0x564875['prefilters']['length'],_0xaa9e9e=_0x479666['Deferred']()['always'](function(){
delete _0x21685b['elem'];

}),_0x21685b=function(){
if(_0x4189de)return!0x1;
for(var _0x1ab96c=_0x2b0ec1||_0x9d488f(),_0x1ab96c=Math['max'](0x0,_0x418778['startTime']+_0x418778['duration']-_0x1ab96c),_0x38ed7d=0x1-(_0x1ab96c/_0x418778['duration']||0x0),_0x42cbae=0x0,_0x1d0a6f=_0x418778['tweens']['length'];
_0x42cbae<_0x1d0a6f;
_0x42cbae++)_0x418778['tweens'][_0x42cbae]['run'](_0x38ed7d);
return _0xaa9e9e['notifyWith'](_0x12a3a0,[_0x418778,_0x38ed7d,_0x1ab96c]),0x1>_0x38ed7d&&_0x1d0a6f?_0x1ab96c:(_0x1d0a6f||_0xaa9e9e['notifyWith'](_0x12a3a0,[_0x418778,0x1,0x0]),_0xaa9e9e['resolveWith'](_0x12a3a0,[_0x418778]),!0x1);

},_0x418778=_0xaa9e9e['promise']({
'elem':_0x12a3a0,'props':_0x479666['extend']({

},_0x47b97f),'opts':_0x479666['extend'](!0x0,{
'specialEasing':{

},'easing':_0x479666['easing']['_default']
},_0x257d30),'originalProperties':_0x47b97f,'originalOptions':_0x257d30,'startTime':_0x2b0ec1||_0x9d488f(),'duration':_0x257d30['duration'],'tweens':[],'createTween':function(_0x1faa44,_0x349d42){
var _0x263dd2=_0x479666['Tween'](_0x12a3a0,_0x418778['opts'],_0x1faa44,_0x349d42,_0x418778['opts']['specialEasing'][_0x1faa44]||_0x418778['opts']['easing']);
return _0x418778['tweens']['push'](_0x263dd2),_0x263dd2;

},'stop':function(_0x4dcefc){
var _0x5924f2=0x0,_0x510e37=_0x4dcefc?_0x418778['tweens']['length']:0x0;
if(_0x4189de)return this;
for(_0x4189de=!0x0;
_0x5924f2<_0x510e37;
_0x5924f2++)_0x418778['tweens'][_0x5924f2]['run'](0x1);
return _0x4dcefc?(_0xaa9e9e['notifyWith'](_0x12a3a0,[_0x418778,0x1,0x0]),_0xaa9e9e['resolveWith'](_0x12a3a0,[_0x418778,_0x4dcefc])):_0xaa9e9e['rejectWith'](_0x12a3a0,[_0x418778,_0x4dcefc]),this;

}
});
_0x47b97f=_0x418778['props'],_0x257d30=_0x418778['opts']['specialEasing'];
var _0x53395b,_0xe30397,_0x45a585,_0xe162ba;
for(_0x125ea0 in _0x47b97f)if(_0x53395b=_0x479666['camelCase'](_0x125ea0),_0xe30397=_0x257d30[_0x53395b],_0x45a585=_0x47b97f[_0x125ea0],Array['isArray'](_0x45a585)&&(_0xe30397=_0x45a585[0x1],_0x45a585=_0x47b97f[_0x125ea0]=_0x45a585[0x0]),_0x125ea0!==_0x53395b&&(_0x47b97f[_0x53395b]=_0x45a585,delete _0x47b97f[_0x125ea0]),_0xe162ba=_0x479666['cssHooks'][_0x53395b],_0xe162ba&&'expand'in _0xe162ba){
for(_0x125ea0 in(_0x45a585=_0xe162ba['expand'](_0x45a585),delete _0x47b97f[_0x53395b],_0x45a585))_0x125ea0 in _0x47b97f||(_0x47b97f[_0x125ea0]=_0x45a585[_0x125ea0],_0x257d30[_0x125ea0]=_0xe30397);

}else _0x257d30[_0x53395b]=_0xe30397;
for(;
_0x3efb2e<_0x77615b;
_0x3efb2e++)if(_0x125ea0=_0x564875['prefilters'][_0x3efb2e]['call'](_0x418778,_0x12a3a0,_0x47b97f,_0x418778['opts']))return _0x479666['isFunction'](_0x125ea0['stop'])&&(_0x479666['_queueHooks'](_0x418778['elem'],_0x418778['opts']['queue'])['stop']=_0x479666['proxy'](_0x125ea0['stop'],_0x125ea0)),_0x125ea0;
return _0x479666['map'](_0x47b97f,_0x40f6e1,_0x418778),_0x479666['isFunction'](_0x418778['opts']['start'])&&_0x418778['opts']['start']['call'](_0x12a3a0,_0x418778),_0x418778['progress'](_0x418778['opts']['progress'])['done'](_0x418778['opts']['done'],_0x418778['opts']['complete'])['fail'](_0x418778['opts']['fail'])['always'](_0x418778['opts']['always']),_0x479666['fx']['timer'](_0x479666['extend'](_0x21685b,{
'elem':_0x12a3a0,'anim':_0x418778,'queue':_0x418778['opts']['queue']
})),_0x418778;

}function _0x4cb6c3(_0x23ea30){
return(_0x23ea30['match'](_0x30ff05)||[])['join']('\x20');

}function _0x5f9882(_0x56a69f){
return _0x56a69f['getAttribute']&&_0x56a69f['getAttribute']('class')||'';

}function _0x172bcb(_0x5b668f,_0xf1b75e,_0x4e78ab,_0xc0e5da){
var _0x3f9c34;
if(Array['isArray'](_0xf1b75e))_0x479666['each'](_0xf1b75e,function(_0x977f52,_0x194823){
_0x4e78ab||_0x1bc3e1['test'](_0x5b668f)?_0xc0e5da(_0x5b668f,_0x194823):_0x172bcb(_0x5b668f+'['+('object'==typeof _0x194823&&null!=_0x194823?_0x977f52:'')+']',_0x194823,_0x4e78ab,_0xc0e5da);

});
else{
if(_0x4e78ab||'object'!==_0x479666['type'](_0xf1b75e))_0xc0e5da(_0x5b668f,_0xf1b75e);
else{
for(_0x3f9c34 in _0xf1b75e)_0x172bcb(_0x5b668f+'['+_0x3f9c34+']',_0xf1b75e[_0x3f9c34],_0x4e78ab,_0xc0e5da);

}
}
}function _0x252cec(_0x81afa0){
return function(_0x36121f,_0x30464a){
'string'!=typeof _0x36121f&&(_0x30464a=_0x36121f,_0x36121f='*');
var _0x31fb9d,_0x5585bf=0x0,_0x34c478=_0x36121f['toLowerCase']()['match'](_0x30ff05)||[];
if(_0x479666['isFunction'](_0x30464a)){
for(;
_0x31fb9d=_0x34c478[_0x5585bf++];
)'+'===_0x31fb9d[0x0]?(_0x31fb9d=_0x31fb9d['slice'](0x1)||'*',(_0x81afa0[_0x31fb9d]=_0x81afa0[_0x31fb9d]||[])['unshift'](_0x30464a)):(_0x81afa0[_0x31fb9d]=_0x81afa0[_0x31fb9d]||[])['push'](_0x30464a);

}
};

}function _0x1e34b5(_0x28c59a,_0x229f8a,_0x46a781,_0x1f8679){
function _0x55be2a(_0x5c581d){
var _0x2c4f15;
return _0x4cdef4[_0x5c581d]=!0x0,_0x479666['each'](_0x28c59a[_0x5c581d]||[],function(_0x4da49a,_0x188664){
var _0x53caac=_0x188664(_0x229f8a,_0x46a781,_0x1f8679);
return'string'!=typeof _0x53caac||_0x4d51c3||_0x4cdef4[_0x53caac]?_0x4d51c3?!(_0x2c4f15=_0x53caac):void 0x0:(_0x229f8a['dataTypes']['unshift'](_0x53caac),_0x55be2a(_0x53caac),!0x1);

}),_0x2c4f15;

}var _0x4cdef4={

},_0x4d51c3=_0x28c59a===_0x57ac2f;
return _0x55be2a(_0x229f8a['dataTypes'][0x0])||!_0x4cdef4['*']&&_0x55be2a('*');

}function _0x45feaa(_0x28a95f,_0x5d43be){
var _0xc89dd3,_0x4ed91c,_0x1f7eb7=_0x479666['ajaxSettings']['flatOptions']||{

};
for(_0xc89dd3 in _0x5d43be)void 0x0!==_0x5d43be[_0xc89dd3]&&((_0x1f7eb7[_0xc89dd3]?_0x28a95f:_0x4ed91c||(_0x4ed91c={

}))[_0xc89dd3]=_0x5d43be[_0xc89dd3]);
return _0x4ed91c&&_0x479666['extend'](!0x0,_0x28a95f,_0x4ed91c),_0x28a95f;

}var _0x4d7e13=[],_0x47ff31=_0x5f2aef['document'],_0x79e6b1=Object['getPrototypeOf'],_0x148349=_0x4d7e13['slice'],_0x5c66ee=_0x4d7e13['concat'],_0x17c214=_0x4d7e13['push'],_0x5dac4c=_0x4d7e13['indexOf'],_0x216a75={

},_0x4f8daf=_0x216a75['toString'],_0x53f12b=_0x216a75['hasOwnProperty'],_0x5bb79c=_0x53f12b['toString'],_0x182321=_0x5bb79c['call'](Object),_0x445477={

},_0x479666=function(_0x340c9b,_0x3a52a4){
return new _0x479666['fn']['init'](_0x340c9b,_0x3a52a4);

},_0x5d0d18=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3abe4a=/^-ms-/,_0x1cd01a=/-([a-z])/g,_0x4cbde1=function(_0x319202,_0x51bfc1){
return _0x51bfc1['toUpperCase']();

};
_0x479666['fn']=_0x479666['prototype']={
'jquery':'3.2.1','constructor':_0x479666,'length':0x0,'toArray':function(){
return _0x148349['call'](this);

},'get':function(_0x2d52ad){
return null==_0x2d52ad?_0x148349['call'](this):0x0>_0x2d52ad?this[_0x2d52ad+this['length']]:this[_0x2d52ad];

},'pushStack':function(_0x1e47d2){
return _0x1e47d2=_0x479666['merge'](this['constructor'](),_0x1e47d2),(_0x1e47d2['prevObject']=this,_0x1e47d2);

},'each':function(_0x3160d9){
return _0x479666['each'](this,_0x3160d9);

},'map':function(_0x361716){
return this['pushStack'](_0x479666['map'](this,function(_0x2cefa4,_0x10cb37){
return _0x361716['call'](_0x2cefa4,_0x10cb37,_0x2cefa4);

}));

},'slice':function(){
return this['pushStack'](_0x148349['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5d42fc){
var _0xb7a5e2=this['length'];
return _0x5d42fc=+_0x5d42fc+(0x0>_0x5d42fc?_0xb7a5e2:0x0),this['pushStack'](0x0<=_0x5d42fc&&_0x5d42fc<_0xb7a5e2?[this[_0x5d42fc]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x17c214,'sort':_0x4d7e13['sort'],'splice':_0x4d7e13['splice']
},_0x479666['extend']=_0x479666['fn']['extend']=function(){
var _0x3b71fa,_0x53b816,_0x42fac1,_0x296ba3,_0x498b6f,_0x1a7388,_0x1e0faf=arguments[0x0]||{

},_0x374eaa=0x1,_0xcb8f68=arguments['length'],_0xe188c3=!0x1;
'boolean'==typeof _0x1e0faf&&(_0xe188c3=_0x1e0faf,_0x1e0faf=arguments[_0x374eaa]||{

},_0x374eaa++),'object'==typeof _0x1e0faf||_0x479666['isFunction'](_0x1e0faf)||(_0x1e0faf={

});
for(_0x374eaa===_0xcb8f68&&(_0x1e0faf=this,_0x374eaa--);
_0x374eaa<_0xcb8f68;
_0x374eaa++)if(null!=(_0x3b71fa=arguments[_0x374eaa])){
for(_0x53b816 in _0x3b71fa)_0x42fac1=_0x1e0faf[_0x53b816],_0x296ba3=_0x3b71fa[_0x53b816],_0x1e0faf!==_0x296ba3&&(_0xe188c3&&_0x296ba3&&(_0x479666['isPlainObject'](_0x296ba3)||(_0x498b6f=Array['isArray'](_0x296ba3)))?(_0x498b6f?(_0x498b6f=!0x1,_0x1a7388=_0x42fac1&&Array['isArray'](_0x42fac1)?_0x42fac1:[]):_0x1a7388=_0x42fac1&&_0x479666['isPlainObject'](_0x42fac1)?_0x42fac1:{

},_0x1e0faf[_0x53b816]=_0x479666['extend'](_0xe188c3,_0x1a7388,_0x296ba3)):void 0x0!==_0x296ba3&&(_0x1e0faf[_0x53b816]=_0x296ba3));

}return _0x1e0faf;

},_0x479666['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x43a7fe){
throw Error(_0x43a7fe);

},'noop':function(){

},'isFunction':function(_0x282a18){
return'function'===_0x479666['type'](_0x282a18);

},'isWindow':function(_0x2452b2){
return null!=_0x2452b2&&_0x2452b2===_0x2452b2['window'];

},'isNumeric':function(_0x3f078b){
var _0x3fd8e9=_0x479666['type'](_0x3f078b);
return('number'===_0x3fd8e9||'string'===_0x3fd8e9)&&!isNaN(_0x3f078b-parseFloat(_0x3f078b));

},'isPlainObject':function(_0x3efc5f){
var _0x188344,_0x16321c;
return!(!_0x3efc5f||'[object\x20Object]'!==_0x4f8daf['call'](_0x3efc5f))&&(!(_0x188344=_0x79e6b1(_0x3efc5f))||(_0x16321c=_0x53f12b['call'](_0x188344,'constructor')&&_0x188344['constructor'],'function'==typeof _0x16321c&&_0x5bb79c['call'](_0x16321c)===_0x182321));

},'isEmptyObject':function(_0x18aaa2){
for(var _0x488136 in _0x18aaa2)return!0x1;
return!0x0;

},'type':function(_0x812462){
return null==_0x812462?_0x812462+'':'object'==typeof _0x812462||'function'==typeof _0x812462?_0x216a75[_0x4f8daf['call'](_0x812462)]||'object':typeof _0x812462;

},'globalEval':function(_0x1eed0e){
_0x5c267d(_0x1eed0e);

},'camelCase':function(_0x50e281){
return _0x50e281['replace'](_0x3abe4a,'ms-')['replace'](_0x1cd01a,_0x4cbde1);

},'each':function(_0x52b053,_0x3c5e5f){
var _0x572a13,_0x364310=0x0;
if(_0xd728f0(_0x52b053)){
for(_0x572a13=_0x52b053['length'];
_0x364310<_0x572a13&&!0x1!==_0x3c5e5f['call'](_0x52b053[_0x364310],_0x364310,_0x52b053[_0x364310]);
_0x364310++);

}else{
for(_0x364310 in _0x52b053)if(!0x1===_0x3c5e5f['call'](_0x52b053[_0x364310],_0x364310,_0x52b053[_0x364310]))break;

}return _0x52b053;

},'trim':function(_0x2b745e){
return null==_0x2b745e?'':(_0x2b745e+'')['replace'](_0x5d0d18,'');

},'makeArray':function(_0x5e879a,_0x5cf356){
var _0x4d3302=_0x5cf356||[];
return null!=_0x5e879a&&(_0xd728f0(Object(_0x5e879a))?_0x479666['merge'](_0x4d3302,'string'==typeof _0x5e879a?[_0x5e879a]:_0x5e879a):_0x17c214['call'](_0x4d3302,_0x5e879a)),_0x4d3302;

},'inArray':function(_0x57c50b,_0x57c006,_0x209c44){
return null==_0x57c006?-0x1:_0x5dac4c['call'](_0x57c006,_0x57c50b,_0x209c44);

},'merge':function(_0x5b675d,_0x18e5bd){
for(var _0x1b48c6=+_0x18e5bd['length'],_0x326716=0x0,_0x1943f4=_0x5b675d['length'];
_0x326716<_0x1b48c6;
_0x326716++)_0x5b675d[_0x1943f4++]=_0x18e5bd[_0x326716];
return _0x5b675d['length']=_0x1943f4,_0x5b675d;

},'grep':function(_0x324107,_0x1a60b0,_0x2d0044){
for(var _0x1e9e73=[],_0xba72f3=0x0,_0x45cd75=_0x324107['length'],_0x306f4a=!_0x2d0044;
_0xba72f3<_0x45cd75;
_0xba72f3++)_0x2d0044=!_0x1a60b0(_0x324107[_0xba72f3],_0xba72f3),_0x2d0044!==_0x306f4a&&_0x1e9e73['push'](_0x324107[_0xba72f3]);
return _0x1e9e73;

},'map':function(_0x45d183,_0x36a9fe,_0x54889c){
var _0x4d0a6c,_0x3bcfd9,_0x57c7fb=0x0,_0x54bd9f=[];
if(_0xd728f0(_0x45d183)){
for(_0x4d0a6c=_0x45d183['length'];
_0x57c7fb<_0x4d0a6c;
_0x57c7fb++)_0x3bcfd9=_0x36a9fe(_0x45d183[_0x57c7fb],_0x57c7fb,_0x54889c),null!=_0x3bcfd9&&_0x54bd9f['push'](_0x3bcfd9);

}else{
for(_0x57c7fb in _0x45d183)_0x3bcfd9=_0x36a9fe(_0x45d183[_0x57c7fb],_0x57c7fb,_0x54889c),null!=_0x3bcfd9&&_0x54bd9f['push'](_0x3bcfd9);

}return _0x5c66ee['apply']([],_0x54bd9f);

},'guid':0x1,'proxy':function(_0x5ae476,_0x3cf7fc){
var _0xe8bcdd,_0x53246e,_0x25f582;
if('string'==typeof _0x3cf7fc&&(_0xe8bcdd=_0x5ae476[_0x3cf7fc],_0x3cf7fc=_0x5ae476,_0x5ae476=_0xe8bcdd),_0x479666['isFunction'](_0x5ae476))return _0x53246e=_0x148349['call'](arguments,0x2),_0x25f582=function(){
return _0x5ae476['apply'](_0x3cf7fc||this,_0x53246e['concat'](_0x148349['call'](arguments)));

},_0x25f582['guid']=_0x5ae476['guid']=_0x5ae476['guid']||_0x479666['guid']++,_0x25f582;

},'now':Date['now'],'support':_0x445477
}),'function'==typeof Symbol&&(_0x479666['fn'][Symbol['iterator']]=_0x4d7e13[Symbol['iterator']]),_0x479666['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x54b9ad,_0x46ac6b){
_0x216a75['[object\x20'+_0x46ac6b+']']=_0x46ac6b['toLowerCase']();

});
var _0x2c5188,_0x19e06b=_0x5f2aef,_0x5dcda2=function(_0x59041d,_0x5aba3d,_0x5d2dd7,_0x41670e){
var _0x36e528,_0x2179c2,_0x4057fc,_0x9b41f8,_0x1d2238,_0x33e068=_0x5aba3d&&_0x5aba3d['ownerDocument'],_0x506bdb=_0x5aba3d?_0x5aba3d['nodeType']:0x9;
if(_0x5d2dd7=_0x5d2dd7||[],'string'!=typeof _0x59041d||!_0x59041d||0x1!==_0x506bdb&&0x9!==_0x506bdb&&0xb!==_0x506bdb)return _0x5d2dd7;
if(!_0x41670e&&((_0x5aba3d?_0x5aba3d['ownerDocument']||_0x5aba3d:_0x3fd93b)!==_0x364336&&_0x4b13ab(_0x5aba3d),_0x5aba3d=_0x5aba3d||_0x364336,_0x2f6973)){
if(0xb!==_0x506bdb&&(_0x9b41f8=_0x11625f['exec'](_0x59041d))){
if(_0x36e528=_0x9b41f8[0x1]){
if(0x9===_0x506bdb){
if(!(_0x2179c2=_0x5aba3d['getElementById'](_0x36e528)))return _0x5d2dd7;
if(_0x2179c2['id']===_0x36e528)return _0x5d2dd7['push'](_0x2179c2),_0x5d2dd7;

}else{
if(_0x33e068&&(_0x2179c2=_0x33e068['getElementById'](_0x36e528))&&_0x297059(_0x5aba3d,_0x2179c2)&&_0x2179c2['id']===_0x36e528)return _0x5d2dd7['push'](_0x2179c2),_0x5d2dd7;

}
}else{
if(_0x9b41f8[0x2])return _0x19d269['apply'](_0x5d2dd7,_0x5aba3d['getElementsByTagName'](_0x59041d)),_0x5d2dd7;
if((_0x36e528=_0x9b41f8[0x3])&&_0x5e188d['getElementsByClassName']&&_0x5aba3d['getElementsByClassName'])return _0x19d269['apply'](_0x5d2dd7,_0x5aba3d['getElementsByClassName'](_0x36e528)),_0x5d2dd7;

}
}if(_0x5e188d['qsa']&&!_0x24497e[_0x59041d+'\x20']&&(!_0x55fda9||!_0x55fda9['test'](_0x59041d))){
if(0x1!==_0x506bdb)_0x33e068=_0x5aba3d,_0x1d2238=_0x59041d;
else{
if('object'!==_0x5aba3d['nodeName']['toLowerCase']()){
(_0x4057fc=_0x5aba3d['getAttribute']('id'))?_0x4057fc=_0x4057fc['replace'](_0x3ae54c,_0x74fb7c):_0x5aba3d['setAttribute']('id',_0x4057fc=_0x2466af),_0x2179c2=_0x59186c(_0x59041d);
for(_0x36e528=_0x2179c2['length'];
_0x36e528--;
)_0x2179c2[_0x36e528]='#'+_0x4057fc+'\x20'+_0x13376b(_0x2179c2[_0x36e528]);
_0x1d2238=_0x2179c2['join'](','),_0x33e068=_0x384d88['test'](_0x59041d)&&_0x52a2aa(_0x5aba3d['parentNode'])||_0x5aba3d;

}
}if(_0x1d2238)try{
return _0x19d269['apply'](_0x5d2dd7,_0x33e068['querySelectorAll'](_0x1d2238)),_0x5d2dd7;

}catch(_0x2134c8){

}finally{
_0x4057fc===_0x2466af&&_0x5aba3d['removeAttribute']('id');

}
}
}return _0x1c021c(_0x59041d['replace'](_0x37e73c,'$1'),_0x5aba3d,_0x5d2dd7,_0x41670e);

},_0xe2d64=function(){
function _0x5df60f(_0xff83f9,_0x566ffa){
return _0x210cf2['push'](_0xff83f9+'\x20')>_0x116198['cacheLength']&&delete _0x5df60f[_0x210cf2['shift']()],_0x5df60f[_0xff83f9+'\x20']=_0x566ffa;

}var _0x210cf2=[];
return _0x5df60f;

},_0x15d2b0=function(_0x35e89b){
return _0x35e89b[_0x2466af]=!0x0,_0x35e89b;

},_0x57ce75=function(_0x464961){
var _0x3a27bb=_0x364336['createElement']('fieldset');
try{
return!!_0x464961(_0x3a27bb);

}catch(_0x3f9721){
return!0x1;

}finally{
_0x3a27bb['parentNode']&&_0x3a27bb['parentNode']['removeChild'](_0x3a27bb);

}
},_0x273d02=function(_0x41c418,_0x5f18cf){
for(var _0x434e0f=_0x41c418['split']('|'),_0x41a00c=_0x434e0f['length'];
_0x41a00c--;
)_0x116198['attrHandle'][_0x434e0f[_0x41a00c]]=_0x5f18cf;

},_0x23d9d1=function(_0x3472db,_0x7c8889){
var _0x4d7f04=_0x7c8889&&_0x3472db,_0x54e2c6=_0x4d7f04&&0x1===_0x3472db['nodeType']&&0x1===_0x7c8889['nodeType']&&_0x3472db['sourceIndex']-_0x7c8889['sourceIndex'];
if(_0x54e2c6)return _0x54e2c6;
if(_0x4d7f04){
for(;
_0x4d7f04=_0x4d7f04['nextSibling'];
)if(_0x4d7f04===_0x7c8889)return-0x1;

}return _0x3472db?0x1:-0x1;

},_0x2a2e12=function(_0x2cb211){
return function(_0x431e6d){
return'input'===_0x431e6d['nodeName']['toLowerCase']()&&_0x431e6d['type']===_0x2cb211;

};

},_0x3ea2fc=function(_0x439867){
return function(_0x4c8c5e){
var _0x53daad=_0x4c8c5e['nodeName']['toLowerCase']();
return('input'===_0x53daad||'button'===_0x53daad)&&_0x4c8c5e['type']===_0x439867;

};

},_0x95240b=function(_0x45ee77){
return function(_0x53e3f1){
return'form'in _0x53e3f1?_0x53e3f1['parentNode']&&!0x1===_0x53e3f1['disabled']?'label'in _0x53e3f1?'label'in _0x53e3f1['parentNode']?_0x53e3f1['parentNode']['disabled']===_0x45ee77:_0x53e3f1['disabled']===_0x45ee77:_0x53e3f1['isDisabled']===_0x45ee77||_0x53e3f1['isDisabled']!==!_0x45ee77&&_0x1d22bb(_0x53e3f1)===_0x45ee77:_0x53e3f1['disabled']===_0x45ee77:'label'in _0x53e3f1&&_0x53e3f1['disabled']===_0x45ee77;

};

},_0xf9fb6f=function(_0x16d6ee){
return _0x15d2b0(function(_0xc8f208){
return _0xc8f208=+_0xc8f208,_0x15d2b0(function(_0x5a747b,_0x1cbbbf){
for(var _0x556cd1,_0x3c149d=_0x16d6ee([],_0x5a747b['length'],_0xc8f208),_0x42b160=_0x3c149d['length'];
_0x42b160--;
)_0x5a747b[_0x556cd1=_0x3c149d[_0x42b160]]&&(_0x5a747b[_0x556cd1]=!(_0x1cbbbf[_0x556cd1]=_0x5a747b[_0x556cd1]));

});

});

},_0x52a2aa=function(_0x5d21e8){
return _0x5d21e8&&'undefined'!=typeof _0x5d21e8['getElementsByTagName']&&_0x5d21e8;

},_0x3882a4=function(){

},_0x13376b=function(_0x5d4398){
for(var _0x1306e6=0x0,_0x473b4a=_0x5d4398['length'],_0x4804d9='';
_0x1306e6<_0x473b4a;
_0x1306e6++)_0x4804d9+=_0x5d4398[_0x1306e6]['value'];
return _0x4804d9;

},_0x539cb7=function(_0x56aacc,_0x1d333e,_0x411862){
var _0x5f019d=_0x1d333e['dir'],_0x1bdfd4=_0x1d333e['next'],_0x3e0f54=_0x1bdfd4||_0x5f019d,_0x350fff=_0x411862&&'parentNode'===_0x3e0f54,_0x2d7779=_0x465ba4++;
return _0x1d333e['first']?function(_0x500c11,_0x310117,_0x29983f){
for(;
_0x500c11=_0x500c11[_0x5f019d];
)if(0x1===_0x500c11['nodeType']||_0x350fff)return _0x56aacc(_0x500c11,_0x310117,_0x29983f);
return!0x1;

}:function(_0x376a9c,_0x1c3859,_0x4162fd){
var _0x8b8a4b,_0x4bb62d,_0x1b4035,_0x242324=[_0x35f65d,_0x2d7779];
if(_0x4162fd)for(;
_0x376a9c=_0x376a9c[_0x5f019d];
){
if((0x1===_0x376a9c['nodeType']||_0x350fff)&&_0x56aacc(_0x376a9c,_0x1c3859,_0x4162fd))return!0x0;

}else{
for(;
_0x376a9c=_0x376a9c[_0x5f019d];
)if(0x1===_0x376a9c['nodeType']||_0x350fff){
if(_0x1b4035=_0x376a9c[_0x2466af]||(_0x376a9c[_0x2466af]={

}),_0x4bb62d=_0x1b4035[_0x376a9c['uniqueID']]||(_0x1b4035[_0x376a9c['uniqueID']]={

}),_0x1bdfd4&&_0x1bdfd4===_0x376a9c['nodeName']['toLowerCase']())_0x376a9c=_0x376a9c[_0x5f019d]||_0x376a9c;
else{
if((_0x8b8a4b=_0x4bb62d[_0x3e0f54])&&_0x8b8a4b[0x0]===_0x35f65d&&_0x8b8a4b[0x1]===_0x2d7779)return _0x242324[0x2]=_0x8b8a4b[0x2];
if(_0x4bb62d[_0x3e0f54]=_0x242324,_0x242324[0x2]=_0x56aacc(_0x376a9c,_0x1c3859,_0x4162fd))return!0x0;

}
}
}return!0x1;

};

},_0x16eba8=function(_0x2dddce){
return 0x1<_0x2dddce['length']?function(_0xda3118,_0x2f3896,_0xa08873){
for(var _0x3f41dd=_0x2dddce['length'];
_0x3f41dd--;
)if(!_0x2dddce[_0x3f41dd](_0xda3118,_0x2f3896,_0xa08873))return!0x1;
return!0x0;

}:_0x2dddce[0x0];

},_0x4ac97c=function(_0x310068,_0x595ea8,_0x1f6a61,_0x1f1e09,_0x68af55){
for(var _0x1b0747,_0x3c0cbc=[],_0x14e4dc=0x0,_0x52299a=_0x310068['length'],_0x5131d2=null!=_0x595ea8;
_0x14e4dc<_0x52299a;
_0x14e4dc++)(_0x1b0747=_0x310068[_0x14e4dc])&&(_0x1f6a61&&!_0x1f6a61(_0x1b0747,_0x1f1e09,_0x68af55)||(_0x3c0cbc['push'](_0x1b0747),_0x5131d2&&_0x595ea8['push'](_0x14e4dc)));
return _0x3c0cbc;

},_0x1a45c5=function(_0x463dcf,_0x57e121,_0x3bc139,_0x260188,_0x14659b,_0x4e4af7){
return _0x260188&&!_0x260188[_0x2466af]&&(_0x260188=_0x1a45c5(_0x260188)),_0x14659b&&!_0x14659b[_0x2466af]&&(_0x14659b=_0x1a45c5(_0x14659b,_0x4e4af7)),_0x15d2b0(function(_0x124663,_0x2303bd,_0x1519ad,_0xfdeaa8){
var _0x111142,_0x13fbcd,_0x3f5a33=[],_0x4191b8=[],_0x59308e=_0x2303bd['length'],_0x1b3b55;
if(!(_0x1b3b55=_0x124663)){
_0x1b3b55=_0x57e121||'*';
for(var _0x108c0e=_0x1519ad['nodeType']?[_0x1519ad]:_0x1519ad,_0x503cb1=[],_0x2ab205=0x0,_0x581335=_0x108c0e['length'];
_0x2ab205<_0x581335;
_0x2ab205++)_0x5dcda2(_0x1b3b55,_0x108c0e[_0x2ab205],_0x503cb1);
_0x1b3b55=_0x503cb1;

}_0x1b3b55=!_0x463dcf||!_0x124663&&_0x57e121?_0x1b3b55:_0x4ac97c(_0x1b3b55,_0x3f5a33,_0x463dcf,_0x1519ad,_0xfdeaa8),_0x108c0e=_0x3bc139?_0x14659b||(_0x124663?_0x463dcf:_0x59308e||_0x260188)?[]:_0x2303bd:_0x1b3b55;
if(_0x3bc139&&_0x3bc139(_0x1b3b55,_0x108c0e,_0x1519ad,_0xfdeaa8),_0x260188){
_0x111142=_0x4ac97c(_0x108c0e,_0x4191b8),_0x260188(_0x111142,[],_0x1519ad,_0xfdeaa8);
for(_0x1519ad=_0x111142['length'];
_0x1519ad--;
)(_0x13fbcd=_0x111142[_0x1519ad])&&(_0x108c0e[_0x4191b8[_0x1519ad]]=!(_0x1b3b55[_0x4191b8[_0x1519ad]]=_0x13fbcd));

}if(_0x124663){
if(_0x14659b||_0x463dcf){
if(_0x14659b){
_0x111142=[];
for(_0x1519ad=_0x108c0e['length'];
_0x1519ad--;
)(_0x13fbcd=_0x108c0e[_0x1519ad])&&_0x111142['push'](_0x1b3b55[_0x1519ad]=_0x13fbcd);
_0x14659b(null,_0x108c0e=[],_0x111142,_0xfdeaa8);

}for(_0x1519ad=_0x108c0e['length'];
_0x1519ad--;
)(_0x13fbcd=_0x108c0e[_0x1519ad])&&-0x1<(_0x111142=_0x14659b?_0x59cb3e(_0x124663,_0x13fbcd):_0x3f5a33[_0x1519ad])&&(_0x124663[_0x111142]=!(_0x2303bd[_0x111142]=_0x13fbcd));

}
}else _0x108c0e=_0x4ac97c(_0x108c0e===_0x2303bd?_0x108c0e['splice'](_0x59308e,_0x108c0e['length']):_0x108c0e),_0x14659b?_0x14659b(null,_0x2303bd,_0x108c0e,_0xfdeaa8):_0x19d269['apply'](_0x2303bd,_0x108c0e);

});

},_0x36f867=function(_0x4c28ae){
var _0x399796,_0xd79370,_0x50bd01,_0x2b190e=_0x4c28ae['length'],_0x490faf=_0x116198['relative'][_0x4c28ae[0x0]['type']];
_0xd79370=_0x490faf||_0x116198['relative']['\x20'];
for(var _0x5e2880=_0x490faf?0x1:0x0,_0x3cc32e=_0x539cb7(function(_0x203a0d){
return _0x203a0d===_0x399796;

},_0xd79370,!0x0),_0x5db4d6=_0x539cb7(function(_0x44d18d){
return-0x1<_0x59cb3e(_0x399796,_0x44d18d);

},_0xd79370,!0x0),_0x37039d=[function(_0xdcde26,_0x314320,_0x1368f9){
return _0xdcde26=!_0x490faf&&(_0x1368f9||_0x314320!==_0x12f1ae)||((_0x399796=_0x314320)['nodeType']?_0x3cc32e(_0xdcde26,_0x314320,_0x1368f9):_0x5db4d6(_0xdcde26,_0x314320,_0x1368f9)),(_0x399796=null,_0xdcde26);

}];
_0x5e2880<_0x2b190e;
_0x5e2880++)if(_0xd79370=_0x116198['relative'][_0x4c28ae[_0x5e2880]['type']])_0x37039d=[_0x539cb7(_0x16eba8(_0x37039d),_0xd79370)];
else{
if(_0xd79370=_0x116198['filter'][_0x4c28ae[_0x5e2880]['type']]['apply'](null,_0x4c28ae[_0x5e2880]['matches']),_0xd79370[_0x2466af]){
for(_0x50bd01=++_0x5e2880;
_0x50bd01<_0x2b190e&&!_0x116198['relative'][_0x4c28ae[_0x50bd01]['type']];
_0x50bd01++);
return _0x1a45c5(0x1<_0x5e2880&&_0x16eba8(_0x37039d),0x1<_0x5e2880&&_0x13376b(_0x4c28ae['slice'](0x0,_0x5e2880-0x1)['concat']({
'value':'\x20'===_0x4c28ae[_0x5e2880-0x2]['type']?'*':''
}))['replace'](_0x37e73c,'$1'),_0xd79370,_0x5e2880<_0x50bd01&&_0x36f867(_0x4c28ae['slice'](_0x5e2880,_0x50bd01)),_0x50bd01<_0x2b190e&&_0x36f867(_0x4c28ae=_0x4c28ae['slice'](_0x50bd01)),_0x50bd01<_0x2b190e&&_0x13376b(_0x4c28ae));

}_0x37039d['push'](_0xd79370);

}return _0x16eba8(_0x37039d);

},_0x359754,_0x5e188d,_0x116198,_0x40fab1,_0x3d341e,_0x59186c,_0xfd2fb2,_0x1c021c,_0x12f1ae,_0x2b3cdf,_0x951ee1,_0x4b13ab,_0x364336,_0x298cfa,_0x2f6973,_0x55fda9,_0x1fce72,_0x49a2fb,_0x297059,_0x2466af='sizzle'+0x1*new Date(),_0x3fd93b=_0x19e06b['document'],_0x35f65d=0x0,_0x465ba4=0x0,_0x59187f=_0xe2d64(),_0x8647e6=_0xe2d64(),_0x24497e=_0xe2d64(),_0x2599d6=function(_0x44d8f9,_0x10b3ca){
return _0x44d8f9===_0x10b3ca&&(_0x951ee1=!0x0),0x0;

},_0x26d62a={

}['hasOwnProperty'],_0x401b65=[],_0x1407ff=_0x401b65['pop'],_0x4bc058=_0x401b65['push'],_0x19d269=_0x401b65['push'],_0x4fd947=_0x401b65['slice'],_0x59cb3e=function(_0x7f5d32,_0x2e2a56){
for(var _0x3e7c03=0x0,_0x4bd9d4=_0x7f5d32['length'];
_0x3e7c03<_0x4bd9d4;
_0x3e7c03++)if(_0x7f5d32[_0x3e7c03]===_0x2e2a56)return _0x3e7c03;
return-0x1;

},_0x2aa686=/[\x20\t\r\n\f]+/g,_0x37e73c=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x5a04b0=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x18805c=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x1d1db9=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4f47f6=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x108a50=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x364ac0={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x47b37f=/^(?:input|select|textarea|button)$/i,_0x1d1df4=/^h\d$/i,_0x43e0de=/^[^{
]+\{
\s*\[native \w/,_0x11625f=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x384d88=/[+~]/,_0x119f0e=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x30ad46=function(_0x120bb4,_0x230eea,_0x26cf50){
return _0x120bb4='0x'+_0x230eea-0x10000,_0x120bb4!==_0x120bb4||_0x26cf50?_0x230eea:0x0>_0x120bb4?String['fromCharCode'](_0x120bb4+0x10000):String['fromCharCode'](_0x120bb4>>0xa|0xd800,0x3ff&_0x120bb4|0xdc00);

},_0x3ae54c=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x74fb7c=function(_0x283c14,_0x80040a){
return _0x80040a?'\x00'===_0x283c14?'�':_0x283c14['slice'](0x0,-0x1)+'\x5c'+_0x283c14['charCodeAt'](_0x283c14['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x283c14;

},_0x49dc3b=function(){
_0x4b13ab();

},_0x1d22bb=_0x539cb7(function(_0x51e4af){
return!0x0===_0x51e4af['disabled']&&('form'in _0x51e4af||'label'in _0x51e4af);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x19d269['apply'](_0x401b65=_0x4fd947['call'](_0x3fd93b['childNodes']),_0x3fd93b['childNodes']),_0x401b65[_0x3fd93b['childNodes']['length']]['nodeType'];

}catch(_0xc2272f){
_0x19d269={
'apply':_0x401b65['length']?function(_0x25acb8,_0x28d820){
_0x4bc058['apply'](_0x25acb8,_0x4fd947['call'](_0x28d820));

}:function(_0x2bf765,_0x5c3fcf){
for(var _0x31875b=_0x2bf765['length'],_0x3687f1=0x0;
_0x2bf765[_0x31875b++]=_0x5c3fcf[_0x3687f1++];
);
_0x2bf765['length']=_0x31875b-0x1;

}
};

}_0x5e188d=_0x5dcda2['support']={

},_0x3d341e=_0x5dcda2['isXML']=function(_0xd5ce9c){
return _0xd5ce9c=_0xd5ce9c&&(_0xd5ce9c['ownerDocument']||_0xd5ce9c)['documentElement'],!!_0xd5ce9c&&'HTML'!==_0xd5ce9c['nodeName'];

},_0x4b13ab=_0x5dcda2['setDocument']=function(_0x45341b){
var _0x361a67,_0xab4dff;
return _0x45341b=_0x45341b?_0x45341b['ownerDocument']||_0x45341b:_0x3fd93b,_0x45341b!==_0x364336&&0x9===_0x45341b['nodeType']&&_0x45341b['documentElement']?(_0x364336=_0x45341b,_0x298cfa=_0x364336['documentElement'],_0x2f6973=!_0x3d341e(_0x364336),_0x3fd93b!==_0x364336&&(_0xab4dff=_0x364336['defaultView'])&&_0xab4dff['top']!==_0xab4dff&&(_0xab4dff['addEventListener']?_0xab4dff['addEventListener']('unload',_0x49dc3b,!0x1):_0xab4dff['attachEvent']&&_0xab4dff['attachEvent']('onunload',_0x49dc3b)),_0x5e188d['attributes']=_0x57ce75(function(_0x1a3685){
return _0x1a3685['className']='i',!_0x1a3685['getAttribute']('className');

}),_0x5e188d['getElementsByTagName']=_0x57ce75(function(_0xe86399){
return _0xe86399['appendChild'](_0x364336['createComment']('')),!_0xe86399['getElementsByTagName']('*')['length'];

}),_0x5e188d['getElementsByClassName']=_0x43e0de['test'](_0x364336['getElementsByClassName']),_0x5e188d['getById']=_0x57ce75(function(_0x56629d){
return _0x298cfa['appendChild'](_0x56629d)['id']=_0x2466af,!_0x364336['getElementsByName']||!_0x364336['getElementsByName'](_0x2466af)['length'];

}),_0x5e188d['getById']?(_0x116198['filter']['ID']=function(_0x3ac98e){
var _0x4f98ac=_0x3ac98e['replace'](_0x119f0e,_0x30ad46);
return function(_0x388641){
return _0x388641['getAttribute']('id')===_0x4f98ac;

};

},_0x116198['find']['ID']=function(_0x4bee57,_0x36c25c){
if('undefined'!=typeof _0x36c25c['getElementById']&&_0x2f6973){
var _0x5145bb=_0x36c25c['getElementById'](_0x4bee57);
return _0x5145bb?[_0x5145bb]:[];

}
}):(_0x116198['filter']['ID']=function(_0x599d9b){
var _0x20a11a=_0x599d9b['replace'](_0x119f0e,_0x30ad46);
return function(_0x7b9e39){
return(_0x7b9e39='undefined'!=typeof _0x7b9e39['getAttributeNode']&&_0x7b9e39['getAttributeNode']('id'))&&_0x7b9e39['value']===_0x20a11a;

};

},_0x116198['find']['ID']=function(_0x4e9719,_0x5e2bec){
if('undefined'!=typeof _0x5e2bec['getElementById']&&_0x2f6973){
var _0x3f37e6,_0x3f8710,_0x37020a,_0x3b4130=_0x5e2bec['getElementById'](_0x4e9719);
if(_0x3b4130){
if(_0x3f37e6=_0x3b4130['getAttributeNode']('id'),_0x3f37e6&&_0x3f37e6['value']===_0x4e9719)return[_0x3b4130];
_0x37020a=_0x5e2bec['getElementsByName'](_0x4e9719);
for(_0x3f8710=0x0;
_0x3b4130=_0x37020a[_0x3f8710++];
)if(_0x3f37e6=_0x3b4130['getAttributeNode']('id'),_0x3f37e6&&_0x3f37e6['value']===_0x4e9719)return[_0x3b4130];

}return[];

}
}),_0x116198['find']['TAG']=_0x5e188d['getElementsByTagName']?function(_0x4b75f4,_0x432ed7){
return'undefined'!=typeof _0x432ed7['getElementsByTagName']?_0x432ed7['getElementsByTagName'](_0x4b75f4):_0x5e188d['qsa']?_0x432ed7['querySelectorAll'](_0x4b75f4):void 0x0;

}:function(_0x2defbc,_0xedb754){
var _0x39df43,_0x15a73e=[],_0x503bd0=0x0,_0x314846=_0xedb754['getElementsByTagName'](_0x2defbc);
if('*'===_0x2defbc){
for(;
_0x39df43=_0x314846[_0x503bd0++];
)0x1===_0x39df43['nodeType']&&_0x15a73e['push'](_0x39df43);
return _0x15a73e;

}return _0x314846;

},_0x116198['find']['CLASS']=_0x5e188d['getElementsByClassName']&&function(_0x1e583f,_0x4af492){
if('undefined'!=typeof _0x4af492['getElementsByClassName']&&_0x2f6973)return _0x4af492['getElementsByClassName'](_0x1e583f);

},_0x1fce72=[],_0x55fda9=[],(_0x5e188d['qsa']=_0x43e0de['test'](_0x364336['querySelectorAll']))&&(_0x57ce75(function(_0x47127e){
_0x298cfa['appendChild'](_0x47127e)['innerHTML']='<a\x20id=\x27'+_0x2466af+'\x27></a><select\x20id=\x27'+_0x2466af+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x47127e['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x55fda9['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x47127e['querySelectorAll']('[selected]')['length']||_0x55fda9['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x47127e['querySelectorAll']('[id~='+_0x2466af+'-]')['length']||_0x55fda9['push']('~='),_0x47127e['querySelectorAll'](':checked')['length']||_0x55fda9['push'](':checked'),_0x47127e['querySelectorAll']('a#'+_0x2466af+'+*')['length']||_0x55fda9['push']('.#.+[+~]');

}),_0x57ce75(function(_0x25a141){
_0x25a141['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x26fb30=_0x364336['createElement']('input');
_0x26fb30['setAttribute']('type','hidden'),_0x25a141['appendChild'](_0x26fb30)['setAttribute']('name','D'),_0x25a141['querySelectorAll']('[name=d]')['length']&&_0x55fda9['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x25a141['querySelectorAll'](':enabled')['length']&&_0x55fda9['push'](':enabled',':disabled'),_0x298cfa['appendChild'](_0x25a141)['disabled']=!0x0,0x2!==_0x25a141['querySelectorAll'](':disabled')['length']&&_0x55fda9['push'](':enabled',':disabled'),_0x25a141['querySelectorAll']('*,:x'),_0x55fda9['push'](',.*:');

})),(_0x5e188d['matchesSelector']=_0x43e0de['test'](_0x49a2fb=_0x298cfa['matches']||_0x298cfa['webkitMatchesSelector']||_0x298cfa['mozMatchesSelector']||_0x298cfa['oMatchesSelector']||_0x298cfa['msMatchesSelector']))&&_0x57ce75(function(_0x3131e2){
_0x5e188d['disconnectedMatch']=_0x49a2fb['call'](_0x3131e2,'*'),_0x49a2fb['call'](_0x3131e2,'[s!=\x27\x27]:x'),_0x1fce72['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x55fda9=_0x55fda9['length']&&RegExp(_0x55fda9['join']('|')),_0x1fce72=_0x1fce72['length']&&RegExp(_0x1fce72['join']('|')),_0x361a67=_0x43e0de['test'](_0x298cfa['compareDocumentPosition']),_0x297059=_0x361a67||_0x43e0de['test'](_0x298cfa['contains'])?function(_0x1aec09,_0x5a2837){
var _0xec402f=0x9===_0x1aec09['nodeType']?_0x1aec09['documentElement']:_0x1aec09,_0x4b333f=_0x5a2837&&_0x5a2837['parentNode'];
return _0x1aec09===_0x4b333f||!(!_0x4b333f||0x1!==_0x4b333f['nodeType']||!(_0xec402f['contains']?_0xec402f['contains'](_0x4b333f):_0x1aec09['compareDocumentPosition']&&0x10&_0x1aec09['compareDocumentPosition'](_0x4b333f)));

}:function(_0x1c2efb,_0x243f32){
if(_0x243f32){
for(;
_0x243f32=_0x243f32['parentNode'];
)if(_0x243f32===_0x1c2efb)return!0x0;

}return!0x1;

},_0x2599d6=_0x361a67?function(_0x4a9977,_0x5d07ca){
if(_0x4a9977===_0x5d07ca)return _0x951ee1=!0x0,0x0;
var _0x34f83e=!_0x4a9977['compareDocumentPosition']-!_0x5d07ca['compareDocumentPosition'];
return _0x34f83e?_0x34f83e:(_0x34f83e=(_0x4a9977['ownerDocument']||_0x4a9977)===(_0x5d07ca['ownerDocument']||_0x5d07ca)?_0x4a9977['compareDocumentPosition'](_0x5d07ca):0x1,0x1&_0x34f83e||!_0x5e188d['sortDetached']&&_0x5d07ca['compareDocumentPosition'](_0x4a9977)===_0x34f83e?_0x4a9977===_0x364336||_0x4a9977['ownerDocument']===_0x3fd93b&&_0x297059(_0x3fd93b,_0x4a9977)?-0x1:_0x5d07ca===_0x364336||_0x5d07ca['ownerDocument']===_0x3fd93b&&_0x297059(_0x3fd93b,_0x5d07ca)?0x1:_0x2b3cdf?_0x59cb3e(_0x2b3cdf,_0x4a9977)-_0x59cb3e(_0x2b3cdf,_0x5d07ca):0x0:0x4&_0x34f83e?-0x1:0x1);

}:function(_0x533efb,_0x50562a){
if(_0x533efb===_0x50562a)return _0x951ee1=!0x0,0x0;
var _0x12cd57,_0x2ff82e=0x0;
_0x12cd57=_0x533efb['parentNode'];
var _0x5155e7=_0x50562a['parentNode'],_0x22902c=[_0x533efb],_0x49394c=[_0x50562a];
if(!_0x12cd57||!_0x5155e7)return _0x533efb===_0x364336?-0x1:_0x50562a===_0x364336?0x1:_0x12cd57?-0x1:_0x5155e7?0x1:_0x2b3cdf?_0x59cb3e(_0x2b3cdf,_0x533efb)-_0x59cb3e(_0x2b3cdf,_0x50562a):0x0;
if(_0x12cd57===_0x5155e7)return _0x23d9d1(_0x533efb,_0x50562a);
for(_0x12cd57=_0x533efb;
_0x12cd57=_0x12cd57['parentNode'];
)_0x22902c['unshift'](_0x12cd57);
for(_0x12cd57=_0x50562a;
_0x12cd57=_0x12cd57['parentNode'];
)_0x49394c['unshift'](_0x12cd57);
for(;
_0x22902c[_0x2ff82e]===_0x49394c[_0x2ff82e];
)_0x2ff82e++;
return _0x2ff82e?_0x23d9d1(_0x22902c[_0x2ff82e],_0x49394c[_0x2ff82e]):_0x22902c[_0x2ff82e]===_0x3fd93b?-0x1:_0x49394c[_0x2ff82e]===_0x3fd93b?0x1:0x0;

},_0x364336):_0x364336;

},_0x5dcda2['matches']=function(_0x3fa7e7,_0x160c5b){
return _0x5dcda2(_0x3fa7e7,null,null,_0x160c5b);

},_0x5dcda2['matchesSelector']=function(_0x37206d,_0x8e408d){
if((_0x37206d['ownerDocument']||_0x37206d)!==_0x364336&&_0x4b13ab(_0x37206d),_0x8e408d=_0x8e408d['replace'](_0x1d1db9,'=\x27$1\x27]'),_0x5e188d['matchesSelector']&&_0x2f6973&&!_0x24497e[_0x8e408d+'\x20']&&(!_0x1fce72||!_0x1fce72['test'](_0x8e408d))&&(!_0x55fda9||!_0x55fda9['test'](_0x8e408d)))try{
var _0x4e487c=_0x49a2fb['call'](_0x37206d,_0x8e408d);
if(_0x4e487c||_0x5e188d['disconnectedMatch']||_0x37206d['document']&&0xb!==_0x37206d['document']['nodeType'])return _0x4e487c;

}catch(_0x3ae322){

}return 0x0<_0x5dcda2(_0x8e408d,_0x364336,null,[_0x37206d])['length'];

},_0x5dcda2['contains']=function(_0x13bee0,_0x22d4d7){
return(_0x13bee0['ownerDocument']||_0x13bee0)!==_0x364336&&_0x4b13ab(_0x13bee0),_0x297059(_0x13bee0,_0x22d4d7);

},_0x5dcda2['attr']=function(_0x40daaa,_0x761d03){
(_0x40daaa['ownerDocument']||_0x40daaa)!==_0x364336&&_0x4b13ab(_0x40daaa);
var _0x4bdf9c=_0x116198['attrHandle'][_0x761d03['toLowerCase']()],_0x4bdf9c=_0x4bdf9c&&_0x26d62a['call'](_0x116198['attrHandle'],_0x761d03['toLowerCase']())?_0x4bdf9c(_0x40daaa,_0x761d03,!_0x2f6973):void 0x0;
return void 0x0!==_0x4bdf9c?_0x4bdf9c:_0x5e188d['attributes']||!_0x2f6973?_0x40daaa['getAttribute'](_0x761d03):(_0x4bdf9c=_0x40daaa['getAttributeNode'](_0x761d03))&&_0x4bdf9c['specified']?_0x4bdf9c['value']:null;

},_0x5dcda2['escape']=function(_0x2b0785){
return(_0x2b0785+'')['replace'](_0x3ae54c,_0x74fb7c);

},_0x5dcda2['error']=function(_0x63b3c9){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x63b3c9);

},_0x5dcda2['uniqueSort']=function(_0x158131){
var _0xe02ceb,_0x1edb69=[],_0x43c8e7=0x0,_0x26eba9=0x0;
if(_0x951ee1=!_0x5e188d['detectDuplicates'],_0x2b3cdf=!_0x5e188d['sortStable']&&_0x158131['slice'](0x0),_0x158131['sort'](_0x2599d6),_0x951ee1){
for(;
_0xe02ceb=_0x158131[_0x26eba9++];
)_0xe02ceb===_0x158131[_0x26eba9]&&(_0x43c8e7=_0x1edb69['push'](_0x26eba9));
for(;
_0x43c8e7--;
)_0x158131['splice'](_0x1edb69[_0x43c8e7],0x1);

}return _0x2b3cdf=null,_0x158131;

},_0x40fab1=_0x5dcda2['getText']=function(_0x278ab3){
var _0x19a38e,_0x378e9b='',_0x36a037=0x0;
if(_0x19a38e=_0x278ab3['nodeType']){
if(0x1===_0x19a38e||0x9===_0x19a38e||0xb===_0x19a38e){
if('string'==typeof _0x278ab3['textContent'])return _0x278ab3['textContent'];
for(_0x278ab3=_0x278ab3['firstChild'];
_0x278ab3;
_0x278ab3=_0x278ab3['nextSibling'])_0x378e9b+=_0x40fab1(_0x278ab3);

}else{
if(0x3===_0x19a38e||0x4===_0x19a38e)return _0x278ab3['nodeValue'];

}
}else{
for(;
_0x19a38e=_0x278ab3[_0x36a037++];
)_0x378e9b+=_0x40fab1(_0x19a38e);

}return _0x378e9b;

},_0x116198=_0x5dcda2['selectors']={
'cacheLength':0x32,'createPseudo':_0x15d2b0,'match':_0x364ac0,'attrHandle':{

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
'ATTR':function(_0x321be1){
return _0x321be1[0x1]=_0x321be1[0x1]['replace'](_0x119f0e,_0x30ad46),_0x321be1[0x3]=(_0x321be1[0x3]||_0x321be1[0x4]||_0x321be1[0x5]||'')['replace'](_0x119f0e,_0x30ad46),'~='===_0x321be1[0x2]&&(_0x321be1[0x3]='\x20'+_0x321be1[0x3]+'\x20'),_0x321be1['slice'](0x0,0x4);

},'CHILD':function(_0x33e6d2){
return _0x33e6d2[0x1]=_0x33e6d2[0x1]['toLowerCase'](),'nth'===_0x33e6d2[0x1]['slice'](0x0,0x3)?(_0x33e6d2[0x3]||_0x5dcda2['error'](_0x33e6d2[0x0]),_0x33e6d2[0x4]=+(_0x33e6d2[0x4]?_0x33e6d2[0x5]+(_0x33e6d2[0x6]||0x1):0x2*('even'===_0x33e6d2[0x3]||'odd'===_0x33e6d2[0x3])),_0x33e6d2[0x5]=+(_0x33e6d2[0x7]+_0x33e6d2[0x8]||'odd'===_0x33e6d2[0x3])):_0x33e6d2[0x3]&&_0x5dcda2['error'](_0x33e6d2[0x0]),_0x33e6d2;

},'PSEUDO':function(_0x58f522){
var _0x124c6e,_0x47cff1=!_0x58f522[0x6]&&_0x58f522[0x2];
return _0x364ac0['CHILD']['test'](_0x58f522[0x0])?null:(_0x58f522[0x3]?_0x58f522[0x2]=_0x58f522[0x4]||_0x58f522[0x5]||'':_0x47cff1&&_0x4f47f6['test'](_0x47cff1)&&(_0x124c6e=_0x59186c(_0x47cff1,!0x0))&&(_0x124c6e=_0x47cff1['indexOf'](')',_0x47cff1['length']-_0x124c6e)-_0x47cff1['length'])&&(_0x58f522[0x0]=_0x58f522[0x0]['slice'](0x0,_0x124c6e),_0x58f522[0x2]=_0x47cff1['slice'](0x0,_0x124c6e)),_0x58f522['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x5c563a){
var _0x10199d=_0x5c563a['replace'](_0x119f0e,_0x30ad46)['toLowerCase']();
return'*'===_0x5c563a?function(){
return!0x0;

}:function(_0x348238){
return _0x348238['nodeName']&&_0x348238['nodeName']['toLowerCase']()===_0x10199d;

};

},'CLASS':function(_0x45a673){
var _0x1bd86a=_0x59187f[_0x45a673+'\x20'];
return _0x1bd86a||(_0x1bd86a=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x45a673+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x59187f(_0x45a673,function(_0x4cde4e){
return _0x1bd86a['test']('string'==typeof _0x4cde4e['className']&&_0x4cde4e['className']||'undefined'!=typeof _0x4cde4e['getAttribute']&&_0x4cde4e['getAttribute']('class')||'');

});

},'ATTR':function(_0x11da9c,_0x2f5426,_0x34ca6e){
return function(_0x4d94ba){
return _0x4d94ba=_0x5dcda2['attr'](_0x4d94ba,_0x11da9c),null==_0x4d94ba?'!='===_0x2f5426:!_0x2f5426||(_0x4d94ba+='','='===_0x2f5426?_0x4d94ba===_0x34ca6e:'!='===_0x2f5426?_0x4d94ba!==_0x34ca6e:'^='===_0x2f5426?_0x34ca6e&&0x0===_0x4d94ba['indexOf'](_0x34ca6e):'*='===_0x2f5426?_0x34ca6e&&-0x1<_0x4d94ba['indexOf'](_0x34ca6e):'$='===_0x2f5426?_0x34ca6e&&_0x4d94ba['slice'](-_0x34ca6e['length'])===_0x34ca6e:'~='===_0x2f5426?-0x1<('\x20'+_0x4d94ba['replace'](_0x2aa686,'\x20')+'\x20')['indexOf'](_0x34ca6e):'|='===_0x2f5426&&(_0x4d94ba===_0x34ca6e||_0x4d94ba['slice'](0x0,_0x34ca6e['length']+0x1)===_0x34ca6e+'-'));

};

},'CHILD':function(_0x527032,_0x507ec6,_0x5d36c8,_0x55b1bc,_0x2c5b63){
var _0x54cfd0='nth'!==_0x527032['slice'](0x0,0x3),_0x5281b3='last'!==_0x527032['slice'](-0x4),_0x2cb541='of-type'===_0x507ec6;
return 0x1===_0x55b1bc&&0x0===_0x2c5b63?function(_0x2765bf){
return!!_0x2765bf['parentNode'];

}:function(_0x338a74,_0x380076,_0x37ccdd){
var _0x6bab4,_0x129279,_0x304021,_0x44ce04,_0x3394db,_0xefc34b;
_0x380076=_0x54cfd0!==_0x5281b3?'nextSibling':'previousSibling';
var _0xee6460=_0x338a74['parentNode'],_0x339081=_0x2cb541&&_0x338a74['nodeName']['toLowerCase']();
_0x37ccdd=!_0x37ccdd&&!_0x2cb541;
var _0x623bc3=!0x1;
if(_0xee6460){
if(_0x54cfd0){
for(;
_0x380076;
){
for(_0x44ce04=_0x338a74;
_0x44ce04=_0x44ce04[_0x380076];
)if(_0x2cb541?_0x44ce04['nodeName']['toLowerCase']()===_0x339081:0x1===_0x44ce04['nodeType'])return!0x1;
_0xefc34b=_0x380076='only'===_0x527032&&!_0xefc34b&&'nextSibling';

}return!0x0;

}if(_0xefc34b=[_0x5281b3?_0xee6460['firstChild']:_0xee6460['lastChild']],_0x5281b3&&_0x37ccdd){
_0x44ce04=_0xee6460,_0x304021=_0x44ce04[_0x2466af]||(_0x44ce04[_0x2466af]={

}),_0x129279=_0x304021[_0x44ce04['uniqueID']]||(_0x304021[_0x44ce04['uniqueID']]={

}),_0x6bab4=_0x129279[_0x527032]||[],_0x623bc3=(_0x3394db=_0x6bab4[0x0]===_0x35f65d&&_0x6bab4[0x1])&&_0x6bab4[0x2];
for(_0x44ce04=_0x3394db&&_0xee6460['childNodes'][_0x3394db];
_0x44ce04=++_0x3394db&&_0x44ce04&&_0x44ce04[_0x380076]||(_0x623bc3=_0x3394db=0x0)||_0xefc34b['pop']();
)if(0x1===_0x44ce04['nodeType']&&++_0x623bc3&&_0x44ce04===_0x338a74){
_0x129279[_0x527032]=[_0x35f65d,_0x3394db,_0x623bc3];
break;

}
}else{
if(_0x37ccdd&&(_0x44ce04=_0x338a74,_0x304021=_0x44ce04[_0x2466af]||(_0x44ce04[_0x2466af]={

}),_0x129279=_0x304021[_0x44ce04['uniqueID']]||(_0x304021[_0x44ce04['uniqueID']]={

}),_0x6bab4=_0x129279[_0x527032]||[],_0x3394db=_0x6bab4[0x0]===_0x35f65d&&_0x6bab4[0x1],_0x623bc3=_0x3394db),!0x1===_0x623bc3){
for(;
(_0x44ce04=++_0x3394db&&_0x44ce04&&_0x44ce04[_0x380076]||(_0x623bc3=_0x3394db=0x0)||_0xefc34b['pop']())&&(!(_0x2cb541?_0x44ce04['nodeName']['toLowerCase']()===_0x339081:0x1===_0x44ce04['nodeType'])||!++_0x623bc3||!(_0x37ccdd&&(_0x304021=_0x44ce04[_0x2466af]||(_0x44ce04[_0x2466af]={

}),_0x129279=_0x304021[_0x44ce04['uniqueID']]||(_0x304021[_0x44ce04['uniqueID']]={

}),_0x129279[_0x527032]=[_0x35f65d,_0x623bc3]),_0x44ce04===_0x338a74));
);

}
}return _0x623bc3-=_0x2c5b63,_0x623bc3===_0x55b1bc||0x0===_0x623bc3%_0x55b1bc&&0x0<=_0x623bc3/_0x55b1bc;

}
};

},'PSEUDO':function(_0x9ea5b2,_0x5a3e62){
var _0x48d959,_0x17a966=_0x116198['pseudos'][_0x9ea5b2]||_0x116198['setFilters'][_0x9ea5b2['toLowerCase']()]||_0x5dcda2['error']('unsupported\x20pseudo:\x20'+_0x9ea5b2);
return _0x17a966[_0x2466af]?_0x17a966(_0x5a3e62):0x1<_0x17a966['length']?(_0x48d959=[_0x9ea5b2,_0x9ea5b2,'',_0x5a3e62],_0x116198['setFilters']['hasOwnProperty'](_0x9ea5b2['toLowerCase']())?_0x15d2b0(function(_0xfc5ac6,_0x57d3a9){
for(var _0x1beb61,_0x50b5f8=_0x17a966(_0xfc5ac6,_0x5a3e62),_0x59febf=_0x50b5f8['length'];
_0x59febf--;
)_0x1beb61=_0x59cb3e(_0xfc5ac6,_0x50b5f8[_0x59febf]),_0xfc5ac6[_0x1beb61]=!(_0x57d3a9[_0x1beb61]=_0x50b5f8[_0x59febf]);

}):function(_0x407d94){
return _0x17a966(_0x407d94,0x0,_0x48d959);

}):_0x17a966;

}
},'pseudos':{
'not':_0x15d2b0(function(_0x280b7e){
var _0x55b7e4=[],_0x313c52=[],_0x346c95=_0xfd2fb2(_0x280b7e['replace'](_0x37e73c,'$1'));
return _0x346c95[_0x2466af]?_0x15d2b0(function(_0x4109ca,_0x5cbae5,_0x2dc955,_0x236e4e){
var _0x127b82;
_0x2dc955=_0x346c95(_0x4109ca,null,_0x236e4e,[]);
for(_0x236e4e=_0x4109ca['length'];
_0x236e4e--;
)(_0x127b82=_0x2dc955[_0x236e4e])&&(_0x4109ca[_0x236e4e]=!(_0x5cbae5[_0x236e4e]=_0x127b82));

}):function(_0xc60d26,_0x5bcb92,_0x1e64e8){
return _0x55b7e4[0x0]=_0xc60d26,_0x346c95(_0x55b7e4,null,_0x1e64e8,_0x313c52),_0x55b7e4[0x0]=null,!_0x313c52['pop']();

};

}),'has':_0x15d2b0(function(_0x89f906){
return function(_0x39ec6a){
return 0x0<_0x5dcda2(_0x89f906,_0x39ec6a)['length'];

};

}),'contains':_0x15d2b0(function(_0x1d9011){
return _0x1d9011=_0x1d9011['replace'](_0x119f0e,_0x30ad46),function(_0x1f1cfa){
return-0x1<(_0x1f1cfa['textContent']||_0x1f1cfa['innerText']||_0x40fab1(_0x1f1cfa))['indexOf'](_0x1d9011);

};

}),'lang':_0x15d2b0(function(_0x589848){
return _0x108a50['test'](_0x589848||'')||_0x5dcda2['error']('unsupported\x20lang:\x20'+_0x589848),_0x589848=_0x589848['replace'](_0x119f0e,_0x30ad46)['toLowerCase'](),function(_0x550906){
var _0x4cd6ed;
do if(_0x4cd6ed=_0x2f6973?_0x550906['lang']:_0x550906['getAttribute']('xml:lang')||_0x550906['getAttribute']('lang'))return _0x4cd6ed=_0x4cd6ed['toLowerCase'](),_0x4cd6ed===_0x589848||0x0===_0x4cd6ed['indexOf'](_0x589848+'-');
while((_0x550906=_0x550906['parentNode'])&&0x1===_0x550906['nodeType']);
return!0x1;

};

}),'target':function(_0x143e8f){
var _0x234690=_0x19e06b['location']&&_0x19e06b['location']['hash'];
return _0x234690&&_0x234690['slice'](0x1)===_0x143e8f['id'];

},'root':function(_0x1e3330){
return _0x1e3330===_0x298cfa;

},'focus':function(_0x203b7d){
return _0x203b7d===_0x364336['activeElement']&&(!_0x364336['hasFocus']||_0x364336['hasFocus']())&&!(!_0x203b7d['type']&&!_0x203b7d['href']&&!~_0x203b7d['tabIndex']);

},'enabled':_0x95240b(!0x1),'disabled':_0x95240b(!0x0),'checked':function(_0x15bd65){
var _0x5f32fe=_0x15bd65['nodeName']['toLowerCase']();
return'input'===_0x5f32fe&&!!_0x15bd65['checked']||'option'===_0x5f32fe&&!!_0x15bd65['selected'];

},'selected':function(_0x2e501f){
return _0x2e501f['parentNode']&&_0x2e501f['parentNode']['selectedIndex'],!0x0===_0x2e501f['selected'];

},'empty':function(_0x2977de){
for(_0x2977de=_0x2977de['firstChild'];
_0x2977de;
_0x2977de=_0x2977de['nextSibling'])if(0x6>_0x2977de['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x4532ff){
return!_0x116198['pseudos']['empty'](_0x4532ff);

},'header':function(_0x5f10c2){
return _0x1d1df4['test'](_0x5f10c2['nodeName']);

},'input':function(_0x5fd72a){
return _0x47b37f['test'](_0x5fd72a['nodeName']);

},'button':function(_0x5408a4){
var _0x302484=_0x5408a4['nodeName']['toLowerCase']();
return'input'===_0x302484&&'button'===_0x5408a4['type']||'button'===_0x302484;

},'text':function(_0x598dc1){
var _0x5ce120;
return'input'===_0x598dc1['nodeName']['toLowerCase']()&&'text'===_0x598dc1['type']&&(null==(_0x5ce120=_0x598dc1['getAttribute']('type'))||'text'===_0x5ce120['toLowerCase']());

},'first':_0xf9fb6f(function(){
return[0x0];

}),'last':_0xf9fb6f(function(_0x3cacad,_0x22400b){
return[_0x22400b-0x1];

}),'eq':_0xf9fb6f(function(_0x2d139b,_0x4688ca,_0x3e1d89){
return[0x0>_0x3e1d89?_0x3e1d89+_0x4688ca:_0x3e1d89];

}),'even':_0xf9fb6f(function(_0x5a5e86,_0x268ee4){
for(var _0x2cf405=0x0;
_0x2cf405<_0x268ee4;
_0x2cf405+=0x2)_0x5a5e86['push'](_0x2cf405);
return _0x5a5e86;

}),'odd':_0xf9fb6f(function(_0xeda521,_0x1db414){
for(var _0x4d4796=0x1;
_0x4d4796<_0x1db414;
_0x4d4796+=0x2)_0xeda521['push'](_0x4d4796);
return _0xeda521;

}),'lt':_0xf9fb6f(function(_0x188c7a,_0x240c5d,_0xc2f5bb){
for(_0x240c5d=0x0>_0xc2f5bb?_0xc2f5bb+_0x240c5d:_0xc2f5bb;
0x0<=--_0x240c5d;
)_0x188c7a['push'](_0x240c5d);
return _0x188c7a;

}),'gt':_0xf9fb6f(function(_0x2236fc,_0x90e712,_0x342c4a){
for(_0x342c4a=0x0>_0x342c4a?_0x342c4a+_0x90e712:_0x342c4a;
++_0x342c4a<_0x90e712;
)_0x2236fc['push'](_0x342c4a);
return _0x2236fc;

})
}
},_0x116198['pseudos']['nth']=_0x116198['pseudos']['eq'];
for(_0x359754 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x116198['pseudos'][_0x359754]=_0x2a2e12(_0x359754);
for(_0x359754 in{
'submit':!0x0,'reset':!0x0
})_0x116198['pseudos'][_0x359754]=_0x3ea2fc(_0x359754);
_0x3882a4['prototype']=_0x116198['filters']=_0x116198['pseudos'],_0x116198['setFilters']=new _0x3882a4(),_0x59186c=_0x5dcda2['tokenize']=function(_0x3f9309,_0x30149e){
var _0x444142,_0x7d849,_0x49733c,_0x47a5b6,_0x113ed1,_0x536c23,_0x265a04;
if(_0x113ed1=_0x8647e6[_0x3f9309+'\x20'])return _0x30149e?0x0:_0x113ed1['slice'](0x0);
_0x113ed1=_0x3f9309,_0x536c23=[];
for(_0x265a04=_0x116198['preFilter'];
_0x113ed1;
){
_0x444142&&!(_0x7d849=_0x5a04b0['exec'](_0x113ed1))||(_0x7d849&&(_0x113ed1=_0x113ed1['slice'](_0x7d849[0x0]['length'])||_0x113ed1),_0x536c23['push'](_0x49733c=[])),_0x444142=!0x1,(_0x7d849=_0x18805c['exec'](_0x113ed1))&&(_0x444142=_0x7d849['shift'](),_0x49733c['push']({
'value':_0x444142,'type':_0x7d849[0x0]['replace'](_0x37e73c,'\x20')
}),_0x113ed1=_0x113ed1['slice'](_0x444142['length']));
for(_0x47a5b6 in _0x116198['filter'])!(_0x7d849=_0x364ac0[_0x47a5b6]['exec'](_0x113ed1))||_0x265a04[_0x47a5b6]&&!(_0x7d849=_0x265a04[_0x47a5b6](_0x7d849))||(_0x444142=_0x7d849['shift'](),_0x49733c['push']({
'value':_0x444142,'type':_0x47a5b6,'matches':_0x7d849
}),_0x113ed1=_0x113ed1['slice'](_0x444142['length']));
if(!_0x444142)break;

}return _0x30149e?_0x113ed1['length']:_0x113ed1?_0x5dcda2['error'](_0x3f9309):_0x8647e6(_0x3f9309,_0x536c23)['slice'](0x0);

},_0x2c5188=(_0xfd2fb2=_0x5dcda2['compile']=function(_0x38b6fc,_0x4ab196){
var _0x50189d,_0x1f6225=[],_0x261c01=[],_0x60b22e=_0x24497e[_0x38b6fc+'\x20'];
if(!_0x60b22e){
_0x4ab196||(_0x4ab196=_0x59186c(_0x38b6fc));
for(_0x50189d=_0x4ab196['length'];
_0x50189d--;
)_0x60b22e=_0x36f867(_0x4ab196[_0x50189d]),_0x60b22e[_0x2466af]?_0x1f6225['push'](_0x60b22e):_0x261c01['push'](_0x60b22e);
_0x50189d=_0x24497e;
var _0x5756d6=0x0<_0x1f6225['length'],_0x26368b=0x0<_0x261c01['length'],_0x60b22e=function(_0x1d3407,_0x2dff0b,_0x510ddc,_0x48dcaa,_0x271558){
var _0x379c42,_0x442584,_0x1624c9,_0x587988=0x0,_0xa01c1d='0',_0x1b5d00=_0x1d3407&&[],_0x45375e=[],_0x5b32c4=_0x12f1ae,_0x102b4e=_0x1d3407||_0x26368b&&_0x116198['find']['TAG']('*',_0x271558),_0x57f47b=_0x35f65d+=null==_0x5b32c4?0x1:Math['random']()||0.1,_0x236be1=_0x102b4e['length'];
for(_0x271558&&(_0x12f1ae=_0x2dff0b===_0x364336||_0x2dff0b||_0x271558);
_0xa01c1d!==_0x236be1&&null!=(_0x379c42=_0x102b4e[_0xa01c1d]);
_0xa01c1d++){
if(_0x26368b&&_0x379c42){
_0x442584=0x0;
for(_0x2dff0b||_0x379c42['ownerDocument']===_0x364336||(_0x4b13ab(_0x379c42),_0x510ddc=!_0x2f6973);
_0x1624c9=_0x261c01[_0x442584++];
)if(_0x1624c9(_0x379c42,_0x2dff0b||_0x364336,_0x510ddc)){
_0x48dcaa['push'](_0x379c42);
break;

}_0x271558&&(_0x35f65d=_0x57f47b);

}_0x5756d6&&((_0x379c42=!_0x1624c9&&_0x379c42)&&_0x587988--,_0x1d3407&&_0x1b5d00['push'](_0x379c42));

}if(_0x587988+=_0xa01c1d,_0x5756d6&&_0xa01c1d!==_0x587988){
for(_0x442584=0x0;
_0x1624c9=_0x1f6225[_0x442584++];
)_0x1624c9(_0x1b5d00,_0x45375e,_0x2dff0b,_0x510ddc);
if(_0x1d3407){
if(0x0<_0x587988){
for(;
_0xa01c1d--;
)_0x1b5d00[_0xa01c1d]||_0x45375e[_0xa01c1d]||(_0x45375e[_0xa01c1d]=_0x1407ff['call'](_0x48dcaa));

}_0x45375e=_0x4ac97c(_0x45375e);

}_0x19d269['apply'](_0x48dcaa,_0x45375e),_0x271558&&!_0x1d3407&&0x0<_0x45375e['length']&&0x1<_0x587988+_0x1f6225['length']&&_0x5dcda2['uniqueSort'](_0x48dcaa);

}return _0x271558&&(_0x35f65d=_0x57f47b,_0x12f1ae=_0x5b32c4),_0x1b5d00;

},_0x60b22e=_0x5756d6?_0x15d2b0(_0x60b22e):_0x60b22e,_0x60b22e=_0x50189d(_0x38b6fc,_0x60b22e);
_0x60b22e['selector']=_0x38b6fc;

}return _0x60b22e;

},_0x1c021c=_0x5dcda2['select']=function(_0x370a7e,_0x571193,_0x490963,_0x2ee2f5){
var _0x148896,_0x4e7c36,_0x30469a,_0x3a4e85,_0x156866,_0x4d1ba3='function'==typeof _0x370a7e&&_0x370a7e,_0x51c966=!_0x2ee2f5&&_0x59186c(_0x370a7e=_0x4d1ba3['selector']||_0x370a7e);
if(_0x490963=_0x490963||[],0x1===_0x51c966['length']){
if(_0x4e7c36=_0x51c966[0x0]=_0x51c966[0x0]['slice'](0x0),0x2<_0x4e7c36['length']&&'ID'===(_0x30469a=_0x4e7c36[0x0])['type']&&0x9===_0x571193['nodeType']&&_0x2f6973&&_0x116198['relative'][_0x4e7c36[0x1]['type']]){
if(_0x571193=(_0x116198['find']['ID'](_0x30469a['matches'][0x0]['replace'](_0x119f0e,_0x30ad46),_0x571193)||[])[0x0],!_0x571193)return _0x490963;
_0x4d1ba3&&(_0x571193=_0x571193['parentNode']),_0x370a7e=_0x370a7e['slice'](_0x4e7c36['shift']()['value']['length']);

}for(_0x148896=_0x364ac0['needsContext']['test'](_0x370a7e)?0x0:_0x4e7c36['length'];
_0x148896--&&!(_0x30469a=_0x4e7c36[_0x148896],_0x116198['relative'][_0x3a4e85=_0x30469a['type']]);
)if((_0x156866=_0x116198['find'][_0x3a4e85])&&(_0x2ee2f5=_0x156866(_0x30469a['matches'][0x0]['replace'](_0x119f0e,_0x30ad46),_0x384d88['test'](_0x4e7c36[0x0]['type'])&&_0x52a2aa(_0x571193['parentNode'])||_0x571193))){
if(_0x4e7c36['splice'](_0x148896,0x1),_0x370a7e=_0x2ee2f5['length']&&_0x13376b(_0x4e7c36),!_0x370a7e)return _0x19d269['apply'](_0x490963,_0x2ee2f5),_0x490963;
break;

}
}return(_0x4d1ba3||_0xfd2fb2(_0x370a7e,_0x51c966))(_0x2ee2f5,_0x571193,!_0x2f6973,_0x490963,!_0x571193||_0x384d88['test'](_0x370a7e)&&_0x52a2aa(_0x571193['parentNode'])||_0x571193),_0x490963;

},_0x5e188d['sortStable']=_0x2466af['split']('')['sort'](_0x2599d6)['join']('')===_0x2466af,_0x5e188d['detectDuplicates']=!!_0x951ee1,_0x4b13ab(),_0x5e188d['sortDetached']=_0x57ce75(function(_0x2c146b){
return 0x1&_0x2c146b['compareDocumentPosition'](_0x364336['createElement']('fieldset'));

}),_0x57ce75(function(_0x171ff0){
return _0x171ff0['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x171ff0['firstChild']['getAttribute']('href');

})||_0x273d02('type|href|height|width',function(_0x37c030,_0x4ce161,_0x5ba5c0){
if(!_0x5ba5c0)return _0x37c030['getAttribute'](_0x4ce161,'type'===_0x4ce161['toLowerCase']()?0x1:0x2);

}),_0x5e188d['attributes']&&_0x57ce75(function(_0x520b4d){
return _0x520b4d['innerHTML']='<input/>',_0x520b4d['firstChild']['setAttribute']('value',''),''===_0x520b4d['firstChild']['getAttribute']('value');

})||_0x273d02('value',function(_0xac0b7e,_0x66e39a,_0x4049c9){
if(!_0x4049c9&&'input'===_0xac0b7e['nodeName']['toLowerCase']())return _0xac0b7e['defaultValue'];

}),_0x57ce75(function(_0x5c28a9){
return null==_0x5c28a9['getAttribute']('disabled');

})||_0x273d02('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x41aa1d,_0x59d71a,_0x5f1d09){
var _0x8fb99e;
if(!_0x5f1d09)return!0x0===_0x41aa1d[_0x59d71a]?_0x59d71a['toLowerCase']():(_0x8fb99e=_0x41aa1d['getAttributeNode'](_0x59d71a))&&_0x8fb99e['specified']?_0x8fb99e['value']:null;

}),_0x5dcda2),_0x479666['find']=_0x2c5188,_0x479666['expr']=_0x2c5188['selectors'],_0x479666['expr'][':']=_0x479666['expr']['pseudos'],_0x479666['uniqueSort']=_0x479666['unique']=_0x2c5188['uniqueSort'],_0x479666['text']=_0x2c5188['getText'],_0x479666['isXMLDoc']=_0x2c5188['isXML'],_0x479666['contains']=_0x2c5188['contains'],_0x479666['escapeSelector']=_0x2c5188['escape'];
var _0x1d1c81=function(_0x5624f1,_0x4d4191,_0x1ef0fb){
for(var _0x121bc1=[],_0x4701c2=void 0x0!==_0x1ef0fb;
(_0x5624f1=_0x5624f1[_0x4d4191])&&0x9!==_0x5624f1['nodeType'];
)if(0x1===_0x5624f1['nodeType']){
if(_0x4701c2&&_0x479666(_0x5624f1)['is'](_0x1ef0fb))break;
_0x121bc1['push'](_0x5624f1);

}return _0x121bc1;

},_0x5c5f9f=function(_0x4ff922,_0x19c32e){
for(var _0x3a654d=[];
_0x4ff922;
_0x4ff922=_0x4ff922['nextSibling'])0x1===_0x4ff922['nodeType']&&_0x4ff922!==_0x19c32e&&_0x3a654d['push'](_0x4ff922);
return _0x3a654d;

},_0x2910c9=_0x479666['expr']['match']['needsContext'],_0x49042f=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x527524=/^.[^:#\[\.,]*$/;
_0x479666['filter']=function(_0xaab3ff,_0x5bd0b3,_0x488304){
var _0x4ebc58=_0x5bd0b3[0x0];
return _0x488304&&(_0xaab3ff=':not('+_0xaab3ff+')'),0x1===_0x5bd0b3['length']&&0x1===_0x4ebc58['nodeType']?_0x479666['find']['matchesSelector'](_0x4ebc58,_0xaab3ff)?[_0x4ebc58]:[]:_0x479666['find']['matches'](_0xaab3ff,_0x479666['grep'](_0x5bd0b3,function(_0x216da4){
return 0x1===_0x216da4['nodeType'];

}));

},_0x479666['fn']['extend']({
'find':function(_0x1e1b38){
var _0x2e5dae,_0x564fa3,_0x471dbb=this['length'],_0x58e4f3=this;
if('string'!=typeof _0x1e1b38)return this['pushStack'](_0x479666(_0x1e1b38)['filter'](function(){
for(_0x2e5dae=0x0;
_0x2e5dae<_0x471dbb;
_0x2e5dae++)if(_0x479666['contains'](_0x58e4f3[_0x2e5dae],this))return!0x0;

}));
_0x564fa3=this['pushStack']([]);
for(_0x2e5dae=0x0;
_0x2e5dae<_0x471dbb;
_0x2e5dae++)_0x479666['find'](_0x1e1b38,_0x58e4f3[_0x2e5dae],_0x564fa3);
return 0x1<_0x471dbb?_0x479666['uniqueSort'](_0x564fa3):_0x564fa3;

},'filter':function(_0x56f2cd){
return this['pushStack'](_0x2baddd(this,_0x56f2cd||[],!0x1));

},'not':function(_0x503f1f){
return this['pushStack'](_0x2baddd(this,_0x503f1f||[],!0x0));

},'is':function(_0x5b4032){
return!!_0x2baddd(this,'string'==typeof _0x5b4032&&_0x2910c9['test'](_0x5b4032)?_0x479666(_0x5b4032):_0x5b4032||[],!0x1)['length'];

}
});
var _0x46fc58,_0x2bb091=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x479666['fn']['init']=function(_0x45666c,_0x11d216,_0xd76bd9){
var _0x2e7907,_0x4addfd;
if(!_0x45666c)return this;
if(_0xd76bd9=_0xd76bd9||_0x46fc58,'string'==typeof _0x45666c){
if(_0x2e7907='<'===_0x45666c[0x0]&&'>'===_0x45666c[_0x45666c['length']-0x1]&&0x3<=_0x45666c['length']?[null,_0x45666c,null]:_0x2bb091['exec'](_0x45666c),!_0x2e7907||!_0x2e7907[0x1]&&_0x11d216)return!_0x11d216||_0x11d216['jquery']?(_0x11d216||_0xd76bd9)['find'](_0x45666c):this['constructor'](_0x11d216)['find'](_0x45666c);
if(_0x2e7907[0x1]){
if(_0x11d216=_0x11d216 instanceof _0x479666?_0x11d216[0x0]:_0x11d216,_0x479666['merge'](this,_0x479666['parseHTML'](_0x2e7907[0x1],_0x11d216&&_0x11d216['nodeType']?_0x11d216['ownerDocument']||_0x11d216:_0x47ff31,!0x0)),_0x49042f['test'](_0x2e7907[0x1])&&_0x479666['isPlainObject'](_0x11d216)){
for(_0x2e7907 in _0x11d216)_0x479666['isFunction'](this[_0x2e7907])?this[_0x2e7907](_0x11d216[_0x2e7907]):this['attr'](_0x2e7907,_0x11d216[_0x2e7907]);

}return this;

}return _0x4addfd=_0x47ff31['getElementById'](_0x2e7907[0x2]),_0x4addfd&&(this[0x0]=_0x4addfd,this['length']=0x1),this;

}return _0x45666c['nodeType']?(this[0x0]=_0x45666c,this['length']=0x1,this):_0x479666['isFunction'](_0x45666c)?void 0x0!==_0xd76bd9['ready']?_0xd76bd9['ready'](_0x45666c):_0x45666c(_0x479666):_0x479666['makeArray'](_0x45666c,this);

})['prototype']=_0x479666['fn'],_0x46fc58=_0x479666(_0x47ff31);
var _0x5077df=/^(?:parents|prev(?:Until|All))/,_0x564e65={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x479666['fn']['extend']({
'has':function(_0x5a03b2){
var _0x3493e1=_0x479666(_0x5a03b2,this),_0x18847c=_0x3493e1['length'];
return this['filter'](function(){
for(var _0x8e3548=0x0;
_0x8e3548<_0x18847c;
_0x8e3548++)if(_0x479666['contains'](this,_0x3493e1[_0x8e3548]))return!0x0;

});

},'closest':function(_0x16e535,_0x237d3e){
var _0xb6892a,_0x27714c=0x0,_0x1ce1af=this['length'],_0x13c079=[],_0x52e8c9='string'!=typeof _0x16e535&&_0x479666(_0x16e535);
if(!_0x2910c9['test'](_0x16e535)){
for(;
_0x27714c<_0x1ce1af;
_0x27714c++)for(_0xb6892a=this[_0x27714c];
_0xb6892a&&_0xb6892a!==_0x237d3e;
_0xb6892a=_0xb6892a['parentNode'])if(0xb>_0xb6892a['nodeType']&&(_0x52e8c9?-0x1<_0x52e8c9['index'](_0xb6892a):0x1===_0xb6892a['nodeType']&&_0x479666['find']['matchesSelector'](_0xb6892a,_0x16e535))){
_0x13c079['push'](_0xb6892a);
break;

}
}return this['pushStack'](0x1<_0x13c079['length']?_0x479666['uniqueSort'](_0x13c079):_0x13c079);

},'index':function(_0x21eb88){
return _0x21eb88?'string'==typeof _0x21eb88?_0x5dac4c['call'](_0x479666(_0x21eb88),this[0x0]):_0x5dac4c['call'](this,_0x21eb88['jquery']?_0x21eb88[0x0]:_0x21eb88):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1c5fe2,_0xddb215){
return this['pushStack'](_0x479666['uniqueSort'](_0x479666['merge'](this['get'](),_0x479666(_0x1c5fe2,_0xddb215))));

},'addBack':function(_0x3aa242){
return this['add'](null==_0x3aa242?this['prevObject']:this['prevObject']['filter'](_0x3aa242));

}
}),_0x479666['each']({
'parent':function(_0x5f1181){
return(_0x5f1181=_0x5f1181['parentNode'])&&0xb!==_0x5f1181['nodeType']?_0x5f1181:null;

},'parents':function(_0x413411){
return _0x1d1c81(_0x413411,'parentNode');

},'parentsUntil':function(_0x2d32c9,_0x27d5cb,_0x392cbb){
return _0x1d1c81(_0x2d32c9,'parentNode',_0x392cbb);

},'next':function(_0x4c2d7a){
return _0x614e02(_0x4c2d7a,'nextSibling');

},'prev':function(_0x50c846){
return _0x614e02(_0x50c846,'previousSibling');

},'nextAll':function(_0x4e0dd9){
return _0x1d1c81(_0x4e0dd9,'nextSibling');

},'prevAll':function(_0x1bfc82){
return _0x1d1c81(_0x1bfc82,'previousSibling');

},'nextUntil':function(_0x498b37,_0x13b895,_0x1643ae){
return _0x1d1c81(_0x498b37,'nextSibling',_0x1643ae);

},'prevUntil':function(_0x479095,_0x25cd23,_0x53d2d5){
return _0x1d1c81(_0x479095,'previousSibling',_0x53d2d5);

},'siblings':function(_0x4204be){
return _0x5c5f9f((_0x4204be['parentNode']||{

})['firstChild'],_0x4204be);

},'children':function(_0x2c2727){
return _0x5c5f9f(_0x2c2727['firstChild']);

},'contents':function(_0x4b4ade){
return _0x2f9cda(_0x4b4ade,'iframe')?_0x4b4ade['contentDocument']:(_0x2f9cda(_0x4b4ade,'template')&&(_0x4b4ade=_0x4b4ade['content']||_0x4b4ade),_0x479666['merge']([],_0x4b4ade['childNodes']));

}
},function(_0x1f1fc6,_0x37ae3a){
_0x479666['fn'][_0x1f1fc6]=function(_0x3abcf6,_0x21c3f0){
var _0x4d508f=_0x479666['map'](this,_0x37ae3a,_0x3abcf6);
return'Until'!==_0x1f1fc6['slice'](-0x5)&&(_0x21c3f0=_0x3abcf6),_0x21c3f0&&'string'==typeof _0x21c3f0&&(_0x4d508f=_0x479666['filter'](_0x21c3f0,_0x4d508f)),0x1<this['length']&&(_0x564e65[_0x1f1fc6]||_0x479666['uniqueSort'](_0x4d508f),_0x5077df['test'](_0x1f1fc6)&&_0x4d508f['reverse']()),this['pushStack'](_0x4d508f);

};

});
var _0x30ff05=/[^\x20\t\r\n\f]+/g;
_0x479666['Callbacks']=function(_0x53c5a7){
var _0x1aa23e;
if('string'==typeof _0x53c5a7){
var _0x18533b={

};
_0x1aa23e=(_0x479666['each'](_0x53c5a7['match'](_0x30ff05)||[],function(_0x54705b,_0x317a90){
_0x18533b[_0x317a90]=!0x0;

}),_0x18533b);

}else _0x1aa23e=_0x479666['extend']({

},_0x53c5a7);
_0x53c5a7=_0x1aa23e;
var _0x4cfc82,_0x26bc00,_0x2fbcc7,_0x2f13e9,_0x24007e=[],_0x7cee9d=[],_0x2a14ee=-0x1,_0x3f821e=function(){
_0x2f13e9=_0x2f13e9||_0x53c5a7['once'];
for(_0x2fbcc7=_0x4cfc82=!0x0;
_0x7cee9d['length'];
_0x2a14ee=-0x1)for(_0x26bc00=_0x7cee9d['shift']();
++_0x2a14ee<_0x24007e['length'];
)!0x1===_0x24007e[_0x2a14ee]['apply'](_0x26bc00[0x0],_0x26bc00[0x1])&&_0x53c5a7['stopOnFalse']&&(_0x2a14ee=_0x24007e['length'],_0x26bc00=!0x1);
_0x53c5a7['memory']||(_0x26bc00=!0x1),_0x4cfc82=!0x1,_0x2f13e9&&(_0x24007e=_0x26bc00?[]:'');

},_0x25ec1d={
'add':function(){
return _0x24007e&&(_0x26bc00&&!_0x4cfc82&&(_0x2a14ee=_0x24007e['length']-0x1,_0x7cee9d['push'](_0x26bc00)),function _0x43e91d(_0x2fb23d){
_0x479666['each'](_0x2fb23d,function(_0x154115,_0x457ce3){
_0x479666['isFunction'](_0x457ce3)?_0x53c5a7['unique']&&_0x25ec1d['has'](_0x457ce3)||_0x24007e['push'](_0x457ce3):_0x457ce3&&_0x457ce3['length']&&'string'!==_0x479666['type'](_0x457ce3)&&_0x43e91d(_0x457ce3);

});

}(arguments),_0x26bc00&&!_0x4cfc82&&_0x3f821e()),this;

},'remove':function(){
return _0x479666['each'](arguments,function(_0x591df2,_0x5a661a){
for(var _0x4a9a57;
-0x1<(_0x4a9a57=_0x479666['inArray'](_0x5a661a,_0x24007e,_0x4a9a57));
)_0x24007e['splice'](_0x4a9a57,0x1),_0x4a9a57<=_0x2a14ee&&_0x2a14ee--;

}),this;

},'has':function(_0x20aec3){
return _0x20aec3?-0x1<_0x479666['inArray'](_0x20aec3,_0x24007e):0x0<_0x24007e['length'];

},'empty':function(){
return _0x24007e&&(_0x24007e=[]),this;

},'disable':function(){
return _0x2f13e9=_0x7cee9d=[],_0x24007e=_0x26bc00='',this;

},'disabled':function(){
return!_0x24007e;

},'lock':function(){
return _0x2f13e9=_0x7cee9d=[],_0x26bc00||_0x4cfc82||(_0x24007e=_0x26bc00=''),this;

},'locked':function(){
return!!_0x2f13e9;

},'fireWith':function(_0x19947f,_0x3a840f){
return _0x2f13e9||(_0x3a840f=_0x3a840f||[],_0x3a840f=[_0x19947f,_0x3a840f['slice']?_0x3a840f['slice']():_0x3a840f],_0x7cee9d['push'](_0x3a840f),_0x4cfc82||_0x3f821e()),this;

},'fire':function(){
return _0x25ec1d['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2fbcc7;

}
};
return _0x25ec1d;

},_0x479666['extend']({
'Deferred':function(_0xd8517a){
var _0x17620c=[['notify','progress',_0x479666['Callbacks']('memory'),_0x479666['Callbacks']('memory'),0x2],['resolve','done',_0x479666['Callbacks']('once\x20memory'),_0x479666['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x479666['Callbacks']('once\x20memory'),_0x479666['Callbacks']('once\x20memory'),0x1,'rejected']],_0x9cc1dd='pending',_0x16b79f={
'state':function(){
return _0x9cc1dd;

},'always':function(){
return _0x23aa40['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x16b491){
return _0x16b79f['then'](null,_0x16b491);

},'pipe':function(){
var _0x49ee2f=arguments;
return _0x479666['Deferred'](function(_0x4004d7){
_0x479666['each'](_0x17620c,function(_0x2e57d7,_0x56cb2f){
var _0x15156d=_0x479666['isFunction'](_0x49ee2f[_0x56cb2f[0x4]])&&_0x49ee2f[_0x56cb2f[0x4]];
_0x23aa40[_0x56cb2f[0x1]](function(){
var _0x125644=_0x15156d&&_0x15156d['apply'](this,arguments);
_0x125644&&_0x479666['isFunction'](_0x125644['promise'])?_0x125644['promise']()['progress'](_0x4004d7['notify'])['done'](_0x4004d7['resolve'])['fail'](_0x4004d7['reject']):_0x4004d7[_0x56cb2f[0x0]+'With'](this,_0x15156d?[_0x125644]:arguments);

});

}),_0x49ee2f=null;

})['promise']();

},'then':function(_0x1ad622,_0x2702a4,_0xf831ee){
function _0x39f5a2(_0x250af1,_0x519ef3,_0x286793,_0x3efec1){
return function(){
var _0x48811c=this,_0x57b919=arguments,_0x3d66d8=function(){
var _0x31ecdb,_0x11e4b5;
if(!(_0x250af1<_0x3c30dd)){
if(_0x31ecdb=_0x286793['apply'](_0x48811c,_0x57b919),_0x31ecdb===_0x519ef3['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x11e4b5=_0x31ecdb&&('object'==typeof _0x31ecdb||'function'==typeof _0x31ecdb)&&_0x31ecdb['then'],_0x479666['isFunction'](_0x11e4b5)?_0x3efec1?_0x11e4b5['call'](_0x31ecdb,_0x39f5a2(_0x3c30dd,_0x519ef3,_0x2e0f09,_0x3efec1),_0x39f5a2(_0x3c30dd,_0x519ef3,_0x1c27e1,_0x3efec1)):(_0x3c30dd++,_0x11e4b5['call'](_0x31ecdb,_0x39f5a2(_0x3c30dd,_0x519ef3,_0x2e0f09,_0x3efec1),_0x39f5a2(_0x3c30dd,_0x519ef3,_0x1c27e1,_0x3efec1),_0x39f5a2(_0x3c30dd,_0x519ef3,_0x2e0f09,_0x519ef3['notifyWith']))):(_0x286793!==_0x2e0f09&&(_0x48811c=void 0x0,_0x57b919=[_0x31ecdb]),(_0x3efec1||_0x519ef3['resolveWith'])(_0x48811c,_0x57b919));

}
},_0x498d81=_0x3efec1?_0x3d66d8:function(){
try{
_0x3d66d8();

}catch(_0x3cdd13){
_0x479666['Deferred']['exceptionHook']&&_0x479666['Deferred']['exceptionHook'](_0x3cdd13,_0x498d81['stackTrace']),_0x250af1+0x1>=_0x3c30dd&&(_0x286793!==_0x1c27e1&&(_0x48811c=void 0x0,_0x57b919=[_0x3cdd13]),_0x519ef3['rejectWith'](_0x48811c,_0x57b919));

}
};
_0x250af1?_0x498d81():(_0x479666['Deferred']['getStackHook']&&(_0x498d81['stackTrace']=_0x479666['Deferred']['getStackHook']()),_0x5f2aef['setTimeout'](_0x498d81));

};

}var _0x3c30dd=0x0;
return _0x479666['Deferred'](function(_0x5f034c){
_0x17620c[0x0][0x3]['add'](_0x39f5a2(0x0,_0x5f034c,_0x479666['isFunction'](_0xf831ee)?_0xf831ee:_0x2e0f09,_0x5f034c['notifyWith'])),_0x17620c[0x1][0x3]['add'](_0x39f5a2(0x0,_0x5f034c,_0x479666['isFunction'](_0x1ad622)?_0x1ad622:_0x2e0f09)),_0x17620c[0x2][0x3]['add'](_0x39f5a2(0x0,_0x5f034c,_0x479666['isFunction'](_0x2702a4)?_0x2702a4:_0x1c27e1));

})['promise']();

},'promise':function(_0x2f999b){
return null!=_0x2f999b?_0x479666['extend'](_0x2f999b,_0x16b79f):_0x16b79f;

}
},_0x23aa40={

};
return _0x479666['each'](_0x17620c,function(_0x2bb5ce,_0x1f1cf1){
var _0x20f8c2=_0x1f1cf1[0x2],_0x5af4da=_0x1f1cf1[0x5];
_0x16b79f[_0x1f1cf1[0x1]]=_0x20f8c2['add'],_0x5af4da&&_0x20f8c2['add'](function(){
_0x9cc1dd=_0x5af4da;

},_0x17620c[0x3-_0x2bb5ce][0x2]['disable'],_0x17620c[0x0][0x2]['lock']),_0x20f8c2['add'](_0x1f1cf1[0x3]['fire']),_0x23aa40[_0x1f1cf1[0x0]]=function(){
return _0x23aa40[_0x1f1cf1[0x0]+'With'](this===_0x23aa40?void 0x0:this,arguments),this;

},_0x23aa40[_0x1f1cf1[0x0]+'With']=_0x20f8c2['fireWith'];

}),_0x16b79f['promise'](_0x23aa40),_0xd8517a&&_0xd8517a['call'](_0x23aa40,_0x23aa40),_0x23aa40;

},'when':function(_0x4ece40){
var _0x57badc=arguments['length'],_0x15cbb9=_0x57badc,_0x2926a1=Array(_0x15cbb9),_0x515f52=_0x148349['call'](arguments),_0x978074=_0x479666['Deferred'](),_0x35a990=function(_0x2d216a){
return function(_0x4c31d8){
_0x2926a1[_0x2d216a]=this,_0x515f52[_0x2d216a]=0x1<arguments['length']?_0x148349['call'](arguments):_0x4c31d8,--_0x57badc||_0x978074['resolveWith'](_0x2926a1,_0x515f52);

};

};
if(0x1>=_0x57badc&&(_0x4b5544(_0x4ece40,_0x978074['done'](_0x35a990(_0x15cbb9))['resolve'],_0x978074['reject'],!_0x57badc),'pending'===_0x978074['state']()||_0x479666['isFunction'](_0x515f52[_0x15cbb9]&&_0x515f52[_0x15cbb9]['then'])))return _0x978074['then']();
for(;
_0x15cbb9--;
)_0x4b5544(_0x515f52[_0x15cbb9],_0x35a990(_0x15cbb9),_0x978074['reject']);
return _0x978074['promise']();

}
});
var _0x5ad576=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x479666['Deferred']['exceptionHook']=function(_0x5f4c78,_0x22a02a){
_0x5f2aef['console']&&_0x5f2aef['console']['warn']&&_0x5f4c78&&_0x5ad576['test'](_0x5f4c78['name'])&&_0x5f2aef['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5f4c78['message'],_0x5f4c78['stack'],_0x22a02a);

},_0x479666['readyException']=function(_0x5985ae){
_0x5f2aef['setTimeout'](function(){
throw _0x5985ae;

});

};
var _0x83ee90=_0x479666['Deferred']();
_0x479666['fn']['ready']=function(_0x1d291e){
return _0x83ee90['then'](_0x1d291e)['catch'](function(_0x2cf794){
_0x479666['readyException'](_0x2cf794);

}),this;

},_0x479666['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x19531e){
(!0x0===_0x19531e?--_0x479666['readyWait']:_0x479666['isReady'])||(_0x479666['isReady']=!0x0,!0x0!==_0x19531e&&0x0<--_0x479666['readyWait']||_0x83ee90['resolveWith'](_0x47ff31,[_0x479666]));

}
}),_0x479666['ready']['then']=_0x83ee90['then'],'complete'===_0x47ff31['readyState']||'loading'!==_0x47ff31['readyState']&&!_0x47ff31['documentElement']['doScroll']?_0x5f2aef['setTimeout'](_0x479666['ready']):(_0x47ff31['addEventListener']('DOMContentLoaded',_0x5c8b92),_0x5f2aef['addEventListener']('load',_0x5c8b92));
var _0x530f25=function(_0x201d67,_0x41f5ff,_0x41c9de,_0x217a7e,_0x2ebf66,_0x575153,_0x43d316){
var _0x2f89a2=0x0,_0x2b950d=_0x201d67['length'],_0x42b077=null==_0x41c9de;
if('object'===_0x479666['type'](_0x41c9de)){
for(_0x2f89a2 in(_0x2ebf66=!0x0,_0x41c9de))_0x530f25(_0x201d67,_0x41f5ff,_0x2f89a2,_0x41c9de[_0x2f89a2],!0x0,_0x575153,_0x43d316);

}else{
if(void 0x0!==_0x217a7e&&(_0x2ebf66=!0x0,_0x479666['isFunction'](_0x217a7e)||(_0x43d316=!0x0),_0x42b077&&(_0x43d316?(_0x41f5ff['call'](_0x201d67,_0x217a7e),_0x41f5ff=null):(_0x42b077=_0x41f5ff,_0x41f5ff=function(_0x1b659e,_0x4ef7d4,_0x1baff2){
return _0x42b077['call'](_0x479666(_0x1b659e),_0x1baff2);

})),_0x41f5ff)){
for(;
_0x2f89a2<_0x2b950d;
_0x2f89a2++)_0x41f5ff(_0x201d67[_0x2f89a2],_0x41c9de,_0x43d316?_0x217a7e:_0x217a7e['call'](_0x201d67[_0x2f89a2],_0x2f89a2,_0x41f5ff(_0x201d67[_0x2f89a2],_0x41c9de)));

}
}return _0x2ebf66?_0x201d67:_0x42b077?_0x41f5ff['call'](_0x201d67):_0x2b950d?_0x41f5ff(_0x201d67[0x0],_0x41c9de):_0x575153;

},_0xd20e12=function(_0x5e8acc){
return 0x1===_0x5e8acc['nodeType']||0x9===_0x5e8acc['nodeType']||!+_0x5e8acc['nodeType'];

};
_0x7cecdb['uid']=0x1,_0x7cecdb['prototype']={
'cache':function(_0x5c6992){
var _0xa05262=_0x5c6992[this['expando']];
return _0xa05262||(_0xa05262={

},_0xd20e12(_0x5c6992)&&(_0x5c6992['nodeType']?_0x5c6992[this['expando']]=_0xa05262:Object['defineProperty'](_0x5c6992,this['expando'],{
'value':_0xa05262,'configurable':!0x0
}))),_0xa05262;

},'set':function(_0x2becce,_0x500939,_0x269243){
var _0x5614ba;
_0x2becce=this['cache'](_0x2becce);
if('string'==typeof _0x500939)_0x2becce[_0x479666['camelCase'](_0x500939)]=_0x269243;
else{
for(_0x5614ba in _0x500939)_0x2becce[_0x479666['camelCase'](_0x5614ba)]=_0x500939[_0x5614ba];

}return _0x2becce;

},'get':function(_0x36387e,_0x347472){
return void 0x0===_0x347472?this['cache'](_0x36387e):_0x36387e[this['expando']]&&_0x36387e[this['expando']][_0x479666['camelCase'](_0x347472)];

},'access':function(_0x5cadb3,_0x5c9b48,_0x1f74cf){
return void 0x0===_0x5c9b48||_0x5c9b48&&'string'==typeof _0x5c9b48&&void 0x0===_0x1f74cf?this['get'](_0x5cadb3,_0x5c9b48):(this['set'](_0x5cadb3,_0x5c9b48,_0x1f74cf),void 0x0!==_0x1f74cf?_0x1f74cf:_0x5c9b48);

},'remove':function(_0x59494b,_0x1d254c){
var _0x5e2325,_0x20f617=_0x59494b[this['expando']];
if(void 0x0!==_0x20f617){
if(void 0x0!==_0x1d254c){
Array['isArray'](_0x1d254c)?_0x1d254c=_0x1d254c['map'](_0x479666['camelCase']):(_0x1d254c=_0x479666['camelCase'](_0x1d254c),_0x1d254c=_0x1d254c in _0x20f617?[_0x1d254c]:_0x1d254c['match'](_0x30ff05)||[]);
for(_0x5e2325=_0x1d254c['length'];
_0x5e2325--;
)delete _0x20f617[_0x1d254c[_0x5e2325]];

}(void 0x0===_0x1d254c||_0x479666['isEmptyObject'](_0x20f617))&&(_0x59494b['nodeType']?_0x59494b[this['expando']]=void 0x0:delete _0x59494b[this['expando']]);

}
},'hasData':function(_0x3b5e1e){
return _0x3b5e1e=_0x3b5e1e[this['expando']],void 0x0!==_0x3b5e1e&&!_0x479666['isEmptyObject'](_0x3b5e1e);

}
};
var _0x1e3570=new _0x7cecdb(),_0x462aa4=new _0x7cecdb(),_0x552ac5=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x1ca378=/[A-Z]/g;
_0x479666['extend']({
'hasData':function(_0x204bd5){
return _0x462aa4['hasData'](_0x204bd5)||_0x1e3570['hasData'](_0x204bd5);

},'data':function(_0x1e6995,_0x5bd482,_0x5880f8){
return _0x462aa4['access'](_0x1e6995,_0x5bd482,_0x5880f8);

},'removeData':function(_0x23af94,_0x551737){
_0x462aa4['remove'](_0x23af94,_0x551737);

},'_data':function(_0x41432b,_0x55a423,_0x105d32){
return _0x1e3570['access'](_0x41432b,_0x55a423,_0x105d32);

},'_removeData':function(_0x17ebbd,_0x135041){
_0x1e3570['remove'](_0x17ebbd,_0x135041);

}
}),_0x479666['fn']['extend']({
'data':function(_0x5c5f10,_0x40a5dc){
var _0x4e57ab,_0x16221e,_0xfa31b1,_0x2cda84=this[0x0],_0xa126f7=_0x2cda84&&_0x2cda84['attributes'];
if(void 0x0===_0x5c5f10){
if(this['length']&&(_0xfa31b1=_0x462aa4['get'](_0x2cda84),0x1===_0x2cda84['nodeType']&&!_0x1e3570['get'](_0x2cda84,'hasDataAttrs'))){
for(_0x4e57ab=_0xa126f7['length'];
_0x4e57ab--;
)_0xa126f7[_0x4e57ab]&&(_0x16221e=_0xa126f7[_0x4e57ab]['name'],0x0===_0x16221e['indexOf']('data-')&&(_0x16221e=_0x479666['camelCase'](_0x16221e['slice'](0x5)),_0x4217ac(_0x2cda84,_0x16221e,_0xfa31b1[_0x16221e])));
_0x1e3570['set'](_0x2cda84,'hasDataAttrs',!0x0);

}return _0xfa31b1;

}return'object'==typeof _0x5c5f10?this['each'](function(){
_0x462aa4['set'](this,_0x5c5f10);

}):_0x530f25(this,function(_0x38c1c8){
var _0x4b7e50;
if(_0x2cda84&&void 0x0===_0x38c1c8){
if((_0x4b7e50=_0x462aa4['get'](_0x2cda84,_0x5c5f10),void 0x0!==_0x4b7e50)||(_0x4b7e50=_0x4217ac(_0x2cda84,_0x5c5f10),void 0x0!==_0x4b7e50))return _0x4b7e50;

}else this['each'](function(){
_0x462aa4['set'](this,_0x5c5f10,_0x38c1c8);

});

},null,_0x40a5dc,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x5d8cf7){
return this['each'](function(){
_0x462aa4['remove'](this,_0x5d8cf7);

});

}
}),_0x479666['extend']({
'queue':function(_0x501c59,_0x2c2b1b,_0x5591c8){
var _0x263231;
if(_0x501c59)return _0x2c2b1b=(_0x2c2b1b||'fx')+'queue',_0x263231=_0x1e3570['get'](_0x501c59,_0x2c2b1b),_0x5591c8&&(!_0x263231||Array['isArray'](_0x5591c8)?_0x263231=_0x1e3570['access'](_0x501c59,_0x2c2b1b,_0x479666['makeArray'](_0x5591c8)):_0x263231['push'](_0x5591c8)),_0x263231||[];

},'dequeue':function(_0x132089,_0x43a9f5){
_0x43a9f5=_0x43a9f5||'fx';
var _0x5050dc=_0x479666['queue'](_0x132089,_0x43a9f5),_0x4145cb=_0x5050dc['length'],_0x551790=_0x5050dc['shift'](),_0x442e38=_0x479666['_queueHooks'](_0x132089,_0x43a9f5),_0x2cae08=function(){
_0x479666['dequeue'](_0x132089,_0x43a9f5);

};
'inprogress'===_0x551790&&(_0x551790=_0x5050dc['shift'](),_0x4145cb--),_0x551790&&('fx'===_0x43a9f5&&_0x5050dc['unshift']('inprogress'),delete _0x442e38['stop'],_0x551790['call'](_0x132089,_0x2cae08,_0x442e38)),!_0x4145cb&&_0x442e38&&_0x442e38['empty']['fire']();

},'_queueHooks':function(_0x1b84ba,_0x54d647){
var _0x1072b3=_0x54d647+'queueHooks';
return _0x1e3570['get'](_0x1b84ba,_0x1072b3)||_0x1e3570['access'](_0x1b84ba,_0x1072b3,{
'empty':_0x479666['Callbacks']('once\x20memory')['add'](function(){
_0x1e3570['remove'](_0x1b84ba,[_0x54d647+'queue',_0x1072b3]);

})
});

}
}),_0x479666['fn']['extend']({
'queue':function(_0x13308a,_0xdf1290){
var _0x181792=0x2;
return'string'!=typeof _0x13308a&&(_0xdf1290=_0x13308a,_0x13308a='fx',_0x181792--),arguments['length']<_0x181792?_0x479666['queue'](this[0x0],_0x13308a):void 0x0===_0xdf1290?this:this['each'](function(){
var _0x371d72=_0x479666['queue'](this,_0x13308a,_0xdf1290);
_0x479666['_queueHooks'](this,_0x13308a),'fx'===_0x13308a&&'inprogress'!==_0x371d72[0x0]&&_0x479666['dequeue'](this,_0x13308a);

});

},'dequeue':function(_0x26bb9f){
return this['each'](function(){
_0x479666['dequeue'](this,_0x26bb9f);

});

},'clearQueue':function(_0x295f73){
return this['queue'](_0x295f73||'fx',[]);

},'promise':function(_0x4476d8,_0x233153){
var _0x50bacf,_0x1e655c=0x1,_0x262153=_0x479666['Deferred'](),_0x32ddad=this,_0x4067b9=this['length'],_0x1634a5=function(){
--_0x1e655c||_0x262153['resolveWith'](_0x32ddad,[_0x32ddad]);

};
'string'!=typeof _0x4476d8&&(_0x233153=_0x4476d8,_0x4476d8=void 0x0);
for(_0x4476d8=_0x4476d8||'fx';
_0x4067b9--;
)(_0x50bacf=_0x1e3570['get'](_0x32ddad[_0x4067b9],_0x4476d8+'queueHooks'))&&_0x50bacf['empty']&&(_0x1e655c++,_0x50bacf['empty']['add'](_0x1634a5));
return _0x1634a5(),_0x262153['promise'](_0x233153);

}
});
var _0x625a53=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0xa0ae7=RegExp('^(?:([+-])=|)('+_0x625a53+')([a-z%]*)$','i'),_0x4cff1f=['Top','Right','Bottom','Left'],_0x27ce7d=function(_0x48f484,_0x2da5b4){
return _0x48f484=_0x2da5b4||_0x48f484,'none'===_0x48f484['style']['display']||''===_0x48f484['style']['display']&&_0x479666['contains'](_0x48f484['ownerDocument'],_0x48f484)&&'none'===_0x479666['css'](_0x48f484,'display');

},_0x50863f=function(_0xa94e70,_0x5855bb,_0x277d2b,_0x44fba7){
var _0x1169b3,_0x22d721={

};
for(_0x1169b3 in _0x5855bb)_0x22d721[_0x1169b3]=_0xa94e70['style'][_0x1169b3],_0xa94e70['style'][_0x1169b3]=_0x5855bb[_0x1169b3];
_0x277d2b=_0x277d2b['apply'](_0xa94e70,_0x44fba7||[]);
for(_0x1169b3 in _0x5855bb)_0xa94e70['style'][_0x1169b3]=_0x22d721[_0x1169b3];
return _0x277d2b;

},_0x10e43d={

};
_0x479666['fn']['extend']({
'show':function(){
return _0x383eb5(this,!0x0);

},'hide':function(){
return _0x383eb5(this);

},'toggle':function(_0x4bd324){
return'boolean'==typeof _0x4bd324?_0x4bd324?this['show']():this['hide']():this['each'](function(){
_0x27ce7d(this)?_0x479666(this)['show']():_0x479666(this)['hide']();

});

}
});
var _0x39120a=/^(?:checkbox|radio)$/i,_0x4433ab=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0xb2909d=/^$|\/(?:java|ecma)script/i,_0x179615={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x179615['optgroup']=_0x179615['option'],_0x179615['tbody']=_0x179615['tfoot']=_0x179615['colgroup']=_0x179615['caption']=_0x179615['thead'],_0x179615['th']=_0x179615['td'];
var _0x3fe0be=/<|&#?\w+;
/,_0x4b383b=_0x47ff31['createDocumentFragment']()['appendChild'](_0x47ff31['createElement']('div')),_0x4bbd98=_0x47ff31['createElement']('input');
_0x4bbd98['setAttribute']('type','radio'),_0x4bbd98['setAttribute']('checked','checked'),_0x4bbd98['setAttribute']('name','t'),_0x4b383b['appendChild'](_0x4bbd98),_0x445477['checkClone']=_0x4b383b['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x4b383b['innerHTML']='<textarea>x</textarea>',_0x445477['noCloneChecked']=!!_0x4b383b['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x39678c=_0x47ff31['documentElement'],_0x265b3f=/^key/,_0x44ed2d=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x38934a=/^([^.]*)(?:\.(.+)|)/;
_0x479666['event']={
'global':{

},'add':function(_0x292950,_0x377fb4,_0x2eac75,_0x2c8166,_0x519c46){
var _0x422c3e,_0x32e75e,_0x56a194,_0x4dd6f9,_0xcb7c74,_0x15be10,_0x192be3,_0x250697,_0xc0008e,_0x296514;
if(_0xcb7c74=_0x1e3570['get'](_0x292950)){
_0x2eac75['handler']&&(_0x422c3e=_0x2eac75,_0x2eac75=_0x422c3e['handler'],_0x519c46=_0x422c3e['selector']),_0x519c46&&_0x479666['find']['matchesSelector'](_0x39678c,_0x519c46),_0x2eac75['guid']||(_0x2eac75['guid']=_0x479666['guid']++),(_0x4dd6f9=_0xcb7c74['events'])||(_0x4dd6f9=_0xcb7c74['events']={

}),(_0x32e75e=_0xcb7c74['handle'])||(_0x32e75e=_0xcb7c74['handle']=function(_0x46a012){
return'undefined'!=typeof _0x479666&&_0x479666['event']['triggered']!==_0x46a012['type']?_0x479666['event']['dispatch']['apply'](_0x292950,arguments):void 0x0;

}),_0x377fb4=(_0x377fb4||'')['match'](_0x30ff05)||[''];
for(_0xcb7c74=_0x377fb4['length'];
_0xcb7c74--;
)_0x56a194=_0x38934a['exec'](_0x377fb4[_0xcb7c74])||[],_0xc0008e=_0x296514=_0x56a194[0x1],_0x56a194=(_0x56a194[0x2]||'')['split']('.')['sort'](),_0xc0008e&&(_0x192be3=_0x479666['event']['special'][_0xc0008e]||{

},_0xc0008e=(_0x519c46?_0x192be3['delegateType']:_0x192be3['bindType'])||_0xc0008e,_0x192be3=_0x479666['event']['special'][_0xc0008e]||{

},_0x15be10=_0x479666['extend']({
'type':_0xc0008e,'origType':_0x296514,'data':_0x2c8166,'handler':_0x2eac75,'guid':_0x2eac75['guid'],'selector':_0x519c46,'needsContext':_0x519c46&&_0x479666['expr']['match']['needsContext']['test'](_0x519c46),'namespace':_0x56a194['join']('.')
},_0x422c3e),(_0x250697=_0x4dd6f9[_0xc0008e])||(_0x250697=_0x4dd6f9[_0xc0008e]=[],_0x250697['delegateCount']=0x0,_0x192be3['setup']&&!0x1!==_0x192be3['setup']['call'](_0x292950,_0x2c8166,_0x56a194,_0x32e75e)||_0x292950['addEventListener']&&_0x292950['addEventListener'](_0xc0008e,_0x32e75e)),_0x192be3['add']&&(_0x192be3['add']['call'](_0x292950,_0x15be10),_0x15be10['handler']['guid']||(_0x15be10['handler']['guid']=_0x2eac75['guid'])),_0x519c46?_0x250697['splice'](_0x250697['delegateCount']++,0x0,_0x15be10):_0x250697['push'](_0x15be10),_0x479666['event']['global'][_0xc0008e]=!0x0);

}
},'remove':function(_0x935cac,_0x5869c6,_0x115a74,_0x1bf19c,_0x13c5d6){
var _0xf49cf2,_0xac09ea,_0x310fc1,_0x16d2d7,_0x160daf,_0x5e1237,_0x43cf52,_0x448042,_0x36d20b,_0x247159,_0x31d61f,_0x5d5623=_0x1e3570['hasData'](_0x935cac)&&_0x1e3570['get'](_0x935cac);
if(_0x5d5623&&(_0x16d2d7=_0x5d5623['events'])){
_0x5869c6=(_0x5869c6||'')['match'](_0x30ff05)||[''];
for(_0x160daf=_0x5869c6['length'];
_0x160daf--;
)if(_0x310fc1=_0x38934a['exec'](_0x5869c6[_0x160daf])||[],_0x36d20b=_0x31d61f=_0x310fc1[0x1],_0x247159=(_0x310fc1[0x2]||'')['split']('.')['sort'](),_0x36d20b){
_0x43cf52=_0x479666['event']['special'][_0x36d20b]||{

},_0x36d20b=(_0x1bf19c?_0x43cf52['delegateType']:_0x43cf52['bindType'])||_0x36d20b,_0x448042=_0x16d2d7[_0x36d20b]||[],_0x310fc1=_0x310fc1[0x2]&&RegExp('(^|\x5c.)'+_0x247159['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0xac09ea=_0xf49cf2=_0x448042['length'];
_0xf49cf2--;
)_0x5e1237=_0x448042[_0xf49cf2],!_0x13c5d6&&_0x31d61f!==_0x5e1237['origType']||_0x115a74&&_0x115a74['guid']!==_0x5e1237['guid']||_0x310fc1&&!_0x310fc1['test'](_0x5e1237['namespace'])||_0x1bf19c&&_0x1bf19c!==_0x5e1237['selector']&&('**'!==_0x1bf19c||!_0x5e1237['selector'])||(_0x448042['splice'](_0xf49cf2,0x1),_0x5e1237['selector']&&_0x448042['delegateCount']--,_0x43cf52['remove']&&_0x43cf52['remove']['call'](_0x935cac,_0x5e1237));
_0xac09ea&&!_0x448042['length']&&(_0x43cf52['teardown']&&!0x1!==_0x43cf52['teardown']['call'](_0x935cac,_0x247159,_0x5d5623['handle'])||_0x479666['removeEvent'](_0x935cac,_0x36d20b,_0x5d5623['handle']),delete _0x16d2d7[_0x36d20b]);

}else{
for(_0x36d20b in _0x16d2d7)_0x479666['event']['remove'](_0x935cac,_0x36d20b+_0x5869c6[_0x160daf],_0x115a74,_0x1bf19c,!0x0);

}_0x479666['isEmptyObject'](_0x16d2d7)&&_0x1e3570['remove'](_0x935cac,'handle\x20events');

}
},'dispatch':function(_0x212fd2){
var _0x4b39f9=_0x479666['event']['fix'](_0x212fd2),_0x4812bb,_0x34e473,_0x5921bc,_0x131b1c,_0x51a5b3,_0x50094a,_0x5109d3=Array(arguments['length']);
_0x34e473=(_0x1e3570['get'](this,'events')||{

})[_0x4b39f9['type']]||[];
var _0x32b21a=_0x479666['event']['special'][_0x4b39f9['type']]||{

};
_0x5109d3[0x0]=_0x4b39f9;
for(_0x4812bb=0x1;
_0x4812bb<arguments['length'];
_0x4812bb++)_0x5109d3[_0x4812bb]=arguments[_0x4812bb];
if(_0x4b39f9['delegateTarget']=this,!_0x32b21a['preDispatch']||!0x1!==_0x32b21a['preDispatch']['call'](this,_0x4b39f9)){
_0x50094a=_0x479666['event']['handlers']['call'](this,_0x4b39f9,_0x34e473);
for(_0x4812bb=0x0;
(_0x131b1c=_0x50094a[_0x4812bb++])&&!_0x4b39f9['isPropagationStopped']();
){
_0x4b39f9['currentTarget']=_0x131b1c['elem'];
for(_0x34e473=0x0;
(_0x51a5b3=_0x131b1c['handlers'][_0x34e473++])&&!_0x4b39f9['isImmediatePropagationStopped']();
)_0x4b39f9['rnamespace']&&!_0x4b39f9['rnamespace']['test'](_0x51a5b3['namespace'])||(_0x4b39f9['handleObj']=_0x51a5b3,_0x4b39f9['data']=_0x51a5b3['data'],_0x5921bc=((_0x479666['event']['special'][_0x51a5b3['origType']]||{

})['handle']||_0x51a5b3['handler'])['apply'](_0x131b1c['elem'],_0x5109d3),void 0x0!==_0x5921bc&&!0x1===(_0x4b39f9['result']=_0x5921bc)&&(_0x4b39f9['preventDefault'](),_0x4b39f9['stopPropagation']()));

}return _0x32b21a['postDispatch']&&_0x32b21a['postDispatch']['call'](this,_0x4b39f9),_0x4b39f9['result'];

}
},'handlers':function(_0x341b55,_0x41ac05){
var _0x58260a,_0x20b808,_0x12cda5,_0x3eb68a,_0x24bc23,_0xbff25c=[],_0x455322=_0x41ac05['delegateCount'],_0x42cdf5=_0x341b55['target'];
if(_0x455322&&_0x42cdf5['nodeType']&&!('click'===_0x341b55['type']&&0x1<=_0x341b55['button'])){
for(;
_0x42cdf5!==this;
_0x42cdf5=_0x42cdf5['parentNode']||this)if(0x1===_0x42cdf5['nodeType']&&('click'!==_0x341b55['type']||!0x0!==_0x42cdf5['disabled'])){
_0x3eb68a=[],_0x24bc23={

};
for(_0x58260a=0x0;
_0x58260a<_0x455322;
_0x58260a++)_0x20b808=_0x41ac05[_0x58260a],_0x12cda5=_0x20b808['selector']+'\x20',void 0x0===_0x24bc23[_0x12cda5]&&(_0x24bc23[_0x12cda5]=_0x20b808['needsContext']?-0x1<_0x479666(_0x12cda5,this)['index'](_0x42cdf5):_0x479666['find'](_0x12cda5,this,null,[_0x42cdf5])['length']),_0x24bc23[_0x12cda5]&&_0x3eb68a['push'](_0x20b808);
_0x3eb68a['length']&&_0xbff25c['push']({
'elem':_0x42cdf5,'handlers':_0x3eb68a
});

}
}return _0x42cdf5=this,_0x455322<_0x41ac05['length']&&_0xbff25c['push']({
'elem':_0x42cdf5,'handlers':_0x41ac05['slice'](_0x455322)
}),_0xbff25c;

},'addProp':function(_0xd06dd9,_0x50c466){
Object['defineProperty'](_0x479666['Event']['prototype'],_0xd06dd9,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x479666['isFunction'](_0x50c466)?function(){
if(this['originalEvent'])return _0x50c466(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xd06dd9];

},'set':function(_0x48197e){
Object['defineProperty'](this,_0xd06dd9,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x48197e
});

}
});

},'fix':function(_0x19d925){
return _0x19d925[_0x479666['expando']]?_0x19d925:new _0x479666['Event'](_0x19d925);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x488098()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x488098()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x2f9cda(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x49617c){
return _0x2f9cda(_0x49617c['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x14cbeb){
void 0x0!==_0x14cbeb['result']&&_0x14cbeb['originalEvent']&&(_0x14cbeb['originalEvent']['returnValue']=_0x14cbeb['result']);

}
}
}
},_0x479666['removeEvent']=function(_0x5ad6e1,_0x2a87a0,_0x5f196e){
_0x5ad6e1['removeEventListener']&&_0x5ad6e1['removeEventListener'](_0x2a87a0,_0x5f196e);

},_0x479666['Event']=function(_0x139e61,_0x1af398){
return this instanceof _0x479666['Event']?(_0x139e61&&_0x139e61['type']?(this['originalEvent']=_0x139e61,this['type']=_0x139e61['type'],this['isDefaultPrevented']=_0x139e61['defaultPrevented']||void 0x0===_0x139e61['defaultPrevented']&&!0x1===_0x139e61['returnValue']?_0x4f6bcf:_0x50887f,this['target']=_0x139e61['target']&&0x3===_0x139e61['target']['nodeType']?_0x139e61['target']['parentNode']:_0x139e61['target'],this['currentTarget']=_0x139e61['currentTarget'],this['relatedTarget']=_0x139e61['relatedTarget']):this['type']=_0x139e61,_0x1af398&&_0x479666['extend'](this,_0x1af398),this['timeStamp']=_0x139e61&&_0x139e61['timeStamp']||_0x479666['now'](),void(this[_0x479666['expando']]=!0x0)):new _0x479666['Event'](_0x139e61,_0x1af398);

},_0x479666['Event']['prototype']={
'constructor':_0x479666['Event'],'isDefaultPrevented':_0x50887f,'isPropagationStopped':_0x50887f,'isImmediatePropagationStopped':_0x50887f,'isSimulated':!0x1,'preventDefault':function(){
var _0x589923=this['originalEvent'];
this['isDefaultPrevented']=_0x4f6bcf,_0x589923&&!this['isSimulated']&&_0x589923['preventDefault']();

},'stopPropagation':function(){
var _0x1ad197=this['originalEvent'];
this['isPropagationStopped']=_0x4f6bcf,_0x1ad197&&!this['isSimulated']&&_0x1ad197['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x13f648=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4f6bcf,_0x13f648&&!this['isSimulated']&&_0x13f648['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x479666['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4c50d9){
var _0x439146=_0x4c50d9['button'];
return null==_0x4c50d9['which']&&_0x265b3f['test'](_0x4c50d9['type'])?null!=_0x4c50d9['charCode']?_0x4c50d9['charCode']:_0x4c50d9['keyCode']:!_0x4c50d9['which']&&void 0x0!==_0x439146&&_0x44ed2d['test'](_0x4c50d9['type'])?0x1&_0x439146?0x1:0x2&_0x439146?0x3:0x4&_0x439146?0x2:0x0:_0x4c50d9['which'];

}
},_0x479666['event']['addProp']),_0x479666['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x24f662,_0x3cd58b){
_0x479666['event']['special'][_0x24f662]={
'delegateType':_0x3cd58b,'bindType':_0x3cd58b,'handle':function(_0x5dc06b){
var _0x2935db,_0x2debcc=_0x5dc06b['relatedTarget'],_0xa99fc3=_0x5dc06b['handleObj'];
return _0x2debcc&&(_0x2debcc===this||_0x479666['contains'](this,_0x2debcc))||(_0x5dc06b['type']=_0xa99fc3['origType'],_0x2935db=_0xa99fc3['handler']['apply'](this,arguments),_0x5dc06b['type']=_0x3cd58b),_0x2935db;

}
};

}),_0x479666['fn']['extend']({
'on':function(_0x1b7174,_0x442e31,_0xb7daeb,_0x266dd3){
return _0x4a9ae1(this,_0x1b7174,_0x442e31,_0xb7daeb,_0x266dd3);

},'one':function(_0x5d580a,_0x2be0e3,_0x1c98ff,_0x4386ab){
return _0x4a9ae1(this,_0x5d580a,_0x2be0e3,_0x1c98ff,_0x4386ab,0x1);

},'off':function(_0x2eacfc,_0x3ae2a8,_0x52eeff){
var _0x27bddc,_0xeea143;
if(_0x2eacfc&&_0x2eacfc['preventDefault']&&_0x2eacfc['handleObj'])return _0x27bddc=_0x2eacfc['handleObj'],_0x479666(_0x2eacfc['delegateTarget'])['off'](_0x27bddc['namespace']?_0x27bddc['origType']+'.'+_0x27bddc['namespace']:_0x27bddc['origType'],_0x27bddc['selector'],_0x27bddc['handler']),this;
if('object'==typeof _0x2eacfc){
for(_0xeea143 in _0x2eacfc)this['off'](_0xeea143,_0x3ae2a8,_0x2eacfc[_0xeea143]);
return this;

}return!0x1!==_0x3ae2a8&&'function'!=typeof _0x3ae2a8||(_0x52eeff=_0x3ae2a8,_0x3ae2a8=void 0x0),!0x1===_0x52eeff&&(_0x52eeff=_0x50887f),this['each'](function(){
_0x479666['event']['remove'](this,_0x2eacfc,_0x52eeff,_0x3ae2a8);

});

}
});
var _0x20ab32=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x1539c3=/<script|<style|<link/i,_0x47aab1=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x360acc=/^true\/(.*)/,_0x50db36=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x479666['extend']({
'htmlPrefilter':function(_0x13c17f){
return _0x13c17f['replace'](_0x20ab32,'<$1></$2>');

},'clone':function(_0x27850a,_0x514afe,_0x3af700){
var _0x1277b6,_0x515de2,_0x2c0c17,_0x1280ab,_0xa1e45=_0x27850a['cloneNode'](!0x0),_0x547017=_0x479666['contains'](_0x27850a['ownerDocument'],_0x27850a);
if(!_0x445477['noCloneChecked']&&!(0x1!==_0x27850a['nodeType']&&0xb!==_0x27850a['nodeType']||_0x479666['isXMLDoc'](_0x27850a))){
_0x1280ab=_0x32a580(_0xa1e45),_0x2c0c17=_0x32a580(_0x27850a),_0x1277b6=0x0;
for(_0x515de2=_0x2c0c17['length'];
_0x1277b6<_0x515de2;
_0x1277b6++){
var _0x28d566=_0x2c0c17[_0x1277b6],_0x3f5e86=_0x1280ab[_0x1277b6],_0x4746f0=_0x3f5e86['nodeName']['toLowerCase']();
'input'===_0x4746f0&&_0x39120a['test'](_0x28d566['type'])?_0x3f5e86['checked']=_0x28d566['checked']:'input'!==_0x4746f0&&'textarea'!==_0x4746f0||(_0x3f5e86['defaultValue']=_0x28d566['defaultValue']);

}
}if(_0x514afe){
if(_0x3af700){
_0x2c0c17=_0x2c0c17||_0x32a580(_0x27850a),_0x1280ab=_0x1280ab||_0x32a580(_0xa1e45),_0x1277b6=0x0;
for(_0x515de2=_0x2c0c17['length'];
_0x1277b6<_0x515de2;
_0x1277b6++)_0x28c4f3(_0x2c0c17[_0x1277b6],_0x1280ab[_0x1277b6]);

}else _0x28c4f3(_0x27850a,_0xa1e45);

}return _0x1280ab=_0x32a580(_0xa1e45,'script'),0x0<_0x1280ab['length']&&_0x1355a5(_0x1280ab,!_0x547017&&_0x32a580(_0x27850a,'script')),_0xa1e45;

},'cleanData':function(_0x47ba90){
for(var _0x27ab65,_0x484335,_0x50b16f,_0x10302e=_0x479666['event']['special'],_0x3a836c=0x0;
void 0x0!==(_0x484335=_0x47ba90[_0x3a836c]);
_0x3a836c++)if(_0xd20e12(_0x484335)){
if(_0x27ab65=_0x484335[_0x1e3570['expando']]){
if(_0x27ab65['events']){
for(_0x50b16f in _0x27ab65['events'])_0x10302e[_0x50b16f]?_0x479666['event']['remove'](_0x484335,_0x50b16f):_0x479666['removeEvent'](_0x484335,_0x50b16f,_0x27ab65['handle']);

}_0x484335[_0x1e3570['expando']]=void 0x0;

}_0x484335[_0x462aa4['expando']]&&(_0x484335[_0x462aa4['expando']]=void 0x0);

}
}
}),_0x479666['fn']['extend']({
'detach':function(_0x545c14){
return _0x59886a(this,_0x545c14,!0x0);

},'remove':function(_0x760bcc){
return _0x59886a(this,_0x760bcc);

},'text':function(_0x1e3a15){
return _0x530f25(this,function(_0x3b0129){
return void 0x0===_0x3b0129?_0x479666['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3b0129);

});

},null,_0x1e3a15,arguments['length']);

},'append':function(){
return _0x2d9b4a(this,arguments,function(_0x541f5c){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x48fbb2(this,_0x541f5c)['appendChild'](_0x541f5c);

});

},'prepend':function(){
return _0x2d9b4a(this,arguments,function(_0x15d4cc){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3e9758=_0x48fbb2(this,_0x15d4cc);
_0x3e9758['insertBefore'](_0x15d4cc,_0x3e9758['firstChild']);

}
});

},'before':function(){
return _0x2d9b4a(this,arguments,function(_0x535ec0){
this['parentNode']&&this['parentNode']['insertBefore'](_0x535ec0,this);

});

},'after':function(){
return _0x2d9b4a(this,arguments,function(_0x181a79){
this['parentNode']&&this['parentNode']['insertBefore'](_0x181a79,this['nextSibling']);

});

},'empty':function(){
for(var _0x391841,_0x5a3aaf=0x0;
null!=(_0x391841=this[_0x5a3aaf]);
_0x5a3aaf++)0x1===_0x391841['nodeType']&&(_0x479666['cleanData'](_0x32a580(_0x391841,!0x1)),_0x391841['textContent']='');
return this;

},'clone':function(_0x326c01,_0x403b59){
return _0x326c01=null!=_0x326c01&&_0x326c01,_0x403b59=null==_0x403b59?_0x326c01:_0x403b59,this['map'](function(){
return _0x479666['clone'](this,_0x326c01,_0x403b59);

});

},'html':function(_0x537df3){
return _0x530f25(this,function(_0x2f8018){
var _0x127122=this[0x0]||{

},_0x4c633d=0x0,_0x573a12=this['length'];
if(void 0x0===_0x2f8018&&0x1===_0x127122['nodeType'])return _0x127122['innerHTML'];
if('string'==typeof _0x2f8018&&!_0x1539c3['test'](_0x2f8018)&&!_0x179615[(_0x4433ab['exec'](_0x2f8018)||['',''])[0x1]['toLowerCase']()]){
_0x2f8018=_0x479666['htmlPrefilter'](_0x2f8018);
try{
for(;
_0x4c633d<_0x573a12;
_0x4c633d++)_0x127122=this[_0x4c633d]||{

},0x1===_0x127122['nodeType']&&(_0x479666['cleanData'](_0x32a580(_0x127122,!0x1)),_0x127122['innerHTML']=_0x2f8018);
_0x127122=0x0;

}catch(_0x1480d1){

}
}_0x127122&&this['empty']()['append'](_0x2f8018);

},null,_0x537df3,arguments['length']);

},'replaceWith':function(){
var _0x4f934f=[];
return _0x2d9b4a(this,arguments,function(_0x562bb1){
var _0x1d98f8=this['parentNode'];
0x0>_0x479666['inArray'](this,_0x4f934f)&&(_0x479666['cleanData'](_0x32a580(this)),_0x1d98f8&&_0x1d98f8['replaceChild'](_0x562bb1,this));

},_0x4f934f);

}
}),_0x479666['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4126c7,_0x1b345b){
_0x479666['fn'][_0x4126c7]=function(_0x1564f2){
for(var _0x343fd4=[],_0x15cd11=_0x479666(_0x1564f2),_0x492601=_0x15cd11['length']-0x1,_0x479ded=0x0;
_0x479ded<=_0x492601;
_0x479ded++)_0x1564f2=_0x479ded===_0x492601?this:this['clone'](!0x0),_0x479666(_0x15cd11[_0x479ded])[_0x1b345b](_0x1564f2),_0x17c214['apply'](_0x343fd4,_0x1564f2['get']());
return this['pushStack'](_0x343fd4);

};

});
var _0x41765d=/^margin/,_0x5f03a5=RegExp('^('+_0x625a53+')(?!px)[a-z%]+$','i'),_0x1da6f0=function(_0x21f439){
var _0x4ebc08=_0x21f439['ownerDocument']['defaultView'];
return _0x4ebc08&&_0x4ebc08['opener']||(_0x4ebc08=_0x5f2aef),_0x4ebc08['getComputedStyle'](_0x21f439);

},_0x52ff2a=function(){
if(_0x2e57a3){
_0x2e57a3['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x2e57a3['innerHTML']='',_0x39678c['appendChild'](_0x55a1a5);
var _0xde658a=_0x5f2aef['getComputedStyle'](_0x2e57a3);
_0x5a8e93='1%'!==_0xde658a['top'],_0x3ff3fd='2px'===_0xde658a['marginLeft'],_0x274522='4px'===_0xde658a['width'],_0x2e57a3['style']['marginRight']='50%',_0x1104d2='4px'===_0xde658a['marginRight'],_0x39678c['removeChild'](_0x55a1a5),_0x2e57a3=null;

}
},_0x5a8e93,_0x274522,_0x1104d2,_0x3ff3fd,_0x55a1a5=_0x47ff31['createElement']('div'),_0x2e57a3=_0x47ff31['createElement']('div');
_0x2e57a3['style']&&(_0x2e57a3['style']['backgroundClip']='content-box',_0x2e57a3['cloneNode'](!0x0)['style']['backgroundClip']='',_0x445477['clearCloneStyle']='content-box'===_0x2e57a3['style']['backgroundClip'],_0x55a1a5['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x55a1a5['appendChild'](_0x2e57a3),_0x479666['extend'](_0x445477,{
'pixelPosition':function(){
return _0x52ff2a(),_0x5a8e93;

},'boxSizingReliable':function(){
return _0x52ff2a(),_0x274522;

},'pixelMarginRight':function(){
return _0x52ff2a(),_0x1104d2;

},'reliableMarginLeft':function(){
return _0x52ff2a(),_0x3ff3fd;

}
})),!0x0;
var _0x5b7a91=/^(none|table(?!-c[ea]).+)/,_0x12d653=/^--/,_0x3fddf3={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5e25f3={
'letterSpacing':'0','fontWeight':'400'
},_0x16c2b3=['Webkit','Moz','ms'],_0x21b67a=_0x47ff31['createElement']('div')['style'];
_0x479666['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5bcbef,_0x8f308b){
if(_0x8f308b){
var _0x3bcd27=_0x8785a8(_0x5bcbef,'opacity');
return''===_0x3bcd27?'1':_0x3bcd27;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x3c1a64,_0x2ffdb0,_0x3d202f,_0x3f5c18){
if(_0x3c1a64&&0x3!==_0x3c1a64['nodeType']&&0x8!==_0x3c1a64['nodeType']&&_0x3c1a64['style']){
var _0x59cedb,_0x59002d,_0x31e9b1,_0x552119=_0x479666['camelCase'](_0x2ffdb0),_0x59f1ef=_0x12d653['test'](_0x2ffdb0),_0x297b68=_0x3c1a64['style'];
return _0x59f1ef||(_0x2ffdb0=_0x48c377(_0x552119)),_0x31e9b1=_0x479666['cssHooks'][_0x2ffdb0]||_0x479666['cssHooks'][_0x552119],void 0x0===_0x3d202f?_0x31e9b1&&'get'in _0x31e9b1&&void 0x0!==(_0x59cedb=_0x31e9b1['get'](_0x3c1a64,!0x1,_0x3f5c18))?_0x59cedb:_0x297b68[_0x2ffdb0]:(_0x59002d=typeof _0x3d202f,'string'===_0x59002d&&(_0x59cedb=_0xa0ae7['exec'](_0x3d202f))&&_0x59cedb[0x1]&&(_0x3d202f=_0x47083f(_0x3c1a64,_0x2ffdb0,_0x59cedb),_0x59002d='number'),null!=_0x3d202f&&_0x3d202f===_0x3d202f&&('number'===_0x59002d&&(_0x3d202f+=_0x59cedb&&_0x59cedb[0x3]||(_0x479666['cssNumber'][_0x552119]?'':'px')),_0x445477['clearCloneStyle']||''!==_0x3d202f||0x0!==_0x2ffdb0['indexOf']('background')||(_0x297b68[_0x2ffdb0]='inherit'),_0x31e9b1&&'set'in _0x31e9b1&&void 0x0===(_0x3d202f=_0x31e9b1['set'](_0x3c1a64,_0x3d202f,_0x3f5c18))||(_0x59f1ef?_0x297b68['setProperty'](_0x2ffdb0,_0x3d202f):_0x297b68[_0x2ffdb0]=_0x3d202f)),void 0x0);

}
},'css':function(_0x411d61,_0x3ed166,_0x61690b,_0x4bd25e){
var _0x2d95ec,_0x384342,_0x482926,_0x17b7fa=_0x479666['camelCase'](_0x3ed166);
return _0x12d653['test'](_0x3ed166)||(_0x3ed166=_0x48c377(_0x17b7fa)),_0x482926=_0x479666['cssHooks'][_0x3ed166]||_0x479666['cssHooks'][_0x17b7fa],_0x482926&&'get'in _0x482926&&(_0x2d95ec=_0x482926['get'](_0x411d61,!0x0,_0x61690b)),void 0x0===_0x2d95ec&&(_0x2d95ec=_0x8785a8(_0x411d61,_0x3ed166,_0x4bd25e)),'normal'===_0x2d95ec&&_0x3ed166 in _0x5e25f3&&(_0x2d95ec=_0x5e25f3[_0x3ed166]),''===_0x61690b||_0x61690b?(_0x384342=parseFloat(_0x2d95ec),!0x0===_0x61690b||isFinite(_0x384342)?_0x384342||0x0:_0x2d95ec):_0x2d95ec;

}
}),_0x479666['each'](['height','width'],function(_0x38cba1,_0x56598f){
_0x479666['cssHooks'][_0x56598f]={
'get':function(_0x2a1d1d,_0x1f80ee,_0x4cb5a8){
if(_0x1f80ee)return!_0x5b7a91['test'](_0x479666['css'](_0x2a1d1d,'display'))||_0x2a1d1d['getClientRects']()['length']&&_0x2a1d1d['getBoundingClientRect']()['width']?_0x42ca3b(_0x2a1d1d,_0x56598f,_0x4cb5a8):_0x50863f(_0x2a1d1d,_0x3fddf3,function(){
return _0x42ca3b(_0x2a1d1d,_0x56598f,_0x4cb5a8);

});

},'set':function(_0x361a04,_0x557bfb,_0x56bea3){
var _0x210ab7,_0x306f43=_0x56bea3&&_0x1da6f0(_0x361a04);
return _0x56bea3=_0x56bea3&&_0x5714e0(_0x361a04,_0x56598f,_0x56bea3,'border-box'===_0x479666['css'](_0x361a04,'boxSizing',!0x1,_0x306f43),_0x306f43),(_0x56bea3&&(_0x210ab7=_0xa0ae7['exec'](_0x557bfb))&&'px'!==(_0x210ab7[0x3]||'px')&&(_0x361a04['style'][_0x56598f]=_0x557bfb,_0x557bfb=_0x479666['css'](_0x361a04,_0x56598f)),_0x278eba(_0x361a04,_0x557bfb,_0x56bea3));

}
};

}),_0x479666['cssHooks']['marginLeft']=_0x57667a(_0x445477['reliableMarginLeft'],function(_0xd12d02,_0x5cebbb){
if(_0x5cebbb)return(parseFloat(_0x8785a8(_0xd12d02,'marginLeft'))||_0xd12d02['getBoundingClientRect']()['left']-_0x50863f(_0xd12d02,{
'marginLeft':0x0
},function(){
return _0xd12d02['getBoundingClientRect']()['left'];

}))+'px';

}),_0x479666['each']({
'margin':'','padding':'','border':'Width'
},function(_0x24b27b,_0xc5eb8c){
_0x479666['cssHooks'][_0x24b27b+_0xc5eb8c]={
'expand':function(_0x4902af){
var _0x4719bf=0x0,_0x5a55dd={

};
for(_0x4902af='string'==typeof _0x4902af?_0x4902af['split']('\x20'):[_0x4902af];
0x4>_0x4719bf;
_0x4719bf++)_0x5a55dd[_0x24b27b+_0x4cff1f[_0x4719bf]+_0xc5eb8c]=_0x4902af[_0x4719bf]||_0x4902af[_0x4719bf-0x2]||_0x4902af[0x0];
return _0x5a55dd;

}
},_0x41765d['test'](_0x24b27b)||(_0x479666['cssHooks'][_0x24b27b+_0xc5eb8c]['set']=_0x278eba);

}),_0x479666['fn']['extend']({
'css':function(_0xfd36e8,_0x1a8516){
return _0x530f25(this,function(_0xd6bc04,_0x1ae31f,_0xad9faa){
var _0x551e55,_0x5a308d={

},_0x35a1f9=0x0;
if(Array['isArray'](_0x1ae31f)){
_0xad9faa=_0x1da6f0(_0xd6bc04);
for(_0x551e55=_0x1ae31f['length'];
_0x35a1f9<_0x551e55;
_0x35a1f9++)_0x5a308d[_0x1ae31f[_0x35a1f9]]=_0x479666['css'](_0xd6bc04,_0x1ae31f[_0x35a1f9],!0x1,_0xad9faa);
return _0x5a308d;

}return void 0x0!==_0xad9faa?_0x479666['style'](_0xd6bc04,_0x1ae31f,_0xad9faa):_0x479666['css'](_0xd6bc04,_0x1ae31f);

},_0xfd36e8,_0x1a8516,0x1<arguments['length']);

}
}),_0x479666['Tween']=_0xefb455,_0xefb455['prototype']={
'constructor':_0xefb455,'init':function(_0x7ca240,_0x4c6bf8,_0x569f4a,_0x16e75f,_0xc4f9e7,_0xf61846){
this['elem']=_0x7ca240,this['prop']=_0x569f4a,this['easing']=_0xc4f9e7||_0x479666['easing']['_default'],this['options']=_0x4c6bf8,this['start']=this['now']=this['cur'](),this['end']=_0x16e75f,this['unit']=_0xf61846||(_0x479666['cssNumber'][_0x569f4a]?'':'px');

},'cur':function(){
var _0x54623c=_0xefb455['propHooks'][this['prop']];
return _0x54623c&&_0x54623c['get']?_0x54623c['get'](this):_0xefb455['propHooks']['_default']['get'](this);

},'run':function(_0x48986d){
var _0x23b8c0,_0x5126b3=_0xefb455['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x23b8c0=_0x479666['easing'][this['easing']](_0x48986d,this['options']['duration']*_0x48986d,0x0,0x1,this['options']['duration']):this['pos']=_0x23b8c0=_0x48986d,this['now']=(this['end']-this['start'])*_0x23b8c0+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x5126b3&&_0x5126b3['set']?_0x5126b3['set'](this):_0xefb455['propHooks']['_default']['set'](this),this;

}
},_0xefb455['prototype']['init']['prototype']=_0xefb455['prototype'],_0xefb455['propHooks']={
'_default':{
'get':function(_0x35e5d9){
var _0x10e870;
return 0x1!==_0x35e5d9['elem']['nodeType']||null!=_0x35e5d9['elem'][_0x35e5d9['prop']]&&null==_0x35e5d9['elem']['style'][_0x35e5d9['prop']]?_0x35e5d9['elem'][_0x35e5d9['prop']]:(_0x10e870=_0x479666['css'](_0x35e5d9['elem'],_0x35e5d9['prop'],''),_0x10e870&&'auto'!==_0x10e870?_0x10e870:0x0);

},'set':function(_0x3feb37){
_0x479666['fx']['step'][_0x3feb37['prop']]?_0x479666['fx']['step'][_0x3feb37['prop']](_0x3feb37):0x1!==_0x3feb37['elem']['nodeType']||null==_0x3feb37['elem']['style'][_0x479666['cssProps'][_0x3feb37['prop']]]&&!_0x479666['cssHooks'][_0x3feb37['prop']]?_0x3feb37['elem'][_0x3feb37['prop']]=_0x3feb37['now']:_0x479666['style'](_0x3feb37['elem'],_0x3feb37['prop'],_0x3feb37['now']+_0x3feb37['unit']);

}
}
},_0xefb455['propHooks']['scrollTop']=_0xefb455['propHooks']['scrollLeft']={
'set':function(_0x4540cd){
_0x4540cd['elem']['nodeType']&&_0x4540cd['elem']['parentNode']&&(_0x4540cd['elem'][_0x4540cd['prop']]=_0x4540cd['now']);

}
},_0x479666['easing']={
'linear':function(_0x4b1c63){
return _0x4b1c63;

},'swing':function(_0x1a6fa2){
return 0.5-Math['cos'](_0x1a6fa2*Math['PI'])/0x2;

},'_default':'swing'
},_0x479666['fx']=_0xefb455['prototype']['init'],_0x479666['fx']['step']={

};
var _0x2b0ec1,_0x239ab4,_0x3d6423=/^(?:toggle|show|hide)$/,_0x780ffd=/queueHooks$/;
_0x479666['Animation']=_0x479666['extend'](_0x564875,{
'tweeners':{
'*':[function(_0x1c1ffc,_0x2d2701){
var _0x47fa9d=this['createTween'](_0x1c1ffc,_0x2d2701);
return _0x47083f(_0x47fa9d['elem'],_0x1c1ffc,_0xa0ae7['exec'](_0x2d2701),_0x47fa9d),_0x47fa9d;

}]
},'tweener':function(_0x8a5005,_0x3b8c55){
_0x479666['isFunction'](_0x8a5005)?(_0x3b8c55=_0x8a5005,_0x8a5005=['*']):_0x8a5005=_0x8a5005['match'](_0x30ff05);
for(var _0x13504b,_0x4e2c4b=0x0,_0x419d63=_0x8a5005['length'];
_0x4e2c4b<_0x419d63;
_0x4e2c4b++)_0x13504b=_0x8a5005[_0x4e2c4b],_0x564875['tweeners'][_0x13504b]=_0x564875['tweeners'][_0x13504b]||[],_0x564875['tweeners'][_0x13504b]['unshift'](_0x3b8c55);

},'prefilters':[function(_0x42d494,_0x200e3e,_0x43d445){
var _0x1583a7,_0x56939f,_0x10e1b2,_0x45bada,_0x5290b6,_0x508e05,_0x30aad3,_0x302986,_0x48963f='width'in _0x200e3e||'height'in _0x200e3e,_0x55a25e=this,_0x4b85de={

},_0x21ba24=_0x42d494['style'],_0x12e8e9=_0x42d494['nodeType']&&_0x27ce7d(_0x42d494),_0x3fcefd=_0x1e3570['get'](_0x42d494,'fxshow');
_0x43d445['queue']||(_0x45bada=_0x479666['_queueHooks'](_0x42d494,'fx'),null==_0x45bada['unqueued']&&(_0x45bada['unqueued']=0x0,_0x5290b6=_0x45bada['empty']['fire'],_0x45bada['empty']['fire']=function(){
_0x45bada['unqueued']||_0x5290b6();

}),_0x45bada['unqueued']++,_0x55a25e['always'](function(){
_0x55a25e['always'](function(){
_0x45bada['unqueued']--,_0x479666['queue'](_0x42d494,'fx')['length']||_0x45bada['empty']['fire']();

});

}));
for(_0x1583a7 in _0x200e3e)if(_0x56939f=_0x200e3e[_0x1583a7],_0x3d6423['test'](_0x56939f)){
if(delete _0x200e3e[_0x1583a7],_0x10e1b2=_0x10e1b2||'toggle'===_0x56939f,_0x56939f===(_0x12e8e9?'hide':'show')){
if('show'!==_0x56939f||!_0x3fcefd||void 0x0===_0x3fcefd[_0x1583a7])continue;
_0x12e8e9=!0x0;

}_0x4b85de[_0x1583a7]=_0x3fcefd&&_0x3fcefd[_0x1583a7]||_0x479666['style'](_0x42d494,_0x1583a7);

}if(_0x508e05=!_0x479666['isEmptyObject'](_0x200e3e),_0x508e05||!_0x479666['isEmptyObject'](_0x4b85de)){
for(_0x1583a7 in(_0x48963f&&0x1===_0x42d494['nodeType']&&(_0x43d445['overflow']=[_0x21ba24['overflow'],_0x21ba24['overflowX'],_0x21ba24['overflowY']],_0x30aad3=_0x3fcefd&&_0x3fcefd['display'],null==_0x30aad3&&(_0x30aad3=_0x1e3570['get'](_0x42d494,'display')),_0x302986=_0x479666['css'](_0x42d494,'display'),'none'===_0x302986&&(_0x30aad3?_0x302986=_0x30aad3:(_0x383eb5([_0x42d494],!0x0),_0x30aad3=_0x42d494['style']['display']||_0x30aad3,_0x302986=_0x479666['css'](_0x42d494,'display'),_0x383eb5([_0x42d494]))),('inline'===_0x302986||'inline-block'===_0x302986&&null!=_0x30aad3)&&'none'===_0x479666['css'](_0x42d494,'float')&&(_0x508e05||(_0x55a25e['done'](function(){
_0x21ba24['display']=_0x30aad3;

}),null==_0x30aad3&&(_0x302986=_0x21ba24['display'],_0x30aad3='none'===_0x302986?'':_0x302986)),_0x21ba24['display']='inline-block')),_0x43d445['overflow']&&(_0x21ba24['overflow']='hidden',_0x55a25e['always'](function(){
_0x21ba24['overflow']=_0x43d445['overflow'][0x0],_0x21ba24['overflowX']=_0x43d445['overflow'][0x1],_0x21ba24['overflowY']=_0x43d445['overflow'][0x2];

})),_0x508e05=!0x1,_0x4b85de))_0x508e05||(_0x3fcefd?'hidden'in _0x3fcefd&&(_0x12e8e9=_0x3fcefd['hidden']):_0x3fcefd=_0x1e3570['access'](_0x42d494,'fxshow',{
'display':_0x30aad3
}),_0x10e1b2&&(_0x3fcefd['hidden']=!_0x12e8e9),_0x12e8e9&&_0x383eb5([_0x42d494],!0x0),_0x55a25e['done'](function(){
_0x12e8e9||_0x383eb5([_0x42d494]),_0x1e3570['remove'](_0x42d494,'fxshow');
for(_0x1583a7 in _0x4b85de)_0x479666['style'](_0x42d494,_0x1583a7,_0x4b85de[_0x1583a7]);

})),_0x508e05=_0x40f6e1(_0x12e8e9?_0x3fcefd[_0x1583a7]:0x0,_0x1583a7,_0x55a25e),_0x1583a7 in _0x3fcefd||(_0x3fcefd[_0x1583a7]=_0x508e05['start'],_0x12e8e9&&(_0x508e05['end']=_0x508e05['start'],_0x508e05['start']=0x0));

}
}],'prefilter':function(_0x52402f,_0x98063){
_0x98063?_0x564875['prefilters']['unshift'](_0x52402f):_0x564875['prefilters']['push'](_0x52402f);

}
}),_0x479666['speed']=function(_0x97909,_0x26b397,_0x3853d9){
var _0x2df2c6=_0x97909&&'object'==typeof _0x97909?_0x479666['extend']({

},_0x97909):{
'complete':_0x3853d9||!_0x3853d9&&_0x26b397||_0x479666['isFunction'](_0x97909)&&_0x97909,'duration':_0x97909,'easing':_0x3853d9&&_0x26b397||_0x26b397&&!_0x479666['isFunction'](_0x26b397)&&_0x26b397
};
return _0x479666['fx']['off']?_0x2df2c6['duration']=0x0:'number'!=typeof _0x2df2c6['duration']&&(_0x2df2c6['duration']in _0x479666['fx']['speeds']?_0x2df2c6['duration']=_0x479666['fx']['speeds'][_0x2df2c6['duration']]:_0x2df2c6['duration']=_0x479666['fx']['speeds']['_default']),null!=_0x2df2c6['queue']&&!0x0!==_0x2df2c6['queue']||(_0x2df2c6['queue']='fx'),_0x2df2c6['old']=_0x2df2c6['complete'],_0x2df2c6['complete']=function(){
_0x479666['isFunction'](_0x2df2c6['old'])&&_0x2df2c6['old']['call'](this),_0x2df2c6['queue']&&_0x479666['dequeue'](this,_0x2df2c6['queue']);

},_0x2df2c6;

},_0x479666['fn']['extend']({
'fadeTo':function(_0x1af33d,_0x46ed58,_0x1ef603,_0x23aaf8){
return this['filter'](_0x27ce7d)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x46ed58
},_0x1af33d,_0x1ef603,_0x23aaf8);

},'animate':function(_0x44d208,_0x493bd5,_0xc1ae0a,_0x4d9f4d){
var _0x1aae18=_0x479666['isEmptyObject'](_0x44d208),_0x4f6c5c=_0x479666['speed'](_0x493bd5,_0xc1ae0a,_0x4d9f4d);
return _0x493bd5=function(){
var _0x1ef3e0=_0x564875(this,_0x479666['extend']({

},_0x44d208),_0x4f6c5c);
(_0x1aae18||_0x1e3570['get'](this,'finish'))&&_0x1ef3e0['stop'](!0x0);

},(_0x493bd5['finish']=_0x493bd5,_0x1aae18||!0x1===_0x4f6c5c['queue']?this['each'](_0x493bd5):this['queue'](_0x4f6c5c['queue'],_0x493bd5));

},'stop':function(_0xdb70d1,_0x49f9ec,_0x289b16){
var _0xcd709f=function(_0x44cd3f){
var _0x1a7ce3=_0x44cd3f['stop'];
delete _0x44cd3f['stop'],_0x1a7ce3(_0x289b16);

};
return'string'!=typeof _0xdb70d1&&(_0x289b16=_0x49f9ec,_0x49f9ec=_0xdb70d1,_0xdb70d1=void 0x0),_0x49f9ec&&!0x1!==_0xdb70d1&&this['queue'](_0xdb70d1||'fx',[]),this['each'](function(){
var _0x3324fd=!0x0,_0x1464e1=null!=_0xdb70d1&&_0xdb70d1+'queueHooks',_0x3c5c9f=_0x479666['timers'],_0x564ad0=_0x1e3570['get'](this);
if(_0x1464e1)_0x564ad0[_0x1464e1]&&_0x564ad0[_0x1464e1]['stop']&&_0xcd709f(_0x564ad0[_0x1464e1]);
else{
for(_0x1464e1 in _0x564ad0)_0x564ad0[_0x1464e1]&&_0x564ad0[_0x1464e1]['stop']&&_0x780ffd['test'](_0x1464e1)&&_0xcd709f(_0x564ad0[_0x1464e1]);

}for(_0x1464e1=_0x3c5c9f['length'];
_0x1464e1--;
)_0x3c5c9f[_0x1464e1]['elem']!==this||null!=_0xdb70d1&&_0x3c5c9f[_0x1464e1]['queue']!==_0xdb70d1||(_0x3c5c9f[_0x1464e1]['anim']['stop'](_0x289b16),_0x3324fd=!0x1,_0x3c5c9f['splice'](_0x1464e1,0x1));
!_0x3324fd&&_0x289b16||_0x479666['dequeue'](this,_0xdb70d1);

});

},'finish':function(_0x247efd){
return!0x1!==_0x247efd&&(_0x247efd=_0x247efd||'fx'),this['each'](function(){
var _0x183d40,_0x21dea2=_0x1e3570['get'](this),_0x5de202=_0x21dea2[_0x247efd+'queue'];
_0x183d40=_0x21dea2[_0x247efd+'queueHooks'];
var _0x3a1c16=_0x479666['timers'],_0x42d299=_0x5de202?_0x5de202['length']:0x0;
_0x21dea2['finish']=!0x0,_0x479666['queue'](this,_0x247efd,[]),_0x183d40&&_0x183d40['stop']&&_0x183d40['stop']['call'](this,!0x0);
for(_0x183d40=_0x3a1c16['length'];
_0x183d40--;
)_0x3a1c16[_0x183d40]['elem']===this&&_0x3a1c16[_0x183d40]['queue']===_0x247efd&&(_0x3a1c16[_0x183d40]['anim']['stop'](!0x0),_0x3a1c16['splice'](_0x183d40,0x1));
for(_0x183d40=0x0;
_0x183d40<_0x42d299;
_0x183d40++)_0x5de202[_0x183d40]&&_0x5de202[_0x183d40]['finish']&&_0x5de202[_0x183d40]['finish']['call'](this);
delete _0x21dea2['finish'];

});

}
}),_0x479666['each'](['toggle','show','hide'],function(_0x307ffe,_0xf6b5e4){
var _0x4d55ab=_0x479666['fn'][_0xf6b5e4];
_0x479666['fn'][_0xf6b5e4]=function(_0x1c1eeb,_0x5e2376,_0x4bbfde){
return null==_0x1c1eeb||'boolean'==typeof _0x1c1eeb?_0x4d55ab['apply'](this,arguments):this['animate'](_0x42a513(_0xf6b5e4,!0x0),_0x1c1eeb,_0x5e2376,_0x4bbfde);

};

}),_0x479666['each']({
'slideDown':_0x42a513('show'),'slideUp':_0x42a513('hide'),'slideToggle':_0x42a513('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0xec1a7d,_0x3b72cd){
_0x479666['fn'][_0xec1a7d]=function(_0x22cab8,_0x248723,_0x457cac){
return this['animate'](_0x3b72cd,_0x22cab8,_0x248723,_0x457cac);

};

}),_0x479666['timers']=[],_0x479666['fx']['tick']=function(){
var _0x5dd328,_0x521b35=0x0,_0x11aef0=_0x479666['timers'];
for(_0x2b0ec1=_0x479666['now']();
_0x521b35<_0x11aef0['length'];
_0x521b35++)_0x5dd328=_0x11aef0[_0x521b35],_0x5dd328()||_0x11aef0[_0x521b35]!==_0x5dd328||_0x11aef0['splice'](_0x521b35--,0x1);
_0x11aef0['length']||_0x479666['fx']['stop'](),_0x2b0ec1=void 0x0;

},_0x479666['fx']['timer']=function(_0x522b7d){
_0x479666['timers']['push'](_0x522b7d),_0x479666['fx']['start']();

},_0x479666['fx']['interval']=0xd,_0x479666['fx']['start']=function(){
_0x239ab4||(_0x239ab4=!0x0,_0x1924b3());

},_0x479666['fx']['stop']=function(){
_0x239ab4=null;

},_0x479666['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x479666['fn']['delay']=function(_0x105b33,_0x462c5a){
return _0x105b33=_0x479666['fx']?_0x479666['fx']['speeds'][_0x105b33]||_0x105b33:_0x105b33,_0x462c5a=_0x462c5a||'fx',this['queue'](_0x462c5a,function(_0x586964,_0xd65f4c){
var _0x4647f7=_0x5f2aef['setTimeout'](_0x586964,_0x105b33);
_0xd65f4c['stop']=function(){
_0x5f2aef['clearTimeout'](_0x4647f7);

};

});

};
var _0x2c31a8=_0x47ff31['createElement']('input'),_0xde30f3=_0x47ff31['createElement']('select')['appendChild'](_0x47ff31['createElement']('option'));
_0x2c31a8['type']='checkbox',_0x445477['checkOn']=''!==_0x2c31a8['value'],_0x445477['optSelected']=_0xde30f3['selected'],_0x2c31a8=_0x47ff31['createElement']('input'),_0x2c31a8['value']='t',_0x2c31a8['type']='radio',_0x445477['radioValue']='t'===_0x2c31a8['value'];
var _0xcc99b5,_0xcaf618=_0x479666['expr']['attrHandle'];
_0x479666['fn']['extend']({
'attr':function(_0x5d36ab,_0x3e856e){
return _0x530f25(this,_0x479666['attr'],_0x5d36ab,_0x3e856e,0x1<arguments['length']);

},'removeAttr':function(_0x1e3b0a){
return this['each'](function(){
_0x479666['removeAttr'](this,_0x1e3b0a);

});

}
}),_0x479666['extend']({
'attr':function(_0x44313e,_0xe3cb88,_0x4939a2){
var _0x1dea58,_0x341c5b,_0x772ef0=_0x44313e['nodeType'];
if(0x3!==_0x772ef0&&0x8!==_0x772ef0&&0x2!==_0x772ef0)return'undefined'==typeof _0x44313e['getAttribute']?_0x479666['prop'](_0x44313e,_0xe3cb88,_0x4939a2):(0x1===_0x772ef0&&_0x479666['isXMLDoc'](_0x44313e)||(_0x341c5b=_0x479666['attrHooks'][_0xe3cb88['toLowerCase']()]||(_0x479666['expr']['match']['bool']['test'](_0xe3cb88)?_0xcc99b5:void 0x0)),void 0x0!==_0x4939a2?null===_0x4939a2?void _0x479666['removeAttr'](_0x44313e,_0xe3cb88):_0x341c5b&&'set'in _0x341c5b&&void 0x0!==(_0x1dea58=_0x341c5b['set'](_0x44313e,_0x4939a2,_0xe3cb88))?_0x1dea58:(_0x44313e['setAttribute'](_0xe3cb88,_0x4939a2+''),_0x4939a2):_0x341c5b&&'get'in _0x341c5b&&null!==(_0x1dea58=_0x341c5b['get'](_0x44313e,_0xe3cb88))?_0x1dea58:(_0x1dea58=_0x479666['find']['attr'](_0x44313e,_0xe3cb88),null==_0x1dea58?void 0x0:_0x1dea58));

},'attrHooks':{
'type':{
'set':function(_0x391a0d,_0x3386a1){
if(!_0x445477['radioValue']&&'radio'===_0x3386a1&&_0x2f9cda(_0x391a0d,'input')){
var _0xd149ad=_0x391a0d['value'];
return _0x391a0d['setAttribute']('type',_0x3386a1),_0xd149ad&&(_0x391a0d['value']=_0xd149ad),_0x3386a1;

}
}
}
},'removeAttr':function(_0x4e5455,_0x58af21){
var _0x2fb4c7,_0x5528fd=0x0,_0x1c51cd=_0x58af21&&_0x58af21['match'](_0x30ff05);
if(_0x1c51cd&&0x1===_0x4e5455['nodeType']){
for(;
_0x2fb4c7=_0x1c51cd[_0x5528fd++];
)_0x4e5455['removeAttribute'](_0x2fb4c7);

}
}
}),_0xcc99b5={
'set':function(_0x4ffe67,_0x48ca1d,_0x2212ba){
return!0x1===_0x48ca1d?_0x479666['removeAttr'](_0x4ffe67,_0x2212ba):_0x4ffe67['setAttribute'](_0x2212ba,_0x2212ba),_0x2212ba;

}
},_0x479666['each'](_0x479666['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1b896f,_0x54ecf6){
var _0x178778=_0xcaf618[_0x54ecf6]||_0x479666['find']['attr'];
_0xcaf618[_0x54ecf6]=function(_0x112a14,_0x2f384e,_0x131557){
var _0x6c941b,_0x127907,_0x1e6012=_0x2f384e['toLowerCase']();
return _0x131557||(_0x127907=_0xcaf618[_0x1e6012],_0xcaf618[_0x1e6012]=_0x6c941b,_0x6c941b=null!=_0x178778(_0x112a14,_0x2f384e,_0x131557)?_0x1e6012:null,_0xcaf618[_0x1e6012]=_0x127907),_0x6c941b;

};

});
var _0x327871=/^(?:input|select|textarea|button)$/i,_0x1f619f=/^(?:a|area)$/i;
_0x479666['fn']['extend']({
'prop':function(_0x3ebb4d,_0x255864){
return _0x530f25(this,_0x479666['prop'],_0x3ebb4d,_0x255864,0x1<arguments['length']);

},'removeProp':function(_0x30d805){
return this['each'](function(){
delete this[_0x479666['propFix'][_0x30d805]||_0x30d805];

});

}
}),_0x479666['extend']({
'prop':function(_0x4f44d3,_0x5a6168,_0x24903b){
var _0xcdb8d1,_0x280ce9,_0x228f30=_0x4f44d3['nodeType'];
if(0x3!==_0x228f30&&0x8!==_0x228f30&&0x2!==_0x228f30)return 0x1===_0x228f30&&_0x479666['isXMLDoc'](_0x4f44d3)||(_0x5a6168=_0x479666['propFix'][_0x5a6168]||_0x5a6168,_0x280ce9=_0x479666['propHooks'][_0x5a6168]),void 0x0!==_0x24903b?_0x280ce9&&'set'in _0x280ce9&&void 0x0!==(_0xcdb8d1=_0x280ce9['set'](_0x4f44d3,_0x24903b,_0x5a6168))?_0xcdb8d1:_0x4f44d3[_0x5a6168]=_0x24903b:_0x280ce9&&'get'in _0x280ce9&&null!==(_0xcdb8d1=_0x280ce9['get'](_0x4f44d3,_0x5a6168))?_0xcdb8d1:_0x4f44d3[_0x5a6168];

},'propHooks':{
'tabIndex':{
'get':function(_0x2a8d0c){
var _0x1a12cc=_0x479666['find']['attr'](_0x2a8d0c,'tabindex');
return _0x1a12cc?parseInt(_0x1a12cc,0xa):_0x327871['test'](_0x2a8d0c['nodeName'])||_0x1f619f['test'](_0x2a8d0c['nodeName'])&&_0x2a8d0c['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x445477['optSelected']||(_0x479666['propHooks']['selected']={
'get':function(_0x2e6f63){
return _0x2e6f63=_0x2e6f63['parentNode'],(_0x2e6f63&&_0x2e6f63['parentNode']&&_0x2e6f63['parentNode']['selectedIndex'],null);

},'set':function(_0x20b4e3){
_0x20b4e3=_0x20b4e3['parentNode'],_0x20b4e3&&(_0x20b4e3['selectedIndex'],_0x20b4e3['parentNode']&&_0x20b4e3['parentNode']['selectedIndex']);

}
}),_0x479666['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x479666['propFix'][this['toLowerCase']()]=this;

}),_0x479666['fn']['extend']({
'addClass':function(_0x3e1a4c){
var _0x4dca3f,_0x2311f4,_0x442070,_0x118b7f,_0x475b5e,_0x5ce955,_0x21ee78=0x0;
if(_0x479666['isFunction'](_0x3e1a4c))return this['each'](function(_0x331f0f){
_0x479666(this)['addClass'](_0x3e1a4c['call'](this,_0x331f0f,_0x5f9882(this)));

});
if('string'==typeof _0x3e1a4c&&_0x3e1a4c){
for(_0x4dca3f=_0x3e1a4c['match'](_0x30ff05)||[];
_0x2311f4=this[_0x21ee78++];
)if(_0x118b7f=_0x5f9882(_0x2311f4),_0x442070=0x1===_0x2311f4['nodeType']&&'\x20'+_0x4cb6c3(_0x118b7f)+'\x20'){
for(_0x5ce955=0x0;
_0x475b5e=_0x4dca3f[_0x5ce955++];
)0x0>_0x442070['indexOf']('\x20'+_0x475b5e+'\x20')&&(_0x442070+=_0x475b5e+'\x20');
_0x442070=_0x4cb6c3(_0x442070),_0x118b7f!==_0x442070&&_0x2311f4['setAttribute']('class',_0x442070);

}
}return this;

},'removeClass':function(_0xc29717){
var _0xe8d87b,_0x99e7d9,_0x403008,_0x42e8e4,_0x571924,_0x374850,_0x109381=0x0;
if(_0x479666['isFunction'](_0xc29717))return this['each'](function(_0x2701fc){
_0x479666(this)['removeClass'](_0xc29717['call'](this,_0x2701fc,_0x5f9882(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xc29717&&_0xc29717){
for(_0xe8d87b=_0xc29717['match'](_0x30ff05)||[];
_0x99e7d9=this[_0x109381++];
)if(_0x42e8e4=_0x5f9882(_0x99e7d9),_0x403008=0x1===_0x99e7d9['nodeType']&&'\x20'+_0x4cb6c3(_0x42e8e4)+'\x20'){
for(_0x374850=0x0;
_0x571924=_0xe8d87b[_0x374850++];
)for(;
-0x1<_0x403008['indexOf']('\x20'+_0x571924+'\x20');
)_0x403008=_0x403008['replace']('\x20'+_0x571924+'\x20','\x20');
_0x403008=_0x4cb6c3(_0x403008),_0x42e8e4!==_0x403008&&_0x99e7d9['setAttribute']('class',_0x403008);

}
}return this;

},'toggleClass':function(_0x581e4c,_0xab9a1){
var _0x372fbc=typeof _0x581e4c;
return'boolean'==typeof _0xab9a1&&'string'===_0x372fbc?_0xab9a1?this['addClass'](_0x581e4c):this['removeClass'](_0x581e4c):_0x479666['isFunction'](_0x581e4c)?this['each'](function(_0x3b8d0e){
_0x479666(this)['toggleClass'](_0x581e4c['call'](this,_0x3b8d0e,_0x5f9882(this),_0xab9a1),_0xab9a1);

}):this['each'](function(){
var _0xa6205c,_0x22470c,_0xae7ce2,_0x191c55;
if('string'===_0x372fbc){
_0x22470c=0x0,_0xae7ce2=_0x479666(this);
for(_0x191c55=_0x581e4c['match'](_0x30ff05)||[];
_0xa6205c=_0x191c55[_0x22470c++];
)_0xae7ce2['hasClass'](_0xa6205c)?_0xae7ce2['removeClass'](_0xa6205c):_0xae7ce2['addClass'](_0xa6205c);

}else void 0x0!==_0x581e4c&&'boolean'!==_0x372fbc||(_0xa6205c=_0x5f9882(this),_0xa6205c&&_0x1e3570['set'](this,'__className__',_0xa6205c),this['setAttribute']&&this['setAttribute']('class',_0xa6205c||!0x1===_0x581e4c?'':_0x1e3570['get'](this,'__className__')||''));

});

},'hasClass':function(_0x577989){
var _0x549b06,_0x3c7d62=0x0;
for(_0x577989='\x20'+_0x577989+'\x20';
_0x549b06=this[_0x3c7d62++];
)if(0x1===_0x549b06['nodeType']&&-0x1<('\x20'+_0x4cb6c3(_0x5f9882(_0x549b06))+'\x20')['indexOf'](_0x577989))return!0x0;
return!0x1;

}
});
var _0x5d6190=/\r/g;
_0x479666['fn']['extend']({
'val':function(_0x3926ed){
var _0x11a336,_0x1e3abe,_0x53f0a5,_0x3d092e=this[0x0];
if(arguments['length'])return _0x53f0a5=_0x479666['isFunction'](_0x3926ed),this['each'](function(_0x1070c8){
var _0x20ff33;
0x1===this['nodeType']&&(_0x20ff33=_0x53f0a5?_0x3926ed['call'](this,_0x1070c8,_0x479666(this)['val']()):_0x3926ed,null==_0x20ff33?_0x20ff33='':'number'==typeof _0x20ff33?_0x20ff33+='':Array['isArray'](_0x20ff33)&&(_0x20ff33=_0x479666['map'](_0x20ff33,function(_0x20be38){
return null==_0x20be38?'':_0x20be38+'';

})),_0x11a336=_0x479666['valHooks'][this['type']]||_0x479666['valHooks'][this['nodeName']['toLowerCase']()],_0x11a336&&'set'in _0x11a336&&void 0x0!==_0x11a336['set'](this,_0x20ff33,'value')||(this['value']=_0x20ff33));

});
if(_0x3d092e)return _0x11a336=_0x479666['valHooks'][_0x3d092e['type']]||_0x479666['valHooks'][_0x3d092e['nodeName']['toLowerCase']()],_0x11a336&&'get'in _0x11a336&&void 0x0!==(_0x1e3abe=_0x11a336['get'](_0x3d092e,'value'))?_0x1e3abe:(_0x1e3abe=_0x3d092e['value'],'string'==typeof _0x1e3abe?_0x1e3abe['replace'](_0x5d6190,''):null==_0x1e3abe?'':_0x1e3abe);

}
}),_0x479666['extend']({
'valHooks':{
'option':{
'get':function(_0x20f590){
var _0x1761e5=_0x479666['find']['attr'](_0x20f590,'value');
return null!=_0x1761e5?_0x1761e5:_0x4cb6c3(_0x479666['text'](_0x20f590));

}
},'select':{
'get':function(_0x1ff0de){
var _0x3cf897,_0x1806af,_0x200afe=_0x1ff0de['options'],_0x13a1bb=_0x1ff0de['selectedIndex'],_0x29bbd3='select-one'===_0x1ff0de['type'],_0x412365=_0x29bbd3?null:[],_0x48b8ee=_0x29bbd3?_0x13a1bb+0x1:_0x200afe['length'];
for(_0x1806af=0x0>_0x13a1bb?_0x48b8ee:_0x29bbd3?_0x13a1bb:0x0;
_0x1806af<_0x48b8ee;
_0x1806af++)if(_0x3cf897=_0x200afe[_0x1806af],(_0x3cf897['selected']||_0x1806af===_0x13a1bb)&&!_0x3cf897['disabled']&&(!_0x3cf897['parentNode']['disabled']||!_0x2f9cda(_0x3cf897['parentNode'],'optgroup'))){
if(_0x1ff0de=_0x479666(_0x3cf897)['val'](),_0x29bbd3)return _0x1ff0de;
_0x412365['push'](_0x1ff0de);

}return _0x412365;

},'set':function(_0xc9ee0d,_0x4df05f){
for(var _0x1c2888,_0x3928d4,_0x5ecc7e=_0xc9ee0d['options'],_0x23b583=_0x479666['makeArray'](_0x4df05f),_0x5d3fc0=_0x5ecc7e['length'];
_0x5d3fc0--;
)_0x3928d4=_0x5ecc7e[_0x5d3fc0],(_0x3928d4['selected']=-0x1<_0x479666['inArray'](_0x479666['valHooks']['option']['get'](_0x3928d4),_0x23b583))&&(_0x1c2888=!0x0);
return _0x1c2888||(_0xc9ee0d['selectedIndex']=-0x1),_0x23b583;

}
}
}
}),_0x479666['each'](['radio','checkbox'],function(){
_0x479666['valHooks'][this]={
'set':function(_0x3ed334,_0x3d296b){
if(Array['isArray'](_0x3d296b))return _0x3ed334['checked']=-0x1<_0x479666['inArray'](_0x479666(_0x3ed334)['val'](),_0x3d296b);

}
},_0x445477['checkOn']||(_0x479666['valHooks'][this]['get']=function(_0x34b4a0){
return null===_0x34b4a0['getAttribute']('value')?'on':_0x34b4a0['value'];

});

});
var _0x13bd4c=/^(?:focusinfocus|focusoutblur)$/;
_0x479666['extend'](_0x479666['event'],{
'trigger':function(_0x15474e,_0x3651a9,_0x13e641,_0x3f6b94){
var _0x24e679,_0x176239,_0x10e97f,_0x9977be,_0x555159,_0x1d6dd2,_0x523f8e,_0x32754d=[_0x13e641||_0x47ff31],_0xfc332d=_0x53f12b['call'](_0x15474e,'type')?_0x15474e['type']:_0x15474e;
_0x24e679=_0x53f12b['call'](_0x15474e,'namespace')?_0x15474e['namespace']['split']('.'):[];
if(_0x176239=_0x10e97f=_0x13e641=_0x13e641||_0x47ff31,0x3!==_0x13e641['nodeType']&&0x8!==_0x13e641['nodeType']&&!_0x13bd4c['test'](_0xfc332d+_0x479666['event']['triggered'])&&(-0x1<_0xfc332d['indexOf']('.')&&(_0x24e679=_0xfc332d['split']('.'),_0xfc332d=_0x24e679['shift'](),_0x24e679['sort']()),_0x555159=0x0>_0xfc332d['indexOf'](':')&&'on'+_0xfc332d,_0x15474e=_0x15474e[_0x479666['expando']]?_0x15474e:new _0x479666['Event'](_0xfc332d,'object'==typeof _0x15474e&&_0x15474e),_0x15474e['isTrigger']=_0x3f6b94?0x2:0x3,_0x15474e['namespace']=_0x24e679['join']('.'),_0x15474e['rnamespace']=_0x15474e['namespace']?RegExp('(^|\x5c.)'+_0x24e679['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x15474e['result']=void 0x0,_0x15474e['target']||(_0x15474e['target']=_0x13e641),_0x3651a9=null==_0x3651a9?[_0x15474e]:_0x479666['makeArray'](_0x3651a9,[_0x15474e]),_0x523f8e=_0x479666['event']['special'][_0xfc332d]||{

},_0x3f6b94||!_0x523f8e['trigger']||!0x1!==_0x523f8e['trigger']['apply'](_0x13e641,_0x3651a9))){
if(!_0x3f6b94&&!_0x523f8e['noBubble']&&!_0x479666['isWindow'](_0x13e641)){
_0x9977be=_0x523f8e['delegateType']||_0xfc332d;
for(_0x13bd4c['test'](_0x9977be+_0xfc332d)||(_0x176239=_0x176239['parentNode']);
_0x176239;
_0x176239=_0x176239['parentNode'])_0x32754d['push'](_0x176239),_0x10e97f=_0x176239;
_0x10e97f===(_0x13e641['ownerDocument']||_0x47ff31)&&_0x32754d['push'](_0x10e97f['defaultView']||_0x10e97f['parentWindow']||_0x5f2aef);

}for(_0x24e679=0x0;
(_0x176239=_0x32754d[_0x24e679++])&&!_0x15474e['isPropagationStopped']();
)_0x15474e['type']=0x1<_0x24e679?_0x9977be:_0x523f8e['bindType']||_0xfc332d,(_0x1d6dd2=(_0x1e3570['get'](_0x176239,'events')||{

})[_0x15474e['type']]&&_0x1e3570['get'](_0x176239,'handle'))&&_0x1d6dd2['apply'](_0x176239,_0x3651a9),(_0x1d6dd2=_0x555159&&_0x176239[_0x555159])&&_0x1d6dd2['apply']&&_0xd20e12(_0x176239)&&(_0x15474e['result']=_0x1d6dd2['apply'](_0x176239,_0x3651a9),!0x1===_0x15474e['result']&&_0x15474e['preventDefault']());
return _0x15474e['type']=_0xfc332d,_0x3f6b94||_0x15474e['isDefaultPrevented']()||_0x523f8e['_default']&&!0x1!==_0x523f8e['_default']['apply'](_0x32754d['pop'](),_0x3651a9)||!_0xd20e12(_0x13e641)||_0x555159&&_0x479666['isFunction'](_0x13e641[_0xfc332d])&&!_0x479666['isWindow'](_0x13e641)&&(_0x10e97f=_0x13e641[_0x555159],_0x10e97f&&(_0x13e641[_0x555159]=null),_0x479666['event']['triggered']=_0xfc332d,_0x13e641[_0xfc332d](),_0x479666['event']['triggered']=void 0x0,_0x10e97f&&(_0x13e641[_0x555159]=_0x10e97f)),_0x15474e['result'];

}
},'simulate':function(_0x16fa6a,_0x3a4b30,_0x56d2af){
_0x16fa6a=_0x479666['extend'](new _0x479666['Event'](),_0x56d2af,{
'type':_0x16fa6a,'isSimulated':!0x0
}),_0x479666['event']['trigger'](_0x16fa6a,null,_0x3a4b30);

}
}),_0x479666['fn']['extend']({
'trigger':function(_0x4e2c3c,_0x5356c9){
return this['each'](function(){
_0x479666['event']['trigger'](_0x4e2c3c,_0x5356c9,this);

});

},'triggerHandler':function(_0x25c7e2,_0x366e78){
var _0x55d571=this[0x0];
if(_0x55d571)return _0x479666['event']['trigger'](_0x25c7e2,_0x366e78,_0x55d571,!0x0);

}
}),_0x479666['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3bf2ed,_0x53012a){
_0x479666['fn'][_0x53012a]=function(_0x507bae,_0x1e2937){
return 0x0<arguments['length']?this['on'](_0x53012a,null,_0x507bae,_0x1e2937):this['trigger'](_0x53012a);

};

}),_0x479666['fn']['extend']({
'hover':function(_0x5b14a7,_0x3dfcb7){
return this['mouseenter'](_0x5b14a7)['mouseleave'](_0x3dfcb7||_0x5b14a7);

}
}),_0x445477['focusin']='onfocusin'in _0x5f2aef,_0x445477['focusin']||_0x479666['each']({
'focus':'focusin','blur':'focusout'
},function(_0x43b4e1,_0x14b4f0){
var _0x26085b=function(_0x3b198a){
_0x479666['event']['simulate'](_0x14b4f0,_0x3b198a['target'],_0x479666['event']['fix'](_0x3b198a));

};
_0x479666['event']['special'][_0x14b4f0]={
'setup':function(){
var _0x4aee0d=this['ownerDocument']||this,_0x16cbd4=_0x1e3570['access'](_0x4aee0d,_0x14b4f0);
_0x16cbd4||_0x4aee0d['addEventListener'](_0x43b4e1,_0x26085b,!0x0),_0x1e3570['access'](_0x4aee0d,_0x14b4f0,(_0x16cbd4||0x0)+0x1);

},'teardown':function(){
var _0x5457ee=this['ownerDocument']||this,_0x54c76f=_0x1e3570['access'](_0x5457ee,_0x14b4f0)-0x1;
_0x54c76f?_0x1e3570['access'](_0x5457ee,_0x14b4f0,_0x54c76f):(_0x5457ee['removeEventListener'](_0x43b4e1,_0x26085b,!0x0),_0x1e3570['remove'](_0x5457ee,_0x14b4f0));

}
};

});
var _0xca6077=_0x5f2aef['location'],_0x4e2038=_0x479666['now'](),_0x1a3240=/\?/;
_0x479666['parseXML']=function(_0x1d961f){
var _0x4ae938;
if(!_0x1d961f||'string'!=typeof _0x1d961f)return null;
try{
_0x4ae938=new _0x5f2aef['DOMParser']()['parseFromString'](_0x1d961f,'text/xml');

}catch(_0x10dd5b){
_0x4ae938=void 0x0;

}return _0x4ae938&&!_0x4ae938['getElementsByTagName']('parsererror')['length']||_0x479666['error']('Invalid\x20XML:\x20'+_0x1d961f),_0x4ae938;

};
var _0x1bc3e1=/\[\]$/,_0x54c4eb=/\r?\n/g,_0x212a6e=/^(?:submit|button|image|reset|file)$/i,_0x150213=/^(?:input|select|textarea|keygen)/i;
_0x479666['param']=function(_0x4b987b,_0x54114b){
var _0x58b908,_0x5822d4=[],_0xe11423=function(_0x163dc5,_0x3f0354){
var _0x3a1b9e=_0x479666['isFunction'](_0x3f0354)?_0x3f0354():_0x3f0354;
_0x5822d4[_0x5822d4['length']]=encodeURIComponent(_0x163dc5)+'='+encodeURIComponent(null==_0x3a1b9e?'':_0x3a1b9e);

};
if(Array['isArray'](_0x4b987b)||_0x4b987b['jquery']&&!_0x479666['isPlainObject'](_0x4b987b))_0x479666['each'](_0x4b987b,function(){
_0xe11423(this['name'],this['value']);

});
else{
for(_0x58b908 in _0x4b987b)_0x172bcb(_0x58b908,_0x4b987b[_0x58b908],_0x54114b,_0xe11423);

}return _0x5822d4['join']('&');

},_0x479666['fn']['extend']({
'serialize':function(){
return _0x479666['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x3e920b=_0x479666['prop'](this,'elements');
return _0x3e920b?_0x479666['makeArray'](_0x3e920b):this;

})['filter'](function(){
var _0x5b6f72=this['type'];
return this['name']&&!_0x479666(this)['is'](':disabled')&&_0x150213['test'](this['nodeName'])&&!_0x212a6e['test'](_0x5b6f72)&&(this['checked']||!_0x39120a['test'](_0x5b6f72));

})['map'](function(_0x227e52,_0x16fb4d){
var _0x36b518=_0x479666(this)['val']();
return null==_0x36b518?null:Array['isArray'](_0x36b518)?_0x479666['map'](_0x36b518,function(_0x5e7910){
return{
'name':_0x16fb4d['name'],'value':_0x5e7910['replace'](_0x54c4eb,'\x0d\x0a')
};

}):{
'name':_0x16fb4d['name'],'value':_0x36b518['replace'](_0x54c4eb,'\x0d\x0a')
};

})['get']();

}
});
var _0x48e1b7=/%20/g,_0x550e94=/#.*$/,_0x5a81bd=/([?&])_=[^&]*/,_0x5f3d52=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0xe92eb=/^(?:GET|HEAD)$/,_0x20de5d=/^\/\//,_0x253ca5={

},_0x57ac2f={

},_0x59f8b5='*/'['concat']('*'),_0x4fe016=_0x47ff31['createElement']('a');
_0x4fe016['href']=_0xca6077['href'],_0x479666['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xca6077['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xca6077['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x59f8b5,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x479666['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x53f4fc,_0x1745fa){
return _0x1745fa?_0x45feaa(_0x45feaa(_0x53f4fc,_0x479666['ajaxSettings']),_0x1745fa):_0x45feaa(_0x479666['ajaxSettings'],_0x53f4fc);

},'ajaxPrefilter':_0x252cec(_0x253ca5),'ajaxTransport':_0x252cec(_0x57ac2f),'ajax':function(_0x47fbc7,_0x91f74f){
function _0x576eed(_0x2f45a5,_0x5bbc20,_0x21b5b6,_0x428480){
var _0x28da2d,_0x2593bc,_0x4b8679,_0xf598d7,_0x139952=_0x5bbc20;
if(!_0x4b7245){
_0x4b7245=!0x0,_0x591e0b&&_0x5f2aef['clearTimeout'](_0x591e0b),_0x340e5f=void 0x0,_0x339e05=_0x428480||'',_0x5102cd['readyState']=0x0<_0x2f45a5?0x4:0x0,_0x428480=0xc8<=_0x2f45a5&&0x12c>_0x2f45a5||0x130===_0x2f45a5;
if(_0x21b5b6){
_0x4b8679=_0x4fac4e;
for(var _0x3cef69=_0x5102cd,_0x235e18,_0x55914d,_0x50e89c,_0x2aef5e,_0x44832b=_0x4b8679['contents'],_0x46ba49=_0x4b8679['dataTypes'];
'*'===_0x46ba49[0x0];
)_0x46ba49['shift'](),void 0x0===_0x235e18&&(_0x235e18=_0x4b8679['mimeType']||_0x3cef69['getResponseHeader']('Content-Type'));
if(_0x235e18){
for(_0x55914d in _0x44832b)if(_0x44832b[_0x55914d]&&_0x44832b[_0x55914d]['test'](_0x235e18)){
_0x46ba49['unshift'](_0x55914d);
break;

}
}if(_0x46ba49[0x0]in _0x21b5b6)_0x50e89c=_0x46ba49[0x0];
else{
for(_0x55914d in _0x21b5b6){
if(!_0x46ba49[0x0]||_0x4b8679['converters'][_0x55914d+'\x20'+_0x46ba49[0x0]]){
_0x50e89c=_0x55914d;
break;

}_0x2aef5e||(_0x2aef5e=_0x55914d);

}_0x50e89c=_0x50e89c||_0x2aef5e;

}_0x4b8679=_0x21b5b6=_0x50e89c?(_0x50e89c!==_0x46ba49[0x0]&&_0x46ba49['unshift'](_0x50e89c),_0x21b5b6[_0x50e89c]):void 0x0;

}var _0x412a03;
_0x168077:{
_0x21b5b6=_0x4fac4e,_0x235e18=_0x4b8679,_0x55914d=_0x5102cd,_0x50e89c=_0x428480;
var _0x983939,_0x29dbb4,_0x5219da;
_0x4b8679={

},_0x3cef69=_0x21b5b6['dataTypes']['slice']();
if(_0x3cef69[0x1]){
for(_0x983939 in _0x21b5b6['converters'])_0x4b8679[_0x983939['toLowerCase']()]=_0x21b5b6['converters'][_0x983939];

}for(_0x2aef5e=_0x3cef69['shift']();
_0x2aef5e;
)if(_0x21b5b6['responseFields'][_0x2aef5e]&&(_0x55914d[_0x21b5b6['responseFields'][_0x2aef5e]]=_0x235e18),!_0x5219da&&_0x50e89c&&_0x21b5b6['dataFilter']&&(_0x235e18=_0x21b5b6['dataFilter'](_0x235e18,_0x21b5b6['dataType'])),_0x5219da=_0x2aef5e,_0x2aef5e=_0x3cef69['shift']()){
if('*'===_0x2aef5e)_0x2aef5e=_0x5219da;
else{
if('*'!==_0x5219da&&_0x5219da!==_0x2aef5e){
if(_0x983939=_0x4b8679[_0x5219da+'\x20'+_0x2aef5e]||_0x4b8679['*\x20'+_0x2aef5e],!_0x983939){
for(_0x412a03 in _0x4b8679)if(_0x29dbb4=_0x412a03['split']('\x20'),_0x29dbb4[0x1]===_0x2aef5e&&(_0x983939=_0x4b8679[_0x5219da+'\x20'+_0x29dbb4[0x0]]||_0x4b8679['*\x20'+_0x29dbb4[0x0]])){
!0x0===_0x983939?_0x983939=_0x4b8679[_0x412a03]:!0x0!==_0x4b8679[_0x412a03]&&(_0x2aef5e=_0x29dbb4[0x0],_0x3cef69['unshift'](_0x29dbb4[0x1]));
break;

}
}if(!0x0!==_0x983939){
if(_0x983939&&_0x21b5b6['throws'])_0x235e18=_0x983939(_0x235e18);
else try{
_0x235e18=_0x983939(_0x235e18);

}catch(_0x58f815){
_0x412a03={
'state':'parsererror','error':_0x983939?_0x58f815:'No\x20conversion\x20from\x20'+_0x5219da+'\x20to\x20'+_0x2aef5e
};
break _0x168077;

}
}
}
}
}_0x412a03={
'state':'success','data':_0x235e18
};

}_0x4b8679=_0x412a03,_0x428480?(_0x4fac4e['ifModified']&&(_0xf598d7=_0x5102cd['getResponseHeader']('Last-Modified'),_0xf598d7&&(_0x479666['lastModified'][_0x466db1]=_0xf598d7),_0xf598d7=_0x5102cd['getResponseHeader']('etag'),_0xf598d7&&(_0x479666['etag'][_0x466db1]=_0xf598d7)),0xcc===_0x2f45a5||'HEAD'===_0x4fac4e['type']?_0x139952='nocontent':0x130===_0x2f45a5?_0x139952='notmodified':(_0x139952=_0x4b8679['state'],_0x28da2d=_0x4b8679['data'],_0x2593bc=_0x4b8679['error'],_0x428480=!_0x2593bc)):(_0x2593bc=_0x139952,!_0x2f45a5&&_0x139952||(_0x139952='error',0x0>_0x2f45a5&&(_0x2f45a5=0x0))),_0x5102cd['status']=_0x2f45a5,_0x5102cd['statusText']=(_0x5bbc20||_0x139952)+'',_0x428480?_0x1d0264['resolveWith'](_0xa55c3b,[_0x28da2d,_0x139952,_0x5102cd]):_0x1d0264['rejectWith'](_0xa55c3b,[_0x5102cd,_0x139952,_0x2593bc]),_0x5102cd['statusCode'](_0x2dcf48),_0x2dcf48=void 0x0,_0x56dcc9&&_0x12f167['trigger'](_0x428480?'ajaxSuccess':'ajaxError',[_0x5102cd,_0x4fac4e,_0x428480?_0x28da2d:_0x2593bc]),_0x49c57c['fireWith'](_0xa55c3b,[_0x5102cd,_0x139952]),_0x56dcc9&&(_0x12f167['trigger']('ajaxComplete',[_0x5102cd,_0x4fac4e]),--_0x479666['active']||_0x479666['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x47fbc7&&(_0x91f74f=_0x47fbc7,_0x47fbc7=void 0x0),_0x91f74f=_0x91f74f||{

};
var _0x340e5f,_0x466db1,_0x339e05,_0x5b1b2a,_0x591e0b,_0x2645d7,_0x4b7245,_0x56dcc9,_0x193c1b,_0x248b3c,_0x4fac4e=_0x479666['ajaxSetup']({

},_0x91f74f),_0xa55c3b=_0x4fac4e['context']||_0x4fac4e,_0x12f167=_0x4fac4e['context']&&(_0xa55c3b['nodeType']||_0xa55c3b['jquery'])?_0x479666(_0xa55c3b):_0x479666['event'],_0x1d0264=_0x479666['Deferred'](),_0x49c57c=_0x479666['Callbacks']('once\x20memory'),_0x2dcf48=_0x4fac4e['statusCode']||{

},_0x193d09={

},_0x882744={

},_0x32abbd='canceled',_0x5102cd={
'readyState':0x0,'getResponseHeader':function(_0x949f7d){
var _0x36510f;
if(_0x4b7245){
if(!_0x5b1b2a){
for(_0x5b1b2a={

};
_0x36510f=_0x5f3d52['exec'](_0x339e05);
)_0x5b1b2a[_0x36510f[0x1]['toLowerCase']()]=_0x36510f[0x2];

}_0x36510f=_0x5b1b2a[_0x949f7d['toLowerCase']()];

}return null==_0x36510f?null:_0x36510f;

},'getAllResponseHeaders':function(){
return _0x4b7245?_0x339e05:null;

},'setRequestHeader':function(_0x1ced3e,_0x288f7c){
return null==_0x4b7245&&(_0x1ced3e=_0x882744[_0x1ced3e['toLowerCase']()]=_0x882744[_0x1ced3e['toLowerCase']()]||_0x1ced3e,_0x193d09[_0x1ced3e]=_0x288f7c),this;

},'overrideMimeType':function(_0x5bad4a){
return null==_0x4b7245&&(_0x4fac4e['mimeType']=_0x5bad4a),this;

},'statusCode':function(_0x12f4ae){
var _0x43bc35;
if(_0x12f4ae){
if(_0x4b7245)_0x5102cd['always'](_0x12f4ae[_0x5102cd['status']]);
else{
for(_0x43bc35 in _0x12f4ae)_0x2dcf48[_0x43bc35]=[_0x2dcf48[_0x43bc35],_0x12f4ae[_0x43bc35]];

}
}return this;

},'abort':function(_0x5871db){
return _0x5871db=_0x5871db||_0x32abbd,(_0x340e5f&&_0x340e5f['abort'](_0x5871db),_0x576eed(0x0,_0x5871db),this);

}
};
if(_0x1d0264['promise'](_0x5102cd),_0x4fac4e['url']=((_0x47fbc7||_0x4fac4e['url']||_0xca6077['href'])+'')['replace'](_0x20de5d,_0xca6077['protocol']+'//'),_0x4fac4e['type']=_0x91f74f['method']||_0x91f74f['type']||_0x4fac4e['method']||_0x4fac4e['type'],_0x4fac4e['dataTypes']=(_0x4fac4e['dataType']||'*')['toLowerCase']()['match'](_0x30ff05)||[''],null==_0x4fac4e['crossDomain']){
_0x2645d7=_0x47ff31['createElement']('a');
try{
_0x2645d7['href']=_0x4fac4e['url'],_0x2645d7['href']=_0x2645d7['href'],_0x4fac4e['crossDomain']=_0x4fe016['protocol']+'//'+_0x4fe016['host']!=_0x2645d7['protocol']+'//'+_0x2645d7['host'];

}catch(_0x3a512a){
_0x4fac4e['crossDomain']=!0x0;

}
}if(_0x4fac4e['data']&&_0x4fac4e['processData']&&'string'!=typeof _0x4fac4e['data']&&(_0x4fac4e['data']=_0x479666['param'](_0x4fac4e['data'],_0x4fac4e['traditional'])),_0x1e34b5(_0x253ca5,_0x4fac4e,_0x91f74f,_0x5102cd),_0x4b7245)return _0x5102cd;
(_0x56dcc9=_0x479666['event']&&_0x4fac4e['global'])&&0x0===_0x479666['active']++&&_0x479666['event']['trigger']('ajaxStart'),_0x4fac4e['type']=_0x4fac4e['type']['toUpperCase'](),_0x4fac4e['hasContent']=!_0xe92eb['test'](_0x4fac4e['type']),_0x466db1=_0x4fac4e['url']['replace'](_0x550e94,''),_0x4fac4e['hasContent']?_0x4fac4e['data']&&_0x4fac4e['processData']&&0x0===(_0x4fac4e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x4fac4e['data']=_0x4fac4e['data']['replace'](_0x48e1b7,'+')):(_0x248b3c=_0x4fac4e['url']['slice'](_0x466db1['length']),_0x4fac4e['data']&&(_0x466db1+=(_0x1a3240['test'](_0x466db1)?'&':'?')+_0x4fac4e['data'],delete _0x4fac4e['data']),!0x1===_0x4fac4e['cache']&&(_0x466db1=_0x466db1['replace'](_0x5a81bd,'$1'),_0x248b3c=(_0x1a3240['test'](_0x466db1)?'&':'?')+'_='+_0x4e2038++ +_0x248b3c),_0x4fac4e['url']=_0x466db1+_0x248b3c),_0x4fac4e['ifModified']&&(_0x479666['lastModified'][_0x466db1]&&_0x5102cd['setRequestHeader']('If-Modified-Since',_0x479666['lastModified'][_0x466db1]),_0x479666['etag'][_0x466db1]&&_0x5102cd['setRequestHeader']('If-None-Match',_0x479666['etag'][_0x466db1])),(_0x4fac4e['data']&&_0x4fac4e['hasContent']&&!0x1!==_0x4fac4e['contentType']||_0x91f74f['contentType'])&&_0x5102cd['setRequestHeader']('Content-Type',_0x4fac4e['contentType']),_0x5102cd['setRequestHeader']('Accept',_0x4fac4e['dataTypes'][0x0]&&_0x4fac4e['accepts'][_0x4fac4e['dataTypes'][0x0]]?_0x4fac4e['accepts'][_0x4fac4e['dataTypes'][0x0]]+('*'!==_0x4fac4e['dataTypes'][0x0]?',\x20'+_0x59f8b5+';
\x20q=0.01':''):_0x4fac4e['accepts']['*']);
for(_0x193c1b in _0x4fac4e['headers'])_0x5102cd['setRequestHeader'](_0x193c1b,_0x4fac4e['headers'][_0x193c1b]);
if(_0x4fac4e['beforeSend']&&(!0x1===_0x4fac4e['beforeSend']['call'](_0xa55c3b,_0x5102cd,_0x4fac4e)||_0x4b7245))return _0x5102cd['abort']();
if(_0x32abbd='abort',_0x49c57c['add'](_0x4fac4e['complete']),_0x5102cd['done'](_0x4fac4e['success']),_0x5102cd['fail'](_0x4fac4e['error']),_0x340e5f=_0x1e34b5(_0x57ac2f,_0x4fac4e,_0x91f74f,_0x5102cd)){
if(_0x5102cd['readyState']=0x1,_0x56dcc9&&_0x12f167['trigger']('ajaxSend',[_0x5102cd,_0x4fac4e]),_0x4b7245)return _0x5102cd;
_0x4fac4e['async']&&0x0<_0x4fac4e['timeout']&&(_0x591e0b=_0x5f2aef['setTimeout'](function(){
_0x5102cd['abort']('timeout');

},_0x4fac4e['timeout']));
try{
_0x4b7245=!0x1,_0x340e5f['send'](_0x193d09,_0x576eed);

}catch(_0x547ea7){
if(_0x4b7245)throw _0x547ea7;
_0x576eed(-0x1,_0x547ea7);

}
}else _0x576eed(-0x1,'No\x20Transport');
return _0x5102cd;

},'getJSON':function(_0x5c8f48,_0x5d75d5,_0x4c9a90){
return _0x479666['get'](_0x5c8f48,_0x5d75d5,_0x4c9a90,'json');

},'getScript':function(_0x4eb46d,_0x519439){
return _0x479666['get'](_0x4eb46d,void 0x0,_0x519439,'script');

}
}),_0x479666['each'](['get','post'],function(_0x41cca3,_0x127569){
_0x479666[_0x127569]=function(_0x4d02f2,_0x46c8a5,_0x3bd3f9,_0xf18459){
return _0x479666['isFunction'](_0x46c8a5)&&(_0xf18459=_0xf18459||_0x3bd3f9,_0x3bd3f9=_0x46c8a5,_0x46c8a5=void 0x0),_0x479666['ajax'](_0x479666['extend']({
'url':_0x4d02f2,'type':_0x127569,'dataType':_0xf18459,'data':_0x46c8a5,'success':_0x3bd3f9
},_0x479666['isPlainObject'](_0x4d02f2)&&_0x4d02f2));

};

}),_0x479666['_evalUrl']=function(_0x5ee4af){
return _0x479666['ajax']({
'url':_0x5ee4af,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x479666['fn']['extend']({
'wrapAll':function(_0x162c12){
var _0x28e6f9;
return this[0x0]&&(_0x479666['isFunction'](_0x162c12)&&(_0x162c12=_0x162c12['call'](this[0x0])),_0x28e6f9=_0x479666(_0x162c12,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x28e6f9['insertBefore'](this[0x0]),_0x28e6f9['map'](function(){
for(var _0x107e1b=this;
_0x107e1b['firstElementChild'];
)_0x107e1b=_0x107e1b['firstElementChild'];
return _0x107e1b;

})['append'](this)),this;

},'wrapInner':function(_0x40d208){
return _0x479666['isFunction'](_0x40d208)?this['each'](function(_0x439ff4){
_0x479666(this)['wrapInner'](_0x40d208['call'](this,_0x439ff4));

}):this['each'](function(){
var _0x37ce60=_0x479666(this),_0x276638=_0x37ce60['contents']();
_0x276638['length']?_0x276638['wrapAll'](_0x40d208):_0x37ce60['append'](_0x40d208);

});

},'wrap':function(_0x3c2d55){
var _0x3265db=_0x479666['isFunction'](_0x3c2d55);
return this['each'](function(_0xfca7f5){
_0x479666(this)['wrapAll'](_0x3265db?_0x3c2d55['call'](this,_0xfca7f5):_0x3c2d55);

});

},'unwrap':function(_0x2a4863){
return this['parent'](_0x2a4863)['not']('body')['each'](function(){
_0x479666(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x479666['expr']['pseudos']['hidden']=function(_0x25d130){
return!_0x479666['expr']['pseudos']['visible'](_0x25d130);

},_0x479666['expr']['pseudos']['visible']=function(_0x2d052a){
return!(!_0x2d052a['offsetWidth']&&!_0x2d052a['offsetHeight']&&!_0x2d052a['getClientRects']()['length']);

},_0x479666['ajaxSettings']['xhr']=function(){
try{
return new _0x5f2aef['XMLHttpRequest']();

}catch(_0x273628){

}
};
var _0x1eaa62={
'0':0xc8,0x4c7:0xcc
},_0x54f8bf=_0x479666['ajaxSettings']['xhr']();
_0x445477['cors']=!!_0x54f8bf&&'withCredentials'in _0x54f8bf,_0x445477['ajax']=_0x54f8bf=!!_0x54f8bf,_0x479666['ajaxTransport'](function(_0x67967a){
var _0x6b865c,_0x2ec88c;
if(_0x445477['cors']||_0x54f8bf&&!_0x67967a['crossDomain'])return{
'send':function(_0x2998ca,_0x131040){
var _0x543617,_0x111e3d=_0x67967a['xhr']();
if(_0x111e3d['open'](_0x67967a['type'],_0x67967a['url'],_0x67967a['async'],_0x67967a['username'],_0x67967a['password']),_0x67967a['xhrFields']){
for(_0x543617 in _0x67967a['xhrFields'])_0x111e3d[_0x543617]=_0x67967a['xhrFields'][_0x543617];

}_0x67967a['mimeType']&&_0x111e3d['overrideMimeType']&&_0x111e3d['overrideMimeType'](_0x67967a['mimeType']),_0x67967a['crossDomain']||_0x2998ca['X-Requested-With']||(_0x2998ca['X-Requested-With']='XMLHttpRequest');
for(_0x543617 in _0x2998ca)_0x111e3d['setRequestHeader'](_0x543617,_0x2998ca[_0x543617]);
_0x6b865c=function(_0x4c6462){
return function(){
_0x6b865c&&(_0x6b865c=_0x2ec88c=_0x111e3d['onload']=_0x111e3d['onerror']=_0x111e3d['onabort']=_0x111e3d['onreadystatechange']=null,'abort'===_0x4c6462?_0x111e3d['abort']():'error'===_0x4c6462?'number'!=typeof _0x111e3d['status']?_0x131040(0x0,'error'):_0x131040(_0x111e3d['status'],_0x111e3d['statusText']):_0x131040(_0x1eaa62[_0x111e3d['status']]||_0x111e3d['status'],_0x111e3d['statusText'],'text'!==(_0x111e3d['responseType']||'text')||'string'!=typeof _0x111e3d['responseText']?{
'binary':_0x111e3d['response']
}:{
'text':_0x111e3d['responseText']
},_0x111e3d['getAllResponseHeaders']()));

};

},_0x111e3d['onload']=_0x6b865c(),_0x2ec88c=_0x111e3d['onerror']=_0x6b865c('error'),void 0x0!==_0x111e3d['onabort']?_0x111e3d['onabort']=_0x2ec88c:_0x111e3d['onreadystatechange']=function(){
0x4===_0x111e3d['readyState']&&_0x5f2aef['setTimeout'](function(){
_0x6b865c&&_0x2ec88c();

});

},_0x6b865c=_0x6b865c('abort');
try{
_0x111e3d['send'](_0x67967a['hasContent']&&_0x67967a['data']||null);

}catch(_0x570da1){
if(_0x6b865c)throw _0x570da1;

}
},'abort':function(){
_0x6b865c&&_0x6b865c();

}
};

}),_0x479666['ajaxPrefilter'](function(_0x8333c4){
_0x8333c4['crossDomain']&&(_0x8333c4['contents']['script']=!0x1);

}),_0x479666['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x5ee31e){
return _0x479666['globalEval'](_0x5ee31e),_0x5ee31e;

}
}
}),_0x479666['ajaxPrefilter']('script',function(_0x293751){
void 0x0===_0x293751['cache']&&(_0x293751['cache']=!0x1),_0x293751['crossDomain']&&(_0x293751['type']='GET');

}),_0x479666['ajaxTransport']('script',function(_0x1eb4bf){
if(_0x1eb4bf['crossDomain']){
var _0x5e5d07,_0x3280f4;
return{
'send':function(_0x5b291b,_0x146c97){
_0x5e5d07=_0x479666('<script>')['prop']({
'charset':_0x1eb4bf['scriptCharset'],'src':_0x1eb4bf['url']
})['on']('load\x20error',_0x3280f4=function(_0x44b686){
_0x5e5d07['remove'](),_0x3280f4=null,_0x44b686&&_0x146c97('error'===_0x44b686['type']?0x194:0xc8,_0x44b686['type']);

}),_0x47ff31['head']['appendChild'](_0x5e5d07[0x0]);

},'abort':function(){
_0x3280f4&&_0x3280f4();

}
};

}
});
var _0x2d3390=[],_0x476054=/(=)\?(?=&|$)|\?\?/;
_0x479666['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x56d9af=_0x2d3390['pop']()||_0x479666['expando']+'_'+_0x4e2038++;
return this[_0x56d9af]=!0x0,_0x56d9af;

}
}),_0x479666['ajaxPrefilter']('json\x20jsonp',function(_0x1852c9,_0x408be8,_0x140f48){
var _0x2ceb85,_0x4a9b09,_0xe5bd02,_0x5cc591=!0x1!==_0x1852c9['jsonp']&&(_0x476054['test'](_0x1852c9['url'])?'url':'string'==typeof _0x1852c9['data']&&0x0===(_0x1852c9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x476054['test'](_0x1852c9['data'])&&'data');
if(_0x5cc591||'jsonp'===_0x1852c9['dataTypes'][0x0])return _0x2ceb85=_0x1852c9['jsonpCallback']=_0x479666['isFunction'](_0x1852c9['jsonpCallback'])?_0x1852c9['jsonpCallback']():_0x1852c9['jsonpCallback'],_0x5cc591?_0x1852c9[_0x5cc591]=_0x1852c9[_0x5cc591]['replace'](_0x476054,'$1'+_0x2ceb85):!0x1!==_0x1852c9['jsonp']&&(_0x1852c9['url']+=(_0x1a3240['test'](_0x1852c9['url'])?'&':'?')+_0x1852c9['jsonp']+'='+_0x2ceb85),_0x1852c9['converters']['script\x20json']=function(){
return _0xe5bd02||_0x479666['error'](_0x2ceb85+'\x20was\x20not\x20called'),_0xe5bd02[0x0];

},_0x1852c9['dataTypes'][0x0]='json',_0x4a9b09=_0x5f2aef[_0x2ceb85],_0x5f2aef[_0x2ceb85]=function(){
_0xe5bd02=arguments;

},_0x140f48['always'](function(){
void 0x0===_0x4a9b09?_0x479666(_0x5f2aef)['removeProp'](_0x2ceb85):_0x5f2aef[_0x2ceb85]=_0x4a9b09,_0x1852c9[_0x2ceb85]&&(_0x1852c9['jsonpCallback']=_0x408be8['jsonpCallback'],_0x2d3390['push'](_0x2ceb85)),_0xe5bd02&&_0x479666['isFunction'](_0x4a9b09)&&_0x4a9b09(_0xe5bd02[0x0]),_0xe5bd02=_0x4a9b09=void 0x0;

}),'script';

});
var _0x5abac3=_0x445477,_0x5b18e6,_0x2ff5f5=_0x47ff31['implementation']['createHTMLDocument']('')['body'];
_0x5b18e6=(_0x2ff5f5['innerHTML']='<form></form><form></form>',0x2===_0x2ff5f5['childNodes']['length']),_0x5abac3['createHTMLDocument']=_0x5b18e6,_0x479666['parseHTML']=function(_0x563a6b,_0xcb5bc7,_0x4f3398){
if('string'!=typeof _0x563a6b)return[];
'boolean'==typeof _0xcb5bc7&&(_0x4f3398=_0xcb5bc7,_0xcb5bc7=!0x1);
var _0x3c2e3b,_0x1dfce5,_0x424c1c;
return _0xcb5bc7||(_0x445477['createHTMLDocument']?(_0xcb5bc7=_0x47ff31['implementation']['createHTMLDocument'](''),_0x3c2e3b=_0xcb5bc7['createElement']('base'),_0x3c2e3b['href']=_0x47ff31['location']['href'],_0xcb5bc7['head']['appendChild'](_0x3c2e3b)):_0xcb5bc7=_0x47ff31),_0x1dfce5=_0x49042f['exec'](_0x563a6b),_0x424c1c=!_0x4f3398&&[],_0x1dfce5?[_0xcb5bc7['createElement'](_0x1dfce5[0x1])]:(_0x1dfce5=_0x468a4e([_0x563a6b],_0xcb5bc7,_0x424c1c),_0x424c1c&&_0x424c1c['length']&&_0x479666(_0x424c1c)['remove'](),_0x479666['merge']([],_0x1dfce5['childNodes']));

},_0x479666['fn']['load']=function(_0x3264e2,_0x247548,_0x49f98a){
var _0x580fa0,_0x1d7324,_0x5584bb,_0x560bae=this,_0x182272=_0x3264e2['indexOf']('\x20');
return-0x1<_0x182272&&(_0x580fa0=_0x4cb6c3(_0x3264e2['slice'](_0x182272)),_0x3264e2=_0x3264e2['slice'](0x0,_0x182272)),_0x479666['isFunction'](_0x247548)?(_0x49f98a=_0x247548,_0x247548=void 0x0):_0x247548&&'object'==typeof _0x247548&&(_0x1d7324='POST'),0x0<_0x560bae['length']&&_0x479666['ajax']({
'url':_0x3264e2,'type':_0x1d7324||'GET','dataType':'html','data':_0x247548
})['done'](function(_0xa22099){
_0x5584bb=arguments,_0x560bae['html'](_0x580fa0?_0x479666('<div>')['append'](_0x479666['parseHTML'](_0xa22099))['find'](_0x580fa0):_0xa22099);

})['always'](_0x49f98a&&function(_0x3127b6,_0x366052){
_0x560bae['each'](function(){
_0x49f98a['apply'](this,_0x5584bb||[_0x3127b6['responseText'],_0x366052,_0x3127b6]);

});

}),this;

},_0x479666['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0xc39012,_0xbc37f1){
_0x479666['fn'][_0xbc37f1]=function(_0x4035eb){
return this['on'](_0xbc37f1,_0x4035eb);

};

}),_0x479666['expr']['pseudos']['animated']=function(_0x3f4110){
return _0x479666['grep'](_0x479666['timers'],function(_0xc4f0b4){
return _0x3f4110===_0xc4f0b4['elem'];

})['length'];

},_0x479666['offset']={
'setOffset':function(_0x2813eb,_0x3dd569,_0x53788c){
var _0xa9031,_0x7e8347,_0x285035,_0x2ad984,_0x56b2f0,_0x513175,_0x24c877=_0x479666['css'](_0x2813eb,'position'),_0x1e704e=_0x479666(_0x2813eb),_0xb253f8={

};
'static'===_0x24c877&&(_0x2813eb['style']['position']='relative'),_0x56b2f0=_0x1e704e['offset'](),_0x285035=_0x479666['css'](_0x2813eb,'top'),_0x513175=_0x479666['css'](_0x2813eb,'left'),('absolute'===_0x24c877||'fixed'===_0x24c877)&&-0x1<(_0x285035+_0x513175)['indexOf']('auto')?(_0xa9031=_0x1e704e['position'](),_0x2ad984=_0xa9031['top'],_0x7e8347=_0xa9031['left']):(_0x2ad984=parseFloat(_0x285035)||0x0,_0x7e8347=parseFloat(_0x513175)||0x0),_0x479666['isFunction'](_0x3dd569)&&(_0x3dd569=_0x3dd569['call'](_0x2813eb,_0x53788c,_0x479666['extend']({

},_0x56b2f0))),null!=_0x3dd569['top']&&(_0xb253f8['top']=_0x3dd569['top']-_0x56b2f0['top']+_0x2ad984),null!=_0x3dd569['left']&&(_0xb253f8['left']=_0x3dd569['left']-_0x56b2f0['left']+_0x7e8347),'using'in _0x3dd569?_0x3dd569['using']['call'](_0x2813eb,_0xb253f8):_0x1e704e['css'](_0xb253f8);

}
},_0x479666['fn']['extend']({
'offset':function(_0x3e63fe){
if(arguments['length'])return void 0x0===_0x3e63fe?this:this['each'](function(_0x3fb767){
_0x479666['offset']['setOffset'](this,_0x3e63fe,_0x3fb767);

});
var _0x21d8e1,_0x54320f,_0x1c2c7e,_0x3f1793,_0x46a20e=this[0x0];
if(_0x46a20e)return _0x46a20e['getClientRects']()['length']?(_0x1c2c7e=_0x46a20e['getBoundingClientRect'](),_0x21d8e1=_0x46a20e['ownerDocument'],_0x54320f=_0x21d8e1['documentElement'],_0x3f1793=_0x21d8e1['defaultView'],{
'top':_0x1c2c7e['top']+_0x3f1793['pageYOffset']-_0x54320f['clientTop'],'left':_0x1c2c7e['left']+_0x3f1793['pageXOffset']-_0x54320f['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3e3022,_0x59445c,_0x492787=this[0x0],_0x26d4cb={
'top':0x0,'left':0x0
};
return'fixed'===_0x479666['css'](_0x492787,'position')?_0x59445c=_0x492787['getBoundingClientRect']():(_0x3e3022=this['offsetParent'](),_0x59445c=this['offset'](),_0x2f9cda(_0x3e3022[0x0],'html')||(_0x26d4cb=_0x3e3022['offset']()),_0x26d4cb={
'top':_0x26d4cb['top']+_0x479666['css'](_0x3e3022[0x0],'borderTopWidth',!0x0),'left':_0x26d4cb['left']+_0x479666['css'](_0x3e3022[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x59445c['top']-_0x26d4cb['top']-_0x479666['css'](_0x492787,'marginTop',!0x0),'left':_0x59445c['left']-_0x26d4cb['left']-_0x479666['css'](_0x492787,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5c4ee9=this['offsetParent'];
_0x5c4ee9&&'static'===_0x479666['css'](_0x5c4ee9,'position');
)_0x5c4ee9=_0x5c4ee9['offsetParent'];
return _0x5c4ee9||_0x39678c;

});

}
}),_0x479666['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x46b2d7,_0x4fcb46){
var _0x471b4b='pageYOffset'===_0x4fcb46;
_0x479666['fn'][_0x46b2d7]=function(_0x2fb91a){
return _0x530f25(this,function(_0x5a7bd7,_0x4d2732,_0x2e614f){
var _0x1432ab;
return _0x479666['isWindow'](_0x5a7bd7)?_0x1432ab=_0x5a7bd7:0x9===_0x5a7bd7['nodeType']&&(_0x1432ab=_0x5a7bd7['defaultView']),void 0x0===_0x2e614f?_0x1432ab?_0x1432ab[_0x4fcb46]:_0x5a7bd7[_0x4d2732]:void(_0x1432ab?_0x1432ab['scrollTo'](_0x471b4b?_0x1432ab['pageXOffset']:_0x2e614f,_0x471b4b?_0x2e614f:_0x1432ab['pageYOffset']):_0x5a7bd7[_0x4d2732]=_0x2e614f);

},_0x46b2d7,_0x2fb91a,arguments['length']);

};

}),_0x479666['each'](['top','left'],function(_0x213f7e,_0x325b3c){
_0x479666['cssHooks'][_0x325b3c]=_0x57667a(_0x445477['pixelPosition'],function(_0x575b4a,_0x47b1c4){
if(_0x47b1c4)return _0x47b1c4=_0x8785a8(_0x575b4a,_0x325b3c),_0x5f03a5['test'](_0x47b1c4)?_0x479666(_0x575b4a)['position']()[_0x325b3c]+'px':_0x47b1c4;

});

}),_0x479666['each']({
'Height':'height','Width':'width'
},function(_0x2e84c8,_0x3a4808){
_0x479666['each']({
'padding':'inner'+_0x2e84c8,'content':_0x3a4808,'':'outer'+_0x2e84c8
},function(_0x37edb0,_0x566924){
_0x479666['fn'][_0x566924]=function(_0x568c8c,_0x1ce5a7){
var _0x468690=arguments['length']&&(_0x37edb0||'boolean'!=typeof _0x568c8c),_0x6ab87b=_0x37edb0||(!0x0===_0x568c8c||!0x0===_0x1ce5a7?'margin':'border');
return _0x530f25(this,function(_0x329f2b,_0x35abd5,_0x1f1e3b){
var _0x5d5517;
return _0x479666['isWindow'](_0x329f2b)?0x0===_0x566924['indexOf']('outer')?_0x329f2b['inner'+_0x2e84c8]:_0x329f2b['document']['documentElement']['client'+_0x2e84c8]:0x9===_0x329f2b['nodeType']?(_0x5d5517=_0x329f2b['documentElement'],Math['max'](_0x329f2b['body']['scroll'+_0x2e84c8],_0x5d5517['scroll'+_0x2e84c8],_0x329f2b['body']['offset'+_0x2e84c8],_0x5d5517['offset'+_0x2e84c8],_0x5d5517['client'+_0x2e84c8])):void 0x0===_0x1f1e3b?_0x479666['css'](_0x329f2b,_0x35abd5,_0x6ab87b):_0x479666['style'](_0x329f2b,_0x35abd5,_0x1f1e3b,_0x6ab87b);

},_0x3a4808,_0x468690?_0x568c8c:void 0x0,_0x468690);

};

});

}),_0x479666['fn']['extend']({
'bind':function(_0x101b81,_0x3520d6,_0x290112){
return this['on'](_0x101b81,null,_0x3520d6,_0x290112);

},'unbind':function(_0x4a13c5,_0x211829){
return this['off'](_0x4a13c5,null,_0x211829);

},'delegate':function(_0x1626ce,_0x3881a7,_0x3579d0,_0x11bef1){
return this['on'](_0x3881a7,_0x1626ce,_0x3579d0,_0x11bef1);

},'undelegate':function(_0x4cb099,_0x34f4f7,_0x4ab4d8){
return 0x1===arguments['length']?this['off'](_0x4cb099,'**'):this['off'](_0x34f4f7,_0x4cb099||'**',_0x4ab4d8);

}
}),_0x479666['holdReady']=function(_0x23737c){
_0x23737c?_0x479666['readyWait']++:_0x479666['ready'](!0x0);

},_0x479666['isArray']=Array['isArray'],_0x479666['parseJSON']=JSON['parse'],_0x479666['nodeName']=_0x2f9cda,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x479666;

});
var _0x4e144b=_0x5f2aef['jQuery'],_0x58fada=_0x5f2aef['$'];
return _0x479666['noConflict']=function(_0x3b7a1d){
return _0x5f2aef['$']===_0x479666&&(_0x5f2aef['$']=_0x58fada),_0x3b7a1d&&_0x5f2aef['jQuery']===_0x479666&&(_0x5f2aef['jQuery']=_0x4e144b),_0x479666;

},_0x2807f8||(_0x5f2aef['jQuery']=_0x5f2aef['$']=_0x479666),_0x479666;

});
function getInternetExplorerVersion(){
var _0x85961e=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x85961e=parseFloat(RegExp['$1'])),_0x85961e;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3f2989){
for(var _0x217476=window['location']['search']['substring'](0x1)['split']('&'),_0x38e504=0x0;
_0x38e504<_0x217476['length'];
_0x38e504++){
var _0x3a24ab=_0x217476[_0x38e504]['match'](/([^=]+?)=(.+)/);
if(_0x3a24ab&&decodeURIComponent(_0x3a24ab[0x1])==_0x3f2989)return decodeURIComponent(_0x3a24ab[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x51ba36,_0x1d987f){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x1d987f||null,this['settings']={

};
for(var _0x3023eb in this['defaults'])this['settings'][_0x3023eb]=this['defaults'][_0x3023eb];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x51ba36)){
for(var _0x44ddfc in _0x51ba36)this['settings'][_0x44ddfc]=_0x51ba36[_0x44ddfc];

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
var _0x30439f=this,_0x39351c=this['settings'],_0x2beddd={

},_0x2cb4fd;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2beddd=jukebox['Manager']['features']);
if(!0x0===_0x2beddd['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x47614f=function(_0x9abc7d){
_0x30439f['__addToManager'](_0x9abc7d);

};
this['context']['addEventListener']('canplaythrough',_0x47614f,!0x0),window['setTimeout'](function(){
_0x30439f['context']['removeEventListener']('canplaythrough',_0x47614f,!0x0),_0x47614f('timeout');

},_0x39351c['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2cb4fd in this['HTML5API'])this[_0x2cb4fd]=this['HTML5API'][_0x2cb4fd];
0x1<_0x2beddd['channels']?!0x0===_0x39351c['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x39351c['spritemap'][_0x39351c['autoplay']]&&this['play'](_0x39351c['autoplay']):0x1===_0x2beddd['channels']&&void 0x0!==_0x39351c['spritemap'][_0x39351c['autoplay']]&&(this['backgroundMusic']=_0x39351c['spritemap'][_0x39351c['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x39351c['autoplay'])),0x1==_0x2beddd['channels']&&!0x0!==_0x39351c['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x30439f['isPlaying']&&(_0x30439f['pause'](),_0x30439f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x30439f['__wasAutoPaused']&&(_0x30439f['resume'](),delete _0x30439f['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x2beddd['flashaudio']){
for(_0x2cb4fd in this['FLASHAPI'])this[_0x2cb4fd]=this['FLASHAPI'][_0x2cb4fd];
_0x2beddd=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x39351c['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x2beddd),!0x0===_0x39351c['autoplay']?this['play'](0x0):_0x39351c['spritemap'][_0x39351c['autoplay']]&&this['play'](_0x39351c['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x232e61){
var _0x32be85,_0x2bc12e=this['settings']['flashMediaElement'],_0x4fcbe9,_0x3cc206={
'flashvars':_0x232e61['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x32be85=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x32be85);
var _0x5686bc=document['createElement']('object');
_0x5686bc['id']='jukebox-flashstream-'+this['id'],_0x5686bc['setAttribute']('type','application/x-shockwave-flash'),_0x5686bc['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x5686bc['setAttribute']('width','0'),_0x5686bc['setAttribute']('height','0'),_0x3cc206['movie']=_0x2bc12e+'?x='+(Date['now']?Date['now']():+new Date()),_0x3cc206['flashvars']=_0x232e61['join']('&amp;
');
for(_0x4fcbe9 in _0x3cc206)_0x232e61=document['createElement']('param'),_0x232e61['setAttribute']('name',_0x4fcbe9),_0x232e61['setAttribute']('value',_0x3cc206[_0x4fcbe9]),_0x5686bc['appendChild'](_0x232e61);
_0x32be85['outerHTML']=_0x5686bc['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x32be85=document['createElement']('embed'),_0x32be85['id']='jukebox-flashstream-'+this['id'],_0x32be85['setAttribute']('type','application/x-shockwave-flash'),_0x32be85['setAttribute']('width','100'),_0x32be85['setAttribute']('height','100'),_0x3cc206['play']=!0x1,_0x3cc206['loop']=!0x1,_0x3cc206['src']=_0x2bc12e+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x4fcbe9 in _0x3cc206)_0x32be85['setAttribute'](_0x4fcbe9,_0x3cc206[_0x4fcbe9]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x32be85),this['context']=_0x32be85;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3fd277=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3fd277,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3fd277-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x432a2d,_0x2e8345){
if(null!==this['isPlaying']&&!0x0!==_0x2e8345)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x432a2d,this['id']);
else{
var _0xd03af6=this['settings']['spritemap'],_0x3ed278;
if(void 0x0!==_0xd03af6[_0x432a2d])_0x3ed278=_0xd03af6[_0x432a2d]['start'];
else{
if('number'===typeof _0x432a2d){
_0x3ed278=_0x432a2d;
for(var _0x15a085 in _0xd03af6)if(_0x3ed278>=_0xd03af6[_0x15a085]['start']&&_0x3ed278<=_0xd03af6[_0x15a085]['end']){
_0x432a2d=_0x15a085;
break;

}
}
}void 0x0!==_0x3ed278&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xd03af6[_0x432a2d])&&(this['isPlaying']=this['settings']['spritemap'][_0x432a2d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3ed278));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x5c728d){
_0x5c728d='number'===typeof _0x5c728d?_0x5c728d:this['__lastPosition'];
if(null!==_0x5c728d)return this['play'](_0x5c728d),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x276a77){
return this['context']['volume']=_0x276a77,0.0001>Math['abs'](this['context']['volume']-_0x276a77)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x36267b){
try{
return this['context']['currentTime']=_0x36267b,!0x0;

}catch(_0x3bf1e0){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x33f284){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x33f284),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x5749ec){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x5749ec):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x1dda51){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x562e0c in this['defaults'])this['settings'][_0x562e0c]=this['defaults'][_0x562e0c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1dda51)){
for(var _0x95bd7b in _0x1dda51)this['settings'][_0x95bd7b]=_0x1dda51[_0x95bd7b];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4318a7=window['Audio']&&new Audio();
if(_0x4318a7&&_0x4318a7['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3cac6c=[{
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
}],_0x1ace11,_0x2be144,_0x7550bc=0x0,_0x1fa580=_0x3cac6c['length'];
_0x7550bc<_0x1fa580;
_0x7550bc++)if(_0x2be144=_0x3cac6c[_0x7550bc]['e'],_0x3cac6c[_0x7550bc]['m']['length']&&'object'===typeof _0x3cac6c[_0x7550bc]['m']){
for(var _0x434695=0x0,_0x4e4458=_0x3cac6c[_0x7550bc]['m']['length'];
_0x434695<_0x4e4458;
_0x434695++)if(_0x1ace11=_0x3cac6c[_0x7550bc]['m'][_0x434695],''!==_0x4318a7['canPlayType'](_0x1ace11)){
this['codecs'][_0x2be144]=_0x1ace11;
break;

}else this['codecs'][_0x2be144]||(this['codecs'][_0x2be144]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x4318a7['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x4318a7['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0xd9f61e){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4c6f49){
return this['__players']&&void 0x0!==this['__players'][_0x4c6f49]?this['__players'][_0x4c6f49]:null;

},'__getClone':function(_0x51d3c8,_0x25b5d2){
for(var _0x46bb1d in this['__clones']){
var _0xe95c92=this['__clones'][_0x46bb1d];
if(null===_0xe95c92['isPlaying']&&_0xe95c92['origin']===_0x51d3c8)return _0xe95c92;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x25b5d2)){
_0x46bb1d={

};
for(var _0x331ae3 in _0x25b5d2)_0x46bb1d[_0x331ae3]=_0x25b5d2[_0x331ae3];
return _0x46bb1d['autoplay']=!0x1,_0x331ae3=new jukebox['Player'](_0x46bb1d,_0x51d3c8),_0x331ae3['isClone']=!0x0,_0x331ae3['wasReady']=!0x1,this['__clones'][_0x331ae3['id']]=_0x331ae3;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x27ddc1=this['__queue'][0x0],_0x30e5ee=this['__getPlayerById'](_0x27ddc1['origin']);
if(null!==_0x30e5ee){
var _0x2a363f=this['__getClone'](_0x27ddc1['origin'],_0x30e5ee['settings']);
null!==_0x2a363f&&(!0x0===this['features']['volume']&&(_0x30e5ee=this['__players'][_0x27ddc1['origin']])&&_0x2a363f['setVolume'](_0x30e5ee['getVolume']()),this['add'](_0x2a363f),_0x2a363f['play'](_0x27ddc1['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x2a363f in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x27ddc1=this['__queue'][0x0],_0x30e5ee=this['__getPlayerById'](_0x27ddc1['origin']),null!==_0x30e5ee&&_0x30e5ee['play'](_0x27ddc1['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x27ddc1=this['__players'][_0x2a363f],_0x30e5ee=_0x27ddc1['getCurrentTime']()||0x0,_0x27ddc1['isPlaying']&&!0x1===_0x27ddc1['wasReady']?_0x27ddc1['wasReady']=_0x27ddc1['setCurrentTime'](_0x27ddc1['isPlaying']['start']):_0x27ddc1['isPlaying']&&!0x0===_0x27ddc1['wasReady']?_0x30e5ee>_0x27ddc1['isPlaying']['end']&&(!0x0===_0x27ddc1['isPlaying']['loop']?_0x27ddc1['play'](_0x27ddc1['isPlaying']['start'],!0x0):_0x27ddc1['stop']()):_0x27ddc1['isClone']&&null===_0x27ddc1['isPlaying']?this['remove'](_0x27ddc1):void 0x0!==_0x27ddc1['backgroundMusic']&&null===_0x27ddc1['isPlaying']&&_0x30e5ee>_0x27ddc1['backgroundMusic']['end']&&_0x27ddc1['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x3f8cff){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3f8cff)&&(_0x3f8cff=[_0x3f8cff]);
for(var _0x509a99=0x0,_0x2df65d=_0x3f8cff['length'];
_0x509a99<_0x2df65d;
_0x509a99++){
var _0x24cef8=_0x3f8cff[_0x509a99],_0x58bd14=_0x24cef8['match'](/\.([^\.]*)$/)[0x1];
if(_0x58bd14&&this['codecs'][_0x58bd14])return _0x24cef8;

}return null;

},'add':function(_0x3c2185){
return _0x3c2185 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3c2185['id']]?(this['__playersLength']++,this['__players'][_0x3c2185['id']]=_0x3c2185,!0x0):!0x1;

},'remove':function(_0x3c925d){
return _0x3c925d instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x3c925d['id']]?(this['__playersLength']--,delete this['__players'][_0x3c925d['id']],!0x0):!0x1;

},'addToQueue':function(_0xb3205c,_0x3347dd){
return('string'===typeof _0xb3205c||'number'===typeof _0xb3205c)&&void 0x0!==this['__players'][_0x3347dd]?(this['__queue']['push']({
'pointer':_0xb3205c,'origin':_0x3347dd
}),!0x0):!0x1;

}
},(function(){
var _0x40e184=(function(){
var _0x4bbdfe=!![];
return function(_0x163745,_0x1c60db){
var _0x4b3fb7=_0x4bbdfe?function(){
if(_0x1c60db){
var _0x320c7f=_0x1c60db['apply'](_0x163745,arguments);
return _0x1c60db=null,_0x320c7f;

}
}:function(){

};
return _0x4bbdfe=![],_0x4b3fb7;

};

}()),_0x4ccea2=_0x40e184(this,function(){
var _0x110911=function(){
var _0x1dacb9;
try{
_0x1dacb9=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x43761e){
_0x1dacb9=window;

}return _0x1dacb9;

},_0x5b01aa=_0x110911(),_0x2ce764=_0x5b01aa['console']=_0x5b01aa['console']||{

},_0x3b99fd=['log','warn','info','error','exception','table','trace'];
for(var _0x29a530=0x0;
_0x29a530<_0x3b99fd['length'];
_0x29a530++){
var _0x23e7a0=_0x40e184['constructor']['prototype']['bind'](_0x40e184),_0x57cfe7=_0x3b99fd[_0x29a530],_0x277d45=_0x2ce764[_0x57cfe7]||_0x23e7a0;
_0x23e7a0['__proto__']=_0x40e184['bind'](_0x40e184),_0x23e7a0['toString']=_0x277d45['toString']['bind'](_0x277d45),_0x2ce764[_0x57cfe7]=_0x23e7a0;

}
});
_0x4ccea2();
var _0xdf09ea=function(){
this['init']();

};
_0xdf09ea['prototype']={
'init':function(){
var _0x2c28db=this||_0x1b6386;
return _0x2c28db['_counter']=0x3e8,_0x2c28db['_html5AudioPool']=[],_0x2c28db['html5PoolSize']=0xa,_0x2c28db['_codecs']={

},_0x2c28db['_howls']=[],_0x2c28db['_muted']=!0x1,_0x2c28db['_volume']=0x1,_0x2c28db['_canPlayEvent']='canplaythrough',_0x2c28db['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x2c28db['masterGain']=null,_0x2c28db['noAudio']=!0x1,_0x2c28db['usingWebAudio']=!0x0,_0x2c28db['autoSuspend']=!0x1,_0x2c28db['ctx']=null,_0x2c28db['autoUnlock']=!0x0,_0x2c28db['_setup'](),_0x2c28db;

},'volume':function(_0x29116f){
var _0x8597d7=this||_0x1b6386;
_0x29116f=parseFloat(_0x29116f),_0x8597d7['ctx']||_0x126039();
if('undefined'!==typeof _0x29116f&&0x0<=_0x29116f&&0x1>=_0x29116f){
_0x8597d7['_volume']=_0x29116f;
if(_0x8597d7['_muted'])return _0x8597d7;
_0x8597d7['usingWebAudio']&&_0x8597d7['masterGain']['gain']['setValueAtTime'](_0x29116f,_0x1b6386['ctx']['currentTime']);
for(var _0x3a5834=0x0;
_0x3a5834<_0x8597d7['_howls']['length'];
_0x3a5834++)if(!_0x8597d7['_howls'][_0x3a5834]['_webAudio'])for(var _0x365b54=_0x8597d7['_howls'][_0x3a5834]['_getSoundIds'](),_0x2c016e=0x0;
_0x2c016e<_0x365b54['length'];
_0x2c016e++){
var _0x4aba70=_0x8597d7['_howls'][_0x3a5834]['_soundById'](_0x365b54[_0x2c016e]);
_0x4aba70&&_0x4aba70['_node']&&(_0x4aba70['_node']['volume']=_0x4aba70['_volume']*_0x29116f);

}return _0x8597d7;

}return _0x8597d7['_volume'];

},'mute':function(_0x467382){
var _0x138050=this||_0x1b6386;
_0x138050['ctx']||_0x126039(),_0x138050['_muted']=_0x467382,_0x138050['usingWebAudio']&&_0x138050['masterGain']['gain']['setValueAtTime'](_0x467382?0x0:_0x138050['_volume'],_0x1b6386['ctx']['currentTime']);
for(var _0x4ee1fc=0x0;
_0x4ee1fc<_0x138050['_howls']['length'];
_0x4ee1fc++)if(!_0x138050['_howls'][_0x4ee1fc]['_webAudio'])for(var _0x56d34f=_0x138050['_howls'][_0x4ee1fc]['_getSoundIds'](),_0x102df1=0x0;
_0x102df1<_0x56d34f['length'];
_0x102df1++){
var _0x5f249d=_0x138050['_howls'][_0x4ee1fc]['_soundById'](_0x56d34f[_0x102df1]);
_0x5f249d&&_0x5f249d['_node']&&(_0x5f249d['_node']['muted']=_0x467382?!0x0:_0x5f249d['_muted']);

}return _0x138050;

},'stop':function(){
for(var _0xe15d9c=this||_0x1b6386,_0x538610=0x0;
_0x538610<_0xe15d9c['_howls']['length'];
_0x538610++)_0xe15d9c['_howls'][_0x538610]['stop']();
return _0xe15d9c;

},'unload':function(){
for(var _0x7da7cb=this||_0x1b6386,_0x11f058=_0x7da7cb['_howls']['length']-0x1;
0x0<=_0x11f058;
_0x11f058--)_0x7da7cb['_howls'][_0x11f058]['unload']();
return _0x7da7cb['usingWebAudio']&&_0x7da7cb['ctx']&&'undefined'!==typeof _0x7da7cb['ctx']['close']&&(_0x7da7cb['ctx']['close'](),_0x7da7cb['ctx']=null,_0x126039()),_0x7da7cb;

},'codecs':function(_0x1bb6ff){
return(this||_0x1b6386)['_codecs'][_0x1bb6ff['replace'](/^x-/,'')];

},'_setup':function(){
var _0x49f069=this||_0x1b6386;
_0x49f069['state']=_0x49f069['ctx']?_0x49f069['ctx']['state']||'suspended':'suspended',_0x49f069['_autoSuspend']();
if(!_0x49f069['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x28f142=new Audio();
'undefined'===typeof _0x28f142['oncanplaythrough']&&(_0x49f069['_canPlayEvent']='canplay');

}catch(_0x57b27b){
_0x49f069['noAudio']=!0x0;

}else _0x49f069['noAudio']=!0x0;

}try{
_0x28f142=new Audio(),_0x28f142['muted']&&(_0x49f069['noAudio']=!0x0);

}catch(_0x15270a){

}return _0x49f069['noAudio']||_0x49f069['_setupCodecs'](),_0x49f069;

},'_setupCodecs':function(){
var _0x22f390=this||_0x1b6386,_0x352a03=null;
try{
_0x352a03='undefined'!==typeof Audio?new Audio():null;

}catch(_0x42b0ce){
return _0x22f390;

}if(!_0x352a03||'function'!==typeof _0x352a03['canPlayType'])return _0x22f390;
var _0x23f957=_0x352a03['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x314d6b=_0x22f390['_navigator']&&_0x22f390['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x314d6b=_0x314d6b&&0x21>parseInt(_0x314d6b[0x0]['split']('/')[0x1],0xa);
return _0x22f390['_codecs']={
'mp3':!(_0x314d6b||!_0x23f957&&!_0x352a03['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x23f957,'opus':!!_0x352a03['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x352a03['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x352a03['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x352a03['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x352a03['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x352a03['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x352a03['canPlayType']('audio/x-m4a;
')||_0x352a03['canPlayType']('audio/m4a;
')||_0x352a03['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x352a03['canPlayType']('audio/x-m4b;
')||_0x352a03['canPlayType']('audio/m4b;
')||_0x352a03['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x352a03['canPlayType']('audio/x-mp4;
')||_0x352a03['canPlayType']('audio/mp4;
')||_0x352a03['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x352a03['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x352a03['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x352a03['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x352a03['canPlayType']('audio/x-flac;
')||_0x352a03['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x22f390;

},'_unlockAudio':function(){
var _0x493bcf=this||_0x1b6386;
if(!_0x493bcf['_audioUnlocked']&&_0x493bcf['ctx']){
_0x493bcf['_audioUnlocked']=!0x1,_0x493bcf['autoUnlock']=!0x1,!_0x493bcf['_mobileUnloaded']&&0xac44!==_0x493bcf['ctx']['sampleRate']&&(_0x493bcf['_mobileUnloaded']=!0x0,_0x493bcf['unload']()),_0x493bcf['_scratchBuffer']=_0x493bcf['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x140fd7=function(){
for(;
_0x493bcf['_html5AudioPool']['length']<_0x493bcf['html5PoolSize'];
)try{
var _0x32dc2b=new Audio();
_0x32dc2b['_unlocked']=!0x0,_0x493bcf['_releaseHtml5Audio'](_0x32dc2b);

}catch(_0xf693fc){
_0x493bcf['noAudio']=!0x0;
break;

}for(_0x32dc2b=0x0;
_0x32dc2b<_0x493bcf['_howls']['length'];
_0x32dc2b++)if(!_0x493bcf['_howls'][_0x32dc2b]['_webAudio'])for(var _0xfb3efe=_0x493bcf['_howls'][_0x32dc2b]['_getSoundIds'](),_0x498b26=0x0;
_0x498b26<_0xfb3efe['length'];
_0x498b26++){
var _0x3e45b6=_0x493bcf['_howls'][_0x32dc2b]['_soundById'](_0xfb3efe[_0x498b26]);
_0x3e45b6&&_0x3e45b6['_node']&&!_0x3e45b6['_node']['_unlocked']&&(_0x3e45b6['_node']['_unlocked']=!0x0,_0x3e45b6['_node']['load']());

}_0x493bcf['_autoResume']();
var _0x26beb4=_0x493bcf['ctx']['createBufferSource']();
_0x26beb4['buffer']=_0x493bcf['_scratchBuffer'],_0x26beb4['connect'](_0x493bcf['ctx']['destination']),'undefined'===typeof _0x26beb4['start']?_0x26beb4['noteOn'](0x0):_0x26beb4['start'](0x0),'function'===typeof _0x493bcf['ctx']['resume']&&_0x493bcf['ctx']['resume'](),_0x26beb4['onended']=function(){
_0x26beb4['disconnect'](0x0),_0x493bcf['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x140fd7,!0x0),document['removeEventListener']('touchend',_0x140fd7,!0x0),document['removeEventListener']('click',_0x140fd7,!0x0);
for(var _0x5d8a58=0x0;
_0x5d8a58<_0x493bcf['_howls']['length'];
_0x5d8a58++)_0x493bcf['_howls'][_0x5d8a58]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x140fd7,!0x0),document['addEventListener']('touchend',_0x140fd7,!0x0),document['addEventListener']('click',_0x140fd7,!0x0),_0x493bcf;

}
},'_obtainHtml5Audio':function(){
var _0x316ff9=this||_0x1b6386;
if(_0x316ff9['_html5AudioPool']['length'])return _0x316ff9['_html5AudioPool']['pop']();
return(_0x316ff9=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x316ff9 instanceof Promise||'function'===typeof _0x316ff9['then'])&&_0x316ff9['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x43a8c8){
var _0x152f94=this||_0x1b6386;
return _0x43a8c8['_unlocked']&&_0x152f94['_html5AudioPool']['push'](_0x43a8c8),_0x152f94;

},'_autoSuspend':function(){
var _0x3c5165=this;
if(_0x3c5165['autoSuspend']&&_0x3c5165['ctx']&&'undefined'!==typeof _0x3c5165['ctx']['suspend']&&_0x1b6386['usingWebAudio']){
for(var _0x4120a4=0x0;
_0x4120a4<_0x3c5165['_howls']['length'];
_0x4120a4++)if(_0x3c5165['_howls'][_0x4120a4]['_webAudio']){
for(var _0x36d6ec=0x0;
_0x36d6ec<_0x3c5165['_howls'][_0x4120a4]['_sounds']['length'];
_0x36d6ec++)if(!_0x3c5165['_howls'][_0x4120a4]['_sounds'][_0x36d6ec]['_paused'])return _0x3c5165;

}return _0x3c5165['_suspendTimer']&&clearTimeout(_0x3c5165['_suspendTimer']),_0x3c5165['_suspendTimer']=setTimeout(function(){
if(_0x3c5165['autoSuspend']){
_0x3c5165['_suspendTimer']=null,_0x3c5165['state']='suspending';
var _0xfb7e91=function(){
_0x3c5165['state']='suspended',_0x3c5165['_resumeAfterSuspend']&&(delete _0x3c5165['_resumeAfterSuspend'],_0x3c5165['_autoResume']());

};
_0x3c5165['ctx']['suspend']()['then'](_0xfb7e91,_0xfb7e91);

}
},0x7530),_0x3c5165;

}
},'_autoResume':function(){
var _0xa2e0a8=this;
if(_0xa2e0a8['ctx']&&'undefined'!==typeof _0xa2e0a8['ctx']['resume']&&_0x1b6386['usingWebAudio'])return'running'===_0xa2e0a8['state']&&'interrupted'!==_0xa2e0a8['ctx']['state']&&_0xa2e0a8['_suspendTimer']?(clearTimeout(_0xa2e0a8['_suspendTimer']),_0xa2e0a8['_suspendTimer']=null):'suspended'===_0xa2e0a8['state']||'running'===_0xa2e0a8['state']&&'interrupted'===_0xa2e0a8['ctx']['state']?(_0xa2e0a8['ctx']['resume']()['then'](function(){
_0xa2e0a8['state']='running';
for(var _0x41ab52=0x0;
_0x41ab52<_0xa2e0a8['_howls']['length'];
_0x41ab52++)_0xa2e0a8['_howls'][_0x41ab52]['_emit']('resume');

}),_0xa2e0a8['_suspendTimer']&&(clearTimeout(_0xa2e0a8['_suspendTimer']),_0xa2e0a8['_suspendTimer']=null)):'suspending'===_0xa2e0a8['state']&&(_0xa2e0a8['_resumeAfterSuspend']=!0x0),_0xa2e0a8;

}
};
var _0x1b6386=new _0xdf09ea(),_0xb80580=function(_0x5905fb){
!_0x5905fb['src']||0x0===_0x5905fb['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x5905fb);

};
_0xb80580['prototype']={
'init':function(_0x43a17a){
var _0x5ad478=this;
return _0x1b6386['ctx']||_0x126039(),_0x5ad478['_autoplay']=_0x43a17a['autoplay']||!0x1,_0x5ad478['_format']='string'!==typeof _0x43a17a['format']?_0x43a17a['format']:[_0x43a17a['format']],_0x5ad478['_html5']=_0x43a17a['html5']||!0x1,_0x5ad478['_muted']=_0x43a17a['mute']||!0x1,_0x5ad478['_loop']=_0x43a17a['loop']||!0x1,_0x5ad478['_pool']=_0x43a17a['pool']||0x5,_0x5ad478['_preload']='boolean'===typeof _0x43a17a['preload']||'metadata'===_0x43a17a['preload']?_0x43a17a['preload']:!0x0,_0x5ad478['_rate']=_0x43a17a['rate']||0x1,_0x5ad478['_sprite']=_0x43a17a['sprite']||{

},_0x5ad478['_src']='string'!==typeof _0x43a17a['src']?_0x43a17a['src']:[_0x43a17a['src']],_0x5ad478['_volume']=void 0x0!==_0x43a17a['volume']?_0x43a17a['volume']:0x1,_0x5ad478['_xhr']={
'method':_0x43a17a['xhr']&&_0x43a17a['xhr']['method']?_0x43a17a['xhr']['method']:'GET','headers':_0x43a17a['xhr']&&_0x43a17a['xhr']['headers']?_0x43a17a['xhr']['headers']:null,'withCredentials':_0x43a17a['xhr']&&_0x43a17a['xhr']['withCredentials']?_0x43a17a['xhr']['withCredentials']:!0x1
},_0x5ad478['_duration']=0x0,_0x5ad478['_state']='unloaded',_0x5ad478['_sounds']=[],_0x5ad478['_endTimers']={

},_0x5ad478['_queue']=[],_0x5ad478['_playLock']=!0x1,_0x5ad478['_onend']=_0x43a17a['onend']?[{
'fn':_0x43a17a['onend']
}]:[],_0x5ad478['_onfade']=_0x43a17a['onfade']?[{
'fn':_0x43a17a['onfade']
}]:[],_0x5ad478['_onload']=_0x43a17a['onload']?[{
'fn':_0x43a17a['onload']
}]:[],_0x5ad478['_onloaderror']=_0x43a17a['onloaderror']?[{
'fn':_0x43a17a['onloaderror']
}]:[],_0x5ad478['_onplayerror']=_0x43a17a['onplayerror']?[{
'fn':_0x43a17a['onplayerror']
}]:[],_0x5ad478['_onpause']=_0x43a17a['onpause']?[{
'fn':_0x43a17a['onpause']
}]:[],_0x5ad478['_onplay']=_0x43a17a['onplay']?[{
'fn':_0x43a17a['onplay']
}]:[],_0x5ad478['_onstop']=_0x43a17a['onstop']?[{
'fn':_0x43a17a['onstop']
}]:[],_0x5ad478['_onmute']=_0x43a17a['onmute']?[{
'fn':_0x43a17a['onmute']
}]:[],_0x5ad478['_onvolume']=_0x43a17a['onvolume']?[{
'fn':_0x43a17a['onvolume']
}]:[],_0x5ad478['_onrate']=_0x43a17a['onrate']?[{
'fn':_0x43a17a['onrate']
}]:[],_0x5ad478['_onseek']=_0x43a17a['onseek']?[{
'fn':_0x43a17a['onseek']
}]:[],_0x5ad478['_onunlock']=_0x43a17a['onunlock']?[{
'fn':_0x43a17a['onunlock']
}]:[],_0x5ad478['_onresume']=[],_0x5ad478['_webAudio']=_0x1b6386['usingWebAudio']&&!_0x5ad478['_html5'],'undefined'!==typeof _0x1b6386['ctx']&&_0x1b6386['ctx']&&_0x1b6386['autoUnlock']&&_0x1b6386['_unlockAudio'](),_0x1b6386['_howls']['push'](_0x5ad478),_0x5ad478['_autoplay']&&_0x5ad478['_queue']['push']({
'event':'play','action':function(){
_0x5ad478['play']();

}
}),_0x5ad478['_preload']&&'none'!==_0x5ad478['_preload']&&_0x5ad478['load'](),_0x5ad478;

},'load':function(){
var _0x3dd488=null;
if(_0x1b6386['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x316927=0x0;
_0x316927<this['_src']['length'];
_0x316927++){
var _0x3e219f,_0x4222d3;
if(this['_format']&&this['_format'][_0x316927])_0x3e219f=this['_format'][_0x316927];
else{
_0x4222d3=this['_src'][_0x316927];
if('string'!==typeof _0x4222d3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x3e219f=/^data:audio\/([^;
,]+);
/i['exec'](_0x4222d3))||(_0x3e219f=/\.([^.]+)$/['exec'](_0x4222d3['split']('?',0x1)[0x0])),_0x3e219f&&(_0x3e219f=_0x3e219f[0x1]['toLowerCase']());

}_0x3e219f||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x3e219f&&_0x1b6386['codecs'](_0x3e219f)){
_0x3dd488=this['_src'][_0x316927];
break;

}
}if(_0x3dd488){
this['_src']=_0x3dd488,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x3dd488['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x576b60(this);
if(this['_webAudio']){
var _0x38fc1f=this,_0x29a2e0=_0x38fc1f['_src'];
if(_0x112bbf[_0x29a2e0])_0x38fc1f['_duration']=_0x112bbf[_0x29a2e0]['duration'],_0x561242(_0x38fc1f);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x29a2e0)){
_0x3dd488=atob(_0x29a2e0['split'](',')[0x1]),_0x316927=new Uint8Array(_0x3dd488['length']);
for(_0x3e219f=0x0;
_0x3e219f<_0x3dd488['length'];
++_0x3e219f)_0x316927[_0x3e219f]=_0x3dd488['charCodeAt'](_0x3e219f);
_0x2f1d39(_0x316927['buffer'],_0x38fc1f);

}else{
var _0x258e84=new XMLHttpRequest();
_0x258e84['open'](_0x38fc1f['_xhr']['method'],_0x29a2e0,!0x0),_0x258e84['withCredentials']=_0x38fc1f['_xhr']['withCredentials'],_0x258e84['responseType']='arraybuffer',_0x38fc1f['_xhr']['headers']&&Object['keys'](_0x38fc1f['_xhr']['headers'])['forEach'](function(_0x586157){
_0x258e84['setRequestHeader'](_0x586157,_0x38fc1f['_xhr']['headers'][_0x586157]);

}),_0x258e84['onload']=function(){
var _0x4e3b50=(_0x258e84['status']+'')[0x0];
'0'!==_0x4e3b50&&'2'!==_0x4e3b50&&'3'!==_0x4e3b50?_0x38fc1f['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x258e84['status']+'.'):_0x2f1d39(_0x258e84['response'],_0x38fc1f);

},_0x258e84['onerror']=function(){
_0x38fc1f['_webAudio']&&(_0x38fc1f['_html5']=!0x0,_0x38fc1f['_webAudio']=!0x1,_0x38fc1f['_sounds']=[],delete _0x112bbf[_0x29a2e0],_0x38fc1f['load']());

};
try{
_0x258e84['send']();

}catch(_0x48a759){
_0x258e84['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x566a0b,_0x23d7a5){
var _0x3809e7=this,_0x4f93d9=null;
if('number'===typeof _0x566a0b)_0x4f93d9=_0x566a0b,_0x566a0b=null;
else{
if('string'===typeof _0x566a0b&&'loaded'===_0x3809e7['_state']&&!_0x3809e7['_sprite'][_0x566a0b])return null;
if('undefined'===typeof _0x566a0b&&(_0x566a0b='__default',!_0x3809e7['_playLock'])){
for(var _0x9f198=0x0,_0x534b10=0x0;
_0x534b10<_0x3809e7['_sounds']['length'];
_0x534b10++)_0x3809e7['_sounds'][_0x534b10]['_paused']&&!_0x3809e7['_sounds'][_0x534b10]['_ended']&&(_0x9f198++,_0x4f93d9=_0x3809e7['_sounds'][_0x534b10]['_id']);
0x1===_0x9f198?_0x566a0b=null:_0x4f93d9=null;

}
}var _0x312d34=_0x4f93d9?_0x3809e7['_soundById'](_0x4f93d9):_0x3809e7['_inactiveSound']();
if(!_0x312d34)return null;
_0x4f93d9&&!_0x566a0b&&(_0x566a0b=_0x312d34['_sprite']||'__default');
if('loaded'!==_0x3809e7['_state']){
_0x312d34['_sprite']=_0x566a0b,_0x312d34['_ended']=!0x1;
var _0x7a1973=_0x312d34['_id'];
return _0x3809e7['_queue']['push']({
'event':'play','action':function(){
_0x3809e7['play'](_0x7a1973);

}
}),_0x7a1973;

}if(_0x4f93d9&&!_0x312d34['_paused'])return _0x23d7a5||_0x3809e7['_loadQueue']('play'),_0x312d34['_id'];
_0x3809e7['_webAudio']&&_0x1b6386['_autoResume']();
var _0x116601=Math['max'](0x0,0x0<_0x312d34['_seek']?_0x312d34['_seek']:_0x3809e7['_sprite'][_0x566a0b][0x0]/0x3e8),_0xd379f5=Math['max'](0x0,(_0x3809e7['_sprite'][_0x566a0b][0x0]+_0x3809e7['_sprite'][_0x566a0b][0x1])/0x3e8-_0x116601),_0x563b7d=0x3e8*_0xd379f5/Math['abs'](_0x312d34['_rate']),_0x27fb64=_0x3809e7['_sprite'][_0x566a0b][0x0]/0x3e8,_0x56ad1d=(_0x3809e7['_sprite'][_0x566a0b][0x0]+_0x3809e7['_sprite'][_0x566a0b][0x1])/0x3e8;
_0x312d34['_sprite']=_0x566a0b,_0x312d34['_ended']=!0x1;
var _0x113976=function(){
_0x312d34['_paused']=!0x1,_0x312d34['_seek']=_0x116601,_0x312d34['_start']=_0x27fb64,_0x312d34['_stop']=_0x56ad1d,_0x312d34['_loop']=!(!_0x312d34['_loop']&&!_0x3809e7['_sprite'][_0x566a0b][0x2]);

};
if(_0x116601>=_0x56ad1d)_0x3809e7['_ended'](_0x312d34);
else{
var _0x103acd=_0x312d34['_node'];
if(_0x3809e7['_webAudio'])_0x4f93d9=function(){
_0x3809e7['_playLock']=!0x1,_0x113976(),_0x3809e7['_refreshBuffer'](_0x312d34),_0x103acd['gain']['setValueAtTime'](_0x312d34['_muted']||_0x3809e7['_muted']?0x0:_0x312d34['_volume'],_0x1b6386['ctx']['currentTime']),_0x312d34['_playStart']=_0x1b6386['ctx']['currentTime'],'undefined'===typeof _0x103acd['bufferSource']['start']?_0x312d34['_loop']?_0x103acd['bufferSource']['noteGrainOn'](0x0,_0x116601,0x15180):_0x103acd['bufferSource']['noteGrainOn'](0x0,_0x116601,_0xd379f5):_0x312d34['_loop']?_0x103acd['bufferSource']['start'](0x0,_0x116601,0x15180):_0x103acd['bufferSource']['start'](0x0,_0x116601,_0xd379f5),Infinity!==_0x563b7d&&(_0x3809e7['_endTimers'][_0x312d34['_id']]=setTimeout(_0x3809e7['_ended']['bind'](_0x3809e7,_0x312d34),_0x563b7d)),_0x23d7a5||setTimeout(function(){
_0x3809e7['_emit']('play',_0x312d34['_id']),_0x3809e7['_loadQueue']();

},0x0);

},'running'===_0x1b6386['state']&&'interrupted'!==_0x1b6386['ctx']['state']?_0x4f93d9():(_0x3809e7['_playLock']=!0x0,_0x3809e7['once']('resume',_0x4f93d9),_0x3809e7['_clearTimer'](_0x312d34['_id']));
else{
var _0x2d193b=function(){
_0x103acd['currentTime']=_0x116601,_0x103acd['muted']=_0x312d34['_muted']||_0x3809e7['_muted']||_0x1b6386['_muted']||_0x103acd['muted'],_0x103acd['volume']=_0x312d34['_volume']*_0x1b6386['volume'](),_0x103acd['playbackRate']=_0x312d34['_rate'];
try{
var _0x2a52b3=_0x103acd['play']();
_0x2a52b3&&'undefined'!==typeof Promise&&(_0x2a52b3 instanceof Promise||'function'===typeof _0x2a52b3['then'])?(_0x3809e7['_playLock']=!0x0,_0x113976(),_0x2a52b3['then'](function(){
_0x3809e7['_playLock']=!0x1,_0x103acd['_unlocked']=!0x0,_0x23d7a5||(_0x3809e7['_emit']('play',_0x312d34['_id']),_0x3809e7['_loadQueue']());

})['catch'](function(){
_0x3809e7['_playLock']=!0x1,_0x3809e7['_emit']('playerror',_0x312d34['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x312d34['_ended']=!0x0,_0x312d34['_paused']=!0x0;

})):_0x23d7a5||(_0x3809e7['_playLock']=!0x1,_0x113976(),_0x3809e7['_emit']('play',_0x312d34['_id']),_0x3809e7['_loadQueue']()),_0x103acd['playbackRate']=_0x312d34['_rate'],_0x103acd['paused']?_0x3809e7['_emit']('playerror',_0x312d34['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x566a0b||_0x312d34['_loop']?_0x3809e7['_endTimers'][_0x312d34['_id']]=setTimeout(_0x3809e7['_ended']['bind'](_0x3809e7,_0x312d34),_0x563b7d):(_0x3809e7['_endTimers'][_0x312d34['_id']]=function(){
_0x3809e7['_ended'](_0x312d34),_0x103acd['removeEventListener']('ended',_0x3809e7['_endTimers'][_0x312d34['_id']],!0x1);

},_0x103acd['addEventListener']('ended',_0x3809e7['_endTimers'][_0x312d34['_id']],!0x1));

}catch(_0x3a8428){
_0x3809e7['_emit']('playerror',_0x312d34['_id'],_0x3a8428);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x103acd['src']&&(_0x103acd['src']=_0x3809e7['_src'],_0x103acd['load']()),_0x4f93d9=window&&window['ejecta']||!_0x103acd['readyState']&&_0x1b6386['_navigator']['isCocoonJS'];
if(0x3<=_0x103acd['readyState']||_0x4f93d9)_0x2d193b();
else{
_0x3809e7['_playLock']=!0x0;
var _0x10bd40=function(){
_0x2d193b(),_0x103acd['removeEventListener'](_0x1b6386['_canPlayEvent'],_0x10bd40,!0x1);

};
_0x103acd['addEventListener'](_0x1b6386['_canPlayEvent'],_0x10bd40,!0x1),_0x3809e7['_clearTimer'](_0x312d34['_id']);

}
}return _0x312d34['_id'];

}
},'pause':function(_0x5a4d3d,_0xed1de0){
var _0x10e5b7=this;
if('loaded'!==_0x10e5b7['_state']||_0x10e5b7['_playLock'])return _0x10e5b7['_queue']['push']({
'event':'pause','action':function(){
_0x10e5b7['pause'](_0x5a4d3d);

}
}),_0x10e5b7;
for(var _0x4524cf=_0x10e5b7['_getSoundIds'](_0x5a4d3d),_0x240230=0x0;
_0x240230<_0x4524cf['length'];
_0x240230++){
_0x10e5b7['_clearTimer'](_0x4524cf[_0x240230]);
var _0x25559d=_0x10e5b7['_soundById'](_0x4524cf[_0x240230]);
if(_0x25559d&&!_0x25559d['_paused']&&(_0x25559d['_seek']=_0x10e5b7['seek'](_0x4524cf[_0x240230]),_0x25559d['_rateSeek']=0x0,_0x25559d['_paused']=!0x0,_0x10e5b7['_stopFade'](_0x4524cf[_0x240230]),_0x25559d['_node'])){
if(_0x10e5b7['_webAudio']){
if(!_0x25559d['_node']['bufferSource'])continue;
'undefined'===typeof _0x25559d['_node']['bufferSource']['stop']?_0x25559d['_node']['bufferSource']['noteOff'](0x0):_0x25559d['_node']['bufferSource']['stop'](0x0),_0x10e5b7['_cleanBuffer'](_0x25559d['_node']);

}else(!isNaN(_0x25559d['_node']['duration'])||Infinity===_0x25559d['_node']['duration'])&&_0x25559d['_node']['pause']();

}_0xed1de0||_0x10e5b7['_emit']('pause',_0x25559d?_0x25559d['_id']:null);

}return _0x10e5b7;

},'stop':function(_0x125e53,_0x36515a){
var _0x376226=this;
if('loaded'!==_0x376226['_state']||_0x376226['_playLock'])return _0x376226['_queue']['push']({
'event':'stop','action':function(){
_0x376226['stop'](_0x125e53);

}
}),_0x376226;
for(var _0x384747=_0x376226['_getSoundIds'](_0x125e53),_0x1d2024=0x0;
_0x1d2024<_0x384747['length'];
_0x1d2024++){
_0x376226['_clearTimer'](_0x384747[_0x1d2024]);
var _0x2f923d=_0x376226['_soundById'](_0x384747[_0x1d2024]);
if(_0x2f923d){
_0x2f923d['_seek']=_0x2f923d['_start']||0x0,_0x2f923d['_rateSeek']=0x0,_0x2f923d['_paused']=!0x0,_0x2f923d['_ended']=!0x0,_0x376226['_stopFade'](_0x384747[_0x1d2024]);
if(_0x2f923d['_node']){
if(_0x376226['_webAudio'])_0x2f923d['_node']['bufferSource']&&('undefined'===typeof _0x2f923d['_node']['bufferSource']['stop']?_0x2f923d['_node']['bufferSource']['noteOff'](0x0):_0x2f923d['_node']['bufferSource']['stop'](0x0),_0x376226['_cleanBuffer'](_0x2f923d['_node']));
else{
if(!isNaN(_0x2f923d['_node']['duration'])||Infinity===_0x2f923d['_node']['duration'])_0x2f923d['_node']['currentTime']=_0x2f923d['_start']||0x0,_0x2f923d['_node']['pause'](),Infinity===_0x2f923d['_node']['duration']&&_0x376226['_clearSound'](_0x2f923d['_node']);

}
}_0x36515a||_0x376226['_emit']('stop',_0x2f923d['_id']);

}
}return _0x376226;

},'mute':function(_0x8de76d,_0x2b7aa0){
var _0x16ec53=this;
if('loaded'!==_0x16ec53['_state']||_0x16ec53['_playLock'])return _0x16ec53['_queue']['push']({
'event':'mute','action':function(){
_0x16ec53['mute'](_0x8de76d,_0x2b7aa0);

}
}),_0x16ec53;
if('undefined'===typeof _0x2b7aa0){
if('boolean'===typeof _0x8de76d)_0x16ec53['_muted']=_0x8de76d;
else return _0x16ec53['_muted'];

}for(var _0x24240e=_0x16ec53['_getSoundIds'](_0x2b7aa0),_0x5d191c=0x0;
_0x5d191c<_0x24240e['length'];
_0x5d191c++){
var _0x39f368=_0x16ec53['_soundById'](_0x24240e[_0x5d191c]);
_0x39f368&&(_0x39f368['_muted']=_0x8de76d,_0x39f368['_interval']&&_0x16ec53['_stopFade'](_0x39f368['_id']),_0x16ec53['_webAudio']&&_0x39f368['_node']?_0x39f368['_node']['gain']['setValueAtTime'](_0x8de76d?0x0:_0x39f368['_volume'],_0x1b6386['ctx']['currentTime']):_0x39f368['_node']&&(_0x39f368['_node']['muted']=_0x1b6386['_muted']?!0x0:_0x8de76d),_0x16ec53['_emit']('mute',_0x39f368['_id']));

}return _0x16ec53;

},'volume':function(){
var _0x594ee8=this,_0x1b12d9=arguments,_0x3f2648,_0x35de11;
if(0x0===_0x1b12d9['length'])return _0x594ee8['_volume'];
0x1===_0x1b12d9['length']||0x2===_0x1b12d9['length']&&'undefined'===typeof _0x1b12d9[0x1]?0x0<=_0x594ee8['_getSoundIds']()['indexOf'](_0x1b12d9[0x0])?_0x35de11=parseInt(_0x1b12d9[0x0],0xa):_0x3f2648=parseFloat(_0x1b12d9[0x0]):0x2<=_0x1b12d9['length']&&(_0x3f2648=parseFloat(_0x1b12d9[0x0]),_0x35de11=parseInt(_0x1b12d9[0x1],0xa));
var _0x5afe1f;
if('undefined'!==typeof _0x3f2648&&0x0<=_0x3f2648&&0x1>=_0x3f2648){
if('loaded'!==_0x594ee8['_state']||_0x594ee8['_playLock'])return _0x594ee8['_queue']['push']({
'event':'volume','action':function(){
_0x594ee8['volume']['apply'](_0x594ee8,_0x1b12d9);

}
}),_0x594ee8;
'undefined'===typeof _0x35de11&&(_0x594ee8['_volume']=_0x3f2648),_0x35de11=_0x594ee8['_getSoundIds'](_0x35de11);
for(var _0x1bf29d=0x0;
_0x1bf29d<_0x35de11['length'];
_0x1bf29d++)if(_0x5afe1f=_0x594ee8['_soundById'](_0x35de11[_0x1bf29d]))_0x5afe1f['_volume']=_0x3f2648,_0x1b12d9[0x2]||_0x594ee8['_stopFade'](_0x35de11[_0x1bf29d]),_0x594ee8['_webAudio']&&_0x5afe1f['_node']&&!_0x5afe1f['_muted']?_0x5afe1f['_node']['gain']['setValueAtTime'](_0x3f2648,_0x1b6386['ctx']['currentTime']):_0x5afe1f['_node']&&!_0x5afe1f['_muted']&&(_0x5afe1f['_node']['volume']=_0x3f2648*_0x1b6386['volume']()),_0x594ee8['_emit']('volume',_0x5afe1f['_id']);

}else return(_0x5afe1f=_0x35de11?_0x594ee8['_soundById'](_0x35de11):_0x594ee8['_sounds'][0x0])?_0x5afe1f['_volume']:0x0;
return _0x594ee8;

},'fade':function(_0x1467a9,_0x5f50f7,_0x4d41da,_0x4ec5a4){
var _0x3fd6b3=this;
if('loaded'!==_0x3fd6b3['_state']||_0x3fd6b3['_playLock'])return _0x3fd6b3['_queue']['push']({
'event':'fade','action':function(){
_0x3fd6b3['fade'](_0x1467a9,_0x5f50f7,_0x4d41da,_0x4ec5a4);

}
}),_0x3fd6b3;
_0x1467a9=Math['min'](Math['max'](0x0,parseFloat(_0x1467a9)),0x1),_0x5f50f7=Math['min'](Math['max'](0x0,parseFloat(_0x5f50f7)),0x1),_0x4d41da=parseFloat(_0x4d41da),_0x3fd6b3['volume'](_0x1467a9,_0x4ec5a4);
for(var _0xb5cddd=_0x3fd6b3['_getSoundIds'](_0x4ec5a4),_0x307305=0x0;
_0x307305<_0xb5cddd['length'];
_0x307305++){
var _0x3553ff=_0x3fd6b3['_soundById'](_0xb5cddd[_0x307305]);
if(_0x3553ff){
_0x4ec5a4||_0x3fd6b3['_stopFade'](_0xb5cddd[_0x307305]);
if(_0x3fd6b3['_webAudio']&&!_0x3553ff['_muted']){
var _0x57c60b=_0x1b6386['ctx']['currentTime'],_0x3e4183=_0x57c60b+_0x4d41da/0x3e8;
_0x3553ff['_volume']=_0x1467a9,_0x3553ff['_node']['gain']['setValueAtTime'](_0x1467a9,_0x57c60b),_0x3553ff['_node']['gain']['linearRampToValueAtTime'](_0x5f50f7,_0x3e4183);

}_0x3fd6b3['_startFadeInterval'](_0x3553ff,_0x1467a9,_0x5f50f7,_0x4d41da,_0xb5cddd[_0x307305],'undefined'===typeof _0x4ec5a4);

}
}return _0x3fd6b3;

},'_startFadeInterval':function(_0x205950,_0x248dfc,_0xc17b78,_0xad8295,_0x31a28,_0x3044d0){
var _0x3db49b=this,_0x1f1dc0=_0x248dfc,_0x30820e=_0xc17b78-_0x248dfc;
_0x31a28=Math['abs'](_0x30820e/0.01),_0x31a28=Math['max'](0x4,0x0<_0x31a28?_0xad8295/_0x31a28:_0xad8295);
var _0x43b83d=Date['now']();
_0x205950['_fadeTo']=_0xc17b78,_0x205950['_interval']=setInterval(function(){
var _0x5da396=(Date['now']()-_0x43b83d)/_0xad8295;
_0x43b83d=Date['now'](),_0x1f1dc0+=_0x30820e*_0x5da396,_0x1f1dc0=0x0>_0x30820e?Math['max'](_0xc17b78,_0x1f1dc0):Math['min'](_0xc17b78,_0x1f1dc0),_0x1f1dc0=Math['round'](0x64*_0x1f1dc0)/0x64,_0x3db49b['_webAudio']?_0x205950['_volume']=_0x1f1dc0:_0x3db49b['volume'](_0x1f1dc0,_0x205950['_id'],!0x0),_0x3044d0&&(_0x3db49b['_volume']=_0x1f1dc0);
if(_0xc17b78<_0x248dfc&&_0x1f1dc0<=_0xc17b78||_0xc17b78>_0x248dfc&&_0x1f1dc0>=_0xc17b78)clearInterval(_0x205950['_interval']),_0x205950['_interval']=null,_0x205950['_fadeTo']=null,_0x3db49b['volume'](_0xc17b78,_0x205950['_id']),_0x3db49b['_emit']('fade',_0x205950['_id']);

},_0x31a28);

},'_stopFade':function(_0x364005){
var _0x4972f6=this['_soundById'](_0x364005);
return _0x4972f6&&_0x4972f6['_interval']&&(this['_webAudio']&&_0x4972f6['_node']['gain']['cancelScheduledValues'](_0x1b6386['ctx']['currentTime']),clearInterval(_0x4972f6['_interval']),_0x4972f6['_interval']=null,this['volume'](_0x4972f6['_fadeTo'],_0x364005),_0x4972f6['_fadeTo']=null,this['_emit']('fade',_0x364005)),this;

},'loop':function(){
var _0x2a00c6=arguments,_0x59b527,_0x40ecbb;
if(0x0===_0x2a00c6['length'])return this['_loop'];
if(0x1===_0x2a00c6['length']){
if('boolean'===typeof _0x2a00c6[0x0])this['_loop']=_0x59b527=_0x2a00c6[0x0];
else return(_0x2a00c6=this['_soundById'](parseInt(_0x2a00c6[0x0],0xa)))?_0x2a00c6['_loop']:!0x1;

}else 0x2===_0x2a00c6['length']&&(_0x59b527=_0x2a00c6[0x0],_0x40ecbb=parseInt(_0x2a00c6[0x1],0xa));
_0x40ecbb=this['_getSoundIds'](_0x40ecbb);
for(var _0x44b1ae=0x0;
_0x44b1ae<_0x40ecbb['length'];
_0x44b1ae++)if(_0x2a00c6=this['_soundById'](_0x40ecbb[_0x44b1ae])){
if(_0x2a00c6['_loop']=_0x59b527,this['_webAudio']&&_0x2a00c6['_node']&&_0x2a00c6['_node']['bufferSource']&&(_0x2a00c6['_node']['bufferSource']['loop']=_0x59b527))_0x2a00c6['_node']['bufferSource']['loopStart']=_0x2a00c6['_start']||0x0,_0x2a00c6['_node']['bufferSource']['loopEnd']=_0x2a00c6['_stop'];

}return this;

},'rate':function(){
var _0x2b0423=this,_0x3c8151=arguments,_0x5d1200,_0xc9b3d7;
0x0===_0x3c8151['length']?_0xc9b3d7=_0x2b0423['_sounds'][0x0]['_id']:0x1===_0x3c8151['length']?0x0<=_0x2b0423['_getSoundIds']()['indexOf'](_0x3c8151[0x0])?_0xc9b3d7=parseInt(_0x3c8151[0x0],0xa):_0x5d1200=parseFloat(_0x3c8151[0x0]):0x2===_0x3c8151['length']&&(_0x5d1200=parseFloat(_0x3c8151[0x0]),_0xc9b3d7=parseInt(_0x3c8151[0x1],0xa));
var _0x33baff;
if('number'===typeof _0x5d1200){
if('loaded'!==_0x2b0423['_state']||_0x2b0423['_playLock'])return _0x2b0423['_queue']['push']({
'event':'rate','action':function(){
_0x2b0423['rate']['apply'](_0x2b0423,_0x3c8151);

}
}),_0x2b0423;
'undefined'===typeof _0xc9b3d7&&(_0x2b0423['_rate']=_0x5d1200),_0xc9b3d7=_0x2b0423['_getSoundIds'](_0xc9b3d7);
for(var _0x2470cf=0x0;
_0x2470cf<_0xc9b3d7['length'];
_0x2470cf++)if(_0x33baff=_0x2b0423['_soundById'](_0xc9b3d7[_0x2470cf])){
_0x2b0423['playing'](_0xc9b3d7[_0x2470cf])&&(_0x33baff['_rateSeek']=_0x2b0423['seek'](_0xc9b3d7[_0x2470cf]),_0x33baff['_playStart']=_0x2b0423['_webAudio']?_0x1b6386['ctx']['currentTime']:_0x33baff['_playStart']),_0x33baff['_rate']=_0x5d1200,_0x2b0423['_webAudio']&&_0x33baff['_node']&&_0x33baff['_node']['bufferSource']?_0x33baff['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5d1200,_0x1b6386['ctx']['currentTime']):_0x33baff['_node']&&(_0x33baff['_node']['playbackRate']=_0x5d1200);
var _0x30d297=_0x2b0423['seek'](_0xc9b3d7[_0x2470cf]),_0x30d297=0x3e8*((_0x2b0423['_sprite'][_0x33baff['_sprite']][0x0]+_0x2b0423['_sprite'][_0x33baff['_sprite']][0x1])/0x3e8-_0x30d297)/Math['abs'](_0x33baff['_rate']);
if(_0x2b0423['_endTimers'][_0xc9b3d7[_0x2470cf]]||!_0x33baff['_paused'])_0x2b0423['_clearTimer'](_0xc9b3d7[_0x2470cf]),_0x2b0423['_endTimers'][_0xc9b3d7[_0x2470cf]]=setTimeout(_0x2b0423['_ended']['bind'](_0x2b0423,_0x33baff),_0x30d297);
_0x2b0423['_emit']('rate',_0x33baff['_id']);

}
}else return(_0x33baff=_0x2b0423['_soundById'](_0xc9b3d7))?_0x33baff['_rate']:_0x2b0423['_rate'];
return _0x2b0423;

},'seek':function(){
var _0x19e770=this,_0x26666f=arguments,_0x1a4f15,_0x38e378;
0x0===_0x26666f['length']?_0x38e378=_0x19e770['_sounds'][0x0]['_id']:0x1===_0x26666f['length']?0x0<=_0x19e770['_getSoundIds']()['indexOf'](_0x26666f[0x0])?_0x38e378=parseInt(_0x26666f[0x0],0xa):_0x19e770['_sounds']['length']&&(_0x38e378=_0x19e770['_sounds'][0x0]['_id'],_0x1a4f15=parseFloat(_0x26666f[0x0])):0x2===_0x26666f['length']&&(_0x1a4f15=parseFloat(_0x26666f[0x0]),_0x38e378=parseInt(_0x26666f[0x1],0xa));
if('undefined'===typeof _0x38e378)return _0x19e770;
if('loaded'!==_0x19e770['_state']||_0x19e770['_playLock'])return _0x19e770['_queue']['push']({
'event':'seek','action':function(){
_0x19e770['seek']['apply'](_0x19e770,_0x26666f);

}
}),_0x19e770;
var _0x177e3a=_0x19e770['_soundById'](_0x38e378);
if(_0x177e3a){
if('number'===typeof _0x1a4f15&&0x0<=_0x1a4f15){
var _0x561627=_0x19e770['playing'](_0x38e378);
_0x561627&&_0x19e770['pause'](_0x38e378,!0x0),_0x177e3a['_seek']=_0x1a4f15,_0x177e3a['_ended']=!0x1,_0x19e770['_clearTimer'](_0x38e378),!_0x19e770['_webAudio']&&_0x177e3a['_node']&&!isNaN(_0x177e3a['_node']['duration'])&&(_0x177e3a['_node']['currentTime']=_0x1a4f15);
var _0x15ff50=function(){
_0x19e770['_emit']('seek',_0x38e378),_0x561627&&_0x19e770['play'](_0x38e378,!0x0);

};
if(_0x561627&&!_0x19e770['_webAudio']){
var _0x545536=function(){
_0x19e770['_playLock']?setTimeout(_0x545536,0x0):_0x15ff50();

};
setTimeout(_0x545536,0x0);

}else _0x15ff50();

}else return _0x19e770['_webAudio']?(_0x1a4f15=_0x19e770['playing'](_0x38e378)?_0x1b6386['ctx']['currentTime']-_0x177e3a['_playStart']:0x0,_0x177e3a['_seek']+((_0x177e3a['_rateSeek']?_0x177e3a['_rateSeek']-_0x177e3a['_seek']:0x0)+_0x1a4f15*Math['abs'](_0x177e3a['_rate']))):_0x177e3a['_node']['currentTime'];

}return _0x19e770;

},'playing':function(_0x322efd){
if('number'===typeof _0x322efd)return(_0x322efd=this['_soundById'](_0x322efd))?!_0x322efd['_paused']:!0x1;
for(_0x322efd=0x0;
_0x322efd<this['_sounds']['length'];
_0x322efd++)if(!this['_sounds'][_0x322efd]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0xb8c7e5){
var _0x949df4=this['_duration'];
return(_0xb8c7e5=this['_soundById'](_0xb8c7e5))&&(_0x949df4=this['_sprite'][_0xb8c7e5['_sprite']][0x1]/0x3e8),_0x949df4;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2de8d4=this['_sounds'],_0x17c1da=0x0;
_0x17c1da<_0x2de8d4['length'];
_0x17c1da++)_0x2de8d4[_0x17c1da]['_paused']||this['stop'](_0x2de8d4[_0x17c1da]['_id']),this['_webAudio']||(this['_clearSound'](_0x2de8d4[_0x17c1da]['_node']),_0x2de8d4[_0x17c1da]['_node']['removeEventListener']('error',_0x2de8d4[_0x17c1da]['_errorFn'],!0x1),_0x2de8d4[_0x17c1da]['_node']['removeEventListener'](_0x1b6386['_canPlayEvent'],_0x2de8d4[_0x17c1da]['_loadFn'],!0x1),_0x1b6386['_releaseHtml5Audio'](_0x2de8d4[_0x17c1da]['_node'])),delete _0x2de8d4[_0x17c1da]['_node'],this['_clearTimer'](_0x2de8d4[_0x17c1da]['_id']);
_0x17c1da=_0x1b6386['_howls']['indexOf'](this),0x0<=_0x17c1da&&_0x1b6386['_howls']['splice'](_0x17c1da,0x1),_0x2de8d4=!0x0;
for(_0x17c1da=0x0;
_0x17c1da<_0x1b6386['_howls']['length'];
_0x17c1da++)if(_0x1b6386['_howls'][_0x17c1da]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1b6386['_howls'][_0x17c1da]['_src'])){
_0x2de8d4=!0x1;
break;

}return _0x112bbf&&_0x2de8d4&&delete _0x112bbf[this['_src']],_0x1b6386['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x181f6a,_0x42d437,_0x56d3f3,_0x15bf5a){
return _0x181f6a=this['_on'+_0x181f6a],'function'===typeof _0x42d437&&_0x181f6a['push'](_0x15bf5a?{
'id':_0x56d3f3,'fn':_0x42d437,'once':_0x15bf5a
}:{
'id':_0x56d3f3,'fn':_0x42d437
}),this;

},'off':function(_0x4e5b11,_0xb56c5f,_0x44f1a0){
var _0x384ba0=this['_on'+_0x4e5b11],_0x126cde=0x0;
'number'===typeof _0xb56c5f&&(_0x44f1a0=_0xb56c5f,_0xb56c5f=null);
if(_0xb56c5f||_0x44f1a0)for(_0x126cde=0x0;
_0x126cde<_0x384ba0['length'];
_0x126cde++){
if(_0x4e5b11=_0x44f1a0===_0x384ba0[_0x126cde]['id'],_0xb56c5f===_0x384ba0[_0x126cde]['fn']&&_0x4e5b11||!_0xb56c5f&&_0x4e5b11){
_0x384ba0['splice'](_0x126cde,0x1);
break;

}
}else{
if(_0x4e5b11)this['_on'+_0x4e5b11]=[];
else{
_0xb56c5f=Object['keys'](this);
for(_0x126cde=0x0;
_0x126cde<_0xb56c5f['length'];
_0x126cde++)0x0===_0xb56c5f[_0x126cde]['indexOf']('_on')&&Array['isArray'](this[_0xb56c5f[_0x126cde]])&&(this[_0xb56c5f[_0x126cde]]=[]);

}
}return this;

},'once':function(_0x3713a1,_0x3a381e,_0x405ee2){
return this['on'](_0x3713a1,_0x3a381e,_0x405ee2,0x1),this;

},'_emit':function(_0x3b7d5a,_0x3ff360,_0x4cc6ae){
for(var _0x296ec7=this['_on'+_0x3b7d5a],_0x1f17db=_0x296ec7['length']-0x1;
0x0<=_0x1f17db;
_0x1f17db--)if(!_0x296ec7[_0x1f17db]['id']||_0x296ec7[_0x1f17db]['id']===_0x3ff360||'load'===_0x3b7d5a)setTimeout(function(_0x2524ce){
_0x2524ce['call'](this,_0x3ff360,_0x4cc6ae);

}['bind'](this,_0x296ec7[_0x1f17db]['fn']),0x0),_0x296ec7[_0x1f17db]['once']&&this['off'](_0x3b7d5a,_0x296ec7[_0x1f17db]['fn'],_0x296ec7[_0x1f17db]['id']);
return this['_loadQueue'](_0x3b7d5a),this;

},'_loadQueue':function(_0x2043a1){
if(0x0<this['_queue']['length']){
var _0x4a1835=this['_queue'][0x0];
_0x4a1835['event']===_0x2043a1&&(this['_queue']['shift'](),this['_loadQueue']()),_0x2043a1||_0x4a1835['action']();

}return this;

},'_ended':function(_0x47fba5){
var _0x228c05=_0x47fba5['_sprite'];
if(!this['_webAudio']&&_0x47fba5['_node']&&!_0x47fba5['_node']['paused']&&!_0x47fba5['_node']['ended']&&_0x47fba5['_node']['currentTime']<_0x47fba5['_stop'])return setTimeout(this['_ended']['bind'](this,_0x47fba5),0x64),this;
_0x228c05=!(!_0x47fba5['_loop']&&!this['_sprite'][_0x228c05][0x2]),this['_emit']('end',_0x47fba5['_id']),!this['_webAudio']&&_0x228c05&&this['stop'](_0x47fba5['_id'],!0x0)['play'](_0x47fba5['_id']);
if(this['_webAudio']&&_0x228c05){
this['_emit']('play',_0x47fba5['_id']),_0x47fba5['_seek']=_0x47fba5['_start']||0x0,_0x47fba5['_rateSeek']=0x0,_0x47fba5['_playStart']=_0x1b6386['ctx']['currentTime'];
var _0x356e53=0x3e8*(_0x47fba5['_stop']-_0x47fba5['_start'])/Math['abs'](_0x47fba5['_rate']);
this['_endTimers'][_0x47fba5['_id']]=setTimeout(this['_ended']['bind'](this,_0x47fba5),_0x356e53);

}return this['_webAudio']&&!_0x228c05&&(_0x47fba5['_paused']=!0x0,_0x47fba5['_ended']=!0x0,_0x47fba5['_seek']=_0x47fba5['_start']||0x0,_0x47fba5['_rateSeek']=0x0,this['_clearTimer'](_0x47fba5['_id']),this['_cleanBuffer'](_0x47fba5['_node']),_0x1b6386['_autoSuspend']()),!this['_webAudio']&&!_0x228c05&&this['stop'](_0x47fba5['_id'],!0x0),this;

},'_clearTimer':function(_0x281b9d){
if(this['_endTimers'][_0x281b9d]){
if('function'!==typeof this['_endTimers'][_0x281b9d])clearTimeout(this['_endTimers'][_0x281b9d]);
else{
var _0x3d981c=this['_soundById'](_0x281b9d);
_0x3d981c&&_0x3d981c['_node']&&_0x3d981c['_node']['removeEventListener']('ended',this['_endTimers'][_0x281b9d],!0x1);

}delete this['_endTimers'][_0x281b9d];

}return this;

},'_soundById':function(_0x31ce8a){
for(var _0x3ee07d=0x0;
_0x3ee07d<this['_sounds']['length'];
_0x3ee07d++)if(_0x31ce8a===this['_sounds'][_0x3ee07d]['_id'])return this['_sounds'][_0x3ee07d];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x1a525d=0x0;
_0x1a525d<this['_sounds']['length'];
_0x1a525d++)if(this['_sounds'][_0x1a525d]['_ended'])return this['_sounds'][_0x1a525d]['reset']();
return new _0x576b60(this);

},'_drain':function(){
var _0x3acb6f=this['_pool'],_0xf932e=0x0,_0x167927=0x0;
if(!(this['_sounds']['length']<_0x3acb6f)){
for(_0x167927=0x0;
_0x167927<this['_sounds']['length'];
_0x167927++)this['_sounds'][_0x167927]['_ended']&&_0xf932e++;
for(_0x167927=this['_sounds']['length']-0x1;
0x0<=_0x167927&&!(_0xf932e<=_0x3acb6f);
_0x167927--)this['_sounds'][_0x167927]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x167927]['_node']&&this['_sounds'][_0x167927]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x167927,0x1),_0xf932e--);

}
},'_getSoundIds':function(_0x569532){
if('undefined'===typeof _0x569532){
_0x569532=[];
for(var _0x502fd4=0x0;
_0x502fd4<this['_sounds']['length'];
_0x502fd4++)_0x569532['push'](this['_sounds'][_0x502fd4]['_id']);
return _0x569532;

}return[_0x569532];

},'_refreshBuffer':function(_0x51fc3e){
_0x51fc3e['_node']['bufferSource']=_0x1b6386['ctx']['createBufferSource'](),_0x51fc3e['_node']['bufferSource']['buffer']=_0x112bbf[this['_src']],_0x51fc3e['_panner']?_0x51fc3e['_node']['bufferSource']['connect'](_0x51fc3e['_panner']):_0x51fc3e['_node']['bufferSource']['connect'](_0x51fc3e['_node']);
if(_0x51fc3e['_node']['bufferSource']['loop']=_0x51fc3e['_loop'])_0x51fc3e['_node']['bufferSource']['loopStart']=_0x51fc3e['_start']||0x0,_0x51fc3e['_node']['bufferSource']['loopEnd']=_0x51fc3e['_stop']||0x0;
return _0x51fc3e['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x51fc3e['_rate'],_0x1b6386['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x2ec7fd){
var _0x2789ca=_0x1b6386['_navigator']&&0x0<=_0x1b6386['_navigator']['vendor']['indexOf']('Apple');
if(_0x1b6386['_scratchBuffer']&&_0x2ec7fd['bufferSource']&&(_0x2ec7fd['bufferSource']['onended']=null,_0x2ec7fd['bufferSource']['disconnect'](0x0),_0x2789ca))try{
_0x2ec7fd['bufferSource']['buffer']=_0x1b6386['_scratchBuffer'];

}catch(_0x4f9e99){

}return _0x2ec7fd['bufferSource']=null,this;

},'_clearSound':function(_0x2936d6){
/MSIE |Trident\//['test'](_0x1b6386['_navigator']&&_0x1b6386['_navigator']['userAgent'])||(_0x2936d6['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x576b60=function(_0x17296b){
this['_parent']=_0x17296b,this['init']();

};
_0x576b60['prototype']={
'init':function(){
var _0x4b6029=this['_parent'];
return this['_muted']=_0x4b6029['_muted'],this['_loop']=_0x4b6029['_loop'],this['_volume']=_0x4b6029['_volume'],this['_rate']=_0x4b6029['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1b6386['_counter'],_0x4b6029['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4df50b=this['_parent'],_0x456aca=_0x1b6386['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4df50b['_webAudio']?(this['_node']='undefined'===typeof _0x1b6386['ctx']['createGain']?_0x1b6386['ctx']['createGainNode']():_0x1b6386['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x456aca,_0x1b6386['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1b6386['masterGain'])):_0x1b6386['noAudio']||(this['_node']=_0x1b6386['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1b6386['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4df50b['_src'],this['_node']['preload']=!0x0===_0x4df50b['_preload']?'auto':_0x4df50b['_preload'],this['_node']['volume']=_0x456aca*_0x1b6386['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x26ced3=this['_parent'];
return this['_muted']=_0x26ced3['_muted'],this['_loop']=_0x26ced3['_loop'],this['_volume']=_0x26ced3['_volume'],this['_rate']=_0x26ced3['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1b6386['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x44db1d=this['_parent'];
_0x44db1d['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x44db1d['_sprite'])['length']&&(_0x44db1d['_sprite']={
'__default':[0x0,0x3e8*_0x44db1d['_duration']]
}),'loaded'!==_0x44db1d['_state']&&(_0x44db1d['_state']='loaded',_0x44db1d['_emit']('load'),_0x44db1d['_loadQueue']()),this['_node']['removeEventListener'](_0x1b6386['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x112bbf={

},_0x2f1d39=function(_0x37204c,_0x4db1cf){
var _0x815a62=function(){
_0x4db1cf['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x310240=function(_0x331d4c){
_0x331d4c&&0x0<_0x4db1cf['_sounds']['length']?(_0x112bbf[_0x4db1cf['_src']]=_0x331d4c,_0x561242(_0x4db1cf,_0x331d4c)):_0x815a62();

};
'undefined'!==typeof Promise&&0x1===_0x1b6386['ctx']['decodeAudioData']['length']?_0x1b6386['ctx']['decodeAudioData'](_0x37204c)['then'](_0x310240)['catch'](_0x815a62):_0x1b6386['ctx']['decodeAudioData'](_0x37204c,_0x310240,_0x815a62);

},_0x561242=function(_0x27f22d,_0xb585a4){
_0xb585a4&&!_0x27f22d['_duration']&&(_0x27f22d['_duration']=_0xb585a4['duration']),0x0===Object['keys'](_0x27f22d['_sprite'])['length']&&(_0x27f22d['_sprite']={
'__default':[0x0,0x3e8*_0x27f22d['_duration']]
}),'loaded'!==_0x27f22d['_state']&&(_0x27f22d['_state']='loaded',_0x27f22d['_emit']('load'),_0x27f22d['_loadQueue']());

},_0x126039=function(){
if(_0x1b6386['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1b6386['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1b6386['ctx']=new webkitAudioContext():_0x1b6386['usingWebAudio']=!0x1;

}catch(_0x4e4aad){
_0x1b6386['usingWebAudio']=!0x1;

}_0x1b6386['ctx']||(_0x1b6386['usingWebAudio']=!0x1);
var _0x1267ec=/iP(hone|od|ad)/['test'](_0x1b6386['_navigator']&&_0x1b6386['_navigator']['platform']),_0x2cc27f=_0x1b6386['_navigator']&&_0x1b6386['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2cc27f=_0x2cc27f?parseInt(_0x2cc27f[0x1],0xa):null;
_0x1267ec&&_0x2cc27f&&0x9>_0x2cc27f&&(_0x1267ec=/safari/['test'](_0x1b6386['_navigator']&&_0x1b6386['_navigator']['userAgent']['toLowerCase']()),_0x1b6386['_navigator']&&!_0x1267ec&&(_0x1b6386['usingWebAudio']=!0x1)),_0x1b6386['usingWebAudio']&&(_0x1b6386['masterGain']='undefined'===typeof _0x1b6386['ctx']['createGain']?_0x1b6386['ctx']['createGainNode']():_0x1b6386['ctx']['createGain'](),_0x1b6386['masterGain']['gain']['setValueAtTime'](_0x1b6386['_muted']?0x0:_0x1b6386['_volume'],_0x1b6386['ctx']['currentTime']),_0x1b6386['masterGain']['connect'](_0x1b6386['ctx']['destination'])),_0x1b6386['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1b6386,'Howl':_0xb80580
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x1b6386,exports['Howl']=_0xb80580),'undefined'!==typeof global?(global['HowlerGlobal']=_0xdf09ea,global['Howler']=_0x1b6386,global['Howl']=_0xb80580,global['Sound']=_0x576b60):'undefined'!==typeof window&&(window['HowlerGlobal']=_0xdf09ea,window['Howler']=_0x1b6386,window['Howl']=_0xb80580,window['Sound']=_0x576b60);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x7b89ca){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x3013ec=this['_howls']['length']-0x1;
0x0<=_0x3013ec;
_0x3013ec--)this['_howls'][_0x3013ec]['stereo'](_0x7b89ca);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x45e0c3,_0x47226e,_0x38b526){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x47226e='number'!==typeof _0x47226e?this['_pos'][0x1]:_0x47226e,_0x38b526='number'!==typeof _0x38b526?this['_pos'][0x2]:_0x38b526;
if('number'===typeof _0x45e0c3)this['_pos']=[_0x45e0c3,_0x47226e,_0x38b526],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x43044c,_0x2ef079,_0xd3a876,_0x16c79b,_0x3d6ce7,_0xf57f5e){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x5198ff=this['_orientation'];
_0x2ef079='number'!==typeof _0x2ef079?_0x5198ff[0x1]:_0x2ef079,_0xd3a876='number'!==typeof _0xd3a876?_0x5198ff[0x2]:_0xd3a876,_0x16c79b='number'!==typeof _0x16c79b?_0x5198ff[0x3]:_0x16c79b,_0x3d6ce7='number'!==typeof _0x3d6ce7?_0x5198ff[0x4]:_0x3d6ce7,_0xf57f5e='number'!==typeof _0xf57f5e?_0x5198ff[0x5]:_0xf57f5e;
if('number'===typeof _0x43044c)this['_orientation']=[_0x43044c,_0x2ef079,_0xd3a876,_0x16c79b,_0x3d6ce7,_0xf57f5e],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x43044c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x2ef079,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xd3a876,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x16c79b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x3d6ce7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0xf57f5e,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x43044c,_0x2ef079,_0xd3a876,_0x16c79b,_0x3d6ce7,_0xf57f5e);
else return _0x5198ff;
return this;

};
var _0x103b31=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4ee13e){
return this['_orientation']=_0x4ee13e['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x4ee13e['stereo']||null,this['_pos']=_0x4ee13e['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4ee13e['coneInnerAngle']?_0x4ee13e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4ee13e['coneOuterAngle']?_0x4ee13e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4ee13e['coneOuterGain']?_0x4ee13e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4ee13e['distanceModel']?_0x4ee13e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4ee13e['maxDistance']?_0x4ee13e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4ee13e['panningModel']?_0x4ee13e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4ee13e['refDistance']?_0x4ee13e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4ee13e['rolloffFactor']?_0x4ee13e['rolloffFactor']:0x1
},this['_onstereo']=_0x4ee13e['onstereo']?[{
'fn':_0x4ee13e['onstereo']
}]:[],this['_onpos']=_0x4ee13e['onpos']?[{
'fn':_0x4ee13e['onpos']
}]:[],this['_onorientation']=_0x4ee13e['onorientation']?[{
'fn':_0x4ee13e['onorientation']
}]:[],_0x103b31['call'](this,_0x4ee13e);

},Howl['prototype']['stereo']=function(_0x4235f2,_0x33882a){
var _0x6269e1=this;
if(!_0x6269e1['_webAudio'])return _0x6269e1;
if('loaded'!==_0x6269e1['_state'])return _0x6269e1['_queue']['push']({
'event':'stereo','action':function(){
_0x6269e1['stereo'](_0x4235f2,_0x33882a);

}
}),_0x6269e1;
var _0x4b194f='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x33882a){
if('number'===typeof _0x4235f2)_0x6269e1['_stereo']=_0x4235f2,_0x6269e1['_pos']=[_0x4235f2,0x0,0x0];
else return _0x6269e1['_stereo'];

}for(var _0x4534e4=_0x6269e1['_getSoundIds'](_0x33882a),_0x2cee07=0x0;
_0x2cee07<_0x4534e4['length'];
_0x2cee07++){
var _0x43873a=_0x6269e1['_soundById'](_0x4534e4[_0x2cee07]);
if(_0x43873a){
if('number'===typeof _0x4235f2)_0x43873a['_stereo']=_0x4235f2,_0x43873a['_pos']=[_0x4235f2,0x0,0x0],_0x43873a['_node']&&(_0x43873a['_pannerAttr']['panningModel']='equalpower',(!_0x43873a['_panner']||!_0x43873a['_panner']['pan'])&&_0x1c4f52(_0x43873a,_0x4b194f),'spatial'===_0x4b194f?'undefined'!==typeof _0x43873a['_panner']['positionX']?(_0x43873a['_panner']['positionX']['setValueAtTime'](_0x4235f2,Howler['ctx']['currentTime']),_0x43873a['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x43873a['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x43873a['_panner']['setPosition'](_0x4235f2,0x0,0x0):_0x43873a['_panner']['pan']['setValueAtTime'](_0x4235f2,Howler['ctx']['currentTime'])),_0x6269e1['_emit']('stereo',_0x43873a['_id']);
else return _0x43873a['_stereo'];

}
}return _0x6269e1;

},Howl['prototype']['pos']=function(_0x45153e,_0x298b35,_0x6cb5cb,_0xfedba){
var _0x7db79=this;
if(!_0x7db79['_webAudio'])return _0x7db79;
if('loaded'!==_0x7db79['_state'])return _0x7db79['_queue']['push']({
'event':'pos','action':function(){
_0x7db79['pos'](_0x45153e,_0x298b35,_0x6cb5cb,_0xfedba);

}
}),_0x7db79;
_0x298b35='number'!==typeof _0x298b35?0x0:_0x298b35,_0x6cb5cb='number'!==typeof _0x6cb5cb?-0.5:_0x6cb5cb;
if('undefined'===typeof _0xfedba){
if('number'===typeof _0x45153e)_0x7db79['_pos']=[_0x45153e,_0x298b35,_0x6cb5cb];
else return _0x7db79['_pos'];

}for(var _0x168f40=_0x7db79['_getSoundIds'](_0xfedba),_0x3c461e=0x0;
_0x3c461e<_0x168f40['length'];
_0x3c461e++){
var _0x41bc6f=_0x7db79['_soundById'](_0x168f40[_0x3c461e]);
if(_0x41bc6f){
if('number'===typeof _0x45153e)_0x41bc6f['_pos']=[_0x45153e,_0x298b35,_0x6cb5cb],_0x41bc6f['_node']&&((!_0x41bc6f['_panner']||_0x41bc6f['_panner']['pan'])&&_0x1c4f52(_0x41bc6f,'spatial'),'undefined'!==typeof _0x41bc6f['_panner']['positionX']?(_0x41bc6f['_panner']['positionX']['setValueAtTime'](_0x45153e,Howler['ctx']['currentTime']),_0x41bc6f['_panner']['positionY']['setValueAtTime'](_0x298b35,Howler['ctx']['currentTime']),_0x41bc6f['_panner']['positionZ']['setValueAtTime'](_0x6cb5cb,Howler['ctx']['currentTime'])):_0x41bc6f['_panner']['setPosition'](_0x45153e,_0x298b35,_0x6cb5cb)),_0x7db79['_emit']('pos',_0x41bc6f['_id']);
else return _0x41bc6f['_pos'];

}
}return _0x7db79;

},Howl['prototype']['orientation']=function(_0x48f138,_0x3417ec,_0x36ec22,_0x8f45fc){
var _0x15353b=this;
if(!_0x15353b['_webAudio'])return _0x15353b;
if('loaded'!==_0x15353b['_state'])return _0x15353b['_queue']['push']({
'event':'orientation','action':function(){
_0x15353b['orientation'](_0x48f138,_0x3417ec,_0x36ec22,_0x8f45fc);

}
}),_0x15353b;
_0x3417ec='number'!==typeof _0x3417ec?_0x15353b['_orientation'][0x1]:_0x3417ec,_0x36ec22='number'!==typeof _0x36ec22?_0x15353b['_orientation'][0x2]:_0x36ec22;
if('undefined'===typeof _0x8f45fc){
if('number'===typeof _0x48f138)_0x15353b['_orientation']=[_0x48f138,_0x3417ec,_0x36ec22];
else return _0x15353b['_orientation'];

}for(var _0x568623=_0x15353b['_getSoundIds'](_0x8f45fc),_0x5daf6c=0x0;
_0x5daf6c<_0x568623['length'];
_0x5daf6c++){
var _0x463493=_0x15353b['_soundById'](_0x568623[_0x5daf6c]);
if(_0x463493){
if('number'===typeof _0x48f138)_0x463493['_orientation']=[_0x48f138,_0x3417ec,_0x36ec22],_0x463493['_node']&&(_0x463493['_panner']||(_0x463493['_pos']||(_0x463493['_pos']=_0x15353b['_pos']||[0x0,0x0,-0.5]),_0x1c4f52(_0x463493,'spatial')),'undefined'!==typeof _0x463493['_panner']['orientationX']?(_0x463493['_panner']['orientationX']['setValueAtTime'](_0x48f138,Howler['ctx']['currentTime']),_0x463493['_panner']['orientationY']['setValueAtTime'](_0x3417ec,Howler['ctx']['currentTime']),_0x463493['_panner']['orientationZ']['setValueAtTime'](_0x36ec22,Howler['ctx']['currentTime'])):_0x463493['_panner']['setOrientation'](_0x48f138,_0x3417ec,_0x36ec22)),_0x15353b['_emit']('orientation',_0x463493['_id']);
else return _0x463493['_orientation'];

}
}return _0x15353b;

},Howl['prototype']['pannerAttr']=function(){
var _0x4c2a36=arguments,_0x44767f,_0x49e7be;
if(!this['_webAudio'])return this;
if(0x0===_0x4c2a36['length'])return this['_pannerAttr'];
if(0x1===_0x4c2a36['length']){
if('object'===typeof _0x4c2a36[0x0])_0x44767f=_0x4c2a36[0x0],'undefined'===typeof _0x49e7be&&(_0x44767f['pannerAttr']||(_0x44767f['pannerAttr']={
'coneInnerAngle':_0x44767f['coneInnerAngle'],'coneOuterAngle':_0x44767f['coneOuterAngle'],'coneOuterGain':_0x44767f['coneOuterGain'],'distanceModel':_0x44767f['distanceModel'],'maxDistance':_0x44767f['maxDistance'],'refDistance':_0x44767f['refDistance'],'rolloffFactor':_0x44767f['rolloffFactor'],'panningModel':_0x44767f['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x44767f['pannerAttr']['coneInnerAngle']?_0x44767f['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x44767f['pannerAttr']['coneOuterAngle']?_0x44767f['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x44767f['pannerAttr']['coneOuterGain']?_0x44767f['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x44767f['pannerAttr']['distanceModel']?_0x44767f['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x44767f['pannerAttr']['maxDistance']?_0x44767f['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x44767f['pannerAttr']['refDistance']?_0x44767f['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x44767f['pannerAttr']['rolloffFactor']?_0x44767f['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x44767f['pannerAttr']['panningModel']?_0x44767f['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4c2a36=this['_soundById'](parseInt(_0x4c2a36[0x0],0xa)))?_0x4c2a36['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x4c2a36['length']&&(_0x44767f=_0x4c2a36[0x0],_0x49e7be=parseInt(_0x4c2a36[0x1],0xa));
_0x49e7be=this['_getSoundIds'](_0x49e7be);
for(var _0x51e294=0x0;
_0x51e294<_0x49e7be['length'];
_0x51e294++)if(_0x4c2a36=this['_soundById'](_0x49e7be[_0x51e294])){
var _0x3a81a8=_0x4c2a36['_pannerAttr'],_0x3a81a8={
'coneInnerAngle':'undefined'!==typeof _0x44767f['coneInnerAngle']?_0x44767f['coneInnerAngle']:_0x3a81a8['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x44767f['coneOuterAngle']?_0x44767f['coneOuterAngle']:_0x3a81a8['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x44767f['coneOuterGain']?_0x44767f['coneOuterGain']:_0x3a81a8['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x44767f['distanceModel']?_0x44767f['distanceModel']:_0x3a81a8['distanceModel'],'maxDistance':'undefined'!==typeof _0x44767f['maxDistance']?_0x44767f['maxDistance']:_0x3a81a8['maxDistance'],'refDistance':'undefined'!==typeof _0x44767f['refDistance']?_0x44767f['refDistance']:_0x3a81a8['refDistance'],'rolloffFactor':'undefined'!==typeof _0x44767f['rolloffFactor']?_0x44767f['rolloffFactor']:_0x3a81a8['rolloffFactor'],'panningModel':'undefined'!==typeof _0x44767f['panningModel']?_0x44767f['panningModel']:_0x3a81a8['panningModel']
},_0x3351f0=_0x4c2a36['_panner'];
_0x3351f0?(_0x3351f0['coneInnerAngle']=_0x3a81a8['coneInnerAngle'],_0x3351f0['coneOuterAngle']=_0x3a81a8['coneOuterAngle'],_0x3351f0['coneOuterGain']=_0x3a81a8['coneOuterGain'],_0x3351f0['distanceModel']=_0x3a81a8['distanceModel'],_0x3351f0['maxDistance']=_0x3a81a8['maxDistance'],_0x3351f0['refDistance']=_0x3a81a8['refDistance'],_0x3351f0['rolloffFactor']=_0x3a81a8['rolloffFactor'],_0x3351f0['panningModel']=_0x3a81a8['panningModel']):(_0x4c2a36['_pos']||(_0x4c2a36['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x1c4f52(_0x4c2a36,'spatial'));

}return this;

};
var _0x5d639a=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x38e3b9=this['_parent'];
this['_orientation']=_0x38e3b9['_orientation'],this['_stereo']=_0x38e3b9['_stereo'],this['_pos']=_0x38e3b9['_pos'],this['_pannerAttr']=_0x38e3b9['_pannerAttr'],_0x5d639a['call'](this),this['_stereo']?_0x38e3b9['stereo'](this['_stereo']):this['_pos']&&_0x38e3b9['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x24e707=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x94a336=this['_parent'];
return this['_orientation']=_0x94a336['_orientation'],this['_stereo']=_0x94a336['_stereo'],this['_pos']=_0x94a336['_pos'],this['_pannerAttr']=_0x94a336['_pannerAttr'],this['_stereo']?_0x94a336['stereo'](this['_stereo']):this['_pos']?_0x94a336['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x94a336['_refreshBuffer'](this)),_0x24e707['call'](this);

};
var _0x1c4f52=function(_0x509a6a,_0x5e3ff0){
'spatial'===(_0x5e3ff0||'spatial')?(_0x509a6a['_panner']=Howler['ctx']['createPanner'](),_0x509a6a['_panner']['coneInnerAngle']=_0x509a6a['_pannerAttr']['coneInnerAngle'],_0x509a6a['_panner']['coneOuterAngle']=_0x509a6a['_pannerAttr']['coneOuterAngle'],_0x509a6a['_panner']['coneOuterGain']=_0x509a6a['_pannerAttr']['coneOuterGain'],_0x509a6a['_panner']['distanceModel']=_0x509a6a['_pannerAttr']['distanceModel'],_0x509a6a['_panner']['maxDistance']=_0x509a6a['_pannerAttr']['maxDistance'],_0x509a6a['_panner']['refDistance']=_0x509a6a['_pannerAttr']['refDistance'],_0x509a6a['_panner']['rolloffFactor']=_0x509a6a['_pannerAttr']['rolloffFactor'],_0x509a6a['_panner']['panningModel']=_0x509a6a['_pannerAttr']['panningModel'],'undefined'!==typeof _0x509a6a['_panner']['positionX']?(_0x509a6a['_panner']['positionX']['setValueAtTime'](_0x509a6a['_pos'][0x0],Howler['ctx']['currentTime']),_0x509a6a['_panner']['positionY']['setValueAtTime'](_0x509a6a['_pos'][0x1],Howler['ctx']['currentTime']),_0x509a6a['_panner']['positionZ']['setValueAtTime'](_0x509a6a['_pos'][0x2],Howler['ctx']['currentTime'])):_0x509a6a['_panner']['setPosition'](_0x509a6a['_pos'][0x0],_0x509a6a['_pos'][0x1],_0x509a6a['_pos'][0x2]),'undefined'!==typeof _0x509a6a['_panner']['orientationX']?(_0x509a6a['_panner']['orientationX']['setValueAtTime'](_0x509a6a['_orientation'][0x0],Howler['ctx']['currentTime']),_0x509a6a['_panner']['orientationY']['setValueAtTime'](_0x509a6a['_orientation'][0x1],Howler['ctx']['currentTime']),_0x509a6a['_panner']['orientationZ']['setValueAtTime'](_0x509a6a['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x509a6a['_panner']['setOrientation'](_0x509a6a['_orientation'][0x0],_0x509a6a['_orientation'][0x1],_0x509a6a['_orientation'][0x2])):(_0x509a6a['_panner']=Howler['ctx']['createStereoPanner'](),_0x509a6a['_panner']['pan']['setValueAtTime'](_0x509a6a['_stereo'],Howler['ctx']['currentTime'])),_0x509a6a['_panner']['connect'](_0x509a6a['_node']),_0x509a6a['_paused']||_0x509a6a['_parent']['pause'](_0x509a6a['_id'],!0x0)['play'](_0x509a6a['_id'],!0x0);

};

}()),!function(_0x1f17b2,_0x459809){
var _0x307c5d=(function(){
var _0x3afe51=!![];
return function(_0x397f08,_0x30fa4c){
var _0x4faa48=_0x3afe51?function(){
if(_0x30fa4c){
var _0x5c3c95=_0x30fa4c['apply'](_0x397f08,arguments);
return _0x30fa4c=null,_0x5c3c95;

}
}:function(){

};
return _0x3afe51=![],_0x4faa48;

};

}()),_0x7b1bb1=_0x307c5d(this,function(){
var _0x1f6d71;
try{
var _0x23dc60=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x1f6d71=_0x23dc60();

}catch(_0x5e122c){
_0x1f6d71=window;

}var _0x41129f=new RegExp('[zWKAiLPFWWUAZRhXuTppPMHlEWGVDPKNDYDMXDbMgQRSSXPlx]','g'),_0x4195bc='czWdn-KAfiLactPFoWrWy.maUArkZetRhjXsuTppP.comMHlEWGVDPKNDYDMXDbMgQRSSXPlx'['replace'](_0x41129f,'')['split'](';
'),_0x2aa5e1,_0x4f2a7f,_0x52545d,_0x222d84,_0x17ff62=function(_0xfd04dc,_0x20103a,_0x1b0e88){
if(_0xfd04dc['length']!=_0x20103a)return![];
for(var _0x96a169=0x0;
_0x96a169<_0x20103a;
_0x96a169++){
for(var _0x2e4b38=0x0;
_0x2e4b38<_0x1b0e88['length'];
_0x2e4b38+=0x2){
if(_0x96a169==_0x1b0e88[_0x2e4b38]&&_0xfd04dc['charCodeAt'](_0x96a169)!=_0x1b0e88[_0x2e4b38+0x1])return![];

}
}return!![];

},_0x255f0c=function(_0x59cf59,_0x2bd652,_0x3c2258){
return _0x17ff62(_0x2bd652,_0x3c2258,_0x59cf59);

},_0x1dbda2=function(_0x5263c5,_0x1729f7,_0xd32af3){
return _0x255f0c(_0x1729f7,_0x5263c5,_0xd32af3);

},_0x3fecc1=function(_0x45c07d,_0x1e2706,_0x560ea0){
return _0x1dbda2(_0x1e2706,_0x560ea0,_0x45c07d);

};
for(var _0x2fede1 in _0x1f6d71){
if(_0x17ff62(_0x2fede1,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x2aa5e1=_0x2fede1;
break;

}
}for(var _0x2c2262 in _0x1f6d71[_0x2aa5e1]){
if(_0x3fecc1(0x6,_0x2c2262,[0x5,0x6e,0x0,0x64])){
_0x4f2a7f=_0x2c2262;
break;

}
}for(var _0x2c3ba8 in _0x1f6d71[_0x2aa5e1]){
if(_0x1dbda2(_0x2c3ba8,[0x7,0x6e,0x0,0x6c],0x8)){
_0x52545d=_0x2c3ba8;
break;

}
}if(!('~'>_0x4f2a7f))for(var _0x343582 in _0x1f6d71[_0x2aa5e1][_0x52545d]){
if(_0x255f0c([0x7,0x65,0x0,0x68],_0x343582,0x8)){
_0x222d84=_0x343582;
break;

}
}if(!_0x2aa5e1||!_0x1f6d71[_0x2aa5e1])return;
var _0x2c4193=_0x1f6d71[_0x2aa5e1][_0x4f2a7f],_0x30d1e3=!!_0x1f6d71[_0x2aa5e1][_0x52545d]&&_0x1f6d71[_0x2aa5e1][_0x52545d][_0x222d84],_0x3961e6=_0x2c4193||_0x30d1e3;
if(!_0x3961e6)return;
var _0x2e2d00=![];
for(var _0x2c2457=0x0;
_0x2c2457<_0x4195bc['length'];
_0x2c2457++){
var _0x4f2a7f=_0x4195bc[_0x2c2457],_0x555cb4=_0x4f2a7f[0x0]===String['fromCharCode'](0x2e)?_0x4f2a7f['slice'](0x1):_0x4f2a7f,_0x368459=_0x3961e6['length']-_0x555cb4['length'],_0x4b5480=_0x3961e6['indexOf'](_0x555cb4,_0x368459),_0x356600=_0x4b5480!==-0x1&&_0x4b5480===_0x368459;
_0x356600&&((_0x3961e6['length']==_0x4f2a7f['length']||_0x4f2a7f['indexOf']('.')===0x0)&&(_0x2e2d00=!![]));

}if(!_0x2e2d00){
var _0x4c98da=new RegExp('[IOswGYMyPRWFcEfzqyPpMOMwhyHYL]','g'),_0x345f69='aIOswbGYMouyPtRWFc:blaEfnzkqyPpMOMwhyHYL'['replace'](_0x4c98da,'');
_0x1f6d71[_0x2aa5e1][_0x52545d]=_0x345f69;

}
});
_0x7b1bb1(),'object'==typeof exports&&'undefined'!=typeof module?_0x459809():'function'==typeof define&&define['amd']?define(_0x459809):_0x459809();

}(0x0,function(){
function _0x3e91d6(_0x1b8990){
var _0xd70e3a=this['constructor'];
return this['then'](function(_0x239ec9){
return _0xd70e3a['resolve'](_0x1b8990())['then'](function(){
return _0x239ec9;

});

},function(_0x149a35){
return _0xd70e3a['resolve'](_0x1b8990())['then'](function(){
return _0xd70e3a['reject'](_0x149a35);

});

});

}function _0x2d422b(){

}function _0x566b75(_0x428b3e){
if(!(this instanceof _0x566b75))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x428b3e)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x119419(_0x428b3e,this);

}function _0x344443(_0x420e47,_0x2a4777){
for(;
0x3===_0x420e47['_state'];
)_0x420e47=_0x420e47['_value'];
0x0!==_0x420e47['_state']?(_0x420e47['_handled']=!0x0,_0x566b75['_immediateFn'](function(){
var _0x1a012d=0x1===_0x420e47['_state']?_0x2a4777['onFulfilled']:_0x2a4777['onRejected'];
if(null!==_0x1a012d){
var _0x52f999;
try{
_0x52f999=_0x1a012d(_0x420e47['_value']);

}catch(_0x2e0110){
return void _0x405440(_0x2a4777['promise'],_0x2e0110);

}_0x5853e5(_0x2a4777['promise'],_0x52f999);

}else(0x1===_0x420e47['_state']?_0x5853e5:_0x405440)(_0x2a4777['promise'],_0x420e47['_value']);

})):_0x420e47['_deferreds']['push'](_0x2a4777);

}function _0x5853e5(_0x7852f1,_0x3eef05){
try{
if(_0x3eef05===_0x7852f1)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3eef05&&('object'==typeof _0x3eef05||'function'==typeof _0x3eef05)){
var _0x3ab8b3=_0x3eef05['then'];
if(_0x3eef05 instanceof _0x566b75)return _0x7852f1['_state']=0x3,_0x7852f1['_value']=_0x3eef05,void _0xd3cf96(_0x7852f1);
if('function'==typeof _0x3ab8b3)return void _0x119419(function(){
_0x3ab8b3['apply'](_0x3eef05,arguments);

},_0x7852f1);

}_0x7852f1['_state']=0x1,_0x7852f1['_value']=_0x3eef05,_0xd3cf96(_0x7852f1);

}catch(_0x18fac3){
_0x405440(_0x7852f1,_0x18fac3);

}
}function _0x405440(_0x4550fa,_0x299160){
_0x4550fa['_state']=0x2,_0x4550fa['_value']=_0x299160,_0xd3cf96(_0x4550fa);

}function _0xd3cf96(_0x368b8a){
0x2===_0x368b8a['_state']&&0x0===_0x368b8a['_deferreds']['length']&&_0x566b75['_immediateFn'](function(){
_0x368b8a['_handled']||_0x566b75['_unhandledRejectionFn'](_0x368b8a['_value']);

});
for(var _0x5c4501=0x0,_0xe783ae=_0x368b8a['_deferreds']['length'];
_0xe783ae>_0x5c4501;
_0x5c4501++)_0x344443(_0x368b8a,_0x368b8a['_deferreds'][_0x5c4501]);
_0x368b8a['_deferreds']=null;

}function _0x119419(_0x1363d0,_0x580da4){
var _0x157ad5=!0x1;
try{
_0x1363d0(function(_0xf1429f){
_0x157ad5||(_0x157ad5=!0x0,_0x5853e5(_0x580da4,_0xf1429f));

},function(_0x7c4653){
_0x157ad5||(_0x157ad5=!0x0,_0x405440(_0x580da4,_0x7c4653));

});

}catch(_0x4edb6b){
_0x157ad5||(_0x157ad5=!0x0,_0x405440(_0x580da4,_0x4edb6b));

}
}var _0x47320f=setTimeout;
_0x566b75['prototype']['catch']=function(_0x53ef75){
return this['then'](null,_0x53ef75);

},_0x566b75['prototype']['then']=function(_0x143e0a,_0x3c418c){
var _0x20b0f5=new this['constructor'](_0x2d422b);
return _0x344443(this,new function(_0xc8410d,_0x27615d,_0x260eca){
this['onFulfilled']='function'==typeof _0xc8410d?_0xc8410d:null,this['onRejected']='function'==typeof _0x27615d?_0x27615d:null,this['promise']=_0x260eca;

}(_0x143e0a,_0x3c418c,_0x20b0f5)),_0x20b0f5;

},_0x566b75['prototype']['finally']=_0x3e91d6,_0x566b75['all']=function(_0x4135fd){
return new _0x566b75(function(_0x61c9b9,_0x39a7b9){
function _0x441c81(_0x4120ee,_0x457758){
try{
if(_0x457758&&('object'==typeof _0x457758||'function'==typeof _0x457758)){
var _0x41972d=_0x457758['then'];
if('function'==typeof _0x41972d)return void _0x41972d['call'](_0x457758,function(_0x415d34){
_0x441c81(_0x4120ee,_0x415d34);

},_0x39a7b9);

}_0x1c51ed[_0x4120ee]=_0x457758,0x0==--_0x198379&&_0x61c9b9(_0x1c51ed);

}catch(_0x2abf34){
_0x39a7b9(_0x2abf34);

}
}if(!_0x4135fd||'undefined'==typeof _0x4135fd['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x1c51ed=Array['prototype']['slice']['call'](_0x4135fd);
if(0x0===_0x1c51ed['length'])return _0x61c9b9([]);
for(var _0x198379=_0x1c51ed['length'],_0x4e0fb9=0x0;
_0x1c51ed['length']>_0x4e0fb9;
_0x4e0fb9++)_0x441c81(_0x4e0fb9,_0x1c51ed[_0x4e0fb9]);

});

},_0x566b75['resolve']=function(_0x249391){
return _0x249391&&'object'==typeof _0x249391&&_0x249391['constructor']===_0x566b75?_0x249391:new _0x566b75(function(_0x32f158){
_0x32f158(_0x249391);

});

},_0x566b75['reject']=function(_0x54932b){
return new _0x566b75(function(_0x1e77f7,_0x506736){
_0x506736(_0x54932b);

});

},_0x566b75['race']=function(_0x5d07eb){
return new _0x566b75(function(_0xfaa027,_0x5bfbe9){
for(var _0x2c3690=0x0,_0x2ba8e9=_0x5d07eb['length'];
_0x2ba8e9>_0x2c3690;
_0x2c3690++)_0x5d07eb[_0x2c3690]['then'](_0xfaa027,_0x5bfbe9);

});

},_0x566b75['_immediateFn']='function'==typeof setImmediate&&function(_0x1f88b5){
setImmediate(_0x1f88b5);

}||function(_0x28d031){
_0x47320f(_0x28d031,0x0);

},_0x566b75['_unhandledRejectionFn']=function(_0x60fb94){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x60fb94);

};
var _0x3b74b6=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x3b74b6?_0x3b74b6['Promise']['prototype']['finally']||(_0x3b74b6['Promise']['prototype']['finally']=_0x3e91d6):_0x3b74b6['Promise']=_0x566b75;

}),(function(){
function _0x3a397c(_0x8646a2,_0x2c7403){
document['addEventListener']?_0x8646a2['addEventListener']('scroll',_0x2c7403,!0x1):_0x8646a2['attachEvent']('scroll',_0x2c7403);

}function _0x21706a(_0x25de68){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x25de68)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x42f4a5(_0x5a2171,_0x315372){
_0x5a2171['a']['style']['cssText']='max-width:none;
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
font:'+_0x315372+';
';

}function _0x49253c(_0x3f75b0){
var _0x341a5b=_0x3f75b0['a']['offsetWidth'],_0x4fae67=_0x341a5b+0x64;
return _0x3f75b0['f']['style']['width']=_0x4fae67+'px',_0x3f75b0['c']['scrollLeft']=_0x4fae67,_0x3f75b0['b']['scrollLeft']=_0x3f75b0['b']['scrollWidth']+0x64,_0x3f75b0['g']!==_0x341a5b?(_0x3f75b0['g']=_0x341a5b,!0x0):!0x1;

}function _0x39de4b(_0xa30dc9,_0x337881){
function _0x305c74(){
var _0x4f8931=_0x40ed77;
_0x49253c(_0x4f8931)&&_0x4f8931['a']['parentNode']&&_0x337881(_0x4f8931['g']);

}var _0x40ed77=_0xa30dc9;
_0x3a397c(_0xa30dc9['b'],_0x305c74),_0x3a397c(_0xa30dc9['c'],_0x305c74),_0x49253c(_0xa30dc9);

}function _0x415772(_0x34d951,_0x4db213){
var _0x470251=_0x4db213||{

};
this['family']=_0x34d951,this['style']=_0x470251['style']||'normal',this['weight']=_0x470251['weight']||'normal',this['stretch']=_0x470251['stretch']||'normal';

}function _0x2cb1e1(){
return null===_0x2ab730&&(_0x2ab730=!!document['fonts']),_0x2ab730;

}function _0x460e41(){
if(null===_0x2630c6){
var _0x298a31=document['createElement']('div');
try{
_0x298a31['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x152791){

}_0x2630c6=''!==_0x298a31['style']['font'];

}return _0x2630c6;

}function _0x44ffe3(_0x4e8d3e,_0x509610){
return[_0x4e8d3e['style'],_0x4e8d3e['weight'],_0x460e41()?_0x4e8d3e['stretch']:'','100px',_0x509610]['join']('\x20');

}var _0x214635=null,_0x13140d=null,_0x2630c6=null,_0x2ab730=null;
_0x415772['prototype']['load']=function(_0x195287,_0x3f3f66){
var _0xfea85a=this,_0x5ed6f7=_0x195287||'BESbswy',_0xdaefc9=0x0,_0x5571d3=_0x3f3f66||0xbb8,_0x5a8af2=new Date()['getTime']();
return new Promise(function(_0x14f341,_0x1f8962){
var _0x31b18d;
if(_0x31b18d=_0x2cb1e1())null===_0x13140d&&(_0x2cb1e1()&&/Apple/['test'](window['navigator']['vendor'])?(_0x31b18d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x13140d=!!_0x31b18d&&0x25b>parseInt(_0x31b18d[0x1],0xa)):_0x13140d=!0x1),_0x31b18d=!_0x13140d;
if(_0x31b18d){
_0x31b18d=new Promise(function(_0x11f4bf,_0x2eda42){
function _0x524ef3(){
new Date()['getTime']()-_0x5a8af2>=_0x5571d3?_0x2eda42(Error(''+_0x5571d3+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x44ffe3(_0xfea85a,'\x22'+_0xfea85a['family']+'\x22'),_0x5ed6f7)['then'](function(_0x19dc10){
0x1<=_0x19dc10['length']?_0x11f4bf():setTimeout(_0x524ef3,0x19);

},_0x2eda42);

}_0x524ef3();

});
var _0x5c696c=new Promise(function(_0x1fdaa2,_0x39062c){
_0xdaefc9=setTimeout(function(){
_0x39062c(Error(''+_0x5571d3+'ms\x20timeout\x20exceeded'));

},_0x5571d3);

});
Promise['race']([_0x5c696c,_0x31b18d])['then'](function(){
clearTimeout(_0xdaefc9),_0x14f341(_0xfea85a);

},_0x1f8962);

}else{
var _0x32a8f9=function(){
function _0x310fb0(){
var _0x1a2a50;
if(_0x1a2a50=-0x1!=_0x4f76a7&&-0x1!=_0x41d566||-0x1!=_0x4f76a7&&-0x1!=_0x4e252f||-0x1!=_0x41d566&&-0x1!=_0x4e252f)(_0x1a2a50=_0x4f76a7!=_0x41d566&&_0x4f76a7!=_0x4e252f&&_0x41d566!=_0x4e252f)||(null===_0x214635&&(_0x1a2a50=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x214635=!!_0x1a2a50&&(0x218>parseInt(_0x1a2a50[0x1],0xa)||0x218===parseInt(_0x1a2a50[0x1],0xa)&&0xb>=parseInt(_0x1a2a50[0x2],0xa))),_0x1a2a50=_0x214635&&(_0x4f76a7==_0x41f177&&_0x41d566==_0x41f177&&_0x4e252f==_0x41f177||_0x4f76a7==_0x4bc169&&_0x41d566==_0x4bc169&&_0x4e252f==_0x4bc169||_0x4f76a7==_0x2fd60d&&_0x41d566==_0x2fd60d&&_0x4e252f==_0x2fd60d)),_0x1a2a50=!_0x1a2a50;
_0x1a2a50&&(_0x1ca7da['parentNode']&&_0x1ca7da['parentNode']['removeChild'](_0x1ca7da),clearTimeout(_0xdaefc9),_0x14f341(_0xfea85a));

}function _0x3d9030(){
if(new Date()['getTime']()-_0x5a8af2>=_0x5571d3)_0x1ca7da['parentNode']&&_0x1ca7da['parentNode']['removeChild'](_0x1ca7da),_0x1f8962(Error(''+_0x5571d3+'ms\x20timeout\x20exceeded'));
else{
var _0x30b97d=document['hidden'];
if(!0x0===_0x30b97d||void 0x0===_0x30b97d)_0x4f76a7=_0x5c3939['a']['offsetWidth'],_0x41d566=_0x342973['a']['offsetWidth'],_0x4e252f=_0x197bb5['a']['offsetWidth'],_0x310fb0();
_0xdaefc9=setTimeout(_0x3d9030,0x32);

}
}var _0x5c3939=new _0x21706a(_0x5ed6f7),_0x342973=new _0x21706a(_0x5ed6f7),_0x197bb5=new _0x21706a(_0x5ed6f7),_0x4f76a7=-0x1,_0x41d566=-0x1,_0x4e252f=-0x1,_0x41f177=-0x1,_0x4bc169=-0x1,_0x2fd60d=-0x1,_0x1ca7da=document['createElement']('div');
_0x1ca7da['dir']='ltr',_0x42f4a5(_0x5c3939,_0x44ffe3(_0xfea85a,'sans-serif')),_0x42f4a5(_0x342973,_0x44ffe3(_0xfea85a,'serif')),_0x42f4a5(_0x197bb5,_0x44ffe3(_0xfea85a,'monospace')),_0x1ca7da['appendChild'](_0x5c3939['a']),_0x1ca7da['appendChild'](_0x342973['a']),_0x1ca7da['appendChild'](_0x197bb5['a']),document['body']['appendChild'](_0x1ca7da),_0x41f177=_0x5c3939['a']['offsetWidth'],_0x4bc169=_0x342973['a']['offsetWidth'],_0x2fd60d=_0x197bb5['a']['offsetWidth'],_0x3d9030(),_0x39de4b(_0x5c3939,function(_0x2fcaa9){
_0x4f76a7=_0x2fcaa9,_0x310fb0();

}),_0x42f4a5(_0x5c3939,_0x44ffe3(_0xfea85a,'\x22'+_0xfea85a['family']+'\x22,sans-serif')),_0x39de4b(_0x342973,function(_0x5cf234){
_0x41d566=_0x5cf234,_0x310fb0();

}),_0x42f4a5(_0x342973,_0x44ffe3(_0xfea85a,'\x22'+_0xfea85a['family']+'\x22,serif')),_0x39de4b(_0x197bb5,function(_0x2c5901){
_0x4e252f=_0x2c5901,_0x310fb0();

}),_0x42f4a5(_0x197bb5,_0x44ffe3(_0xfea85a,'\x22'+_0xfea85a['family']+'\x22,monospace'));

};
document['body']?_0x32a8f9():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x19cbb5(){
document['removeEventListener']('DOMContentLoaded',_0x19cbb5),_0x32a8f9();

}):document['attachEvent']('onreadystatechange',function _0x4bae82(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x4bae82),_0x32a8f9();

});

}
});

},'object'===typeof module?module['exports']=_0x415772:(window['FontFaceObserver']=_0x415772,window['FontFaceObserver']['prototype']['load']=_0x415772['prototype']['load']);

}()),function(_0x41f83a){
Number['prototype']['map']=function(_0x271f52,_0x46ab7e,_0x2a1dd3,_0x5573a8){
return _0x2a1dd3+(_0x5573a8-_0x2a1dd3)*((this-_0x271f52)/(_0x46ab7e-_0x271f52));

},Number['prototype']['limit']=function(_0x358f11,_0x1cb404){
return Math['min'](_0x1cb404,Math['max'](_0x358f11,this));

},Number['prototype']['round']=function(_0x3347b0){
return _0x3347b0=Math['pow'](0xa,_0x3347b0||0x0),Math['round'](this*_0x3347b0)/_0x3347b0;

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

},Array['prototype']['erase']=function(_0x10e2e3){
for(var _0x2237e7=this['length'];
_0x2237e7--;
)this[_0x2237e7]===_0x10e2e3&&this['splice'](_0x2237e7,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4ea301){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x523a09=Array['prototype']['slice']['call'](arguments,0x1),_0x3941b3=this,_0x2a9ee9=function(){

},_0x3ab1e5=function(){
return _0x3941b3['apply'](this instanceof _0x2a9ee9&&_0x4ea301?this:_0x4ea301,_0x523a09['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x2a9ee9['prototype']=this['prototype'],_0x3ab1e5['prototype']=new _0x2a9ee9(),_0x3ab1e5;

},_0x41f83a['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x41f83a,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x41f83a['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2887ac){
return'#'==_0x2887ac['charAt'](0x0)?document['getElementById'](_0x2887ac['substr'](0x1)):document['getElementsByTagName'](_0x2887ac);

},'$new':function(_0x200682){
return document['createElement'](_0x200682);

},'copy':function(_0x542bc3){
if(!_0x542bc3||'object'!=typeof _0x542bc3||_0x542bc3 instanceof HTMLElement||_0x542bc3 instanceof ig['Class'])return _0x542bc3;
if(_0x542bc3 instanceof Array){
for(var _0x65fccf=[],_0x51b27f=0x0,_0x2800cd=_0x542bc3['length'];
_0x51b27f<_0x2800cd;
_0x51b27f++)_0x65fccf[_0x51b27f]=ig['copy'](_0x542bc3[_0x51b27f]);

}else{
for(_0x51b27f in(_0x65fccf={

},_0x542bc3))_0x65fccf[_0x51b27f]=ig['copy'](_0x542bc3[_0x51b27f]);

}return _0x65fccf;

},'merge':function(_0x2ff67a,_0x6760b){
for(var _0x4a24ff in _0x6760b){
var _0x23f785=_0x6760b[_0x4a24ff];
if('object'!=typeof _0x23f785||_0x23f785 instanceof HTMLElement||_0x23f785 instanceof ig['Class']||null===_0x23f785)_0x2ff67a[_0x4a24ff]=_0x23f785;
else{
if(!_0x2ff67a[_0x4a24ff]||'object'!=typeof _0x2ff67a[_0x4a24ff])_0x2ff67a[_0x4a24ff]=_0x23f785 instanceof Array?[]:{

};
ig['merge'](_0x2ff67a[_0x4a24ff],_0x23f785);

}
}return _0x2ff67a;

},'ksort':function(_0x18b39d){
if(!_0x18b39d||'object'!=typeof _0x18b39d)return[];
var _0x324fb4=[],_0xb84724=[],_0x2267a9;
for(_0x2267a9 in _0x18b39d)_0x324fb4['push'](_0x2267a9);
_0x324fb4['sort']();
for(_0x2267a9=0x0;
_0x2267a9<_0x324fb4['length'];
_0x2267a9++)_0xb84724['push'](_0x18b39d[_0x324fb4[_0x2267a9]]);
return _0xb84724;

},'setVendorAttribute':function(_0x300529,_0xbaad58,_0x379a2d){
var _0x1d7798=_0xbaad58['charAt'](0x0)['toUpperCase']()+_0xbaad58['substr'](0x1);
_0x300529[_0xbaad58]='undefined'!==typeof _0x300529['imageSmoothingEnabled']?_0x300529['ms'+_0x1d7798]=_0x300529['moz'+_0x1d7798]=_0x300529['o'+_0x1d7798]=_0x379a2d:_0x300529['ms'+_0x1d7798]=_0x300529['moz'+_0x1d7798]=_0x300529['webkit'+_0x1d7798]=_0x300529['o'+_0x1d7798]=_0x379a2d;

},'getVendorAttribute':function(_0x46e618,_0x4ad3a6){
var _0x32fd9b=_0x4ad3a6['charAt'](0x0)['toUpperCase']()+_0x4ad3a6['substr'](0x1);
return'undefined'!==typeof _0x46e618['imageSmoothingEnabled']?_0x46e618[_0x4ad3a6]||_0x46e618['ms'+_0x32fd9b]||_0x46e618['moz'+_0x32fd9b]||_0x46e618['o'+_0x32fd9b]:_0x46e618[_0x4ad3a6]||_0x46e618['ms'+_0x32fd9b]||_0x46e618['moz'+_0x32fd9b]||_0x46e618['webkit'+_0x32fd9b]||_0x46e618['o'+_0x32fd9b];

},'normalizeVendorAttribute':function(_0x565877,_0x18c4d3){
var _0x578589=ig['getVendorAttribute'](_0x565877,_0x18c4d3);
!_0x565877[_0x18c4d3]&&_0x578589&&(_0x565877[_0x18c4d3]=_0x578589);

},'getImagePixels':function(_0x411bcb,_0x4ae519,_0x112ea6,_0x472a45,_0x5d91a4){
var _0x3dfb26=ig['$new']('canvas');
_0x3dfb26['width']=_0x411bcb['width'],_0x3dfb26['height']=_0x411bcb['height'];
var _0x2ad643=_0x3dfb26['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3dfb26,_0x2ad643);
var _0x2dbd41=ig['getVendorAttribute'](_0x2ad643,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x2ad643,'getImageDataHD');
var _0x38885c=_0x411bcb['width']/_0x2dbd41,_0x4dcfc6=_0x411bcb['height']/_0x2dbd41;
return _0x3dfb26['width']=Math['ceil'](_0x38885c),_0x3dfb26['height']=Math['ceil'](_0x4dcfc6),_0x2ad643['drawImage'](_0x411bcb,0x0,0x0,_0x38885c,_0x4dcfc6),0x1===_0x2dbd41?_0x2ad643['getImageData'](_0x4ae519,_0x112ea6,_0x472a45,_0x5d91a4):_0x2ad643['getImageDataHD'](_0x4ae519,_0x112ea6,_0x472a45,_0x5d91a4);

},'module':function(_0x2e4b8d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x2e4b8d]&&ig['modules'][_0x2e4b8d]['body'])throw'Module\x20\x27'+_0x2e4b8d+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x2e4b8d,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x2e4b8d]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x255b85){
ig['_current']['body']=_0x255b85,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x2c017f){
ig['resources']['push'](_0x2c017f);

},'setNocache':function(_0x1e9a28){
ig['nocache']=_0x1e9a28?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1c7ee0,_0x4a948f){
ig['modules'][_0x1c7ee0]={
'name':_0x1c7ee0,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x53cc6b=ig['prefix']+ig['lib']+_0x1c7ee0['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x524420=ig['$new']('script');
_0x524420['type']='text/javascript',_0x524420['src']=_0x53cc6b,_0x524420['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x524420['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1c7ee0+'\x20at\x20'+_0x53cc6b+'\x20required\x20from\x20'+_0x4a948f;

},ig['$']('head')[0x0]['appendChild'](_0x524420);

},'_execModules':function(){
for(var _0x35912e=!0x1,_0x54dc48=0x0;
_0x54dc48<ig['_loadQueue']['length'];
_0x54dc48++){
for(var _0x25c082=ig['_loadQueue'][_0x54dc48],_0x5773a0=!0x0,_0x4b8c60=0x0;
_0x4b8c60<_0x25c082['requires']['length'];
_0x4b8c60++){
var _0x36b6ac=_0x25c082['requires'][_0x4b8c60];
ig['modules'][_0x36b6ac]?ig['modules'][_0x36b6ac]['loaded']||(_0x5773a0=!0x1):(_0x5773a0=!0x1,ig['_loadScript'](_0x36b6ac,_0x25c082['name']));

}_0x5773a0&&_0x25c082['body']&&(ig['_loadQueue']['splice'](_0x54dc48,0x1),_0x25c082['loaded']=!0x0,_0x25c082['body'](),_0x35912e=!0x0,_0x54dc48--);

}if(_0x35912e)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x35912e=[];
for(_0x54dc48=0x0;
_0x54dc48<ig['_loadQueue']['length'];
_0x54dc48++){
_0x5773a0=[],_0x36b6ac=ig['_loadQueue'][_0x54dc48]['requires'];
for(_0x4b8c60=0x0;
_0x4b8c60<_0x36b6ac['length'];
_0x4b8c60++)_0x25c082=ig['modules'][_0x36b6ac[_0x4b8c60]],(!_0x25c082||!_0x25c082['loaded'])&&_0x5773a0['push'](_0x36b6ac[_0x4b8c60]);
_0x35912e['push'](ig['_loadQueue'][_0x54dc48]['name']+'\x20(requires:\x20'+_0x5773a0['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x35912e['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x41f83a['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x41f83a['innerWidth'],'height':_0x41f83a['innerHeight']
},ig['ua']['screen']={
'width':_0x41f83a['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x41f83a['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x41f83a||_0x41f83a['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x41f83a['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x41f83a,'requestAnimationFrame');
if(_0x41f83a['requestAnimationFrame']){
var _0x789c63=0x1,_0x480006={

};
_0x41f83a['ig']['setAnimation']=function(_0x319194){
var _0x3a32f3=_0x789c63++;
_0x480006[_0x3a32f3]=!0x0;
var _0x2e5f5=function(){
_0x480006[_0x3a32f3]&&(_0x41f83a['requestAnimationFrame'](_0x2e5f5),_0x319194());

};
return _0x41f83a['requestAnimationFrame'](_0x2e5f5),_0x3a32f3;

},_0x41f83a['ig']['clearAnimation']=function(_0x442c3f){
delete _0x480006[_0x442c3f];

};

}else _0x41f83a['ig']['setAnimation']=function(_0x347b19){
return _0x41f83a['setInterval'](_0x347b19,0x3e8/0x3c);

},_0x41f83a['ig']['clearAnimation']=function(_0x28aa07){
_0x41f83a['clearInterval'](_0x28aa07);

};
var _0x311deb=!0x1,_0xce0f8f=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x2a08a5=0x0;
_0x41f83a['ig']['Class']=function(){

};
var _0x38e515=function(_0x33e6cd){
var _0x4ad279=this['prototype'],_0x1c8158={

},_0x5bfde5;
for(_0x5bfde5 in _0x33e6cd)'function'==typeof _0x33e6cd[_0x5bfde5]&&'function'==typeof _0x4ad279[_0x5bfde5]&&_0xce0f8f['test'](_0x33e6cd[_0x5bfde5])?(_0x1c8158[_0x5bfde5]=_0x4ad279[_0x5bfde5],_0x4ad279[_0x5bfde5]=function(_0x439b4c,_0x159916){
return function(){
var _0x218db4=this['parent'];
this['parent']=_0x1c8158[_0x439b4c];
var _0x28e097=_0x159916['apply'](this,arguments);
return this['parent']=_0x218db4,_0x28e097;

};

}(_0x5bfde5,_0x33e6cd[_0x5bfde5])):_0x4ad279[_0x5bfde5]=_0x33e6cd[_0x5bfde5];

};
_0x41f83a['ig']['Class']['extend']=function(_0x5c911c){
function _0x94018c(){
if(!_0x311deb){
if(this['staticInstantiate']){
var _0x1a64f8=this['staticInstantiate']['apply'](this,arguments);
if(_0x1a64f8)return _0x1a64f8;

}for(var _0x2bffa9 in this)'object'==typeof this[_0x2bffa9]&&(this[_0x2bffa9]=ig['copy'](this[_0x2bffa9]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2b2179=this['prototype'];
_0x311deb=!0x0;
var _0x9245ae=new this();
_0x311deb=!0x1;
for(var _0x40a80a in _0x5c911c)_0x9245ae[_0x40a80a]='function'==typeof _0x5c911c[_0x40a80a]&&'function'==typeof _0x2b2179[_0x40a80a]&&_0xce0f8f['test'](_0x5c911c[_0x40a80a])?function(_0x3fccc5,_0x57413e){
return function(){
var _0x285f1d=this['parent'];
this['parent']=_0x2b2179[_0x3fccc5];
var _0x53d7b4=_0x57413e['apply'](this,arguments);
return this['parent']=_0x285f1d,_0x53d7b4;

};

}(_0x40a80a,_0x5c911c[_0x40a80a]):_0x5c911c[_0x40a80a];
return _0x94018c['prototype']=_0x9245ae,_0x94018c['prototype']['constructor']=_0x94018c,_0x94018c['extend']=_0x41f83a['ig']['Class']['extend'],_0x94018c['inject']=_0x38e515,_0x94018c['classId']=_0x9245ae['classId']=++_0x2a08a5,_0x94018c;

},_0x41f83a['ImpactMixin']&&ig['merge'](ig,_0x41f83a['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x316008){
return ig['Image']['cache'][_0x316008]||null;

},'init':function(_0x53c1b1){
this['path']=_0x53c1b1,this['load']();

},'load':function(_0x138464){
this['loaded']?_0x138464&&_0x138464(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x138464||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2fd638){
var _0x3b1f5b=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x50b655=this['width']*_0x2fd638,_0x15bb72=this['height']*_0x2fd638,_0x1facc9=ig['$new']('canvas');
_0x1facc9['width']=_0x50b655,_0x1facc9['height']=_0x15bb72;
for(var _0x30665f=_0x1facc9['getContext']('2d'),_0x3a559e=_0x30665f['getImageData'](0x0,0x0,_0x50b655,_0x15bb72),_0x235cce=0x0;
_0x235cce<_0x15bb72;
_0x235cce++)for(var _0x4fbc29=0x0;
_0x4fbc29<_0x50b655;
_0x4fbc29++){
var _0x2e80b8=0x4*(Math['floor'](_0x235cce/_0x2fd638)*this['width']+Math['floor'](_0x4fbc29/_0x2fd638)),_0x2bf25c=0x4*(_0x235cce*_0x50b655+_0x4fbc29);
_0x3a559e['data'][_0x2bf25c]=_0x3b1f5b['data'][_0x2e80b8],_0x3a559e['data'][_0x2bf25c+0x1]=_0x3b1f5b['data'][_0x2e80b8+0x1],_0x3a559e['data'][_0x2bf25c+0x2]=_0x3b1f5b['data'][_0x2e80b8+0x2],_0x3a559e['data'][_0x2bf25c+0x3]=_0x3b1f5b['data'][_0x2e80b8+0x3];

}_0x30665f['putImageData'](_0x3a559e,0x0,0x0),this['data']=_0x1facc9;

},'draw':function(_0xad8fdb,_0x360fb3,_0x1f5a0a,_0x208959,_0x459dc0,_0x1be94c){
if(this['loaded']){
var _0x4740a8=ig['system']['scale'];
_0x459dc0=(_0x459dc0?_0x459dc0:this['width'])*_0x4740a8,_0x1be94c=(_0x1be94c?_0x1be94c:this['height'])*_0x4740a8,ig['system']['context']['drawImage'](this['data'],_0x1f5a0a?_0x1f5a0a*_0x4740a8:0x0,_0x208959?_0x208959*_0x4740a8:0x0,_0x459dc0,_0x1be94c,ig['system']['getDrawPos'](_0xad8fdb),ig['system']['getDrawPos'](_0x360fb3),_0x459dc0,_0x1be94c),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x5073f3,_0x28c43c,_0x5609e6,_0x4594a1,_0x154d4f,_0x588c92,_0xdd4507){
_0x154d4f=_0x154d4f?_0x154d4f:_0x4594a1;
if(this['loaded']&&!(_0x4594a1>this['width']||_0x154d4f>this['height'])){
var _0x53cd80=ig['system']['scale'],_0x368b2b=Math['floor'](_0x4594a1*_0x53cd80),_0x4de3ee=Math['floor'](_0x154d4f*_0x53cd80),_0x3dcbab=_0x588c92?-0x1:0x1,_0x255eac=_0xdd4507?-0x1:0x1;
if(_0x588c92||_0xdd4507)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3dcbab,_0x255eac);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x5609e6*_0x4594a1)%this['width']*_0x53cd80,Math['floor'](_0x5609e6*_0x4594a1/this['width'])*_0x154d4f*_0x53cd80,_0x368b2b,_0x4de3ee,ig['system']['getDrawPos'](_0x5073f3)*_0x3dcbab-(_0x588c92?_0x368b2b:0x0),ig['system']['getDrawPos'](_0x28c43c)*_0x255eac-(_0xdd4507?_0x4de3ee:0x0),_0x368b2b,_0x4de3ee),(_0x588c92||_0xdd4507)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x295061 in ig['Image']['cache'])ig['Image']['cache'][_0x295061]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5bcb78){
this['_loadMetrics'](this['data']),this['parent'](_0x5bcb78);

},'widthForString':function(_0x51583a){
if(-0x1!==_0x51583a['indexOf']('\x0a')){
_0x51583a=_0x51583a['split']('\x0a');
for(var _0x2ad5de=0x0,_0x56e2dc=0x0;
_0x56e2dc<_0x51583a['length'];
_0x56e2dc++)_0x2ad5de=Math['max'](_0x2ad5de,this['_widthForLine'](_0x51583a[_0x56e2dc]));
return _0x2ad5de;

}return this['_widthForLine'](_0x51583a);

},'_widthForLine':function(_0x29e00b){
for(var _0x4f160e=0x0,_0x9041e7=0x0;
_0x9041e7<_0x29e00b['length'];
_0x9041e7++)_0x4f160e+=this['widthMap'][_0x29e00b['charCodeAt'](_0x9041e7)-this['firstChar']]+this['letterSpacing'];
return _0x4f160e;

},'heightForString':function(_0x10cc45){
return _0x10cc45['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x4ba522,_0x767a40,_0x426add,_0x44e5a6){
'string'!=typeof _0x4ba522&&(_0x4ba522=_0x4ba522['toString']());
if(-0x1!==_0x4ba522['indexOf']('\x0a')){
_0x4ba522=_0x4ba522['split']('\x0a');
for(var _0x197493=this['height']+this['lineSpacing'],_0x3c0656=0x0;
_0x3c0656<_0x4ba522['length'];
_0x3c0656++)this['draw'](_0x4ba522[_0x3c0656],_0x767a40,_0x426add+_0x3c0656*_0x197493,_0x44e5a6);

}else{
if(_0x44e5a6==ig['Font']['ALIGN']['RIGHT']||_0x44e5a6==ig['Font']['ALIGN']['CENTER'])_0x3c0656=this['_widthForLine'](_0x4ba522),_0x767a40-=_0x44e5a6==ig['Font']['ALIGN']['CENTER']?_0x3c0656/0x2:_0x3c0656;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3c0656=0x0;
_0x3c0656<_0x4ba522['length'];
_0x3c0656++)_0x44e5a6=_0x4ba522['charCodeAt'](_0x3c0656),_0x767a40+=this['_drawChar'](_0x44e5a6-this['firstChar'],_0x767a40,_0x426add);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x4ba522['length'];

}
},'_drawChar':function(_0x398fcc,_0x339624,_0x4e7458){
if(!this['loaded']||0x0>_0x398fcc||_0x398fcc>=this['indices']['length'])return 0x0;
var _0x3dde00=ig['system']['scale'],_0x5c3baf=this['widthMap'][_0x398fcc]*_0x3dde00,_0x20e962=(this['height']-0x2)*_0x3dde00;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x398fcc]*_0x3dde00,0x0,_0x5c3baf,_0x20e962,ig['system']['getDrawPos'](_0x339624),ig['system']['getDrawPos'](_0x4e7458),_0x5c3baf,_0x20e962),this['widthMap'][_0x398fcc]+this['letterSpacing'];

},'_loadMetrics':function(_0x505ea6){
this['height']=_0x505ea6['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x2647f6=ig['getImagePixels'](_0x505ea6,0x0,_0x505ea6['height']-0x1,_0x505ea6['width'],0x1),_0x56f8af=0x0,_0x8dfcd7=0x0,_0x21ef14=0x0;
_0x21ef14<_0x505ea6['width'];
_0x21ef14++){
var _0x24e417=0x4*_0x21ef14+0x3;
0x7f<_0x2647f6['data'][_0x24e417]?_0x8dfcd7++:0x80>_0x2647f6['data'][_0x24e417]&&_0x8dfcd7&&(this['widthMap']['push'](_0x8dfcd7),this['indices']['push'](_0x21ef14-_0x8dfcd7),_0x56f8af++,_0x8dfcd7=0x0);

}this['widthMap']['push'](_0x8dfcd7),this['indices']['push'](_0x21ef14-_0x8dfcd7);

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
for(var _0x52c563=new Audio(),_0x4c5b6d=0x0;
_0x4c5b6d<ig['Sound']['use']['length'];
_0x4c5b6d++){
var _0xc2dcdb=ig['Sound']['use'][_0x4c5b6d];
if(_0x52c563['canPlayType'](_0xc2dcdb['mime'])){
this['format']=_0xc2dcdb;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x21a696,_0x8d3884,_0x5f208e){
var _0x2bacb1=ig['prefix']+_0x21a696['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x21a696]){
if(_0x8d3884&&this['clips'][_0x21a696]['length']<ig['Sound']['channels'])for(_0x8d3884=this['clips'][_0x21a696]['length'];
_0x8d3884<ig['Sound']['channels'];
_0x8d3884++){
var _0x406a8d=new Audio(_0x2bacb1);
_0x406a8d['load'](),this['clips'][_0x21a696]['push'](_0x406a8d);

}return this['clips'][_0x21a696][0x0];

}var _0x5a8d4f=new Audio(_0x2bacb1);
_0x5f208e&&(_0x5a8d4f['addEventListener']('canplaythrough',function _0x3f1355(_0x1929fc){
_0x5a8d4f['removeEventListener']('canplaythrough',_0x3f1355,!0x1),_0x5f208e(_0x21a696,!0x0,_0x1929fc);

},!0x1),_0x5a8d4f['addEventListener']('error',function(_0x1cf3d3){
_0x5f208e(_0x21a696,!0x1,_0x1cf3d3);

},!0x1)),_0x5a8d4f['preload']='auto',_0x5a8d4f['load'](),this['clips'][_0x21a696]=[_0x5a8d4f];
if(_0x8d3884){
for(_0x8d3884=0x1;
_0x8d3884<ig['Sound']['channels'];
_0x8d3884++)_0x406a8d=new Audio(_0x2bacb1),_0x406a8d['load'](),this['clips'][_0x21a696]['push'](_0x406a8d);

}return _0x5a8d4f;

},'get':function(_0x4e69ea){
_0x4e69ea=this['clips'][_0x4e69ea];
for(var _0x20cecc=0x0,_0x368567;
_0x368567=_0x4e69ea[_0x20cecc++];
)if(_0x368567['paused']||_0x368567['ended'])return _0x368567['ended']&&(_0x368567['currentTime']=0x0),_0x368567;
return _0x4e69ea[0x0]['pause'](),_0x4e69ea[0x0]['currentTime']=0x0,_0x4e69ea[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x2b4698,_0x309d59){
if(ig['Sound']['enabled']){
var _0x1eed67=ig['soundManager']['load'](_0x2b4698 instanceof ig['Sound']?_0x2b4698['path']:_0x2b4698,!0x1);
_0x1eed67['loop']=this['_loop'],_0x1eed67['volume']=this['_volume'],_0x1eed67['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1eed67),_0x309d59&&(this['namedTracks'][_0x309d59]=_0x1eed67),this['currentTrack']||(this['currentTrack']=_0x1eed67);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x51d950){
if(_0x51d950&&this['namedTracks'][_0x51d950])_0x51d950=this['namedTracks'][_0x51d950],_0x51d950!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x51d950);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x10be33){
this['_loop']=_0x10be33;
for(var _0x17d8a5 in this['tracks'])this['tracks'][_0x17d8a5]['loop']=_0x10be33;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x59f655){
this['_volume']=_0x59f655['limit'](0x0,0x1);
for(var _0x1ae902 in this['tracks'])this['tracks'][_0x1ae902]['volume']=this['_volume'];

},'fadeOut':function(_0x42b809){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x42b809),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4080a2=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4080a2?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4080a2;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x545cfa,_0x3d1c24){
this['path']=_0x545cfa,this['multiChannel']=!0x1!==_0x3d1c24,this['load']();

},'load':function(_0x4888dd){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4888dd):ig['addResource'](this):_0x4888dd&&_0x4888dd(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x34b426,_0x49fc42){
this['gameClass']=_0x34b426,this['resources']=_0x49fc42,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x590a95=0x0;
_0x590a95<this['resources']['length'];
_0x590a95++)this['_unloaded']['push'](this['resources'][_0x590a95]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x565fdf=0x0;
_0x565fdf<this['resources']['length'];
_0x565fdf++)this['loadResource'](this['resources'][_0x565fdf]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3a82dc){
_0x3a82dc['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x487c1e,_0x3111dc){
if(_0x3111dc)this['_unloaded']['erase'](_0x487c1e);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x487c1e;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3b6cb1){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x3b6cb1||0x0;

},'set':function(_0x57a2b4){
this['target']=_0x57a2b4||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x56489f=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x56489f;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x172d25=Date['now']();
ig['Timer']['time']+=Math['min']((_0x172d25-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x172d25;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x41c035,_0x24584b,_0x30eca7,_0x2ad42c,_0x3616be){
this['fps']=_0x24584b,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x41c035),this['resize'](_0x30eca7,_0x2ad42c,_0x3616be),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x60677c,_0x39e083,_0xbf0b1){
this['width']=_0x60677c,this['height']=_0x39e083,this['scale']=_0xbf0b1||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4778f9){
this['running']?this['newGameClass']=_0x4778f9:this['setGameNow'](_0x4778f9);

},'setGameNow':function(_0x3062c9){
ig['game']=new _0x3062c9(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x3a643c){
if('function'==typeof _0x3a643c['run'])this['delegate']=_0x3a643c,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x2e84a6){
this['context']['fillStyle']=_0x2e84a6,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x412821){
return Math['round'](_0x412821)*this['scale'];

},'SMOOTH':function(_0x5df007){
return Math['round'](_0x5df007*this['scale']);

},'SUBPIXEL':function(_0x4e0a1){
return _0x4e0a1*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x1b32ed,_0x1d81ce){
ig['setVendorAttribute'](_0x1d81ce,'imageSmoothingEnabled',!0x1),_0x1b32ed['style']['imageRendering']='-moz-crisp-edges',_0x1b32ed['style']['imageRendering']='-o-crisp-edges',_0x1b32ed['style']['imageRendering']='-webkit-optimize-contrast',_0x1b32ed['style']['imageRendering']='crisp-edges',_0x1b32ed['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x11c7a9,_0x50ae64){
ig['setVendorAttribute'](_0x50ae64,'imageSmoothingEnabled',!0x0),_0x11c7a9['style']['imageRendering']='',_0x11c7a9['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x21d620){
var _0x3544c2=this['bindings'][0x0>_0x21d620['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x3544c2&&(this['actions'][_0x3544c2]=!0x0,this['presses'][_0x3544c2]=!0x0,this['delayedKeyup'][_0x3544c2]=!0x0,_0x21d620['stopPropagation'](),_0x21d620['preventDefault']());

},'mousemove':function(_0x26366a){
var _0x536cb0=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x13164f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x13164f=ig['system']['canvas']['getBoundingClientRect']()),_0x26366a=_0x26366a['touches']?_0x26366a['touches'][0x0]:_0x26366a,this['mouse']['x']=(_0x26366a['clientX']-_0x13164f['left'])/_0x536cb0,this['mouse']['y']=(_0x26366a['clientY']-_0x13164f['top'])/_0x536cb0;

},'contextmenu':function(_0x534694){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x534694['stopPropagation'](),_0x534694['preventDefault']());

},'keydown':function(_0x333f08){
var _0x235d76=_0x333f08['target']['tagName'];
if(!('INPUT'==_0x235d76||'TEXTAREA'==_0x235d76)){
if(_0x235d76='keydown'==_0x333f08['type']?_0x333f08['keyCode']:0x2==_0x333f08['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x235d76&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x333f08['type']||'mousedown'==_0x333f08['type'])&&this['mousemove'](_0x333f08),_0x235d76=this['bindings'][_0x235d76])this['actions'][_0x235d76]=!0x0,this['locks'][_0x235d76]||(this['presses'][_0x235d76]=!0x0,this['locks'][_0x235d76]=!0x0),_0x333f08['preventDefault']();

}
},'keyup':function(_0x1c14bb){
var _0x49b845=_0x1c14bb['target']['tagName'];
if(!('INPUT'==_0x49b845||'TEXTAREA'==_0x49b845)){
if(_0x49b845=this['bindings']['keyup'==_0x1c14bb['type']?_0x1c14bb['keyCode']:0x2==_0x1c14bb['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x49b845]=!0x0,_0x1c14bb['preventDefault']();

}
},'devicemotion':function(_0x411f27){
this['accel']=_0x411f27['accelerationIncludingGravity'];

},'bind':function(_0x10253f,_0x46a9c4){
0x0>_0x10253f?this['initMouse']():0x0<_0x10253f&&this['initKeyboard'](),this['bindings'][_0x10253f]=_0x46a9c4;

},'bindTouch':function(_0xf5fd1b,_0x312306){
var _0x3dbc0f=ig['$'](_0xf5fd1b),_0x12c1e8=this;
_0x3dbc0f['addEventListener']('touchstart',function(_0x594c51){
_0x12c1e8['touchStart'](_0x594c51,_0x312306);

},!0x1),_0x3dbc0f['addEventListener']('touchend',function(_0xad3cea){
_0x12c1e8['touchEnd'](_0xad3cea,_0x312306);

},!0x1),_0x3dbc0f['addEventListener']('MSPointerDown',function(_0x4fba46){
_0x12c1e8['touchStart'](_0x4fba46,_0x312306);

},!0x1),_0x3dbc0f['addEventListener']('MSPointerUp',function(_0x4015a){
_0x12c1e8['touchEnd'](_0x4015a,_0x312306);

},!0x1);

},'unbind':function(_0x427b83){
this['delayedKeyup'][this['bindings'][_0x427b83]]=!0x0,this['bindings'][_0x427b83]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x165083){
return this['actions'][_0x165083];

},'pressed':function(_0x2295f4){
return this['presses'][_0x2295f4];

},'released':function(_0x395ba6){
return!!this['delayedKeyup'][_0x395ba6];

},'clearPressed':function(){
for(var _0x269642 in this['delayedKeyup'])this['actions'][_0x269642]=!0x1,this['locks'][_0x269642]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x5ad753,_0x2a765d){
return this['actions'][_0x2a765d]=!0x0,this['presses'][_0x2a765d]=!0x0,_0x5ad753['stopPropagation'](),_0x5ad753['preventDefault'](),!0x1;

},'touchEnd':function(_0x58b7f4,_0x23d835){
return this['delayedKeyup'][_0x23d835]=!0x0,_0x58b7f4['stopPropagation'](),_0x58b7f4['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x1d5c22,_0x2d3aba,_0x317d1a,_0x29b96f,_0x86edf0,_0x1856d4,_0x197bf3){
ig['system']=new ig['System'](_0x1d5c22,_0x317d1a,_0x29b96f,_0x86edf0,_0x1856d4||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x197bf3||ig['Loader'])(_0x2d3aba,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x405eb6,_0x2f28e3,_0x2da86c){
this['width']=_0x2f28e3,this['height']=_0x2da86c,this['image']=new ig['Image'](_0x405eb6);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2e9aee,_0x53cf16,_0x36ef2e,_0x1ae393){
this['sheet']=_0x2e9aee,this['pivot']={
'x':_0x2e9aee['width']/0x2,'y':_0x2e9aee['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x53cf16,this['sequence']=_0x36ef2e,this['stop']=!!_0x1ae393,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x2a1ce0){
this['timer']['set'](this['frameTime']*-_0x2a1ce0-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x584847=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x584847/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x584847%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x574eca,_0x20537e){
var _0x2ea240=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x574eca>ig['system']['width']||_0x20537e>ig['system']['height']||(0x0>_0x574eca+_0x2ea240||0x0>_0x20537e+_0x2ea240)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x574eca,_0x20537e,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x574eca+this['pivot']['x']),ig['system']['getDrawPos'](_0x20537e+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x510413,_0x5f5bd1,_0x5bcbd5){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x510413,this['pos']['y']=this['last']['y']=_0x5f5bd1,ig['merge'](this,_0x5bcbd5);

},'reset':function(_0xa72e39,_0x171fcc,_0x3fbcfc){
var _0x19ef71=this['constructor']['prototype'];
this['pos']['x']=_0xa72e39,this['pos']['y']=_0x171fcc,this['last']['x']=_0xa72e39,this['last']['y']=_0x171fcc,this['vel']['x']=_0x19ef71['vel']['x'],this['vel']['y']=_0x19ef71['vel']['y'],this['accel']['x']=_0x19ef71['accel']['x'],this['accel']['y']=_0x19ef71['accel']['y'],this['health']=_0x19ef71['health'],this['_killed']=_0x19ef71['_killed'],this['standing']=_0x19ef71['standing'],this['type']=_0x19ef71['type'],this['checkAgainst']=_0x19ef71['checkAgainst'],this['collides']=_0x19ef71['collides'],ig['merge'](this,_0x3fbcfc);

},'addAnim':function(_0x5556db,_0x386c34,_0x5289f2,_0x23de0f){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5556db+'\x20to.';
return _0x386c34=new ig['Animation'](this['animSheet'],_0x386c34,_0x5289f2,_0x23de0f),this['anims'][_0x5556db]=_0x386c34,this['currentAnim']||(this['currentAnim']=_0x386c34),_0x386c34;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xa581d9=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xa581d9),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5a5027,_0xbe44c9,_0x254265,_0x270193){
return _0xbe44c9?(_0x5a5027+_0xbe44c9*ig['system']['tick'])['limit'](-_0x270193,_0x270193):_0x254265?(_0xbe44c9=_0x254265*ig['system']['tick'],0x0<_0x5a5027-_0xbe44c9?_0x5a5027-_0xbe44c9:0x0>_0x5a5027+_0xbe44c9?_0x5a5027+_0xbe44c9:0x0):_0x5a5027['limit'](-_0x270193,_0x270193);

},'handleMovementTrace':function(_0x4fef88){
this['standing']=!0x1,_0x4fef88['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4fef88['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4fef88['collision']['slope']){
var _0x4c3853=_0x4fef88['collision']['slope'];
if(0x0<this['bounciness']){
var _0x227a59=this['vel']['x']*_0x4c3853['nx']+this['vel']['y']*_0x4c3853['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4c3853['nx']*_0x227a59)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4c3853['ny']*_0x227a59)*this['bounciness'];

}else _0x227a59=(this['vel']['x']*_0x4c3853['x']+this['vel']['y']*_0x4c3853['y'])/(_0x4c3853['x']*_0x4c3853['x']+_0x4c3853['y']*_0x4c3853['y']),this['vel']['x']=_0x4c3853['x']*_0x227a59,this['vel']['y']=_0x4c3853['y']*_0x227a59,_0x4c3853=Math['atan2'](_0x4c3853['x'],_0x4c3853['y']),_0x4c3853>this['slopeStanding']['min']&&_0x4c3853<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4fef88['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x4e6a6e){
this['health']-=_0x4e6a6e,0x0>=this['health']&&this['kill']();

},'touches':function(_0xfd928e){
return!(this['pos']['x']>=_0xfd928e['pos']['x']+_0xfd928e['size']['x']||this['pos']['x']+this['size']['x']<=_0xfd928e['pos']['x']||this['pos']['y']>=_0xfd928e['pos']['y']+_0xfd928e['size']['y']||this['pos']['y']+this['size']['y']<=_0xfd928e['pos']['y']);

},'distanceTo':function(_0x53459d){
var _0x396f4a=this['pos']['x']+this['size']['x']/0x2-(_0x53459d['pos']['x']+_0x53459d['size']['x']/0x2);
return _0x53459d=this['pos']['y']+this['size']['y']/0x2-(_0x53459d['pos']['y']+_0x53459d['size']['y']/0x2),Math['sqrt'](_0x396f4a*_0x396f4a+_0x53459d*_0x53459d);

},'angleTo':function(_0x31b7a6){
return Math['atan2'](_0x31b7a6['pos']['y']+_0x31b7a6['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x31b7a6['pos']['x']+_0x31b7a6['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0xc14c10,_0x5bfcc7){
_0xc14c10['checkAgainst']&_0x5bfcc7['type']&&_0xc14c10['check'](_0x5bfcc7),_0x5bfcc7['checkAgainst']&_0xc14c10['type']&&_0x5bfcc7['check'](_0xc14c10),_0xc14c10['collides']&&_0x5bfcc7['collides']&&_0xc14c10['collides']+_0x5bfcc7['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0xc14c10,_0x5bfcc7);

},ig['Entity']['solveCollision']=function(_0x56fa65,_0x4cd01){
var _0x4416c1=null;
if(_0x56fa65['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4cd01['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4416c1=_0x56fa65;
else{
if(_0x4cd01['collides']==ig['Entity']['COLLIDES']['LITE']||_0x56fa65['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4416c1=_0x4cd01;

}_0x56fa65['last']['x']+_0x56fa65['size']['x']>_0x4cd01['last']['x']&&_0x56fa65['last']['x']<_0x4cd01['last']['x']+_0x4cd01['size']['x']?(_0x56fa65['last']['y']<_0x4cd01['last']['y']?ig['Entity']['seperateOnYAxis'](_0x56fa65,_0x4cd01,_0x4416c1):ig['Entity']['seperateOnYAxis'](_0x4cd01,_0x56fa65,_0x4416c1),_0x56fa65['collideWith'](_0x4cd01,'y'),_0x4cd01['collideWith'](_0x56fa65,'y')):_0x56fa65['last']['y']+_0x56fa65['size']['y']>_0x4cd01['last']['y']&&_0x56fa65['last']['y']<_0x4cd01['last']['y']+_0x4cd01['size']['y']&&(_0x56fa65['last']['x']<_0x4cd01['last']['x']?ig['Entity']['seperateOnXAxis'](_0x56fa65,_0x4cd01,_0x4416c1):ig['Entity']['seperateOnXAxis'](_0x4cd01,_0x56fa65,_0x4416c1),_0x56fa65['collideWith'](_0x4cd01,'x'),_0x4cd01['collideWith'](_0x56fa65,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x55789b,_0x4b08c9,_0x351dc8){
var _0x47fad0=_0x55789b['pos']['x']+_0x55789b['size']['x']-_0x4b08c9['pos']['x'];
_0x351dc8?(_0x351dc8['vel']['x']=-_0x351dc8['vel']['x']*_0x351dc8['bounciness']+(_0x55789b===_0x351dc8?_0x4b08c9:_0x55789b)['vel']['x'],_0x4b08c9=ig['game']['collisionMap']['trace'](_0x351dc8['pos']['x'],_0x351dc8['pos']['y'],_0x351dc8==_0x55789b?-_0x47fad0:_0x47fad0,0x0,_0x351dc8['size']['x'],_0x351dc8['size']['y']),_0x351dc8['pos']['x']=_0x4b08c9['pos']['x']):(_0x351dc8=(_0x55789b['vel']['x']-_0x4b08c9['vel']['x'])/0x2,_0x55789b['vel']['x']=-_0x351dc8,_0x4b08c9['vel']['x']=_0x351dc8,_0x351dc8=ig['game']['collisionMap']['trace'](_0x55789b['pos']['x'],_0x55789b['pos']['y'],-_0x47fad0/0x2,0x0,_0x55789b['size']['x'],_0x55789b['size']['y']),_0x55789b['pos']['x']=Math['floor'](_0x351dc8['pos']['x']),_0x55789b=ig['game']['collisionMap']['trace'](_0x4b08c9['pos']['x'],_0x4b08c9['pos']['y'],_0x47fad0/0x2,0x0,_0x4b08c9['size']['x'],_0x4b08c9['size']['y']),_0x4b08c9['pos']['x']=Math['ceil'](_0x55789b['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x12de6f,_0x2e2c96,_0x1ff62c){
var _0x29b2ca=_0x12de6f['pos']['y']+_0x12de6f['size']['y']-_0x2e2c96['pos']['y'];
if(_0x1ff62c){
_0x2e2c96=_0x12de6f===_0x1ff62c?_0x2e2c96:_0x12de6f,_0x1ff62c['vel']['y']=-_0x1ff62c['vel']['y']*_0x1ff62c['bounciness']+_0x2e2c96['vel']['y'];
var _0xd9af4=0x0;
_0x1ff62c==_0x12de6f&&Math['abs'](_0x1ff62c['vel']['y']-_0x2e2c96['vel']['y'])<_0x1ff62c['minBounceVelocity']&&(_0x1ff62c['standing']=!0x0,_0xd9af4=_0x2e2c96['vel']['x']*ig['system']['tick']),_0x12de6f=ig['game']['collisionMap']['trace'](_0x1ff62c['pos']['x'],_0x1ff62c['pos']['y'],_0xd9af4,_0x1ff62c==_0x12de6f?-_0x29b2ca:_0x29b2ca,_0x1ff62c['size']['x'],_0x1ff62c['size']['y']),_0x1ff62c['pos']['y']=_0x12de6f['pos']['y'],_0x1ff62c['pos']['x']=_0x12de6f['pos']['x'];

}else ig['game']['gravity']&&(_0x2e2c96['standing']||0x0<_0x12de6f['vel']['y'])?(_0x1ff62c=ig['game']['collisionMap']['trace'](_0x12de6f['pos']['x'],_0x12de6f['pos']['y'],0x0,-(_0x12de6f['pos']['y']+_0x12de6f['size']['y']-_0x2e2c96['pos']['y']),_0x12de6f['size']['x'],_0x12de6f['size']['y']),_0x12de6f['pos']['y']=_0x1ff62c['pos']['y'],0x0<_0x12de6f['bounciness']&&_0x12de6f['vel']['y']>_0x12de6f['minBounceVelocity']?_0x12de6f['vel']['y']*=-_0x12de6f['bounciness']:(_0x12de6f['standing']=!0x0,_0x12de6f['vel']['y']=0x0)):(_0x1ff62c=(_0x12de6f['vel']['y']-_0x2e2c96['vel']['y'])/0x2,_0x12de6f['vel']['y']=-_0x1ff62c,_0x2e2c96['vel']['y']=_0x1ff62c,_0xd9af4=_0x2e2c96['vel']['x']*ig['system']['tick'],_0x1ff62c=ig['game']['collisionMap']['trace'](_0x12de6f['pos']['x'],_0x12de6f['pos']['y'],_0xd9af4,-_0x29b2ca/0x2,_0x12de6f['size']['x'],_0x12de6f['size']['y']),_0x12de6f['pos']['y']=_0x1ff62c['pos']['y'],_0x12de6f=ig['game']['collisionMap']['trace'](_0x2e2c96['pos']['x'],_0x2e2c96['pos']['y'],0x0,_0x29b2ca/0x2,_0x2e2c96['size']['x'],_0x2e2c96['size']['y']),_0x2e2c96['pos']['y']=_0x12de6f['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x1df9ca,_0x273f26){
this['tilesize']=_0x1df9ca,this['data']=_0x273f26,this['height']=_0x273f26['length'],this['width']=_0x273f26[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x123f20,_0x189ca6){
var _0x3592df=Math['floor'](_0x123f20/this['tilesize']),_0x2c796a=Math['floor'](_0x189ca6/this['tilesize']);
return 0x0<=_0x3592df&&_0x3592df<this['width']&&0x0<=_0x2c796a&&_0x2c796a<this['height']?this['data'][_0x2c796a][_0x3592df]:0x0;

},'setTile':function(_0x39c2a0,_0xf2a0cc,_0x1bf210){
_0x39c2a0=Math['floor'](_0x39c2a0/this['tilesize']),_0xf2a0cc=Math['floor'](_0xf2a0cc/this['tilesize']),0x0<=_0x39c2a0&&_0x39c2a0<this['width']&&0x0<=_0xf2a0cc&&_0xf2a0cc<this['height']&&(this['data'][_0xf2a0cc][_0x39c2a0]=_0x1bf210);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x142e10,_0x14dbda,_0x524c53){
this['parent'](_0x142e10,_0x14dbda),this['tiledef']=_0x524c53||ig['CollisionMap']['defaultTileDef'];
for(var _0x49b7f4 in this['tiledef'])_0x49b7f4|0x0>this['lastSlope']&&(this['lastSlope']=_0x49b7f4|0x0);

},'trace':function(_0x5832ec,_0x3754dd,_0x4ab812,_0x5582fe,_0x229ed3,_0x3db23d){
var _0x5e2add={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5832ec,'y':_0x3754dd
},'tile':{
'x':0x0,'y':0x0
}
},_0x4ce041=Math['ceil'](Math['max'](Math['abs'](_0x4ab812),Math['abs'](_0x5582fe))/this['tilesize']);
if(0x1<_0x4ce041){
for(var _0x267413=_0x4ab812/_0x4ce041,_0x109d10=_0x5582fe/_0x4ce041,_0xe8bbbe=0x0;
_0xe8bbbe<_0x4ce041&&(_0x267413||_0x109d10)&&!(this['_traceStep'](_0x5e2add,_0x5832ec,_0x3754dd,_0x267413,_0x109d10,_0x229ed3,_0x3db23d,_0x4ab812,_0x5582fe,_0xe8bbbe),_0x5832ec=_0x5e2add['pos']['x'],_0x3754dd=_0x5e2add['pos']['y'],_0x5e2add['collision']['x']&&(_0x4ab812=_0x267413=0x0),_0x5e2add['collision']['y']&&(_0x5582fe=_0x109d10=0x0),_0x5e2add['collision']['slope']);
_0xe8bbbe++);

}else this['_traceStep'](_0x5e2add,_0x5832ec,_0x3754dd,_0x4ab812,_0x5582fe,_0x229ed3,_0x3db23d,_0x4ab812,_0x5582fe,0x0);
return _0x5e2add;

},'_traceStep':function(_0x2f131e,_0x102e77,_0x66a391,_0x55bdfe,_0x5d53be,_0x3dc362,_0x486321,_0xce99d3,_0x5237c1,_0x46aaf6){
_0x2f131e['pos']['x']+=_0x55bdfe,_0x2f131e['pos']['y']+=_0x5d53be;
var _0x3b98f6=0x0;
if(_0x55bdfe){
var _0x3fea1f=0x0<_0x55bdfe?_0x3dc362:0x0,_0x31bdf8=0x0>_0x55bdfe?this['tilesize']:0x0,_0x3b98f6=Math['max'](Math['floor'](_0x66a391/this['tilesize']),0x0),_0x779a0b=Math['min'](Math['ceil']((_0x66a391+_0x486321)/this['tilesize']),this['height']);
_0x55bdfe=Math['floor']((_0x2f131e['pos']['x']+_0x3fea1f)/this['tilesize']);
var _0x230a69=Math['floor']((_0x102e77+_0x3fea1f)/this['tilesize']);
if(0x0<_0x46aaf6||_0x55bdfe==_0x230a69||0x0>_0x230a69||_0x230a69>=this['width'])_0x230a69=-0x1;
if(0x0<=_0x55bdfe&&_0x55bdfe<this['width']){
for(var _0x487167=_0x3b98f6;
_0x487167<_0x779a0b&&!(-0x1!=_0x230a69&&(_0x3b98f6=this['data'][_0x487167][_0x230a69],0x1<_0x3b98f6&&_0x3b98f6<=this['lastSlope']&&this['_checkTileDef'](_0x2f131e,_0x3b98f6,_0x102e77,_0x66a391,_0xce99d3,_0x5237c1,_0x3dc362,_0x486321,_0x230a69,_0x487167)));
_0x487167++)if(_0x3b98f6=this['data'][_0x487167][_0x55bdfe],0x1==_0x3b98f6||_0x3b98f6>this['lastSlope']||0x1<_0x3b98f6&&this['_checkTileDef'](_0x2f131e,_0x3b98f6,_0x102e77,_0x66a391,_0xce99d3,_0x5237c1,_0x3dc362,_0x486321,_0x55bdfe,_0x487167)){
if(0x1<_0x3b98f6&&_0x3b98f6<=this['lastSlope']&&_0x2f131e['collision']['slope'])break;
_0x2f131e['collision']['x']=!0x0,_0x2f131e['tile']['x']=_0x3b98f6,_0x102e77=_0x2f131e['pos']['x']=_0x55bdfe*this['tilesize']-_0x3fea1f+_0x31bdf8,_0xce99d3=0x0;
break;

}
}
}if(_0x5d53be){
_0x3fea1f=0x0<_0x5d53be?_0x486321:0x0,_0x5d53be=0x0>_0x5d53be?this['tilesize']:0x0,_0x3b98f6=Math['max'](Math['floor'](_0x2f131e['pos']['x']/this['tilesize']),0x0),_0x31bdf8=Math['min'](Math['ceil']((_0x2f131e['pos']['x']+_0x3dc362)/this['tilesize']),this['width']),_0x487167=Math['floor']((_0x2f131e['pos']['y']+_0x3fea1f)/this['tilesize']),_0x779a0b=Math['floor']((_0x66a391+_0x3fea1f)/this['tilesize']);
if(0x0<_0x46aaf6||_0x487167==_0x779a0b||0x0>_0x779a0b||_0x779a0b>=this['height'])_0x779a0b=-0x1;
if(0x0<=_0x487167&&_0x487167<this['height']){
for(_0x55bdfe=_0x3b98f6;
_0x55bdfe<_0x31bdf8&&!(-0x1!=_0x779a0b&&(_0x3b98f6=this['data'][_0x779a0b][_0x55bdfe],0x1<_0x3b98f6&&_0x3b98f6<=this['lastSlope']&&this['_checkTileDef'](_0x2f131e,_0x3b98f6,_0x102e77,_0x66a391,_0xce99d3,_0x5237c1,_0x3dc362,_0x486321,_0x55bdfe,_0x779a0b)));
_0x55bdfe++)if(_0x3b98f6=this['data'][_0x487167][_0x55bdfe],0x1==_0x3b98f6||_0x3b98f6>this['lastSlope']||0x1<_0x3b98f6&&this['_checkTileDef'](_0x2f131e,_0x3b98f6,_0x102e77,_0x66a391,_0xce99d3,_0x5237c1,_0x3dc362,_0x486321,_0x55bdfe,_0x487167)){
if(0x1<_0x3b98f6&&_0x3b98f6<=this['lastSlope']&&_0x2f131e['collision']['slope'])break;
_0x2f131e['collision']['y']=!0x0,_0x2f131e['tile']['y']=_0x3b98f6,_0x2f131e['pos']['y']=_0x487167*this['tilesize']-_0x3fea1f+_0x5d53be;
break;

}
}
}
},'_checkTileDef':function(_0x5c76ed,_0x219cb5,_0x5286ae,_0x6bf099,_0x5dc433,_0xe680a1,_0x175291,_0x45fe56,_0x121b03,_0x32aab2){
var _0x1840de=this['tiledef'][_0x219cb5];
if(!_0x1840de)return!0x1;
_0x219cb5=(_0x1840de[0x2]-_0x1840de[0x0])*this['tilesize'];
var _0x2a021f=(_0x1840de[0x3]-_0x1840de[0x1])*this['tilesize'],_0x2179e5=_0x1840de[0x4];
_0x175291=_0x5286ae+_0x5dc433+(0x0>_0x2a021f?_0x175291:0x0)-(_0x121b03+_0x1840de[0x0])*this['tilesize'],_0x45fe56=_0x6bf099+_0xe680a1+(0x0<_0x219cb5?_0x45fe56:0x0)-(_0x32aab2+_0x1840de[0x1])*this['tilesize'];
if(0x0<_0x219cb5*_0x45fe56-_0x2a021f*_0x175291){
if(0x0>_0x5dc433*-_0x2a021f+_0xe680a1*_0x219cb5)return _0x2179e5;
_0x121b03=Math['sqrt'](_0x219cb5*_0x219cb5+_0x2a021f*_0x2a021f),_0x32aab2=_0x2a021f/_0x121b03,_0x121b03=-_0x219cb5/_0x121b03;
var _0x1dc662=_0x175291*_0x32aab2+_0x45fe56*_0x121b03,_0x1840de=_0x32aab2*_0x1dc662,_0x1dc662=_0x121b03*_0x1dc662;
if(_0x1840de*_0x1840de+_0x1dc662*_0x1dc662>=_0x5dc433*_0x5dc433+_0xe680a1*_0xe680a1)return _0x2179e5||0.5>_0x219cb5*(_0x45fe56-_0xe680a1)-_0x2a021f*(_0x175291-_0x5dc433);
return _0x5c76ed['pos']['x']=_0x5286ae+_0x5dc433-_0x1840de,_0x5c76ed['pos']['y']=_0x6bf099+_0xe680a1-_0x1dc662,_0x5c76ed['collision']['slope']={
'x':_0x219cb5,'y':_0x2a021f,'nx':_0x32aab2,'ny':_0x121b03
},!0x0;

}return!0x1;

}
});
var _0x3adb88=0x1/0x3,_0x451852=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x451852,!0x0],0x6:[0x0,_0x451852,0x1,_0x3adb88,!0x0],0x7:[0x0,_0x3adb88,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x451852,0x1,0x1,0x0,!0x0],0x2b:[_0x3adb88,0x1,_0x451852,0x0,!0x0],0x36:[0x0,0x1,_0x3adb88,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3adb88,!0x0],0x1c:[0x0,_0x3adb88,0x1,_0x451852,!0x0],0x1d:[0x0,_0x451852,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3adb88,0x1,!0x0],0x2c:[_0x3adb88,0x0,_0x451852,0x1,!0x0],0x37:[_0x451852,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3adb88,0x0,0x0,!0x0],0x11:[0x1,_0x451852,0x0,_0x3adb88,!0x0],0x12:[0x1,0x1,0x0,_0x451852,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3adb88,0x1,0x0,0x0,!0x0],0x29:[_0x451852,0x1,_0x3adb88,0x0,!0x0],0x34:[0x1,0x1,_0x451852,0x0,!0x0],0x26:[0x1,_0x451852,0x0,0x1,!0x0],0x27:[0x1,_0x3adb88,0x0,_0x451852,!0x0],0x28:[0x1,0x0,0x0,_0x3adb88,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x451852,0x1,!0x0],0x2a:[_0x451852,0x0,_0x3adb88,0x1,!0x0],0x35:[_0x3adb88,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x25700c,_0xe964e1,_0x27c2a7,_0x3a930a){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x25700c+_0x27c2a7,'y':_0xe964e1+_0x3a930a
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

},'init':function(_0x26d013,_0x52c8ae,_0x44ff9a){
this['parent'](_0x26d013,_0x52c8ae),this['setTileset'](_0x44ff9a);

},'setTileset':function(_0x3f3020){
this['tilesetName']=_0x3f3020 instanceof ig['Image']?_0x3f3020['path']:_0x3f3020,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5ac352,_0x2984d9){
this['scroll']['x']=_0x5ac352/this['distance'],this['scroll']['y']=_0x2984d9/this['distance'];

},'preRenderMapToChunks':function(){
var _0x162f65=this['width']*this['tilesize']*ig['system']['scale'],_0x188e74=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x162f65,_0x188e74),this['chunkSize']);
var _0x44a46a=Math['ceil'](_0x162f65/this['chunkSize']),_0x453f50=Math['ceil'](_0x188e74/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x42f342=0x0;
_0x42f342<_0x453f50;
_0x42f342++){
this['preRenderedChunks'][_0x42f342]=[];
for(var _0x3c07c4=0x0;
_0x3c07c4<_0x44a46a;
_0x3c07c4++)this['preRenderedChunks'][_0x42f342][_0x3c07c4]=this['preRenderChunk'](_0x3c07c4,_0x42f342,_0x3c07c4==_0x44a46a-0x1?_0x162f65-_0x3c07c4*this['chunkSize']:this['chunkSize'],_0x42f342==_0x453f50-0x1?_0x188e74-_0x42f342*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3ff8e2,_0x9aa4fe,_0x4427b9,_0x56ecda){
var _0x1da843=_0x4427b9/this['tilesize']/ ig['system']['scale']+0x1,_0x10b171=_0x56ecda/this['tilesize']/ ig['system']['scale']+0x1,_0x30549c=_0x3ff8e2*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x10d8c6=_0x9aa4fe*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3ff8e2=Math['floor'](_0x3ff8e2*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x9aa4fe=Math['floor'](_0x9aa4fe*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x49f5d0=ig['$new']('canvas');
_0x49f5d0['width']=_0x4427b9,_0x49f5d0['height']=_0x56ecda,_0x49f5d0['retinaResolutionEnabled']=!0x1,_0x56ecda=_0x49f5d0['getContext']('2d'),ig['System']['scaleMode'](_0x49f5d0,_0x56ecda),_0x4427b9=ig['system']['context'],ig['system']['context']=_0x56ecda;
for(_0x56ecda=0x0;
_0x56ecda<_0x1da843;
_0x56ecda++)for(var _0x5ada04=0x0;
_0x5ada04<_0x10b171;
_0x5ada04++)if(_0x56ecda+_0x3ff8e2<this['width']&&_0x5ada04+_0x9aa4fe<this['height']){
var _0x1ab500=this['data'][_0x5ada04+_0x9aa4fe][_0x56ecda+_0x3ff8e2];
_0x1ab500&&this['tiles']['drawTile'](_0x56ecda*this['tilesize']-_0x30549c,_0x5ada04*this['tilesize']-_0x10d8c6,_0x1ab500-0x1,this['tilesize']);

}return ig['system']['context']=_0x4427b9,_0x49f5d0;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x39dc5a=ig['system']['getDrawPos'](this['scroll']['x']),_0x589f8d=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1bcefa=this['width']*this['tilesize']*ig['system']['scale'],_0x39dc5a=(_0x39dc5a%_0x1bcefa+_0x1bcefa)%_0x1bcefa,_0x1bcefa=this['height']*this['tilesize']*ig['system']['scale'],_0x589f8d=(_0x589f8d%_0x1bcefa+_0x1bcefa)%_0x1bcefa;
var _0x1bcefa=Math['max'](Math['floor'](_0x39dc5a/this['chunkSize']),0x0),_0x562474=Math['max'](Math['floor'](_0x589f8d/this['chunkSize']),0x0),_0x4fef5e=Math['ceil']((_0x39dc5a+ig['system']['realWidth'])/this['chunkSize']),_0x2d324f=Math['ceil']((_0x589f8d+ig['system']['realHeight'])/this['chunkSize']),_0x11e72f=this['preRenderedChunks'][0x0]['length'],_0x25f1d2=this['preRenderedChunks']['length'];
this['repeat']||(_0x4fef5e=Math['min'](_0x4fef5e,_0x11e72f),_0x2d324f=Math['min'](_0x2d324f,_0x25f1d2));
for(var _0x3a8187=0x0;
_0x562474<_0x2d324f;
_0x562474++){
for(var _0x800fda=0x0,_0x475e85=_0x1bcefa;
_0x475e85<_0x4fef5e;
_0x475e85++){
var _0x120b0a=this['preRenderedChunks'][_0x562474%_0x25f1d2][_0x475e85%_0x11e72f],_0x3e4a18=-_0x39dc5a+_0x475e85*this['chunkSize']-_0x800fda,_0x24f8c5=-_0x589f8d+_0x562474*this['chunkSize']-_0x3a8187;
ig['system']['context']['drawImage'](_0x120b0a,_0x3e4a18,_0x24f8c5),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x3e4a18,_0x24f8c5,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x120b0a['width']<this['chunkSize']&&_0x3e4a18+_0x120b0a['width']<ig['system']['realWidth']&&(_0x800fda+=this['chunkSize']-_0x120b0a['width'],_0x4fef5e++);

}this['repeat']&&_0x120b0a['height']<this['chunkSize']&&_0x24f8c5+_0x120b0a['height']<ig['system']['realHeight']&&(_0x3a8187+=this['chunkSize']-_0x120b0a['height'],_0x2d324f++);

}
},'drawTiled':function(){
for(var _0x137749=0x0,_0x2f6d27=null,_0x277584=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x8deb85=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4afdc0=this['scroll']['x']%this['tilesize'],_0x2e8a42=this['scroll']['y']%this['tilesize'],_0x1b7d2d=-_0x4afdc0-this['tilesize'],_0x4afdc0=ig['system']['width']+this['tilesize']-_0x4afdc0,_0x51abf8=ig['system']['height']+this['tilesize']-_0x2e8a42,_0x17b4d8=-0x1,_0x2e8a42=-_0x2e8a42-this['tilesize'];
_0x2e8a42<_0x51abf8;
_0x17b4d8++,_0x2e8a42+=this['tilesize']){
var _0x20c0b0=_0x17b4d8+_0x8deb85;
if(_0x20c0b0>=this['height']||0x0>_0x20c0b0){
if(!this['repeat'])continue;
_0x20c0b0=(_0x20c0b0%this['height']+this['height'])%this['height'];

}for(var _0x3ec476=-0x1,_0x45c256=_0x1b7d2d;
_0x45c256<_0x4afdc0;
_0x3ec476++,_0x45c256+=this['tilesize']){
_0x137749=_0x3ec476+_0x277584;
if(_0x137749>=this['width']||0x0>_0x137749){
if(!this['repeat'])continue;
_0x137749=(_0x137749%this['width']+this['width'])%this['width'];

}if(_0x137749=this['data'][_0x20c0b0][_0x137749])(_0x2f6d27=this['anims'][_0x137749-0x1])?_0x2f6d27['draw'](_0x45c256,_0x2e8a42):this['tiles']['drawTile'](_0x45c256,_0x2e8a42,_0x137749-0x1,this['tilesize']);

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

},'loadLevel':function(_0x56f90e){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x37a3f9=0x0;
_0x37a3f9<_0x56f90e['entities']['length'];
_0x37a3f9++){
var _0x13db80=_0x56f90e['entities'][_0x37a3f9];
this['spawnEntity'](_0x13db80['type'],_0x13db80['x'],_0x13db80['y'],_0x13db80['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x37a3f9=0x0;
_0x37a3f9<_0x56f90e['layer']['length'];
_0x37a3f9++)if(_0x13db80=_0x56f90e['layer'][_0x37a3f9],'collision'==_0x13db80['name'])this['collisionMap']=new ig['CollisionMap'](_0x13db80['tilesize'],_0x13db80['data']);
else{
var _0xb515dd=new ig['BackgroundMap'](_0x13db80['tilesize'],_0x13db80['data'],_0x13db80['tilesetName']);
_0xb515dd['anims']=this['backgroundAnims'][_0x13db80['tilesetName']]||{

},_0xb515dd['repeat']=_0x13db80['repeat'],_0xb515dd['distance']=_0x13db80['distance'],_0xb515dd['foreground']=!!_0x13db80['foreground'],_0xb515dd['preRender']=!!_0x13db80['preRender'],_0xb515dd['name']=_0x13db80['name'],this['backgroundMaps']['push'](_0xb515dd);

}for(_0x37a3f9=0x0;
_0x37a3f9<this['entities']['length'];
_0x37a3f9++)this['entities'][_0x37a3f9]['ready']();

},'loadLevelDeferred':function(_0xbb4b62){
this['_levelToLoad']=_0xbb4b62;

},'getMapByName':function(_0x191c75){
if('collision'==_0x191c75)return this['collisionMap'];
for(var _0x1569ae=0x0;
_0x1569ae<this['backgroundMaps']['length'];
_0x1569ae++)if(this['backgroundMaps'][_0x1569ae]['name']==_0x191c75)return this['backgroundMaps'][_0x1569ae];
return null;

},'getEntityByName':function(_0x8f375){
return this['namedEntities'][_0x8f375];

},'getEntitiesByType':function(_0x43aa65){
_0x43aa65='string'===typeof _0x43aa65?ig['global'][_0x43aa65]:_0x43aa65;
for(var _0x2a87b6=[],_0x343120=0x0;
_0x343120<this['entities']['length'];
_0x343120++){
var _0x3b9304=this['entities'][_0x343120];
_0x3b9304 instanceof _0x43aa65&&!_0x3b9304['_killed']&&_0x2a87b6['push'](_0x3b9304);

}return _0x2a87b6;

},'spawnEntity':function(_0x3c14ae,_0x5f239c,_0x1565a5,_0xc1d8bf){
var _0x3aeb0b='string'===typeof _0x3c14ae?ig['global'][_0x3c14ae]:_0x3c14ae;
if(!_0x3aeb0b)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3c14ae;
return _0x3c14ae=new _0x3aeb0b(_0x5f239c,_0x1565a5,_0xc1d8bf||{

}),this['entities']['push'](_0x3c14ae),_0x3c14ae['name']&&(this['namedEntities'][_0x3c14ae['name']]=_0x3c14ae),_0x3c14ae;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x42b070){
_0x42b070['name']&&delete this['namedEntities'][_0x42b070['name']],_0x42b070['_killed']=!0x0,_0x42b070['type']=ig['Entity']['TYPE']['NONE'],_0x42b070['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x42b070['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x42b070);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x597e6d=0x0;
_0x597e6d<this['_deferredKill']['length'];
_0x597e6d++)this['_deferredKill'][_0x597e6d]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x597e6d]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0xf88001 in this['backgroundAnims']){
var _0x597e6d=this['backgroundAnims'][_0xf88001],_0x19b7be;
for(_0x19b7be in _0x597e6d)_0x597e6d[_0x19b7be]['update']();

}
},'updateEntities':function(){
for(var _0xfe1bb1=0x0;
_0xfe1bb1<this['entities']['length'];
_0xfe1bb1++){
var _0x4426b7=this['entities'][_0xfe1bb1];
_0x4426b7['_killed']||_0x4426b7['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x768171;
for(_0x768171=0x0;
_0x768171<this['backgroundMaps']['length'];
_0x768171++){
var _0x25b09f=this['backgroundMaps'][_0x768171];
if(_0x25b09f['foreground'])break;
_0x25b09f['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x25b09f['draw']();

}this['drawEntities']();
for(_0x768171;
_0x768171<this['backgroundMaps']['length'];
_0x768171++)_0x25b09f=this['backgroundMaps'][_0x768171],_0x25b09f['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x25b09f['draw']();

},'drawEntities':function(){
for(var _0x373660=0x0;
_0x373660<this['entities']['length'];
_0x373660++)this['entities'][_0x373660]['draw']();

},'checkEntities':function(){
for(var _0x3afe41={

},_0x2c06a6=0x0;
_0x2c06a6<this['entities']['length'];
_0x2c06a6++){
var _0x5b4ff8=this['entities'][_0x2c06a6];
if(!(_0x5b4ff8['type']==ig['Entity']['TYPE']['NONE']&&_0x5b4ff8['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5b4ff8['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x426bbb={

},_0x11cc4a=Math['floor'](_0x5b4ff8['pos']['y']/this['cellSize']),_0x16dd71=Math['floor']((_0x5b4ff8['pos']['x']+_0x5b4ff8['size']['x'])/this['cellSize'])+0x1,_0x410750=Math['floor']((_0x5b4ff8['pos']['y']+_0x5b4ff8['size']['y'])/this['cellSize'])+0x1,_0x173a5a=Math['floor'](_0x5b4ff8['pos']['x']/this['cellSize']);
_0x173a5a<_0x16dd71;
_0x173a5a++)for(var _0x90d3a9=_0x11cc4a;
_0x90d3a9<_0x410750;
_0x90d3a9++)if(_0x3afe41[_0x173a5a]){
if(_0x3afe41[_0x173a5a][_0x90d3a9]){
for(var _0x1333b5=_0x3afe41[_0x173a5a][_0x90d3a9],_0xd5ef97=0x0;
_0xd5ef97<_0x1333b5['length'];
_0xd5ef97++)_0x5b4ff8['touches'](_0x1333b5[_0xd5ef97])&&!_0x426bbb[_0x1333b5[_0xd5ef97]['id']]&&(_0x426bbb[_0x1333b5[_0xd5ef97]['id']]=!0x0,ig['Entity']['checkPair'](_0x5b4ff8,_0x1333b5[_0xd5ef97]));
_0x1333b5['push'](_0x5b4ff8);

}else _0x3afe41[_0x173a5a][_0x90d3a9]=[_0x5b4ff8];

}else _0x3afe41[_0x173a5a]={

},_0x3afe41[_0x173a5a][_0x90d3a9]=[_0x5b4ff8];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x8a0a3e,_0x48a556){
return _0x8a0a3e['zIndex']-_0x48a556['zIndex'];

},'POS_X':function(_0x22a27d,_0x53250c){
return _0x22a27d['pos']['x']+_0x22a27d['size']['x']-(_0x53250c['pos']['x']+_0x53250c['size']['x']);

},'POS_Y':function(_0x5a3312,_0xce9c39){
return _0x5a3312['pos']['y']+_0x5a3312['size']['y']-(_0xce9c39['pos']['y']+_0xce9c39['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x19afcc=0x1,_0x42fb6e={

};
window['ig']['setAnimation']=function(_0x22926d){
var _0x1d6275=_0x19afcc++;
_0x42fb6e[_0x1d6275]=!0x0;
var _0x5d18aa=ig['system']['fps']||0x3c;
performance['now']();
var _0x2e18db=function(_0x373284){
if(_0x42fb6e[_0x1d6275]){
window['requestAnimationFrame'](_0x2e18db);
for(_0x22926d();
performance['now']()-_0x373284<0x3e8/_0x5d18aa;
);

}
};
return window['requestAnimationFrame'](_0x2e18db),_0x1d6275;

},window['ig']['clearAnimation']=function(_0x56e6e4){
delete _0x42fb6e[_0x56e6e4];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x476cad=Date['now'](),_0x56a381=(_0x476cad-ig['Timer']['_last'])/0x3e8;
0x0>_0x56a381&&(_0x56a381=0x0),ig['Timer']['time']+=Math['min'](_0x56a381,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x476cad;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x2b17ed,_0x3fbbf1){
_0x3fbbf1['imageSmoothingEnabled']=_0x3fbbf1['msImageSmoothingEnabled']=_0x3fbbf1['mozImageSmoothingEnabled']=_0x3fbbf1['oImageSmoothingEnabled']=!0x1,_0x2b17ed['style']['imageRendering']='-moz-crisp-edges',_0x2b17ed['style']['imageRendering']='-o-crisp-edges',_0x2b17ed['style']['imageRendering']='-webkit-optimize-contrast',_0x2b17ed['style']['imageRendering']='crisp-edges',_0x2b17ed['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2ceb13,_0xa173f0){
_0xa173f0['imageSmoothingEnabled']=_0xa173f0['msImageSmoothingEnabled']=_0xa173f0['mozImageSmoothingEnabled']=_0xa173f0['oImageSmoothingEnabled']=!0x0,_0x2ceb13['style']['imageRendering']='',_0x2ceb13['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x26c602=!0x1;
try{
_0x26c602=window['self']!==window['top'],!0x1===_0x26c602&&(_0x26c602=0x0<window['frames']['length']);

}catch(_0x3955a0){
_0x26c602=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5c838c){
var _0x59375f=_0x5c838c['target']['tagName'];
if(!('INPUT'==_0x59375f||'TEXTAREA'==_0x59375f)){
if(_0x59375f='keydown'==_0x5c838c['type']?_0x5c838c['keyCode']:0x2==_0x5c838c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x26c602&&0x0>_0x59375f&&window['focus'](),('touchstart'==_0x5c838c['type']||'mousedown'==_0x5c838c['type'])&&this['mousemove'](_0x5c838c),_0x59375f=this['bindings'][_0x59375f])this['actions'][_0x59375f]=!0x0,this['locks'][_0x59375f]||(this['presses'][_0x59375f]=!0x0,this['locks'][_0x59375f]=!0x0),_0x5c838c['stopPropagation'](),_0x5c838c['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x42673b){
this['parent'](_0x42673b);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5e2905){

}
},'keyup':function(_0x32fedd){
this['parent'](_0x32fedd);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5afc45){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x223e5b,_0x588e32){
this['x']=_0x223e5b||0x0,this['y']=_0x588e32||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x27dbad){
return typeof _0x27dbad===this['valType']&&(this['y']=_0x27dbad),this['y'];

},'col':function(_0x2bb256){
return typeof _0x2bb256===this['valType']&&(this['x']=_0x2bb256),this['x'];

},'add':function(_0x374428){
return _0x374428 instanceof Vector2?(this['x']+=_0x374428['x'],this['y']+=_0x374428['y']):(this['x']+=_0x374428,this['y']+=_0x374428),this;

},'sub':function(_0xf9ea04){
return _0xf9ea04 instanceof Vector2?(this['x']-=_0xf9ea04['x'],this['y']-=_0xf9ea04['y']):(this['x']-=_0xf9ea04,this['y']-=_0xf9ea04),this;

},'mul':function(_0xb66831){
return _0xb66831 instanceof Vector2?(this['x']*=_0xb66831['x'],this['y']*=_0xb66831['y']):(this['x']*=_0xb66831,this['y']*=_0xb66831),this;

},'div':function(_0x4ce7f3){
return _0x4ce7f3 instanceof Vector2?(0x0!=_0x4ce7f3['x']&&(this['x']/=_0x4ce7f3['x']),0x0!=_0x4ce7f3['y']&&(this['y']/=_0x4ce7f3['y'])):0x0!=_0x4ce7f3&&(this['x']/=_0x4ce7f3,this['y']/=_0x4ce7f3),this;

},'equals':function(_0x4bd020){
return this['x']==_0x4bd020['x']&&this['y']==_0x4bd020['y'];

},'dot':function(_0x25802f){
return this['x']*_0x25802f['x']+this['y']*_0x25802f['y'];

},'cross':function(_0x29a8b3){
return this['x']*_0x29a8b3['y']-this['y']*_0x29a8b3['x'];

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

},'angleTo':function(_0x1ca964){
return Math['acos'](this['dot'](_0x1ca964)/(this['length']()*_0x1ca964['length']()));

},'toArray':function(_0xfdde2f){
return[this['x'],this['y']]['slice'](0x0,_0xfdde2f||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x20a2a3,_0x56acae){
return this['x']=_0x20a2a3,this['y']=_0x56acae,this;

},'unit':function(){
var _0x4a0066=this['length']();
if(0x0<_0x4a0066)return new Vector2(this['x']/_0x4a0066,this['y']/_0x4a0066);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x36a883=this['x'];
return this['x']=-this['y'],this['y']=_0x36a883,this;

},'turnLeft':function(){
var _0x500996=this['x'];
return this['x']=this['y'],this['y']=-_0x500996,this;

},'rotate':function(_0xce0831){
var _0x173850=this['clone']();
return this['x']=_0x173850['x']*Math['cos'](_0xce0831)-_0x173850['y']*Math['sin'](_0xce0831),this['y']=_0x173850['x']*Math['sin'](_0xce0831)+_0x173850['y']*Math['cos'](_0xce0831),this;

}
},Vector2['negative']=function(_0x3d8058){
return new Vector2(-_0x3d8058['x'],-_0x3d8058['y']);

},Vector2['add']=function(_0x5f0797,_0x5506cb){
return _0x5506cb instanceof Vector2?new Vector2(_0x5f0797['x']+_0x5506cb['x'],_0x5f0797['y']+_0x5506cb['y']):new Vector2(_0x5f0797['x']+v,_0x5f0797['y']+v);

},Vector2['subtract']=function(_0xdaffbe,_0x16ac4e){
return _0x16ac4e instanceof Vector2?new Vector2(_0xdaffbe['x']-_0x16ac4e['x'],_0xdaffbe['y']-_0x16ac4e['y']):new Vector2(_0xdaffbe['x']-v,_0xdaffbe['y']-v);

},Vector2['multiply']=function(_0x515488,_0x4d7acb){
return _0x4d7acb instanceof Vector2?new Vector2(_0x515488['x']*_0x4d7acb['x'],_0x515488['y']*_0x4d7acb['y']):new Vector2(_0x515488['x']*v,_0x515488['y']*v);

},Vector2['divide']=function(_0x3df4a0,_0x33081c){
return _0x33081c instanceof Vector2?new Vector2(_0x3df4a0['x']/_0x33081c['x'],_0x3df4a0['y']/_0x33081c['y']):new Vector2(_0x3df4a0['x']/v,_0x3df4a0['y']/v);

},Vector2['equals']=function(_0x4cdb67,_0x46bc04){
return _0x4cdb67['x']==_0x46bc04['x']&&_0x4cdb67['y']==_0x46bc04['y'];

},Vector2['dot']=function(_0x3c8ec0,_0x12f779){
return _0x3c8ec0['x']*_0x12f779['x']+_0x3c8ec0['y']*_0x12f779['y'];

},Vector2['cross']=function(_0x459487,_0x1a949a){
return _0x459487['x']*_0x1a949a['y']-_0x459487['y']*_0x1a949a['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x568a06,_0x952c3c,_0x1428df,_0x609c6a){
this['r']=_0x568a06||0x0,this['g']=_0x952c3c||0x0,this['b']=_0x1428df||0x0,this['a']=_0x609c6a||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x3b4de4=this['r']['toString'](0x10),_0xbe548=this['g']['toString'](0x10),_0x184439=this['b']['toString'](0x10);
0x2>_0x3b4de4['length'];
)_0x3b4de4='0'+_0x3b4de4;
for(;
0x2>_0xbe548['length'];
)_0xbe548='0'+_0xbe548;
for(;
0x2>_0x184439['length'];
)_0x184439='0'+_0x184439;
return'#'+_0x3b4de4+_0xbe548+_0x184439;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x97d9ac=document['createElement']('style');
_0x97d9ac['type']='text/css';
for(var _0x50b22c='',_0x192547=0x0;
_0x192547<this['fonts']['length'];
_0x192547++)var _0x2c760a=this['fonts'][_0x192547],_0x50b22c=_0x50b22c+('@font-face\x20{
font-family:\x20\x27'+_0x2c760a['name']+'\x27;
src:\x20url(\x27'+_0x2c760a['source']+'.eot\x27);
src:\x20url(\x27'+_0x2c760a['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2c760a['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2c760a['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2c760a['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2c760a['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x97d9ac['appendChild'](document['createTextNode'](_0x50b22c)),document['head']['appendChild'](_0x97d9ac);

}
},'isValid':function(){
for(var _0x487322=0x0;
_0x487322<this['fonts']['length'];
_0x487322++)if(!this['_isValidName'](this['fonts'][_0x487322]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x490df3){
return-0x1==_0x490df3['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x30d4d3,_0x1054a2){
this['onload']=_0x30d4d3,this['onerror']=_0x1054a2;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x1e0773=[],_0x5e7c8a=0x0;
_0x5e7c8a<this['fontInfo']['fonts']['length'];
_0x5e7c8a++){
var _0x53e7f7=new FontFaceObserver(this['fontInfo']['fonts'][_0x5e7c8a]['name']);
_0x1e0773['push'](_0x53e7f7['load']());

}Promise['all'](_0x1e0773)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.0','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x5ef639,_0x3591fc,_0x208896,_0x4d54de){
if(this['JQUERYAVAILABLE'])_0x5ef639['on'](_0x3591fc,_0x208896);
else _0x5ef639['addEventListener'](_0x3591fc,_0x208896,_0x4d54de);

},'create':function(_0x19ae0a){
return this['JQUERYAVAILABLE']?$('<'+_0x19ae0a+'>'):ig['$new'](_0x19ae0a);

},'getElementByClass':function(_0x2a91f1){
return this['JQUERYAVAILABLE']?$('.'+_0x2a91f1):document['getElementsByClassName'](_0x2a91f1);

},'getElementById':function(_0x222dc6){
return this['JQUERYAVAILABLE']?0x0<$(_0x222dc6)['length']?$(_0x222dc6):null:ig['$'](_0x222dc6);

},'appendChild':function(_0xdfbf99,_0x4a8cb6){
this['JQUERYAVAILABLE']?_0xdfbf99['append'](_0x4a8cb6):_0xdfbf99['appendChild'](_0x4a8cb6);

},'appendToBody':function(_0x116a16){
this['JQUERYAVAILABLE']?$('body')['append'](_0x116a16):document['body']['appendChild'](_0x116a16);

},'removeChild':function(_0x419f22,_0x2518cf){
this['JQUERYAVAILABLE']?_0x419f22['remove'](_0x2518cf):_0x419f22['removeChild'](_0x2518cf);

},'removeFromBody':function(_0x39ceed){
this['JQUERYAVAILABLE']?$(_0x39ceed)['remove']():document['body']['removeChild'](_0x39ceed);

},'text':function(_0x52fa34,_0x5736a9){
this['JQUERYAVAILABLE']?_0x52fa34['text'](_0x5736a9):_0x52fa34['innerText']=_0x5736a9;

},'val':function(_0x390ea4,_0x3f91da){
this['JQUERYAVAILABLE']?_0x390ea4['val'](_0x3f91da):_0x390ea4['value']=_0x3f91da;

},'getVal':function(_0x6d0e2f){
return this['JQUERYAVAILABLE']?_0x6d0e2f['val']():_0x6d0e2f['value'];

},'html':function(_0x3987c6,_0x5610dd){
this['JQUERYAVAILABLE']?_0x3987c6['html'](_0x5610dd):_0x3987c6['innerHTML']=_0x5610dd;

},'resize':function(_0x3c4875,_0x5883fd,_0x196cfd){
if(this['JQUERYAVAILABLE'])_0x3c4875['width'](_0x5883fd['toFixed'](0x2)),_0x3c4875['height'](_0x196cfd['toFixed'](0x2));
else{
var _0x1c7269=_0x3c4875['style']['visibility'];
_0x5883fd='width:'+_0x5883fd['toFixed'](0x2)+'px;
\x20height:'+_0x196cfd['toFixed'](0x2)+'px;
',this['attr'](_0x3c4875,'style',_0x5883fd),_0x3c4875['style']['visibility']=_0x1c7269;

}
},'resizeOffsetLeft':function(_0x3b041f,_0x18ca9d,_0x3de135,_0x1ecd23){
if(this['JQUERYAVAILABLE'])_0x3b041f['width'](_0x18ca9d['toFixed'](0x2)),_0x3b041f['height'](_0x3de135['toFixed'](0x2)),_0x3b041f['css']('left',_0x1ecd23);
else{
var _0x517008=_0x3b041f['style']['visibility'];
_0x18ca9d='width:'+_0x18ca9d['toFixed'](0x2)+'px;
\x20height:'+_0x3de135['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1ecd23['toFixed'](0x2)+'px;
',this['attr'](_0x3b041f,'style',_0x18ca9d),_0x3b041f['style']['visibility']=_0x517008;

}
},'resizeOffset':function(_0x4db78a,_0x5bba40,_0xd971ce,_0x5f3ce7,_0x248b1d){
if(this['JQUERYAVAILABLE'])_0x4db78a['width'](_0x5bba40['toFixed'](0x2)),_0x4db78a['height'](_0xd971ce['toFixed'](0x2)),_0x4db78a['css']('left',_0x5f3ce7),_0x4db78a['css']('top',_0x248b1d);
else{
var _0x5aba5a=_0x4db78a['style']['visibility'];
_0x5bba40='width:'+_0x5bba40['toFixed'](0x2)+'px;
\x20height:'+_0xd971ce['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5f3ce7['toFixed'](0x2)+'px;
\x20top:\x20'+_0x248b1d['toFixed'](0x2)+'px;
',this['attr'](_0x4db78a,'style',_0x5bba40),_0x4db78a['style']['visibility']=_0x5aba5a;

}
},'css':function(_0x3dacf3,_0x3f0791){
if(this['JQUERYAVAILABLE'])_0x3dacf3['css'](_0x3f0791);
else{
var _0x365086='',_0x3a241d;
for(_0x3a241d in _0x3f0791)_0x365086+=_0x3a241d+':'+_0x3f0791[_0x3a241d]+';
';
this['attr'](_0x3dacf3,'style',_0x365086);

}
},'getOffsets':function(_0x3f0eb1){
return this['JQUERYAVAILABLE']?(_0x3f0eb1=_0x3f0eb1['offset'](),{
'left':_0x3f0eb1['left'],'top':_0x3f0eb1['top']
}):{
'left':_0x3f0eb1['offsetLeft'],'top':_0x3f0eb1['offsetTop']
};

},'attr':function(_0x5a0814,_0x387933,_0x304be6){
if('undefined'===typeof _0x304be6)return this['JQUERYAVAILABLE']?_0x5a0814['attr'](_0x387933):_0x5a0814['getAttribute'](_0x387933);
this['JQUERYAVAILABLE']?_0x5a0814['attr'](_0x387933,_0x304be6):_0x5a0814['setAttribute'](_0x387933,_0x304be6);

},'show':function(_0x300c8a){
_0x300c8a&&'undefined'!==typeof _0x300c8a&&(this['JQUERYAVAILABLE']?(_0x300c8a['show'](),_0x300c8a['css']('visibility','visible')):_0x300c8a&&(_0x300c8a['style']?_0x300c8a['style']['visibility']='visible':_0x300c8a[0x0]&&(_0x300c8a[0x0]['style']['visibility']='visible')));

},'hide':function(_0x436cdf){
_0x436cdf&&'undefined'!==typeof _0x436cdf&&(this['JQUERYAVAILABLE']?(_0x436cdf['hide'](),_0x436cdf['css']('visibility','hidden')):_0x436cdf&&(_0x436cdf['style']?_0x436cdf['style']['visibility']='hidden':_0x436cdf[0x0]&&(_0x436cdf[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x4e3819){
for(var _0x9c8e2b=window['location']['search']['substring'](0x1)['split']('&'),_0x430fa1=0x0;
_0x430fa1<_0x9c8e2b['length'];
_0x430fa1++){
var _0x5c7264=_0x9c8e2b[_0x430fa1]['match'](/([^=]+?)=(.+)/);
if(_0x5c7264&&decodeURIComponent(_0x5c7264[0x1])==_0x4e3819)return decodeURIComponent(_0x5c7264[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x226c93=this['getQueryVariable']('device');
if(_0x226c93)switch(_0x226c93){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x2c5a2d=this['getQueryVariable']('force-rotate');
if(_0x2c5a2d)switch(_0x2c5a2d){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x29532e,_0x3b9966){
this['JQUERYAVAILABLE']?_0x29532e['css']('zIndex',_0x3b9966):_0x29532e&&(_0x29532e['style']?_0x29532e['style']['zIndex']=_0x3b9966:_0x29532e[0x0]&&(_0x29532e[0x0]['style']['zIndex']=_0x3b9966));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3e8,0x3e8)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3e8,0x3e8)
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
},'init':function(_0x46ec26){
this['domHandler']=_0x46ec26;
if('undefined'===typeof _0x46ec26)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x2593a3=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x2593a3['x'],this['mobile']['actualSize']['y']/_0x2593a3['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x1d41c0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x1d41c0=_0x1d41c0['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x2593a3['x']*_0x1d41c0,this['mobile']['actualSize']['y']=_0x2593a3['y']*_0x1d41c0,this['scaleRatioMultiplier']['x']=_0x1d41c0,this['scaleRatioMultiplier']['y']=_0x1d41c0;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x2593a3=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x2593a3['x'],this['desktop']['actualSize']['y']/_0x2593a3['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x1d41c0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x1d41c0=_0x1d41c0['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x2593a3['x']*_0x1d41c0,this['desktop']['actualSize']['y']=_0x2593a3['y']*_0x1d41c0,this['scaleRatioMultiplier']['x']=_0x1d41c0,this['scaleRatioMultiplier']['y']=_0x1d41c0);

},'resizeLayers':function(){
for(var _0x4581b8=0x0;
_0x4581b8<this['coreDivsToResize']['length'];
_0x4581b8++){
var _0x478a0f=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4581b8]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x427015=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x2f032b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x427015&&(_0x427015=0x0),0x0>_0x2f032b&&(_0x2f032b=0x0),ig['domHandler']['resizeOffset'](_0x478a0f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x427015,_0x2f032b);
var _0x373d7a=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x478a0f,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x373d7a=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x427015=Math['min'](_0x373d7a['x'],_0x373d7a['y']),_0x373d7a=this['mobile']['actualResolution']['y']*_0x427015,_0x5d23f8=this['mobile']['actualResolution']['x']*_0x427015,_0x427015=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x373d7a/0x2),_0x2f032b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5d23f8/0x2);
0x0>_0x427015&&(_0x427015=0x0),0x0>_0x2f032b&&(_0x2f032b=0x0),ig['domHandler']['resizeOffset'](_0x478a0f,Math['floor'](_0x373d7a),Math['floor'](_0x5d23f8),_0x427015,_0x2f032b);

}
}
}else ig['domHandler']['resize'](_0x478a0f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x478a0f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x427015=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2f032b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x427015&&(_0x427015=0x0),0x0>_0x2f032b&&(_0x2f032b=0x0),ig['domHandler']['resizeOffset'](_0x478a0f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x427015,_0x2f032b));

}for(var _0x4b328d in this['adsToResize'])_0x4581b8=ig['domHandler']['getElementById']('#'+_0x4b328d),_0x478a0f=ig['domHandler']['getElementById']('#'+_0x4b328d+'-Box'),_0x373d7a=(window['innerWidth']-this['adsToResize'][_0x4b328d]['box-width'])/0x2+'px',_0x427015=(window['innerHeight']-this['adsToResize'][_0x4b328d]['box-height'])/0x2+'px',_0x4581b8&&ig['domHandler']['css'](_0x4581b8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x478a0f&&ig['domHandler']['css'](_0x478a0f,{
'left':_0x373d7a,'top':_0x427015
});
_0x4581b8=ig['domHandler']['getElementById']('#canvas'),_0x478a0f=ig['domHandler']['getOffsets'](_0x4581b8),_0x4581b8=_0x478a0f['left'],_0x478a0f=_0x478a0f['top'],_0x373d7a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4b328d in this['dynamicClickableEntityDivs']){
_0x427015=ig['domHandler']['getElementById']('#'+_0x4b328d);
if(ig['ua']['mobile']){
var _0x5d23f8=this['dynamicClickableEntityDivs'][_0x4b328d]['entity_pos_x'],_0x739b58=this['dynamicClickableEntityDivs'][_0x4b328d]['entity_pos_y'],_0x1de903=this['dynamicClickableEntityDivs'][_0x4b328d]['width'],_0x2f032b=this['dynamicClickableEntityDivs'][_0x4b328d]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x5d23f8=Math['floor'](_0x4581b8+_0x5d23f8*this['scaleRatioMultiplier']['x'])+'px',_0x739b58=Math['floor'](_0x478a0f+_0x739b58*this['scaleRatioMultiplier']['y'])+'px',_0x1de903=Math['floor'](_0x1de903*this['scaleRatioMultiplier']['x'])+'px',_0x2f032b=Math['floor'](_0x2f032b*this['scaleRatioMultiplier']['y'])+'px'):(_0x5d23f8=Math['floor'](_0x5d23f8*this['sizeRatio']['x'])+'px',_0x739b58=Math['floor'](_0x739b58*this['sizeRatio']['y'])+'px',_0x1de903=Math['floor'](_0x1de903*this['sizeRatio']['x'])+'px',_0x2f032b=Math['floor'](_0x2f032b*this['sizeRatio']['y'])+'px');

}else _0x5d23f8=this['dynamicClickableEntityDivs'][_0x4b328d]['entity_pos_x'],_0x739b58=this['dynamicClickableEntityDivs'][_0x4b328d]['entity_pos_y'],_0x1de903=this['dynamicClickableEntityDivs'][_0x4b328d]['width'],_0x2f032b=this['dynamicClickableEntityDivs'][_0x4b328d]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x5d23f8=Math['floor'](_0x5d23f8*this['sizeRatio']['x'])+'px',_0x739b58=Math['floor'](_0x739b58*this['sizeRatio']['y'])+'px',_0x1de903=Math['floor'](_0x1de903*this['sizeRatio']['x'])+'px',_0x2f032b=Math['floor'](_0x2f032b*this['sizeRatio']['y'])+'px'):(_0x5d23f8=Math['floor'](_0x4581b8+_0x5d23f8*this['scaleRatioMultiplier']['x'])+'px',_0x739b58=Math['floor'](_0x478a0f+_0x739b58*this['scaleRatioMultiplier']['y'])+'px',_0x1de903=Math['floor'](_0x1de903*this['scaleRatioMultiplier']['x'])+'px',_0x2f032b=Math['floor'](_0x2f032b*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x427015,{
'float':'left','position':'absolute','left':_0x5d23f8,'top':_0x739b58,'width':_0x1de903,'height':_0x2f032b,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x4b328d]['font-size']&&ig['domHandler']['css'](_0x427015,{
'font-size':this['dynamicClickableEntityDivs'][_0x4b328d]['font-size']*_0x373d7a+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x24c3da=!0x1,_0x24c3da=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x4185c3=this['domHandler']['getElementById']('#orientate'),_0x52462f=this['domHandler']['getElementById']('#game');
_0x24c3da?(this['domHandler']['show'](_0x4185c3),this['domHandler']['hide'](_0x52462f)):(this['domHandler']['show'](_0x52462f),this['domHandler']['hide'](_0x4185c3));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x956772 in this['adsToResize']){
var _0x3d0364=ig['domHandler']['getElementById']('#'+_0x956772),_0x3a3b01=ig['domHandler']['getElementById']('#'+_0x956772+'-Box'),_0x300ed9=(window['innerWidth']-this['adsToResize'][_0x956772]['box-width'])/0x2+'px',_0x37126e=(window['innerHeight']-this['adsToResize'][_0x956772]['box-height'])/0x2+'px';
_0x3d0364&&ig['domHandler']['css'](_0x3d0364,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3a3b01&&ig['domHandler']['css'](_0x3a3b01,{
'left':_0x300ed9,'top':_0x37126e
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x22f028){
return _0x22f028['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x299358){
return _0x299358['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4f0d8e){
return _0x4f0d8e['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x44541d){
window['scrollTo'](0x0,0x1),_0x44541d['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x5d4ba7=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1dbc4c='ontouchstart'in document['documentElement'];
if(_0x5d4ba7&&_0x1dbc4c){
var _0x4fd2d1=_0x5d4ba7=!0x1,_0x3897a7=0x0,_0x4cf2e5=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x5d4ba7=!0x0);

}catch(_0x31b59a){

}try{
if(_0x5d4ba7)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x42ffec){

}_0x5d4ba7=document['head']||document['body'],_0x1dbc4c=document['createElement']('style'),_0x1dbc4c['type']='text/css',_0x1dbc4c['styleSheet']?_0x1dbc4c['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1dbc4c['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x5d4ba7['appendChild'](_0x1dbc4c);
try{
addEventListener('test',null,{
get 'passive'(){
_0x4fd2d1=!0x0;

}
});

}catch(_0x2de403){

}document['addEventListener']('touchstart',function(_0x1d8baa){
0x1===_0x1d8baa['touches']['length']&&(_0x3897a7=_0x1d8baa['touches'][0x0]['clientY'],_0x4cf2e5=0x0===window['pageYOffset']);

},!!_0x4fd2d1&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x340373){
var _0x49cdc3;
if(_0x49cdc3=_0x4cf2e5){
_0x4cf2e5=!0x1,_0x49cdc3=_0x340373['touches'][0x0]['clientY'];
var _0x2cdd9a=_0x49cdc3-_0x3897a7;
_0x49cdc3=(_0x3897a7=_0x49cdc3,0x0<_0x2cdd9a);

}if(_0x49cdc3)return _0x340373['preventDefault']();

},!!_0x4fd2d1&&{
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
},'run':function(_0xf37770,_0x21fbf9){
if(this['apiAvailable'][_0xf37770])this['apiAvailable'][_0xf37770](_0x21fbf9);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x399db1){
this['debug']&&console['log']('play\x20sound\x20',_0x399db1);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2fde10){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x2fde10?this['stayMuteFlag']=!0x0:_0x2fde10&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x2b7827){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x2b7827?this['stayMuteFlag']=!0x1:_0x2b7827&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xf7e715,_0x599c8c){
this['parent'](_0xf7e715,_0x599c8c);
for(var _0x48e48f in _0xf7e715)this['soundList'][_0x48e48f]=_0x48e48f,ig['music']['add'](_0xf7e715[_0x48e48f]['path']+'.*',_0x48e48f);
_0x599c8c&&_0x599c8c['loop']&&(ig['music']['loop']=_0x599c8c['loop']);

},'play':function(_0x4d4f43){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x4d4f43?ig['music']['play'](_0x4d4f43):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x111d13){
console['log']('impactmusic:',_0x111d13),ig['music']['volume']=0x0>_0x111d13?0x0:isNaN(_0x111d13)?0x1:0x1<_0x111d13?0x1:_0x111d13;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3e56ab){
this['parent'](_0x3e56ab),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x984afe){
this['parent'](_0x984afe),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4010eb,_0x293292){
this['parent'](_0x4010eb,_0x293292);
for(var _0x5dcf0a in _0x4010eb){
var _0x3cfbcc=new ig['Sound'](_0x4010eb[_0x5dcf0a]['path']+'.*');
this['soundList'][_0x5dcf0a]=_0x3cfbcc;

}
},'play':function(_0x45fa1d){
this['stayMuteFlag']||('object'===typeof _0x45fa1d?(console['log'](_0x45fa1d+'\x20exists'),_0x45fa1d['play']()):'string'===typeof _0x45fa1d&&this['soundList'][_0x45fa1d]['play']());

},'stop':function(_0x2ddddc){
this['parent'](_0x2ddddc),_0x2ddddc['stop']();

},'volume':function(_0x49aa34){
ig['soundManager']['volume']=0x0>_0x49aa34?0x0:isNaN(_0x49aa34)?0x1:0x1<_0x49aa34?0x1:_0x49aa34;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x17a87d){
this['parent'](_0x17a87d),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0xbd828c){
this['parent'](_0xbd828c),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xeceef,_0x4fe779){
this['parent'](_0xeceef,_0x4fe779);
for(var _0x3bf2a6 in _0xeceef){
var _0x4dab2b=_0xeceef[_0x3bf2a6]['path'],_0x4dab2b=new Howl({
'src':[_0x4dab2b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4dab2b+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3bf2a6]=_0x4dab2b;

}
},'play':function(_0x93a1dc){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x93a1dc?_0x93a1dc['play']():'string'===typeof _0x93a1dc&&this['soundList'][_0x93a1dc]['play']());

},'stop':function(_0x1d0565){
this['parent'](_0x1d0565),'object'===typeof _0x1d0565?_0x1d0565['stop']():'string'===typeof _0x1d0565&&this['soundList'][_0x1d0565]['stop']();

},'volume':function(_0x1a30bc){
for(var _0x4fd187 in this['soundList']){
if(0x0>_0x1a30bc){
this['soundList'][_0x4fd187]['volume'](0x0);
break;

}isNaN(_0x1a30bc)?this['soundList'][_0x4fd187]['volume'](0x1):0x1<_0x1a30bc?this['soundList'][_0x4fd187]['volume'](0x1):this['soundList'][_0x4fd187]['volume'](_0x1a30bc);

}
},'getVolume':function(){
for(var _0x33a182 in this['soundList'])return this['soundList'][_0x33a182]['volume']();

},'mute':function(_0x57c668){
this['parent'](_0x57c668),Howler['mute'](!0x0);

},'unmute':function(_0x2bec11){
this['parent'](_0x2bec11),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x34a22f,_0x5c47b8){
this['parent'](_0x34a22f,_0x5c47b8);
for(var _0xfb8d68 in _0x34a22f){
var _0x59fa12=_0x34a22f[_0xfb8d68]['path'],_0x59fa12=new Howl({
'src':[_0x59fa12+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x59fa12+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0xfb8d68]=_0x59fa12;

}
},'play':function(_0x2c1c23){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x2c1c23)this['bgmPlaying']=!0x0,_0x2c1c23['play']();
else{
if('string'===typeof _0x2c1c23)this['bgmPlaying']=!0x0,this['soundList'][_0x2c1c23]['play']();
else for(var _0x4f284f in this['soundList']){
this['soundList'][_0x4f284f]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x36c050){
this['parent'](_0x36c050);
if(this['bgmPlaying']){
for(var _0x1553a3 in this['soundList'])this['soundList'][_0x1553a3]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x37a150){
console['log']('howler',_0x37a150);
for(var _0x1e36ff in this['soundList']){
if(0x0>_0x37a150){
this['soundList'][_0x1e36ff]['volume'](0x0);
break;

}isNaN(_0x37a150)?this['soundList'][_0x1e36ff]['volume'](0x1):0x1<_0x37a150?this['soundList'][_0x1e36ff]['volume'](0x1):this['soundList'][_0x1e36ff]['volume'](_0x37a150);

}
},'getVolume':function(){
for(var _0x1605fa in this['soundList'])return this['soundList'][_0x1605fa]['volume']();

},'mute':function(_0x532f52){
this['parent'](_0x532f52),Howler['mute'](!0x0);

},'unmute':function(_0x9d3990){
this['parent'](_0x9d3990),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2156a0,_0x49436d){
this['parent'](_0x2156a0,_0x49436d);
for(var _0x41d664 in _0x2156a0){
this['soundList'][_0x41d664]=_0x41d664;
var _0x69a0=_0x2156a0[_0x41d664]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x69a0+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x69a0+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2156a0[_0x41d664]['startMp3'],'end':_0x2156a0[_0x41d664]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x2bbb54){
console['log']('jukebox:',_0x2bbb54),0x0>=_0x2bbb54?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x2bbb54)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x2bbb54?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x2bbb54);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x20d6f6){
this['parent'](_0x20d6f6),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x32b8bf){
this['parent'](_0x32b8bf),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x366d9b){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x400f69){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x5219ca){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x366d9b));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x366d9b,this['initWebAudio'](_0x366d9b));

},'initWebAudio':function(_0xb17fa5){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x495202='start',_0x27b687='stop',_0xbe07f6=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xbe07f6['start']&&(_0x495202='noteOn'),this['webaudio']['compatibility']['start']=_0x495202,'function'!==typeof _0xbe07f6['stop']&&(_0x27b687='noteOff'),this['webaudio']['compatibility']['stop']=_0x27b687;
for(var _0xf96119 in _0xb17fa5){
this['soundList'][_0xf96119]=_0xf96119;
var _0x27b687=_0xb17fa5[_0xf96119]['path'],_0x495202=_0x27b687+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x12d9a5=_0x27b687+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x12d9a5=_0x495202):(_0x27b687=navigator['userAgent']['toLowerCase'](),-0x1!=_0x27b687['indexOf']('safari')&&-0x1>=_0x27b687['indexOf']('chrome')&&(_0x12d9a5=_0x495202),_0x27b687['indexOf']('win64')&&(_0x12d9a5=_0x495202));
var _0x2cd28c=new XMLHttpRequest();
_0x2cd28c['open']('GET',_0x12d9a5,!0x0),_0x2cd28c['responseType']='arraybuffer',_0x2cd28c['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x2cd28c['response'],function(_0x2985ad){
this['webaudio']['buffer']=_0x2985ad,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x12d9a5+'\x22.');

});

}['bind'](this),_0x2cd28c['send']();
if(0x4==_0x2cd28c['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5b2a0a){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xb17fa5));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x560933=function(){
var _0x4b3371=webaudio['context'],_0x1c18af=_0x4b3371['createBuffer'](0x1,0x1,0x5622),_0xd530aa=_0x4b3371['createBufferSource']();
_0xd530aa['buffer']=_0x1c18af,_0xd530aa['connect'](_0x4b3371['destination']),'undefined'===typeof _0xd530aa['start']?_0xd530aa['noteOn'](0x0):_0xd530aa['start'](0x0),setTimeout(function(){
(_0xd530aa['playbackState']===_0xd530aa['PLAYING_STATE']||_0xd530aa['playbackState']===_0xd530aa['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x560933,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x560933,!0x1);

}
},'initHTML5Audio':function(_0x431971){
if(this['useHTML5Audio']&&this['audio']){
var _0x18f416=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x18f416['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x18f416['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x18f416['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x18f416['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x18f416['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x18f416['canPlayType']('audio/x-m4a;
')||_0x18f416['canPlayType']('audio/m4a;
')||_0x18f416['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x18f416['canPlayType']('audio/x-mp4;
')||_0x18f416['canPlayType']('audio/mp4;
')||_0x18f416['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x18f416['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x1f43f8 in _0x431971){
this['soundList'][_0x1f43f8]=_0x1f43f8;
var _0x27a1b5=_0x431971[_0x1f43f8]['path'],_0x18f416=_0x27a1b5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x27a1b5=_0x27a1b5+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x43a1b4=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x43a1b4=_0x18f416:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x43a1b4=_0x27a1b5);
if(_0x43a1b4){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x43a1b4=_0x27a1b5):(_0x431971=navigator['userAgent']['toLowerCase'](),-0x1!=_0x431971['indexOf']('safari')&&-0x1>=_0x431971['indexOf']('chrome')&&(_0x43a1b4=_0x27a1b5)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x43a1b4,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x43a1b4,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x2eb85b=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x2eb85b,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x2eb85b,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x4265f3,_0x315e1f){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x315e1f&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x344eb1='start',_0x3c202c='stop',_0x45ed93=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x45ed93['start']&&(_0x344eb1='noteOn'),this['webaudio']['compatibility']['start']=_0x344eb1,'function'!==typeof _0x45ed93['stop']&&(_0x3c202c='noteOff'),this['webaudio']['compatibility']['stop']=_0x3c202c,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x5e8283){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4265f3||isNaN(_0x4265f3))_0x4265f3=0x0,this['pausedTime']&&(_0x4265f3=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4265f3,this['webaudio']['buffer']['duration']-_0x4265f3),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4265f3));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4265f3);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x1d5c47=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x4265f3)&&(_0x4265f3=0x0,this['pausedTime']&&(_0x4265f3=this['pausedTime'])),_0x344eb1=this['_duration']-_0x4265f3,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x300170=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x300170;

}this['play']();

}['bind'](this),0x3e8*_0x344eb1+this['playDelay']),0x4===_0x1d5c47['readyState']||!_0x1d5c47['readyState']&&navigator['isCocoonJS'])_0x1d5c47['readyState']=0x4,_0x1d5c47['currentTime']=_0x4265f3,_0x1d5c47['muted']=this['muteFlag']||_0x1d5c47['muted'],_0x1d5c47['volume']=this['_volume'],setTimeout(function(){
_0x1d5c47['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x2626f2=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1d5c47['removeEventListener']('canplaythrough',_0x2626f2,!0x1));

}['bind'](this);
_0x1d5c47['addEventListener']('canplaythrough',_0x2626f2,!0x1);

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
var _0x36e6e1=this['audio'];
0x4==_0x36e6e1['readyState']&&(this['pausedTime']=_0x36e6e1['currentTime'],_0x36e6e1['currentTime']=0x0,_0x36e6e1['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x1400d8){
if(isNaN(_0x1400d8)||null==_0x1400d8)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x1400d8,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x545535){
this['parent'](_0x545535),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x483846){
this['parent'](_0x483846),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'loseSound':{
'path':'media/audio/game/lose'
},'chopstickSound':{
'path':'media/audio/game/arrow'
},'impactSound':{
'path':'media/audio/game/impact'
},'clickSound':{
'path':'media/audio/game/tap'
},'hitSound':{
'path':'media/audio/game/pop'
},'hitSound2':{
'path':'media/audio/game/hit'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':0x3a,'startMp3':0x0,'endMp3':0x3a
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

},'muteSFX':function(_0x1b8f1a){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x1b8f1a);

},'muteBGM':function(_0x4e186e){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x4e186e);

},'unmuteSFX':function(_0x1509b4){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1509b4);

},'unmuteBGM':function(_0xbaa13e){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xbaa13e);

},'muteAll':function(_0x303ba8){
this['muteSFX'](_0x303ba8),this['muteBGM'](_0x303ba8);

},'unmuteAll':function(_0x24edeb){
this['unlockWebAudio'](),this['unmuteSFX'](_0x24edeb),this['unmuteBGM'](_0x24edeb);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x3f0270;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5fbc8d=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5fbc8d){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3f0270=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x19af3a=0.1;
ig['ua']['mobile']&&(_0x19af3a=0.115,ig['ua']['android']&&(_0x19af3a=0.45,_0x3f0270&&(_0x19af3a=0.3))),_0x5fbc8d['settings']['spritemap']['music']&&(_0x3f0270=_0x5fbc8d['settings']['spritemap']['music']['end']-_0x19af3a,_0x5fbc8d['getCurrentTime']()>=_0x3f0270&&(_0x3f0270=_0x5fbc8d['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5fbc8d['play'](_0x3f0270,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x19af3a)):_0x5fbc8d['setCurrentTime'](_0x3f0270)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3f0270=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x19af3a=0.1,ig['ua']['mobile']&&(_0x19af3a=0.115,ig['ua']['android']&&(_0x19af3a=0.45,_0x3f0270&&(_0x19af3a=0.3))),_0x5fbc8d=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5fbc8d=0.05),ig['music']['currentTrack']&&(_0x3f0270=ig['music']['currentTrack']['duration']-_0x19af3a,ig['music']['currentTrack']['currentTime']>=_0x3f0270&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5fbc8d,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x19af3a)):ig['music']['currentTrack']['currentTime']=_0x5fbc8d)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.0.3','config':{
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
var _0x23acc3=null;
return this['browserPrefixes']['forEach'](function(_0x1a7a44){
if(this['getHiddenPropertyName'](_0x1a7a44)in document)return _0x23acc3=_0x1a7a44;

}['bind'](this)),_0x23acc3;

},'getHiddenPropertyName':function(_0x31aa0a){
return _0x31aa0a?_0x31aa0a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x5c6f92){
return(_0x5c6f92?_0x5c6f92:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x26f85a){
return _0x26f85a?_0x26f85a+'VisibilityState':'visibilityState';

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

},'focus':function(_0x50762e){
window['focus']&&_0x50762e&&window['focus']();

},'handleDelayedEvent':function(_0x874321){
if(!this['hasView']()||'pause'===_0x874321['type']||'pageHide'===_0x874321['type']||'blur'===_0x874321['type']||'focusout'===_0x874321['type']){
if('blur'===_0x874321['type']||'focusout'===_0x874321['type']){
if(_0x874321['srcElement']&&'text'===_0x874321['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x874321);

}if('focus'===_0x874321['type']||'focusin'===_0x874321['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x874321);

},'startDelayedEventHandler':function(_0x1bc731){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x7f392c){
this['handleDelayedEvent'](_0x7f392c);

}['bind'](this,_0x1bc731),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1bc731):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x58ed8b){
this['handleDelayedEvent'](_0x58ed8b);

}['bind'](this,_0x1bc731),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1bc731):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x3055e1){
this['handleDelayedEvent'](_0x3055e1);

}['bind'](this,_0x1bc731),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x1bc731);

},'onChange':function(_0x50f0b8){
this['startDelayedEventHandler'](_0x50f0b8);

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

},'isSet':function(_0x3f2caa){
return null!==this['get'](_0x3f2caa);

},'initUnset':function(_0x19e536,_0x45d604){
null===this['get'](_0x19e536)&&this['set'](_0x19e536,_0x45d604);

},'get':function(_0x854fa6){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x854fa6));

}catch(_0x279f52){
return window['localStorage']['getItem'](_0x854fa6);

}
},'getInt':function(_0x403f9d){
return~~this['get'](_0x403f9d);

},'getFloat':function(_0x148263){
return parseFloat(this['get'](_0x148263));

},'getBool':function(_0x2caac3){
return!!this['get'](_0x2caac3);

},'key':function(_0x1f700e){
return this['isCapable']()?window['localStorage']['key'](_0x1f700e):null;

},'set':function(_0x378cb3,_0x3ebf5f){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x378cb3,JSON['stringify'](_0x3ebf5f));

}catch(_0x46ae7c){
console['log'](_0x46ae7c);

}
},'setHighest':function(_0x3be8c4,_0x5ed96f){
_0x5ed96f>this['getFloat'](_0x3be8c4)&&this['set'](_0x3be8c4,_0x5ed96f);

},'remove':function(_0x6ba554){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x6ba554);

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
for(var _0x1f4325 in this['bindings']){
this[_0x1f4325]=_0x1f4325;
for(var _0x5b6844=0x0;
_0x5b6844<this['bindings'][_0x1f4325]['length'];
_0x5b6844++)ig['input']['bind'](this['bindings'][_0x1f4325][_0x5b6844],_0x1f4325);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x113e15=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x113e15/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x113e15/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x3dd537 in this['bindings']){
this[_0x3dd537]=_0x3dd537;
for(var _0x2919fc=0x0;
_0x2919fc<this['bindings'][_0x3dd537]['length'];
_0x2919fc++)ig['input']['bind'](this['bindings'][_0x3dd537][_0x2919fc],_0x3dd537);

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
var _0x3f691f=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3f691f&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x3f691f;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5a6813){
return'object'==typeof _0x5a6813?_0x5a6813['pressed']:0x1==_0x5a6813;

},'buttonDown':function(_0x2bbd36){
if(_0x2bbd36=this['bindings'][_0x2bbd36])this['states'][_0x2bbd36]=!0x0,this['downLocks'][_0x2bbd36]||(this['presses'][_0x2bbd36]=!0x0,this['downLocks'][_0x2bbd36]=!0x0);

},'buttonUp':function(_0x10b844){
if((_0x10b844=this['bindings'][_0x10b844])&&this['downLocks'][_0x10b844]&&!this['upLocks'][_0x10b844])this['states'][_0x10b844]=!0x1,this['releases'][_0x10b844]=!0x0,this['upLocks'][_0x10b844]=!0x0;

},'clearPressed':function(){
for(var _0x516536 in this['releases'])this['states'][_0x516536]=!0x1,this['downLocks'][_0x516536]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x590ff2,_0x159d14){
this['bindings'][_0x590ff2]=_0x159d14;

},'unbind':function(_0x2f6850){
this['releases'][this['bindings'][_0x2f6850]]=!0x0,this['bindings'][_0x2f6850]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x41a94b){
return this['states'][_0x41a94b];

},'pressed':function(_0x43d0c1){
return this['presses'][_0x43d0c1];

},'released':function(_0x2cb94d){
return this['releases'][_0x2cb94d];

},'clamp':function(_0x4c5ff2,_0x1ed2b4,_0x4298fb){
return _0x4c5ff2<_0x1ed2b4?_0x1ed2b4:_0x4c5ff2>_0x4298fb?_0x4298fb:_0x4c5ff2;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x1e7696 in this['bindings']){
for(var _0x3fb70a=!0x1,_0x137e58=0x0;
_0x137e58<this['list']['length'];
_0x137e58++){
var _0x325742=this['list'][_0x137e58];
if(_0x325742&&_0x325742['buttons']&&this['buttonPressed'](_0x325742['buttons'][_0x1e7696])){
_0x3fb70a=!0x0;
break;

}
}_0x3fb70a?this['buttonDown'](_0x1e7696):this['buttonUp'](_0x1e7696);

}for(_0x137e58=0x0;
_0x137e58<this['list']['length'];
_0x137e58++)if((_0x325742=this['list'][_0x137e58])&&_0x325742['axes']){
_0x1e7696=_0x325742['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3fb70a=_0x325742['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x1abf28=_0x325742['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x325742=_0x325742['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1e7696)?0x0:_0x1e7696,this['leftStick']['y']+=isNaN(_0x3fb70a)?0x0:_0x3fb70a,this['rightStick']['x']+=isNaN(_0x1abf28)?0x0:_0x1abf28,this['rightStick']['y']+=isNaN(_0x325742)?0x0:_0x325742;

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
for(var _0x309e7a in this['bindings'])for(var _0x4edcfa=0x0;
_0x4edcfa<this['bindings'][_0x309e7a]['length'];
_0x4edcfa++)ig['gamepadInput']['bind'](this['bindings'][_0x309e7a][_0x4edcfa],_0x309e7a);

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
for(var _0x5b4d6f=[],_0x1c8670=0x0;
_0x1c8670<ig['multitouchInput']['touches']['length'];
_0x1c8670++){
var _0x32a3b8=ig['multitouchInput']['touches'][_0x1c8670];
_0x5b4d6f['push']({
'x':_0x32a3b8['x'],'y':_0x32a3b8['y']
});

}return _0x5b4d6f;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x1fa3ed){
if(ig['ua']['touchDevice']){
var _0x38da95=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x23e29e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x38da95=ig['system']['scale']*(_0x38da95/ ig['system']['realWidth']),_0x23e29e=ig['system']['scale']*(_0x23e29e/ ig['system']['realHeight']);
if(_0x1fa3ed['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1fa3ed['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3a11ab={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a11ab=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x387958=0x0;
_0x387958<_0x1fa3ed['touches']['length'];
_0x387958++){
var _0x2060f3=_0x1fa3ed['touches'][_0x387958];
_0x2060f3&&this['touches']['push']({
'x':(_0x2060f3['clientX']-_0x3a11ab['left'])/_0x38da95,'y':(_0x2060f3['clientY']-_0x3a11ab['top'])/_0x23e29e
});

}
}else this['windowMove'](_0x1fa3ed);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xc45c42){

}
},'touchdown':function(_0x4c99aa){
var _0x5a31ce=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5187f1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5a31ce=ig['system']['scale']*(_0x5a31ce/ ig['system']['realWidth']),_0x5187f1=ig['system']['scale']*(_0x5187f1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4c99aa);
else{
if(ig['ua']['touchDevice']&&_0x4c99aa['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4c99aa['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xe9608f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xe9608f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xb046b3=0x0;
_0xb046b3<_0x4c99aa['touches']['length'];
_0xb046b3++){
var _0x9733a0=_0x4c99aa['touches'][_0xb046b3];
_0x9733a0&&this['touches']['push']({
'x':(_0x9733a0['clientX']-_0xe9608f['left'])/_0x5a31ce,'y':(_0x9733a0['clientY']-_0xe9608f['top'])/_0x5187f1
});

}
}
}
},'touchup':function(_0x114701){
var _0x5b2cb3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x5b2cb3=ig['system']['scale']*(_0x5b2cb3/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x114701);
else{
this['lastEventUp']=_0x114701;
var _0x2acef6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2acef6=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x114701=(_0x114701['changedTouches'][0x0]['clientX']-_0x2acef6['left'])/_0x5b2cb3;
for(_0x5b2cb3=0x0;
_0x5b2cb3<this['touches']['length'];
_0x5b2cb3++)this['touches'][_0x5b2cb3]['x']>=_0x114701-0x28&&this['touches'][_0x5b2cb3]['x']<=_0x114701+0x28&&this['touches']['splice'](_0x5b2cb3,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xd9b983){

}
},'windowKeyDown':function(_0x15f174){
var _0x55fcea=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1c7703=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x55fcea=ig['system']['scale']*(_0x55fcea/ ig['system']['realWidth']),_0x1c7703=ig['system']['scale']*(_0x1c7703/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x466904={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x466904=ig['system']['canvas']['getBoundingClientRect']()),_0x15f174=_0x15f174['changedTouches']?_0x15f174['changedTouches']:[_0x15f174];
for(var _0x1e9f44=0x0;
_0x1e9f44<_0x15f174['length'];
++_0x1e9f44){
for(var _0x3e8cb9=_0x15f174[_0x1e9f44],_0x1884dd='undefined'!=typeof _0x3e8cb9['identifier']?_0x3e8cb9['identifier']:'undefined'!=typeof _0x3e8cb9['pointerId']?_0x3e8cb9['pointerId']:0x1,_0x47eaed=(_0x3e8cb9['clientX']-_0x466904['left'])/_0x55fcea,_0x3e8cb9=(_0x3e8cb9['clientY']-_0x466904['top'])/_0x1c7703,_0x5c1fd7=0x0;
_0x5c1fd7<this['touches']['length'];
++_0x5c1fd7)this['touches'][_0x5c1fd7]['identifier']==_0x1884dd&&this['touches']['splice'](_0x5c1fd7,0x1);
this['touches']['push']({
'x':_0x47eaed,'y':_0x3e8cb9,'identifier':_0x1884dd
});

}for(_0x55fcea=0x0;
_0x55fcea<this['touches']['length'];
_0x55fcea++);

}
},'windowKeyUp':function(_0x4dadac){
_0x4dadac='undefined'!=typeof _0x4dadac['identifier']?_0x4dadac['identifier']:'undefined'!=typeof _0x4dadac['pointerId']?_0x4dadac['pointerId']:0x1;
for(var _0x2031ce=0x0;
_0x2031ce<this['touches']['length'];
++_0x2031ce)this['touches'][_0x2031ce]['identifier']==_0x4dadac&&this['touches']['splice'](_0x2031ce,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x55d70b){

}
},'windowMove':function(_0x29b8db){
var _0x47aa09=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5b5f33=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x47aa09=ig['system']['scale']*(_0x47aa09/ ig['system']['realWidth']),_0x5b5f33=ig['system']['scale']*(_0x5b5f33/ ig['system']['realHeight']),_0x55ff8a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x55ff8a=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x5203bf='undefined'!=typeof _0x29b8db['identifier']?_0x29b8db['identifier']:'undefined'!=typeof _0x29b8db['pointerId']?_0x29b8db['pointerId']:0x1,_0x667489=0x0;
_0x667489<this['touches']['length'];
++_0x667489)if(this['touches'][_0x667489]['identifier']==_0x5203bf){
var _0x27c203=(_0x29b8db['clientY']-_0x55ff8a['top'])/_0x5b5f33;
this['touches'][_0x667489]['x']=(_0x29b8db['clientX']-_0x55ff8a['left'])/_0x47aa09,this['touches'][_0x667489]['y']=_0x27c203;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x9c712b){

}
},'clear':function(){
for(var _0x569994=0x0;
_0x569994<this['released']['length'];
++_0x569994)this['released'][_0x569994]&&(this['released']['splice'](_0x569994,0x1),_0x569994--);

},'pollMultitouch':function(_0x1fc227){
!this['multitouchCapable']&&0x1<_0x1fc227&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x37fcd1,_0x13f570){
for(var _0x565790=0x0;
_0x565790<_0x13f570['length'];
_0x565790++)for(var _0x226f9b=0x0;
_0x226f9b<_0x37fcd1['length'];
_0x226f9b++)_0x37fcd1[_0x226f9b]['identifier']===_0x13f570[_0x565790]['identifier']&&(_0x37fcd1['splice'](_0x226f9b,0x1),_0x226f9b--);

},'updateSizeProperties':function(){
var _0x210ab2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xb31bdb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x210ab2/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0xb31bdb/ ig['system']['realHeight']);

},'upgrade':function(_0x109aed,_0x1bb211,_0x71411a){
var _0x43b4fc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x43b4fc=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x238333=(_0x71411a['clientX']-_0x43b4fc['left'])/this['scaleX'],_0x43b4fc=(_0x71411a['clientY']-_0x43b4fc['top'])/this['scaleY'],_0x4db673=0x0;
_0x4db673<_0x109aed['length'];
_0x4db673++)if(void 0x0!==typeof _0x109aed[_0x4db673]['identifier']&&void 0x0!==typeof _0x71411a['identifier']&&_0x71411a['identifier']===_0x109aed[_0x4db673]['identifier']){
_0x109aed['splice'](_0x4db673,0x1),_0x1bb211['push']({
'identifier':_0x71411a['identifier'],'x':_0x238333,'y':_0x43b4fc
});
break;

}
},'updateArray':function(_0xe3293,_0x25d25f){
var _0x101cc2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x101cc2=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1d208f=(_0x25d25f['clientX']-_0x101cc2['left'])/this['scaleX'],_0x101cc2=(_0x25d25f['clientY']-_0x101cc2['top'])/this['scaleY'],_0x26b161=0x0;
_0x26b161<_0xe3293['length'];
_0x26b161++)if(void 0x0!==typeof _0xe3293[_0x26b161]['identifier']&&void 0x0!==typeof _0x25d25f['identifier']&&_0x25d25f['identifier']===_0xe3293[_0x26b161]['identifier']){
_0xe3293[_0x26b161]['x']=_0x1d208f,_0xe3293[_0x26b161]['y']=_0x101cc2;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x597db5,_0x5b737c){
null===this['get'](_0x597db5)&&this['set'](_0x597db5,_0x5b737c);

},'set':function(_0x5a1436,_0x15b9b6){
this['tempData'][_0x5a1436]=JSON['stringify'](_0x15b9b6);

},'setHighest':function(_0x1f14b8,_0xd0d96c){
_0xd0d96c>this['getFloat'](_0x1f14b8)&&this['set'](_0x1f14b8,_0xd0d96c);

},'get':function(_0x1b1eba){
return'undefined'==typeof this['tempData'][_0x1b1eba]?null:JSON['parse'](this['tempData'][_0x1b1eba]);

},'getInt':function(_0x2a3d98){
return~~this['get'](_0x2a3d98);

},'getFloat':function(_0x4db961){
return parseFloat(this['get'](_0x4db961));

},'getBool':function(_0x2e5688){
return!!this['get'](_0x2e5688);

},'isSet':function(_0x49308c){
return null!==this['get'](_0x49308c);

},'remove':function(_0x20a9e8){
delete this['tempData'][_0x20a9e8];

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

}catch(_0x421be3){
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

},'press':function(_0x26d747){
return ig['input']['pressed'](_0x26d747)||this['gamepad']&&this['gamepad']['press'](_0x26d747)?!0x0:!0x1;

},'held':function(_0x468413){
return ig['input']['state'](_0x468413)||this['gamepad']&&this['gamepad']['state'](_0x468413)?!0x0:!0x1;

},'release':function(_0x23715b){
return ig['input']['released'](_0x23715b)||this['gamepad']&&this['gamepad']['released'](_0x23715b)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x361130,_0x56bc60,_0x46e984,_0x3610e3,_0x3753c9){
return _0x361130['x']>_0x56bc60+_0x3610e3||_0x361130['x']<_0x56bc60||_0x361130['y']>_0x46e984+_0x3753c9||_0x361130['y']<_0x46e984?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1ffc35){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5170e1){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5170e1):null;

},'storageGet':function(_0x510593){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x510593):null;

},'storageSet':function(_0xccc5a5,_0x48e105){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0xccc5a5,_0x48e105):null;

},'assert':function(_0x44cf41,_0x477adb,_0x50bc46){
if(_0x477adb!==_0x50bc46)throw'actualValue:'+_0x477adb+'\x20not\x20equal\x20to\x20testValue:'+_0x50bc46+'\x20at\x20'+_0x44cf41;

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
var _0x51e067=this['storage']['get'](this['storageName']);
if(null===_0x51e067||'undefined'===typeof _0x51e067)_0x51e067=this['initData']();
for(var _0x4baf47 in _0x51e067)this['sessionData'][_0x4baf47]=_0x51e067[_0x4baf47];
this['storage']['set'](this['storageName'],_0x51e067);

},ig['Game']['prototype']['saveAll']=function(){
var _0x122ecb=this['storage']['get'](this['storageName']),_0x59242d;
for(_0x59242d in _0x122ecb)_0x122ecb[_0x59242d]=this['sessionData'][_0x59242d];
this['storage']['set'](this['storageName'],_0x122ecb);

},ig['Game']['prototype']['load']=function(_0x19ad13){
return this['storage']['get'](this['storageName'])[_0x19ad13];

},ig['Game']['prototype']['save']=function(_0x14fcbf,_0x42ec71){
var _0xf774b6=this['storage']['get'](this['storageName']);
_0xf774b6[_0x14fcbf]=_0x42ec71,this['storage']['set'](this['storageName'],_0xf774b6);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'bg':new ig['Image']('media/graphics/game/ui/main-bg.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/fill-loading.png'),'loadingBarSize':{
'x':0x11f,'y':0x23
},'init':function(_0x489bf6,_0x368b9c){
this['parent'](_0x489bf6,_0x368b9c),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),ig['system']['setGame'](MyGame);

}['bind'](this)):(this['_endParent'](),ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0xb26c77){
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
\x20font-family:\x20grobold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&console['log']('sizeHandler'));

}catch(_0x49012f){
console['log'](_0x49012f);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0xb26c77&&_0xb26c77();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x499717=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x786e0c=ig['responsive']['fillScale'];
w=this['loadingBarSize']['x'],h=this['loadingBarSize']['y'],x=0.5*ig['responsive']['width']-w/0x2,y=0.65*ig['responsive']['height'],ig['responsive']['drawScaledImage'](this['bg'],_0x499717['x'],_0x499717['y'],_0x786e0c,_0x786e0c,0.5,0.5),ig['ua']['mobile']?this['splashMobile']['draw'](_0x499717['x']-0.5*this['splashMobile']['width'],_0x499717['y']-0.5*this['splashMobile']['height']):this['splashDesktop']['draw'](_0x499717['x']-0.5*this['splashDesktop']['width'],_0x499717['y']-0.5*this['splashDesktop']['height']),this['loadingFrameImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']),this['loadingBarImage']['draw'](x+0x3,y+0x3,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),text=_STRINGS['Splash']['Loading'],ig['system']['context']['font']='30px\x20camberra',ig['system']['context']['fillText'](text,x+0x46,y+0x50);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xdb06f1){
for(var _0x206c04=0x0;
_0x206c04<this['length'];
++_0x206c04)if(this[_0x206c04]===_0xdb06f1)return _0x206c04;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x47191a=[],_0xca5a04=0x0;
_0xca5a04<this['tweens']['length'];
_0xca5a04++)this['tweens'][_0xca5a04]['update'](),this['tweens'][_0xca5a04]['complete']||_0x47191a['push'](this['tweens'][_0xca5a04]);
this['tweens']=_0x47191a;

}
},ig['Entity']['prototype']['tween']=function(_0x15e96c,_0x248d74,_0x26739a){
return _0x15e96c=new ig['Tween'](this,_0x15e96c,_0x248d74,_0x26739a),this['tweens']['push'](_0x15e96c),_0x15e96c;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x2c708f=0x0;
_0x2c708f<this['tweens']['length'];
_0x2c708f++)this['tweens'][_0x2c708f]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x4276b7=0x0;
_0x4276b7<this['tweens']['length'];
_0x4276b7++)this['tweens'][_0x4276b7]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x143d50){
for(var _0x54058c=0x0;
_0x54058c<this['tweens']['length'];
_0x54058c++)this['tweens'][_0x54058c]['stop'](_0x143d50);

},ig['Tween']=function(_0x5c1109,_0x313e74,_0x944a0f,_0xaabc96){
var _0x48b40e={

},_0x228fc3={

},_0x3c9ee5={

},_0x3b9099=0x0,_0x34be41=!0x1,_0xa0b154=!0x1,_0x47e4f7=!0x1;
this['duration']=_0x944a0f,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0xaabc96),this['loopNum']=this['loopCount'],this['chain']=function(_0x3d8648){
_0x47e4f7=_0x3d8648;

},this['initEnd']=function(_0x1bc8a9,_0xb0c0e1,_0x307faf){
if('object'!==typeof _0xb0c0e1[_0x1bc8a9])_0x307faf[_0x1bc8a9]=_0xb0c0e1[_0x1bc8a9];
else{
for(subprop in _0xb0c0e1[_0x1bc8a9])_0x307faf[_0x1bc8a9]||(_0x307faf[_0x1bc8a9]={

}),this['initEnd'](subprop,_0xb0c0e1[_0x1bc8a9],_0x307faf[_0x1bc8a9]);

}
},this['initStart']=function(_0x2ceef7,_0xa9ce25,_0x3d4ab3,_0x51d387){
if('object'!==typeof _0x3d4ab3[_0x2ceef7])'undefined'!==typeof _0xa9ce25[_0x2ceef7]&&(_0x51d387[_0x2ceef7]=_0x3d4ab3[_0x2ceef7]);
else{
for(subprop in _0x3d4ab3[_0x2ceef7])_0x51d387[_0x2ceef7]||(_0x51d387[_0x2ceef7]={

}),'undefined'!==typeof _0xa9ce25[_0x2ceef7]&&this['initStart'](subprop,_0xa9ce25[_0x2ceef7],_0x3d4ab3[_0x2ceef7],_0x51d387[_0x2ceef7]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x3b9099=0x0,-0x1==_0x5c1109['tweens']['indexOf'](this)&&_0x5c1109['tweens']['push'](this),_0xa0b154=!0x0,_0x34be41=new ig['Timer']();
for(var _0x4a33a2 in _0x313e74)this['initEnd'](_0x4a33a2,_0x313e74,_0x228fc3);
for(_0x4a33a2 in _0x228fc3)this['initStart'](_0x4a33a2,_0x228fc3,_0x5c1109,_0x48b40e),this['initDelta'](_0x4a33a2,_0x3c9ee5,_0x5c1109,_0x228fc3);

},this['initDelta']=function(_0x5b719c,_0x46a9d7,_0x22d6c2,_0x361339){
if('object'!==typeof _0x361339[_0x5b719c])_0x46a9d7[_0x5b719c]=_0x361339[_0x5b719c]-_0x22d6c2[_0x5b719c];
else{
for(subprop in _0x361339[_0x5b719c])_0x46a9d7[_0x5b719c]||(_0x46a9d7[_0x5b719c]={

}),this['initDelta'](subprop,_0x46a9d7[_0x5b719c],_0x22d6c2[_0x5b719c],_0x361339[_0x5b719c]);

}
},this['propUpdate']=function(_0x318518,_0x11f749,_0x1b99d7,_0x520829,_0x3c91c1){
if('object'!==typeof _0x1b99d7[_0x318518])_0x11f749[_0x318518]='undefined'!=typeof _0x1b99d7[_0x318518]?_0x1b99d7[_0x318518]+_0x520829[_0x318518]*_0x3c91c1:_0x11f749[_0x318518];
else{
for(subprop in _0x1b99d7[_0x318518])this['propUpdate'](subprop,_0x11f749[_0x318518],_0x1b99d7[_0x318518],_0x520829[_0x318518],_0x3c91c1);

}
},this['propSet']=function(_0x244e2f,_0x4d1631,_0x1826a4){
if('object'!==typeof _0x4d1631[_0x244e2f])_0x1826a4[_0x244e2f]=_0x4d1631[_0x244e2f];
else{
for(subprop in _0x4d1631[_0x244e2f])_0x1826a4[_0x244e2f]||(_0x1826a4[_0x244e2f]={

}),this['propSet'](subprop,_0x4d1631[_0x244e2f],_0x1826a4[_0x244e2f]);

}
},this['update']=function(){
if(!_0xa0b154)return!0x1;
if(this['delay']){
if(_0x34be41['delta']()<this['delay'])return;
this['delay']=0x0,_0x34be41['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x5ad383=(_0x34be41['delta']()+_0x3b9099)/this['duration'],_0x5ad383=0x1<_0x5ad383?0x1:_0x5ad383,_0x392355=this['easing'](_0x5ad383);
for(property in _0x3c9ee5)this['propUpdate'](property,_0x5c1109,_0x48b40e,_0x3c9ee5,_0x392355);
if(0x1<=_0x5ad383){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x47e4f7&&_0x47e4f7['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x48b40e)this['propSet'](property,_0x48b40e,_0x5c1109);
_0x3b9099=0x0,_0x34be41['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x5ad383={

},_0x392355={

},ig['merge'](_0x5ad383,_0x228fc3),ig['merge'](_0x392355,_0x48b40e),ig['merge'](_0x48b40e,_0x5ad383),ig['merge'](_0x228fc3,_0x392355);
for(property in _0x228fc3)this['initDelta'](property,_0x3c9ee5,_0x5c1109,_0x228fc3);
_0x3b9099=0x0,_0x34be41['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x34be41&&_0x34be41['delta']&&(_0x3b9099+=_0x34be41['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x34be41&&_0x34be41['reset']&&_0x34be41['reset']();

},this['stop']=function(_0x47b895){
_0x47b895&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3b9099+=_0x944a0f,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x4a7029){
return _0x4a7029;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x45d40c){
return _0x45d40c*_0x45d40c;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1c83ae){
return-_0x1c83ae*(_0x1c83ae-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x114aeb){
return 0x1>(_0x114aeb*=0x2)?0.5*_0x114aeb*_0x114aeb:-0.5*(--_0x114aeb*(_0x114aeb-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x515416){
return _0x515416*_0x515416*_0x515416;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x40e03a){
return--_0x40e03a*_0x40e03a*_0x40e03a+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x48549d){
return 0x1>(_0x48549d*=0x2)?0.5*_0x48549d*_0x48549d*_0x48549d:0.5*((_0x48549d-=0x2)*_0x48549d*_0x48549d+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1b56aa){
return _0x1b56aa*_0x1b56aa*_0x1b56aa*_0x1b56aa;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x13d4ee){
return-(--_0x13d4ee*_0x13d4ee*_0x13d4ee*_0x13d4ee-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x18cf41){
return 0x1>(_0x18cf41*=0x2)?0.5*_0x18cf41*_0x18cf41*_0x18cf41*_0x18cf41:-0.5*((_0x18cf41-=0x2)*_0x18cf41*_0x18cf41*_0x18cf41-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x15a42d){
return _0x15a42d*_0x15a42d*_0x15a42d*_0x15a42d*_0x15a42d;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x518de2){
return(_0x518de2-=0x1)*_0x518de2*_0x518de2*_0x518de2*_0x518de2+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x333475){
return 0x1>(_0x333475*=0x2)?0.5*_0x333475*_0x333475*_0x333475*_0x333475*_0x333475:0.5*((_0x333475-=0x2)*_0x333475*_0x333475*_0x333475*_0x333475+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x128f64){
return-Math['cos'](_0x128f64*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x43b032){
return Math['sin'](_0x43b032*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4b9516){
return-0.5*(Math['cos'](Math['PI']*_0x4b9516)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x17bada){
return 0x0==_0x17bada?0x0:Math['pow'](0x2,0xa*(_0x17bada-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xc0107b){
return 0x1==_0xc0107b?0x1:-Math['pow'](0x2,-0xa*_0xc0107b)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x287299){
return 0x0==_0x287299?0x0:0x1==_0x287299?0x1:0x1>(_0x287299*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x287299-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x287299-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1a4a25){
return-(Math['sqrt'](0x1-_0x1a4a25*_0x1a4a25)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0xbe10fb){
return Math['sqrt'](0x1- --_0xbe10fb*_0xbe10fb);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3eb31d){
return 0x1>(_0x3eb31d/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3eb31d*_0x3eb31d)-0x1):0.5*(Math['sqrt'](0x1-(_0x3eb31d-=0x2)*_0x3eb31d)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x23739c){
var _0x171a13,_0x23ec9d=0.1,_0x305287=0.4;
if(0x0==_0x23739c)return 0x0;
if(0x1==_0x23739c)return 0x1;
return _0x305287||(_0x305287=0.3),!_0x23ec9d||0x1>_0x23ec9d?(_0x23ec9d=0x1,_0x171a13=_0x305287/0x4):_0x171a13=_0x305287/(0x2*Math['PI'])*Math['asin'](0x1/_0x23ec9d),-(_0x23ec9d*Math['pow'](0x2,0xa*(_0x23739c-=0x1))*Math['sin'](0x2*(_0x23739c-_0x171a13)*Math['PI']/_0x305287));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x571481){
var _0x2821bf,_0x50a2f2=0.1,_0x4b02f0=0.4;
if(0x0==_0x571481)return 0x0;
if(0x1==_0x571481)return 0x1;
return _0x4b02f0||(_0x4b02f0=0.3),!_0x50a2f2||0x1>_0x50a2f2?(_0x50a2f2=0x1,_0x2821bf=_0x4b02f0/0x4):_0x2821bf=_0x4b02f0/(0x2*Math['PI'])*Math['asin'](0x1/_0x50a2f2),_0x50a2f2*Math['pow'](0x2,-0xa*_0x571481)*Math['sin'](0x2*(_0x571481-_0x2821bf)*Math['PI']/_0x4b02f0)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x37572b){
var _0x31d0b6,_0x21912b=0.1,_0x53abd8=0.4;
if(0x0==_0x37572b)return 0x0;
if(0x1==_0x37572b)return 0x1;
return _0x53abd8||(_0x53abd8=0.3),!_0x21912b||0x1>_0x21912b?(_0x21912b=0x1,_0x31d0b6=_0x53abd8/0x4):_0x31d0b6=_0x53abd8/(0x2*Math['PI'])*Math['asin'](0x1/_0x21912b),0x1>(_0x37572b*=0x2)?-0.5*_0x21912b*Math['pow'](0x2,0xa*(_0x37572b-=0x1))*Math['sin'](0x2*(_0x37572b-_0x31d0b6)*Math['PI']/_0x53abd8):0.5*_0x21912b*Math['pow'](0x2,-0xa*(_0x37572b-=0x1))*Math['sin'](0x2*(_0x37572b-_0x31d0b6)*Math['PI']/_0x53abd8)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x23b62a){
return _0x23b62a*_0x23b62a*(2.70158*_0x23b62a-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x3df77f){
return(_0x3df77f-=0x1)*_0x3df77f*(2.70158*_0x3df77f+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x2a4ab1){
return 0x1>(_0x2a4ab1*=0x2)?0.5*_0x2a4ab1*_0x2a4ab1*(3.5949095*_0x2a4ab1-2.5949095):0.5*((_0x2a4ab1-=0x2)*_0x2a4ab1*(3.5949095*_0x2a4ab1+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x48d687){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x48d687);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3dae1f){
return(_0x3dae1f/=0x1)<0x1/2.75?7.5625*_0x3dae1f*_0x3dae1f:_0x3dae1f<0x2/2.75?7.5625*(_0x3dae1f-=1.5/2.75)*_0x3dae1f+0.75:_0x3dae1f<2.5/2.75?7.5625*(_0x3dae1f-=2.25/2.75)*_0x3dae1f+0.9375:7.5625*(_0x3dae1f-=2.625/2.75)*_0x3dae1f+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x407834){
return 0.5>_0x407834?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x407834):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x407834-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x3f676c,_0x1d7d32){
var _0x504e0c=_0x3f676c['length']-0x1,_0x5dbfc6=_0x504e0c*_0x1d7d32,_0xeac52c=Math['floor'](_0x5dbfc6),_0x5afec8=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1d7d32?_0x5afec8(_0x3f676c[0x0],_0x3f676c[0x1],_0x5dbfc6):0x1<_0x1d7d32?_0x5afec8(_0x3f676c[_0x504e0c],_0x3f676c[_0x504e0c-0x1],_0x504e0c-_0x5dbfc6):_0x5afec8(_0x3f676c[_0xeac52c],_0x3f676c[_0xeac52c+0x1>_0x504e0c?_0x504e0c:_0xeac52c+0x1],_0x5dbfc6-_0xeac52c);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x264f44){
this['standing']=!0x1,_0x264f44['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x264f44['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x264f44['collision']['slope']){
var _0x13fdb4=_0x264f44['collision']['slope'];
if(0x0<this['bounciness']){
var _0x54a9a4=this['vel']['x']*_0x13fdb4['nx']+this['vel']['y']*_0x13fdb4['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x13fdb4['nx']*_0x54a9a4)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x13fdb4['ny']*_0x54a9a4)*this['bounciness'];

}else _0x54a9a4=(this['vel']['x']*_0x13fdb4['x']+this['vel']['y']*_0x13fdb4['y'])/(_0x13fdb4['x']*_0x13fdb4['x']+_0x13fdb4['y']*_0x13fdb4['y']),this['vel']['x']=_0x13fdb4['x']*_0x54a9a4,this['vel']['y']=_0x13fdb4['y']*_0x54a9a4,_0x13fdb4=Math['atan2'](_0x13fdb4['x'],_0x13fdb4['y']),_0x13fdb4>this['slopeStanding']['min']&&_0x13fdb4<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x264f44['pos']['x'],this['pos']['y']=_0x264f44['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x12fccb){
for(var _0x586b96=0x0;
_0x586b96<this['length'];
++_0x586b96)if(this[_0x586b96]===_0x12fccb)return _0x586b96;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x59f5f2){
this['_tweens']['push'](_0x59f5f2);

},'remove':function(_0x2bb557){
_0x2bb557=this['_tweens']['indexOf'](_0x2bb557),-0x1!==_0x2bb557&&this['_tweens']['splice'](_0x2bb557,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x49ab53=0x0,_0x2897ee=null;
_0x49ab53<this['_tweens']['length'];
)_0x2897ee=this['_tweens'][_0x49ab53],_0x2897ee['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x2897ee),_0x2897ee['pause']()),_0x49ab53++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4067f8=0x0;
_0x4067f8<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4067f8]['resume'](),_0x4067f8++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0xabb754,_0x4f75d1){
if(0x0===this['_tweens']['length'])return!0x1;
var _0xe4d21c=0x0;
for(_0xabb754=void 0x0!==_0xabb754?_0xabb754:ig['game']['tweens']['now']();
_0xe4d21c<this['_tweens']['length'];
)this['_tweens'][_0xe4d21c]['update'](_0xabb754)||_0x4f75d1?_0xe4d21c++:this['_tweens']['splice'](_0xe4d21c,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x4f10e5){
this['_object']=_0x4f10e5;

},'to':function(_0xf6c84a,_0x2579e5){
return this['_valuesEnd']=_0xf6c84a,void 0x0!==_0x2579e5&&(this['_duration']=_0x2579e5),this;

},'start':function(_0x2cbf00){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x2cbf00?_0x2cbf00:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x2c9933 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2c9933]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2c9933]['length'])continue;
this['_valuesEnd'][_0x2c9933]=[this['_object'][_0x2c9933]]['concat'](this['_valuesEnd'][_0x2c9933]);

}void 0x0!==this['_object'][_0x2c9933]&&(this['_valuesStart'][_0x2c9933]=this['_object'][_0x2c9933],!0x1===this['_valuesStart'][_0x2c9933]instanceof Array&&(this['_valuesStart'][_0x2c9933]*=0x1),this['_valuesStartRepeat'][_0x2c9933]=this['_valuesStart'][_0x2c9933]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x10a521=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x10a521,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x4b3150=0x0,_0x38e0f1=this['_chainedTweens']['length'];
_0x4b3150<_0x38e0f1;
_0x4b3150++)this['_chainedTweens'][_0x4b3150]['stop']();

},'delay':function(_0x93b01e){
return this['_delayTime']=_0x93b01e,this;

},'repeat':function(_0x9fb06a){
return this['_repeat']=_0x9fb06a,this;

},'repeatDelay':function(_0x28bd14){
return this['_repeatDelayTime']=_0x28bd14,this;

},'yoyo':function(_0x3c9051){
return this['_yoyo']=_0x3c9051,this;

},'easing':function(_0x4dbcdc){
return this['_easingFunction']=_0x4dbcdc,this;

},'interpolation':function(_0x35cb0f){
return this['_interpolationFunction']=_0x35cb0f,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x2204d0){
return this['_onStartCallback']=_0x2204d0,this;

},'onUpdate':function(_0x444b7f){
return this['_onUpdateCallback']=_0x444b7f,this;

},'onComplete':function(_0x45bee9){
return this['_onCompleteCallback']=_0x45bee9,this;

},'onStop':function(_0x4fa091){
return this['_onStopCallback']=_0x4fa091,this;

},'onPause':function(_0x2cd9be){
return this['_onPauseCallback']=_0x2cd9be,this;

},'onResume':function(_0x494be6){
return this['_onResumeCallback']=_0x494be6,this;

},'update':function(_0xc17adf){
var _0x267642,_0x21d0f0,_0xc1fb92;
if(_0xc17adf<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x21d0f0=(_0xc17adf-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x21d0f0=0x1<_0x21d0f0?0x1:_0x21d0f0,_0xc1fb92=this['_easingFunction'](_0x21d0f0);
for(_0x267642 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x267642]){
var _0x28dd49=this['_valuesStart'][_0x267642]||0x0,_0x54ce49=this['_valuesEnd'][_0x267642];
_0x54ce49 instanceof Array?this['_object'][_0x267642]=this['_interpolationFunction'](_0x54ce49,_0xc1fb92):('string'===typeof _0x54ce49&&(_0x54ce49='+'===_0x54ce49['charAt'](0x0)||'-'===_0x54ce49['charAt'](0x0)?_0x28dd49+parseFloat(_0x54ce49):parseFloat(_0x54ce49)),'number'===typeof _0x54ce49&&(this['_object'][_0x267642]=_0x28dd49+(_0x54ce49-_0x28dd49)*_0xc1fb92));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0xc1fb92);
if(0x1===_0x21d0f0){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x267642 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x267642]&&(this['_valuesStartRepeat'][_0x267642]=_valuesStartRepeat[_0x267642]+parseFloat(_valuesEnd[_0x267642])),this['_yoyo']&&(_0x21d0f0=this['_valuesStartRepeat'][_0x267642],this['_valuesStartRepeat'][_0x267642]=this['_valuesEnd'][_0x267642],this['_valuesEnd'][_0x267642]=_0x21d0f0),this['_valuesStart'][_0x267642]=this['_valuesStartRepeat'][_0x267642];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xc17adf+this['_repeatDelayTime']:_0xc17adf+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0xc17adf=0x0;
for(_0x267642=this['_chainedTweens']['length'];
_0xc17adf<_0x267642;
_0xc17adf++)this['_chainedTweens'][_0xc17adf]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x215b4e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x4dac7d,_0x25ed7e){
var _0x48523d=_0x4dac7d['length']-0x1,_0x3f8ac6=_0x48523d*_0x25ed7e,_0x5f55a7=Math['floor'](_0x3f8ac6),_0x18c580=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x25ed7e?_0x18c580(_0x4dac7d[0x0],_0x4dac7d[0x1],_0x3f8ac6):0x1<_0x25ed7e?_0x18c580(_0x4dac7d[_0x48523d],_0x4dac7d[_0x48523d-0x1],_0x48523d-_0x3f8ac6):_0x18c580(_0x4dac7d[_0x5f55a7],_0x4dac7d[_0x5f55a7+0x1>_0x48523d?_0x48523d:_0x5f55a7+0x1],_0x3f8ac6-_0x5f55a7);

},'Bezier':function(_0x11842a,_0xbbcc92){
for(var _0x249b23=0x0,_0x1268d4=_0x11842a['length']-0x1,_0x24c626=Math['pow'],_0xe96715=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x226449=0x0;
_0x226449<=_0x1268d4;
_0x226449++)_0x249b23+=_0x24c626(0x1-_0xbbcc92,_0x1268d4-_0x226449)*_0x24c626(_0xbbcc92,_0x226449)*_0x11842a[_0x226449]*_0xe96715(_0x1268d4,_0x226449);
return _0x249b23;

},'CatmullRom':function(_0x133998,_0xf90079){
var _0x35f4e7=_0x133998['length']-0x1,_0x370ab8=_0x35f4e7*_0xf90079,_0x263033=Math['floor'](_0x370ab8),_0x352ff9=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x133998[0x0]===_0x133998[_0x35f4e7]?(0x0>_0xf90079&&(_0x263033=Math['floor'](_0x370ab8=_0x35f4e7*(0x1+_0xf90079))),_0x352ff9(_0x133998[(_0x263033-0x1+_0x35f4e7)%_0x35f4e7],_0x133998[_0x263033],_0x133998[(_0x263033+0x1)%_0x35f4e7],_0x133998[(_0x263033+0x2)%_0x35f4e7],_0x370ab8-_0x263033)):0x0>_0xf90079?_0x133998[0x0]-(_0x352ff9(_0x133998[0x0],_0x133998[0x0],_0x133998[0x1],_0x133998[0x1],-_0x370ab8)-_0x133998[0x0]):0x1<_0xf90079?_0x133998[_0x35f4e7]-(_0x352ff9(_0x133998[_0x35f4e7],_0x133998[_0x35f4e7],_0x133998[_0x35f4e7-0x1],_0x133998[_0x35f4e7-0x1],_0x370ab8-_0x35f4e7)-_0x133998[_0x35f4e7]):_0x352ff9(_0x133998[_0x263033?_0x263033-0x1:0x0],_0x133998[_0x263033],_0x133998[_0x35f4e7<_0x263033+0x1?_0x35f4e7:_0x263033+0x1],_0x133998[_0x35f4e7<_0x263033+0x2?_0x35f4e7:_0x263033+0x2],_0x370ab8-_0x263033);

},'Utils':{
'Linear':function(_0x5bd172,_0x51d482,_0x8053dd){
return(_0x51d482-_0x5bd172)*_0x8053dd+_0x5bd172;

},'Bernstein':function(_0x408450,_0x21be96){
var _0x30397d=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x30397d(_0x408450)/_0x30397d(_0x21be96)/_0x30397d(_0x408450-_0x21be96);

},'Factorial':function(_0xd1f413){
var _0x2b79e2=0x1;
if(_0x215b4e[_0xd1f413])return _0x215b4e[_0xd1f413];
for(var _0x5ae7af=_0xd1f413;
0x1<_0x5ae7af;
_0x5ae7af--)_0x2b79e2*=_0x5ae7af;
return _0x215b4e[_0xd1f413]=_0x2b79e2;

},'CatmullRom':function(_0x1636aa,_0x3b467a,_0x4ee872,_0x5af757,_0x77ffeb){
_0x1636aa=0.5*(_0x4ee872-_0x1636aa),_0x5af757=0.5*(_0x5af757-_0x3b467a);
var _0x7d34c2=_0x77ffeb*_0x77ffeb;
return(0x2*_0x3b467a-0x2*_0x4ee872+_0x1636aa+_0x5af757)*_0x77ffeb*_0x7d34c2+(-0x3*_0x3b467a+0x3*_0x4ee872-0x2*_0x1636aa-_0x5af757)*_0x7d34c2+_0x1636aa*_0x77ffeb+_0x3b467a;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x224c87=getQueryVariable('webview');
if(_0x224c87)switch(_0x224c87){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x224c87=getQueryVariable('debug'))switch(_0x224c87){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x36d61c,_0x184af1){
this['game']=_0x36d61c,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x184af1);

},'loadLevel':function(_0x4d728f){
for(var _0x4f0035 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1254f7=ig['domHandler']['getElementById']('#'+_0x4f0035);
ig['domHandler']['hide'](_0x1254f7);

}return this['currentLevel']=_0x4d728f,this['game']['loadLevel'](this['levels'][_0x4d728f]),!0x0;

},'loadLevelWithoutEntities':function(_0x41c445){
return this['currentLevel']=_0x41c445,this['game']['loadLevelWithoutEntities'](this['levels'][_0x41c445]),!0x0;

},'append':function(_0x508b2f){
return newLevels=[],'object'===typeof _0x508b2f?(_0x508b2f['constructor']===[]['constructor']?newLevels=_0x508b2f:newLevels[0x0]=_0x508b2f,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x101101){
var _0x5121fe=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x101101&&(_0x5121fe=i);
return 0x0<=_0x5121fe?this['loadLevel'](_0x5121fe):!0x1;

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

},'isSet':function(_0x5b4a9a){
return null!==this['get'](_0x5b4a9a);

},'initUnset':function(_0x3649bf,_0x5bf1cb){
null===this['get'](_0x3649bf)&&this['set'](_0x3649bf,_0x5bf1cb);

},'get':function(_0x459ebb){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x459ebb));

}catch(_0xeb639){
return window['localStorage']['getItem'](_0x459ebb);

}
},'getInt':function(_0xe0e51e){
return~~this['get'](_0xe0e51e);

},'getFloat':function(_0x148a09){
return parseFloat(this['get'](_0x148a09));

},'getBool':function(_0x427cff){
return!!this['get'](_0x427cff);

},'key':function(_0x7eaec6){
return this['isCapable']()?window['localStorage']['key'](_0x7eaec6):null;

},'set':function(_0x344535,_0x2a36ec){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x344535,JSON['stringify'](_0x2a36ec));

}catch(_0x2469d8){
console['log'](_0x2469d8);

}
},'setHighest':function(_0x266f70,_0x14f7a3){
_0x14f7a3>this['getFloat'](_0x266f70)&&this['set'](_0x266f70,_0x14f7a3);

},'remove':function(_0x516de6){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x516de6);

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

}catch(_0x196258){

}
},'requestFullscreen':function(){
var _0x12a84d=document['documentElement'];
_0x12a84d['requestFullscreen']?_0x12a84d['requestFullscreen']():_0x12a84d['webkitRequestFullscreen']?_0x12a84d['webkitRequestFullscreen']():_0x12a84d['mozRequestFullScreen']?_0x12a84d['mozRequestFullScreen']():_0x12a84d['msRequestFullscreen']?_0x12a84d['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x3e11fc){
var _0x547a24=ig['Fullscreen']['divs'],_0x11d959;
for(_0x11d959 in _0x547a24)_0x547a24=ig['domHandler']['getElementById']('#'+_0x11d959),ig['domHandler']['hide'](_0x547a24);
return this['parent'](_0x3e11fc);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5aec3=ig['Fullscreen']['divs'],_0xf41388;
for(_0xf41388 in _0x5aec3){
var _0x742d3f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x43159d=ig['domHandler']['getElementById']('#'+_0xf41388),_0x38862a=_0x5aec3[_0xf41388]['entity_pos_x'],_0x57a841=_0x5aec3[_0xf41388]['entity_pos_y'],_0x2550a5=_0x5aec3[_0xf41388]['width'],_0xe7c69c=_0x5aec3[_0xf41388]['height'],_0x165c61=ig['domHandler']['getElementById']('#canvas'),_0x165c61=ig['domHandler']['getOffsets'](_0x165c61);
ig['domHandler']['css'](_0x43159d,{
'float':'left','position':'absolute','left':Math['floor'](_0x165c61['left']+_0x38862a*_0x742d3f)+'px','top':Math['floor'](_0x165c61['top']+_0x57a841*_0x742d3f)+'px','width':Math['floor'](_0x2550a5*_0x742d3f)+'px','height':Math['floor'](_0xe7c69c*_0x742d3f)+'px','z-index':0x3
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x58a731,_0x26c49b,_0x2a3616){
this['parent'](_0x58a731,_0x26c49b,_0x2a3616),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x3f6c95=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3f6c95?(ig['domHandler']['show'](_0x3f6c95),ig['domHandler']['attr'](_0x3f6c95,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x216d2e,_0x3a8cbe){
_0x216d2e=this['pos']['x'],_0x3a8cbe=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x216d2e&&this['prevPos']['y']===_0x3a8cbe)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x216d2e,this['prevPos']['y']=_0x3a8cbe);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x581be4=this['identifier'],_0x1d8e75=this['invisImagePath'],_0x34435c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x34435c,'id',_0x581be4),ig['domHandler']['attr'](_0x34435c,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x2d9c43=ig['domHandler']['create']('a'),_0x554ae2=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x554ae2,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x554ae2,'src',_0x1d8e75),_0x1d8e75=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x41b999=ig['domHandler']['getElementById']('#canvas'),_0x41b999=ig['domHandler']['getOffsets'](_0x41b999),_0x19635b=_0x41b999['left'],_0x4f352c=_0x41b999['top'];
console['log'](_0x41b999['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x41b999=Math['floor'](_0x19635b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4f352c=Math['floor'](_0x4f352c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x19635b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1d8e75=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x41b999=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4f352c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x19635b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1d8e75=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x41b999=ig['domHandler']['getElementById']('#canvas'),_0x41b999=ig['domHandler']['getOffsets'](_0x41b999),_0x19635b=_0x41b999['left'],_0x4f352c=_0x41b999['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x41b999=Math['floor'](_0x19635b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4f352c=Math['floor'](_0x4f352c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x19635b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1d8e75=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x41b999=Math['floor'](_0x19635b+this['pos']['x']*_0x1d8e75)+'px',_0x4f352c=Math['floor'](_0x4f352c+this['pos']['y']*_0x1d8e75)+'px',_0x19635b=Math['floor'](this['size']['x']*_0x1d8e75)+'px',_0x1d8e75=Math['floor'](this['size']['y']*_0x1d8e75)+'px');
ig['domHandler']['css'](_0x34435c,{
'float':'left','position':'absolute','left':_0x41b999,'top':_0x4f352c,'width':_0x19635b,'height':_0x1d8e75,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x34435c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x2d9c43,_0x554ae2),ig['domHandler']['appendChild'](_0x34435c,_0x2d9c43),ig['domHandler']['appendToBody'](_0x34435c),ig['Fullscreen']['divs'][_0x581be4]={

},ig['Fullscreen']['divs'][_0x581be4]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x581be4]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x581be4]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x581be4]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2b19ee,_0x33a634,_0xf4094b){
switch(_0xf4094b){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2b19ee,_0x33a634);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2b19ee,_0x33a634);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2b19ee,_0x33a634);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2b19ee,_0x33a634);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2b19ee,_0x33a634);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2b19ee,_0x33a634);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2b19ee,_0x33a634);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2b19ee,_0x33a634);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2b19ee,_0x33a634);
default:return this['toAnchorDefault'](_0x2b19ee,_0x33a634);

}
},'toAnchorDefault':function(_0xd2224,_0x43537b){
return{
'x':_0xd2224+(this['width']-this['originalWidth'])/0x2,'y':_0x43537b+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x241ef1,_0xae1108){
return{
'x':_0x241ef1+this['halfWidth'],'y':_0xae1108+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x500d96,_0x1ae303){
return{
'x':_0x500d96,'y':_0x1ae303+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x433295,_0x34f09e){
return{
'x':_0x433295+this['halfWidth'],'y':_0x34f09e
};

},'toAnchorRightMiddle':function(_0x2b814b,_0x4d7eb6){
return{
'x':_0x2b814b+this['width'],'y':_0x4d7eb6+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x48c9c4,_0xeea5aa){
return{
'x':_0x48c9c4+this['halfWidth'],'y':_0xeea5aa+this['height']
};

},'toAnchorTopLeft':function(_0x5ab397,_0x2a8895){
return{
'x':_0x5ab397,'y':_0x2a8895
};

},'toAnchorBottomLeft':function(_0x576fdb,_0x1ac285){
return{
'x':_0x576fdb,'y':_0x1ac285+this['height']
};

},'toAnchorTopRight':function(_0x14dcc6,_0x26b9c8){
return{
'x':_0x14dcc6+this['width'],'y':_0x26b9c8
};

},'toAnchorBottomRight':function(_0x10cee0,_0x36fbb9){
return{
'x':_0x10cee0+this['width'],'y':_0x36fbb9+this['height']
};

},'drawScaledImage':function(_0x366273,_0x4f5f95,_0xb7fa32,_0x1eae8d,_0x5c7134,_0x2891f5,_0xd4b02){
_0x2891f5||(_0x2891f5=0x0),_0xd4b02||(_0xd4b02=0x0);
var _0x183f1a=ig['system']['context'];
_0x183f1a['save'](),_0x183f1a['translate'](_0x4f5f95,_0xb7fa32),(0x1!=_0x1eae8d||0x1!=_0x5c7134)&&_0x183f1a['scale'](_0x1eae8d,_0x5c7134),_0x366273['draw'](-_0x366273['width']*_0x2891f5,-_0x366273['height']*_0xd4b02),_0x183f1a['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3de6f3=window['innerWidth'],_0x365700=window['innerHeight'],_0x5c12df=_0x3de6f3/_0x365700,_0x11868f=this['originalResolution']['x']/this['originalResolution']['y'],_0x31efd0=0x0,_0x46fdb7=0x0;
this['windowSize']=new Vector2(_0x3de6f3,_0x365700),_0x5c12df<_0x11868f?(_0x31efd0=this['originalResolution']['x'],_0x46fdb7=_0x31efd0/_0x5c12df,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x46fdb7/this['originalResolution']['y']):(_0x46fdb7=this['originalResolution']['y'],_0x31efd0=_0x46fdb7*_0x5c12df,ig['responsive']['scaleX']=_0x31efd0/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3de6f3/_0x31efd0,_0x365700/_0x46fdb7),this['desktop']['actualResolution']=new Vector2(_0x31efd0,_0x46fdb7),this['mobile']['actualResolution']=new Vector2(_0x31efd0,_0x46fdb7),this['desktop']['actualSize']=new Vector2(_0x3de6f3,_0x365700),this['mobile']['actualSize']=new Vector2(_0x3de6f3,_0x365700),ig['responsive']['width']=_0x31efd0,ig['responsive']['height']=_0x46fdb7,ig['responsive']['halfWidth']=_0x31efd0/0x2,ig['responsive']['halfHeight']=_0x46fdb7/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x35bbae=0x0;
_0x35bbae<this['coreDivsToResize']['length'];
_0x35bbae++){
var _0x3ead18=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x35bbae]),_0x82dc7f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x38f81=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x82dc7f&&(_0x82dc7f=0x0),0x0>_0x38f81&&(_0x38f81=0x0),ig['domHandler']['resizeOffset'](_0x3ead18,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x82dc7f,_0x38f81);

}for(var _0x1ac88e in this['adsToResize'])_0x35bbae=ig['domHandler']['getElementById']('#'+_0x1ac88e),_0x3ead18=ig['domHandler']['getElementById']('#'+_0x1ac88e+'-Box'),_0x82dc7f=(window['innerWidth']-this['adsToResize'][_0x1ac88e]['box-width'])/0x2+'px',_0x38f81=(window['innerHeight']-this['adsToResize'][_0x1ac88e]['box-height'])/0x2+'px',_0x35bbae&&ig['domHandler']['css'](_0x35bbae,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3ead18&&ig['domHandler']['css'](_0x3ead18,{
'left':_0x82dc7f,'top':_0x38f81
});
_0x35bbae=ig['domHandler']['getElementById']('#canvas'),_0x3ead18=ig['domHandler']['getOffsets'](_0x35bbae),_0x35bbae=_0x3ead18['left'],_0x3ead18=_0x3ead18['top'],_0x82dc7f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1ac88e in this['dynamicClickableEntityDivs'])_0x38f81=ig['domHandler']['getElementById']('#'+_0x1ac88e),ig['domHandler']['css'](_0x38f81,{
'float':'left','position':'absolute','left':Math['floor'](_0x35bbae+this['dynamicClickableEntityDivs'][_0x1ac88e]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3ead18+this['dynamicClickableEntityDivs'][_0x1ac88e]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x1ac88e]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x1ac88e]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1ac88e]['font-size']&&ig['domHandler']['css'](_0x38f81,{
'font-size':this['dynamicClickableEntityDivs'][_0x1ac88e]['font-size']*_0x82dc7f+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeBabylon':function(){
var _0x1d3377=window['innerWidth'],_0x3cc1da=window['innerHeight'],_0xc70c6c=_0x1d3377/_0x3cc1da,_0x57dbb7=ig['responsive']['originalWidth'],_0xc0e25e=ig['responsive']['originalHeight'],_0x4e8d85=_0x57dbb7/_0xc0e25e,_0xf37de3=Math['max'](_0x57dbb7,_0xc0e25e);
ig['ua']['mobile']&&(_0xf37de3=0x280),minSize=Math['min'](_0x57dbb7,_0xc0e25e),_0xc70c6c>_0x4e8d85?(_0x3cc1da>_0xc0e25e&&(_0x3cc1da=_0xc0e25e),_0x1d3377=Math['floor'](window['innerWidth']/window['innerHeight']*_0x3cc1da),_0x1d3377>_0xf37de3&&(_0x1d3377=_0xf37de3),_0x3cc1da=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1d3377)):(_0x1d3377>_0x57dbb7&&(_0x1d3377=_0x57dbb7),_0x3cc1da=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1d3377),_0x3cc1da>_0xf37de3&&(_0x3cc1da=_0xf37de3),_0x1d3377=Math['floor'](window['innerWidth']/window['innerHeight']*_0x3cc1da)),_0x57dbb7=_0xc70c6c=0x1,window['innerWidth']>_0xf37de3&&(_0xc70c6c=window['innerWidth']/_0xf37de3),window['innerHeight']>_0xf37de3&&(_0x57dbb7=window['innerHeight']/_0xf37de3),wgl['system']['engine']['setSize'](_0x1d3377,_0x3cc1da),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0xc70c6c,_0x57dbb7)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0xf37de3&&(ig['gameScene']['zoomFactor']=_0xf37de3/minSize),ig['wglW']=_0x1d3377,ig['wglH']=_0x3cc1da,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x156765,_0x236780,_0x3ece45){
this['parent'](_0x156765,_0x236780,_0x3ece45),_0x3ece45['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x156765,this['anchoredPositionY']=_0x236780;

},'setAnchoredPosition':function(_0x3f6cc8,_0x164788,_0x126648){
_0x126648||(_0x126648='default'),this['anchorType']=_0x126648,this['anchoredPositionX']=_0x3f6cc8,this['anchoredPositionY']=_0x164788;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x566a4f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x566a4f['x'],this['pos']['y']=_0x566a4f['y'];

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x485932,_0x399ce2,_0x5d248a){
this['parent'](_0x485932,_0x399ce2,_0x5d248a),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x485932=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x399ce2=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x485932['chain'](_0x399ce2),_0x485932['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x24533f){
for(k in dynamicClickableEntityDivs)if(k==_0x24533f)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x572c23,_0x5afab6,_0x3db44a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x572c23)?(ig['game']['showOverlay']([_0x572c23]),$('#'+_0x572c23)['find']('[href]')['attr']('href',_0x5afab6)):this['createClickableOutboundLayer'](_0x572c23,_0x5afab6,'media/graphics/misc/invisible.png',_0x3db44a));

},'createClickableOutboundLayer':function(_0x1e9c6b,_0x47a8ba,_0x1bf2bd,_0x4ab661){
var _0x32b7c6=ig['$new']('div');
_0x32b7c6['id']=_0x1e9c6b,document['body']['appendChild'](_0x32b7c6),_0x32b7c6=$('#'+_0x32b7c6['id']),_0x32b7c6['css']('float','left'),_0x32b7c6['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4ff59c=window['innerHeight']/mobileHeight,_0x13a582=window['innerWidth']/mobileWidth;
_0x32b7c6['css']('left',this['pos']['x']*_0x13a582),_0x32b7c6['css']('top',this['pos']['y']*_0x4ff59c),_0x32b7c6['css']('width',this['size']['x']*_0x13a582),_0x32b7c6['css']('height',this['size']['y']*_0x4ff59c);

}else _0x4ff59c=w/0x2-destW/0x2,_0x13a582=h/0x2-destH/0x2,console['log'](_0x4ff59c,_0x13a582),_0x32b7c6['css']('left',_0x4ff59c+this['pos']['x']*multiplier),_0x32b7c6['css']('top',_0x13a582+this['pos']['y']*multiplier),_0x32b7c6['css']('width',this['size']['x']*multiplier),_0x32b7c6['css']('height',this['size']['y']*multiplier);
_0x4ab661?_0x32b7c6['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x47a8ba+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1bf2bd+'\x27></a>'):_0x32b7c6['html']('<a\x20href=\x27'+_0x47a8ba+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1bf2bd+'\x27></a>'),dynamicClickableEntityDivs[_0x1e9c6b]={

},dynamicClickableEntityDivs[_0x1e9c6b]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x1e9c6b]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x1e9c6b]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1e9c6b]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x4be654,_0x4b84fe,_0x322ba6){
this['parent'](_0x4be654,_0x4b84fe,_0x322ba6),!ig['global']['wm']&&!isNaN(_0x322ba6['zIndex'])&&(this['zIndex']=_0x322ba6['zIndex']),_0x4be654=Math['floor'](0x100*Math['random']()),_0x4b84fe=Math['floor'](0x100*Math['random']()),_0x322ba6=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x4be654+','+_0x322ba6+','+_0x4b84fe+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4e45b3){
this['pos']=new Vector2(_0x4e45b3['pos']['x'],_0x4e45b3['pos']['y']),this['size']=new Vector2(_0x4e45b3['size']['x'],_0x4e45b3['size']['y']);
var _0x45300c='more-games',_0x4779f3='www.google.com',_0x3eb5ec=!0x1;
_0x4e45b3['div_layer_name']&&(_0x45300c=_0x4e45b3['div_layer_name']),_0x4e45b3['link']&&(_0x4779f3=_0x4e45b3['link']),_0x4e45b3['newWindow']&&(_0x3eb5ec=_0x4e45b3['newWindow']),this['createClickableLayer'](_0x45300c,_0x4779f3,_0x3eb5ec);

},'createClickableLayer':function(_0x45c95e,_0x2d9b1d,_0x231a52){
this['identifier']=_0x45c95e;
var _0x4279eb=ig['domHandler']['getElementById']('#'+_0x45c95e);
_0x4279eb?(ig['domHandler']['show'](_0x4279eb),ig['domHandler']['attr'](_0x4279eb,'href',_0x2d9b1d)):this['createClickableOutboundLayer'](_0x45c95e,_0x2d9b1d,this['invisImagePath'],_0x231a52);

},'update':function(_0x4fe006,_0x38c302){
this['pos']['x']==_0x4fe006&&this['pos']['y']==_0x38c302||(this['pos']['x']=_0x4fe006,this['pos']['y']=_0x38c302,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x141fe0,_0x3577d7,_0x55bf53,_0x58def9){
var _0x59b5ad=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x59b5ad,'id',_0x141fe0);
var _0x5748d8=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x59b5ad,'mousedown',function(_0x2446f5){
_0x2446f5['preventDefault']();

}),_0x58def9?(ig['domHandler']['attr'](_0x5748d8,'href',_0x3577d7),ig['domHandler']['attr'](_0x5748d8,'target','_blank')):ig['domHandler']['attr'](_0x5748d8,'href',_0x3577d7),_0x3577d7=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x3577d7,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x3577d7,'src',_0x55bf53),_0x55bf53=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x58def9=ig['domHandler']['getElementById']('#canvas'),_0x58def9=ig['domHandler']['getOffsets'](_0x58def9);
var _0x12dc36=_0x58def9['left'],_0x4acf1c=_0x58def9['top'];
console['log'](_0x58def9['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x58def9=Math['floor'](_0x12dc36+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4acf1c=Math['floor'](_0x4acf1c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x12dc36=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x55bf53=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x58def9=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4acf1c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x12dc36=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55bf53=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x58def9=ig['domHandler']['getElementById']('#canvas'),_0x58def9=ig['domHandler']['getOffsets'](_0x58def9),_0x12dc36=_0x58def9['left'],_0x4acf1c=_0x58def9['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x58def9=Math['floor'](_0x12dc36+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4acf1c=Math['floor'](_0x4acf1c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x12dc36=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55bf53=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x58def9=Math['floor'](_0x12dc36+this['pos']['x']*_0x55bf53)+'px',_0x4acf1c=Math['floor'](_0x4acf1c+this['pos']['y']*_0x55bf53)+'px',_0x12dc36=Math['floor'](this['size']['x']*_0x55bf53)+'px',_0x55bf53=Math['floor'](this['size']['y']*_0x55bf53)+'px');
ig['domHandler']['css'](_0x59b5ad,{
'float':'left','position':'absolute','left':_0x58def9,'top':_0x4acf1c,'width':_0x12dc36,'height':_0x55bf53,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x59b5ad,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5748d8,_0x3577d7),ig['domHandler']['appendChild'](_0x59b5ad,_0x5748d8),ig['domHandler']['appendToBody'](_0x59b5ad),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x141fe0]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x141fe0]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x141fe0]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x141fe0]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x141fe0]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x52132d,_0x3dc55f,_0x384d6f){
this['parent'](_0x52132d,_0x3dc55f,_0x384d6f);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x384d6f&&_0x384d6f['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x384d6f['div_layer_name']?_0x384d6f['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2dc97b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2dc97b);

},'hide':function(){
var _0x1a8a57=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1a8a57);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x108cf7,_0x6cb818,_0x32ba38){
this['parent'](_0x108cf7,_0x6cb818,_0x32ba38);
if(_0x32ba38)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x108cf7=_0x32ba38['div_layer_name'],console['log']('settings.centralize:',_0x32ba38['centralize']),_0x32ba38['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x108cf7='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x108cf7,'centralize':centralize
});

}catch(_0x23f3d5){
console['log'](_0x23f3d5);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0xcc,0xd7),'size':{
'x':0xcc,'y':0xd7
},'zIndex':0x1869c,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x39ad46,_0x3b071d,_0x111a20){
this['parent'](_0x39ad46,_0x3b071d,_0x111a20),ig['global']['wm']||(this['div_layer_name']=_0x111a20['div_layer_name']?_0x111a20['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0xab32ec=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xab32ec&&ig['domHandler']['show'](_0xab32ec);

},'hide':function(){
var _0xecbe6c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xecbe6c&&ig['domHandler']['hide'](_0xecbe6c);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1bc56f,_0x4d5bc7,_0x36b31e){
this['parent'](_0x1bc56f,_0x4d5bc7,_0x36b31e);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent'](),this['updateKittyOpening'](),this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4fb972){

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

}catch(_0x5e5aea){
console['log'](_0x5e5aea);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

}
},'drawKittyOpening':function(){
var _0xfe46f5=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0xfe46f5['addColorStop'](0x0,'#ffed94'),_0xfe46f5['addColorStop'](0x1,'#ffcd85'),ig['system']['context']['fillStyle']=_0xfe46f5,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x552ebe){
this['objectArray']['push'](_0x552ebe);

},'clickObject':function(_0x1537f1){
this['isFirstPressed']&&'function'==typeof _0x1537f1['clicked']&&(_0x1537f1['clicked'](),this['addToClickedObjectList'](_0x1537f1)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1537f1['clicking']&&_0x1537f1['clicking'](),this['isReleased']&&'function'==typeof _0x1537f1['released']&&(_0x1537f1['released'](),this['removeFromClickedObjectList'](_0x1537f1));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x1fc7f8=null,_0x4d12bb=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4d12bb&&(_0x4d12bb=this['objectArray'][a]['zIndex'],_0x1fc7f8=this['objectArray'][a]);
if(null!=_0x1fc7f8)null!=this['hoveringItem']?this['hoveringItem']!=_0x1fc7f8&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1fc7f8['over']&&_0x1fc7f8['over']()):'function'==typeof _0x1fc7f8['over']&&_0x1fc7f8['over'](),this['hoveringItem']=_0x1fc7f8,this['clickObject'](_0x1fc7f8),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x1fc7f8=0x0;
_0x1fc7f8<this['clickedObjectList']['length'];
_0x1fc7f8++)_0x4d12bb=this['clickedObjectList'][_0x1fc7f8],'function'==typeof _0x4d12bb['releasedOutside']&&_0x4d12bb['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x252295){
this['clickedObjectList']['push'](_0x252295);

},'removeFromClickedObjectList':function(_0x31282c){
for(var _0x1f955a=[],_0x479b4b=0x0;
_0x479b4b<this['clickedObjectList']['length'];
_0x479b4b++){
var _0x2fdbc2=this['clickedObjectList'][_0x479b4b];
_0x2fdbc2!=_0x31282c&&_0x1f955a['push'](_0x2fdbc2);

}this['clickedObjectList']=_0x1f955a;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x297358,_0x4a6a26,_0x184b18){
this['parent'](_0x297358,_0x4a6a26,_0x184b18);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x336d97,_0x175b29,_0x51b065){
this['parent'](_0x336d97,_0x175b29,_0x51b065),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x26e0f0){
for(k in dynamicClickableEntityDivs)if(k==_0x26e0f0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x60ca9,_0x20a73b,_0x5a6b55){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x60ca9)?(ig['game']['showOverlay']([_0x60ca9]),$('#'+_0x60ca9)['find']('[href]')['attr']('href',_0x20a73b)):this['createClickableOutboundLayer'](_0x60ca9,_0x20a73b,'media/graphics/misc/invisible.png',_0x5a6b55));

},'createClickableOutboundLayer':function(_0x1fdeb7,_0x3e1aab,_0x15814d,_0x29c050){
var _0x7cd6ab=ig['$new']('div');
_0x7cd6ab['id']=_0x1fdeb7,document['body']['appendChild'](_0x7cd6ab),$('#'+_0x7cd6ab['id'])['css']('float','left'),$('#'+_0x7cd6ab['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x7cd6ab['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x7cd6ab['id'])['css']('position','absolute');
var _0x3c5826=w/0x2-destW/0x2,_0x3111be=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x7cd6ab['id'])['css']('left',this['pos']['x']),$('#'+_0x7cd6ab['id'])['css']('top',this['pos']['y'])):($('#'+_0x7cd6ab['id'])['css']('left',_0x3c5826+this['pos']['x']*multiplier),$('#'+_0x7cd6ab['id'])['css']('top',_0x3111be+this['pos']['y']*multiplier)),_0x29c050?$('#'+_0x7cd6ab['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x3e1aab+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x15814d+'\x27></a>'):$('#'+_0x7cd6ab['id'])['html']('<a\x20href=\x27'+_0x3e1aab+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x15814d+'\x27></a>'),dynamicClickableEntityDivs[_0x1fdeb7]={

},dynamicClickableEntityDivs[_0x1fdeb7]['width']=$('#'+_0x7cd6ab['id'])['width'](),dynamicClickableEntityDivs[_0x1fdeb7]['height']=$('#'+_0x7cd6ab['id'])['height'](),dynamicClickableEntityDivs[_0x1fdeb7]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1fdeb7]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0xac6a5c=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xac6a5c['length'];
i++)_0xac6a5c[i]!=this&&(_0xac6a5c[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x236065=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x236065['length'];
i++)_0x236065[i]!=this&&(_0x236065[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5ad9c6,_0x17d18a,_0x53c15d){
this['parent'](_0x5ad9c6,_0x17d18a,_0x53c15d),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x418b87,_0x4f5797,_0x4dbefd,_0x50378c,_0x5da084){
return _0x418b87={
'x':_0x4f5797,'y':_0x4dbefd,'width':_0x50378c,'height':_0x5da084,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x418b87
},this['objects']['push'](_0x418b87),_0x418b87;

},'update':function(){
this['parent'](),ig['wm']||(this['unlockWebAudio'](),this['updateLocalTween'](ig['system']['tick']),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']()));

},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2ab177){

}
},'addLocalDelayedCall':function(_0x5f4d1b,_0x93d12){
this['addLocalTweenTo'](null,{

},_0x5f4d1b,this['easeNone'],0x0,_0x93d12);

},'addLocalTweenTo':function(_0x30df69,_0x4859bc,_0x35e1df,_0x5ee622,_0xbef9cc,_0x4980a2){
'undefined'==typeof _0xbef9cc&&(_0xbef9cc=0x0),'undefined'==typeof _0x5ee622&&(_0x5ee622=this['easeNone']),'undefined'==typeof _0x4980a2&&(_0x4980a2=null),_0x35e1df={
'obj':_0x30df69,'endProperties':_0x4859bc,'duration':_0x35e1df,'easing':_0x5ee622,'delay':_0xbef9cc,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x4980a2
};
for(var _0x10ed94 in _0x4859bc)Object['hasOwnProperty']['call'](_0x4859bc,_0x10ed94)&&(_0x35e1df['startProperties'][_0x10ed94]=_0x30df69[_0x10ed94],_0x35e1df['deltaProperties'][_0x10ed94]=_0x4859bc[_0x10ed94]-_0x30df69[_0x10ed94]);
this['localTweens']['push'](_0x35e1df);

},'updateLocalTween':function(_0x1066c4){
for(var _0x53e256=0x0;
_0x53e256<this['localTweens']['length'];
_0x53e256++){
var _0x206429=this['localTweens'][_0x53e256];
if(0x0<_0x206429['delay'])_0x206429['delay']-=_0x1066c4;
else{
_0x206429['elapsed']+=_0x1066c4;
for(var _0x21d0c5 in _0x206429['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x206429['deltaProperties'],_0x21d0c5)){
var _0x2168f5=_0x206429['deltaProperties'][_0x21d0c5],_0x4ef455=_0x206429['startProperties'][_0x21d0c5],_0x39792d=_0x206429['easing'],_0x4737ec=_0x206429['elapsed']/_0x206429['duration'];
0x1<_0x4737ec&&(_0x4737ec=0x1),_0x4737ec=_0x39792d(_0x4737ec),_0x206429['obj'][_0x21d0c5]=_0x4ef455+_0x2168f5*_0x4737ec;

}if(_0x206429['elapsed']>=_0x206429['duration']&&(this['localTweens']['splice'](_0x53e256,0x1),_0x53e256--,_0x206429['onComplete']))_0x206429['onComplete']();

}
}
},'quadOut':function(_0x2015bd){
return-_0x2015bd*(_0x2015bd-0x2);

},'quartOut':function(_0x2dab7f){
return-(--_0x2dab7f*_0x2dab7f*_0x2dab7f*_0x2dab7f-0x1);

},'backOut':function(_0x2610e2){
return(_0x2610e2-=0x1)*_0x2610e2*(2.70158*_0x2610e2+1.70158)+0x1;

},'easeNone':function(_0x485925){
return _0x485925;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x91110=ig['system']['context'];
_0x91110['fillStyle']='#ffffff',_0x91110['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x91110=0x0;
_0x91110<this['objects']['length'];
_0x91110++){
var _0x253332=this['objects'][_0x91110];
0x1<_0x253332['alpha']&&(_0x253332['alpha']=0x1);
if(0x0!=_0x253332['scaleX']&&0x0!=_0x253332['scaleY']&&0x0<_0x253332['alpha'])this[_0x253332['drawFunctionName']](_0x253332);

}
}
},'drawLogoShield':function(_0x42c5dd){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x29cfaa=this['logoCanvas']['getContext']('2d'),_0x57ff43=_0x42c5dd['width']*_0x42c5dd['scaleX'],_0x4bfaa1=_0x42c5dd['height']*_0x42c5dd['scaleY'],_0xc38ba=0x0,_0x3bea83=0x0;
_0x29cfaa['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x29cfaa['save'](),_0x29cfaa['fillStyle']='#e35026',_0x29cfaa['beginPath'](),_0x29cfaa['moveTo'](_0xc38ba+0.06*_0x57ff43,_0x3bea83),_0x29cfaa['lineTo'](_0xc38ba+0.94*_0x57ff43,_0x3bea83),_0x29cfaa['lineTo'](_0xc38ba+0.86*_0x57ff43,_0x3bea83+0.89*_0x4bfaa1),_0x29cfaa['lineTo'](_0xc38ba+0.5*_0x57ff43,_0x3bea83+_0x4bfaa1),_0x29cfaa['lineTo'](_0xc38ba+0.14*_0x57ff43,_0x3bea83+0.89*_0x4bfaa1),_0x29cfaa['closePath'](),_0x29cfaa['fill'](),_0x29cfaa['fillStyle']='#ee652b',_0x29cfaa['beginPath'](),_0x29cfaa['moveTo'](_0xc38ba+0.5*_0x57ff43,_0x3bea83+0.07*_0x4bfaa1),_0x29cfaa['lineTo'](_0xc38ba+0.86*_0x57ff43,_0x3bea83+0.07*_0x4bfaa1),_0x29cfaa['lineTo'](_0xc38ba+0.79*_0x57ff43,_0x3bea83+0.84*_0x4bfaa1),_0x29cfaa['lineTo'](_0xc38ba+0.5*_0x57ff43,_0x3bea83+0.92*_0x4bfaa1),_0x29cfaa['closePath'](),_0x29cfaa['fill'](),_0x29cfaa['restore'](),_0xc38ba=ig['system']['width']/0x2+_0x42c5dd['x']-_0x57ff43/0x2,_0x3bea83=ig['system']['height']/0x2+_0x42c5dd['y']-_0x4bfaa1/0x2,_0x29cfaa=ig['system']['context'],_0x29cfaa['globalAlpha']=_0x42c5dd['alpha'],_0x29cfaa['drawImage'](this['logoCanvas'],0x0,0x0,_0x57ff43,_0x4bfaa1,_0xc38ba,_0x3bea83,_0x57ff43,_0x4bfaa1),_0x29cfaa['globalAlpha']=0x1;

},'drawLetterM':function(_0x483be8){
var _0xee52c5=ig['system']['context'],_0x1ea17e=_0x483be8['width']*_0x483be8['scaleX'],_0x314853=_0x483be8['height']*_0x483be8['scaleY'],_0x1d3717=ig['system']['width']/0x2+_0x483be8['x']-_0x1ea17e/0x2,_0x2213fa=ig['system']['height']/0x2+_0x483be8['y']-_0x314853/0x2;
_0xee52c5['save'](),_0xee52c5['globalAlpha']=_0x483be8['alpha'],_0xee52c5['fillStyle']='#ffffff',_0xee52c5['beginPath'](),_0xee52c5['moveTo'](_0x1d3717+0.25*_0x1ea17e,_0x2213fa+0.2*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.4*_0x1ea17e,_0x2213fa+0.2*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.5*_0x1ea17e,_0x2213fa+0.37*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.6*_0x1ea17e,_0x2213fa+0.2*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.75*_0x1ea17e,_0x2213fa+0.2*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.75*_0x1ea17e,_0x2213fa+0.7*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.6*_0x1ea17e,_0x2213fa+0.7*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.6*_0x1ea17e,_0x2213fa+0.45*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.5*_0x1ea17e,_0x2213fa+0.63*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.4*_0x1ea17e,_0x2213fa+0.45*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.4*_0x1ea17e,_0x2213fa+0.7*_0x314853),_0xee52c5['lineTo'](_0x1d3717+0.25*_0x1ea17e,_0x2213fa+0.7*_0x314853),_0xee52c5['closePath'](),_0xee52c5['fill'](),_0xee52c5['globalAlpha']=0x1,_0xee52c5['restore']();

},'drawText':function(_0x302778){
if(ig['splashLogoFontLoaded']){
var _0x7074d9=ig['system']['context'],_0x3a39e6=_0x302778['height']*_0x302778['scaleY'],_0xccd497=ig['system']['width']/0x2+_0x302778['x'],_0x429aaf=ig['system']['height']/0x2+_0x302778['y'];
_0x7074d9['save'](),_0x7074d9['globalAlpha']=_0x302778['alpha'],_0x302778=Math['round'](0x73/0x98*_0x3a39e6);
var _0x4a8179=Math['round'](0x3e/0x98*_0x3a39e6);
_0x7074d9['textAlign']='left',_0x7074d9['fillStyle']='#316198',_0x7074d9['font']=_0x302778+'px\x20logofont',_0x7074d9_0x7074d9['font']=_0x4a8179+'px\x20logofont',_0x7074d9['fillText']('HTML5\x20gaming\x20solutions',_0xccd497-0.02*_0x4a8179,_0x429aaf+_0x3a39e6-0.1*_0x4a8179),_0x7074d9['globalAlpha']=0x1,_0x7074d9['restore']();

}
},'drawCover':function(_0x497aad){
var _0x42a07a=ig['system']['context'],_0x2f8d46=ig['system']['width']/0x2+_0x497aad['x'];
_0x42a07a['save'](),_0x42a07a['globalAlpha']=_0x497aad['alpha'],_0x42a07a['fillStyle']='#ffffff',_0x42a07a['fillRect'](_0x2f8d46-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x42a07a['globalAlpha']=0x1,_0x42a07a['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x4792d1=function(_0xbbdf05,_0x971209){
document['addEventListener']?_0xbbdf05['addEventListener']('scroll',_0x971209,!0x1):_0xbbdf05['attachEvent']('scroll',_0x971209);

},_0x2fed44=function(_0x49e8be){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x49e8be)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x260e27=function(_0x141e7e,_0x2efe34){
_0x141e7e['a']['style']['cssText']='max-width:none;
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
font:'+_0x2efe34+';
';

},_0xa8881e=function(_0xaa9026){
var _0x123506=_0xaa9026['a']['offsetWidth'],_0x2dbd3d=_0x123506+0x64;
return _0xaa9026['f']['style']['width']=_0x2dbd3d+'px',_0xaa9026['c']['scrollLeft']=_0x2dbd3d,_0xaa9026['b']['scrollLeft']=_0xaa9026['b']['scrollWidth']+0x64,_0xaa9026['g']!==_0x123506?(_0xaa9026['g']=_0x123506,!0x0):!0x1;

},_0xa9f15a=function(_0x31b5f6,_0x1f0a0b){
function _0x4e40d1(){
var _0x58a31c=_0x27a75f;
_0xa8881e(_0x58a31c)&&_0x58a31c['a']['parentNode']&&_0x1f0a0b(_0x58a31c['g']);

}var _0x27a75f=_0x31b5f6;
_0x4792d1(_0x31b5f6['b'],_0x4e40d1),_0x4792d1(_0x31b5f6['c'],_0x4e40d1),_0xa8881e(_0x31b5f6);

},_0x41a1e3=function(_0x3907ea,_0x5cbdc6){
var _0x20fb2=_0x5cbdc6||{

};
this['family']=_0x3907ea,this['style']=_0x20fb2['style']||'normal',this['weight']=_0x20fb2['weight']||'normal',this['stretch']=_0x20fb2['stretch']||'normal';

},_0x55bcd7=function(){
return null===_0x2b19e1&&(_0x2b19e1=!!document['fonts']),_0x2b19e1;

},_0x57b402=function(){
if(null===_0x42a678){
var _0x5ec1f2=document['createElement']('div');
try{
_0x5ec1f2['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x515996){

}_0x42a678=''!==_0x5ec1f2['style']['font'];

}return _0x42a678;

},_0x17f9c0=function(_0x33aa1a,_0x5da6c3){
return[_0x33aa1a['style'],_0x33aa1a['weight'],_0x57b402()?_0x33aa1a['stretch']:'','100px',_0x5da6c3]['join']('\x20');

},_0xb46fae=null,_0x50eb71=null,_0x42a678=null,_0x2b19e1=null;
_0x41a1e3['prototype']['load']=function(_0x564e3a,_0x2b8785){
var _0x51924a=this,_0x48631e=_0x564e3a||'BESbswy',_0x338112=0x0,_0x4743d=_0x2b8785||0xbb8,_0x31ff64=new Date()['getTime']();
return new Promise(function(_0x59deb7,_0x5adbe3){
var _0x5a085f;
if(_0x5a085f=_0x55bcd7())null===_0x50eb71&&(_0x55bcd7()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5a085f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x50eb71=!!_0x5a085f&&0x25b>parseInt(_0x5a085f[0x1],0xa)):_0x50eb71=!0x1),_0x5a085f=!_0x50eb71;
if(_0x5a085f){
_0x5a085f=new Promise(function(_0x5abbee,_0x4f74b2){
function _0xb2d37f(){
new Date()['getTime']()-_0x31ff64>=_0x4743d?_0x4f74b2(Error(''+_0x4743d+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x17f9c0(_0x51924a,'\x22'+_0x51924a['family']+'\x22'),_0x48631e)['then'](function(_0x5d9460){
0x1<=_0x5d9460['length']?_0x5abbee():setTimeout(_0xb2d37f,0x19);

},_0x4f74b2);

}_0xb2d37f();

});
var _0x2bd76f=new Promise(function(_0x1221bf,_0x5f1a73){
_0x338112=setTimeout(function(){
_0x5f1a73(Error(''+_0x4743d+'ms\x20timeout\x20exceeded'));

},_0x4743d);

});
Promise['race']([_0x2bd76f,_0x5a085f])['then'](function(){
clearTimeout(_0x338112),_0x59deb7(_0x51924a);

},_0x5adbe3);

}else{
var _0x10c1d7=function(){
function _0x34d3e0(){
var _0x37b422;
if(_0x37b422=-0x1!=_0x7b2e1f&&-0x1!=_0x56aac5||-0x1!=_0x7b2e1f&&-0x1!=_0x4cdf83||-0x1!=_0x56aac5&&-0x1!=_0x4cdf83)(_0x37b422=_0x7b2e1f!=_0x56aac5&&_0x7b2e1f!=_0x4cdf83&&_0x56aac5!=_0x4cdf83)||(null===_0xb46fae&&(_0x37b422=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xb46fae=!!_0x37b422&&(0x218>parseInt(_0x37b422[0x1],0xa)||0x218===parseInt(_0x37b422[0x1],0xa)&&0xb>=parseInt(_0x37b422[0x2],0xa))),_0x37b422=_0xb46fae&&(_0x7b2e1f==_0x213258&&_0x56aac5==_0x213258&&_0x4cdf83==_0x213258||_0x7b2e1f==_0x314a3d&&_0x56aac5==_0x314a3d&&_0x4cdf83==_0x314a3d||_0x7b2e1f==_0x5d6c9c&&_0x56aac5==_0x5d6c9c&&_0x4cdf83==_0x5d6c9c)),_0x37b422=!_0x37b422;
_0x37b422&&(_0x1f020c['parentNode']&&_0x1f020c['parentNode']['removeChild'](_0x1f020c),clearTimeout(_0x338112),_0x59deb7(_0x51924a));

}function _0x2ee48e(){
if(new Date()['getTime']()-_0x31ff64>=_0x4743d)_0x1f020c['parentNode']&&_0x1f020c['parentNode']['removeChild'](_0x1f020c),_0x5adbe3(Error(''+_0x4743d+'ms\x20timeout\x20exceeded'));
else{
var _0x667eed=document['hidden'];
if(!0x0===_0x667eed||void 0x0===_0x667eed)_0x7b2e1f=_0xe118b1['a']['offsetWidth'],_0x56aac5=_0xa6c39b['a']['offsetWidth'],_0x4cdf83=_0x41574a['a']['offsetWidth'],_0x34d3e0();
_0x338112=setTimeout(_0x2ee48e,0x32);

}
}var _0xe118b1=new _0x2fed44(_0x48631e),_0xa6c39b=new _0x2fed44(_0x48631e),_0x41574a=new _0x2fed44(_0x48631e),_0x7b2e1f=-0x1,_0x56aac5=-0x1,_0x4cdf83=-0x1,_0x213258=-0x1,_0x314a3d=-0x1,_0x5d6c9c=-0x1,_0x1f020c=document['createElement']('div');
_0x1f020c['dir']='ltr',_0x260e27(_0xe118b1,_0x17f9c0(_0x51924a,'sans-serif')),_0x260e27(_0xa6c39b,_0x17f9c0(_0x51924a,'serif')),_0x260e27(_0x41574a,_0x17f9c0(_0x51924a,'monospace')),_0x1f020c['appendChild'](_0xe118b1['a']),_0x1f020c['appendChild'](_0xa6c39b['a']),_0x1f020c['appendChild'](_0x41574a['a']),document['body']['appendChild'](_0x1f020c),_0x213258=_0xe118b1['a']['offsetWidth'],_0x314a3d=_0xa6c39b['a']['offsetWidth'],_0x5d6c9c=_0x41574a['a']['offsetWidth'],_0x2ee48e(),_0xa9f15a(_0xe118b1,function(_0x4f2177){
_0x7b2e1f=_0x4f2177,_0x34d3e0();

}),_0x260e27(_0xe118b1,_0x17f9c0(_0x51924a,'\x22'+_0x51924a['family']+'\x22,sans-serif')),_0xa9f15a(_0xa6c39b,function(_0x27d336){
_0x56aac5=_0x27d336,_0x34d3e0();

}),_0x260e27(_0xa6c39b,_0x17f9c0(_0x51924a,'\x22'+_0x51924a['family']+'\x22,serif')),_0xa9f15a(_0x41574a,function(_0x327147){
_0x4cdf83=_0x327147,_0x34d3e0();

}),_0x260e27(_0x41574a,_0x17f9c0(_0x51924a,'\x22'+_0x51924a['family']+'\x22,monospace'));

};
document['body']?_0x10c1d7():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x50b755(){
document['removeEventListener']('DOMContentLoaded',_0x50b755),_0x10c1d7();

}):document['attachEvent']('onreadystatechange',function _0x103155(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x103155),_0x10c1d7();

});

}
});

},'object'===typeof module?module['exports']=_0x41a1e3:(window['FontFaceObserver']=_0x41a1e3,window['FontFaceObserver']['prototype']['load']=_0x41a1e3['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x41a1e3=document['createElement']('style'),_0x41a1e3['type']='text/css',_0x41a1e3['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x41a1e3),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'image':new ig['Image']('media/graphics/game/ui/sound-icon.png'),'imageOn':new ig['Image']('media/graphics/game/ui/btn-on.png'),'imageOff':new ig['Image']('media/graphics/game/ui/btn-off.png'),'imageSlideBar':new ig['Image']('media/graphics/game/ui/slide_bar.png'),'zIndex':0xf423f,'size':{
'x':0xe2,'y':0x50
},'posXOffset':0x82,'mutetest':!0x1,'name':'soundtest','init':function(_0xbee75e,_0x1d8d3a,_0x42a72e){
this['parent'](_0xbee75e,_0x1d8d3a,_0x42a72e),this['clickingOffset']=0x0,(this['isOn']=ig['game']['load']('sound'))||(this['posXOffset']=0x0);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x']-0x64,this['pos']['y']+0x5),this['imageSlideBar']['draw'](this['pos']['x'],this['pos']['y']),this['isOn']?this['imageOn']['draw'](this['pos']['x']+this['posXOffset'],this['pos']['y']):this['imageOff']['draw'](this['pos']['x']+this['posXOffset'],this['pos']['y']);

},'clicked':function(){

},'clicking':function(){
this['clickingOffset']=0x5;

},'released':function(){
this['clickingOffset']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickSound'),this['isOn']?(ig['soundHandler']['muteSFX'](),this['isOn']=!0x1,ig['game']['save']('music',this['isOn']),this['tween']({
'posXOffset':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){

}['bind'](this)
})['start']()):(ig['soundHandler']['unmuteSFX'](),this['isOn']=!0x0,ig['game']['save']('sound',this['isOn']),this['tween']({
'posXOffset':0x82
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){

}['bind'](this)
})['start']());

},'leave':function(){
this['clickingOffset']=0x0;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x29e61c,_0x355a62,_0x3b76ed){
this['parent'](_0x29e61c,_0x355a62,_0x3b76ed);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x98b965=ig['system']['context'];
_0x98b965['fillStyle']=this['color']['getHex'](),_0x98b965['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x396379,_0x4464e3,_0x3c2399){
this['parent'](_0x396379,_0x4464e3,_0x3c2399),ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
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
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0xe80159){
console['log']('Start',_0xe80159),this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x3ddfba){
console['log']('Stop',_0x3ddfba);

}['bind'](this))['onComplete'](function(_0x32055e){
console['log']('Complete',_0x32055e);

}['bind'](this))['onPause'](function(_0x3d980c){
console['log']('Pause',_0x3d980c),this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x5b0543){
console['log']('Resume',_0x5b0543);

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
var _0x55120c=null;
for(buttonKey in this['tweenControlButtons'])_0x55120c=this['tweenControlButtons'][buttonKey],_0x55120c['name']=buttonKey,_0x55120c['backgroundColor']=_0x55120c['color']['getStyle'](),_0x55120c['foregroundColor']=_0x55120c['color']['getInvertedColor']()['getStyle'](),_0x55120c['draw']=function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonPlay=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0xf9,0x10b),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/game/ui/btn-play.png'),'init':function(_0x4a0950,_0x25cb60,_0x70ded7){
this['parent'](_0x4a0950,_0x25cb60,_0x70ded7),this['clickingOffset']=0x0,!ig['global']['wm']&&!isNaN(_0x70ded7['zIndex'])&&(this['zIndex']=_0x70ded7['zIndex']),_0x4a0950=Math['floor'](0x100*Math['random']()),_0x25cb60=Math['floor'](0x100*Math['random']()),_0x70ded7=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x4a0950+','+_0x70ded7+','+_0x25cb60+',1)';

},'clicked':function(){

},'clicking':function(){
ig['game']['menuController']['disabledButtonClick']||(this['clickingOffset']=0x5);

},'leave':function(){
this['clickingOffset']=0x0;

},'released':function(){
this['clickingOffset']=0x0,ig['game']['menuController']['disabledButtonClick']||(ig['soundHandler']['sfxPlayer']['play']('clickSound'),ig['game']['menuController']['buttonMoreGame']&&ig['game']['menuController']['buttonMoreGame']['hide'](),ig['game']['director']['jumpTo'](LevelGameplay));

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']+this['clickingOffset']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-settings')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonSettings=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0xcc,0xd7),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/game/ui/settings-button.png'),'init':function(_0x16b562,_0x2dae3e,_0x319d76){
this['parent'](_0x16b562,_0x2dae3e,_0x319d76),this['clickingOffset']=0x0,!ig['global']['wm']&&!isNaN(_0x319d76['zIndex'])&&(this['zIndex']=_0x319d76['zIndex']),_0x16b562=Math['floor'](0x100*Math['random']()),_0x2dae3e=Math['floor'](0x100*Math['random']()),_0x319d76=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x16b562+','+_0x319d76+','+_0x2dae3e+',1)';

},'clicked':function(){

},'clicking':function(){
this['clickingOffset']=0x5;

},'leave':function(){
this['clickingOffset']=0x0;

},'released':function(){
this['clickingOffset']=0x0,ig['game']['menuController']['disabledButtonClick']||(ig['soundHandler']['sfxPlayer']['play']('clickSound'),ig['game']['menuController']['callSettings']());

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']+this['clickingOffset']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.logo')['requires']('impact.entity')['defines'](function(){
EntityLogo=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x2c7,0x1e1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/ui/title.png'),'gameControl':null,'init':function(_0x2ea14f,_0x1b38b0,_0xd5c3b4){
this['parent'](_0x2ea14f,_0x1b38b0,_0xd5c3b4);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-resume')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonResume=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x95,0xa6),'fillColor':null,'zIndex':0xf423f,'image':new ig['Image']('media/graphics/game/ui/resume.png'),'init':function(_0x339c0b,_0x564216,_0x54f009){
this['parent'](_0x339c0b,_0x564216,_0x54f009),this['clickingOffset']=0x0,!ig['global']['wm']&&!isNaN(_0x54f009['zIndex'])&&(this['zIndex']=_0x54f009['zIndex']),_0x339c0b=Math['floor'](0x100*Math['random']()),_0x564216=Math['floor'](0x100*Math['random']()),_0x54f009=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x339c0b+','+_0x54f009+','+_0x564216+',1)';

},'clicking':function(){
this['clickingOffset']=0x5;

},'leave':function(){
this['clickingOffset']=0x0;

},'released':function(){
this['clickingOffset']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickSound'),ig['game']['menuController']&&ig['game']['menuController']['hideSettings'](),ig['game']['gameController']&&(ig['game']['gameController']['hideSettings'](),ig['game']['gameController']['gamePausing']=!0x1);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']+this['clickingOffset']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonHome=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x95,0xa6),'fillColor':null,'zIndex':0xf423f,'image':new ig['Image']('media/graphics/game/ui/home.png'),'init':function(_0x51b080,_0x980212,_0x31c445){
this['parent'](_0x51b080,_0x980212,_0x31c445),this['clickingOffset']=0x0,!ig['global']['wm']&&!isNaN(_0x31c445['zIndex'])&&(this['zIndex']=_0x31c445['zIndex']),_0x51b080=Math['floor'](0x100*Math['random']()),_0x980212=Math['floor'](0x100*Math['random']()),_0x31c445=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x51b080+','+_0x31c445+','+_0x980212+',1)';

},'clicking':function(){
this['clickingOffset']=0x5;

},'leave':function(){
this['clickingOffset']=0x0;

},'released':function(){
this['clickingOffset']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickSound'),ig['game']['gameController']&&ig['game']['gameController']['panel']['returnMenu']();

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']+this['clickingOffset']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-music')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonMusic=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'image':new ig['Image']('media/graphics/game/ui/music-icon.png'),'imageOn':new ig['Image']('media/graphics/game/ui/btn-on.png'),'imageOff':new ig['Image']('media/graphics/game/ui/btn-off.png'),'imageSlideBar':new ig['Image']('media/graphics/game/ui/slide_bar.png'),'zIndex':0xf423f,'size':{
'x':0xe2,'y':0x50
},'posXOffset':0x82,'mutetest':!0x1,'name':'soundtest','init':function(_0x2d63e6,_0x3ca9b7,_0xab479a){
this['parent'](_0x2d63e6,_0x3ca9b7,_0xab479a),this['clickingOffset']=0x0,(this['isOn']=ig['game']['load']('music'))||(this['posXOffset']=0x0);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x']-0x64,this['pos']['y']+0x5),this['imageSlideBar']['draw'](this['pos']['x'],this['pos']['y']),this['isOn']?this['imageOn']['draw'](this['pos']['x']+this['posXOffset'],this['pos']['y']):this['imageOff']['draw'](this['pos']['x']+this['posXOffset'],this['pos']['y']);

},'clicked':function(){

},'clicking':function(){
this['clickingOffset']=0x5;

},'released':function(){
this['clickingOffset']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickSound'),this['isOn']?(ig['soundHandler']['muteBGM'](),this['isOn']=!0x1,ig['game']['save']('music',this['isOn']),this['tween']({
'posXOffset':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){

}['bind'](this)
})['start']()):(ig['soundHandler']['unmuteBGM'](),this['isOn']=!0x0,ig['game']['save']('music',this['isOn']),this['tween']({
'posXOffset':0x82
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){

}['bind'](this)
})['start']());

},'leave':function(){
this['clickingOffset']=0x0;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-restart')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonRestart=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x94,0xa6),'fillColor':null,'zIndex':0xf423f,'image':new ig['Image']('media/graphics/game/ui/replay.png'),'init':function(_0x3e7286,_0x11d821,_0x524f04){
this['parent'](_0x3e7286,_0x11d821,_0x524f04),this['clickingOffset']=0x0,!ig['global']['wm']&&!isNaN(_0x524f04['zIndex'])&&(this['zIndex']=_0x524f04['zIndex']),_0x3e7286=Math['floor'](0x100*Math['random']()),_0x11d821=Math['floor'](0x100*Math['random']()),_0x524f04=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x3e7286+','+_0x524f04+','+_0x11d821+',1)';

},'clicked':function(){

},'clicking':function(){
ig['game']['gameController']&&!ig['game']['gameController']['panel']['animating']&&(this['clickingOffset']=0x5);

},'leave':function(){
this['clickingOffset']=0x0;

},'released':function(){
this['clickingOffset']=0x0,ig['game']['gameController']&&!ig['game']['gameController']['panel']['animating']&&(ig['soundHandler']['sfxPlayer']['play']('clickSound'),ig['game']['gameController']['panel']['restarting']());

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']+this['clickingOffset']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.panel')['requires']('impact.entity','game.entities.buttons.button-resume','game.entities.buttons.button-home','game.entities.buttons.button-sound','game.entities.buttons.button-music','game.entities.buttons.button-restart')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/ui/panel.png'),'imageScoreBar':new ig['Image']('media/graphics/game/ui/score_bar.png'),'imageBestBar':new ig['Image']('media/graphics/game/ui/best_bar.png'),'gameControl':null,'animating':!0x1,'onGame':!0x1,'onOver':!0x1,'init':function(_0x30badf,_0x10adae,_0x869c78){
this['parent'](_0x30badf,_0x10adae,_0x869c78),this['spawnButtons'](),ig['game']['sortEntitiesDeferred']();

},'spawnButtons':function(){
this['btnSound']=ig['game']['spawnEntity'](EntityButtonSound,this['pos']['x']+261.2-0x3d,this['pos']['y']+0x96),this['btnMusic']=ig['game']['spawnEntity'](EntityButtonMusic,this['pos']['x']+261.2-0x3d,this['pos']['y']+0xfa),this['btnResume']=ig['game']['spawnEntity'](EntityButtonResume,this['pos']['x']+215.49-0x22,this['pos']['y']+0x190),this['onGame']&&(this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+430.98-0x22,this['pos']['y']+0x190),this['btnRestart']=ig['game']['spawnEntity'](EntityButtonRestart,this['pos']['x']+326.5-0x22,this['pos']['y']+0x190));

},'update':function(){
this['parent'](),this['onOver']?(this['btnSound']['pos']['x']=this['pos']['x']+293.85-0x3d,this['btnSound']['pos']['y']=ig['system']['height'],this['btnMusic']['pos']['x']=this['pos']['x']+293.85-0x3d,this['btnMusic']['pos']['y']=ig['system']['height']):(this['btnSound']['pos']['x']=this['pos']['x']+293.85-0x3d,this['btnSound']['pos']['y']=this['pos']['y']+0xfa,this['btnMusic']['pos']['x']=this['pos']['x']+293.85-0x3d,this['btnMusic']['pos']['y']=this['pos']['y']+0x7d),this['onGame']?(this['onOver']?(this['btnResume']['pos']['x']=this['pos']['x']+163.25-74.5,this['btnResume']['pos']['y']=this['pos']['y']+ig['system']['height'],this['btnRestart']&&(this['btnRestart']['pos']['x']=this['pos']['x']+430.98-0x4a),this['btnRestart']&&(this['btnRestart']['pos']['y']=this['pos']['y']+0x190),this['btnHome']&&(this['btnHome']['pos']['x']=this['pos']['x']+215.49-74.5)):(this['btnResume']['pos']['x']=this['pos']['x']+489.75-74.5,this['btnResume']['pos']['y']=this['pos']['y']+0x190,this['btnRestart']&&(this['btnRestart']['pos']['x']=this['pos']['x']+326.5-0x4a),this['btnRestart']&&(this['btnRestart']['pos']['y']=this['pos']['y']+0x190),this['btnHome']&&(this['btnHome']['pos']['x']=this['pos']['x']+163.25-74.5)),this['btnHome']&&(this['btnHome']['pos']['y']=this['pos']['y']+0x190)):(this['btnResume']['pos']['x']=this['pos']['x']+326.5-74.5,this['btnResume']['pos']['y']=this['pos']['y']+0x190);

},'returnMenu':function(){
this['animating']||(this['anchorType']='none',this['animating']=!0x0,this['isOn']=!0x1,this['drawAlpha']=0x1,this['tweenObj']=this['tween']({
'drawAlpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'entity':this,'onComplete':function(){

}
}),this['tweenObj']['start'](),this['tween']({
'pos':{
'y':ig['system']['height']
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['animating']=!0x1,this['setAnchoredPosition'](-326.5,0x0,'bottom'),ig['game']['director']['jumpTo'](LevelMainMenu),ig['game']['menuController']['buttonMoreGame']&&ig['game']['menuController']['buttonMoreGame']['show']();

}['bind'](this)
})['start']());

},'kill':function(){
this['btnSound']['kill'](),this['btnMusic']['kill'](),this['btnResume']['kill'](),this['onGame']&&(this['btnHome']['kill'](),this['btnRestart']['kill']()),this['parent']();

},'restarting':function(){
this['animating']||(this['anchorType']='none',this['animating']=!0x0,this['isOn']=!0x1,this['drawAlpha']=0x1,this['tweenObj']=this['tween']({
'drawAlpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'entity':this,'onComplete':function(){

}
}),this['tweenObj']['start'](),this['tween']({
'pos':{
'y':ig['system']['height']
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['animating']=!0x1,this['setAnchoredPosition'](-326.5,0x0,'bottom'),ig['game']['director']['jumpTo'](LevelGameplay);

}['bind'](this)
})['start']());

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']-0x64);
var _0x4aaaf1=ig['system']['context'];
_0x4aaaf1['textAlign']='center';
if(this['onGame']){
if(this['onOver']){
_0x4aaaf1['save']();
var _0x11e238=_STRINGS['Results']['Gameover'],_0x23df53=_STRINGS['Results']['Score'],_0x449bc6=_STRINGS['Results']['Best'];
this['imageScoreBar']['draw'](this['pos']['x']+326.5-0x13b,this['pos']['y']+0x23),this['imageBestBar']['draw'](this['pos']['x']+326.5-243.5,this['pos']['y']+0xdc),_0x4aaaf1['font']='80px\x20camberra',_0x4aaaf1['fillStyle']='#000000',_0x4aaaf1['strokeStyle']='#000000',_0x4aaaf1['lineWidth']=0x1,_0x4aaaf1['fillText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']-0xa),_0x4aaaf1['strokeText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']-0xa),_0x4aaaf1['restore'](),_0x4aaaf1['save'](),_0x4aaaf1['font']='35px\x20camberra',_0x4aaaf1['fillStyle']='#ffffff',_0x4aaaf1['strokeStyle']='#ffffff',_0x4aaaf1['fillText'](_0x449bc6,this['pos']['x']+326.5,this['pos']['y']+0xff),_0x4aaaf1['strokeText'](_0x449bc6,this['pos']['x']+326.5,this['pos']['y']+0xff),_0x11e238=ig['game']['getHighscore'](),_0x4aaaf1['fillText'](_0x23df53,this['pos']['x']+326.5,this['pos']['y']+0x4b),_0x4aaaf1['strokeText'](_0x23df53,this['pos']['x']+326.5,this['pos']['y']+0x4b),_0x4aaaf1['restore'](),_0x4aaaf1['save'](),_0x4aaaf1['font']='80px\x20camberra',_0x4aaaf1['fillStyle']='#ffffff',_0x4aaaf1['strokeStyle']='#ffffff',_0x4aaaf1['lineWidth']=0x1,_0x4aaaf1['fillText'](ig['game']['score'],this['pos']['x']+326.5,this['pos']['y']+0x32+0x64+0xf),_0x4aaaf1['strokeText'](ig['game']['score'],this['pos']['x']+326.5,this['pos']['y']+0x32+0x64+0xf),_0x4aaaf1['fillText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']+0x4b+0xc8+0x46),_0x4aaaf1['strokeText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']+0x4b+0xc8+0x46);

}else _0x4aaaf1['save'](),_0x11e238=_STRINGS['Ui']['Pause'],_0x4aaaf1['font']='80px\x20camberra',_0x4aaaf1['fillStyle']='#000000',_0x4aaaf1['strokeStyle']='#000000',_0x4aaaf1['lineWidth']=0x1,_0x4aaaf1['fillText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']-0xa),_0x4aaaf1['strokeText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']-0xa);

}else _0x4aaaf1['save'](),_0x11e238=_STRINGS['Ui']['Settings'],_0x4aaaf1['font']='80px\x20camberra',_0x4aaaf1['fillStyle']='#000000',_0x4aaaf1['strokeStyle']='#000000',_0x4aaaf1['lineWidth']=0x1,_0x4aaaf1['fillText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']-0xa),_0x4aaaf1['strokeText'](_0x11e238,this['pos']['x']+326.5,this['pos']['y']-0xa);
_0x4aaaf1['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.menu-controller')['requires']('impact.entity','game.entities.buttons.button-play','game.entities.buttons.button-settings','game.entities.ui.logo','game.entities.ui.panel','game.entities.buttons.button-more-games')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'zIndex':0x1,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/ui/main-bg.png'),'init':function(_0x307fbc,_0x25ba17,_0x39d177){
this['parent'](_0x307fbc,_0x25ba17,_0x39d177),ig['game']['menuController']=this,this['disabledButtonClick']=!0x1,this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0),this['logo']=ig['game']['spawnEntity'](EntityLogo,0x2*ig['system']['width'],0x0),this['btnPlay']=ig['game']['spawnEntity'](EntityButtonPlay,0x2*ig['system']['width'],0x0),this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/exit-fullscreen.png')
}),_SETTINGS['MoreGames']['Enabled']?(this['btnSettings']=ig['game']['spawnEntity'](EntityButtonSettings,0x2*ig['system']['width'],0x0),this['buttonMoreGame']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x2*ig['system']['width'],0x0)):this['btnSettings']=ig['game']['spawnEntity'](EntityButtonSettings,0x2*ig['system']['width'],0x0),ig['game']['sortEntitiesDeferred'](),this['logo']['setAnchoredPosition'](-355.5,-0x1c7,'middle-center'),this['btnPlay']['setAnchoredPosition'](-124.5,0x32,'middle-center'),_SETTINGS['MoreGames']['Enabled']?(this['buttonMoreGame']['setAnchoredPosition'](-0x146,209.5,'middle-center'),this['btnSettings']['setAnchoredPosition'](0x71,209.5,'middle-center')):this['btnSettings']['setAnchoredPosition'](-0x6b,0xab,'middle-center');

},'callSettings':function(){
this['disabledButtonClick']=!0x0,this['panel']=ig['game']['spawnEntity'](EntityPanel,0.5*ig['system']['width']-326.5,0.1*ig['system']['height']),this['panel']['setAnchoredPosition'](-326.5,-0xfa,'middle-center'),this['buttonMoreGame']&&this['buttonMoreGame']['hide']();

},'hideSettings':function(){
this['panel']&&this['panel']['kill'](),this['disabledButtonClick']=!0x1,this['buttonMoreGame']&&this['buttonMoreGame']['show']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x2a9f12=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x16d596=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x2a9f12['x'],_0x2a9f12['y'],_0x16d596,_0x16d596,0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.main-menu')['requires']('impact.image','game.entities.controllers.menu-controller')['defines'](function(){
LevelMainMenu={
'entities':[{
'type':'EntityMenuController','x':0x1,'y':0x1
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonPause=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x6c,0x73),'fillColor':null,'zIndex':0x18697,'image':new ig['Image']('media/graphics/game/ui/pause-button.png'),'init':function(_0x3ceca4,_0x23a011,_0x5612dc){
this['parent'](_0x3ceca4,_0x23a011,_0x5612dc),this['clickingOffset']=0x0,ig['game']['sortEntitiesDeferred']();

},'clicking':function(){
ig['game']['gameController']['gamePausing']||(this['clickingOffset']=0x5);

},'leave':function(){
this['clickingOffset']=0x0;

},'released':function(){
ig['game']['gameController']['gamePausing']||(this['clickingOffset']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickSound'),ig['game']['gameController']['callSettings'](),ig['game']['gameController']['gamePausing']=!0x0);

},'draw':function(){
this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']+this['clickingOffset']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.wheel')['requires']('impact.entity')['defines'](function(){
EntityWheel=ig['Entity']['extend']({
'zIndex':0x18693,'zIndex':0x32,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x33a,0x339),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'animSheet':new ig['AnimationSheet']('media/graphics/game/object/wheel.png',0x33a,0x339),'gameControl':null,'angularAccel':0x0,'speed':0x0,'distance':0x0,'angularSpeed':0x0,'angle':0x0,'reverse':!0x1,'reverseTimer':0x0,'reverseFlag':0x1,'centerPos':{
'x':0x0,'y':0x0
},'init':function(_0xde6cf4,_0x22de26,_0xffd399){
this['parent'](_0xde6cf4,_0x22de26,_0xffd399),this['addAnim']('normal',0.1,[0x0]),this['currentAnim']=this['anims']['normal'],this['reverseFlag']=0x1,ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),ig['game']['gameController']['gamePausing']||(this['reverse']&&(this['reverseTimer']+=ig['system']['tick'],0x4<this['reverseTimer']&&(this['reverseTimer']=0x0,this['reverseFlag']*=-0x1)),this['speed']+=this['angularAccel']*this['distance'],this['speed']>this['angularSpeed']&&(this['speed']=this['angularSpeed']),this['angle']+=this['speed']*ig['system']['tick']*this['reverseFlag'],this['currentAnim']['angle']=this['angle'],this['centerPos']['x']=this['pos']['x']+0x19d,this['centerPos']['y']=this['pos']['y']+0x19d);

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.balloon-popping')['requires']('impact.entity')['defines'](function(){
EntityBalloonPopping=ig['Entity']['extend']({
'zIndex':0x18694,'type':ig['Entity']['TYPE']['A'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0x216,0x1d7),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'checkAgainst':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-violet.png',533.3,0x1d7),'balloonSheet':[new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-violet.png',533.3,0x1d7),new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-orange.png',533.3,0x1d8),new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-blue.png',533.3,0x1d8),new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-green.png',533.3,0x1d7),new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-red.png',533.3,0x1d8),new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-yellow.png',533.3,0x1d8),new ig['AnimationSheet']('media/graphics/game/object/balloons/spritesheet-black.png',533.3,0x1d8)],'gameControl':null,'origin':{
'x':0x1c2,'y':0xfa
},'angle':0x0,'angularSpeed':0x0,'angularAccel':0x0,'distance':320.075,'balloonNo':0x0,'balloonType':0x0,'speed':0x3,'reverse':!0x1,'reverseTimer':0x0,'reverseFlag':0x1,'isChecked':!0x1,'stopDraw':!0x1,'scorePos':0x0,'hitOffsetx':0x0,'hitOffsety':0x0,'init':function(_0x379ed3,_0x4ae101,_0x17840e){
this['parent'](_0x379ed3,_0x4ae101,_0x17840e),this['scaleOffset']=0x1;
switch(this['balloonType']){
case 0x0:this['animSheet']=this['balloonSheet'][0x0],this['size']['x']=0x216,this['size']['y']=0x1d7;
break;
case 0x1:this['animSheet']=this['balloonSheet'][0x1],this['size']['x']=0x216,this['size']['y']=0x1d8;
break;
case 0x2:this['animSheet']=this['balloonSheet'][0x2],this['size']['x']=0x216,this['size']['y']=0x1d8;
break;
case 0x3:this['animSheet']=this['balloonSheet'][0x3],this['size']['x']=0x216,this['size']['y']=0x1d7;
break;
case 0x4:this['animSheet']=this['balloonSheet'][0x4],this['size']['x']=0x216,this['size']['y']=0x1d8;
break;
case 0x5:this['animSheet']=this['balloonSheet'][0x5],this['size']['x']=0x216,this['size']['y']=0x1d8;
break;
case 0x6:this['animSheet']=this['balloonSheet'][0x6],this['size']['x']=0x216,this['size']['y']=0x1d8;

}this['origin']['x']=ig['system']['width']/0x2-this['size']['x'],this['origin']['y']=ig['system']['height']/0x2-this['size']['y'],this['addAnim']('pop',0.04,[0x0,0x1,0x2,0x3,0x4,,0x5,0x6,0x7,0x8,0x9,0xa],!0x0),this['addAnim']('normal',0.1,[0x0]),this['currentAnim']=this['anims']['pop'],ig['game']['sortEntitiesDeferred'](),this['killTimer']();

},'update':function(){
this['parent']();

},'killTimer':function(){
this['tween']({

},0.4,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'draw':function(){
this['currentAnim']['draw'](this['pos']['x']+this['size']['x']/0x2-this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2-this['size']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.balloon')['requires']('impact.entity','game.entities.balloon-popping')['defines'](function(){
EntityBalloon=ig['Entity']['extend']({
'zIndex':0x18694,'type':ig['Entity']['TYPE']['B'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0xa0,0xdf),'offset':new Vector2(0x74,0xdf),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'checkAgainst':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon1.png',0x74,0xdf),'balloonSheet':[new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon1.png',0x74,0xdf),new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon2.png',0x91,0xcd),new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon3.png',0xb9,0xc7),new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon4.png',0xab,0xc7),new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon5.png',0x92,0xcd),new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon6.png',0x99,0xd1),new ig['AnimationSheet']('media/graphics/game/object/balloons/balloon7.png',0x73,0xdf)],'gameControl':null,'origin':{
'x':0x1c2,'y':0xfa
},'angle':0x0,'angularSpeed':0x0,'angularAccel':0x0,'distance':320.075,'balloonNo':0x0,'balloonType':0x0,'speed':0x3,'reverse':!0x1,'reverseTimer':0x0,'reverseFlag':0x1,'tag':'balloon','isChecked':!0x1,'stopDraw':!0x1,'scorePos':0x0,'hitOffsetx':0x0,'hitOffsety':0x0,'init':function(_0x37f9f3,_0x5ec0e4,_0x845d54){
this['parent'](_0x37f9f3,_0x5ec0e4,_0x845d54),this['balloonType']=this['balloonNo']%0x9,this['scaleOffset']=0x1;
switch(this['balloonType']){
case 0x0:this['animSheet']=this['balloonSheet'][0x0],this['size']['x']=0xa0,this['size']['y']=0xdf,this['offset']['x']=0x74,this['offset']['y']=0xdf;
break;
case 0x1:this['animSheet']=this['balloonSheet'][0x1],this['size']['x']=0xa0,this['size']['y']=0xcd,this['offset']['x']=0x91,this['offset']['y']=0xcd;
break;
case 0x2:this['animSheet']=this['balloonSheet'][0x2],this['size']['x']=0xb9,this['size']['y']=0xc7,this['offset']['x']=0xb9,this['offset']['y']=0xc7;
break;
case 0x3:this['animSheet']=this['balloonSheet'][0x3],this['size']['x']=0xab,this['size']['y']=0xc7,this['offset']['x']=0xab,this['offset']['y']=0xc7;
break;
case 0x4:this['animSheet']=this['balloonSheet'][0x4],this['size']['x']=0xa0,this['size']['y']=0xcd,this['offset']['x']=0x92,this['offset']['y']=0xcd;
break;
case 0x5:this['animSheet']=this['balloonSheet'][0x5],this['size']['x']=0xa0,this['size']['y']=0xd1,this['offset']['x']=0x99,this['offset']['y']=0xd1;
break;
case 0x6:this['animSheet']=this['balloonSheet'][0x6],this['size']['x']=0xa0,this['size']['y']=0xe1,this['offset']['x']=0x73,this['offset']['y']=0xe1;

}this['origin']['x']=ig['system']['width']/0x2-this['size']['x'],this['origin']['y']=ig['system']['height']/0x2-this['size']['y'],this['addAnim']('normal',0.1,[0x0]),this['currentAnim']=this['anims']['normal'],ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
if(!ig['game']['gameController']['gamePausing']&&!this['isChecked']){
this['reverse']&&(this['reverseTimer']+=ig['system']['tick'],0x4<this['reverseTimer']&&(this['reverseTimer']=0x0,this['reverseFlag']*=-0x1)),this['speed']+=this['angularAccel']*this['distance'],this['speed']>this['angularSpeed']&&(this['speed']=this['angularSpeed']),this['angle']+=this['speed']*ig['system']['tick']*this['reverseFlag'];
var _0x40f16f=this['distance'];
this['wheel']=ig['game']['getEntitiesByType'](EntityWheel)[0x0],this['pos']['x']=this['wheel']['centerPos']['x']-this['size']['x']/0x2-Math['sin'](this['angle'])*_0x40f16f,this['pos']['y']=this['wheel']['centerPos']['y']-this['size']['y']/0x2+Math['cos'](this['angle'])*_0x40f16f,this['angleRotate']=this['angle'],this['currentAnim']['angle']=this['angleRotate'];

}
},'callCollectAnim':function(){
ig['game']['spawnEntity'](EntityBalloonPopping,this['pos']['x']-this['size']['x'],this['pos']['y']-this['size']['y'],{
'balloonType':this['balloonType']
}),this['stopDraw']=!0x0,this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'draw':function(){
this['stopDraw']||this['currentAnim']['draw'](this['pos']['x']+this['offset']['x']/0x2-this['offset']['x']/0x2,this['pos']['y']+this['offset']['y']/0x2-this['offset']['y']/0x2);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.dart')['requires']('impact.entity','game.entities.balloon-popping','game.entities.wheel')['defines'](function(){
EntityDart=ig['Entity']['extend']({
'zIndex':0x18695,'type':ig['Entity']['TYPE']['A'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0xa,0xa),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'animSheet':new ig['AnimationSheet']('media/graphics/game/object/dart/dart-anim.png',0x6f,0x25f),'smallImage':new ig['Image']('media/graphics/game/object/dart/dart-mini.png'),'checkAgainst':ig['Entity']['TYPE']['B'],'balloonPos':null,'scaleOffset':0x1,'gameControl':null,'onClicking':!0x1,'onHittedCheck':!0x1,'onChecking':!0x1,'tag':'dart','over':!0x1,'animate':!0x1,'stopDraw':!0x1,'angle':0x0,'angularSpeed':0x0,'angularAccel':0x0,'distance':0x0,'distanceX':0x0,'distanceY':0x0,'speed':0x0,'reverse':!0x1,'reverseTimer':0x0,'reverseFlag':0x1,'launched':!0x1,'init':function(_0x30b64d,_0x272aad,_0x1dc614){
this['parent'](_0x30b64d,_0x272aad,_0x1dc614),this['addAnim']('throw',0.02,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe],!0x0),this['addAnim']('idle',0.05,[0x2],!0x0),this['addAnim']('static',0.05,[0xe],!0x0),this['currentAnim']=this['anims']['idle'],this['wheel']=ig['game']['getEntitiesByType'](EntityWheel)[0x0],ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
if(!ig['game']['gameController']['gamePausing']&&(this['animate']&&(this['currentAnim']=this['anims']['throw']),this['launched'])){
if(this['distance']<=this['wheel']['size']['x']/0x2){
this['wheel']=ig['game']['getEntitiesByType'](EntityWheel)[0x0],this['angle']+=this['wheel']['speed']*ig['system']['tick']*this['wheel']['reverseFlag'];
var _0x2d4445=this['distance'];
this['reverse']=this['wheel']['reverse'],this['pos']['x']=this['wheel']['centerPos']['x']-this['size']['x']/0x2-Math['sin'](this['angle'])*_0x2d4445,this['pos']['y']=this['wheel']['centerPos']['y']-this['size']['y']/0x2+Math['cos'](this['angle'])*_0x2d4445;

}else this['distance']>this['wheel']['size']['x']/0x2&&(this['stopDraw']=!0x0);

}
},'check':function(_0x1eb69f){
'balloon'===_0x1eb69f['tag']&&this['distance']<=this['wheel']['size']['x']/0x2&&(!0x0==this['onChecking']&&!_0x1eb69f['isChecked'])&&(ig['soundHandler']['sfxPlayer']['play']('hitSound'),this['onHittedCheck']=!0x0,_0x1eb69f['callCollectAnim'](),ig['game']['gameController']['addScore'](),_0x1eb69f['isChecked']=!0x0);

},'onClickingAnim':function(){
!this['onClicking']&&!this['over']&&(this['animate']=!0x0,ig['soundHandler']['sfxPlayer']['play']('chopstickSound'),this['anchorType']='none',this['onClicking']=!0x0,this['tween']({

},0.25,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['distanceX']=Math['abs'](this['pos']['x']-this['wheel']['centerPos']['x']),this['distanceY']=Math['abs'](this['pos']['y']-this['wheel']['centerPos']['y']),this['distance']=Math['sqrt'](Math['pow'](this['distanceX'],0x2)+Math['pow'](this['distanceY'],0x2)),this['launched']=this['onChecking']=!0x0,this['onHittedCheck']||(this['distance']<=this['wheel']['size']['x']/0x2?ig['soundHandler']['sfxPlayer']['play']('hitSound2'):ig['soundHandler']['sfxPlayer']['play']('impactSound')),this['angle']=-0x1*Math['atan2'](this['pos']['x']-this['wheel']['centerPos']['x'],this['pos']['y']-this['wheel']['centerPos']['y']);

}['bind'](this)
})['start'](),this['tween']({

},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['onChecking']=!0x1;

}['bind'](this)
})['start'](),this['tween']({

},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
!this['onChecking']&&!this['onHittedCheck']&&(this['over']=!0x0,ig['game']['clickingArea']['over']=!0x0,this['onHittedCheck']||(this['distance']<=this['wheel']['size']['x']/0x2?this['gameOverAnim']():this['gameOverAnim2']()));

}['bind'](this)
})['start']());

},'gameOverAnim':function(){
this['tween']({

},0.3,{
'easing':ig['Tween']['Easing']['Elastic']['EaseOut'],'onComplete':function(){
ig['game']['gameController']['callGameOver']();

}['bind'](this)
})['start']();

},'gameOverAnim2':function(){
this['tween']({
'pos':{
'y':this['pos']['y']+0x190
}
},0.3,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
ig['game']['gameController']['callGameOver']();

}['bind'](this)
})['start']();

},'draw':function(){
this['stopDraw']?this['smallImage']['draw'](this['pos']['x']-13.5,this['pos']['y']-0x2d):this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-0x33,this['pos']['y']-0x154);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.patterns-controller')['requires']('impact.entity','game.entities.wheel','game.entities.balloon','game.entities.dart')['defines'](function(){
EntityPatternsController=ig['Entity']['extend']({
'zIndex':0x1,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'balloonCount':null,'dartCount':0x0,'init':function(_0x46e662,_0x2a0914,_0x2ea8f9){
this['parent'](_0x46e662,_0x2a0914,_0x2ea8f9),ig['game']['patternsController']=this,this['balloonLevel']=0x1,this['balloonCountDraw']=0x0,ig['game']['sortEntitiesDeferred'](),this['balloonPatterns']=[[0x0,0x0,0x0,0x0],[0x0,0x0,0x1,0x1],[0x1,0x2,0x1,0x2],[0x2,0x2,0x1,0x1],[0x2,0x0,0x2,0x0],[0x3,0x3,0x2,0x2,0x0],[0x3,0x0,0x3,0x1,0x3],[0x3,0x3,0x3,0x3,0x3],[0x4,0x4,0x4,0x4,0x4],[0x4,0x3,0x4,0x3,0x4],[0x4,0x4,0x5,0x5,0x4,0x4],[0x5,0x5,0x1,0x1,0x5,0x5],[0x5,0x0,0x5,0x0,0x5,0x0],[0x6,0x6,0x6,0x3,0x3,0x3],[0x6,0x2,0x2,0x6,0x2,0x2],[0x6,0x6,0x6,0x6],[0x4,0x1,0x1,0x2],[0x6,0x6,0x0,0x0],[0x5,0x4,0x6,0x5],[0x6,0x6,0x6,0x6],[0x2,0x2,0x2,0x6,0x6],[0x1,0x2,0x3,0x5,0x4],[0x0,0x0,0x0,0x0,0x0],[0x0,0x1,0x2,0x3,0x4],[0x5,0x6,0x6,0x3,0x6],[0x2,0x2,0x6,0x6,0x0,0x0],[0x5,0x5,0x1,0x1,0x0,0x0],[0x0,0x1,0x2,0x3,0x4,0x0],[0x0,0x2,0x2,0x2,0x0,0x2],[0x0,0x2,0x1,0x3,0x0,0x1]],this['createLevel'](this['balloonLevel']),this['wheel']['setAnchoredPosition'](-0x19d,-412.5,'middle-center');

},'createBalloon':function(_0x1c0aff,_0x5304f6,_0x128089,_0xbbf9ce){
for(var _0x10e268=0x2*Math['PI']/_0x1c0aff['length'],_0x4ef316=0x0;
_0x4ef316<_0x1c0aff['length'];
_0x4ef316++)ig['game']['spawnEntity'](EntityBalloon,ig['system']['width'],ig['system']['height'],{
'angle':_0x4ef316*_0x10e268,'angularSpeed':_0x5304f6,'angularAccel':_0x128089,'reverse':_0xbbf9ce,'balloonNo':this['balloonCountDraw']
}),this['balloonCountDraw']+=0x1;
this['balloonCount']=_0x1c0aff['length'];

},'spawnNextBalloon':function(){
this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['wheel']&&this['wheel']['kill'](),this['dartCount']=ig['game']['getEntitiesByType'](EntityDart)['length'];
for(var _0x5bac44=0x0;
_0x5bac44<this['dartCount'];
_0x5bac44++)ig['game']['getEntitiesByType'](EntityDart)[0x0]&&ig['game']['getEntitiesByType'](EntityDart)[0x0]['kill']();
this['balloonLevel']+=0x1,this['createLevel'](this['balloonLevel']);

}['bind'](this)
})['start']();

},'createLevel':function(_0x42e87b){
currentLevel=_0x42e87b;
var _0x17df3a=0x1;
if(0x3>=_0x42e87b)var _0x8933a3=0x1,_0x195da6=0x3,_0x5ca53d=0.075,_0x1b5285=0.325,_0x3c6897=0x0;
else _0x8933a3=1.25,_0x195da6=3.75,_0x5ca53d=0.09,_0x1b5285=0.4,_0x3c6897=0x0;
for(var _0x3a5fd8=this['balloonPatterns']['length'],_0x62f274=0x0,_0x338e30=!0x1,_0x338e30=0x0;
_0x338e30<_0x42e87b;
_0x338e30++)_0x17df3a++,_0x3c6897++,_0x62f274++,_0x17df3a>_0x3a5fd8&&(_0x17df3a=0x1),0.75<_0x3c6897&&(_0x3c6897=0x1,_0x8933a3+=_0x5ca53d,_0x195da6+=_0x1b5285),0xa<_0x62f274&&(_0x8933a3-=0x2,_0x62f274=0x0);
currentSpeed=_0x8933a3,currentPattern=_0x17df3a-0x1,_0x338e30=0x0==_0x17df3a%0x2,this['wheel']=ig['game']['spawnEntity'](EntityWheel,ig['system']['width']/0x2-0x19d,ig['system']['height']/0x2-412.5,{
'gameControl':this
}),this['wheel']['setAnchoredPosition'](-0x19d,-412.5,'middle-center'),this['createBalloon'](this['balloonPatterns'][currentPattern],currentSpeed,_0x195da6,_0x338e30),this['wheel']['speed']=_0x8933a3,this['wheel']['angularSpeed']=_0x195da6,this['wheel']['distance']=320.075,this['wheel']['reverse']=_0x338e30;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.clicking-area')['requires']('game.entities.buttons.button','game.entities.dart')['defines'](function(){
EntityClickingArea=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x18696,'size':{
'x':0x3e8,'y':0x3e8
},'onCooldown':!0x1,'over':!0x1,'init':function(_0x5e4531,_0x39d080,_0x262464){
this['parent'](_0x5e4531,_0x39d080,_0x262464),ig['game']['sortEntitiesDeferred'](),ig['game']['clickingArea']=this;

},'update':function(){
this['parent'](),this['size']['x']=ig['system']['width'],this['size']['y']=ig['system']['height'];

},'draw':function(){
this['parent']();

},'clicked':function(){
!ig['game']['gameController']['gamePausing']&&!this['onCooldown']&&!this['over']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['dart']=ig['game']['spawnEntity'](EntityDart,this['pointer']['pos']['x']-0x5,this['pointer']['pos']['y']-0x5),this['onCooldown']=!0x0,this['onCooldownTween'](),this['dart']['onClickingAnim']());

},'onCooldownTween':function(){
this['tween']({

},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['onCooldown']=!0x1;

}['bind'](this)
})['start']();

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.buttons.button-pause','game.entities.controllers.patterns-controller','game.entities.buttons.clicking-area','game.entities.ui.panel')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'zIndex':0x1,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/ui/main-bg.png'),'gameover':!0x0,'init':function(_0x2d527e,_0x3cdd82,_0x2a41cd){
this['parent'](_0x2d527e,_0x3cdd82,_0x2a41cd),ig['game']['gameController']=this,this['patternsController']=ig['game']['spawnEntity'](EntityPatternsController,0x0,0x0),this['clickingArea']=ig['game']['spawnEntity'](EntityClickingArea,0x0,0x0),this['btnPause']=ig['game']['spawnEntity'](EntityButtonPause,0.95*ig['system']['width']-0x36,0.05*ig['system']['height']-33.5),this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0),this['gamePausing']=!0x1,ig['game']['sortEntitiesDeferred'](),ig['game']['score']=0x0,this['btnPause']['setAnchoredPosition'](-0x81,16.5,'top-right'),this['clickingArea']['setAnchoredPosition'](0x0,0x0,'top-left');

},'addScore':function(){
ig['game']['score']+=0x1,this['patternsController']['balloonCount']-=0x1,0x0>=this['patternsController']['balloonCount']&&this['patternsController']['spawnNextBalloon']();

},'callGameOver':function(){
ig['game']['gameController']['gamePausing']=!0x0,ig['soundHandler']['sfxPlayer']['play']('loseSound');
var _0x5bc54e=ig['game']['getHighscore']();
ig['game']['score']>=_0x5bc54e&&ig['game']['setHighscore'](ig['game']['score']),this['panel']=ig['game']['spawnEntity'](EntityPanel,0.5*ig['system']['width']-326.5,0.1*ig['system']['height'],{
'onGame':!0x0,'onOver':!0x0
}),this['panel']['setAnchoredPosition'](-326.5,-0xfa,'middle-center');

},'callSettings':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,0.5*ig['system']['width']-326.5,0.1*ig['system']['height'],{
'onGame':!0x0
}),this['panel']['setAnchoredPosition'](-326.5,-0xfa,'middle-center');

},'hideSettings':function(){
this['panel']['kill']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x2af059=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x52b530=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x2af059['x'],_0x2af059['y'],_0x52b530,_0x52b530,0.5,0.5),_0x2af059=ig['system']['context'],_0x2af059['save'](),_0x2af059['textAlign']='center',_0x2af059['font']='80px\x20camberra',_0x2af059['fillStyle']='#000000',_0x2af059['strokeStyle']='#000000',_0x2af059['lineWidth']=0x1,_0x2af059['fillText'](ig['game']['score'],ig['system']['width']/0x2,this['pos']['y']+0x46),_0x2af059['strokeText'](ig['game']['score'],ig['system']['width']/0x2,this['pos']['y']+0x46),_0x2af059['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameController','x':0x1,'y':0x1
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.main-menu','game.levels.gameplay')['defines'](function(){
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
'name':'MJS-Game','version':'1.0.0','frameworkVersion':'1.1.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();
var _0x515c53=ig['game']['getMusic'](),_0x5b2d3a=ig['game']['getSound']();
_0x515c53?ig['soundHandler']['unmuteBGM'](!![]):ig['soundHandler']['muteBGM'](!![]),_0x5b2d3a?ig['soundHandler']['unmuteSFX'](!![]):ig['soundHandler']['muteSFX'](!![]);

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x36f84a=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x36f84a,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x36f84a);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x497896){
console['log'](_0x497896);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'getSound':function(){
var _0x24d870=ig['game']['load']('sound');
if(_0x24d870==null)_0x24d870=!![];
return _0x24d870;

},'getMusic':function(){
var _0x338004=ig['game']['load']('music');
if(_0x338004==null)_0x338004=!![];
return _0x338004;

},'setHighscore':function(_0x3dc9aa){
ig['game']['save']('highscore',_0x3dc9aa);

},'getHighscore':function(){
var _0x3a497e=ig['game']['load']('highscore');
if(_0x3a497e==null)_0x3a497e=0x0;
return _0x3a497e;

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4f95c1){
console['log'](_0x4f95c1),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x58d4b6){
for(i=0x0;
i<_0x58d4b6['length'];
i++){
if($('#'+_0x58d4b6[i]))$('#'+_0x58d4b6[i])['show']();
if(document['getElementById'](_0x58d4b6[i]))document['getElementById'](_0x58d4b6[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x208cb4){
for(i=0x0;
i<_0x208cb4['length'];
i++){
if($('#'+_0x208cb4[i]))$('#'+_0x208cb4[i])['hide']();
if(document['getElementById'](_0x208cb4[i]))document['getElementById'](_0x208cb4[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x52d6da=0x0;
_0x52d6da<this['entities']['length'];
_0x52d6da++){
this['entities'][_0x52d6da]['ignorePause']&&this['entities'][_0x52d6da]['update']();

}
},'checkWhilePaused':function(){
var _0x4443d6={

};
for(var _0x2f3353=0x0;
_0x2f3353<this['entities']['length'];
_0x2f3353++){
var _0x392fb9=this['entities'][_0x2f3353];
if(_0x392fb9['ignorePause']){
if(_0x392fb9['type']==ig['Entity']['TYPE']['NONE']&&_0x392fb9['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x392fb9['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0xdfd8e9={

},_0x1a9390=Math['floor'](_0x392fb9['pos']['x']/this['cellSize']),_0x157005=Math['floor'](_0x392fb9['pos']['y']/this['cellSize']),_0x5e24b8=Math['floor']((_0x392fb9['pos']['x']+_0x392fb9['size']['x'])/this['cellSize'])+0x1,_0x4c7a4a=Math['floor']((_0x392fb9['pos']['y']+_0x392fb9['size']['y'])/this['cellSize'])+0x1;
for(var _0x3ddee2=_0x1a9390;
_0x3ddee2<_0x5e24b8;
_0x3ddee2++){
for(var _0x5dbeb4=_0x157005;
_0x5dbeb4<_0x4c7a4a;
_0x5dbeb4++){
if(!_0x4443d6[_0x3ddee2])_0x4443d6[_0x3ddee2]={

},_0x4443d6[_0x3ddee2][_0x5dbeb4]=[_0x392fb9];
else{
if(!_0x4443d6[_0x3ddee2][_0x5dbeb4])_0x4443d6[_0x3ddee2][_0x5dbeb4]=[_0x392fb9];
else{
var _0x56ea09=_0x4443d6[_0x3ddee2][_0x5dbeb4];
for(var _0x41a272=0x0;
_0x41a272<_0x56ea09['length'];
_0x41a272++){
_0x392fb9['touches'](_0x56ea09[_0x41a272])&&!_0xdfd8e9[_0x56ea09[_0x41a272]['id']]&&(_0xdfd8e9[_0x56ea09[_0x41a272]['id']]=!![],ig['Entity']['checkPair'](_0x392fb9,_0x56ea09[_0x41a272]));

}_0x56ea09['push'](_0x392fb9);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x27cc44,_0x368029,_0x3d2530){
var _0xa12319=_0x27cc44['canvas'];
_0x27cc44['clearRect'](0x0,0x0,_0x368029,_0x3d2530),_0xa12319['style']['display']='none',_0xa12319['offsetHeight'],_0xa12319['style']['display']='inherit';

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
},'debugCL':function(_0x41d80d){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x41d80d)):(this['debug']['length']<0x32?this['debug']['push'](_0x41d80d):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x41d80d)),this['debugLine']++),console['log'](_0x41d80d);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x1de7e3=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x1de7e3['save'](),_0x1de7e3['textBaseline']='bottom',_0x1de7e3['textAlign']='left',_0x1de7e3['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x1de7e3['fillStyle']=fillStyle||'#ffffff',_0x1de7e3['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x1de7e3['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x9bdf9b=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x9bdf9b,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x9bdf9b,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
