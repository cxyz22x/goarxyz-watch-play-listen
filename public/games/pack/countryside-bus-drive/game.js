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
'play':'Play','SETTINGS':'SETTINGS','settings':'Settings','moregames':'More\x20Games','paused':'PAUSED','gameover':'GAME\x20OVER','revive':'Continue\x20?','resume':'Resume','retry':'Retry','mainmenu':'Main\x20Menu','yes':'Yes','no':'No','on':'ON','off':'OFF','close':'Close','Score':'Score','bestscore':'Best\x20Score','Time':'Time','speedup':'SPEED\x20UP','reviveComment':'Chance\x20to\x20Revive\x20:\x20'
},'Tutorial':{
'title':'Tutorial','comment':{
'controlmobile':'Swipe\x20Left\x20or\x20Right\x20to\x20move','controldesktop':'Use\x20Arrow\x20keys\x20or\x20swipe\x20to\x20change\x20lanes','obstacle':'Avoid\x20Obstacles','obstacleHit':'Lose\x20a\x20life\x20when\x20you\x20hit\x20an\x20obstacle','collectable':'Collect\x20Coins','tutorial':'Welcome\x20to\x20Countryside\x20Bus\x20Drive!','end':'Happy\x20Driving!'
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
},'RewardedVideo':{
'Enabled':!0x1,'limit':0x1
},'Versioning':{
'Version':'1.0.0','Build':'13','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x29e6b3=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xd4cd41=_0x29e6b3['MobileAdInGamePreroll'],_0x2599bf=_0xd4cd41+_0x29e6b3['MobileAdInGamePreroll2'],_0x29e6b3=_0x2599bf+_0x29e6b3['MobileAdInGamePreroll3'],_0x5a4056=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5a4056),_0x5a4056<=_0xd4cd41?this['selectedOverlayName']='MobileAdInGamePreroll':_0x5a4056<=_0x2599bf?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x5a4056<=_0x29e6b3&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1bb656){
var _0x5c56ff=_0x1bb656,_0x4a1cc4=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x5c56ff+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x5c56ff--,0x0>_0x5c56ff&&(clearInterval(_0x4a1cc4),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x31b3b7=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x257f80=_0x31b3b7['MobileAdInGameHeader'],_0x348963=_0x257f80+_0x31b3b7['MobileAdInGameHeader2'],_0x31b3b7=_0x348963+_0x31b3b7['MobileAdInGameHeader3'],_0xf14aa3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xf14aa3),_0xf14aa3<=_0x257f80?this['selectedOverlayName']='MobileAdInGameHeader':_0xf14aa3<=_0x348963?this['selectedOverlayName']='MobileAdInGameHeader2':_0xf14aa3<=_0x31b3b7&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2958eb){
var _0x2b8f5b=setInterval(function(){
_0x2958eb--,0x0>_0x2958eb&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x2b8f5b));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3ddc05=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x229c5a=_0x3ddc05['MobileAdInGameFooter'],_0x534879=_0x229c5a+_0x3ddc05['MobileAdInGameFooter2'],_0x3ddc05=_0x534879+_0x3ddc05['MobileAdInGameFooter3'],_0x27405b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x27405b),_0x27405b<=_0x229c5a?this['selectedOverlayName']='MobileAdInGameFooter':_0x27405b<=_0x534879?this['selectedOverlayName']='MobileAdInGameFooter2':_0x27405b<=_0x3ddc05&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x403a35){
var _0x7a5b4a=setInterval(function(){
_0x403a35--,0x0>_0x403a35&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x7a5b4a));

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
var _0x5331e7=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x13c131=_0x5331e7['MobileAdInGameEnd'],_0x26adc0=_0x13c131+_0x5331e7['MobileAdInGameEnd2'],_0x5331e7=_0x26adc0+_0x5331e7['MobileAdInGameEnd3'],_0x500e46=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x500e46),_0x500e46<=_0x13c131?this['selectedOverlayName']='MobileAdInGameEnd':_0x500e46<=_0x26adc0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x500e46<=_0x5331e7&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4317a1){
var _0x21dd14=_0x4317a1,_0x1b3c70=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x21dd14+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x21dd14--,0x0>_0x21dd14&&(clearInterval(_0x1b3c70),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x2f024a,_0xc48195){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2f024a['document']?_0xc48195(_0x2f024a,!0x0):function(_0x519f9b){
if(!_0x519f9b['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xc48195(_0x519f9b);

}:_0xc48195(_0x2f024a);

}('undefined'!=typeof window?window:this,function(_0xf5fed9,_0x17b93d){
function _0x2415e5(_0x3acea1,_0x33c8b8){
_0x33c8b8=_0x33c8b8||_0x396cc9;
var _0x540c00=_0x33c8b8['createElement']('script');
_0x540c00['text']=_0x3acea1,_0x33c8b8['head']['appendChild'](_0x540c00)['parentNode']['removeChild'](_0x540c00);

}function _0x532616(_0x3eadcf){
var _0x5cd9dc=!!_0x3eadcf&&'length'in _0x3eadcf&&_0x3eadcf['length'],_0x2d8652=_0x2b9bca['type'](_0x3eadcf);
return'function'!==_0x2d8652&&!_0x2b9bca['isWindow'](_0x3eadcf)&&('array'===_0x2d8652||0x0===_0x5cd9dc||'number'==typeof _0x5cd9dc&&0x0<_0x5cd9dc&&_0x5cd9dc-0x1 in _0x3eadcf);

}function _0xebd0c(_0x24d995,_0x7faea1){
return _0x24d995['nodeName']&&_0x24d995['nodeName']['toLowerCase']()===_0x7faea1['toLowerCase']();

}function _0x15c547(_0x3ebd88,_0x42895e,_0x11471a){
return _0x2b9bca['isFunction'](_0x42895e)?_0x2b9bca['grep'](_0x3ebd88,function(_0x5710cb,_0xe907e5){
return!!_0x42895e['call'](_0x5710cb,_0xe907e5,_0x5710cb)!==_0x11471a;

}):_0x42895e['nodeType']?_0x2b9bca['grep'](_0x3ebd88,function(_0x3f0d9f){
return _0x3f0d9f===_0x42895e!==_0x11471a;

}):'string'!=typeof _0x42895e?_0x2b9bca['grep'](_0x3ebd88,function(_0x5a83c3){
return-0x1<_0x419110['call'](_0x42895e,_0x5a83c3)!==_0x11471a;

}):_0x131e74['test'](_0x42895e)?_0x2b9bca['filter'](_0x42895e,_0x3ebd88,_0x11471a):(_0x42895e=_0x2b9bca['filter'](_0x42895e,_0x3ebd88),_0x2b9bca['grep'](_0x3ebd88,function(_0x15d0f9){
return-0x1<_0x419110['call'](_0x42895e,_0x15d0f9)!==_0x11471a&&0x1===_0x15d0f9['nodeType'];

}));

}function _0x59b4b3(_0x345860,_0x54cc86){
for(;
(_0x345860=_0x345860[_0x54cc86])&&0x1!==_0x345860['nodeType'];
);
return _0x345860;

}function _0x35b8b0(_0x195216){
return _0x195216;

}function _0x5314bb(_0x566ce6){
throw _0x566ce6;

}function _0x315972(_0x3600a3,_0x53bc4f,_0x418bd5,_0x240062){
var _0x37b6fe;
try{
_0x3600a3&&_0x2b9bca['isFunction'](_0x37b6fe=_0x3600a3['promise'])?_0x37b6fe['call'](_0x3600a3)['done'](_0x53bc4f)['fail'](_0x418bd5):_0x3600a3&&_0x2b9bca['isFunction'](_0x37b6fe=_0x3600a3['then'])?_0x37b6fe['call'](_0x3600a3,_0x53bc4f,_0x418bd5):_0x53bc4f['apply'](void 0x0,[_0x3600a3]['slice'](_0x240062));

}catch(_0x577b87){
_0x418bd5['apply'](void 0x0,[_0x577b87]);

}
}function _0x1060c9(){
_0x396cc9['removeEventListener']('DOMContentLoaded',_0x1060c9),_0xf5fed9['removeEventListener']('load',_0x1060c9),_0x2b9bca['ready']();

}function _0x3298d8(){
this['expando']=_0x2b9bca['expando']+_0x3298d8['uid']++;

}function _0x390e5c(_0x2e5595,_0x3f523f,_0x332071){
var _0x4878f8;
if(void 0x0===_0x332071&&0x1===_0x2e5595['nodeType']){
if(_0x4878f8='data-'+_0x3f523f['replace'](_0x55be1c,'-$&')['toLowerCase'](),_0x332071=_0x2e5595['getAttribute'](_0x4878f8),'string'==typeof _0x332071){
try{
_0x332071='true'===_0x332071||'false'!==_0x332071&&('null'===_0x332071?null:_0x332071===+_0x332071+''?+_0x332071:_0x1d7108['test'](_0x332071)?JSON['parse'](_0x332071):_0x332071);

}catch(_0x4fbc6b){

}_0x2526f9['set'](_0x2e5595,_0x3f523f,_0x332071);

}else _0x332071=void 0x0;

}return _0x332071;

}function _0x291a87(_0x35fccc,_0x31a580,_0x5f3943,_0x188777){
var _0x1016b0,_0x10e254=0x1,_0x22cb9f=0x14,_0x234e47=_0x188777?function(){
return _0x188777['cur']();

}:function(){
return _0x2b9bca['css'](_0x35fccc,_0x31a580,'');

},_0x4393b0=_0x234e47(),_0x188ab6=_0x5f3943&&_0x5f3943[0x3]||(_0x2b9bca['cssNumber'][_0x31a580]?'':'px'),_0x467e14=(_0x2b9bca['cssNumber'][_0x31a580]||'px'!==_0x188ab6&&+_0x4393b0)&&_0x35fd5c['exec'](_0x2b9bca['css'](_0x35fccc,_0x31a580));
if(_0x467e14&&_0x467e14[0x3]!==_0x188ab6){
_0x188ab6=_0x188ab6||_0x467e14[0x3],_0x5f3943=_0x5f3943||[],_0x467e14=+_0x4393b0||0x1;
do _0x10e254=_0x10e254||'.5',_0x467e14/=_0x10e254,_0x2b9bca['style'](_0x35fccc,_0x31a580,_0x467e14+_0x188ab6);
while(_0x10e254!==(_0x10e254=_0x234e47()/_0x4393b0)&&0x1!==_0x10e254&&--_0x22cb9f);

}return _0x5f3943&&(_0x467e14=+_0x467e14||+_0x4393b0||0x0,_0x1016b0=_0x5f3943[0x1]?_0x467e14+(_0x5f3943[0x1]+0x1)*_0x5f3943[0x2]:+_0x5f3943[0x2],_0x188777&&(_0x188777['unit']=_0x188ab6,_0x188777['start']=_0x467e14,_0x188777['end']=_0x1016b0)),_0x1016b0;

}function _0x5f1c03(_0x3a7d99,_0x41384e){
for(var _0x5a025c,_0x26fda9,_0x2b729e=[],_0x39dd22=0x0,_0x1fc49c=_0x3a7d99['length'];
_0x39dd22<_0x1fc49c;
_0x39dd22++)if(_0x26fda9=_0x3a7d99[_0x39dd22],_0x26fda9['style']){
if(_0x5a025c=_0x26fda9['style']['display'],_0x41384e){
if('none'===_0x5a025c&&(_0x2b729e[_0x39dd22]=_0xbadd5f['get'](_0x26fda9,'display')||null,_0x2b729e[_0x39dd22]||(_0x26fda9['style']['display']='')),''===_0x26fda9['style']['display']&&_0x3ba45d(_0x26fda9)){
_0x5a025c=_0x2b729e;
var _0x4c813a=_0x39dd22,_0x466066,_0x191f56=void 0x0;
_0x466066=_0x26fda9['ownerDocument'];
var _0x3a9f71=_0x26fda9['nodeName'];
_0x466066=(_0x26fda9=_0xce3896[_0x3a9f71])?_0x26fda9:(_0x191f56=_0x466066['body']['appendChild'](_0x466066['createElement'](_0x3a9f71)),_0x26fda9=_0x2b9bca['css'](_0x191f56,'display'),_0x191f56['parentNode']['removeChild'](_0x191f56),'none'===_0x26fda9&&(_0x26fda9='block'),_0xce3896[_0x3a9f71]=_0x26fda9,_0x26fda9),_0x5a025c[_0x4c813a]=_0x466066;

}
}else'none'!==_0x5a025c&&(_0x2b729e[_0x39dd22]='none',_0xbadd5f['set'](_0x26fda9,'display',_0x5a025c));

}for(_0x39dd22=0x0;
_0x39dd22<_0x1fc49c;
_0x39dd22++)null!=_0x2b729e[_0x39dd22]&&(_0x3a7d99[_0x39dd22]['style']['display']=_0x2b729e[_0x39dd22]);
return _0x3a7d99;

}function _0xc14dee(_0x4c64bb,_0x178912){
var _0x503e24;
return _0x503e24='undefined'!=typeof _0x4c64bb['getElementsByTagName']?_0x4c64bb['getElementsByTagName'](_0x178912||'*'):'undefined'!=typeof _0x4c64bb['querySelectorAll']?_0x4c64bb['querySelectorAll'](_0x178912||'*'):[],void 0x0===_0x178912||_0x178912&&_0xebd0c(_0x4c64bb,_0x178912)?_0x2b9bca['merge']([_0x4c64bb],_0x503e24):_0x503e24;

}function _0x5a4a05(_0x1170bc,_0x7860e8){
for(var _0x1ce8ca=0x0,_0x188f2f=_0x1170bc['length'];
_0x1ce8ca<_0x188f2f;
_0x1ce8ca++)_0xbadd5f['set'](_0x1170bc[_0x1ce8ca],'globalEval',!_0x7860e8||_0xbadd5f['get'](_0x7860e8[_0x1ce8ca],'globalEval'));

}function _0x254ccb(_0x187e4e,_0x5aad65,_0x37ed83,_0x252b44,_0x3b8ab0){
for(var _0x4b1fe0,_0x81a4f7,_0x27c7bf,_0xb0f22c,_0x12cf0e=_0x5aad65['createDocumentFragment'](),_0x2a5dac=[],_0xa074b4=0x0,_0x3c6b8c=_0x187e4e['length'];
_0xa074b4<_0x3c6b8c;
_0xa074b4++)if(_0x4b1fe0=_0x187e4e[_0xa074b4],_0x4b1fe0||0x0===_0x4b1fe0){
if('object'===_0x2b9bca['type'](_0x4b1fe0))_0x2b9bca['merge'](_0x2a5dac,_0x4b1fe0['nodeType']?[_0x4b1fe0]:_0x4b1fe0);
else{
if(_0x146734['test'](_0x4b1fe0)){
_0x81a4f7=_0x81a4f7||_0x12cf0e['appendChild'](_0x5aad65['createElement']('div')),_0x27c7bf=(_0x1533ba['exec'](_0x4b1fe0)||['',''])[0x1]['toLowerCase'](),_0x27c7bf=_0x458f7f[_0x27c7bf]||_0x458f7f['_default'],_0x81a4f7['innerHTML']=_0x27c7bf[0x1]+_0x2b9bca['htmlPrefilter'](_0x4b1fe0)+_0x27c7bf[0x2];
for(_0x27c7bf=_0x27c7bf[0x0];
_0x27c7bf--;
)_0x81a4f7=_0x81a4f7['lastChild'];
_0x2b9bca['merge'](_0x2a5dac,_0x81a4f7['childNodes']),_0x81a4f7=_0x12cf0e['firstChild'],_0x81a4f7['textContent']='';

}else _0x2a5dac['push'](_0x5aad65['createTextNode'](_0x4b1fe0));

}
}_0x12cf0e['textContent']='';
for(_0xa074b4=0x0;
_0x4b1fe0=_0x2a5dac[_0xa074b4++];
)if(_0x252b44&&-0x1<_0x2b9bca['inArray'](_0x4b1fe0,_0x252b44))_0x3b8ab0&&_0x3b8ab0['push'](_0x4b1fe0);
else{
if(_0xb0f22c=_0x2b9bca['contains'](_0x4b1fe0['ownerDocument'],_0x4b1fe0),_0x81a4f7=_0xc14dee(_0x12cf0e['appendChild'](_0x4b1fe0),'script'),_0xb0f22c&&_0x5a4a05(_0x81a4f7),_0x37ed83){
for(_0x27c7bf=0x0;
_0x4b1fe0=_0x81a4f7[_0x27c7bf++];
)_0x11016f['test'](_0x4b1fe0['type']||'')&&_0x37ed83['push'](_0x4b1fe0);

}
}return _0x12cf0e;

}function _0x5469c7(){
return!0x0;

}function _0x5d532d(){
return!0x1;

}function _0x3c8453(){
try{
return _0x396cc9['activeElement'];

}catch(_0x12c33a){

}
}function _0x55114d(_0x4905f8,_0x5147d0,_0x5dbc95,_0x2755be,_0x55f587,_0x5597a7){
var _0x57f46c,_0x104f1c;
if('object'==typeof _0x5147d0){
'string'!=typeof _0x5dbc95&&(_0x2755be=_0x2755be||_0x5dbc95,_0x5dbc95=void 0x0);
for(_0x104f1c in _0x5147d0)_0x55114d(_0x4905f8,_0x104f1c,_0x5dbc95,_0x2755be,_0x5147d0[_0x104f1c],_0x5597a7);
return _0x4905f8;

}if(null==_0x2755be&&null==_0x55f587?(_0x55f587=_0x5dbc95,_0x2755be=_0x5dbc95=void 0x0):null==_0x55f587&&('string'==typeof _0x5dbc95?(_0x55f587=_0x2755be,_0x2755be=void 0x0):(_0x55f587=_0x2755be,_0x2755be=_0x5dbc95,_0x5dbc95=void 0x0)),!0x1===_0x55f587)_0x55f587=_0x5d532d;
else{
if(!_0x55f587)return _0x4905f8;

}return 0x1===_0x5597a7&&(_0x57f46c=_0x55f587,_0x55f587=function(_0x4639aa){
return _0x2b9bca()['off'](_0x4639aa),_0x57f46c['apply'](this,arguments);

},_0x55f587['guid']=_0x57f46c['guid']||(_0x57f46c['guid']=_0x2b9bca['guid']++)),_0x4905f8['each'](function(){
_0x2b9bca['event']['add'](this,_0x5147d0,_0x55f587,_0x2755be,_0x5dbc95);

});

}function _0x759a99(_0x2d62c8,_0x3166fc){
return _0xebd0c(_0x2d62c8,'table')&&_0xebd0c(0xb!==_0x3166fc['nodeType']?_0x3166fc:_0x3166fc['firstChild'],'tr')?_0x2b9bca('>tbody',_0x2d62c8)[0x0]||_0x2d62c8:_0x2d62c8;

}function _0x475e35(_0x4f840c){
return _0x4f840c['type']=(null!==_0x4f840c['getAttribute']('type'))+'/'+_0x4f840c['type'],_0x4f840c;

}function _0x2d1823(_0xb57eca){
var _0x39b21e=_0x878785['exec'](_0xb57eca['type']);
return _0x39b21e?_0xb57eca['type']=_0x39b21e[0x1]:_0xb57eca['removeAttribute']('type'),_0xb57eca;

}function _0x12abe3(_0x163b0a,_0x4967ab){
var _0x5e43ca,_0x32de6b,_0x5796de,_0x541b7b,_0x431522,_0x40853d;
if(0x1===_0x4967ab['nodeType']){
if(_0xbadd5f['hasData'](_0x163b0a)&&(_0x5e43ca=_0xbadd5f['access'](_0x163b0a),_0x32de6b=_0xbadd5f['set'](_0x4967ab,_0x5e43ca),_0x40853d=_0x5e43ca['events']))for(_0x5796de in(delete _0x32de6b['handle'],_0x32de6b['events']={

},_0x40853d)){
_0x5e43ca=0x0;
for(_0x32de6b=_0x40853d[_0x5796de]['length'];
_0x5e43ca<_0x32de6b;
_0x5e43ca++)_0x2b9bca['event']['add'](_0x4967ab,_0x5796de,_0x40853d[_0x5796de][_0x5e43ca]);

}_0x2526f9['hasData'](_0x163b0a)&&(_0x541b7b=_0x2526f9['access'](_0x163b0a),_0x431522=_0x2b9bca['extend']({

},_0x541b7b),_0x2526f9['set'](_0x4967ab,_0x431522));

}
}function _0x1eee4f(_0x9923bc,_0x266cc8,_0x1975f5,_0x4d414f){
_0x266cc8=_0x1671ea['apply']([],_0x266cc8);
var _0x1195de,_0xf27258,_0x53109d,_0x46f816,_0x2c4ed5=0x0,_0x2c863a=_0x9923bc['length'],_0x2ca7f5=_0x2c863a-0x1,_0x59a438=_0x266cc8[0x0],_0x384c05=_0x2b9bca['isFunction'](_0x59a438);
if(_0x384c05||0x1<_0x2c863a&&'string'==typeof _0x59a438&&!_0x3a873c['checkClone']&&_0x2994a3['test'](_0x59a438))return _0x9923bc['each'](function(_0x375b5f){
var _0x5c3277=_0x9923bc['eq'](_0x375b5f);
_0x384c05&&(_0x266cc8[0x0]=_0x59a438['call'](this,_0x375b5f,_0x5c3277['html']())),_0x1eee4f(_0x5c3277,_0x266cc8,_0x1975f5,_0x4d414f);

});
if(_0x2c863a&&(_0x1195de=_0x254ccb(_0x266cc8,_0x9923bc[0x0]['ownerDocument'],!0x1,_0x9923bc,_0x4d414f),_0xf27258=_0x1195de['firstChild'],0x1===_0x1195de['childNodes']['length']&&(_0x1195de=_0xf27258),_0xf27258||_0x4d414f)){
_0xf27258=_0x2b9bca['map'](_0xc14dee(_0x1195de,'script'),_0x475e35);
for(_0x53109d=_0xf27258['length'];
_0x2c4ed5<_0x2c863a;
_0x2c4ed5++)_0x46f816=_0x1195de,_0x2c4ed5!==_0x2ca7f5&&(_0x46f816=_0x2b9bca['clone'](_0x46f816,!0x0,!0x0),_0x53109d&&_0x2b9bca['merge'](_0xf27258,_0xc14dee(_0x46f816,'script'))),_0x1975f5['call'](_0x9923bc[_0x2c4ed5],_0x46f816,_0x2c4ed5);
if(_0x53109d){
_0x1195de=_0xf27258[_0xf27258['length']-0x1]['ownerDocument'],_0x2b9bca['map'](_0xf27258,_0x2d1823);
for(_0x2c4ed5=0x0;
_0x2c4ed5<_0x53109d;
_0x2c4ed5++)_0x46f816=_0xf27258[_0x2c4ed5],_0x11016f['test'](_0x46f816['type']||'')&&!_0xbadd5f['access'](_0x46f816,'globalEval')&&_0x2b9bca['contains'](_0x1195de,_0x46f816)&&(_0x46f816['src']?_0x2b9bca['_evalUrl']&&_0x2b9bca['_evalUrl'](_0x46f816['src']):_0x2415e5(_0x46f816['textContent']['replace'](_0xd818b0,''),_0x1195de));

}
}return _0x9923bc;

}function _0x5d1ad1(_0x1d4c03,_0x1b67ee,_0x4b5ee2){
for(var _0x544ddd=_0x1b67ee?_0x2b9bca['filter'](_0x1b67ee,_0x1d4c03):_0x1d4c03,_0x4a157b=0x0;
null!=(_0x1b67ee=_0x544ddd[_0x4a157b]);
_0x4a157b++)_0x4b5ee2||0x1!==_0x1b67ee['nodeType']||_0x2b9bca['cleanData'](_0xc14dee(_0x1b67ee)),_0x1b67ee['parentNode']&&(_0x4b5ee2&&_0x2b9bca['contains'](_0x1b67ee['ownerDocument'],_0x1b67ee)&&_0x5a4a05(_0xc14dee(_0x1b67ee,'script')),_0x1b67ee['parentNode']['removeChild'](_0x1b67ee));
return _0x1d4c03;

}function _0x5ccb12(_0x1618c1,_0x259458,_0xe497e9){
var _0x1014e3,_0x33271f,_0x494192,_0x4dec43,_0x555ee4=_0x1618c1['style'];
return _0xe497e9=_0xe497e9||_0x1b4518(_0x1618c1),_0xe497e9&&(_0x4dec43=_0xe497e9['getPropertyValue'](_0x259458)||_0xe497e9[_0x259458],''!==_0x4dec43||_0x2b9bca['contains'](_0x1618c1['ownerDocument'],_0x1618c1)||(_0x4dec43=_0x2b9bca['style'](_0x1618c1,_0x259458)),!_0x3a873c['pixelMarginRight']()&&_0x49c7d4['test'](_0x4dec43)&&_0x5edf09['test'](_0x259458)&&(_0x1014e3=_0x555ee4['width'],_0x33271f=_0x555ee4['minWidth'],_0x494192=_0x555ee4['maxWidth'],_0x555ee4['minWidth']=_0x555ee4['maxWidth']=_0x555ee4['width']=_0x4dec43,_0x4dec43=_0xe497e9['width'],_0x555ee4['width']=_0x1014e3,_0x555ee4['minWidth']=_0x33271f,_0x555ee4['maxWidth']=_0x494192)),void 0x0!==_0x4dec43?_0x4dec43+'':_0x4dec43;

}function _0x24c6b0(_0x3f1a58,_0x435766){
return{
'get':function(){
return _0x3f1a58()?void delete this['get']:(this['get']=_0x435766)['apply'](this,arguments);

}
};

}function _0x5b76c0(_0x44a1ff){
var _0x2a4a5b=_0x2b9bca['cssProps'][_0x44a1ff];
if(!_0x2a4a5b){
var _0x2a4a5b=_0x2b9bca['cssProps'],_0x1b589a;
_0x4d675c:if(_0x1b589a=_0x44a1ff,!(_0x1b589a in _0x1f00eb)){
for(var _0x342888=_0x1b589a[0x0]['toUpperCase']()+_0x1b589a['slice'](0x1),_0x42371d=_0x29c31d['length'];
_0x42371d--;
)if(_0x1b589a=_0x29c31d[_0x42371d]+_0x342888,_0x1b589a in _0x1f00eb)break _0x4d675c;
_0x1b589a=void 0x0;

}_0x2a4a5b=_0x2a4a5b[_0x44a1ff]=_0x1b589a||_0x44a1ff;

}return _0x2a4a5b;

}function _0x1cfbd3(_0x4e5b37,_0x9d2f4e,_0x2948e4){
return(_0x4e5b37=_0x35fd5c['exec'](_0x9d2f4e))?Math['max'](0x0,_0x4e5b37[0x2]-(_0x2948e4||0x0))+(_0x4e5b37[0x3]||'px'):_0x9d2f4e;

}function _0x39b07d(_0x53ccd7,_0xddf380,_0x2dbbe0,_0x5e582c,_0x22db53){
var _0x50d048=0x0;
for(_0xddf380=_0x2dbbe0===(_0x5e582c?'border':'content')?0x4:'width'===_0xddf380?0x1:0x0;
0x4>_0xddf380;
_0xddf380+=0x2)'margin'===_0x2dbbe0&&(_0x50d048+=_0x2b9bca['css'](_0x53ccd7,_0x2dbbe0+_0x467627[_0xddf380],!0x0,_0x22db53)),_0x5e582c?('content'===_0x2dbbe0&&(_0x50d048-=_0x2b9bca['css'](_0x53ccd7,'padding'+_0x467627[_0xddf380],!0x0,_0x22db53)),'margin'!==_0x2dbbe0&&(_0x50d048-=_0x2b9bca['css'](_0x53ccd7,'border'+_0x467627[_0xddf380]+'Width',!0x0,_0x22db53))):(_0x50d048+=_0x2b9bca['css'](_0x53ccd7,'padding'+_0x467627[_0xddf380],!0x0,_0x22db53),'padding'!==_0x2dbbe0&&(_0x50d048+=_0x2b9bca['css'](_0x53ccd7,'border'+_0x467627[_0xddf380]+'Width',!0x0,_0x22db53)));
return _0x50d048;

}function _0x432271(_0x5d7210,_0x3f8f5e,_0x2f15e2){
var _0x4b0add,_0x460813=_0x1b4518(_0x5d7210),_0x2c819f=_0x5ccb12(_0x5d7210,_0x3f8f5e,_0x460813),_0xb53858='border-box'===_0x2b9bca['css'](_0x5d7210,'boxSizing',!0x1,_0x460813);
return _0x49c7d4['test'](_0x2c819f)?_0x2c819f:(_0x4b0add=_0xb53858&&(_0x3a873c['boxSizingReliable']()||_0x2c819f===_0x5d7210['style'][_0x3f8f5e]),'auto'===_0x2c819f&&(_0x2c819f=_0x5d7210['offset'+_0x3f8f5e[0x0]['toUpperCase']()+_0x3f8f5e['slice'](0x1)]),_0x2c819f=parseFloat(_0x2c819f)||0x0,_0x2c819f+_0x39b07d(_0x5d7210,_0x3f8f5e,_0x2f15e2||(_0xb53858?'border':'content'),_0x4b0add,_0x460813)+'px');

}function _0x195c98(_0x340381,_0x2a4014,_0x50dd03,_0x58067f,_0x483cf5){
return new _0x195c98['prototype']['init'](_0x340381,_0x2a4014,_0x50dd03,_0x58067f,_0x483cf5);

}function _0x52aff2(){
_0x2388bb&&(!0x1===_0x396cc9['hidden']&&_0xf5fed9['requestAnimationFrame']?_0xf5fed9['requestAnimationFrame'](_0x52aff2):_0xf5fed9['setTimeout'](_0x52aff2,_0x2b9bca['fx']['interval']),_0x2b9bca['fx']['tick']());

}function _0x358381(){
return _0xf5fed9['setTimeout'](function(){
_0x37070c=void 0x0;

}),_0x37070c=_0x2b9bca['now']();

}function _0x57656d(_0x53efdd,_0x15cc4e){
var _0x1ad930,_0x43969d=0x0,_0x9022b={
'height':_0x53efdd
};
for(_0x15cc4e=_0x15cc4e?0x1:0x0;
0x4>_0x43969d;
_0x43969d+=0x2-_0x15cc4e)_0x1ad930=_0x467627[_0x43969d],_0x9022b['margin'+_0x1ad930]=_0x9022b['padding'+_0x1ad930]=_0x53efdd;
return _0x15cc4e&&(_0x9022b['opacity']=_0x9022b['width']=_0x53efdd),_0x9022b;

}function _0x1db500(_0x151c1f,_0x1eb5e2,_0x5f5201){
for(var _0x3cff31,_0x2c2cb0=(_0x14456e['tweeners'][_0x1eb5e2]||[])['concat'](_0x14456e['tweeners']['*']),_0x3f448d=0x0,_0x323409=_0x2c2cb0['length'];
_0x3f448d<_0x323409;
_0x3f448d++)if(_0x3cff31=_0x2c2cb0[_0x3f448d]['call'](_0x5f5201,_0x1eb5e2,_0x151c1f))return _0x3cff31;

}function _0x14456e(_0x13c8dd,_0x1887d5,_0x5a1d40){
var _0x1dc07c,_0x52e122,_0x1ad0c8=0x0,_0x106b6e=_0x14456e['prefilters']['length'],_0x4e86a7=_0x2b9bca['Deferred']()['always'](function(){
delete _0x126b39['elem'];

}),_0x126b39=function(){
if(_0x52e122)return!0x1;
for(var _0x247510=_0x37070c||_0x358381(),_0x247510=Math['max'](0x0,_0x460acd['startTime']+_0x460acd['duration']-_0x247510),_0x15c39a=0x1-(_0x247510/_0x460acd['duration']||0x0),_0x504639=0x0,_0x3a331e=_0x460acd['tweens']['length'];
_0x504639<_0x3a331e;
_0x504639++)_0x460acd['tweens'][_0x504639]['run'](_0x15c39a);
return _0x4e86a7['notifyWith'](_0x13c8dd,[_0x460acd,_0x15c39a,_0x247510]),0x1>_0x15c39a&&_0x3a331e?_0x247510:(_0x3a331e||_0x4e86a7['notifyWith'](_0x13c8dd,[_0x460acd,0x1,0x0]),_0x4e86a7['resolveWith'](_0x13c8dd,[_0x460acd]),!0x1);

},_0x460acd=_0x4e86a7['promise']({
'elem':_0x13c8dd,'props':_0x2b9bca['extend']({

},_0x1887d5),'opts':_0x2b9bca['extend'](!0x0,{
'specialEasing':{

},'easing':_0x2b9bca['easing']['_default']
},_0x5a1d40),'originalProperties':_0x1887d5,'originalOptions':_0x5a1d40,'startTime':_0x37070c||_0x358381(),'duration':_0x5a1d40['duration'],'tweens':[],'createTween':function(_0x315436,_0x121f4a){
var _0x41dec7=_0x2b9bca['Tween'](_0x13c8dd,_0x460acd['opts'],_0x315436,_0x121f4a,_0x460acd['opts']['specialEasing'][_0x315436]||_0x460acd['opts']['easing']);
return _0x460acd['tweens']['push'](_0x41dec7),_0x41dec7;

},'stop':function(_0x3dcf86){
var _0x58dc32=0x0,_0x37007e=_0x3dcf86?_0x460acd['tweens']['length']:0x0;
if(_0x52e122)return this;
for(_0x52e122=!0x0;
_0x58dc32<_0x37007e;
_0x58dc32++)_0x460acd['tweens'][_0x58dc32]['run'](0x1);
return _0x3dcf86?(_0x4e86a7['notifyWith'](_0x13c8dd,[_0x460acd,0x1,0x0]),_0x4e86a7['resolveWith'](_0x13c8dd,[_0x460acd,_0x3dcf86])):_0x4e86a7['rejectWith'](_0x13c8dd,[_0x460acd,_0x3dcf86]),this;

}
});
_0x1887d5=_0x460acd['props'],_0x5a1d40=_0x460acd['opts']['specialEasing'];
var _0x4af6c1,_0x6530fb,_0xb72428,_0x50fa0d;
for(_0x1dc07c in _0x1887d5)if(_0x4af6c1=_0x2b9bca['camelCase'](_0x1dc07c),_0x6530fb=_0x5a1d40[_0x4af6c1],_0xb72428=_0x1887d5[_0x1dc07c],Array['isArray'](_0xb72428)&&(_0x6530fb=_0xb72428[0x1],_0xb72428=_0x1887d5[_0x1dc07c]=_0xb72428[0x0]),_0x1dc07c!==_0x4af6c1&&(_0x1887d5[_0x4af6c1]=_0xb72428,delete _0x1887d5[_0x1dc07c]),_0x50fa0d=_0x2b9bca['cssHooks'][_0x4af6c1],_0x50fa0d&&'expand'in _0x50fa0d){
for(_0x1dc07c in(_0xb72428=_0x50fa0d['expand'](_0xb72428),delete _0x1887d5[_0x4af6c1],_0xb72428))_0x1dc07c in _0x1887d5||(_0x1887d5[_0x1dc07c]=_0xb72428[_0x1dc07c],_0x5a1d40[_0x1dc07c]=_0x6530fb);

}else _0x5a1d40[_0x4af6c1]=_0x6530fb;
for(;
_0x1ad0c8<_0x106b6e;
_0x1ad0c8++)if(_0x1dc07c=_0x14456e['prefilters'][_0x1ad0c8]['call'](_0x460acd,_0x13c8dd,_0x1887d5,_0x460acd['opts']))return _0x2b9bca['isFunction'](_0x1dc07c['stop'])&&(_0x2b9bca['_queueHooks'](_0x460acd['elem'],_0x460acd['opts']['queue'])['stop']=_0x2b9bca['proxy'](_0x1dc07c['stop'],_0x1dc07c)),_0x1dc07c;
return _0x2b9bca['map'](_0x1887d5,_0x1db500,_0x460acd),_0x2b9bca['isFunction'](_0x460acd['opts']['start'])&&_0x460acd['opts']['start']['call'](_0x13c8dd,_0x460acd),_0x460acd['progress'](_0x460acd['opts']['progress'])['done'](_0x460acd['opts']['done'],_0x460acd['opts']['complete'])['fail'](_0x460acd['opts']['fail'])['always'](_0x460acd['opts']['always']),_0x2b9bca['fx']['timer'](_0x2b9bca['extend'](_0x126b39,{
'elem':_0x13c8dd,'anim':_0x460acd,'queue':_0x460acd['opts']['queue']
})),_0x460acd;

}function _0x4ae60b(_0x39d803){
return(_0x39d803['match'](_0x146d4f)||[])['join']('\x20');

}function _0x57b925(_0x556086){
return _0x556086['getAttribute']&&_0x556086['getAttribute']('class')||'';

}function _0x71392c(_0x210a87,_0x552f10,_0x2c183e,_0x3022bf){
var _0x5c5ac2;
if(Array['isArray'](_0x552f10))_0x2b9bca['each'](_0x552f10,function(_0x20365f,_0x7a52df){
_0x2c183e||_0x2aa659['test'](_0x210a87)?_0x3022bf(_0x210a87,_0x7a52df):_0x71392c(_0x210a87+'['+('object'==typeof _0x7a52df&&null!=_0x7a52df?_0x20365f:'')+']',_0x7a52df,_0x2c183e,_0x3022bf);

});
else{
if(_0x2c183e||'object'!==_0x2b9bca['type'](_0x552f10))_0x3022bf(_0x210a87,_0x552f10);
else{
for(_0x5c5ac2 in _0x552f10)_0x71392c(_0x210a87+'['+_0x5c5ac2+']',_0x552f10[_0x5c5ac2],_0x2c183e,_0x3022bf);

}
}
}function _0x4989f4(_0x488069){
return function(_0x865bd0,_0x5956c){
'string'!=typeof _0x865bd0&&(_0x5956c=_0x865bd0,_0x865bd0='*');
var _0x30dfd2,_0x437d79=0x0,_0x163592=_0x865bd0['toLowerCase']()['match'](_0x146d4f)||[];
if(_0x2b9bca['isFunction'](_0x5956c)){
for(;
_0x30dfd2=_0x163592[_0x437d79++];
)'+'===_0x30dfd2[0x0]?(_0x30dfd2=_0x30dfd2['slice'](0x1)||'*',(_0x488069[_0x30dfd2]=_0x488069[_0x30dfd2]||[])['unshift'](_0x5956c)):(_0x488069[_0x30dfd2]=_0x488069[_0x30dfd2]||[])['push'](_0x5956c);

}
};

}function _0x290ba1(_0x37f3cf,_0x37a196,_0x5525cb,_0x3783fb){
function _0x20ccb0(_0x54dd7d){
var _0x52bfcf;
return _0xe7825[_0x54dd7d]=!0x0,_0x2b9bca['each'](_0x37f3cf[_0x54dd7d]||[],function(_0x4a36cc,_0x321d90){
var _0x14b9fe=_0x321d90(_0x37a196,_0x5525cb,_0x3783fb);
return'string'!=typeof _0x14b9fe||_0x17f4c3||_0xe7825[_0x14b9fe]?_0x17f4c3?!(_0x52bfcf=_0x14b9fe):void 0x0:(_0x37a196['dataTypes']['unshift'](_0x14b9fe),_0x20ccb0(_0x14b9fe),!0x1);

}),_0x52bfcf;

}var _0xe7825={

},_0x17f4c3=_0x37f3cf===_0x3ac5f1;
return _0x20ccb0(_0x37a196['dataTypes'][0x0])||!_0xe7825['*']&&_0x20ccb0('*');

}function _0x8b69ef(_0x2c7031,_0x46a4ca){
var _0x27dc1d,_0x31dba4,_0x51e87f=_0x2b9bca['ajaxSettings']['flatOptions']||{

};
for(_0x27dc1d in _0x46a4ca)void 0x0!==_0x46a4ca[_0x27dc1d]&&((_0x51e87f[_0x27dc1d]?_0x2c7031:_0x31dba4||(_0x31dba4={

}))[_0x27dc1d]=_0x46a4ca[_0x27dc1d]);
return _0x31dba4&&_0x2b9bca['extend'](!0x0,_0x2c7031,_0x31dba4),_0x2c7031;

}var _0x4a2978=[],_0x396cc9=_0xf5fed9['document'],_0x3a43f3=Object['getPrototypeOf'],_0x26fbb6=_0x4a2978['slice'],_0x1671ea=_0x4a2978['concat'],_0x489485=_0x4a2978['push'],_0x419110=_0x4a2978['indexOf'],_0x82a67d={

},_0x45eeb4=_0x82a67d['toString'],_0xd9cf3f=_0x82a67d['hasOwnProperty'],_0x406e02=_0xd9cf3f['toString'],_0x4d7695=_0x406e02['call'](Object),_0x3a873c={

},_0x2b9bca=function(_0x2a6635,_0x6e7e85){
return new _0x2b9bca['fn']['init'](_0x2a6635,_0x6e7e85);

},_0x110ba4=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0xbd571d=/^-ms-/,_0x808554=/-([a-z])/g,_0x4d3ed7=function(_0x354d05,_0x3cb1c0){
return _0x3cb1c0['toUpperCase']();

};
_0x2b9bca['fn']=_0x2b9bca['prototype']={
'jquery':'3.2.1','constructor':_0x2b9bca,'length':0x0,'toArray':function(){
return _0x26fbb6['call'](this);

},'get':function(_0x2b7069){
return null==_0x2b7069?_0x26fbb6['call'](this):0x0>_0x2b7069?this[_0x2b7069+this['length']]:this[_0x2b7069];

},'pushStack':function(_0x2915b3){
return _0x2915b3=_0x2b9bca['merge'](this['constructor'](),_0x2915b3),(_0x2915b3['prevObject']=this,_0x2915b3);

},'each':function(_0x175a50){
return _0x2b9bca['each'](this,_0x175a50);

},'map':function(_0x41709a){
return this['pushStack'](_0x2b9bca['map'](this,function(_0x43b785,_0x3268a6){
return _0x41709a['call'](_0x43b785,_0x3268a6,_0x43b785);

}));

},'slice':function(){
return this['pushStack'](_0x26fbb6['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x31e93d){
var _0x284cf4=this['length'];
return _0x31e93d=+_0x31e93d+(0x0>_0x31e93d?_0x284cf4:0x0),this['pushStack'](0x0<=_0x31e93d&&_0x31e93d<_0x284cf4?[this[_0x31e93d]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x489485,'sort':_0x4a2978['sort'],'splice':_0x4a2978['splice']
},_0x2b9bca['extend']=_0x2b9bca['fn']['extend']=function(){
var _0x22fdb3,_0x23c1e6,_0x42f55b,_0xe1e9e8,_0x134119,_0x578f53,_0x30ddb1=arguments[0x0]||{

},_0x367b29=0x1,_0x27408f=arguments['length'],_0x27733b=!0x1;
'boolean'==typeof _0x30ddb1&&(_0x27733b=_0x30ddb1,_0x30ddb1=arguments[_0x367b29]||{

},_0x367b29++),'object'==typeof _0x30ddb1||_0x2b9bca['isFunction'](_0x30ddb1)||(_0x30ddb1={

});
for(_0x367b29===_0x27408f&&(_0x30ddb1=this,_0x367b29--);
_0x367b29<_0x27408f;
_0x367b29++)if(null!=(_0x22fdb3=arguments[_0x367b29])){
for(_0x23c1e6 in _0x22fdb3)_0x42f55b=_0x30ddb1[_0x23c1e6],_0xe1e9e8=_0x22fdb3[_0x23c1e6],_0x30ddb1!==_0xe1e9e8&&(_0x27733b&&_0xe1e9e8&&(_0x2b9bca['isPlainObject'](_0xe1e9e8)||(_0x134119=Array['isArray'](_0xe1e9e8)))?(_0x134119?(_0x134119=!0x1,_0x578f53=_0x42f55b&&Array['isArray'](_0x42f55b)?_0x42f55b:[]):_0x578f53=_0x42f55b&&_0x2b9bca['isPlainObject'](_0x42f55b)?_0x42f55b:{

},_0x30ddb1[_0x23c1e6]=_0x2b9bca['extend'](_0x27733b,_0x578f53,_0xe1e9e8)):void 0x0!==_0xe1e9e8&&(_0x30ddb1[_0x23c1e6]=_0xe1e9e8));

}return _0x30ddb1;

},_0x2b9bca['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x4b9e97){
throw Error(_0x4b9e97);

},'noop':function(){

},'isFunction':function(_0x330e34){
return'function'===_0x2b9bca['type'](_0x330e34);

},'isWindow':function(_0x2b60b4){
return null!=_0x2b60b4&&_0x2b60b4===_0x2b60b4['window'];

},'isNumeric':function(_0x5d6e69){
var _0x3a6cb5=_0x2b9bca['type'](_0x5d6e69);
return('number'===_0x3a6cb5||'string'===_0x3a6cb5)&&!isNaN(_0x5d6e69-parseFloat(_0x5d6e69));

},'isPlainObject':function(_0x123442){
var _0x112735,_0x58177e;
return!(!_0x123442||'[object\x20Object]'!==_0x45eeb4['call'](_0x123442))&&(!(_0x112735=_0x3a43f3(_0x123442))||(_0x58177e=_0xd9cf3f['call'](_0x112735,'constructor')&&_0x112735['constructor'],'function'==typeof _0x58177e&&_0x406e02['call'](_0x58177e)===_0x4d7695));

},'isEmptyObject':function(_0x84e6eb){
for(var _0xb52bda in _0x84e6eb)return!0x1;
return!0x0;

},'type':function(_0x57bc88){
return null==_0x57bc88?_0x57bc88+'':'object'==typeof _0x57bc88||'function'==typeof _0x57bc88?_0x82a67d[_0x45eeb4['call'](_0x57bc88)]||'object':typeof _0x57bc88;

},'globalEval':function(_0x2e044f){
_0x2415e5(_0x2e044f);

},'camelCase':function(_0x2b5614){
return _0x2b5614['replace'](_0xbd571d,'ms-')['replace'](_0x808554,_0x4d3ed7);

},'each':function(_0x5df7f3,_0x5190c4){
var _0x2df0e2,_0x11c8b8=0x0;
if(_0x532616(_0x5df7f3)){
for(_0x2df0e2=_0x5df7f3['length'];
_0x11c8b8<_0x2df0e2&&!0x1!==_0x5190c4['call'](_0x5df7f3[_0x11c8b8],_0x11c8b8,_0x5df7f3[_0x11c8b8]);
_0x11c8b8++);

}else{
for(_0x11c8b8 in _0x5df7f3)if(!0x1===_0x5190c4['call'](_0x5df7f3[_0x11c8b8],_0x11c8b8,_0x5df7f3[_0x11c8b8]))break;

}return _0x5df7f3;

},'trim':function(_0x203806){
return null==_0x203806?'':(_0x203806+'')['replace'](_0x110ba4,'');

},'makeArray':function(_0x594ad2,_0x4b11a8){
var _0x134626=_0x4b11a8||[];
return null!=_0x594ad2&&(_0x532616(Object(_0x594ad2))?_0x2b9bca['merge'](_0x134626,'string'==typeof _0x594ad2?[_0x594ad2]:_0x594ad2):_0x489485['call'](_0x134626,_0x594ad2)),_0x134626;

},'inArray':function(_0xd05843,_0x4c2e8d,_0xdb112){
return null==_0x4c2e8d?-0x1:_0x419110['call'](_0x4c2e8d,_0xd05843,_0xdb112);

},'merge':function(_0xa2a397,_0x43ccd1){
for(var _0x4c4d22=+_0x43ccd1['length'],_0x2661d0=0x0,_0x281b85=_0xa2a397['length'];
_0x2661d0<_0x4c4d22;
_0x2661d0++)_0xa2a397[_0x281b85++]=_0x43ccd1[_0x2661d0];
return _0xa2a397['length']=_0x281b85,_0xa2a397;

},'grep':function(_0x3a2a4a,_0x55ae49,_0xb1c825){
for(var _0x42fa8f=[],_0x4b7c3f=0x0,_0x5454ec=_0x3a2a4a['length'],_0x1c572d=!_0xb1c825;
_0x4b7c3f<_0x5454ec;
_0x4b7c3f++)_0xb1c825=!_0x55ae49(_0x3a2a4a[_0x4b7c3f],_0x4b7c3f),_0xb1c825!==_0x1c572d&&_0x42fa8f['push'](_0x3a2a4a[_0x4b7c3f]);
return _0x42fa8f;

},'map':function(_0x21066c,_0x85bcc8,_0x2ad1d4){
var _0x42c323,_0x23e194,_0xdbffd6=0x0,_0x4eab42=[];
if(_0x532616(_0x21066c)){
for(_0x42c323=_0x21066c['length'];
_0xdbffd6<_0x42c323;
_0xdbffd6++)_0x23e194=_0x85bcc8(_0x21066c[_0xdbffd6],_0xdbffd6,_0x2ad1d4),null!=_0x23e194&&_0x4eab42['push'](_0x23e194);

}else{
for(_0xdbffd6 in _0x21066c)_0x23e194=_0x85bcc8(_0x21066c[_0xdbffd6],_0xdbffd6,_0x2ad1d4),null!=_0x23e194&&_0x4eab42['push'](_0x23e194);

}return _0x1671ea['apply']([],_0x4eab42);

},'guid':0x1,'proxy':function(_0x44f10d,_0x2bc724){
var _0x498518,_0x4b2703,_0x125958;
if('string'==typeof _0x2bc724&&(_0x498518=_0x44f10d[_0x2bc724],_0x2bc724=_0x44f10d,_0x44f10d=_0x498518),_0x2b9bca['isFunction'](_0x44f10d))return _0x4b2703=_0x26fbb6['call'](arguments,0x2),_0x125958=function(){
return _0x44f10d['apply'](_0x2bc724||this,_0x4b2703['concat'](_0x26fbb6['call'](arguments)));

},_0x125958['guid']=_0x44f10d['guid']=_0x44f10d['guid']||_0x2b9bca['guid']++,_0x125958;

},'now':Date['now'],'support':_0x3a873c
}),'function'==typeof Symbol&&(_0x2b9bca['fn'][Symbol['iterator']]=_0x4a2978[Symbol['iterator']]),_0x2b9bca['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5342a6,_0x258c2b){
_0x82a67d['[object\x20'+_0x258c2b+']']=_0x258c2b['toLowerCase']();

});
var _0xe25d4,_0x1f9ec2=_0xf5fed9,_0x14b5a1=function(_0xb474a5,_0x23ae0b,_0x4bf0a1,_0x579d1f){
var _0x1679ff,_0x21e80a,_0x585098,_0x2e46b2,_0x58c5b3,_0x40b6b6=_0x23ae0b&&_0x23ae0b['ownerDocument'],_0x17ed6a=_0x23ae0b?_0x23ae0b['nodeType']:0x9;
if(_0x4bf0a1=_0x4bf0a1||[],'string'!=typeof _0xb474a5||!_0xb474a5||0x1!==_0x17ed6a&&0x9!==_0x17ed6a&&0xb!==_0x17ed6a)return _0x4bf0a1;
if(!_0x579d1f&&((_0x23ae0b?_0x23ae0b['ownerDocument']||_0x23ae0b:_0x58829e)!==_0x574b4e&&_0x16ee6c(_0x23ae0b),_0x23ae0b=_0x23ae0b||_0x574b4e,_0x4af0f2)){
if(0xb!==_0x17ed6a&&(_0x2e46b2=_0x59c036['exec'](_0xb474a5))){
if(_0x1679ff=_0x2e46b2[0x1]){
if(0x9===_0x17ed6a){
if(!(_0x21e80a=_0x23ae0b['getElementById'](_0x1679ff)))return _0x4bf0a1;
if(_0x21e80a['id']===_0x1679ff)return _0x4bf0a1['push'](_0x21e80a),_0x4bf0a1;

}else{
if(_0x40b6b6&&(_0x21e80a=_0x40b6b6['getElementById'](_0x1679ff))&&_0x421c6b(_0x23ae0b,_0x21e80a)&&_0x21e80a['id']===_0x1679ff)return _0x4bf0a1['push'](_0x21e80a),_0x4bf0a1;

}
}else{
if(_0x2e46b2[0x2])return _0xa59a16['apply'](_0x4bf0a1,_0x23ae0b['getElementsByTagName'](_0xb474a5)),_0x4bf0a1;
if((_0x1679ff=_0x2e46b2[0x3])&&_0x3e46de['getElementsByClassName']&&_0x23ae0b['getElementsByClassName'])return _0xa59a16['apply'](_0x4bf0a1,_0x23ae0b['getElementsByClassName'](_0x1679ff)),_0x4bf0a1;

}
}if(_0x3e46de['qsa']&&!_0xde4fb3[_0xb474a5+'\x20']&&(!_0x213fb5||!_0x213fb5['test'](_0xb474a5))){
if(0x1!==_0x17ed6a)_0x40b6b6=_0x23ae0b,_0x58c5b3=_0xb474a5;
else{
if('object'!==_0x23ae0b['nodeName']['toLowerCase']()){
(_0x585098=_0x23ae0b['getAttribute']('id'))?_0x585098=_0x585098['replace'](_0x26ba63,_0x2ba1ce):_0x23ae0b['setAttribute']('id',_0x585098=_0x2193b9),_0x21e80a=_0x56848c(_0xb474a5);
for(_0x1679ff=_0x21e80a['length'];
_0x1679ff--;
)_0x21e80a[_0x1679ff]='#'+_0x585098+'\x20'+_0x440502(_0x21e80a[_0x1679ff]);
_0x58c5b3=_0x21e80a['join'](','),_0x40b6b6=_0x3980cf['test'](_0xb474a5)&&_0x10d17d(_0x23ae0b['parentNode'])||_0x23ae0b;

}
}if(_0x58c5b3)try{
return _0xa59a16['apply'](_0x4bf0a1,_0x40b6b6['querySelectorAll'](_0x58c5b3)),_0x4bf0a1;

}catch(_0x4d3ef6){

}finally{
_0x585098===_0x2193b9&&_0x23ae0b['removeAttribute']('id');

}
}
}return _0x2beacf(_0xb474a5['replace'](_0x579aee,'$1'),_0x23ae0b,_0x4bf0a1,_0x579d1f);

},_0x5c4ece=function(){
function _0x5e169f(_0x3cfe08,_0x45b0fd){
return _0x28fd0e['push'](_0x3cfe08+'\x20')>_0x539f0c['cacheLength']&&delete _0x5e169f[_0x28fd0e['shift']()],_0x5e169f[_0x3cfe08+'\x20']=_0x45b0fd;

}var _0x28fd0e=[];
return _0x5e169f;

},_0x3480b5=function(_0x3bd921){
return _0x3bd921[_0x2193b9]=!0x0,_0x3bd921;

},_0x22c00f=function(_0x20fbbe){
var _0x7e0e73=_0x574b4e['createElement']('fieldset');
try{
return!!_0x20fbbe(_0x7e0e73);

}catch(_0x173978){
return!0x1;

}finally{
_0x7e0e73['parentNode']&&_0x7e0e73['parentNode']['removeChild'](_0x7e0e73);

}
},_0x39c7d9=function(_0x23de14,_0x5a3c19){
for(var _0x477cfc=_0x23de14['split']('|'),_0x3f5ca1=_0x477cfc['length'];
_0x3f5ca1--;
)_0x539f0c['attrHandle'][_0x477cfc[_0x3f5ca1]]=_0x5a3c19;

},_0x511a3c=function(_0x446aa5,_0x1f9b56){
var _0x1d2dec=_0x1f9b56&&_0x446aa5,_0x36dabf=_0x1d2dec&&0x1===_0x446aa5['nodeType']&&0x1===_0x1f9b56['nodeType']&&_0x446aa5['sourceIndex']-_0x1f9b56['sourceIndex'];
if(_0x36dabf)return _0x36dabf;
if(_0x1d2dec){
for(;
_0x1d2dec=_0x1d2dec['nextSibling'];
)if(_0x1d2dec===_0x1f9b56)return-0x1;

}return _0x446aa5?0x1:-0x1;

},_0x10a553=function(_0x2b7d10){
return function(_0x4ee1b5){
return'input'===_0x4ee1b5['nodeName']['toLowerCase']()&&_0x4ee1b5['type']===_0x2b7d10;

};

},_0x56ceaf=function(_0x34b287){
return function(_0x526ba1){
var _0x149c39=_0x526ba1['nodeName']['toLowerCase']();
return('input'===_0x149c39||'button'===_0x149c39)&&_0x526ba1['type']===_0x34b287;

};

},_0xc381b9=function(_0x403ff2){
return function(_0x4f6737){
return'form'in _0x4f6737?_0x4f6737['parentNode']&&!0x1===_0x4f6737['disabled']?'label'in _0x4f6737?'label'in _0x4f6737['parentNode']?_0x4f6737['parentNode']['disabled']===_0x403ff2:_0x4f6737['disabled']===_0x403ff2:_0x4f6737['isDisabled']===_0x403ff2||_0x4f6737['isDisabled']!==!_0x403ff2&&_0x507d31(_0x4f6737)===_0x403ff2:_0x4f6737['disabled']===_0x403ff2:'label'in _0x4f6737&&_0x4f6737['disabled']===_0x403ff2;

};

},_0x4c7185=function(_0x5e5e33){
return _0x3480b5(function(_0x4fc185){
return _0x4fc185=+_0x4fc185,_0x3480b5(function(_0x3fe7d5,_0x277abc){
for(var _0x58db69,_0x4a53c4=_0x5e5e33([],_0x3fe7d5['length'],_0x4fc185),_0x1d5755=_0x4a53c4['length'];
_0x1d5755--;
)_0x3fe7d5[_0x58db69=_0x4a53c4[_0x1d5755]]&&(_0x3fe7d5[_0x58db69]=!(_0x277abc[_0x58db69]=_0x3fe7d5[_0x58db69]));

});

});

},_0x10d17d=function(_0x26f706){
return _0x26f706&&'undefined'!=typeof _0x26f706['getElementsByTagName']&&_0x26f706;

},_0xac5de7=function(){

},_0x440502=function(_0x598ed0){
for(var _0x4dfac9=0x0,_0x4062d8=_0x598ed0['length'],_0x455de4='';
_0x4dfac9<_0x4062d8;
_0x4dfac9++)_0x455de4+=_0x598ed0[_0x4dfac9]['value'];
return _0x455de4;

},_0x4f9d9a=function(_0x2e77af,_0x253f4f,_0xdb0cc2){
var _0x21b42b=_0x253f4f['dir'],_0x5823cc=_0x253f4f['next'],_0x1ea215=_0x5823cc||_0x21b42b,_0x125c02=_0xdb0cc2&&'parentNode'===_0x1ea215,_0x5d577a=_0xe58c69++;
return _0x253f4f['first']?function(_0x2c652b,_0x3298d5,_0x4fcb15){
for(;
_0x2c652b=_0x2c652b[_0x21b42b];
)if(0x1===_0x2c652b['nodeType']||_0x125c02)return _0x2e77af(_0x2c652b,_0x3298d5,_0x4fcb15);
return!0x1;

}:function(_0x171507,_0x34c86a,_0x18996c){
var _0x10869f,_0x5a4c95,_0x493c1c,_0xe11720=[_0x591e98,_0x5d577a];
if(_0x18996c)for(;
_0x171507=_0x171507[_0x21b42b];
){
if((0x1===_0x171507['nodeType']||_0x125c02)&&_0x2e77af(_0x171507,_0x34c86a,_0x18996c))return!0x0;

}else{
for(;
_0x171507=_0x171507[_0x21b42b];
)if(0x1===_0x171507['nodeType']||_0x125c02){
if(_0x493c1c=_0x171507[_0x2193b9]||(_0x171507[_0x2193b9]={

}),_0x5a4c95=_0x493c1c[_0x171507['uniqueID']]||(_0x493c1c[_0x171507['uniqueID']]={

}),_0x5823cc&&_0x5823cc===_0x171507['nodeName']['toLowerCase']())_0x171507=_0x171507[_0x21b42b]||_0x171507;
else{
if((_0x10869f=_0x5a4c95[_0x1ea215])&&_0x10869f[0x0]===_0x591e98&&_0x10869f[0x1]===_0x5d577a)return _0xe11720[0x2]=_0x10869f[0x2];
if(_0x5a4c95[_0x1ea215]=_0xe11720,_0xe11720[0x2]=_0x2e77af(_0x171507,_0x34c86a,_0x18996c))return!0x0;

}
}
}return!0x1;

};

},_0x4b1a0f=function(_0x9f1b6d){
return 0x1<_0x9f1b6d['length']?function(_0x274725,_0x53f7f2,_0x5709e5){
for(var _0x371af8=_0x9f1b6d['length'];
_0x371af8--;
)if(!_0x9f1b6d[_0x371af8](_0x274725,_0x53f7f2,_0x5709e5))return!0x1;
return!0x0;

}:_0x9f1b6d[0x0];

},_0x363eae=function(_0x1fa1d0,_0x11e96e,_0x4c588b,_0x4078b7,_0x2b94a2){
for(var _0x5bd384,_0x50285d=[],_0x55b325=0x0,_0x5a4a10=_0x1fa1d0['length'],_0x440f79=null!=_0x11e96e;
_0x55b325<_0x5a4a10;
_0x55b325++)(_0x5bd384=_0x1fa1d0[_0x55b325])&&(_0x4c588b&&!_0x4c588b(_0x5bd384,_0x4078b7,_0x2b94a2)||(_0x50285d['push'](_0x5bd384),_0x440f79&&_0x11e96e['push'](_0x55b325)));
return _0x50285d;

},_0x4a8dea=function(_0x14aec0,_0x307afb,_0x26cad2,_0x4aae16,_0x15206a,_0x5008a1){
return _0x4aae16&&!_0x4aae16[_0x2193b9]&&(_0x4aae16=_0x4a8dea(_0x4aae16)),_0x15206a&&!_0x15206a[_0x2193b9]&&(_0x15206a=_0x4a8dea(_0x15206a,_0x5008a1)),_0x3480b5(function(_0x17c8b1,_0x3886b2,_0x49399f,_0x28325a){
var _0x1426e8,_0x496cfc,_0x15d345=[],_0x2bbf7d=[],_0x539f76=_0x3886b2['length'],_0x3ab14e;
if(!(_0x3ab14e=_0x17c8b1)){
_0x3ab14e=_0x307afb||'*';
for(var _0x481543=_0x49399f['nodeType']?[_0x49399f]:_0x49399f,_0x2394b9=[],_0x9b3b70=0x0,_0x5b7966=_0x481543['length'];
_0x9b3b70<_0x5b7966;
_0x9b3b70++)_0x14b5a1(_0x3ab14e,_0x481543[_0x9b3b70],_0x2394b9);
_0x3ab14e=_0x2394b9;

}_0x3ab14e=!_0x14aec0||!_0x17c8b1&&_0x307afb?_0x3ab14e:_0x363eae(_0x3ab14e,_0x15d345,_0x14aec0,_0x49399f,_0x28325a),_0x481543=_0x26cad2?_0x15206a||(_0x17c8b1?_0x14aec0:_0x539f76||_0x4aae16)?[]:_0x3886b2:_0x3ab14e;
if(_0x26cad2&&_0x26cad2(_0x3ab14e,_0x481543,_0x49399f,_0x28325a),_0x4aae16){
_0x1426e8=_0x363eae(_0x481543,_0x2bbf7d),_0x4aae16(_0x1426e8,[],_0x49399f,_0x28325a);
for(_0x49399f=_0x1426e8['length'];
_0x49399f--;
)(_0x496cfc=_0x1426e8[_0x49399f])&&(_0x481543[_0x2bbf7d[_0x49399f]]=!(_0x3ab14e[_0x2bbf7d[_0x49399f]]=_0x496cfc));

}if(_0x17c8b1){
if(_0x15206a||_0x14aec0){
if(_0x15206a){
_0x1426e8=[];
for(_0x49399f=_0x481543['length'];
_0x49399f--;
)(_0x496cfc=_0x481543[_0x49399f])&&_0x1426e8['push'](_0x3ab14e[_0x49399f]=_0x496cfc);
_0x15206a(null,_0x481543=[],_0x1426e8,_0x28325a);

}for(_0x49399f=_0x481543['length'];
_0x49399f--;
)(_0x496cfc=_0x481543[_0x49399f])&&-0x1<(_0x1426e8=_0x15206a?_0x2f19ea(_0x17c8b1,_0x496cfc):_0x15d345[_0x49399f])&&(_0x17c8b1[_0x1426e8]=!(_0x3886b2[_0x1426e8]=_0x496cfc));

}
}else _0x481543=_0x363eae(_0x481543===_0x3886b2?_0x481543['splice'](_0x539f76,_0x481543['length']):_0x481543),_0x15206a?_0x15206a(null,_0x3886b2,_0x481543,_0x28325a):_0xa59a16['apply'](_0x3886b2,_0x481543);

});

},_0x5a24c1=function(_0x326c94){
var _0x4d0b2c,_0x39061e,_0x34f537,_0x2c854b=_0x326c94['length'],_0x31f8c6=_0x539f0c['relative'][_0x326c94[0x0]['type']];
_0x39061e=_0x31f8c6||_0x539f0c['relative']['\x20'];
for(var _0x4b722b=_0x31f8c6?0x1:0x0,_0x5b3cf0=_0x4f9d9a(function(_0x168476){
return _0x168476===_0x4d0b2c;

},_0x39061e,!0x0),_0x17b70f=_0x4f9d9a(function(_0x3f2e58){
return-0x1<_0x2f19ea(_0x4d0b2c,_0x3f2e58);

},_0x39061e,!0x0),_0x289c17=[function(_0x191dc8,_0x207aa4,_0x572c15){
return _0x191dc8=!_0x31f8c6&&(_0x572c15||_0x207aa4!==_0x39634a)||((_0x4d0b2c=_0x207aa4)['nodeType']?_0x5b3cf0(_0x191dc8,_0x207aa4,_0x572c15):_0x17b70f(_0x191dc8,_0x207aa4,_0x572c15)),(_0x4d0b2c=null,_0x191dc8);

}];
_0x4b722b<_0x2c854b;
_0x4b722b++)if(_0x39061e=_0x539f0c['relative'][_0x326c94[_0x4b722b]['type']])_0x289c17=[_0x4f9d9a(_0x4b1a0f(_0x289c17),_0x39061e)];
else{
if(_0x39061e=_0x539f0c['filter'][_0x326c94[_0x4b722b]['type']]['apply'](null,_0x326c94[_0x4b722b]['matches']),_0x39061e[_0x2193b9]){
for(_0x34f537=++_0x4b722b;
_0x34f537<_0x2c854b&&!_0x539f0c['relative'][_0x326c94[_0x34f537]['type']];
_0x34f537++);
return _0x4a8dea(0x1<_0x4b722b&&_0x4b1a0f(_0x289c17),0x1<_0x4b722b&&_0x440502(_0x326c94['slice'](0x0,_0x4b722b-0x1)['concat']({
'value':'\x20'===_0x326c94[_0x4b722b-0x2]['type']?'*':''
}))['replace'](_0x579aee,'$1'),_0x39061e,_0x4b722b<_0x34f537&&_0x5a24c1(_0x326c94['slice'](_0x4b722b,_0x34f537)),_0x34f537<_0x2c854b&&_0x5a24c1(_0x326c94=_0x326c94['slice'](_0x34f537)),_0x34f537<_0x2c854b&&_0x440502(_0x326c94));

}_0x289c17['push'](_0x39061e);

}return _0x4b1a0f(_0x289c17);

},_0x440c4c,_0x3e46de,_0x539f0c,_0x2f5967,_0x183757,_0x56848c,_0x2e9c9a,_0x2beacf,_0x39634a,_0xd7fca7,_0x5094c9,_0x16ee6c,_0x574b4e,_0x4e5eae,_0x4af0f2,_0x213fb5,_0x441078,_0x3444ab,_0x421c6b,_0x2193b9='sizzle'+0x1*new Date(),_0x58829e=_0x1f9ec2['document'],_0x591e98=0x0,_0xe58c69=0x0,_0x23f40b=_0x5c4ece(),_0xdfb439=_0x5c4ece(),_0xde4fb3=_0x5c4ece(),_0x344e2b=function(_0x483e60,_0x59c8d4){
return _0x483e60===_0x59c8d4&&(_0x5094c9=!0x0),0x0;

},_0x372bfb={

}['hasOwnProperty'],_0x346de9=[],_0x122f97=_0x346de9['pop'],_0x57f844=_0x346de9['push'],_0xa59a16=_0x346de9['push'],_0x119038=_0x346de9['slice'],_0x2f19ea=function(_0x551cdd,_0xeeb3d4){
for(var _0x54792e=0x0,_0x5bd257=_0x551cdd['length'];
_0x54792e<_0x5bd257;
_0x54792e++)if(_0x551cdd[_0x54792e]===_0xeeb3d4)return _0x54792e;
return-0x1;

},_0x13c2f4=/[\x20\t\r\n\f]+/g,_0x579aee=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x69a4b7=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x37a98d=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0xb17c15=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x17e5de=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x316339=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x4980d5={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x40a410=/^(?:input|select|textarea|button)$/i,_0x30dfc5=/^h\d$/i,_0x2c4394=/^[^{
]+\{
\s*\[native \w/,_0x59c036=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3980cf=/[+~]/,_0x93aa61=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x5e07a3=function(_0x56ff1f,_0x2ee0ce,_0x17a843){
return _0x56ff1f='0x'+_0x2ee0ce-0x10000,_0x56ff1f!==_0x56ff1f||_0x17a843?_0x2ee0ce:0x0>_0x56ff1f?String['fromCharCode'](_0x56ff1f+0x10000):String['fromCharCode'](_0x56ff1f>>0xa|0xd800,0x3ff&_0x56ff1f|0xdc00);

},_0x26ba63=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2ba1ce=function(_0x1f422e,_0x5e85b1){
return _0x5e85b1?'\x00'===_0x1f422e?'�':_0x1f422e['slice'](0x0,-0x1)+'\x5c'+_0x1f422e['charCodeAt'](_0x1f422e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1f422e;

},_0x37daf7=function(){
_0x16ee6c();

},_0x507d31=_0x4f9d9a(function(_0x2ca40f){
return!0x0===_0x2ca40f['disabled']&&('form'in _0x2ca40f||'label'in _0x2ca40f);

},{
'dir':'parentNode','next':'legend'
});
try{
_0xa59a16['apply'](_0x346de9=_0x119038['call'](_0x58829e['childNodes']),_0x58829e['childNodes']),_0x346de9[_0x58829e['childNodes']['length']]['nodeType'];

}catch(_0x12e7ff){
_0xa59a16={
'apply':_0x346de9['length']?function(_0x475d50,_0x2ef7fb){
_0x57f844['apply'](_0x475d50,_0x119038['call'](_0x2ef7fb));

}:function(_0x3be0c9,_0x22f111){
for(var _0x1dcd29=_0x3be0c9['length'],_0x115484=0x0;
_0x3be0c9[_0x1dcd29++]=_0x22f111[_0x115484++];
);
_0x3be0c9['length']=_0x1dcd29-0x1;

}
};

}_0x3e46de=_0x14b5a1['support']={

},_0x183757=_0x14b5a1['isXML']=function(_0x5163d5){
return _0x5163d5=_0x5163d5&&(_0x5163d5['ownerDocument']||_0x5163d5)['documentElement'],!!_0x5163d5&&'HTML'!==_0x5163d5['nodeName'];

},_0x16ee6c=_0x14b5a1['setDocument']=function(_0x5acc9f){
var _0x448e41,_0x168968;
return _0x5acc9f=_0x5acc9f?_0x5acc9f['ownerDocument']||_0x5acc9f:_0x58829e,_0x5acc9f!==_0x574b4e&&0x9===_0x5acc9f['nodeType']&&_0x5acc9f['documentElement']?(_0x574b4e=_0x5acc9f,_0x4e5eae=_0x574b4e['documentElement'],_0x4af0f2=!_0x183757(_0x574b4e),_0x58829e!==_0x574b4e&&(_0x168968=_0x574b4e['defaultView'])&&_0x168968['top']!==_0x168968&&(_0x168968['addEventListener']?_0x168968['addEventListener']('unload',_0x37daf7,!0x1):_0x168968['attachEvent']&&_0x168968['attachEvent']('onunload',_0x37daf7)),_0x3e46de['attributes']=_0x22c00f(function(_0x557115){
return _0x557115['className']='i',!_0x557115['getAttribute']('className');

}),_0x3e46de['getElementsByTagName']=_0x22c00f(function(_0x7af28d){
return _0x7af28d['appendChild'](_0x574b4e['createComment']('')),!_0x7af28d['getElementsByTagName']('*')['length'];

}),_0x3e46de['getElementsByClassName']=_0x2c4394['test'](_0x574b4e['getElementsByClassName']),_0x3e46de['getById']=_0x22c00f(function(_0x337fd3){
return _0x4e5eae['appendChild'](_0x337fd3)['id']=_0x2193b9,!_0x574b4e['getElementsByName']||!_0x574b4e['getElementsByName'](_0x2193b9)['length'];

}),_0x3e46de['getById']?(_0x539f0c['filter']['ID']=function(_0x1041a2){
var _0x2b1d6e=_0x1041a2['replace'](_0x93aa61,_0x5e07a3);
return function(_0x347972){
return _0x347972['getAttribute']('id')===_0x2b1d6e;

};

},_0x539f0c['find']['ID']=function(_0x14d749,_0x3208f8){
if('undefined'!=typeof _0x3208f8['getElementById']&&_0x4af0f2){
var _0xaf3fb8=_0x3208f8['getElementById'](_0x14d749);
return _0xaf3fb8?[_0xaf3fb8]:[];

}
}):(_0x539f0c['filter']['ID']=function(_0x26477d){
var _0x11aa78=_0x26477d['replace'](_0x93aa61,_0x5e07a3);
return function(_0x5823d2){
return(_0x5823d2='undefined'!=typeof _0x5823d2['getAttributeNode']&&_0x5823d2['getAttributeNode']('id'))&&_0x5823d2['value']===_0x11aa78;

};

},_0x539f0c['find']['ID']=function(_0x5f419a,_0x1cb7a4){
if('undefined'!=typeof _0x1cb7a4['getElementById']&&_0x4af0f2){
var _0x4a108b,_0x24cd5f,_0x22d068,_0x27529a=_0x1cb7a4['getElementById'](_0x5f419a);
if(_0x27529a){
if(_0x4a108b=_0x27529a['getAttributeNode']('id'),_0x4a108b&&_0x4a108b['value']===_0x5f419a)return[_0x27529a];
_0x22d068=_0x1cb7a4['getElementsByName'](_0x5f419a);
for(_0x24cd5f=0x0;
_0x27529a=_0x22d068[_0x24cd5f++];
)if(_0x4a108b=_0x27529a['getAttributeNode']('id'),_0x4a108b&&_0x4a108b['value']===_0x5f419a)return[_0x27529a];

}return[];

}
}),_0x539f0c['find']['TAG']=_0x3e46de['getElementsByTagName']?function(_0x2e834d,_0xfa183f){
return'undefined'!=typeof _0xfa183f['getElementsByTagName']?_0xfa183f['getElementsByTagName'](_0x2e834d):_0x3e46de['qsa']?_0xfa183f['querySelectorAll'](_0x2e834d):void 0x0;

}:function(_0x2812ad,_0x1b2b02){
var _0x3b0bab,_0x14f550=[],_0x4bc8d4=0x0,_0x57310c=_0x1b2b02['getElementsByTagName'](_0x2812ad);
if('*'===_0x2812ad){
for(;
_0x3b0bab=_0x57310c[_0x4bc8d4++];
)0x1===_0x3b0bab['nodeType']&&_0x14f550['push'](_0x3b0bab);
return _0x14f550;

}return _0x57310c;

},_0x539f0c['find']['CLASS']=_0x3e46de['getElementsByClassName']&&function(_0x429f0d,_0x2fba04){
if('undefined'!=typeof _0x2fba04['getElementsByClassName']&&_0x4af0f2)return _0x2fba04['getElementsByClassName'](_0x429f0d);

},_0x441078=[],_0x213fb5=[],(_0x3e46de['qsa']=_0x2c4394['test'](_0x574b4e['querySelectorAll']))&&(_0x22c00f(function(_0x30f26d){
_0x4e5eae['appendChild'](_0x30f26d)['innerHTML']='<a\x20id=\x27'+_0x2193b9+'\x27></a><select\x20id=\x27'+_0x2193b9+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x30f26d['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x213fb5['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x30f26d['querySelectorAll']('[selected]')['length']||_0x213fb5['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x30f26d['querySelectorAll']('[id~='+_0x2193b9+'-]')['length']||_0x213fb5['push']('~='),_0x30f26d['querySelectorAll'](':checked')['length']||_0x213fb5['push'](':checked'),_0x30f26d['querySelectorAll']('a#'+_0x2193b9+'+*')['length']||_0x213fb5['push']('.#.+[+~]');

}),_0x22c00f(function(_0xa62068){
_0xa62068['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x36d40c=_0x574b4e['createElement']('input');
_0x36d40c['setAttribute']('type','hidden'),_0xa62068['appendChild'](_0x36d40c)['setAttribute']('name','D'),_0xa62068['querySelectorAll']('[name=d]')['length']&&_0x213fb5['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0xa62068['querySelectorAll'](':enabled')['length']&&_0x213fb5['push'](':enabled',':disabled'),_0x4e5eae['appendChild'](_0xa62068)['disabled']=!0x0,0x2!==_0xa62068['querySelectorAll'](':disabled')['length']&&_0x213fb5['push'](':enabled',':disabled'),_0xa62068['querySelectorAll']('*,:x'),_0x213fb5['push'](',.*:');

})),(_0x3e46de['matchesSelector']=_0x2c4394['test'](_0x3444ab=_0x4e5eae['matches']||_0x4e5eae['webkitMatchesSelector']||_0x4e5eae['mozMatchesSelector']||_0x4e5eae['oMatchesSelector']||_0x4e5eae['msMatchesSelector']))&&_0x22c00f(function(_0xb55005){
_0x3e46de['disconnectedMatch']=_0x3444ab['call'](_0xb55005,'*'),_0x3444ab['call'](_0xb55005,'[s!=\x27\x27]:x'),_0x441078['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x213fb5=_0x213fb5['length']&&RegExp(_0x213fb5['join']('|')),_0x441078=_0x441078['length']&&RegExp(_0x441078['join']('|')),_0x448e41=_0x2c4394['test'](_0x4e5eae['compareDocumentPosition']),_0x421c6b=_0x448e41||_0x2c4394['test'](_0x4e5eae['contains'])?function(_0x2d8135,_0x4572a9){
var _0x447855=0x9===_0x2d8135['nodeType']?_0x2d8135['documentElement']:_0x2d8135,_0xa18eaf=_0x4572a9&&_0x4572a9['parentNode'];
return _0x2d8135===_0xa18eaf||!(!_0xa18eaf||0x1!==_0xa18eaf['nodeType']||!(_0x447855['contains']?_0x447855['contains'](_0xa18eaf):_0x2d8135['compareDocumentPosition']&&0x10&_0x2d8135['compareDocumentPosition'](_0xa18eaf)));

}:function(_0x4daf82,_0x5972b0){
if(_0x5972b0){
for(;
_0x5972b0=_0x5972b0['parentNode'];
)if(_0x5972b0===_0x4daf82)return!0x0;

}return!0x1;

},_0x344e2b=_0x448e41?function(_0x79e01c,_0x1525b3){
if(_0x79e01c===_0x1525b3)return _0x5094c9=!0x0,0x0;
var _0x40872e=!_0x79e01c['compareDocumentPosition']-!_0x1525b3['compareDocumentPosition'];
return _0x40872e?_0x40872e:(_0x40872e=(_0x79e01c['ownerDocument']||_0x79e01c)===(_0x1525b3['ownerDocument']||_0x1525b3)?_0x79e01c['compareDocumentPosition'](_0x1525b3):0x1,0x1&_0x40872e||!_0x3e46de['sortDetached']&&_0x1525b3['compareDocumentPosition'](_0x79e01c)===_0x40872e?_0x79e01c===_0x574b4e||_0x79e01c['ownerDocument']===_0x58829e&&_0x421c6b(_0x58829e,_0x79e01c)?-0x1:_0x1525b3===_0x574b4e||_0x1525b3['ownerDocument']===_0x58829e&&_0x421c6b(_0x58829e,_0x1525b3)?0x1:_0xd7fca7?_0x2f19ea(_0xd7fca7,_0x79e01c)-_0x2f19ea(_0xd7fca7,_0x1525b3):0x0:0x4&_0x40872e?-0x1:0x1);

}:function(_0x149d5d,_0x51b665){
if(_0x149d5d===_0x51b665)return _0x5094c9=!0x0,0x0;
var _0x46bfb5,_0x5de862=0x0;
_0x46bfb5=_0x149d5d['parentNode'];
var _0x125429=_0x51b665['parentNode'],_0x1a3ed2=[_0x149d5d],_0x51c060=[_0x51b665];
if(!_0x46bfb5||!_0x125429)return _0x149d5d===_0x574b4e?-0x1:_0x51b665===_0x574b4e?0x1:_0x46bfb5?-0x1:_0x125429?0x1:_0xd7fca7?_0x2f19ea(_0xd7fca7,_0x149d5d)-_0x2f19ea(_0xd7fca7,_0x51b665):0x0;
if(_0x46bfb5===_0x125429)return _0x511a3c(_0x149d5d,_0x51b665);
for(_0x46bfb5=_0x149d5d;
_0x46bfb5=_0x46bfb5['parentNode'];
)_0x1a3ed2['unshift'](_0x46bfb5);
for(_0x46bfb5=_0x51b665;
_0x46bfb5=_0x46bfb5['parentNode'];
)_0x51c060['unshift'](_0x46bfb5);
for(;
_0x1a3ed2[_0x5de862]===_0x51c060[_0x5de862];
)_0x5de862++;
return _0x5de862?_0x511a3c(_0x1a3ed2[_0x5de862],_0x51c060[_0x5de862]):_0x1a3ed2[_0x5de862]===_0x58829e?-0x1:_0x51c060[_0x5de862]===_0x58829e?0x1:0x0;

},_0x574b4e):_0x574b4e;

},_0x14b5a1['matches']=function(_0x2f2308,_0x51ad6a){
return _0x14b5a1(_0x2f2308,null,null,_0x51ad6a);

},_0x14b5a1['matchesSelector']=function(_0x284e2f,_0x4475db){
if((_0x284e2f['ownerDocument']||_0x284e2f)!==_0x574b4e&&_0x16ee6c(_0x284e2f),_0x4475db=_0x4475db['replace'](_0xb17c15,'=\x27$1\x27]'),_0x3e46de['matchesSelector']&&_0x4af0f2&&!_0xde4fb3[_0x4475db+'\x20']&&(!_0x441078||!_0x441078['test'](_0x4475db))&&(!_0x213fb5||!_0x213fb5['test'](_0x4475db)))try{
var _0x4193eb=_0x3444ab['call'](_0x284e2f,_0x4475db);
if(_0x4193eb||_0x3e46de['disconnectedMatch']||_0x284e2f['document']&&0xb!==_0x284e2f['document']['nodeType'])return _0x4193eb;

}catch(_0x5cbaab){

}return 0x0<_0x14b5a1(_0x4475db,_0x574b4e,null,[_0x284e2f])['length'];

},_0x14b5a1['contains']=function(_0x2ce5f1,_0x3cd718){
return(_0x2ce5f1['ownerDocument']||_0x2ce5f1)!==_0x574b4e&&_0x16ee6c(_0x2ce5f1),_0x421c6b(_0x2ce5f1,_0x3cd718);

},_0x14b5a1['attr']=function(_0xc4a55c,_0x5e6383){
(_0xc4a55c['ownerDocument']||_0xc4a55c)!==_0x574b4e&&_0x16ee6c(_0xc4a55c);
var _0x6cc24d=_0x539f0c['attrHandle'][_0x5e6383['toLowerCase']()],_0x6cc24d=_0x6cc24d&&_0x372bfb['call'](_0x539f0c['attrHandle'],_0x5e6383['toLowerCase']())?_0x6cc24d(_0xc4a55c,_0x5e6383,!_0x4af0f2):void 0x0;
return void 0x0!==_0x6cc24d?_0x6cc24d:_0x3e46de['attributes']||!_0x4af0f2?_0xc4a55c['getAttribute'](_0x5e6383):(_0x6cc24d=_0xc4a55c['getAttributeNode'](_0x5e6383))&&_0x6cc24d['specified']?_0x6cc24d['value']:null;

},_0x14b5a1['escape']=function(_0x52016b){
return(_0x52016b+'')['replace'](_0x26ba63,_0x2ba1ce);

},_0x14b5a1['error']=function(_0x5cc8e8){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5cc8e8);

},_0x14b5a1['uniqueSort']=function(_0x42c335){
var _0x2a95c1,_0x5da4a8=[],_0x226291=0x0,_0x2446b2=0x0;
if(_0x5094c9=!_0x3e46de['detectDuplicates'],_0xd7fca7=!_0x3e46de['sortStable']&&_0x42c335['slice'](0x0),_0x42c335['sort'](_0x344e2b),_0x5094c9){
for(;
_0x2a95c1=_0x42c335[_0x2446b2++];
)_0x2a95c1===_0x42c335[_0x2446b2]&&(_0x226291=_0x5da4a8['push'](_0x2446b2));
for(;
_0x226291--;
)_0x42c335['splice'](_0x5da4a8[_0x226291],0x1);

}return _0xd7fca7=null,_0x42c335;

},_0x2f5967=_0x14b5a1['getText']=function(_0x137704){
var _0x479eb8,_0x58c334='',_0x2c6bfc=0x0;
if(_0x479eb8=_0x137704['nodeType']){
if(0x1===_0x479eb8||0x9===_0x479eb8||0xb===_0x479eb8){
if('string'==typeof _0x137704['textContent'])return _0x137704['textContent'];
for(_0x137704=_0x137704['firstChild'];
_0x137704;
_0x137704=_0x137704['nextSibling'])_0x58c334+=_0x2f5967(_0x137704);

}else{
if(0x3===_0x479eb8||0x4===_0x479eb8)return _0x137704['nodeValue'];

}
}else{
for(;
_0x479eb8=_0x137704[_0x2c6bfc++];
)_0x58c334+=_0x2f5967(_0x479eb8);

}return _0x58c334;

},_0x539f0c=_0x14b5a1['selectors']={
'cacheLength':0x32,'createPseudo':_0x3480b5,'match':_0x4980d5,'attrHandle':{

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
'ATTR':function(_0x5992d2){
return _0x5992d2[0x1]=_0x5992d2[0x1]['replace'](_0x93aa61,_0x5e07a3),_0x5992d2[0x3]=(_0x5992d2[0x3]||_0x5992d2[0x4]||_0x5992d2[0x5]||'')['replace'](_0x93aa61,_0x5e07a3),'~='===_0x5992d2[0x2]&&(_0x5992d2[0x3]='\x20'+_0x5992d2[0x3]+'\x20'),_0x5992d2['slice'](0x0,0x4);

},'CHILD':function(_0x1d2fb5){
return _0x1d2fb5[0x1]=_0x1d2fb5[0x1]['toLowerCase'](),'nth'===_0x1d2fb5[0x1]['slice'](0x0,0x3)?(_0x1d2fb5[0x3]||_0x14b5a1['error'](_0x1d2fb5[0x0]),_0x1d2fb5[0x4]=+(_0x1d2fb5[0x4]?_0x1d2fb5[0x5]+(_0x1d2fb5[0x6]||0x1):0x2*('even'===_0x1d2fb5[0x3]||'odd'===_0x1d2fb5[0x3])),_0x1d2fb5[0x5]=+(_0x1d2fb5[0x7]+_0x1d2fb5[0x8]||'odd'===_0x1d2fb5[0x3])):_0x1d2fb5[0x3]&&_0x14b5a1['error'](_0x1d2fb5[0x0]),_0x1d2fb5;

},'PSEUDO':function(_0x5ba1f2){
var _0x17d3ce,_0x561fad=!_0x5ba1f2[0x6]&&_0x5ba1f2[0x2];
return _0x4980d5['CHILD']['test'](_0x5ba1f2[0x0])?null:(_0x5ba1f2[0x3]?_0x5ba1f2[0x2]=_0x5ba1f2[0x4]||_0x5ba1f2[0x5]||'':_0x561fad&&_0x17e5de['test'](_0x561fad)&&(_0x17d3ce=_0x56848c(_0x561fad,!0x0))&&(_0x17d3ce=_0x561fad['indexOf'](')',_0x561fad['length']-_0x17d3ce)-_0x561fad['length'])&&(_0x5ba1f2[0x0]=_0x5ba1f2[0x0]['slice'](0x0,_0x17d3ce),_0x5ba1f2[0x2]=_0x561fad['slice'](0x0,_0x17d3ce)),_0x5ba1f2['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x548005){
var _0x27fc22=_0x548005['replace'](_0x93aa61,_0x5e07a3)['toLowerCase']();
return'*'===_0x548005?function(){
return!0x0;

}:function(_0x2c48db){
return _0x2c48db['nodeName']&&_0x2c48db['nodeName']['toLowerCase']()===_0x27fc22;

};

},'CLASS':function(_0xadf9b6){
var _0x29e9de=_0x23f40b[_0xadf9b6+'\x20'];
return _0x29e9de||(_0x29e9de=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0xadf9b6+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x23f40b(_0xadf9b6,function(_0x4431a0){
return _0x29e9de['test']('string'==typeof _0x4431a0['className']&&_0x4431a0['className']||'undefined'!=typeof _0x4431a0['getAttribute']&&_0x4431a0['getAttribute']('class')||'');

});

},'ATTR':function(_0x1844e0,_0x5749eb,_0x239d38){
return function(_0x46508c){
return _0x46508c=_0x14b5a1['attr'](_0x46508c,_0x1844e0),null==_0x46508c?'!='===_0x5749eb:!_0x5749eb||(_0x46508c+='','='===_0x5749eb?_0x46508c===_0x239d38:'!='===_0x5749eb?_0x46508c!==_0x239d38:'^='===_0x5749eb?_0x239d38&&0x0===_0x46508c['indexOf'](_0x239d38):'*='===_0x5749eb?_0x239d38&&-0x1<_0x46508c['indexOf'](_0x239d38):'$='===_0x5749eb?_0x239d38&&_0x46508c['slice'](-_0x239d38['length'])===_0x239d38:'~='===_0x5749eb?-0x1<('\x20'+_0x46508c['replace'](_0x13c2f4,'\x20')+'\x20')['indexOf'](_0x239d38):'|='===_0x5749eb&&(_0x46508c===_0x239d38||_0x46508c['slice'](0x0,_0x239d38['length']+0x1)===_0x239d38+'-'));

};

},'CHILD':function(_0x24f8ab,_0x528761,_0x19d5dc,_0x194f7f,_0x179743){
var _0x29c65f='nth'!==_0x24f8ab['slice'](0x0,0x3),_0x29e0b7='last'!==_0x24f8ab['slice'](-0x4),_0x35cf48='of-type'===_0x528761;
return 0x1===_0x194f7f&&0x0===_0x179743?function(_0x4576f3){
return!!_0x4576f3['parentNode'];

}:function(_0x35e70b,_0x30d60e,_0x816ec){
var _0x403212,_0x4187da,_0x1568be,_0x396727,_0x12ac0d,_0x5c7d12;
_0x30d60e=_0x29c65f!==_0x29e0b7?'nextSibling':'previousSibling';
var _0x4a07f9=_0x35e70b['parentNode'],_0x38e468=_0x35cf48&&_0x35e70b['nodeName']['toLowerCase']();
_0x816ec=!_0x816ec&&!_0x35cf48;
var _0x489322=!0x1;
if(_0x4a07f9){
if(_0x29c65f){
for(;
_0x30d60e;
){
for(_0x396727=_0x35e70b;
_0x396727=_0x396727[_0x30d60e];
)if(_0x35cf48?_0x396727['nodeName']['toLowerCase']()===_0x38e468:0x1===_0x396727['nodeType'])return!0x1;
_0x5c7d12=_0x30d60e='only'===_0x24f8ab&&!_0x5c7d12&&'nextSibling';

}return!0x0;

}if(_0x5c7d12=[_0x29e0b7?_0x4a07f9['firstChild']:_0x4a07f9['lastChild']],_0x29e0b7&&_0x816ec){
_0x396727=_0x4a07f9,_0x1568be=_0x396727[_0x2193b9]||(_0x396727[_0x2193b9]={

}),_0x4187da=_0x1568be[_0x396727['uniqueID']]||(_0x1568be[_0x396727['uniqueID']]={

}),_0x403212=_0x4187da[_0x24f8ab]||[],_0x489322=(_0x12ac0d=_0x403212[0x0]===_0x591e98&&_0x403212[0x1])&&_0x403212[0x2];
for(_0x396727=_0x12ac0d&&_0x4a07f9['childNodes'][_0x12ac0d];
_0x396727=++_0x12ac0d&&_0x396727&&_0x396727[_0x30d60e]||(_0x489322=_0x12ac0d=0x0)||_0x5c7d12['pop']();
)if(0x1===_0x396727['nodeType']&&++_0x489322&&_0x396727===_0x35e70b){
_0x4187da[_0x24f8ab]=[_0x591e98,_0x12ac0d,_0x489322];
break;

}
}else{
if(_0x816ec&&(_0x396727=_0x35e70b,_0x1568be=_0x396727[_0x2193b9]||(_0x396727[_0x2193b9]={

}),_0x4187da=_0x1568be[_0x396727['uniqueID']]||(_0x1568be[_0x396727['uniqueID']]={

}),_0x403212=_0x4187da[_0x24f8ab]||[],_0x12ac0d=_0x403212[0x0]===_0x591e98&&_0x403212[0x1],_0x489322=_0x12ac0d),!0x1===_0x489322){
for(;
(_0x396727=++_0x12ac0d&&_0x396727&&_0x396727[_0x30d60e]||(_0x489322=_0x12ac0d=0x0)||_0x5c7d12['pop']())&&(!(_0x35cf48?_0x396727['nodeName']['toLowerCase']()===_0x38e468:0x1===_0x396727['nodeType'])||!++_0x489322||!(_0x816ec&&(_0x1568be=_0x396727[_0x2193b9]||(_0x396727[_0x2193b9]={

}),_0x4187da=_0x1568be[_0x396727['uniqueID']]||(_0x1568be[_0x396727['uniqueID']]={

}),_0x4187da[_0x24f8ab]=[_0x591e98,_0x489322]),_0x396727===_0x35e70b));
);

}
}return _0x489322-=_0x179743,_0x489322===_0x194f7f||0x0===_0x489322%_0x194f7f&&0x0<=_0x489322/_0x194f7f;

}
};

},'PSEUDO':function(_0x57d5ae,_0x4c49ad){
var _0x50ac55,_0x304402=_0x539f0c['pseudos'][_0x57d5ae]||_0x539f0c['setFilters'][_0x57d5ae['toLowerCase']()]||_0x14b5a1['error']('unsupported\x20pseudo:\x20'+_0x57d5ae);
return _0x304402[_0x2193b9]?_0x304402(_0x4c49ad):0x1<_0x304402['length']?(_0x50ac55=[_0x57d5ae,_0x57d5ae,'',_0x4c49ad],_0x539f0c['setFilters']['hasOwnProperty'](_0x57d5ae['toLowerCase']())?_0x3480b5(function(_0x4a9614,_0x4795){
for(var _0x8be23c,_0x33b003=_0x304402(_0x4a9614,_0x4c49ad),_0xb27388=_0x33b003['length'];
_0xb27388--;
)_0x8be23c=_0x2f19ea(_0x4a9614,_0x33b003[_0xb27388]),_0x4a9614[_0x8be23c]=!(_0x4795[_0x8be23c]=_0x33b003[_0xb27388]);

}):function(_0xc9b84d){
return _0x304402(_0xc9b84d,0x0,_0x50ac55);

}):_0x304402;

}
},'pseudos':{
'not':_0x3480b5(function(_0x51d3cd){
var _0x101793=[],_0x2feb8f=[],_0x48c2b3=_0x2e9c9a(_0x51d3cd['replace'](_0x579aee,'$1'));
return _0x48c2b3[_0x2193b9]?_0x3480b5(function(_0xfbb554,_0x249f71,_0x27e584,_0xd185a2){
var _0x41ff09;
_0x27e584=_0x48c2b3(_0xfbb554,null,_0xd185a2,[]);
for(_0xd185a2=_0xfbb554['length'];
_0xd185a2--;
)(_0x41ff09=_0x27e584[_0xd185a2])&&(_0xfbb554[_0xd185a2]=!(_0x249f71[_0xd185a2]=_0x41ff09));

}):function(_0x46a9ce,_0x34bc37,_0x20fe76){
return _0x101793[0x0]=_0x46a9ce,_0x48c2b3(_0x101793,null,_0x20fe76,_0x2feb8f),_0x101793[0x0]=null,!_0x2feb8f['pop']();

};

}),'has':_0x3480b5(function(_0x1e274f){
return function(_0x5412a5){
return 0x0<_0x14b5a1(_0x1e274f,_0x5412a5)['length'];

};

}),'contains':_0x3480b5(function(_0x1e32db){
return _0x1e32db=_0x1e32db['replace'](_0x93aa61,_0x5e07a3),function(_0x253318){
return-0x1<(_0x253318['textContent']||_0x253318['innerText']||_0x2f5967(_0x253318))['indexOf'](_0x1e32db);

};

}),'lang':_0x3480b5(function(_0x404b9a){
return _0x316339['test'](_0x404b9a||'')||_0x14b5a1['error']('unsupported\x20lang:\x20'+_0x404b9a),_0x404b9a=_0x404b9a['replace'](_0x93aa61,_0x5e07a3)['toLowerCase'](),function(_0x5d7b21){
var _0x40ac6b;
do if(_0x40ac6b=_0x4af0f2?_0x5d7b21['lang']:_0x5d7b21['getAttribute']('xml:lang')||_0x5d7b21['getAttribute']('lang'))return _0x40ac6b=_0x40ac6b['toLowerCase'](),_0x40ac6b===_0x404b9a||0x0===_0x40ac6b['indexOf'](_0x404b9a+'-');
while((_0x5d7b21=_0x5d7b21['parentNode'])&&0x1===_0x5d7b21['nodeType']);
return!0x1;

};

}),'target':function(_0x1128f2){
var _0x2db33f=_0x1f9ec2['location']&&_0x1f9ec2['location']['hash'];
return _0x2db33f&&_0x2db33f['slice'](0x1)===_0x1128f2['id'];

},'root':function(_0x3390fb){
return _0x3390fb===_0x4e5eae;

},'focus':function(_0x1799d3){
return _0x1799d3===_0x574b4e['activeElement']&&(!_0x574b4e['hasFocus']||_0x574b4e['hasFocus']())&&!(!_0x1799d3['type']&&!_0x1799d3['href']&&!~_0x1799d3['tabIndex']);

},'enabled':_0xc381b9(!0x1),'disabled':_0xc381b9(!0x0),'checked':function(_0x5c3a15){
var _0x738f74=_0x5c3a15['nodeName']['toLowerCase']();
return'input'===_0x738f74&&!!_0x5c3a15['checked']||'option'===_0x738f74&&!!_0x5c3a15['selected'];

},'selected':function(_0x5b7f11){
return _0x5b7f11['parentNode']&&_0x5b7f11['parentNode']['selectedIndex'],!0x0===_0x5b7f11['selected'];

},'empty':function(_0xca42a6){
for(_0xca42a6=_0xca42a6['firstChild'];
_0xca42a6;
_0xca42a6=_0xca42a6['nextSibling'])if(0x6>_0xca42a6['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2ba13d){
return!_0x539f0c['pseudos']['empty'](_0x2ba13d);

},'header':function(_0x133210){
return _0x30dfc5['test'](_0x133210['nodeName']);

},'input':function(_0x3bac28){
return _0x40a410['test'](_0x3bac28['nodeName']);

},'button':function(_0x534ef9){
var _0x20d0f4=_0x534ef9['nodeName']['toLowerCase']();
return'input'===_0x20d0f4&&'button'===_0x534ef9['type']||'button'===_0x20d0f4;

},'text':function(_0x47e0ef){
var _0x103f3e;
return'input'===_0x47e0ef['nodeName']['toLowerCase']()&&'text'===_0x47e0ef['type']&&(null==(_0x103f3e=_0x47e0ef['getAttribute']('type'))||'text'===_0x103f3e['toLowerCase']());

},'first':_0x4c7185(function(){
return[0x0];

}),'last':_0x4c7185(function(_0xeac278,_0x2367f3){
return[_0x2367f3-0x1];

}),'eq':_0x4c7185(function(_0x4fd0e7,_0x43b70d,_0x568eab){
return[0x0>_0x568eab?_0x568eab+_0x43b70d:_0x568eab];

}),'even':_0x4c7185(function(_0x26d1b3,_0x46b46d){
for(var _0x4a0270=0x0;
_0x4a0270<_0x46b46d;
_0x4a0270+=0x2)_0x26d1b3['push'](_0x4a0270);
return _0x26d1b3;

}),'odd':_0x4c7185(function(_0x31a74f,_0x16b3c9){
for(var _0x429c7e=0x1;
_0x429c7e<_0x16b3c9;
_0x429c7e+=0x2)_0x31a74f['push'](_0x429c7e);
return _0x31a74f;

}),'lt':_0x4c7185(function(_0x2a4959,_0x1173b1,_0x1b3f05){
for(_0x1173b1=0x0>_0x1b3f05?_0x1b3f05+_0x1173b1:_0x1b3f05;
0x0<=--_0x1173b1;
)_0x2a4959['push'](_0x1173b1);
return _0x2a4959;

}),'gt':_0x4c7185(function(_0x3821ba,_0x4c80bb,_0x489e8a){
for(_0x489e8a=0x0>_0x489e8a?_0x489e8a+_0x4c80bb:_0x489e8a;
++_0x489e8a<_0x4c80bb;
)_0x3821ba['push'](_0x489e8a);
return _0x3821ba;

})
}
},_0x539f0c['pseudos']['nth']=_0x539f0c['pseudos']['eq'];
for(_0x440c4c in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x539f0c['pseudos'][_0x440c4c]=_0x10a553(_0x440c4c);
for(_0x440c4c in{
'submit':!0x0,'reset':!0x0
})_0x539f0c['pseudos'][_0x440c4c]=_0x56ceaf(_0x440c4c);
_0xac5de7['prototype']=_0x539f0c['filters']=_0x539f0c['pseudos'],_0x539f0c['setFilters']=new _0xac5de7(),_0x56848c=_0x14b5a1['tokenize']=function(_0x10c2cf,_0x2c5553){
var _0x38e6f5,_0x4abfe1,_0x184260,_0x5e2421,_0x34b376,_0x16950b,_0x333990;
if(_0x34b376=_0xdfb439[_0x10c2cf+'\x20'])return _0x2c5553?0x0:_0x34b376['slice'](0x0);
_0x34b376=_0x10c2cf,_0x16950b=[];
for(_0x333990=_0x539f0c['preFilter'];
_0x34b376;
){
_0x38e6f5&&!(_0x4abfe1=_0x69a4b7['exec'](_0x34b376))||(_0x4abfe1&&(_0x34b376=_0x34b376['slice'](_0x4abfe1[0x0]['length'])||_0x34b376),_0x16950b['push'](_0x184260=[])),_0x38e6f5=!0x1,(_0x4abfe1=_0x37a98d['exec'](_0x34b376))&&(_0x38e6f5=_0x4abfe1['shift'](),_0x184260['push']({
'value':_0x38e6f5,'type':_0x4abfe1[0x0]['replace'](_0x579aee,'\x20')
}),_0x34b376=_0x34b376['slice'](_0x38e6f5['length']));
for(_0x5e2421 in _0x539f0c['filter'])!(_0x4abfe1=_0x4980d5[_0x5e2421]['exec'](_0x34b376))||_0x333990[_0x5e2421]&&!(_0x4abfe1=_0x333990[_0x5e2421](_0x4abfe1))||(_0x38e6f5=_0x4abfe1['shift'](),_0x184260['push']({
'value':_0x38e6f5,'type':_0x5e2421,'matches':_0x4abfe1
}),_0x34b376=_0x34b376['slice'](_0x38e6f5['length']));
if(!_0x38e6f5)break;

}return _0x2c5553?_0x34b376['length']:_0x34b376?_0x14b5a1['error'](_0x10c2cf):_0xdfb439(_0x10c2cf,_0x16950b)['slice'](0x0);

},_0xe25d4=(_0x2e9c9a=_0x14b5a1['compile']=function(_0x11778b,_0x53b22b){
var _0x7147cc,_0x3338c9=[],_0x33eabc=[],_0xaa7831=_0xde4fb3[_0x11778b+'\x20'];
if(!_0xaa7831){
_0x53b22b||(_0x53b22b=_0x56848c(_0x11778b));
for(_0x7147cc=_0x53b22b['length'];
_0x7147cc--;
)_0xaa7831=_0x5a24c1(_0x53b22b[_0x7147cc]),_0xaa7831[_0x2193b9]?_0x3338c9['push'](_0xaa7831):_0x33eabc['push'](_0xaa7831);
_0x7147cc=_0xde4fb3;
var _0x264853=0x0<_0x3338c9['length'],_0x5c482e=0x0<_0x33eabc['length'],_0xaa7831=function(_0x35846d,_0x3dbd94,_0x399502,_0x30a939,_0x458ae2){
var _0x5207b6,_0x544aae,_0x18baa8,_0x54d305=0x0,_0x4a1ddd='0',_0x45caf9=_0x35846d&&[],_0x291aaa=[],_0x4b62c1=_0x39634a,_0x504f00=_0x35846d||_0x5c482e&&_0x539f0c['find']['TAG']('*',_0x458ae2),_0x159444=_0x591e98+=null==_0x4b62c1?0x1:Math['random']()||0.1,_0x76026c=_0x504f00['length'];
for(_0x458ae2&&(_0x39634a=_0x3dbd94===_0x574b4e||_0x3dbd94||_0x458ae2);
_0x4a1ddd!==_0x76026c&&null!=(_0x5207b6=_0x504f00[_0x4a1ddd]);
_0x4a1ddd++){
if(_0x5c482e&&_0x5207b6){
_0x544aae=0x0;
for(_0x3dbd94||_0x5207b6['ownerDocument']===_0x574b4e||(_0x16ee6c(_0x5207b6),_0x399502=!_0x4af0f2);
_0x18baa8=_0x33eabc[_0x544aae++];
)if(_0x18baa8(_0x5207b6,_0x3dbd94||_0x574b4e,_0x399502)){
_0x30a939['push'](_0x5207b6);
break;

}_0x458ae2&&(_0x591e98=_0x159444);

}_0x264853&&((_0x5207b6=!_0x18baa8&&_0x5207b6)&&_0x54d305--,_0x35846d&&_0x45caf9['push'](_0x5207b6));

}if(_0x54d305+=_0x4a1ddd,_0x264853&&_0x4a1ddd!==_0x54d305){
for(_0x544aae=0x0;
_0x18baa8=_0x3338c9[_0x544aae++];
)_0x18baa8(_0x45caf9,_0x291aaa,_0x3dbd94,_0x399502);
if(_0x35846d){
if(0x0<_0x54d305){
for(;
_0x4a1ddd--;
)_0x45caf9[_0x4a1ddd]||_0x291aaa[_0x4a1ddd]||(_0x291aaa[_0x4a1ddd]=_0x122f97['call'](_0x30a939));

}_0x291aaa=_0x363eae(_0x291aaa);

}_0xa59a16['apply'](_0x30a939,_0x291aaa),_0x458ae2&&!_0x35846d&&0x0<_0x291aaa['length']&&0x1<_0x54d305+_0x3338c9['length']&&_0x14b5a1['uniqueSort'](_0x30a939);

}return _0x458ae2&&(_0x591e98=_0x159444,_0x39634a=_0x4b62c1),_0x45caf9;

},_0xaa7831=_0x264853?_0x3480b5(_0xaa7831):_0xaa7831,_0xaa7831=_0x7147cc(_0x11778b,_0xaa7831);
_0xaa7831['selector']=_0x11778b;

}return _0xaa7831;

},_0x2beacf=_0x14b5a1['select']=function(_0x2bbbbe,_0x288642,_0x24caad,_0x485f35){
var _0xc4a34d,_0x27f9f1,_0x207028,_0x1e92f4,_0x5e82ba,_0x31179d='function'==typeof _0x2bbbbe&&_0x2bbbbe,_0x193420=!_0x485f35&&_0x56848c(_0x2bbbbe=_0x31179d['selector']||_0x2bbbbe);
if(_0x24caad=_0x24caad||[],0x1===_0x193420['length']){
if(_0x27f9f1=_0x193420[0x0]=_0x193420[0x0]['slice'](0x0),0x2<_0x27f9f1['length']&&'ID'===(_0x207028=_0x27f9f1[0x0])['type']&&0x9===_0x288642['nodeType']&&_0x4af0f2&&_0x539f0c['relative'][_0x27f9f1[0x1]['type']]){
if(_0x288642=(_0x539f0c['find']['ID'](_0x207028['matches'][0x0]['replace'](_0x93aa61,_0x5e07a3),_0x288642)||[])[0x0],!_0x288642)return _0x24caad;
_0x31179d&&(_0x288642=_0x288642['parentNode']),_0x2bbbbe=_0x2bbbbe['slice'](_0x27f9f1['shift']()['value']['length']);

}for(_0xc4a34d=_0x4980d5['needsContext']['test'](_0x2bbbbe)?0x0:_0x27f9f1['length'];
_0xc4a34d--&&!(_0x207028=_0x27f9f1[_0xc4a34d],_0x539f0c['relative'][_0x1e92f4=_0x207028['type']]);
)if((_0x5e82ba=_0x539f0c['find'][_0x1e92f4])&&(_0x485f35=_0x5e82ba(_0x207028['matches'][0x0]['replace'](_0x93aa61,_0x5e07a3),_0x3980cf['test'](_0x27f9f1[0x0]['type'])&&_0x10d17d(_0x288642['parentNode'])||_0x288642))){
if(_0x27f9f1['splice'](_0xc4a34d,0x1),_0x2bbbbe=_0x485f35['length']&&_0x440502(_0x27f9f1),!_0x2bbbbe)return _0xa59a16['apply'](_0x24caad,_0x485f35),_0x24caad;
break;

}
}return(_0x31179d||_0x2e9c9a(_0x2bbbbe,_0x193420))(_0x485f35,_0x288642,!_0x4af0f2,_0x24caad,!_0x288642||_0x3980cf['test'](_0x2bbbbe)&&_0x10d17d(_0x288642['parentNode'])||_0x288642),_0x24caad;

},_0x3e46de['sortStable']=_0x2193b9['split']('')['sort'](_0x344e2b)['join']('')===_0x2193b9,_0x3e46de['detectDuplicates']=!!_0x5094c9,_0x16ee6c(),_0x3e46de['sortDetached']=_0x22c00f(function(_0x42c355){
return 0x1&_0x42c355['compareDocumentPosition'](_0x574b4e['createElement']('fieldset'));

}),_0x22c00f(function(_0x374f0a){
return _0x374f0a['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x374f0a['firstChild']['getAttribute']('href');

})||_0x39c7d9('type|href|height|width',function(_0x309962,_0x3ea226,_0x10ba9a){
if(!_0x10ba9a)return _0x309962['getAttribute'](_0x3ea226,'type'===_0x3ea226['toLowerCase']()?0x1:0x2);

}),_0x3e46de['attributes']&&_0x22c00f(function(_0x3a4a1c){
return _0x3a4a1c['innerHTML']='<input/>',_0x3a4a1c['firstChild']['setAttribute']('value',''),''===_0x3a4a1c['firstChild']['getAttribute']('value');

})||_0x39c7d9('value',function(_0x30f5c4,_0x5dcfe2,_0x4d7143){
if(!_0x4d7143&&'input'===_0x30f5c4['nodeName']['toLowerCase']())return _0x30f5c4['defaultValue'];

}),_0x22c00f(function(_0x58023b){
return null==_0x58023b['getAttribute']('disabled');

})||_0x39c7d9('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x1950c4,_0x438078,_0x368b24){
var _0x1523bd;
if(!_0x368b24)return!0x0===_0x1950c4[_0x438078]?_0x438078['toLowerCase']():(_0x1523bd=_0x1950c4['getAttributeNode'](_0x438078))&&_0x1523bd['specified']?_0x1523bd['value']:null;

}),_0x14b5a1),_0x2b9bca['find']=_0xe25d4,_0x2b9bca['expr']=_0xe25d4['selectors'],_0x2b9bca['expr'][':']=_0x2b9bca['expr']['pseudos'],_0x2b9bca['uniqueSort']=_0x2b9bca['unique']=_0xe25d4['uniqueSort'],_0x2b9bca['text']=_0xe25d4['getText'],_0x2b9bca['isXMLDoc']=_0xe25d4['isXML'],_0x2b9bca['contains']=_0xe25d4['contains'],_0x2b9bca['escapeSelector']=_0xe25d4['escape'];
var _0x2be735=function(_0x30a30d,_0x203f37,_0x27f3ee){
for(var _0x102a42=[],_0x116660=void 0x0!==_0x27f3ee;
(_0x30a30d=_0x30a30d[_0x203f37])&&0x9!==_0x30a30d['nodeType'];
)if(0x1===_0x30a30d['nodeType']){
if(_0x116660&&_0x2b9bca(_0x30a30d)['is'](_0x27f3ee))break;
_0x102a42['push'](_0x30a30d);

}return _0x102a42;

},_0x502d20=function(_0x297d5d,_0x256d11){
for(var _0x3c3c71=[];
_0x297d5d;
_0x297d5d=_0x297d5d['nextSibling'])0x1===_0x297d5d['nodeType']&&_0x297d5d!==_0x256d11&&_0x3c3c71['push'](_0x297d5d);
return _0x3c3c71;

},_0x582dfc=_0x2b9bca['expr']['match']['needsContext'],_0xd74c47=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x131e74=/^.[^:#\[\.,]*$/;
_0x2b9bca['filter']=function(_0x38c82a,_0x1bbaca,_0x6bc3a9){
var _0x581682=_0x1bbaca[0x0];
return _0x6bc3a9&&(_0x38c82a=':not('+_0x38c82a+')'),0x1===_0x1bbaca['length']&&0x1===_0x581682['nodeType']?_0x2b9bca['find']['matchesSelector'](_0x581682,_0x38c82a)?[_0x581682]:[]:_0x2b9bca['find']['matches'](_0x38c82a,_0x2b9bca['grep'](_0x1bbaca,function(_0x33ecd4){
return 0x1===_0x33ecd4['nodeType'];

}));

},_0x2b9bca['fn']['extend']({
'find':function(_0x1ced8c){
var _0x3e607b,_0x5eaef9,_0x5ad046=this['length'],_0x278c32=this;
if('string'!=typeof _0x1ced8c)return this['pushStack'](_0x2b9bca(_0x1ced8c)['filter'](function(){
for(_0x3e607b=0x0;
_0x3e607b<_0x5ad046;
_0x3e607b++)if(_0x2b9bca['contains'](_0x278c32[_0x3e607b],this))return!0x0;

}));
_0x5eaef9=this['pushStack']([]);
for(_0x3e607b=0x0;
_0x3e607b<_0x5ad046;
_0x3e607b++)_0x2b9bca['find'](_0x1ced8c,_0x278c32[_0x3e607b],_0x5eaef9);
return 0x1<_0x5ad046?_0x2b9bca['uniqueSort'](_0x5eaef9):_0x5eaef9;

},'filter':function(_0xafcc5f){
return this['pushStack'](_0x15c547(this,_0xafcc5f||[],!0x1));

},'not':function(_0x46b523){
return this['pushStack'](_0x15c547(this,_0x46b523||[],!0x0));

},'is':function(_0x365222){
return!!_0x15c547(this,'string'==typeof _0x365222&&_0x582dfc['test'](_0x365222)?_0x2b9bca(_0x365222):_0x365222||[],!0x1)['length'];

}
});
var _0x1116f0,_0x201f6c=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x2b9bca['fn']['init']=function(_0x2eb954,_0x30087b,_0x4d8a93){
var _0x1e7faa,_0x4c67c1;
if(!_0x2eb954)return this;
if(_0x4d8a93=_0x4d8a93||_0x1116f0,'string'==typeof _0x2eb954){
if(_0x1e7faa='<'===_0x2eb954[0x0]&&'>'===_0x2eb954[_0x2eb954['length']-0x1]&&0x3<=_0x2eb954['length']?[null,_0x2eb954,null]:_0x201f6c['exec'](_0x2eb954),!_0x1e7faa||!_0x1e7faa[0x1]&&_0x30087b)return!_0x30087b||_0x30087b['jquery']?(_0x30087b||_0x4d8a93)['find'](_0x2eb954):this['constructor'](_0x30087b)['find'](_0x2eb954);
if(_0x1e7faa[0x1]){
if(_0x30087b=_0x30087b instanceof _0x2b9bca?_0x30087b[0x0]:_0x30087b,_0x2b9bca['merge'](this,_0x2b9bca['parseHTML'](_0x1e7faa[0x1],_0x30087b&&_0x30087b['nodeType']?_0x30087b['ownerDocument']||_0x30087b:_0x396cc9,!0x0)),_0xd74c47['test'](_0x1e7faa[0x1])&&_0x2b9bca['isPlainObject'](_0x30087b)){
for(_0x1e7faa in _0x30087b)_0x2b9bca['isFunction'](this[_0x1e7faa])?this[_0x1e7faa](_0x30087b[_0x1e7faa]):this['attr'](_0x1e7faa,_0x30087b[_0x1e7faa]);

}return this;

}return _0x4c67c1=_0x396cc9['getElementById'](_0x1e7faa[0x2]),_0x4c67c1&&(this[0x0]=_0x4c67c1,this['length']=0x1),this;

}return _0x2eb954['nodeType']?(this[0x0]=_0x2eb954,this['length']=0x1,this):_0x2b9bca['isFunction'](_0x2eb954)?void 0x0!==_0x4d8a93['ready']?_0x4d8a93['ready'](_0x2eb954):_0x2eb954(_0x2b9bca):_0x2b9bca['makeArray'](_0x2eb954,this);

})['prototype']=_0x2b9bca['fn'],_0x1116f0=_0x2b9bca(_0x396cc9);
var _0x2e08c5=/^(?:parents|prev(?:Until|All))/,_0xbd1dea={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x2b9bca['fn']['extend']({
'has':function(_0x4d239d){
var _0x5be8c9=_0x2b9bca(_0x4d239d,this),_0x20d99d=_0x5be8c9['length'];
return this['filter'](function(){
for(var _0x8f2b4d=0x0;
_0x8f2b4d<_0x20d99d;
_0x8f2b4d++)if(_0x2b9bca['contains'](this,_0x5be8c9[_0x8f2b4d]))return!0x0;

});

},'closest':function(_0x2492f2,_0xf0a813){
var _0x3471af,_0x2a8e94=0x0,_0x4eca5d=this['length'],_0x2c0ea1=[],_0x26b9bd='string'!=typeof _0x2492f2&&_0x2b9bca(_0x2492f2);
if(!_0x582dfc['test'](_0x2492f2)){
for(;
_0x2a8e94<_0x4eca5d;
_0x2a8e94++)for(_0x3471af=this[_0x2a8e94];
_0x3471af&&_0x3471af!==_0xf0a813;
_0x3471af=_0x3471af['parentNode'])if(0xb>_0x3471af['nodeType']&&(_0x26b9bd?-0x1<_0x26b9bd['index'](_0x3471af):0x1===_0x3471af['nodeType']&&_0x2b9bca['find']['matchesSelector'](_0x3471af,_0x2492f2))){
_0x2c0ea1['push'](_0x3471af);
break;

}
}return this['pushStack'](0x1<_0x2c0ea1['length']?_0x2b9bca['uniqueSort'](_0x2c0ea1):_0x2c0ea1);

},'index':function(_0x5430d0){
return _0x5430d0?'string'==typeof _0x5430d0?_0x419110['call'](_0x2b9bca(_0x5430d0),this[0x0]):_0x419110['call'](this,_0x5430d0['jquery']?_0x5430d0[0x0]:_0x5430d0):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x142d3c,_0x2ee6c3){
return this['pushStack'](_0x2b9bca['uniqueSort'](_0x2b9bca['merge'](this['get'](),_0x2b9bca(_0x142d3c,_0x2ee6c3))));

},'addBack':function(_0x2e9697){
return this['add'](null==_0x2e9697?this['prevObject']:this['prevObject']['filter'](_0x2e9697));

}
}),_0x2b9bca['each']({
'parent':function(_0x4ce8a0){
return(_0x4ce8a0=_0x4ce8a0['parentNode'])&&0xb!==_0x4ce8a0['nodeType']?_0x4ce8a0:null;

},'parents':function(_0x3ec113){
return _0x2be735(_0x3ec113,'parentNode');

},'parentsUntil':function(_0x9475ec,_0x1065a0,_0x22de8b){
return _0x2be735(_0x9475ec,'parentNode',_0x22de8b);

},'next':function(_0x14375b){
return _0x59b4b3(_0x14375b,'nextSibling');

},'prev':function(_0x1830df){
return _0x59b4b3(_0x1830df,'previousSibling');

},'nextAll':function(_0x35e595){
return _0x2be735(_0x35e595,'nextSibling');

},'prevAll':function(_0x108c55){
return _0x2be735(_0x108c55,'previousSibling');

},'nextUntil':function(_0xb82297,_0x8ee0f6,_0x5ce247){
return _0x2be735(_0xb82297,'nextSibling',_0x5ce247);

},'prevUntil':function(_0x2071b6,_0x35f77d,_0x37bd63){
return _0x2be735(_0x2071b6,'previousSibling',_0x37bd63);

},'siblings':function(_0x4bfe4a){
return _0x502d20((_0x4bfe4a['parentNode']||{

})['firstChild'],_0x4bfe4a);

},'children':function(_0xf8fa55){
return _0x502d20(_0xf8fa55['firstChild']);

},'contents':function(_0x339eca){
return _0xebd0c(_0x339eca,'iframe')?_0x339eca['contentDocument']:(_0xebd0c(_0x339eca,'template')&&(_0x339eca=_0x339eca['content']||_0x339eca),_0x2b9bca['merge']([],_0x339eca['childNodes']));

}
},function(_0x7e1317,_0x157952){
_0x2b9bca['fn'][_0x7e1317]=function(_0x31611f,_0x1396ff){
var _0xc4d363=_0x2b9bca['map'](this,_0x157952,_0x31611f);
return'Until'!==_0x7e1317['slice'](-0x5)&&(_0x1396ff=_0x31611f),_0x1396ff&&'string'==typeof _0x1396ff&&(_0xc4d363=_0x2b9bca['filter'](_0x1396ff,_0xc4d363)),0x1<this['length']&&(_0xbd1dea[_0x7e1317]||_0x2b9bca['uniqueSort'](_0xc4d363),_0x2e08c5['test'](_0x7e1317)&&_0xc4d363['reverse']()),this['pushStack'](_0xc4d363);

};

});
var _0x146d4f=/[^\x20\t\r\n\f]+/g;
_0x2b9bca['Callbacks']=function(_0x6e914d){
var _0x3cc2b3;
if('string'==typeof _0x6e914d){
var _0x57b985={

};
_0x3cc2b3=(_0x2b9bca['each'](_0x6e914d['match'](_0x146d4f)||[],function(_0x2804b6,_0x271669){
_0x57b985[_0x271669]=!0x0;

}),_0x57b985);

}else _0x3cc2b3=_0x2b9bca['extend']({

},_0x6e914d);
_0x6e914d=_0x3cc2b3;
var _0x5acccf,_0x3749cf,_0x4ae837,_0x5d48b6,_0x2cfcfc=[],_0x1833dc=[],_0x1b60c2=-0x1,_0x53242f=function(){
_0x5d48b6=_0x5d48b6||_0x6e914d['once'];
for(_0x4ae837=_0x5acccf=!0x0;
_0x1833dc['length'];
_0x1b60c2=-0x1)for(_0x3749cf=_0x1833dc['shift']();
++_0x1b60c2<_0x2cfcfc['length'];
)!0x1===_0x2cfcfc[_0x1b60c2]['apply'](_0x3749cf[0x0],_0x3749cf[0x1])&&_0x6e914d['stopOnFalse']&&(_0x1b60c2=_0x2cfcfc['length'],_0x3749cf=!0x1);
_0x6e914d['memory']||(_0x3749cf=!0x1),_0x5acccf=!0x1,_0x5d48b6&&(_0x2cfcfc=_0x3749cf?[]:'');

},_0x27b759={
'add':function(){
return _0x2cfcfc&&(_0x3749cf&&!_0x5acccf&&(_0x1b60c2=_0x2cfcfc['length']-0x1,_0x1833dc['push'](_0x3749cf)),function _0x17a75f(_0x3bde60){
_0x2b9bca['each'](_0x3bde60,function(_0x431f28,_0x390f3a){
_0x2b9bca['isFunction'](_0x390f3a)?_0x6e914d['unique']&&_0x27b759['has'](_0x390f3a)||_0x2cfcfc['push'](_0x390f3a):_0x390f3a&&_0x390f3a['length']&&'string'!==_0x2b9bca['type'](_0x390f3a)&&_0x17a75f(_0x390f3a);

});

}(arguments),_0x3749cf&&!_0x5acccf&&_0x53242f()),this;

},'remove':function(){
return _0x2b9bca['each'](arguments,function(_0x173b3a,_0x10a41e){
for(var _0x3748c2;
-0x1<(_0x3748c2=_0x2b9bca['inArray'](_0x10a41e,_0x2cfcfc,_0x3748c2));
)_0x2cfcfc['splice'](_0x3748c2,0x1),_0x3748c2<=_0x1b60c2&&_0x1b60c2--;

}),this;

},'has':function(_0x5d54d5){
return _0x5d54d5?-0x1<_0x2b9bca['inArray'](_0x5d54d5,_0x2cfcfc):0x0<_0x2cfcfc['length'];

},'empty':function(){
return _0x2cfcfc&&(_0x2cfcfc=[]),this;

},'disable':function(){
return _0x5d48b6=_0x1833dc=[],_0x2cfcfc=_0x3749cf='',this;

},'disabled':function(){
return!_0x2cfcfc;

},'lock':function(){
return _0x5d48b6=_0x1833dc=[],_0x3749cf||_0x5acccf||(_0x2cfcfc=_0x3749cf=''),this;

},'locked':function(){
return!!_0x5d48b6;

},'fireWith':function(_0x15a060,_0x25be70){
return _0x5d48b6||(_0x25be70=_0x25be70||[],_0x25be70=[_0x15a060,_0x25be70['slice']?_0x25be70['slice']():_0x25be70],_0x1833dc['push'](_0x25be70),_0x5acccf||_0x53242f()),this;

},'fire':function(){
return _0x27b759['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x4ae837;

}
};
return _0x27b759;

},_0x2b9bca['extend']({
'Deferred':function(_0x34bfe8){
var _0x18f741=[['notify','progress',_0x2b9bca['Callbacks']('memory'),_0x2b9bca['Callbacks']('memory'),0x2],['resolve','done',_0x2b9bca['Callbacks']('once\x20memory'),_0x2b9bca['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x2b9bca['Callbacks']('once\x20memory'),_0x2b9bca['Callbacks']('once\x20memory'),0x1,'rejected']],_0x27e671='pending',_0x42de43={
'state':function(){
return _0x27e671;

},'always':function(){
return _0x5c45ca['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x135c2d){
return _0x42de43['then'](null,_0x135c2d);

},'pipe':function(){
var _0x25f41e=arguments;
return _0x2b9bca['Deferred'](function(_0x5eb828){
_0x2b9bca['each'](_0x18f741,function(_0x5bd610,_0x55b10a){
var _0x405849=_0x2b9bca['isFunction'](_0x25f41e[_0x55b10a[0x4]])&&_0x25f41e[_0x55b10a[0x4]];
_0x5c45ca[_0x55b10a[0x1]](function(){
var _0x36fb4e=_0x405849&&_0x405849['apply'](this,arguments);
_0x36fb4e&&_0x2b9bca['isFunction'](_0x36fb4e['promise'])?_0x36fb4e['promise']()['progress'](_0x5eb828['notify'])['done'](_0x5eb828['resolve'])['fail'](_0x5eb828['reject']):_0x5eb828[_0x55b10a[0x0]+'With'](this,_0x405849?[_0x36fb4e]:arguments);

});

}),_0x25f41e=null;

})['promise']();

},'then':function(_0x299bf2,_0x26d442,_0x56f808){
function _0xc55b82(_0x323208,_0x4a464e,_0x4e6751,_0x5d9fd0){
return function(){
var _0x443035=this,_0xd69c80=arguments,_0x5b1f37=function(){
var _0xa831da,_0x4f186e;
if(!(_0x323208<_0x430e76)){
if(_0xa831da=_0x4e6751['apply'](_0x443035,_0xd69c80),_0xa831da===_0x4a464e['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4f186e=_0xa831da&&('object'==typeof _0xa831da||'function'==typeof _0xa831da)&&_0xa831da['then'],_0x2b9bca['isFunction'](_0x4f186e)?_0x5d9fd0?_0x4f186e['call'](_0xa831da,_0xc55b82(_0x430e76,_0x4a464e,_0x35b8b0,_0x5d9fd0),_0xc55b82(_0x430e76,_0x4a464e,_0x5314bb,_0x5d9fd0)):(_0x430e76++,_0x4f186e['call'](_0xa831da,_0xc55b82(_0x430e76,_0x4a464e,_0x35b8b0,_0x5d9fd0),_0xc55b82(_0x430e76,_0x4a464e,_0x5314bb,_0x5d9fd0),_0xc55b82(_0x430e76,_0x4a464e,_0x35b8b0,_0x4a464e['notifyWith']))):(_0x4e6751!==_0x35b8b0&&(_0x443035=void 0x0,_0xd69c80=[_0xa831da]),(_0x5d9fd0||_0x4a464e['resolveWith'])(_0x443035,_0xd69c80));

}
},_0x2e9807=_0x5d9fd0?_0x5b1f37:function(){
try{
_0x5b1f37();

}catch(_0x4b374e){
_0x2b9bca['Deferred']['exceptionHook']&&_0x2b9bca['Deferred']['exceptionHook'](_0x4b374e,_0x2e9807['stackTrace']),_0x323208+0x1>=_0x430e76&&(_0x4e6751!==_0x5314bb&&(_0x443035=void 0x0,_0xd69c80=[_0x4b374e]),_0x4a464e['rejectWith'](_0x443035,_0xd69c80));

}
};
_0x323208?_0x2e9807():(_0x2b9bca['Deferred']['getStackHook']&&(_0x2e9807['stackTrace']=_0x2b9bca['Deferred']['getStackHook']()),_0xf5fed9['setTimeout'](_0x2e9807));

};

}var _0x430e76=0x0;
return _0x2b9bca['Deferred'](function(_0x22ff36){
_0x18f741[0x0][0x3]['add'](_0xc55b82(0x0,_0x22ff36,_0x2b9bca['isFunction'](_0x56f808)?_0x56f808:_0x35b8b0,_0x22ff36['notifyWith'])),_0x18f741[0x1][0x3]['add'](_0xc55b82(0x0,_0x22ff36,_0x2b9bca['isFunction'](_0x299bf2)?_0x299bf2:_0x35b8b0)),_0x18f741[0x2][0x3]['add'](_0xc55b82(0x0,_0x22ff36,_0x2b9bca['isFunction'](_0x26d442)?_0x26d442:_0x5314bb));

})['promise']();

},'promise':function(_0x4414f9){
return null!=_0x4414f9?_0x2b9bca['extend'](_0x4414f9,_0x42de43):_0x42de43;

}
},_0x5c45ca={

};
return _0x2b9bca['each'](_0x18f741,function(_0x563f3c,_0x5d9342){
var _0x38134a=_0x5d9342[0x2],_0x1c86f1=_0x5d9342[0x5];
_0x42de43[_0x5d9342[0x1]]=_0x38134a['add'],_0x1c86f1&&_0x38134a['add'](function(){
_0x27e671=_0x1c86f1;

},_0x18f741[0x3-_0x563f3c][0x2]['disable'],_0x18f741[0x0][0x2]['lock']),_0x38134a['add'](_0x5d9342[0x3]['fire']),_0x5c45ca[_0x5d9342[0x0]]=function(){
return _0x5c45ca[_0x5d9342[0x0]+'With'](this===_0x5c45ca?void 0x0:this,arguments),this;

},_0x5c45ca[_0x5d9342[0x0]+'With']=_0x38134a['fireWith'];

}),_0x42de43['promise'](_0x5c45ca),_0x34bfe8&&_0x34bfe8['call'](_0x5c45ca,_0x5c45ca),_0x5c45ca;

},'when':function(_0x5d93c5){
var _0x47bc4d=arguments['length'],_0x1d4d50=_0x47bc4d,_0x4aeec3=Array(_0x1d4d50),_0x2543dc=_0x26fbb6['call'](arguments),_0x2aacc5=_0x2b9bca['Deferred'](),_0x39b678=function(_0x455c0c){
return function(_0x5300c3){
_0x4aeec3[_0x455c0c]=this,_0x2543dc[_0x455c0c]=0x1<arguments['length']?_0x26fbb6['call'](arguments):_0x5300c3,--_0x47bc4d||_0x2aacc5['resolveWith'](_0x4aeec3,_0x2543dc);

};

};
if(0x1>=_0x47bc4d&&(_0x315972(_0x5d93c5,_0x2aacc5['done'](_0x39b678(_0x1d4d50))['resolve'],_0x2aacc5['reject'],!_0x47bc4d),'pending'===_0x2aacc5['state']()||_0x2b9bca['isFunction'](_0x2543dc[_0x1d4d50]&&_0x2543dc[_0x1d4d50]['then'])))return _0x2aacc5['then']();
for(;
_0x1d4d50--;
)_0x315972(_0x2543dc[_0x1d4d50],_0x39b678(_0x1d4d50),_0x2aacc5['reject']);
return _0x2aacc5['promise']();

}
});
var _0x3c819e=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x2b9bca['Deferred']['exceptionHook']=function(_0x5aa1fd,_0x171058){
_0xf5fed9['console']&&_0xf5fed9['console']['warn']&&_0x5aa1fd&&_0x3c819e['test'](_0x5aa1fd['name'])&&_0xf5fed9['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5aa1fd['message'],_0x5aa1fd['stack'],_0x171058);

},_0x2b9bca['readyException']=function(_0xcddfa6){
_0xf5fed9['setTimeout'](function(){
throw _0xcddfa6;

});

};
var _0x2d6b56=_0x2b9bca['Deferred']();
_0x2b9bca['fn']['ready']=function(_0xdbfff5){
return _0x2d6b56['then'](_0xdbfff5)['catch'](function(_0x1bad54){
_0x2b9bca['readyException'](_0x1bad54);

}),this;

},_0x2b9bca['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x33278b){
(!0x0===_0x33278b?--_0x2b9bca['readyWait']:_0x2b9bca['isReady'])||(_0x2b9bca['isReady']=!0x0,!0x0!==_0x33278b&&0x0<--_0x2b9bca['readyWait']||_0x2d6b56['resolveWith'](_0x396cc9,[_0x2b9bca]));

}
}),_0x2b9bca['ready']['then']=_0x2d6b56['then'],'complete'===_0x396cc9['readyState']||'loading'!==_0x396cc9['readyState']&&!_0x396cc9['documentElement']['doScroll']?_0xf5fed9['setTimeout'](_0x2b9bca['ready']):(_0x396cc9['addEventListener']('DOMContentLoaded',_0x1060c9),_0xf5fed9['addEventListener']('load',_0x1060c9));
var _0x5dd554=function(_0x4a404d,_0x33b9ba,_0x9064ed,_0x470c64,_0x157571,_0x109115,_0x1ec5ad){
var _0x4bff21=0x0,_0x3238a4=_0x4a404d['length'],_0x523edf=null==_0x9064ed;
if('object'===_0x2b9bca['type'](_0x9064ed)){
for(_0x4bff21 in(_0x157571=!0x0,_0x9064ed))_0x5dd554(_0x4a404d,_0x33b9ba,_0x4bff21,_0x9064ed[_0x4bff21],!0x0,_0x109115,_0x1ec5ad);

}else{
if(void 0x0!==_0x470c64&&(_0x157571=!0x0,_0x2b9bca['isFunction'](_0x470c64)||(_0x1ec5ad=!0x0),_0x523edf&&(_0x1ec5ad?(_0x33b9ba['call'](_0x4a404d,_0x470c64),_0x33b9ba=null):(_0x523edf=_0x33b9ba,_0x33b9ba=function(_0x81505e,_0x517c52,_0x509eae){
return _0x523edf['call'](_0x2b9bca(_0x81505e),_0x509eae);

})),_0x33b9ba)){
for(;
_0x4bff21<_0x3238a4;
_0x4bff21++)_0x33b9ba(_0x4a404d[_0x4bff21],_0x9064ed,_0x1ec5ad?_0x470c64:_0x470c64['call'](_0x4a404d[_0x4bff21],_0x4bff21,_0x33b9ba(_0x4a404d[_0x4bff21],_0x9064ed)));

}
}return _0x157571?_0x4a404d:_0x523edf?_0x33b9ba['call'](_0x4a404d):_0x3238a4?_0x33b9ba(_0x4a404d[0x0],_0x9064ed):_0x109115;

},_0x26dafb=function(_0x4cbbf8){
return 0x1===_0x4cbbf8['nodeType']||0x9===_0x4cbbf8['nodeType']||!+_0x4cbbf8['nodeType'];

};
_0x3298d8['uid']=0x1,_0x3298d8['prototype']={
'cache':function(_0x1a7361){
var _0x3f8caa=_0x1a7361[this['expando']];
return _0x3f8caa||(_0x3f8caa={

},_0x26dafb(_0x1a7361)&&(_0x1a7361['nodeType']?_0x1a7361[this['expando']]=_0x3f8caa:Object['defineProperty'](_0x1a7361,this['expando'],{
'value':_0x3f8caa,'configurable':!0x0
}))),_0x3f8caa;

},'set':function(_0x20f80f,_0x204bec,_0x51ed56){
var _0x8ef68c;
_0x20f80f=this['cache'](_0x20f80f);
if('string'==typeof _0x204bec)_0x20f80f[_0x2b9bca['camelCase'](_0x204bec)]=_0x51ed56;
else{
for(_0x8ef68c in _0x204bec)_0x20f80f[_0x2b9bca['camelCase'](_0x8ef68c)]=_0x204bec[_0x8ef68c];

}return _0x20f80f;

},'get':function(_0x37dd88,_0x4abeb6){
return void 0x0===_0x4abeb6?this['cache'](_0x37dd88):_0x37dd88[this['expando']]&&_0x37dd88[this['expando']][_0x2b9bca['camelCase'](_0x4abeb6)];

},'access':function(_0x2faecf,_0x396c61,_0x4ba1d0){
return void 0x0===_0x396c61||_0x396c61&&'string'==typeof _0x396c61&&void 0x0===_0x4ba1d0?this['get'](_0x2faecf,_0x396c61):(this['set'](_0x2faecf,_0x396c61,_0x4ba1d0),void 0x0!==_0x4ba1d0?_0x4ba1d0:_0x396c61);

},'remove':function(_0x2ab68f,_0x5311ff){
var _0x226351,_0x3bd922=_0x2ab68f[this['expando']];
if(void 0x0!==_0x3bd922){
if(void 0x0!==_0x5311ff){
Array['isArray'](_0x5311ff)?_0x5311ff=_0x5311ff['map'](_0x2b9bca['camelCase']):(_0x5311ff=_0x2b9bca['camelCase'](_0x5311ff),_0x5311ff=_0x5311ff in _0x3bd922?[_0x5311ff]:_0x5311ff['match'](_0x146d4f)||[]);
for(_0x226351=_0x5311ff['length'];
_0x226351--;
)delete _0x3bd922[_0x5311ff[_0x226351]];

}(void 0x0===_0x5311ff||_0x2b9bca['isEmptyObject'](_0x3bd922))&&(_0x2ab68f['nodeType']?_0x2ab68f[this['expando']]=void 0x0:delete _0x2ab68f[this['expando']]);

}
},'hasData':function(_0x141607){
return _0x141607=_0x141607[this['expando']],void 0x0!==_0x141607&&!_0x2b9bca['isEmptyObject'](_0x141607);

}
};
var _0xbadd5f=new _0x3298d8(),_0x2526f9=new _0x3298d8(),_0x1d7108=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x55be1c=/[A-Z]/g;
_0x2b9bca['extend']({
'hasData':function(_0x15488d){
return _0x2526f9['hasData'](_0x15488d)||_0xbadd5f['hasData'](_0x15488d);

},'data':function(_0x380f8d,_0x1247dd,_0x3ae408){
return _0x2526f9['access'](_0x380f8d,_0x1247dd,_0x3ae408);

},'removeData':function(_0x1112ce,_0x5d76db){
_0x2526f9['remove'](_0x1112ce,_0x5d76db);

},'_data':function(_0x2a8ef2,_0x2aab0c,_0xc5deea){
return _0xbadd5f['access'](_0x2a8ef2,_0x2aab0c,_0xc5deea);

},'_removeData':function(_0x557f51,_0x492439){
_0xbadd5f['remove'](_0x557f51,_0x492439);

}
}),_0x2b9bca['fn']['extend']({
'data':function(_0x17a781,_0x40f196){
var _0x449597,_0x52236e,_0x4eba49,_0x356b37=this[0x0],_0x3461a9=_0x356b37&&_0x356b37['attributes'];
if(void 0x0===_0x17a781){
if(this['length']&&(_0x4eba49=_0x2526f9['get'](_0x356b37),0x1===_0x356b37['nodeType']&&!_0xbadd5f['get'](_0x356b37,'hasDataAttrs'))){
for(_0x449597=_0x3461a9['length'];
_0x449597--;
)_0x3461a9[_0x449597]&&(_0x52236e=_0x3461a9[_0x449597]['name'],0x0===_0x52236e['indexOf']('data-')&&(_0x52236e=_0x2b9bca['camelCase'](_0x52236e['slice'](0x5)),_0x390e5c(_0x356b37,_0x52236e,_0x4eba49[_0x52236e])));
_0xbadd5f['set'](_0x356b37,'hasDataAttrs',!0x0);

}return _0x4eba49;

}return'object'==typeof _0x17a781?this['each'](function(){
_0x2526f9['set'](this,_0x17a781);

}):_0x5dd554(this,function(_0x3b25a7){
var _0x38db6e;
if(_0x356b37&&void 0x0===_0x3b25a7){
if((_0x38db6e=_0x2526f9['get'](_0x356b37,_0x17a781),void 0x0!==_0x38db6e)||(_0x38db6e=_0x390e5c(_0x356b37,_0x17a781),void 0x0!==_0x38db6e))return _0x38db6e;

}else this['each'](function(){
_0x2526f9['set'](this,_0x17a781,_0x3b25a7);

});

},null,_0x40f196,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x2926ef){
return this['each'](function(){
_0x2526f9['remove'](this,_0x2926ef);

});

}
}),_0x2b9bca['extend']({
'queue':function(_0xc096e3,_0x65d03c,_0x554db7){
var _0x4c515c;
if(_0xc096e3)return _0x65d03c=(_0x65d03c||'fx')+'queue',_0x4c515c=_0xbadd5f['get'](_0xc096e3,_0x65d03c),_0x554db7&&(!_0x4c515c||Array['isArray'](_0x554db7)?_0x4c515c=_0xbadd5f['access'](_0xc096e3,_0x65d03c,_0x2b9bca['makeArray'](_0x554db7)):_0x4c515c['push'](_0x554db7)),_0x4c515c||[];

},'dequeue':function(_0x270b8d,_0x4e0a86){
_0x4e0a86=_0x4e0a86||'fx';
var _0x2b837b=_0x2b9bca['queue'](_0x270b8d,_0x4e0a86),_0x1dc1f5=_0x2b837b['length'],_0x39dd8a=_0x2b837b['shift'](),_0x40ff9c=_0x2b9bca['_queueHooks'](_0x270b8d,_0x4e0a86),_0x435448=function(){
_0x2b9bca['dequeue'](_0x270b8d,_0x4e0a86);

};
'inprogress'===_0x39dd8a&&(_0x39dd8a=_0x2b837b['shift'](),_0x1dc1f5--),_0x39dd8a&&('fx'===_0x4e0a86&&_0x2b837b['unshift']('inprogress'),delete _0x40ff9c['stop'],_0x39dd8a['call'](_0x270b8d,_0x435448,_0x40ff9c)),!_0x1dc1f5&&_0x40ff9c&&_0x40ff9c['empty']['fire']();

},'_queueHooks':function(_0x338bf8,_0x756505){
var _0x1f0dfd=_0x756505+'queueHooks';
return _0xbadd5f['get'](_0x338bf8,_0x1f0dfd)||_0xbadd5f['access'](_0x338bf8,_0x1f0dfd,{
'empty':_0x2b9bca['Callbacks']('once\x20memory')['add'](function(){
_0xbadd5f['remove'](_0x338bf8,[_0x756505+'queue',_0x1f0dfd]);

})
});

}
}),_0x2b9bca['fn']['extend']({
'queue':function(_0x302a2b,_0xf65d9b){
var _0x32257f=0x2;
return'string'!=typeof _0x302a2b&&(_0xf65d9b=_0x302a2b,_0x302a2b='fx',_0x32257f--),arguments['length']<_0x32257f?_0x2b9bca['queue'](this[0x0],_0x302a2b):void 0x0===_0xf65d9b?this:this['each'](function(){
var _0x3a00c4=_0x2b9bca['queue'](this,_0x302a2b,_0xf65d9b);
_0x2b9bca['_queueHooks'](this,_0x302a2b),'fx'===_0x302a2b&&'inprogress'!==_0x3a00c4[0x0]&&_0x2b9bca['dequeue'](this,_0x302a2b);

});

},'dequeue':function(_0x5c929f){
return this['each'](function(){
_0x2b9bca['dequeue'](this,_0x5c929f);

});

},'clearQueue':function(_0x28ad69){
return this['queue'](_0x28ad69||'fx',[]);

},'promise':function(_0x42e71b,_0x32a709){
var _0x36f730,_0x11e5dc=0x1,_0x590b26=_0x2b9bca['Deferred'](),_0x43e837=this,_0x47f1e2=this['length'],_0x2e15da=function(){
--_0x11e5dc||_0x590b26['resolveWith'](_0x43e837,[_0x43e837]);

};
'string'!=typeof _0x42e71b&&(_0x32a709=_0x42e71b,_0x42e71b=void 0x0);
for(_0x42e71b=_0x42e71b||'fx';
_0x47f1e2--;
)(_0x36f730=_0xbadd5f['get'](_0x43e837[_0x47f1e2],_0x42e71b+'queueHooks'))&&_0x36f730['empty']&&(_0x11e5dc++,_0x36f730['empty']['add'](_0x2e15da));
return _0x2e15da(),_0x590b26['promise'](_0x32a709);

}
});
var _0x5ab5e0=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x35fd5c=RegExp('^(?:([+-])=|)('+_0x5ab5e0+')([a-z%]*)$','i'),_0x467627=['Top','Right','Bottom','Left'],_0x3ba45d=function(_0x5282af,_0x40878f){
return _0x5282af=_0x40878f||_0x5282af,'none'===_0x5282af['style']['display']||''===_0x5282af['style']['display']&&_0x2b9bca['contains'](_0x5282af['ownerDocument'],_0x5282af)&&'none'===_0x2b9bca['css'](_0x5282af,'display');

},_0x2c85da=function(_0x556223,_0x5766b4,_0x1eb750,_0x3bd53f){
var _0xf8a162,_0x481a2f={

};
for(_0xf8a162 in _0x5766b4)_0x481a2f[_0xf8a162]=_0x556223['style'][_0xf8a162],_0x556223['style'][_0xf8a162]=_0x5766b4[_0xf8a162];
_0x1eb750=_0x1eb750['apply'](_0x556223,_0x3bd53f||[]);
for(_0xf8a162 in _0x5766b4)_0x556223['style'][_0xf8a162]=_0x481a2f[_0xf8a162];
return _0x1eb750;

},_0xce3896={

};
_0x2b9bca['fn']['extend']({
'show':function(){
return _0x5f1c03(this,!0x0);

},'hide':function(){
return _0x5f1c03(this);

},'toggle':function(_0x5a775e){
return'boolean'==typeof _0x5a775e?_0x5a775e?this['show']():this['hide']():this['each'](function(){
_0x3ba45d(this)?_0x2b9bca(this)['show']():_0x2b9bca(this)['hide']();

});

}
});
var _0x2eca62=/^(?:checkbox|radio)$/i,_0x1533ba=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x11016f=/^$|\/(?:java|ecma)script/i,_0x458f7f={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x458f7f['optgroup']=_0x458f7f['option'],_0x458f7f['tbody']=_0x458f7f['tfoot']=_0x458f7f['colgroup']=_0x458f7f['caption']=_0x458f7f['thead'],_0x458f7f['th']=_0x458f7f['td'];
var _0x146734=/<|&#?\w+;
/,_0x52b9ab=_0x396cc9['createDocumentFragment']()['appendChild'](_0x396cc9['createElement']('div')),_0x8bb501=_0x396cc9['createElement']('input');
_0x8bb501['setAttribute']('type','radio'),_0x8bb501['setAttribute']('checked','checked'),_0x8bb501['setAttribute']('name','t'),_0x52b9ab['appendChild'](_0x8bb501),_0x3a873c['checkClone']=_0x52b9ab['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x52b9ab['innerHTML']='<textarea>x</textarea>',_0x3a873c['noCloneChecked']=!!_0x52b9ab['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x3acfec=_0x396cc9['documentElement'],_0x3cf130=/^key/,_0xea8677=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x52e999=/^([^.]*)(?:\.(.+)|)/;
_0x2b9bca['event']={
'global':{

},'add':function(_0x2049b3,_0x5cd686,_0x5284d2,_0x2c2f16,_0x226043){
var _0x171353,_0x339be6,_0x6e8b58,_0x2ccb0f,_0x4610a1,_0x16cca9,_0x260253,_0x4b147b,_0x263904,_0x452edd;
if(_0x4610a1=_0xbadd5f['get'](_0x2049b3)){
_0x5284d2['handler']&&(_0x171353=_0x5284d2,_0x5284d2=_0x171353['handler'],_0x226043=_0x171353['selector']),_0x226043&&_0x2b9bca['find']['matchesSelector'](_0x3acfec,_0x226043),_0x5284d2['guid']||(_0x5284d2['guid']=_0x2b9bca['guid']++),(_0x2ccb0f=_0x4610a1['events'])||(_0x2ccb0f=_0x4610a1['events']={

}),(_0x339be6=_0x4610a1['handle'])||(_0x339be6=_0x4610a1['handle']=function(_0x3b8591){
return'undefined'!=typeof _0x2b9bca&&_0x2b9bca['event']['triggered']!==_0x3b8591['type']?_0x2b9bca['event']['dispatch']['apply'](_0x2049b3,arguments):void 0x0;

}),_0x5cd686=(_0x5cd686||'')['match'](_0x146d4f)||[''];
for(_0x4610a1=_0x5cd686['length'];
_0x4610a1--;
)_0x6e8b58=_0x52e999['exec'](_0x5cd686[_0x4610a1])||[],_0x263904=_0x452edd=_0x6e8b58[0x1],_0x6e8b58=(_0x6e8b58[0x2]||'')['split']('.')['sort'](),_0x263904&&(_0x260253=_0x2b9bca['event']['special'][_0x263904]||{

},_0x263904=(_0x226043?_0x260253['delegateType']:_0x260253['bindType'])||_0x263904,_0x260253=_0x2b9bca['event']['special'][_0x263904]||{

},_0x16cca9=_0x2b9bca['extend']({
'type':_0x263904,'origType':_0x452edd,'data':_0x2c2f16,'handler':_0x5284d2,'guid':_0x5284d2['guid'],'selector':_0x226043,'needsContext':_0x226043&&_0x2b9bca['expr']['match']['needsContext']['test'](_0x226043),'namespace':_0x6e8b58['join']('.')
},_0x171353),(_0x4b147b=_0x2ccb0f[_0x263904])||(_0x4b147b=_0x2ccb0f[_0x263904]=[],_0x4b147b['delegateCount']=0x0,_0x260253['setup']&&!0x1!==_0x260253['setup']['call'](_0x2049b3,_0x2c2f16,_0x6e8b58,_0x339be6)||_0x2049b3['addEventListener']&&_0x2049b3['addEventListener'](_0x263904,_0x339be6)),_0x260253['add']&&(_0x260253['add']['call'](_0x2049b3,_0x16cca9),_0x16cca9['handler']['guid']||(_0x16cca9['handler']['guid']=_0x5284d2['guid'])),_0x226043?_0x4b147b['splice'](_0x4b147b['delegateCount']++,0x0,_0x16cca9):_0x4b147b['push'](_0x16cca9),_0x2b9bca['event']['global'][_0x263904]=!0x0);

}
},'remove':function(_0x38ca85,_0x553a3d,_0x510872,_0x326652,_0xbb073d){
var _0x39ab58,_0x3251e2,_0x350b58,_0x15f608,_0x367825,_0x126053,_0x1c9406,_0x3c39d8,_0x1f23d1,_0x349c42,_0x165a2c,_0xf808bf=_0xbadd5f['hasData'](_0x38ca85)&&_0xbadd5f['get'](_0x38ca85);
if(_0xf808bf&&(_0x15f608=_0xf808bf['events'])){
_0x553a3d=(_0x553a3d||'')['match'](_0x146d4f)||[''];
for(_0x367825=_0x553a3d['length'];
_0x367825--;
)if(_0x350b58=_0x52e999['exec'](_0x553a3d[_0x367825])||[],_0x1f23d1=_0x165a2c=_0x350b58[0x1],_0x349c42=(_0x350b58[0x2]||'')['split']('.')['sort'](),_0x1f23d1){
_0x1c9406=_0x2b9bca['event']['special'][_0x1f23d1]||{

},_0x1f23d1=(_0x326652?_0x1c9406['delegateType']:_0x1c9406['bindType'])||_0x1f23d1,_0x3c39d8=_0x15f608[_0x1f23d1]||[],_0x350b58=_0x350b58[0x2]&&RegExp('(^|\x5c.)'+_0x349c42['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3251e2=_0x39ab58=_0x3c39d8['length'];
_0x39ab58--;
)_0x126053=_0x3c39d8[_0x39ab58],!_0xbb073d&&_0x165a2c!==_0x126053['origType']||_0x510872&&_0x510872['guid']!==_0x126053['guid']||_0x350b58&&!_0x350b58['test'](_0x126053['namespace'])||_0x326652&&_0x326652!==_0x126053['selector']&&('**'!==_0x326652||!_0x126053['selector'])||(_0x3c39d8['splice'](_0x39ab58,0x1),_0x126053['selector']&&_0x3c39d8['delegateCount']--,_0x1c9406['remove']&&_0x1c9406['remove']['call'](_0x38ca85,_0x126053));
_0x3251e2&&!_0x3c39d8['length']&&(_0x1c9406['teardown']&&!0x1!==_0x1c9406['teardown']['call'](_0x38ca85,_0x349c42,_0xf808bf['handle'])||_0x2b9bca['removeEvent'](_0x38ca85,_0x1f23d1,_0xf808bf['handle']),delete _0x15f608[_0x1f23d1]);

}else{
for(_0x1f23d1 in _0x15f608)_0x2b9bca['event']['remove'](_0x38ca85,_0x1f23d1+_0x553a3d[_0x367825],_0x510872,_0x326652,!0x0);

}_0x2b9bca['isEmptyObject'](_0x15f608)&&_0xbadd5f['remove'](_0x38ca85,'handle\x20events');

}
},'dispatch':function(_0x564cfd){
var _0x475146=_0x2b9bca['event']['fix'](_0x564cfd),_0x2d9486,_0x549124,_0x2b9e90,_0x1cac60,_0x4f3ad6,_0x1a459b,_0xa92230=Array(arguments['length']);
_0x549124=(_0xbadd5f['get'](this,'events')||{

})[_0x475146['type']]||[];
var _0x4a8f86=_0x2b9bca['event']['special'][_0x475146['type']]||{

};
_0xa92230[0x0]=_0x475146;
for(_0x2d9486=0x1;
_0x2d9486<arguments['length'];
_0x2d9486++)_0xa92230[_0x2d9486]=arguments[_0x2d9486];
if(_0x475146['delegateTarget']=this,!_0x4a8f86['preDispatch']||!0x1!==_0x4a8f86['preDispatch']['call'](this,_0x475146)){
_0x1a459b=_0x2b9bca['event']['handlers']['call'](this,_0x475146,_0x549124);
for(_0x2d9486=0x0;
(_0x1cac60=_0x1a459b[_0x2d9486++])&&!_0x475146['isPropagationStopped']();
){
_0x475146['currentTarget']=_0x1cac60['elem'];
for(_0x549124=0x0;
(_0x4f3ad6=_0x1cac60['handlers'][_0x549124++])&&!_0x475146['isImmediatePropagationStopped']();
)_0x475146['rnamespace']&&!_0x475146['rnamespace']['test'](_0x4f3ad6['namespace'])||(_0x475146['handleObj']=_0x4f3ad6,_0x475146['data']=_0x4f3ad6['data'],_0x2b9e90=((_0x2b9bca['event']['special'][_0x4f3ad6['origType']]||{

})['handle']||_0x4f3ad6['handler'])['apply'](_0x1cac60['elem'],_0xa92230),void 0x0!==_0x2b9e90&&!0x1===(_0x475146['result']=_0x2b9e90)&&(_0x475146['preventDefault'](),_0x475146['stopPropagation']()));

}return _0x4a8f86['postDispatch']&&_0x4a8f86['postDispatch']['call'](this,_0x475146),_0x475146['result'];

}
},'handlers':function(_0x362dd5,_0xe17f25){
var _0x49e848,_0x53c1c0,_0x16c2cf,_0x18c88b,_0x3e02f0,_0x15b82b=[],_0x21544b=_0xe17f25['delegateCount'],_0x3e2a3b=_0x362dd5['target'];
if(_0x21544b&&_0x3e2a3b['nodeType']&&!('click'===_0x362dd5['type']&&0x1<=_0x362dd5['button'])){
for(;
_0x3e2a3b!==this;
_0x3e2a3b=_0x3e2a3b['parentNode']||this)if(0x1===_0x3e2a3b['nodeType']&&('click'!==_0x362dd5['type']||!0x0!==_0x3e2a3b['disabled'])){
_0x18c88b=[],_0x3e02f0={

};
for(_0x49e848=0x0;
_0x49e848<_0x21544b;
_0x49e848++)_0x53c1c0=_0xe17f25[_0x49e848],_0x16c2cf=_0x53c1c0['selector']+'\x20',void 0x0===_0x3e02f0[_0x16c2cf]&&(_0x3e02f0[_0x16c2cf]=_0x53c1c0['needsContext']?-0x1<_0x2b9bca(_0x16c2cf,this)['index'](_0x3e2a3b):_0x2b9bca['find'](_0x16c2cf,this,null,[_0x3e2a3b])['length']),_0x3e02f0[_0x16c2cf]&&_0x18c88b['push'](_0x53c1c0);
_0x18c88b['length']&&_0x15b82b['push']({
'elem':_0x3e2a3b,'handlers':_0x18c88b
});

}
}return _0x3e2a3b=this,_0x21544b<_0xe17f25['length']&&_0x15b82b['push']({
'elem':_0x3e2a3b,'handlers':_0xe17f25['slice'](_0x21544b)
}),_0x15b82b;

},'addProp':function(_0x43da8d,_0x3e4c04){
Object['defineProperty'](_0x2b9bca['Event']['prototype'],_0x43da8d,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x2b9bca['isFunction'](_0x3e4c04)?function(){
if(this['originalEvent'])return _0x3e4c04(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x43da8d];

},'set':function(_0x3ccc34){
Object['defineProperty'](this,_0x43da8d,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3ccc34
});

}
});

},'fix':function(_0x9c4ecb){
return _0x9c4ecb[_0x2b9bca['expando']]?_0x9c4ecb:new _0x2b9bca['Event'](_0x9c4ecb);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3c8453()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3c8453()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0xebd0c(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x5a07af){
return _0xebd0c(_0x5a07af['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x8b871){
void 0x0!==_0x8b871['result']&&_0x8b871['originalEvent']&&(_0x8b871['originalEvent']['returnValue']=_0x8b871['result']);

}
}
}
},_0x2b9bca['removeEvent']=function(_0x4aa3ca,_0xb4fd8c,_0x3c7cad){
_0x4aa3ca['removeEventListener']&&_0x4aa3ca['removeEventListener'](_0xb4fd8c,_0x3c7cad);

},_0x2b9bca['Event']=function(_0x286668,_0x252b11){
return this instanceof _0x2b9bca['Event']?(_0x286668&&_0x286668['type']?(this['originalEvent']=_0x286668,this['type']=_0x286668['type'],this['isDefaultPrevented']=_0x286668['defaultPrevented']||void 0x0===_0x286668['defaultPrevented']&&!0x1===_0x286668['returnValue']?_0x5469c7:_0x5d532d,this['target']=_0x286668['target']&&0x3===_0x286668['target']['nodeType']?_0x286668['target']['parentNode']:_0x286668['target'],this['currentTarget']=_0x286668['currentTarget'],this['relatedTarget']=_0x286668['relatedTarget']):this['type']=_0x286668,_0x252b11&&_0x2b9bca['extend'](this,_0x252b11),this['timeStamp']=_0x286668&&_0x286668['timeStamp']||_0x2b9bca['now'](),void(this[_0x2b9bca['expando']]=!0x0)):new _0x2b9bca['Event'](_0x286668,_0x252b11);

},_0x2b9bca['Event']['prototype']={
'constructor':_0x2b9bca['Event'],'isDefaultPrevented':_0x5d532d,'isPropagationStopped':_0x5d532d,'isImmediatePropagationStopped':_0x5d532d,'isSimulated':!0x1,'preventDefault':function(){
var _0x4815d9=this['originalEvent'];
this['isDefaultPrevented']=_0x5469c7,_0x4815d9&&!this['isSimulated']&&_0x4815d9['preventDefault']();

},'stopPropagation':function(){
var _0x443aa3=this['originalEvent'];
this['isPropagationStopped']=_0x5469c7,_0x443aa3&&!this['isSimulated']&&_0x443aa3['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x33671b=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x5469c7,_0x33671b&&!this['isSimulated']&&_0x33671b['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x2b9bca['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x20e6df){
var _0x5289e9=_0x20e6df['button'];
return null==_0x20e6df['which']&&_0x3cf130['test'](_0x20e6df['type'])?null!=_0x20e6df['charCode']?_0x20e6df['charCode']:_0x20e6df['keyCode']:!_0x20e6df['which']&&void 0x0!==_0x5289e9&&_0xea8677['test'](_0x20e6df['type'])?0x1&_0x5289e9?0x1:0x2&_0x5289e9?0x3:0x4&_0x5289e9?0x2:0x0:_0x20e6df['which'];

}
},_0x2b9bca['event']['addProp']),_0x2b9bca['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x331a16,_0x40f3e8){
_0x2b9bca['event']['special'][_0x331a16]={
'delegateType':_0x40f3e8,'bindType':_0x40f3e8,'handle':function(_0x2f5a06){
var _0x8322e0,_0x40a919=_0x2f5a06['relatedTarget'],_0x36d880=_0x2f5a06['handleObj'];
return _0x40a919&&(_0x40a919===this||_0x2b9bca['contains'](this,_0x40a919))||(_0x2f5a06['type']=_0x36d880['origType'],_0x8322e0=_0x36d880['handler']['apply'](this,arguments),_0x2f5a06['type']=_0x40f3e8),_0x8322e0;

}
};

}),_0x2b9bca['fn']['extend']({
'on':function(_0x532e61,_0x1ebf7d,_0x35dc81,_0x4e4dbb){
return _0x55114d(this,_0x532e61,_0x1ebf7d,_0x35dc81,_0x4e4dbb);

},'one':function(_0x60e54a,_0x245447,_0x3eaba6,_0x217095){
return _0x55114d(this,_0x60e54a,_0x245447,_0x3eaba6,_0x217095,0x1);

},'off':function(_0x52c29f,_0x24a2ac,_0x131981){
var _0xbc3bcf,_0x524368;
if(_0x52c29f&&_0x52c29f['preventDefault']&&_0x52c29f['handleObj'])return _0xbc3bcf=_0x52c29f['handleObj'],_0x2b9bca(_0x52c29f['delegateTarget'])['off'](_0xbc3bcf['namespace']?_0xbc3bcf['origType']+'.'+_0xbc3bcf['namespace']:_0xbc3bcf['origType'],_0xbc3bcf['selector'],_0xbc3bcf['handler']),this;
if('object'==typeof _0x52c29f){
for(_0x524368 in _0x52c29f)this['off'](_0x524368,_0x24a2ac,_0x52c29f[_0x524368]);
return this;

}return!0x1!==_0x24a2ac&&'function'!=typeof _0x24a2ac||(_0x131981=_0x24a2ac,_0x24a2ac=void 0x0),!0x1===_0x131981&&(_0x131981=_0x5d532d),this['each'](function(){
_0x2b9bca['event']['remove'](this,_0x52c29f,_0x131981,_0x24a2ac);

});

}
});
var _0xa8bb29=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x554fc7=/<script|<style|<link/i,_0x2994a3=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x878785=/^true\/(.*)/,_0xd818b0=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x2b9bca['extend']({
'htmlPrefilter':function(_0x5f27ba){
return _0x5f27ba['replace'](_0xa8bb29,'<$1></$2>');

},'clone':function(_0x20d9e6,_0x23069b,_0xb5485e){
var _0x518f6a,_0x4db3e2,_0x156c97,_0x5e3698,_0x32a79b=_0x20d9e6['cloneNode'](!0x0),_0x3806f5=_0x2b9bca['contains'](_0x20d9e6['ownerDocument'],_0x20d9e6);
if(!_0x3a873c['noCloneChecked']&&!(0x1!==_0x20d9e6['nodeType']&&0xb!==_0x20d9e6['nodeType']||_0x2b9bca['isXMLDoc'](_0x20d9e6))){
_0x5e3698=_0xc14dee(_0x32a79b),_0x156c97=_0xc14dee(_0x20d9e6),_0x518f6a=0x0;
for(_0x4db3e2=_0x156c97['length'];
_0x518f6a<_0x4db3e2;
_0x518f6a++){
var _0x4717c5=_0x156c97[_0x518f6a],_0x5d4992=_0x5e3698[_0x518f6a],_0x4f9206=_0x5d4992['nodeName']['toLowerCase']();
'input'===_0x4f9206&&_0x2eca62['test'](_0x4717c5['type'])?_0x5d4992['checked']=_0x4717c5['checked']:'input'!==_0x4f9206&&'textarea'!==_0x4f9206||(_0x5d4992['defaultValue']=_0x4717c5['defaultValue']);

}
}if(_0x23069b){
if(_0xb5485e){
_0x156c97=_0x156c97||_0xc14dee(_0x20d9e6),_0x5e3698=_0x5e3698||_0xc14dee(_0x32a79b),_0x518f6a=0x0;
for(_0x4db3e2=_0x156c97['length'];
_0x518f6a<_0x4db3e2;
_0x518f6a++)_0x12abe3(_0x156c97[_0x518f6a],_0x5e3698[_0x518f6a]);

}else _0x12abe3(_0x20d9e6,_0x32a79b);

}return _0x5e3698=_0xc14dee(_0x32a79b,'script'),0x0<_0x5e3698['length']&&_0x5a4a05(_0x5e3698,!_0x3806f5&&_0xc14dee(_0x20d9e6,'script')),_0x32a79b;

},'cleanData':function(_0x34ef8f){
for(var _0x1bf547,_0x55af20,_0x20e5d1,_0x33e773=_0x2b9bca['event']['special'],_0x4be315=0x0;
void 0x0!==(_0x55af20=_0x34ef8f[_0x4be315]);
_0x4be315++)if(_0x26dafb(_0x55af20)){
if(_0x1bf547=_0x55af20[_0xbadd5f['expando']]){
if(_0x1bf547['events']){
for(_0x20e5d1 in _0x1bf547['events'])_0x33e773[_0x20e5d1]?_0x2b9bca['event']['remove'](_0x55af20,_0x20e5d1):_0x2b9bca['removeEvent'](_0x55af20,_0x20e5d1,_0x1bf547['handle']);

}_0x55af20[_0xbadd5f['expando']]=void 0x0;

}_0x55af20[_0x2526f9['expando']]&&(_0x55af20[_0x2526f9['expando']]=void 0x0);

}
}
}),_0x2b9bca['fn']['extend']({
'detach':function(_0x36a0e5){
return _0x5d1ad1(this,_0x36a0e5,!0x0);

},'remove':function(_0x2c45d0){
return _0x5d1ad1(this,_0x2c45d0);

},'text':function(_0x272e00){
return _0x5dd554(this,function(_0x1b5c29){
return void 0x0===_0x1b5c29?_0x2b9bca['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x1b5c29);

});

},null,_0x272e00,arguments['length']);

},'append':function(){
return _0x1eee4f(this,arguments,function(_0x258c81){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x759a99(this,_0x258c81)['appendChild'](_0x258c81);

});

},'prepend':function(){
return _0x1eee4f(this,arguments,function(_0x40d6e9){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2d9439=_0x759a99(this,_0x40d6e9);
_0x2d9439['insertBefore'](_0x40d6e9,_0x2d9439['firstChild']);

}
});

},'before':function(){
return _0x1eee4f(this,arguments,function(_0x11c06a){
this['parentNode']&&this['parentNode']['insertBefore'](_0x11c06a,this);

});

},'after':function(){
return _0x1eee4f(this,arguments,function(_0x25c70c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x25c70c,this['nextSibling']);

});

},'empty':function(){
for(var _0x16f5ce,_0x4ce404=0x0;
null!=(_0x16f5ce=this[_0x4ce404]);
_0x4ce404++)0x1===_0x16f5ce['nodeType']&&(_0x2b9bca['cleanData'](_0xc14dee(_0x16f5ce,!0x1)),_0x16f5ce['textContent']='');
return this;

},'clone':function(_0x3e8461,_0xfcb10e){
return _0x3e8461=null!=_0x3e8461&&_0x3e8461,_0xfcb10e=null==_0xfcb10e?_0x3e8461:_0xfcb10e,this['map'](function(){
return _0x2b9bca['clone'](this,_0x3e8461,_0xfcb10e);

});

},'html':function(_0x2ca817){
return _0x5dd554(this,function(_0x451d3d){
var _0x4f9a61=this[0x0]||{

},_0x580fdd=0x0,_0x4c3616=this['length'];
if(void 0x0===_0x451d3d&&0x1===_0x4f9a61['nodeType'])return _0x4f9a61['innerHTML'];
if('string'==typeof _0x451d3d&&!_0x554fc7['test'](_0x451d3d)&&!_0x458f7f[(_0x1533ba['exec'](_0x451d3d)||['',''])[0x1]['toLowerCase']()]){
_0x451d3d=_0x2b9bca['htmlPrefilter'](_0x451d3d);
try{
for(;
_0x580fdd<_0x4c3616;
_0x580fdd++)_0x4f9a61=this[_0x580fdd]||{

},0x1===_0x4f9a61['nodeType']&&(_0x2b9bca['cleanData'](_0xc14dee(_0x4f9a61,!0x1)),_0x4f9a61['innerHTML']=_0x451d3d);
_0x4f9a61=0x0;

}catch(_0x64c3b1){

}
}_0x4f9a61&&this['empty']()['append'](_0x451d3d);

},null,_0x2ca817,arguments['length']);

},'replaceWith':function(){
var _0x6a7049=[];
return _0x1eee4f(this,arguments,function(_0x2d35d0){
var _0x5822ef=this['parentNode'];
0x0>_0x2b9bca['inArray'](this,_0x6a7049)&&(_0x2b9bca['cleanData'](_0xc14dee(this)),_0x5822ef&&_0x5822ef['replaceChild'](_0x2d35d0,this));

},_0x6a7049);

}
}),_0x2b9bca['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x3923f1,_0x2a2c7b){
_0x2b9bca['fn'][_0x3923f1]=function(_0x45dbac){
for(var _0x2baa8b=[],_0x21d3a0=_0x2b9bca(_0x45dbac),_0x1748e2=_0x21d3a0['length']-0x1,_0x15c43a=0x0;
_0x15c43a<=_0x1748e2;
_0x15c43a++)_0x45dbac=_0x15c43a===_0x1748e2?this:this['clone'](!0x0),_0x2b9bca(_0x21d3a0[_0x15c43a])[_0x2a2c7b](_0x45dbac),_0x489485['apply'](_0x2baa8b,_0x45dbac['get']());
return this['pushStack'](_0x2baa8b);

};

});
var _0x5edf09=/^margin/,_0x49c7d4=RegExp('^('+_0x5ab5e0+')(?!px)[a-z%]+$','i'),_0x1b4518=function(_0x508654){
var _0x567518=_0x508654['ownerDocument']['defaultView'];
return _0x567518&&_0x567518['opener']||(_0x567518=_0xf5fed9),_0x567518['getComputedStyle'](_0x508654);

},_0x1c27bb=function(){
if(_0x330cc4){
_0x330cc4['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x330cc4['innerHTML']='',_0x3acfec['appendChild'](_0x5fa548);
var _0x5a2076=_0xf5fed9['getComputedStyle'](_0x330cc4);
_0x3f947e='1%'!==_0x5a2076['top'],_0x5ed173='2px'===_0x5a2076['marginLeft'],_0x5e36cc='4px'===_0x5a2076['width'],_0x330cc4['style']['marginRight']='50%',_0x3f9094='4px'===_0x5a2076['marginRight'],_0x3acfec['removeChild'](_0x5fa548),_0x330cc4=null;

}
},_0x3f947e,_0x5e36cc,_0x3f9094,_0x5ed173,_0x5fa548=_0x396cc9['createElement']('div'),_0x330cc4=_0x396cc9['createElement']('div');
_0x330cc4['style']&&(_0x330cc4['style']['backgroundClip']='content-box',_0x330cc4['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3a873c['clearCloneStyle']='content-box'===_0x330cc4['style']['backgroundClip'],_0x5fa548['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x5fa548['appendChild'](_0x330cc4),_0x2b9bca['extend'](_0x3a873c,{
'pixelPosition':function(){
return _0x1c27bb(),_0x3f947e;

},'boxSizingReliable':function(){
return _0x1c27bb(),_0x5e36cc;

},'pixelMarginRight':function(){
return _0x1c27bb(),_0x3f9094;

},'reliableMarginLeft':function(){
return _0x1c27bb(),_0x5ed173;

}
})),!0x0;
var _0x5b03da=/^(none|table(?!-c[ea]).+)/,_0x5a363=/^--/,_0x1ba33a={
'position':'absolute','visibility':'hidden','display':'block'
},_0x175d00={
'letterSpacing':'0','fontWeight':'400'
},_0x29c31d=['Webkit','Moz','ms'],_0x1f00eb=_0x396cc9['createElement']('div')['style'];
_0x2b9bca['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x2dafe1,_0x21e3df){
if(_0x21e3df){
var _0x4ab887=_0x5ccb12(_0x2dafe1,'opacity');
return''===_0x4ab887?'1':_0x4ab887;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x264cd7,_0x58dc25,_0x1fcdd0,_0x157b56){
if(_0x264cd7&&0x3!==_0x264cd7['nodeType']&&0x8!==_0x264cd7['nodeType']&&_0x264cd7['style']){
var _0x47a46e,_0x7308b2,_0x2ce7c7,_0x5093a0=_0x2b9bca['camelCase'](_0x58dc25),_0x17e57c=_0x5a363['test'](_0x58dc25),_0x284def=_0x264cd7['style'];
return _0x17e57c||(_0x58dc25=_0x5b76c0(_0x5093a0)),_0x2ce7c7=_0x2b9bca['cssHooks'][_0x58dc25]||_0x2b9bca['cssHooks'][_0x5093a0],void 0x0===_0x1fcdd0?_0x2ce7c7&&'get'in _0x2ce7c7&&void 0x0!==(_0x47a46e=_0x2ce7c7['get'](_0x264cd7,!0x1,_0x157b56))?_0x47a46e:_0x284def[_0x58dc25]:(_0x7308b2=typeof _0x1fcdd0,'string'===_0x7308b2&&(_0x47a46e=_0x35fd5c['exec'](_0x1fcdd0))&&_0x47a46e[0x1]&&(_0x1fcdd0=_0x291a87(_0x264cd7,_0x58dc25,_0x47a46e),_0x7308b2='number'),null!=_0x1fcdd0&&_0x1fcdd0===_0x1fcdd0&&('number'===_0x7308b2&&(_0x1fcdd0+=_0x47a46e&&_0x47a46e[0x3]||(_0x2b9bca['cssNumber'][_0x5093a0]?'':'px')),_0x3a873c['clearCloneStyle']||''!==_0x1fcdd0||0x0!==_0x58dc25['indexOf']('background')||(_0x284def[_0x58dc25]='inherit'),_0x2ce7c7&&'set'in _0x2ce7c7&&void 0x0===(_0x1fcdd0=_0x2ce7c7['set'](_0x264cd7,_0x1fcdd0,_0x157b56))||(_0x17e57c?_0x284def['setProperty'](_0x58dc25,_0x1fcdd0):_0x284def[_0x58dc25]=_0x1fcdd0)),void 0x0);

}
},'css':function(_0x39d3af,_0xd7f7c2,_0x2438d2,_0x45e3de){
var _0x4867b6,_0x37aa71,_0x36847c,_0x14861a=_0x2b9bca['camelCase'](_0xd7f7c2);
return _0x5a363['test'](_0xd7f7c2)||(_0xd7f7c2=_0x5b76c0(_0x14861a)),_0x36847c=_0x2b9bca['cssHooks'][_0xd7f7c2]||_0x2b9bca['cssHooks'][_0x14861a],_0x36847c&&'get'in _0x36847c&&(_0x4867b6=_0x36847c['get'](_0x39d3af,!0x0,_0x2438d2)),void 0x0===_0x4867b6&&(_0x4867b6=_0x5ccb12(_0x39d3af,_0xd7f7c2,_0x45e3de)),'normal'===_0x4867b6&&_0xd7f7c2 in _0x175d00&&(_0x4867b6=_0x175d00[_0xd7f7c2]),''===_0x2438d2||_0x2438d2?(_0x37aa71=parseFloat(_0x4867b6),!0x0===_0x2438d2||isFinite(_0x37aa71)?_0x37aa71||0x0:_0x4867b6):_0x4867b6;

}
}),_0x2b9bca['each'](['height','width'],function(_0x501cbf,_0x5e79e9){
_0x2b9bca['cssHooks'][_0x5e79e9]={
'get':function(_0x350182,_0x3db8cc,_0x280d58){
if(_0x3db8cc)return!_0x5b03da['test'](_0x2b9bca['css'](_0x350182,'display'))||_0x350182['getClientRects']()['length']&&_0x350182['getBoundingClientRect']()['width']?_0x432271(_0x350182,_0x5e79e9,_0x280d58):_0x2c85da(_0x350182,_0x1ba33a,function(){
return _0x432271(_0x350182,_0x5e79e9,_0x280d58);

});

},'set':function(_0x260eb9,_0x4d799b,_0x35802a){
var _0x6e2095,_0x341b66=_0x35802a&&_0x1b4518(_0x260eb9);
return _0x35802a=_0x35802a&&_0x39b07d(_0x260eb9,_0x5e79e9,_0x35802a,'border-box'===_0x2b9bca['css'](_0x260eb9,'boxSizing',!0x1,_0x341b66),_0x341b66),(_0x35802a&&(_0x6e2095=_0x35fd5c['exec'](_0x4d799b))&&'px'!==(_0x6e2095[0x3]||'px')&&(_0x260eb9['style'][_0x5e79e9]=_0x4d799b,_0x4d799b=_0x2b9bca['css'](_0x260eb9,_0x5e79e9)),_0x1cfbd3(_0x260eb9,_0x4d799b,_0x35802a));

}
};

}),_0x2b9bca['cssHooks']['marginLeft']=_0x24c6b0(_0x3a873c['reliableMarginLeft'],function(_0x99556c,_0x5bc917){
if(_0x5bc917)return(parseFloat(_0x5ccb12(_0x99556c,'marginLeft'))||_0x99556c['getBoundingClientRect']()['left']-_0x2c85da(_0x99556c,{
'marginLeft':0x0
},function(){
return _0x99556c['getBoundingClientRect']()['left'];

}))+'px';

}),_0x2b9bca['each']({
'margin':'','padding':'','border':'Width'
},function(_0x1e3254,_0x13c517){
_0x2b9bca['cssHooks'][_0x1e3254+_0x13c517]={
'expand':function(_0x2b9ace){
var _0x5cc972=0x0,_0x1f7bd6={

};
for(_0x2b9ace='string'==typeof _0x2b9ace?_0x2b9ace['split']('\x20'):[_0x2b9ace];
0x4>_0x5cc972;
_0x5cc972++)_0x1f7bd6[_0x1e3254+_0x467627[_0x5cc972]+_0x13c517]=_0x2b9ace[_0x5cc972]||_0x2b9ace[_0x5cc972-0x2]||_0x2b9ace[0x0];
return _0x1f7bd6;

}
},_0x5edf09['test'](_0x1e3254)||(_0x2b9bca['cssHooks'][_0x1e3254+_0x13c517]['set']=_0x1cfbd3);

}),_0x2b9bca['fn']['extend']({
'css':function(_0x2a55d2,_0x190a06){
return _0x5dd554(this,function(_0x5506f1,_0x3bd145,_0x5f214d){
var _0x4b0729,_0x269e67={

},_0x5925d4=0x0;
if(Array['isArray'](_0x3bd145)){
_0x5f214d=_0x1b4518(_0x5506f1);
for(_0x4b0729=_0x3bd145['length'];
_0x5925d4<_0x4b0729;
_0x5925d4++)_0x269e67[_0x3bd145[_0x5925d4]]=_0x2b9bca['css'](_0x5506f1,_0x3bd145[_0x5925d4],!0x1,_0x5f214d);
return _0x269e67;

}return void 0x0!==_0x5f214d?_0x2b9bca['style'](_0x5506f1,_0x3bd145,_0x5f214d):_0x2b9bca['css'](_0x5506f1,_0x3bd145);

},_0x2a55d2,_0x190a06,0x1<arguments['length']);

}
}),_0x2b9bca['Tween']=_0x195c98,_0x195c98['prototype']={
'constructor':_0x195c98,'init':function(_0x3e667e,_0x347fd8,_0x108851,_0x5316af,_0xa6f2d9,_0x3a5647){
this['elem']=_0x3e667e,this['prop']=_0x108851,this['easing']=_0xa6f2d9||_0x2b9bca['easing']['_default'],this['options']=_0x347fd8,this['start']=this['now']=this['cur'](),this['end']=_0x5316af,this['unit']=_0x3a5647||(_0x2b9bca['cssNumber'][_0x108851]?'':'px');

},'cur':function(){
var _0x5aaa65=_0x195c98['propHooks'][this['prop']];
return _0x5aaa65&&_0x5aaa65['get']?_0x5aaa65['get'](this):_0x195c98['propHooks']['_default']['get'](this);

},'run':function(_0x9bf2fa){
var _0x562a9a,_0x22a9f8=_0x195c98['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x562a9a=_0x2b9bca['easing'][this['easing']](_0x9bf2fa,this['options']['duration']*_0x9bf2fa,0x0,0x1,this['options']['duration']):this['pos']=_0x562a9a=_0x9bf2fa,this['now']=(this['end']-this['start'])*_0x562a9a+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x22a9f8&&_0x22a9f8['set']?_0x22a9f8['set'](this):_0x195c98['propHooks']['_default']['set'](this),this;

}
},_0x195c98['prototype']['init']['prototype']=_0x195c98['prototype'],_0x195c98['propHooks']={
'_default':{
'get':function(_0x6bcce6){
var _0x168da2;
return 0x1!==_0x6bcce6['elem']['nodeType']||null!=_0x6bcce6['elem'][_0x6bcce6['prop']]&&null==_0x6bcce6['elem']['style'][_0x6bcce6['prop']]?_0x6bcce6['elem'][_0x6bcce6['prop']]:(_0x168da2=_0x2b9bca['css'](_0x6bcce6['elem'],_0x6bcce6['prop'],''),_0x168da2&&'auto'!==_0x168da2?_0x168da2:0x0);

},'set':function(_0x1991d8){
_0x2b9bca['fx']['step'][_0x1991d8['prop']]?_0x2b9bca['fx']['step'][_0x1991d8['prop']](_0x1991d8):0x1!==_0x1991d8['elem']['nodeType']||null==_0x1991d8['elem']['style'][_0x2b9bca['cssProps'][_0x1991d8['prop']]]&&!_0x2b9bca['cssHooks'][_0x1991d8['prop']]?_0x1991d8['elem'][_0x1991d8['prop']]=_0x1991d8['now']:_0x2b9bca['style'](_0x1991d8['elem'],_0x1991d8['prop'],_0x1991d8['now']+_0x1991d8['unit']);

}
}
},_0x195c98['propHooks']['scrollTop']=_0x195c98['propHooks']['scrollLeft']={
'set':function(_0x4aa130){
_0x4aa130['elem']['nodeType']&&_0x4aa130['elem']['parentNode']&&(_0x4aa130['elem'][_0x4aa130['prop']]=_0x4aa130['now']);

}
},_0x2b9bca['easing']={
'linear':function(_0x510ee2){
return _0x510ee2;

},'swing':function(_0x1a2b90){
return 0.5-Math['cos'](_0x1a2b90*Math['PI'])/0x2;

},'_default':'swing'
},_0x2b9bca['fx']=_0x195c98['prototype']['init'],_0x2b9bca['fx']['step']={

};
var _0x37070c,_0x2388bb,_0x504da8=/^(?:toggle|show|hide)$/,_0x1f8b33=/queueHooks$/;
_0x2b9bca['Animation']=_0x2b9bca['extend'](_0x14456e,{
'tweeners':{
'*':[function(_0x2664af,_0x58746b){
var _0x511d95=this['createTween'](_0x2664af,_0x58746b);
return _0x291a87(_0x511d95['elem'],_0x2664af,_0x35fd5c['exec'](_0x58746b),_0x511d95),_0x511d95;

}]
},'tweener':function(_0x53b6d4,_0x6e5f02){
_0x2b9bca['isFunction'](_0x53b6d4)?(_0x6e5f02=_0x53b6d4,_0x53b6d4=['*']):_0x53b6d4=_0x53b6d4['match'](_0x146d4f);
for(var _0x1df11b,_0x5ebab8=0x0,_0xdcbaf7=_0x53b6d4['length'];
_0x5ebab8<_0xdcbaf7;
_0x5ebab8++)_0x1df11b=_0x53b6d4[_0x5ebab8],_0x14456e['tweeners'][_0x1df11b]=_0x14456e['tweeners'][_0x1df11b]||[],_0x14456e['tweeners'][_0x1df11b]['unshift'](_0x6e5f02);

},'prefilters':[function(_0xb67383,_0x2ad618,_0x319061){
var _0xec0b9c,_0x21575a,_0x338627,_0x587af9,_0x3bf8d7,_0x771a11,_0x5dc569,_0x3941bf,_0x129023='width'in _0x2ad618||'height'in _0x2ad618,_0x2697e8=this,_0x2f7535={

},_0x2745e2=_0xb67383['style'],_0x2f9999=_0xb67383['nodeType']&&_0x3ba45d(_0xb67383),_0x1af2b1=_0xbadd5f['get'](_0xb67383,'fxshow');
_0x319061['queue']||(_0x587af9=_0x2b9bca['_queueHooks'](_0xb67383,'fx'),null==_0x587af9['unqueued']&&(_0x587af9['unqueued']=0x0,_0x3bf8d7=_0x587af9['empty']['fire'],_0x587af9['empty']['fire']=function(){
_0x587af9['unqueued']||_0x3bf8d7();

}),_0x587af9['unqueued']++,_0x2697e8['always'](function(){
_0x2697e8['always'](function(){
_0x587af9['unqueued']--,_0x2b9bca['queue'](_0xb67383,'fx')['length']||_0x587af9['empty']['fire']();

});

}));
for(_0xec0b9c in _0x2ad618)if(_0x21575a=_0x2ad618[_0xec0b9c],_0x504da8['test'](_0x21575a)){
if(delete _0x2ad618[_0xec0b9c],_0x338627=_0x338627||'toggle'===_0x21575a,_0x21575a===(_0x2f9999?'hide':'show')){
if('show'!==_0x21575a||!_0x1af2b1||void 0x0===_0x1af2b1[_0xec0b9c])continue;
_0x2f9999=!0x0;

}_0x2f7535[_0xec0b9c]=_0x1af2b1&&_0x1af2b1[_0xec0b9c]||_0x2b9bca['style'](_0xb67383,_0xec0b9c);

}if(_0x771a11=!_0x2b9bca['isEmptyObject'](_0x2ad618),_0x771a11||!_0x2b9bca['isEmptyObject'](_0x2f7535)){
for(_0xec0b9c in(_0x129023&&0x1===_0xb67383['nodeType']&&(_0x319061['overflow']=[_0x2745e2['overflow'],_0x2745e2['overflowX'],_0x2745e2['overflowY']],_0x5dc569=_0x1af2b1&&_0x1af2b1['display'],null==_0x5dc569&&(_0x5dc569=_0xbadd5f['get'](_0xb67383,'display')),_0x3941bf=_0x2b9bca['css'](_0xb67383,'display'),'none'===_0x3941bf&&(_0x5dc569?_0x3941bf=_0x5dc569:(_0x5f1c03([_0xb67383],!0x0),_0x5dc569=_0xb67383['style']['display']||_0x5dc569,_0x3941bf=_0x2b9bca['css'](_0xb67383,'display'),_0x5f1c03([_0xb67383]))),('inline'===_0x3941bf||'inline-block'===_0x3941bf&&null!=_0x5dc569)&&'none'===_0x2b9bca['css'](_0xb67383,'float')&&(_0x771a11||(_0x2697e8['done'](function(){
_0x2745e2['display']=_0x5dc569;

}),null==_0x5dc569&&(_0x3941bf=_0x2745e2['display'],_0x5dc569='none'===_0x3941bf?'':_0x3941bf)),_0x2745e2['display']='inline-block')),_0x319061['overflow']&&(_0x2745e2['overflow']='hidden',_0x2697e8['always'](function(){
_0x2745e2['overflow']=_0x319061['overflow'][0x0],_0x2745e2['overflowX']=_0x319061['overflow'][0x1],_0x2745e2['overflowY']=_0x319061['overflow'][0x2];

})),_0x771a11=!0x1,_0x2f7535))_0x771a11||(_0x1af2b1?'hidden'in _0x1af2b1&&(_0x2f9999=_0x1af2b1['hidden']):_0x1af2b1=_0xbadd5f['access'](_0xb67383,'fxshow',{
'display':_0x5dc569
}),_0x338627&&(_0x1af2b1['hidden']=!_0x2f9999),_0x2f9999&&_0x5f1c03([_0xb67383],!0x0),_0x2697e8['done'](function(){
_0x2f9999||_0x5f1c03([_0xb67383]),_0xbadd5f['remove'](_0xb67383,'fxshow');
for(_0xec0b9c in _0x2f7535)_0x2b9bca['style'](_0xb67383,_0xec0b9c,_0x2f7535[_0xec0b9c]);

})),_0x771a11=_0x1db500(_0x2f9999?_0x1af2b1[_0xec0b9c]:0x0,_0xec0b9c,_0x2697e8),_0xec0b9c in _0x1af2b1||(_0x1af2b1[_0xec0b9c]=_0x771a11['start'],_0x2f9999&&(_0x771a11['end']=_0x771a11['start'],_0x771a11['start']=0x0));

}
}],'prefilter':function(_0x484b83,_0x3d18ef){
_0x3d18ef?_0x14456e['prefilters']['unshift'](_0x484b83):_0x14456e['prefilters']['push'](_0x484b83);

}
}),_0x2b9bca['speed']=function(_0x48b555,_0x19becf,_0x505f19){
var _0x525f92=_0x48b555&&'object'==typeof _0x48b555?_0x2b9bca['extend']({

},_0x48b555):{
'complete':_0x505f19||!_0x505f19&&_0x19becf||_0x2b9bca['isFunction'](_0x48b555)&&_0x48b555,'duration':_0x48b555,'easing':_0x505f19&&_0x19becf||_0x19becf&&!_0x2b9bca['isFunction'](_0x19becf)&&_0x19becf
};
return _0x2b9bca['fx']['off']?_0x525f92['duration']=0x0:'number'!=typeof _0x525f92['duration']&&(_0x525f92['duration']in _0x2b9bca['fx']['speeds']?_0x525f92['duration']=_0x2b9bca['fx']['speeds'][_0x525f92['duration']]:_0x525f92['duration']=_0x2b9bca['fx']['speeds']['_default']),null!=_0x525f92['queue']&&!0x0!==_0x525f92['queue']||(_0x525f92['queue']='fx'),_0x525f92['old']=_0x525f92['complete'],_0x525f92['complete']=function(){
_0x2b9bca['isFunction'](_0x525f92['old'])&&_0x525f92['old']['call'](this),_0x525f92['queue']&&_0x2b9bca['dequeue'](this,_0x525f92['queue']);

},_0x525f92;

},_0x2b9bca['fn']['extend']({
'fadeTo':function(_0x5ca066,_0x58b1cd,_0x48a6dc,_0x537569){
return this['filter'](_0x3ba45d)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x58b1cd
},_0x5ca066,_0x48a6dc,_0x537569);

},'animate':function(_0x28241d,_0x5aa976,_0x4870e0,_0x23db4b){
var _0x3e28d7=_0x2b9bca['isEmptyObject'](_0x28241d),_0x499c04=_0x2b9bca['speed'](_0x5aa976,_0x4870e0,_0x23db4b);
return _0x5aa976=function(){
var _0x4b379c=_0x14456e(this,_0x2b9bca['extend']({

},_0x28241d),_0x499c04);
(_0x3e28d7||_0xbadd5f['get'](this,'finish'))&&_0x4b379c['stop'](!0x0);

},(_0x5aa976['finish']=_0x5aa976,_0x3e28d7||!0x1===_0x499c04['queue']?this['each'](_0x5aa976):this['queue'](_0x499c04['queue'],_0x5aa976));

},'stop':function(_0x4310a5,_0x503209,_0x17e02f){
var _0xa246fb=function(_0x1d2260){
var _0x30bef5=_0x1d2260['stop'];
delete _0x1d2260['stop'],_0x30bef5(_0x17e02f);

};
return'string'!=typeof _0x4310a5&&(_0x17e02f=_0x503209,_0x503209=_0x4310a5,_0x4310a5=void 0x0),_0x503209&&!0x1!==_0x4310a5&&this['queue'](_0x4310a5||'fx',[]),this['each'](function(){
var _0x51af79=!0x0,_0x336a05=null!=_0x4310a5&&_0x4310a5+'queueHooks',_0x440605=_0x2b9bca['timers'],_0x46bbf7=_0xbadd5f['get'](this);
if(_0x336a05)_0x46bbf7[_0x336a05]&&_0x46bbf7[_0x336a05]['stop']&&_0xa246fb(_0x46bbf7[_0x336a05]);
else{
for(_0x336a05 in _0x46bbf7)_0x46bbf7[_0x336a05]&&_0x46bbf7[_0x336a05]['stop']&&_0x1f8b33['test'](_0x336a05)&&_0xa246fb(_0x46bbf7[_0x336a05]);

}for(_0x336a05=_0x440605['length'];
_0x336a05--;
)_0x440605[_0x336a05]['elem']!==this||null!=_0x4310a5&&_0x440605[_0x336a05]['queue']!==_0x4310a5||(_0x440605[_0x336a05]['anim']['stop'](_0x17e02f),_0x51af79=!0x1,_0x440605['splice'](_0x336a05,0x1));
!_0x51af79&&_0x17e02f||_0x2b9bca['dequeue'](this,_0x4310a5);

});

},'finish':function(_0x4ff413){
return!0x1!==_0x4ff413&&(_0x4ff413=_0x4ff413||'fx'),this['each'](function(){
var _0x5e786e,_0x1b3654=_0xbadd5f['get'](this),_0x426ff6=_0x1b3654[_0x4ff413+'queue'];
_0x5e786e=_0x1b3654[_0x4ff413+'queueHooks'];
var _0x2a3a9a=_0x2b9bca['timers'],_0x1b696c=_0x426ff6?_0x426ff6['length']:0x0;
_0x1b3654['finish']=!0x0,_0x2b9bca['queue'](this,_0x4ff413,[]),_0x5e786e&&_0x5e786e['stop']&&_0x5e786e['stop']['call'](this,!0x0);
for(_0x5e786e=_0x2a3a9a['length'];
_0x5e786e--;
)_0x2a3a9a[_0x5e786e]['elem']===this&&_0x2a3a9a[_0x5e786e]['queue']===_0x4ff413&&(_0x2a3a9a[_0x5e786e]['anim']['stop'](!0x0),_0x2a3a9a['splice'](_0x5e786e,0x1));
for(_0x5e786e=0x0;
_0x5e786e<_0x1b696c;
_0x5e786e++)_0x426ff6[_0x5e786e]&&_0x426ff6[_0x5e786e]['finish']&&_0x426ff6[_0x5e786e]['finish']['call'](this);
delete _0x1b3654['finish'];

});

}
}),_0x2b9bca['each'](['toggle','show','hide'],function(_0x4e402c,_0x331601){
var _0x231fe0=_0x2b9bca['fn'][_0x331601];
_0x2b9bca['fn'][_0x331601]=function(_0x45866d,_0x22da95,_0x331a18){
return null==_0x45866d||'boolean'==typeof _0x45866d?_0x231fe0['apply'](this,arguments):this['animate'](_0x57656d(_0x331601,!0x0),_0x45866d,_0x22da95,_0x331a18);

};

}),_0x2b9bca['each']({
'slideDown':_0x57656d('show'),'slideUp':_0x57656d('hide'),'slideToggle':_0x57656d('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x1e5662,_0x44f032){
_0x2b9bca['fn'][_0x1e5662]=function(_0x19c24c,_0x51cbe3,_0x451a69){
return this['animate'](_0x44f032,_0x19c24c,_0x51cbe3,_0x451a69);

};

}),_0x2b9bca['timers']=[],_0x2b9bca['fx']['tick']=function(){
var _0x155fb0,_0x231d5a=0x0,_0x67ff89=_0x2b9bca['timers'];
for(_0x37070c=_0x2b9bca['now']();
_0x231d5a<_0x67ff89['length'];
_0x231d5a++)_0x155fb0=_0x67ff89[_0x231d5a],_0x155fb0()||_0x67ff89[_0x231d5a]!==_0x155fb0||_0x67ff89['splice'](_0x231d5a--,0x1);
_0x67ff89['length']||_0x2b9bca['fx']['stop'](),_0x37070c=void 0x0;

},_0x2b9bca['fx']['timer']=function(_0x115a2b){
_0x2b9bca['timers']['push'](_0x115a2b),_0x2b9bca['fx']['start']();

},_0x2b9bca['fx']['interval']=0xd,_0x2b9bca['fx']['start']=function(){
_0x2388bb||(_0x2388bb=!0x0,_0x52aff2());

},_0x2b9bca['fx']['stop']=function(){
_0x2388bb=null;

},_0x2b9bca['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x2b9bca['fn']['delay']=function(_0x159835,_0x289349){
return _0x159835=_0x2b9bca['fx']?_0x2b9bca['fx']['speeds'][_0x159835]||_0x159835:_0x159835,_0x289349=_0x289349||'fx',this['queue'](_0x289349,function(_0x5e664f,_0x52625c){
var _0x1fe1b8=_0xf5fed9['setTimeout'](_0x5e664f,_0x159835);
_0x52625c['stop']=function(){
_0xf5fed9['clearTimeout'](_0x1fe1b8);

};

});

};
var _0xfe0e0e=_0x396cc9['createElement']('input'),_0x47dca2=_0x396cc9['createElement']('select')['appendChild'](_0x396cc9['createElement']('option'));
_0xfe0e0e['type']='checkbox',_0x3a873c['checkOn']=''!==_0xfe0e0e['value'],_0x3a873c['optSelected']=_0x47dca2['selected'],_0xfe0e0e=_0x396cc9['createElement']('input'),_0xfe0e0e['value']='t',_0xfe0e0e['type']='radio',_0x3a873c['radioValue']='t'===_0xfe0e0e['value'];
var _0x2c595b,_0x1c344a=_0x2b9bca['expr']['attrHandle'];
_0x2b9bca['fn']['extend']({
'attr':function(_0x10e32e,_0x2e92f1){
return _0x5dd554(this,_0x2b9bca['attr'],_0x10e32e,_0x2e92f1,0x1<arguments['length']);

},'removeAttr':function(_0xe12a63){
return this['each'](function(){
_0x2b9bca['removeAttr'](this,_0xe12a63);

});

}
}),_0x2b9bca['extend']({
'attr':function(_0x599189,_0x5a4987,_0x263a9b){
var _0x4c2492,_0x5d5c6d,_0x36064a=_0x599189['nodeType'];
if(0x3!==_0x36064a&&0x8!==_0x36064a&&0x2!==_0x36064a)return'undefined'==typeof _0x599189['getAttribute']?_0x2b9bca['prop'](_0x599189,_0x5a4987,_0x263a9b):(0x1===_0x36064a&&_0x2b9bca['isXMLDoc'](_0x599189)||(_0x5d5c6d=_0x2b9bca['attrHooks'][_0x5a4987['toLowerCase']()]||(_0x2b9bca['expr']['match']['bool']['test'](_0x5a4987)?_0x2c595b:void 0x0)),void 0x0!==_0x263a9b?null===_0x263a9b?void _0x2b9bca['removeAttr'](_0x599189,_0x5a4987):_0x5d5c6d&&'set'in _0x5d5c6d&&void 0x0!==(_0x4c2492=_0x5d5c6d['set'](_0x599189,_0x263a9b,_0x5a4987))?_0x4c2492:(_0x599189['setAttribute'](_0x5a4987,_0x263a9b+''),_0x263a9b):_0x5d5c6d&&'get'in _0x5d5c6d&&null!==(_0x4c2492=_0x5d5c6d['get'](_0x599189,_0x5a4987))?_0x4c2492:(_0x4c2492=_0x2b9bca['find']['attr'](_0x599189,_0x5a4987),null==_0x4c2492?void 0x0:_0x4c2492));

},'attrHooks':{
'type':{
'set':function(_0x445d65,_0x23fe3e){
if(!_0x3a873c['radioValue']&&'radio'===_0x23fe3e&&_0xebd0c(_0x445d65,'input')){
var _0x4735b3=_0x445d65['value'];
return _0x445d65['setAttribute']('type',_0x23fe3e),_0x4735b3&&(_0x445d65['value']=_0x4735b3),_0x23fe3e;

}
}
}
},'removeAttr':function(_0x3ba02f,_0x152a94){
var _0x3622d2,_0x1b6f74=0x0,_0x390793=_0x152a94&&_0x152a94['match'](_0x146d4f);
if(_0x390793&&0x1===_0x3ba02f['nodeType']){
for(;
_0x3622d2=_0x390793[_0x1b6f74++];
)_0x3ba02f['removeAttribute'](_0x3622d2);

}
}
}),_0x2c595b={
'set':function(_0x221d99,_0x581dbb,_0x41aca0){
return!0x1===_0x581dbb?_0x2b9bca['removeAttr'](_0x221d99,_0x41aca0):_0x221d99['setAttribute'](_0x41aca0,_0x41aca0),_0x41aca0;

}
},_0x2b9bca['each'](_0x2b9bca['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x107999,_0x3e9ba6){
var _0x375641=_0x1c344a[_0x3e9ba6]||_0x2b9bca['find']['attr'];
_0x1c344a[_0x3e9ba6]=function(_0x491042,_0x4db449,_0x151532){
var _0x41035d,_0x5274e9,_0x43c3dd=_0x4db449['toLowerCase']();
return _0x151532||(_0x5274e9=_0x1c344a[_0x43c3dd],_0x1c344a[_0x43c3dd]=_0x41035d,_0x41035d=null!=_0x375641(_0x491042,_0x4db449,_0x151532)?_0x43c3dd:null,_0x1c344a[_0x43c3dd]=_0x5274e9),_0x41035d;

};

});
var _0x2bc538=/^(?:input|select|textarea|button)$/i,_0x25de6a=/^(?:a|area)$/i;
_0x2b9bca['fn']['extend']({
'prop':function(_0x5be6aa,_0x24ddf9){
return _0x5dd554(this,_0x2b9bca['prop'],_0x5be6aa,_0x24ddf9,0x1<arguments['length']);

},'removeProp':function(_0x53e933){
return this['each'](function(){
delete this[_0x2b9bca['propFix'][_0x53e933]||_0x53e933];

});

}
}),_0x2b9bca['extend']({
'prop':function(_0x34d980,_0x5b82c6,_0x3f13c7){
var _0x4bc817,_0x56476f,_0x2bb7e0=_0x34d980['nodeType'];
if(0x3!==_0x2bb7e0&&0x8!==_0x2bb7e0&&0x2!==_0x2bb7e0)return 0x1===_0x2bb7e0&&_0x2b9bca['isXMLDoc'](_0x34d980)||(_0x5b82c6=_0x2b9bca['propFix'][_0x5b82c6]||_0x5b82c6,_0x56476f=_0x2b9bca['propHooks'][_0x5b82c6]),void 0x0!==_0x3f13c7?_0x56476f&&'set'in _0x56476f&&void 0x0!==(_0x4bc817=_0x56476f['set'](_0x34d980,_0x3f13c7,_0x5b82c6))?_0x4bc817:_0x34d980[_0x5b82c6]=_0x3f13c7:_0x56476f&&'get'in _0x56476f&&null!==(_0x4bc817=_0x56476f['get'](_0x34d980,_0x5b82c6))?_0x4bc817:_0x34d980[_0x5b82c6];

},'propHooks':{
'tabIndex':{
'get':function(_0x3aa0ce){
var _0x4ab399=_0x2b9bca['find']['attr'](_0x3aa0ce,'tabindex');
return _0x4ab399?parseInt(_0x4ab399,0xa):_0x2bc538['test'](_0x3aa0ce['nodeName'])||_0x25de6a['test'](_0x3aa0ce['nodeName'])&&_0x3aa0ce['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x3a873c['optSelected']||(_0x2b9bca['propHooks']['selected']={
'get':function(_0xeb840c){
return _0xeb840c=_0xeb840c['parentNode'],(_0xeb840c&&_0xeb840c['parentNode']&&_0xeb840c['parentNode']['selectedIndex'],null);

},'set':function(_0x121080){
_0x121080=_0x121080['parentNode'],_0x121080&&(_0x121080['selectedIndex'],_0x121080['parentNode']&&_0x121080['parentNode']['selectedIndex']);

}
}),_0x2b9bca['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x2b9bca['propFix'][this['toLowerCase']()]=this;

}),_0x2b9bca['fn']['extend']({
'addClass':function(_0x873d4){
var _0x54521e,_0x2caf6f,_0x1be6bc,_0x413259,_0x5bbc6b,_0x3e416f,_0x29f4ed=0x0;
if(_0x2b9bca['isFunction'](_0x873d4))return this['each'](function(_0x4aa2d2){
_0x2b9bca(this)['addClass'](_0x873d4['call'](this,_0x4aa2d2,_0x57b925(this)));

});
if('string'==typeof _0x873d4&&_0x873d4){
for(_0x54521e=_0x873d4['match'](_0x146d4f)||[];
_0x2caf6f=this[_0x29f4ed++];
)if(_0x413259=_0x57b925(_0x2caf6f),_0x1be6bc=0x1===_0x2caf6f['nodeType']&&'\x20'+_0x4ae60b(_0x413259)+'\x20'){
for(_0x3e416f=0x0;
_0x5bbc6b=_0x54521e[_0x3e416f++];
)0x0>_0x1be6bc['indexOf']('\x20'+_0x5bbc6b+'\x20')&&(_0x1be6bc+=_0x5bbc6b+'\x20');
_0x1be6bc=_0x4ae60b(_0x1be6bc),_0x413259!==_0x1be6bc&&_0x2caf6f['setAttribute']('class',_0x1be6bc);

}
}return this;

},'removeClass':function(_0x316d2b){
var _0x22e073,_0x57020e,_0x4665c3,_0x36bea0,_0x11bd1f,_0xf3c801,_0x131ff3=0x0;
if(_0x2b9bca['isFunction'](_0x316d2b))return this['each'](function(_0x530fa6){
_0x2b9bca(this)['removeClass'](_0x316d2b['call'](this,_0x530fa6,_0x57b925(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x316d2b&&_0x316d2b){
for(_0x22e073=_0x316d2b['match'](_0x146d4f)||[];
_0x57020e=this[_0x131ff3++];
)if(_0x36bea0=_0x57b925(_0x57020e),_0x4665c3=0x1===_0x57020e['nodeType']&&'\x20'+_0x4ae60b(_0x36bea0)+'\x20'){
for(_0xf3c801=0x0;
_0x11bd1f=_0x22e073[_0xf3c801++];
)for(;
-0x1<_0x4665c3['indexOf']('\x20'+_0x11bd1f+'\x20');
)_0x4665c3=_0x4665c3['replace']('\x20'+_0x11bd1f+'\x20','\x20');
_0x4665c3=_0x4ae60b(_0x4665c3),_0x36bea0!==_0x4665c3&&_0x57020e['setAttribute']('class',_0x4665c3);

}
}return this;

},'toggleClass':function(_0x4624a4,_0x4e0db3){
var _0x29fb61=typeof _0x4624a4;
return'boolean'==typeof _0x4e0db3&&'string'===_0x29fb61?_0x4e0db3?this['addClass'](_0x4624a4):this['removeClass'](_0x4624a4):_0x2b9bca['isFunction'](_0x4624a4)?this['each'](function(_0x1cbe1d){
_0x2b9bca(this)['toggleClass'](_0x4624a4['call'](this,_0x1cbe1d,_0x57b925(this),_0x4e0db3),_0x4e0db3);

}):this['each'](function(){
var _0x31b5e9,_0x1d7439,_0x153d71,_0x23a0df;
if('string'===_0x29fb61){
_0x1d7439=0x0,_0x153d71=_0x2b9bca(this);
for(_0x23a0df=_0x4624a4['match'](_0x146d4f)||[];
_0x31b5e9=_0x23a0df[_0x1d7439++];
)_0x153d71['hasClass'](_0x31b5e9)?_0x153d71['removeClass'](_0x31b5e9):_0x153d71['addClass'](_0x31b5e9);

}else void 0x0!==_0x4624a4&&'boolean'!==_0x29fb61||(_0x31b5e9=_0x57b925(this),_0x31b5e9&&_0xbadd5f['set'](this,'__className__',_0x31b5e9),this['setAttribute']&&this['setAttribute']('class',_0x31b5e9||!0x1===_0x4624a4?'':_0xbadd5f['get'](this,'__className__')||''));

});

},'hasClass':function(_0x6b9cb6){
var _0x5805ec,_0x318498=0x0;
for(_0x6b9cb6='\x20'+_0x6b9cb6+'\x20';
_0x5805ec=this[_0x318498++];
)if(0x1===_0x5805ec['nodeType']&&-0x1<('\x20'+_0x4ae60b(_0x57b925(_0x5805ec))+'\x20')['indexOf'](_0x6b9cb6))return!0x0;
return!0x1;

}
});
var _0x26046e=/\r/g;
_0x2b9bca['fn']['extend']({
'val':function(_0x2ef17c){
var _0x2bd8fe,_0x145694,_0x440408,_0x227d03=this[0x0];
if(arguments['length'])return _0x440408=_0x2b9bca['isFunction'](_0x2ef17c),this['each'](function(_0x59e4e3){
var _0x42c85c;
0x1===this['nodeType']&&(_0x42c85c=_0x440408?_0x2ef17c['call'](this,_0x59e4e3,_0x2b9bca(this)['val']()):_0x2ef17c,null==_0x42c85c?_0x42c85c='':'number'==typeof _0x42c85c?_0x42c85c+='':Array['isArray'](_0x42c85c)&&(_0x42c85c=_0x2b9bca['map'](_0x42c85c,function(_0x301ec1){
return null==_0x301ec1?'':_0x301ec1+'';

})),_0x2bd8fe=_0x2b9bca['valHooks'][this['type']]||_0x2b9bca['valHooks'][this['nodeName']['toLowerCase']()],_0x2bd8fe&&'set'in _0x2bd8fe&&void 0x0!==_0x2bd8fe['set'](this,_0x42c85c,'value')||(this['value']=_0x42c85c));

});
if(_0x227d03)return _0x2bd8fe=_0x2b9bca['valHooks'][_0x227d03['type']]||_0x2b9bca['valHooks'][_0x227d03['nodeName']['toLowerCase']()],_0x2bd8fe&&'get'in _0x2bd8fe&&void 0x0!==(_0x145694=_0x2bd8fe['get'](_0x227d03,'value'))?_0x145694:(_0x145694=_0x227d03['value'],'string'==typeof _0x145694?_0x145694['replace'](_0x26046e,''):null==_0x145694?'':_0x145694);

}
}),_0x2b9bca['extend']({
'valHooks':{
'option':{
'get':function(_0xae4903){
var _0x5958b1=_0x2b9bca['find']['attr'](_0xae4903,'value');
return null!=_0x5958b1?_0x5958b1:_0x4ae60b(_0x2b9bca['text'](_0xae4903));

}
},'select':{
'get':function(_0x28d546){
var _0x5e72eb,_0x511479,_0x11e0fa=_0x28d546['options'],_0x575859=_0x28d546['selectedIndex'],_0x44b755='select-one'===_0x28d546['type'],_0x1f678e=_0x44b755?null:[],_0x5d794e=_0x44b755?_0x575859+0x1:_0x11e0fa['length'];
for(_0x511479=0x0>_0x575859?_0x5d794e:_0x44b755?_0x575859:0x0;
_0x511479<_0x5d794e;
_0x511479++)if(_0x5e72eb=_0x11e0fa[_0x511479],(_0x5e72eb['selected']||_0x511479===_0x575859)&&!_0x5e72eb['disabled']&&(!_0x5e72eb['parentNode']['disabled']||!_0xebd0c(_0x5e72eb['parentNode'],'optgroup'))){
if(_0x28d546=_0x2b9bca(_0x5e72eb)['val'](),_0x44b755)return _0x28d546;
_0x1f678e['push'](_0x28d546);

}return _0x1f678e;

},'set':function(_0x4631b6,_0x32f7fc){
for(var _0x153f48,_0x1071ed,_0x4b8491=_0x4631b6['options'],_0x8b04b2=_0x2b9bca['makeArray'](_0x32f7fc),_0x3b0a0e=_0x4b8491['length'];
_0x3b0a0e--;
)_0x1071ed=_0x4b8491[_0x3b0a0e],(_0x1071ed['selected']=-0x1<_0x2b9bca['inArray'](_0x2b9bca['valHooks']['option']['get'](_0x1071ed),_0x8b04b2))&&(_0x153f48=!0x0);
return _0x153f48||(_0x4631b6['selectedIndex']=-0x1),_0x8b04b2;

}
}
}
}),_0x2b9bca['each'](['radio','checkbox'],function(){
_0x2b9bca['valHooks'][this]={
'set':function(_0x1aa043,_0x34d16b){
if(Array['isArray'](_0x34d16b))return _0x1aa043['checked']=-0x1<_0x2b9bca['inArray'](_0x2b9bca(_0x1aa043)['val'](),_0x34d16b);

}
},_0x3a873c['checkOn']||(_0x2b9bca['valHooks'][this]['get']=function(_0x10fefa){
return null===_0x10fefa['getAttribute']('value')?'on':_0x10fefa['value'];

});

});
var _0x56dfac=/^(?:focusinfocus|focusoutblur)$/;
_0x2b9bca['extend'](_0x2b9bca['event'],{
'trigger':function(_0x54157b,_0x4d54c4,_0x2a7613,_0x152101){
var _0x51c9c0,_0x234747,_0x450a78,_0xaaf9ce,_0x1fae5c,_0x18e92d,_0xef7fcc,_0x4a11bf=[_0x2a7613||_0x396cc9],_0x23366b=_0xd9cf3f['call'](_0x54157b,'type')?_0x54157b['type']:_0x54157b;
_0x51c9c0=_0xd9cf3f['call'](_0x54157b,'namespace')?_0x54157b['namespace']['split']('.'):[];
if(_0x234747=_0x450a78=_0x2a7613=_0x2a7613||_0x396cc9,0x3!==_0x2a7613['nodeType']&&0x8!==_0x2a7613['nodeType']&&!_0x56dfac['test'](_0x23366b+_0x2b9bca['event']['triggered'])&&(-0x1<_0x23366b['indexOf']('.')&&(_0x51c9c0=_0x23366b['split']('.'),_0x23366b=_0x51c9c0['shift'](),_0x51c9c0['sort']()),_0x1fae5c=0x0>_0x23366b['indexOf'](':')&&'on'+_0x23366b,_0x54157b=_0x54157b[_0x2b9bca['expando']]?_0x54157b:new _0x2b9bca['Event'](_0x23366b,'object'==typeof _0x54157b&&_0x54157b),_0x54157b['isTrigger']=_0x152101?0x2:0x3,_0x54157b['namespace']=_0x51c9c0['join']('.'),_0x54157b['rnamespace']=_0x54157b['namespace']?RegExp('(^|\x5c.)'+_0x51c9c0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x54157b['result']=void 0x0,_0x54157b['target']||(_0x54157b['target']=_0x2a7613),_0x4d54c4=null==_0x4d54c4?[_0x54157b]:_0x2b9bca['makeArray'](_0x4d54c4,[_0x54157b]),_0xef7fcc=_0x2b9bca['event']['special'][_0x23366b]||{

},_0x152101||!_0xef7fcc['trigger']||!0x1!==_0xef7fcc['trigger']['apply'](_0x2a7613,_0x4d54c4))){
if(!_0x152101&&!_0xef7fcc['noBubble']&&!_0x2b9bca['isWindow'](_0x2a7613)){
_0xaaf9ce=_0xef7fcc['delegateType']||_0x23366b;
for(_0x56dfac['test'](_0xaaf9ce+_0x23366b)||(_0x234747=_0x234747['parentNode']);
_0x234747;
_0x234747=_0x234747['parentNode'])_0x4a11bf['push'](_0x234747),_0x450a78=_0x234747;
_0x450a78===(_0x2a7613['ownerDocument']||_0x396cc9)&&_0x4a11bf['push'](_0x450a78['defaultView']||_0x450a78['parentWindow']||_0xf5fed9);

}for(_0x51c9c0=0x0;
(_0x234747=_0x4a11bf[_0x51c9c0++])&&!_0x54157b['isPropagationStopped']();
)_0x54157b['type']=0x1<_0x51c9c0?_0xaaf9ce:_0xef7fcc['bindType']||_0x23366b,(_0x18e92d=(_0xbadd5f['get'](_0x234747,'events')||{

})[_0x54157b['type']]&&_0xbadd5f['get'](_0x234747,'handle'))&&_0x18e92d['apply'](_0x234747,_0x4d54c4),(_0x18e92d=_0x1fae5c&&_0x234747[_0x1fae5c])&&_0x18e92d['apply']&&_0x26dafb(_0x234747)&&(_0x54157b['result']=_0x18e92d['apply'](_0x234747,_0x4d54c4),!0x1===_0x54157b['result']&&_0x54157b['preventDefault']());
return _0x54157b['type']=_0x23366b,_0x152101||_0x54157b['isDefaultPrevented']()||_0xef7fcc['_default']&&!0x1!==_0xef7fcc['_default']['apply'](_0x4a11bf['pop'](),_0x4d54c4)||!_0x26dafb(_0x2a7613)||_0x1fae5c&&_0x2b9bca['isFunction'](_0x2a7613[_0x23366b])&&!_0x2b9bca['isWindow'](_0x2a7613)&&(_0x450a78=_0x2a7613[_0x1fae5c],_0x450a78&&(_0x2a7613[_0x1fae5c]=null),_0x2b9bca['event']['triggered']=_0x23366b,_0x2a7613[_0x23366b](),_0x2b9bca['event']['triggered']=void 0x0,_0x450a78&&(_0x2a7613[_0x1fae5c]=_0x450a78)),_0x54157b['result'];

}
},'simulate':function(_0x1510b8,_0x64d008,_0x2e8d95){
_0x1510b8=_0x2b9bca['extend'](new _0x2b9bca['Event'](),_0x2e8d95,{
'type':_0x1510b8,'isSimulated':!0x0
}),_0x2b9bca['event']['trigger'](_0x1510b8,null,_0x64d008);

}
}),_0x2b9bca['fn']['extend']({
'trigger':function(_0x2ab356,_0x3c5c16){
return this['each'](function(){
_0x2b9bca['event']['trigger'](_0x2ab356,_0x3c5c16,this);

});

},'triggerHandler':function(_0x4a0740,_0x400616){
var _0x1b751b=this[0x0];
if(_0x1b751b)return _0x2b9bca['event']['trigger'](_0x4a0740,_0x400616,_0x1b751b,!0x0);

}
}),_0x2b9bca['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x5033b0,_0xf0aef6){
_0x2b9bca['fn'][_0xf0aef6]=function(_0x2b2ed6,_0x3b366c){
return 0x0<arguments['length']?this['on'](_0xf0aef6,null,_0x2b2ed6,_0x3b366c):this['trigger'](_0xf0aef6);

};

}),_0x2b9bca['fn']['extend']({
'hover':function(_0xb38b9b,_0x395614){
return this['mouseenter'](_0xb38b9b)['mouseleave'](_0x395614||_0xb38b9b);

}
}),_0x3a873c['focusin']='onfocusin'in _0xf5fed9,_0x3a873c['focusin']||_0x2b9bca['each']({
'focus':'focusin','blur':'focusout'
},function(_0x265e74,_0x58ff1c){
var _0x472e9e=function(_0x766057){
_0x2b9bca['event']['simulate'](_0x58ff1c,_0x766057['target'],_0x2b9bca['event']['fix'](_0x766057));

};
_0x2b9bca['event']['special'][_0x58ff1c]={
'setup':function(){
var _0x33f08f=this['ownerDocument']||this,_0x46e59c=_0xbadd5f['access'](_0x33f08f,_0x58ff1c);
_0x46e59c||_0x33f08f['addEventListener'](_0x265e74,_0x472e9e,!0x0),_0xbadd5f['access'](_0x33f08f,_0x58ff1c,(_0x46e59c||0x0)+0x1);

},'teardown':function(){
var _0x254449=this['ownerDocument']||this,_0x5334f3=_0xbadd5f['access'](_0x254449,_0x58ff1c)-0x1;
_0x5334f3?_0xbadd5f['access'](_0x254449,_0x58ff1c,_0x5334f3):(_0x254449['removeEventListener'](_0x265e74,_0x472e9e,!0x0),_0xbadd5f['remove'](_0x254449,_0x58ff1c));

}
};

});
var _0x3ae9f0=_0xf5fed9['location'],_0x582eb4=_0x2b9bca['now'](),_0x391880=/\?/;
_0x2b9bca['parseXML']=function(_0x4240ff){
var _0x352be9;
if(!_0x4240ff||'string'!=typeof _0x4240ff)return null;
try{
_0x352be9=new _0xf5fed9['DOMParser']()['parseFromString'](_0x4240ff,'text/xml');

}catch(_0x333f1f){
_0x352be9=void 0x0;

}return _0x352be9&&!_0x352be9['getElementsByTagName']('parsererror')['length']||_0x2b9bca['error']('Invalid\x20XML:\x20'+_0x4240ff),_0x352be9;

};
var _0x2aa659=/\[\]$/,_0x5508b5=/\r?\n/g,_0x6e175c=/^(?:submit|button|image|reset|file)$/i,_0x58e233=/^(?:input|select|textarea|keygen)/i;
_0x2b9bca['param']=function(_0x55096e,_0x32a3ab){
var _0x578155,_0x3fd238=[],_0x5836fe=function(_0x419881,_0x5ac484){
var _0x17d90e=_0x2b9bca['isFunction'](_0x5ac484)?_0x5ac484():_0x5ac484;
_0x3fd238[_0x3fd238['length']]=encodeURIComponent(_0x419881)+'='+encodeURIComponent(null==_0x17d90e?'':_0x17d90e);

};
if(Array['isArray'](_0x55096e)||_0x55096e['jquery']&&!_0x2b9bca['isPlainObject'](_0x55096e))_0x2b9bca['each'](_0x55096e,function(){
_0x5836fe(this['name'],this['value']);

});
else{
for(_0x578155 in _0x55096e)_0x71392c(_0x578155,_0x55096e[_0x578155],_0x32a3ab,_0x5836fe);

}return _0x3fd238['join']('&');

},_0x2b9bca['fn']['extend']({
'serialize':function(){
return _0x2b9bca['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xa787e8=_0x2b9bca['prop'](this,'elements');
return _0xa787e8?_0x2b9bca['makeArray'](_0xa787e8):this;

})['filter'](function(){
var _0x1b7f20=this['type'];
return this['name']&&!_0x2b9bca(this)['is'](':disabled')&&_0x58e233['test'](this['nodeName'])&&!_0x6e175c['test'](_0x1b7f20)&&(this['checked']||!_0x2eca62['test'](_0x1b7f20));

})['map'](function(_0x1070f0,_0x54faba){
var _0x59cf33=_0x2b9bca(this)['val']();
return null==_0x59cf33?null:Array['isArray'](_0x59cf33)?_0x2b9bca['map'](_0x59cf33,function(_0x3b4a42){
return{
'name':_0x54faba['name'],'value':_0x3b4a42['replace'](_0x5508b5,'\x0d\x0a')
};

}):{
'name':_0x54faba['name'],'value':_0x59cf33['replace'](_0x5508b5,'\x0d\x0a')
};

})['get']();

}
});
var _0x4f4fe8=/%20/g,_0x563d7d=/#.*$/,_0x444cf2=/([?&])_=[^&]*/,_0x2ba4a7=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1f606f=/^(?:GET|HEAD)$/,_0xd0cd0f=/^\/\//,_0x4b589e={

},_0x3ac5f1={

},_0xb4df5e='*/'['concat']('*'),_0x37373b=_0x396cc9['createElement']('a');
_0x37373b['href']=_0x3ae9f0['href'],_0x2b9bca['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3ae9f0['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3ae9f0['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xb4df5e,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x2b9bca['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x5d290f,_0x339b41){
return _0x339b41?_0x8b69ef(_0x8b69ef(_0x5d290f,_0x2b9bca['ajaxSettings']),_0x339b41):_0x8b69ef(_0x2b9bca['ajaxSettings'],_0x5d290f);

},'ajaxPrefilter':_0x4989f4(_0x4b589e),'ajaxTransport':_0x4989f4(_0x3ac5f1),'ajax':function(_0x5bd89f,_0x3ae73b){
function _0x1ae030(_0x574c32,_0x21dd98,_0x51fd45,_0x36f687){
var _0x388a42,_0x19beff,_0x282df9,_0x4a59b2,_0x4cc0bb=_0x21dd98;
if(!_0x191663){
_0x191663=!0x0,_0x462c38&&_0xf5fed9['clearTimeout'](_0x462c38),_0x2732a1=void 0x0,_0x6672f2=_0x36f687||'',_0x47dcb3['readyState']=0x0<_0x574c32?0x4:0x0,_0x36f687=0xc8<=_0x574c32&&0x12c>_0x574c32||0x130===_0x574c32;
if(_0x51fd45){
_0x282df9=_0x207f04;
for(var _0x504e53=_0x47dcb3,_0x428256,_0x2fa371,_0x26fff3,_0x156a35,_0x4a0b97=_0x282df9['contents'],_0x47b4f9=_0x282df9['dataTypes'];
'*'===_0x47b4f9[0x0];
)_0x47b4f9['shift'](),void 0x0===_0x428256&&(_0x428256=_0x282df9['mimeType']||_0x504e53['getResponseHeader']('Content-Type'));
if(_0x428256){
for(_0x2fa371 in _0x4a0b97)if(_0x4a0b97[_0x2fa371]&&_0x4a0b97[_0x2fa371]['test'](_0x428256)){
_0x47b4f9['unshift'](_0x2fa371);
break;

}
}if(_0x47b4f9[0x0]in _0x51fd45)_0x26fff3=_0x47b4f9[0x0];
else{
for(_0x2fa371 in _0x51fd45){
if(!_0x47b4f9[0x0]||_0x282df9['converters'][_0x2fa371+'\x20'+_0x47b4f9[0x0]]){
_0x26fff3=_0x2fa371;
break;

}_0x156a35||(_0x156a35=_0x2fa371);

}_0x26fff3=_0x26fff3||_0x156a35;

}_0x282df9=_0x51fd45=_0x26fff3?(_0x26fff3!==_0x47b4f9[0x0]&&_0x47b4f9['unshift'](_0x26fff3),_0x51fd45[_0x26fff3]):void 0x0;

}var _0x1bdfae;
_0x3c4ac9:{
_0x51fd45=_0x207f04,_0x428256=_0x282df9,_0x2fa371=_0x47dcb3,_0x26fff3=_0x36f687;
var _0x111b0f,_0x12bf6a,_0x309283;
_0x282df9={

},_0x504e53=_0x51fd45['dataTypes']['slice']();
if(_0x504e53[0x1]){
for(_0x111b0f in _0x51fd45['converters'])_0x282df9[_0x111b0f['toLowerCase']()]=_0x51fd45['converters'][_0x111b0f];

}for(_0x156a35=_0x504e53['shift']();
_0x156a35;
)if(_0x51fd45['responseFields'][_0x156a35]&&(_0x2fa371[_0x51fd45['responseFields'][_0x156a35]]=_0x428256),!_0x309283&&_0x26fff3&&_0x51fd45['dataFilter']&&(_0x428256=_0x51fd45['dataFilter'](_0x428256,_0x51fd45['dataType'])),_0x309283=_0x156a35,_0x156a35=_0x504e53['shift']()){
if('*'===_0x156a35)_0x156a35=_0x309283;
else{
if('*'!==_0x309283&&_0x309283!==_0x156a35){
if(_0x111b0f=_0x282df9[_0x309283+'\x20'+_0x156a35]||_0x282df9['*\x20'+_0x156a35],!_0x111b0f){
for(_0x1bdfae in _0x282df9)if(_0x12bf6a=_0x1bdfae['split']('\x20'),_0x12bf6a[0x1]===_0x156a35&&(_0x111b0f=_0x282df9[_0x309283+'\x20'+_0x12bf6a[0x0]]||_0x282df9['*\x20'+_0x12bf6a[0x0]])){
!0x0===_0x111b0f?_0x111b0f=_0x282df9[_0x1bdfae]:!0x0!==_0x282df9[_0x1bdfae]&&(_0x156a35=_0x12bf6a[0x0],_0x504e53['unshift'](_0x12bf6a[0x1]));
break;

}
}if(!0x0!==_0x111b0f){
if(_0x111b0f&&_0x51fd45['throws'])_0x428256=_0x111b0f(_0x428256);
else try{
_0x428256=_0x111b0f(_0x428256);

}catch(_0x1fc5f9){
_0x1bdfae={
'state':'parsererror','error':_0x111b0f?_0x1fc5f9:'No\x20conversion\x20from\x20'+_0x309283+'\x20to\x20'+_0x156a35
};
break _0x3c4ac9;

}
}
}
}
}_0x1bdfae={
'state':'success','data':_0x428256
};

}_0x282df9=_0x1bdfae,_0x36f687?(_0x207f04['ifModified']&&(_0x4a59b2=_0x47dcb3['getResponseHeader']('Last-Modified'),_0x4a59b2&&(_0x2b9bca['lastModified'][_0x3f0796]=_0x4a59b2),_0x4a59b2=_0x47dcb3['getResponseHeader']('etag'),_0x4a59b2&&(_0x2b9bca['etag'][_0x3f0796]=_0x4a59b2)),0xcc===_0x574c32||'HEAD'===_0x207f04['type']?_0x4cc0bb='nocontent':0x130===_0x574c32?_0x4cc0bb='notmodified':(_0x4cc0bb=_0x282df9['state'],_0x388a42=_0x282df9['data'],_0x19beff=_0x282df9['error'],_0x36f687=!_0x19beff)):(_0x19beff=_0x4cc0bb,!_0x574c32&&_0x4cc0bb||(_0x4cc0bb='error',0x0>_0x574c32&&(_0x574c32=0x0))),_0x47dcb3['status']=_0x574c32,_0x47dcb3['statusText']=(_0x21dd98||_0x4cc0bb)+'',_0x36f687?_0x2be7dc['resolveWith'](_0x1f7635,[_0x388a42,_0x4cc0bb,_0x47dcb3]):_0x2be7dc['rejectWith'](_0x1f7635,[_0x47dcb3,_0x4cc0bb,_0x19beff]),_0x47dcb3['statusCode'](_0xcf8476),_0xcf8476=void 0x0,_0x437cde&&_0x3108b1['trigger'](_0x36f687?'ajaxSuccess':'ajaxError',[_0x47dcb3,_0x207f04,_0x36f687?_0x388a42:_0x19beff]),_0x3de2a9['fireWith'](_0x1f7635,[_0x47dcb3,_0x4cc0bb]),_0x437cde&&(_0x3108b1['trigger']('ajaxComplete',[_0x47dcb3,_0x207f04]),--_0x2b9bca['active']||_0x2b9bca['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x5bd89f&&(_0x3ae73b=_0x5bd89f,_0x5bd89f=void 0x0),_0x3ae73b=_0x3ae73b||{

};
var _0x2732a1,_0x3f0796,_0x6672f2,_0xae178a,_0x462c38,_0x146f0e,_0x191663,_0x437cde,_0x29a5b3,_0x131940,_0x207f04=_0x2b9bca['ajaxSetup']({

},_0x3ae73b),_0x1f7635=_0x207f04['context']||_0x207f04,_0x3108b1=_0x207f04['context']&&(_0x1f7635['nodeType']||_0x1f7635['jquery'])?_0x2b9bca(_0x1f7635):_0x2b9bca['event'],_0x2be7dc=_0x2b9bca['Deferred'](),_0x3de2a9=_0x2b9bca['Callbacks']('once\x20memory'),_0xcf8476=_0x207f04['statusCode']||{

},_0x48774f={

},_0xa8127e={

},_0x1cfdab='canceled',_0x47dcb3={
'readyState':0x0,'getResponseHeader':function(_0xfcc22e){
var _0x4dff9f;
if(_0x191663){
if(!_0xae178a){
for(_0xae178a={

};
_0x4dff9f=_0x2ba4a7['exec'](_0x6672f2);
)_0xae178a[_0x4dff9f[0x1]['toLowerCase']()]=_0x4dff9f[0x2];

}_0x4dff9f=_0xae178a[_0xfcc22e['toLowerCase']()];

}return null==_0x4dff9f?null:_0x4dff9f;

},'getAllResponseHeaders':function(){
return _0x191663?_0x6672f2:null;

},'setRequestHeader':function(_0x3b64e0,_0x491a3d){
return null==_0x191663&&(_0x3b64e0=_0xa8127e[_0x3b64e0['toLowerCase']()]=_0xa8127e[_0x3b64e0['toLowerCase']()]||_0x3b64e0,_0x48774f[_0x3b64e0]=_0x491a3d),this;

},'overrideMimeType':function(_0x251309){
return null==_0x191663&&(_0x207f04['mimeType']=_0x251309),this;

},'statusCode':function(_0x40e14b){
var _0x168780;
if(_0x40e14b){
if(_0x191663)_0x47dcb3['always'](_0x40e14b[_0x47dcb3['status']]);
else{
for(_0x168780 in _0x40e14b)_0xcf8476[_0x168780]=[_0xcf8476[_0x168780],_0x40e14b[_0x168780]];

}
}return this;

},'abort':function(_0x5561b8){
return _0x5561b8=_0x5561b8||_0x1cfdab,(_0x2732a1&&_0x2732a1['abort'](_0x5561b8),_0x1ae030(0x0,_0x5561b8),this);

}
};
if(_0x2be7dc['promise'](_0x47dcb3),_0x207f04['url']=((_0x5bd89f||_0x207f04['url']||_0x3ae9f0['href'])+'')['replace'](_0xd0cd0f,_0x3ae9f0['protocol']+'//'),_0x207f04['type']=_0x3ae73b['method']||_0x3ae73b['type']||_0x207f04['method']||_0x207f04['type'],_0x207f04['dataTypes']=(_0x207f04['dataType']||'*')['toLowerCase']()['match'](_0x146d4f)||[''],null==_0x207f04['crossDomain']){
_0x146f0e=_0x396cc9['createElement']('a');
try{
_0x146f0e['href']=_0x207f04['url'],_0x146f0e['href']=_0x146f0e['href'],_0x207f04['crossDomain']=_0x37373b['protocol']+'//'+_0x37373b['host']!=_0x146f0e['protocol']+'//'+_0x146f0e['host'];

}catch(_0x3b1dbe){
_0x207f04['crossDomain']=!0x0;

}
}if(_0x207f04['data']&&_0x207f04['processData']&&'string'!=typeof _0x207f04['data']&&(_0x207f04['data']=_0x2b9bca['param'](_0x207f04['data'],_0x207f04['traditional'])),_0x290ba1(_0x4b589e,_0x207f04,_0x3ae73b,_0x47dcb3),_0x191663)return _0x47dcb3;
(_0x437cde=_0x2b9bca['event']&&_0x207f04['global'])&&0x0===_0x2b9bca['active']++&&_0x2b9bca['event']['trigger']('ajaxStart'),_0x207f04['type']=_0x207f04['type']['toUpperCase'](),_0x207f04['hasContent']=!_0x1f606f['test'](_0x207f04['type']),_0x3f0796=_0x207f04['url']['replace'](_0x563d7d,''),_0x207f04['hasContent']?_0x207f04['data']&&_0x207f04['processData']&&0x0===(_0x207f04['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x207f04['data']=_0x207f04['data']['replace'](_0x4f4fe8,'+')):(_0x131940=_0x207f04['url']['slice'](_0x3f0796['length']),_0x207f04['data']&&(_0x3f0796+=(_0x391880['test'](_0x3f0796)?'&':'?')+_0x207f04['data'],delete _0x207f04['data']),!0x1===_0x207f04['cache']&&(_0x3f0796=_0x3f0796['replace'](_0x444cf2,'$1'),_0x131940=(_0x391880['test'](_0x3f0796)?'&':'?')+'_='+_0x582eb4++ +_0x131940),_0x207f04['url']=_0x3f0796+_0x131940),_0x207f04['ifModified']&&(_0x2b9bca['lastModified'][_0x3f0796]&&_0x47dcb3['setRequestHeader']('If-Modified-Since',_0x2b9bca['lastModified'][_0x3f0796]),_0x2b9bca['etag'][_0x3f0796]&&_0x47dcb3['setRequestHeader']('If-None-Match',_0x2b9bca['etag'][_0x3f0796])),(_0x207f04['data']&&_0x207f04['hasContent']&&!0x1!==_0x207f04['contentType']||_0x3ae73b['contentType'])&&_0x47dcb3['setRequestHeader']('Content-Type',_0x207f04['contentType']),_0x47dcb3['setRequestHeader']('Accept',_0x207f04['dataTypes'][0x0]&&_0x207f04['accepts'][_0x207f04['dataTypes'][0x0]]?_0x207f04['accepts'][_0x207f04['dataTypes'][0x0]]+('*'!==_0x207f04['dataTypes'][0x0]?',\x20'+_0xb4df5e+';
\x20q=0.01':''):_0x207f04['accepts']['*']);
for(_0x29a5b3 in _0x207f04['headers'])_0x47dcb3['setRequestHeader'](_0x29a5b3,_0x207f04['headers'][_0x29a5b3]);
if(_0x207f04['beforeSend']&&(!0x1===_0x207f04['beforeSend']['call'](_0x1f7635,_0x47dcb3,_0x207f04)||_0x191663))return _0x47dcb3['abort']();
if(_0x1cfdab='abort',_0x3de2a9['add'](_0x207f04['complete']),_0x47dcb3['done'](_0x207f04['success']),_0x47dcb3['fail'](_0x207f04['error']),_0x2732a1=_0x290ba1(_0x3ac5f1,_0x207f04,_0x3ae73b,_0x47dcb3)){
if(_0x47dcb3['readyState']=0x1,_0x437cde&&_0x3108b1['trigger']('ajaxSend',[_0x47dcb3,_0x207f04]),_0x191663)return _0x47dcb3;
_0x207f04['async']&&0x0<_0x207f04['timeout']&&(_0x462c38=_0xf5fed9['setTimeout'](function(){
_0x47dcb3['abort']('timeout');

},_0x207f04['timeout']));
try{
_0x191663=!0x1,_0x2732a1['send'](_0x48774f,_0x1ae030);

}catch(_0x453cd0){
if(_0x191663)throw _0x453cd0;
_0x1ae030(-0x1,_0x453cd0);

}
}else _0x1ae030(-0x1,'No\x20Transport');
return _0x47dcb3;

},'getJSON':function(_0x5dea66,_0xf0121f,_0x1edb9e){
return _0x2b9bca['get'](_0x5dea66,_0xf0121f,_0x1edb9e,'json');

},'getScript':function(_0x44b269,_0x5acde9){
return _0x2b9bca['get'](_0x44b269,void 0x0,_0x5acde9,'script');

}
}),_0x2b9bca['each'](['get','post'],function(_0x24ede2,_0x3d8f76){
_0x2b9bca[_0x3d8f76]=function(_0x55ed71,_0x2e159f,_0x4021c2,_0x599098){
return _0x2b9bca['isFunction'](_0x2e159f)&&(_0x599098=_0x599098||_0x4021c2,_0x4021c2=_0x2e159f,_0x2e159f=void 0x0),_0x2b9bca['ajax'](_0x2b9bca['extend']({
'url':_0x55ed71,'type':_0x3d8f76,'dataType':_0x599098,'data':_0x2e159f,'success':_0x4021c2
},_0x2b9bca['isPlainObject'](_0x55ed71)&&_0x55ed71));

};

}),_0x2b9bca['_evalUrl']=function(_0x2f351b){
return _0x2b9bca['ajax']({
'url':_0x2f351b,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x2b9bca['fn']['extend']({
'wrapAll':function(_0x3e8688){
var _0x28b1ce;
return this[0x0]&&(_0x2b9bca['isFunction'](_0x3e8688)&&(_0x3e8688=_0x3e8688['call'](this[0x0])),_0x28b1ce=_0x2b9bca(_0x3e8688,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x28b1ce['insertBefore'](this[0x0]),_0x28b1ce['map'](function(){
for(var _0x3f1ab7=this;
_0x3f1ab7['firstElementChild'];
)_0x3f1ab7=_0x3f1ab7['firstElementChild'];
return _0x3f1ab7;

})['append'](this)),this;

},'wrapInner':function(_0x93c9d5){
return _0x2b9bca['isFunction'](_0x93c9d5)?this['each'](function(_0x25d483){
_0x2b9bca(this)['wrapInner'](_0x93c9d5['call'](this,_0x25d483));

}):this['each'](function(){
var _0x49185b=_0x2b9bca(this),_0x12007e=_0x49185b['contents']();
_0x12007e['length']?_0x12007e['wrapAll'](_0x93c9d5):_0x49185b['append'](_0x93c9d5);

});

},'wrap':function(_0x533e88){
var _0x55ccba=_0x2b9bca['isFunction'](_0x533e88);
return this['each'](function(_0xf527f2){
_0x2b9bca(this)['wrapAll'](_0x55ccba?_0x533e88['call'](this,_0xf527f2):_0x533e88);

});

},'unwrap':function(_0x59566c){
return this['parent'](_0x59566c)['not']('body')['each'](function(){
_0x2b9bca(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x2b9bca['expr']['pseudos']['hidden']=function(_0xd2f663){
return!_0x2b9bca['expr']['pseudos']['visible'](_0xd2f663);

},_0x2b9bca['expr']['pseudos']['visible']=function(_0x2165e2){
return!(!_0x2165e2['offsetWidth']&&!_0x2165e2['offsetHeight']&&!_0x2165e2['getClientRects']()['length']);

},_0x2b9bca['ajaxSettings']['xhr']=function(){
try{
return new _0xf5fed9['XMLHttpRequest']();

}catch(_0x5d9b04){

}
};
var _0x134a2c={
'0':0xc8,0x4c7:0xcc
},_0x2a97f6=_0x2b9bca['ajaxSettings']['xhr']();
_0x3a873c['cors']=!!_0x2a97f6&&'withCredentials'in _0x2a97f6,_0x3a873c['ajax']=_0x2a97f6=!!_0x2a97f6,_0x2b9bca['ajaxTransport'](function(_0x5b54b5){
var _0x359cd4,_0x1e212f;
if(_0x3a873c['cors']||_0x2a97f6&&!_0x5b54b5['crossDomain'])return{
'send':function(_0x4323dd,_0x30ab2d){
var _0x3692a,_0x21c6bd=_0x5b54b5['xhr']();
if(_0x21c6bd['open'](_0x5b54b5['type'],_0x5b54b5['url'],_0x5b54b5['async'],_0x5b54b5['username'],_0x5b54b5['password']),_0x5b54b5['xhrFields']){
for(_0x3692a in _0x5b54b5['xhrFields'])_0x21c6bd[_0x3692a]=_0x5b54b5['xhrFields'][_0x3692a];

}_0x5b54b5['mimeType']&&_0x21c6bd['overrideMimeType']&&_0x21c6bd['overrideMimeType'](_0x5b54b5['mimeType']),_0x5b54b5['crossDomain']||_0x4323dd['X-Requested-With']||(_0x4323dd['X-Requested-With']='XMLHttpRequest');
for(_0x3692a in _0x4323dd)_0x21c6bd['setRequestHeader'](_0x3692a,_0x4323dd[_0x3692a]);
_0x359cd4=function(_0x33f806){
return function(){
_0x359cd4&&(_0x359cd4=_0x1e212f=_0x21c6bd['onload']=_0x21c6bd['onerror']=_0x21c6bd['onabort']=_0x21c6bd['onreadystatechange']=null,'abort'===_0x33f806?_0x21c6bd['abort']():'error'===_0x33f806?'number'!=typeof _0x21c6bd['status']?_0x30ab2d(0x0,'error'):_0x30ab2d(_0x21c6bd['status'],_0x21c6bd['statusText']):_0x30ab2d(_0x134a2c[_0x21c6bd['status']]||_0x21c6bd['status'],_0x21c6bd['statusText'],'text'!==(_0x21c6bd['responseType']||'text')||'string'!=typeof _0x21c6bd['responseText']?{
'binary':_0x21c6bd['response']
}:{
'text':_0x21c6bd['responseText']
},_0x21c6bd['getAllResponseHeaders']()));

};

},_0x21c6bd['onload']=_0x359cd4(),_0x1e212f=_0x21c6bd['onerror']=_0x359cd4('error'),void 0x0!==_0x21c6bd['onabort']?_0x21c6bd['onabort']=_0x1e212f:_0x21c6bd['onreadystatechange']=function(){
0x4===_0x21c6bd['readyState']&&_0xf5fed9['setTimeout'](function(){
_0x359cd4&&_0x1e212f();

});

},_0x359cd4=_0x359cd4('abort');
try{
_0x21c6bd['send'](_0x5b54b5['hasContent']&&_0x5b54b5['data']||null);

}catch(_0x45eccb){
if(_0x359cd4)throw _0x45eccb;

}
},'abort':function(){
_0x359cd4&&_0x359cd4();

}
};

}),_0x2b9bca['ajaxPrefilter'](function(_0xd4e858){
_0xd4e858['crossDomain']&&(_0xd4e858['contents']['script']=!0x1);

}),_0x2b9bca['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0xd3cfe5){
return _0x2b9bca['globalEval'](_0xd3cfe5),_0xd3cfe5;

}
}
}),_0x2b9bca['ajaxPrefilter']('script',function(_0x1e7743){
void 0x0===_0x1e7743['cache']&&(_0x1e7743['cache']=!0x1),_0x1e7743['crossDomain']&&(_0x1e7743['type']='GET');

}),_0x2b9bca['ajaxTransport']('script',function(_0x3ba300){
if(_0x3ba300['crossDomain']){
var _0x217b01,_0x262a93;
return{
'send':function(_0xafdae9,_0x370897){
_0x217b01=_0x2b9bca('<script>')['prop']({
'charset':_0x3ba300['scriptCharset'],'src':_0x3ba300['url']
})['on']('load\x20error',_0x262a93=function(_0x103c1f){
_0x217b01['remove'](),_0x262a93=null,_0x103c1f&&_0x370897('error'===_0x103c1f['type']?0x194:0xc8,_0x103c1f['type']);

}),_0x396cc9['head']['appendChild'](_0x217b01[0x0]);

},'abort':function(){
_0x262a93&&_0x262a93();

}
};

}
});
var _0x23f3c2=[],_0x3857f0=/(=)\?(?=&|$)|\?\?/;
_0x2b9bca['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x12dd65=_0x23f3c2['pop']()||_0x2b9bca['expando']+'_'+_0x582eb4++;
return this[_0x12dd65]=!0x0,_0x12dd65;

}
}),_0x2b9bca['ajaxPrefilter']('json\x20jsonp',function(_0x5b5dd1,_0x5168e7,_0x51946d){
var _0x26c944,_0x9ce666,_0x2a23ff,_0x3ab3b2=!0x1!==_0x5b5dd1['jsonp']&&(_0x3857f0['test'](_0x5b5dd1['url'])?'url':'string'==typeof _0x5b5dd1['data']&&0x0===(_0x5b5dd1['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x3857f0['test'](_0x5b5dd1['data'])&&'data');
if(_0x3ab3b2||'jsonp'===_0x5b5dd1['dataTypes'][0x0])return _0x26c944=_0x5b5dd1['jsonpCallback']=_0x2b9bca['isFunction'](_0x5b5dd1['jsonpCallback'])?_0x5b5dd1['jsonpCallback']():_0x5b5dd1['jsonpCallback'],_0x3ab3b2?_0x5b5dd1[_0x3ab3b2]=_0x5b5dd1[_0x3ab3b2]['replace'](_0x3857f0,'$1'+_0x26c944):!0x1!==_0x5b5dd1['jsonp']&&(_0x5b5dd1['url']+=(_0x391880['test'](_0x5b5dd1['url'])?'&':'?')+_0x5b5dd1['jsonp']+'='+_0x26c944),_0x5b5dd1['converters']['script\x20json']=function(){
return _0x2a23ff||_0x2b9bca['error'](_0x26c944+'\x20was\x20not\x20called'),_0x2a23ff[0x0];

},_0x5b5dd1['dataTypes'][0x0]='json',_0x9ce666=_0xf5fed9[_0x26c944],_0xf5fed9[_0x26c944]=function(){
_0x2a23ff=arguments;

},_0x51946d['always'](function(){
void 0x0===_0x9ce666?_0x2b9bca(_0xf5fed9)['removeProp'](_0x26c944):_0xf5fed9[_0x26c944]=_0x9ce666,_0x5b5dd1[_0x26c944]&&(_0x5b5dd1['jsonpCallback']=_0x5168e7['jsonpCallback'],_0x23f3c2['push'](_0x26c944)),_0x2a23ff&&_0x2b9bca['isFunction'](_0x9ce666)&&_0x9ce666(_0x2a23ff[0x0]),_0x2a23ff=_0x9ce666=void 0x0;

}),'script';

});
var _0x57ec3b=_0x3a873c,_0x2a1f97,_0x1631cc=_0x396cc9['implementation']['createHTMLDocument']('')['body'];
_0x2a1f97=(_0x1631cc['innerHTML']='<form></form><form></form>',0x2===_0x1631cc['childNodes']['length']),_0x57ec3b['createHTMLDocument']=_0x2a1f97,_0x2b9bca['parseHTML']=function(_0x4be690,_0x4ef92b,_0x2f655e){
if('string'!=typeof _0x4be690)return[];
'boolean'==typeof _0x4ef92b&&(_0x2f655e=_0x4ef92b,_0x4ef92b=!0x1);
var _0xbe79ac,_0x1a2bcf,_0x5158eb;
return _0x4ef92b||(_0x3a873c['createHTMLDocument']?(_0x4ef92b=_0x396cc9['implementation']['createHTMLDocument'](''),_0xbe79ac=_0x4ef92b['createElement']('base'),_0xbe79ac['href']=_0x396cc9['location']['href'],_0x4ef92b['head']['appendChild'](_0xbe79ac)):_0x4ef92b=_0x396cc9),_0x1a2bcf=_0xd74c47['exec'](_0x4be690),_0x5158eb=!_0x2f655e&&[],_0x1a2bcf?[_0x4ef92b['createElement'](_0x1a2bcf[0x1])]:(_0x1a2bcf=_0x254ccb([_0x4be690],_0x4ef92b,_0x5158eb),_0x5158eb&&_0x5158eb['length']&&_0x2b9bca(_0x5158eb)['remove'](),_0x2b9bca['merge']([],_0x1a2bcf['childNodes']));

},_0x2b9bca['fn']['load']=function(_0x3d863e,_0x38f44d,_0x4f7039){
var _0x2aac1a,_0x5ca760,_0x72c4c1,_0x596025=this,_0x13a842=_0x3d863e['indexOf']('\x20');
return-0x1<_0x13a842&&(_0x2aac1a=_0x4ae60b(_0x3d863e['slice'](_0x13a842)),_0x3d863e=_0x3d863e['slice'](0x0,_0x13a842)),_0x2b9bca['isFunction'](_0x38f44d)?(_0x4f7039=_0x38f44d,_0x38f44d=void 0x0):_0x38f44d&&'object'==typeof _0x38f44d&&(_0x5ca760='POST'),0x0<_0x596025['length']&&_0x2b9bca['ajax']({
'url':_0x3d863e,'type':_0x5ca760||'GET','dataType':'html','data':_0x38f44d
})['done'](function(_0x368f24){
_0x72c4c1=arguments,_0x596025['html'](_0x2aac1a?_0x2b9bca('<div>')['append'](_0x2b9bca['parseHTML'](_0x368f24))['find'](_0x2aac1a):_0x368f24);

})['always'](_0x4f7039&&function(_0x54f8bd,_0x33767a){
_0x596025['each'](function(){
_0x4f7039['apply'](this,_0x72c4c1||[_0x54f8bd['responseText'],_0x33767a,_0x54f8bd]);

});

}),this;

},_0x2b9bca['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x35c75b,_0x4f518a){
_0x2b9bca['fn'][_0x4f518a]=function(_0x1af51e){
return this['on'](_0x4f518a,_0x1af51e);

};

}),_0x2b9bca['expr']['pseudos']['animated']=function(_0x3d33db){
return _0x2b9bca['grep'](_0x2b9bca['timers'],function(_0x2a3a0f){
return _0x3d33db===_0x2a3a0f['elem'];

})['length'];

},_0x2b9bca['offset']={
'setOffset':function(_0x394e36,_0xe3440,_0x4e50d8){
var _0x16752e,_0xb7251b,_0x448df6,_0x12b560,_0x2bb221,_0x20a97a,_0x2c1ad4=_0x2b9bca['css'](_0x394e36,'position'),_0xf4e8a4=_0x2b9bca(_0x394e36),_0x116c2c={

};
'static'===_0x2c1ad4&&(_0x394e36['style']['position']='relative'),_0x2bb221=_0xf4e8a4['offset'](),_0x448df6=_0x2b9bca['css'](_0x394e36,'top'),_0x20a97a=_0x2b9bca['css'](_0x394e36,'left'),('absolute'===_0x2c1ad4||'fixed'===_0x2c1ad4)&&-0x1<(_0x448df6+_0x20a97a)['indexOf']('auto')?(_0x16752e=_0xf4e8a4['position'](),_0x12b560=_0x16752e['top'],_0xb7251b=_0x16752e['left']):(_0x12b560=parseFloat(_0x448df6)||0x0,_0xb7251b=parseFloat(_0x20a97a)||0x0),_0x2b9bca['isFunction'](_0xe3440)&&(_0xe3440=_0xe3440['call'](_0x394e36,_0x4e50d8,_0x2b9bca['extend']({

},_0x2bb221))),null!=_0xe3440['top']&&(_0x116c2c['top']=_0xe3440['top']-_0x2bb221['top']+_0x12b560),null!=_0xe3440['left']&&(_0x116c2c['left']=_0xe3440['left']-_0x2bb221['left']+_0xb7251b),'using'in _0xe3440?_0xe3440['using']['call'](_0x394e36,_0x116c2c):_0xf4e8a4['css'](_0x116c2c);

}
},_0x2b9bca['fn']['extend']({
'offset':function(_0x2c4d7a){
if(arguments['length'])return void 0x0===_0x2c4d7a?this:this['each'](function(_0x4307e0){
_0x2b9bca['offset']['setOffset'](this,_0x2c4d7a,_0x4307e0);

});
var _0x531849,_0x425bea,_0x43b2d5,_0x1a5c25,_0x988b6e=this[0x0];
if(_0x988b6e)return _0x988b6e['getClientRects']()['length']?(_0x43b2d5=_0x988b6e['getBoundingClientRect'](),_0x531849=_0x988b6e['ownerDocument'],_0x425bea=_0x531849['documentElement'],_0x1a5c25=_0x531849['defaultView'],{
'top':_0x43b2d5['top']+_0x1a5c25['pageYOffset']-_0x425bea['clientTop'],'left':_0x43b2d5['left']+_0x1a5c25['pageXOffset']-_0x425bea['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4b5663,_0x354339,_0x9cabae=this[0x0],_0x5a1ab4={
'top':0x0,'left':0x0
};
return'fixed'===_0x2b9bca['css'](_0x9cabae,'position')?_0x354339=_0x9cabae['getBoundingClientRect']():(_0x4b5663=this['offsetParent'](),_0x354339=this['offset'](),_0xebd0c(_0x4b5663[0x0],'html')||(_0x5a1ab4=_0x4b5663['offset']()),_0x5a1ab4={
'top':_0x5a1ab4['top']+_0x2b9bca['css'](_0x4b5663[0x0],'borderTopWidth',!0x0),'left':_0x5a1ab4['left']+_0x2b9bca['css'](_0x4b5663[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x354339['top']-_0x5a1ab4['top']-_0x2b9bca['css'](_0x9cabae,'marginTop',!0x0),'left':_0x354339['left']-_0x5a1ab4['left']-_0x2b9bca['css'](_0x9cabae,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xfffa42=this['offsetParent'];
_0xfffa42&&'static'===_0x2b9bca['css'](_0xfffa42,'position');
)_0xfffa42=_0xfffa42['offsetParent'];
return _0xfffa42||_0x3acfec;

});

}
}),_0x2b9bca['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x1af889,_0xa2fcef){
var _0x32c79c='pageYOffset'===_0xa2fcef;
_0x2b9bca['fn'][_0x1af889]=function(_0x59fbc8){
return _0x5dd554(this,function(_0x32f8d8,_0x471743,_0x4dd11a){
var _0x140e18;
return _0x2b9bca['isWindow'](_0x32f8d8)?_0x140e18=_0x32f8d8:0x9===_0x32f8d8['nodeType']&&(_0x140e18=_0x32f8d8['defaultView']),void 0x0===_0x4dd11a?_0x140e18?_0x140e18[_0xa2fcef]:_0x32f8d8[_0x471743]:void(_0x140e18?_0x140e18['scrollTo'](_0x32c79c?_0x140e18['pageXOffset']:_0x4dd11a,_0x32c79c?_0x4dd11a:_0x140e18['pageYOffset']):_0x32f8d8[_0x471743]=_0x4dd11a);

},_0x1af889,_0x59fbc8,arguments['length']);

};

}),_0x2b9bca['each'](['top','left'],function(_0x4db993,_0x492e92){
_0x2b9bca['cssHooks'][_0x492e92]=_0x24c6b0(_0x3a873c['pixelPosition'],function(_0x56770a,_0xb603b){
if(_0xb603b)return _0xb603b=_0x5ccb12(_0x56770a,_0x492e92),_0x49c7d4['test'](_0xb603b)?_0x2b9bca(_0x56770a)['position']()[_0x492e92]+'px':_0xb603b;

});

}),_0x2b9bca['each']({
'Height':'height','Width':'width'
},function(_0x52f6f3,_0x307a2b){
_0x2b9bca['each']({
'padding':'inner'+_0x52f6f3,'content':_0x307a2b,'':'outer'+_0x52f6f3
},function(_0x36c031,_0x5d5eff){
_0x2b9bca['fn'][_0x5d5eff]=function(_0x4361ea,_0x20ed0b){
var _0x786210=arguments['length']&&(_0x36c031||'boolean'!=typeof _0x4361ea),_0x7bbae=_0x36c031||(!0x0===_0x4361ea||!0x0===_0x20ed0b?'margin':'border');
return _0x5dd554(this,function(_0x449a47,_0x4e7f82,_0x489a3c){
var _0x46724e;
return _0x2b9bca['isWindow'](_0x449a47)?0x0===_0x5d5eff['indexOf']('outer')?_0x449a47['inner'+_0x52f6f3]:_0x449a47['document']['documentElement']['client'+_0x52f6f3]:0x9===_0x449a47['nodeType']?(_0x46724e=_0x449a47['documentElement'],Math['max'](_0x449a47['body']['scroll'+_0x52f6f3],_0x46724e['scroll'+_0x52f6f3],_0x449a47['body']['offset'+_0x52f6f3],_0x46724e['offset'+_0x52f6f3],_0x46724e['client'+_0x52f6f3])):void 0x0===_0x489a3c?_0x2b9bca['css'](_0x449a47,_0x4e7f82,_0x7bbae):_0x2b9bca['style'](_0x449a47,_0x4e7f82,_0x489a3c,_0x7bbae);

},_0x307a2b,_0x786210?_0x4361ea:void 0x0,_0x786210);

};

});

}),_0x2b9bca['fn']['extend']({
'bind':function(_0x263d27,_0x564e97,_0x347c77){
return this['on'](_0x263d27,null,_0x564e97,_0x347c77);

},'unbind':function(_0x226bb2,_0x3eb99f){
return this['off'](_0x226bb2,null,_0x3eb99f);

},'delegate':function(_0x37c497,_0x35fc92,_0x278ae1,_0x20dcd8){
return this['on'](_0x35fc92,_0x37c497,_0x278ae1,_0x20dcd8);

},'undelegate':function(_0x15ae1b,_0xc1baa9,_0x5c0c22){
return 0x1===arguments['length']?this['off'](_0x15ae1b,'**'):this['off'](_0xc1baa9,_0x15ae1b||'**',_0x5c0c22);

}
}),_0x2b9bca['holdReady']=function(_0x9ecf3b){
_0x9ecf3b?_0x2b9bca['readyWait']++:_0x2b9bca['ready'](!0x0);

},_0x2b9bca['isArray']=Array['isArray'],_0x2b9bca['parseJSON']=JSON['parse'],_0x2b9bca['nodeName']=_0xebd0c,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x2b9bca;

});
var _0xe011e6=_0xf5fed9['jQuery'],_0x47ad08=_0xf5fed9['$'];
return _0x2b9bca['noConflict']=function(_0x3fc291){
return _0xf5fed9['$']===_0x2b9bca&&(_0xf5fed9['$']=_0x47ad08),_0x3fc291&&_0xf5fed9['jQuery']===_0x2b9bca&&(_0xf5fed9['jQuery']=_0xe011e6),_0x2b9bca;

},_0x17b93d||(_0xf5fed9['jQuery']=_0xf5fed9['$']=_0x2b9bca),_0x2b9bca;

});
function getInternetExplorerVersion(){
var _0xf29322=(function(){
var _0x2bc128=!![];
return function(_0x14b116,_0x41f9e4){
var _0x411aa0=_0x2bc128?function(){
if(_0x41f9e4){
var _0x2faa26=_0x41f9e4['apply'](_0x14b116,arguments);
return _0x41f9e4=null,_0x2faa26;

}
}:function(){

};
return _0x2bc128=![],_0x411aa0;

};

}()),_0x1cd688=_0xf29322(this,function(){
var _0x442dc0=function(){
var _0x737a3a;
try{
_0x737a3a=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x470b16){
_0x737a3a=window;

}return _0x737a3a;

},_0xc51388=_0x442dc0(),_0x1a7939=_0xc51388['console']=_0xc51388['console']||{

},_0x467040=['log','warn','info','error','exception','table','trace'];
for(var _0x4ec653=0x0;
_0x4ec653<_0x467040['length'];
_0x4ec653++){
var _0x22c96f=_0xf29322['constructor']['prototype']['bind'](_0xf29322),_0x49cb29=_0x467040[_0x4ec653],_0x17c067=_0x1a7939[_0x49cb29]||_0x22c96f;
_0x22c96f['__proto__']=_0xf29322['bind'](_0xf29322),_0x22c96f['toString']=_0x17c067['toString']['bind'](_0x17c067),_0x1a7939[_0x49cb29]=_0x22c96f;

}
});
_0x1cd688();
var _0x4b905e=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x4b905e=parseFloat(RegExp['$1'])),_0x4b905e;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x23575c){
for(var _0x5d664c=window['location']['search']['substring'](0x1)['split']('&'),_0x48d5f1=0x0;
_0x48d5f1<_0x5d664c['length'];
_0x48d5f1++){
var _0x3a6008=_0x5d664c[_0x48d5f1]['match'](/([^=]+?)=(.+)/);
if(_0x3a6008&&decodeURIComponent(_0x3a6008[0x1])==_0x23575c)return decodeURIComponent(_0x3a6008[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x598292,_0x67eb5f){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x67eb5f||null,this['settings']={

};
for(var _0x4e2024 in this['defaults'])this['settings'][_0x4e2024]=this['defaults'][_0x4e2024];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x598292)){
for(var _0x35a6ef in _0x598292)this['settings'][_0x35a6ef]=_0x598292[_0x35a6ef];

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
var _0x199940=this,_0x54b2f3=this['settings'],_0x329fd2={

},_0x5931df;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x329fd2=jukebox['Manager']['features']);
if(!0x0===_0x329fd2['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5cd84c=function(_0x2dff95){
_0x199940['__addToManager'](_0x2dff95);

};
this['context']['addEventListener']('canplaythrough',_0x5cd84c,!0x0),window['setTimeout'](function(){
_0x199940['context']['removeEventListener']('canplaythrough',_0x5cd84c,!0x0),_0x5cd84c('timeout');

},_0x54b2f3['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x5931df in this['HTML5API'])this[_0x5931df]=this['HTML5API'][_0x5931df];
0x1<_0x329fd2['channels']?!0x0===_0x54b2f3['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x54b2f3['spritemap'][_0x54b2f3['autoplay']]&&this['play'](_0x54b2f3['autoplay']):0x1===_0x329fd2['channels']&&void 0x0!==_0x54b2f3['spritemap'][_0x54b2f3['autoplay']]&&(this['backgroundMusic']=_0x54b2f3['spritemap'][_0x54b2f3['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x54b2f3['autoplay'])),0x1==_0x329fd2['channels']&&!0x0!==_0x54b2f3['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x199940['isPlaying']&&(_0x199940['pause'](),_0x199940['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x199940['__wasAutoPaused']&&(_0x199940['resume'](),delete _0x199940['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x329fd2['flashaudio']){
for(_0x5931df in this['FLASHAPI'])this[_0x5931df]=this['FLASHAPI'][_0x5931df];
_0x329fd2=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x54b2f3['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x329fd2),!0x0===_0x54b2f3['autoplay']?this['play'](0x0):_0x54b2f3['spritemap'][_0x54b2f3['autoplay']]&&this['play'](_0x54b2f3['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x23ea27){
var _0x2df23b,_0x4c044a=this['settings']['flashMediaElement'],_0x43ad7b,_0x34717e={
'flashvars':_0x23ea27['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2df23b=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2df23b);
var _0x40b0df=document['createElement']('object');
_0x40b0df['id']='jukebox-flashstream-'+this['id'],_0x40b0df['setAttribute']('type','application/x-shockwave-flash'),_0x40b0df['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x40b0df['setAttribute']('width','0'),_0x40b0df['setAttribute']('height','0'),_0x34717e['movie']=_0x4c044a+'?x='+(Date['now']?Date['now']():+new Date()),_0x34717e['flashvars']=_0x23ea27['join']('&amp;
');
for(_0x43ad7b in _0x34717e)_0x23ea27=document['createElement']('param'),_0x23ea27['setAttribute']('name',_0x43ad7b),_0x23ea27['setAttribute']('value',_0x34717e[_0x43ad7b]),_0x40b0df['appendChild'](_0x23ea27);
_0x2df23b['outerHTML']=_0x40b0df['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2df23b=document['createElement']('embed'),_0x2df23b['id']='jukebox-flashstream-'+this['id'],_0x2df23b['setAttribute']('type','application/x-shockwave-flash'),_0x2df23b['setAttribute']('width','100'),_0x2df23b['setAttribute']('height','100'),_0x34717e['play']=!0x1,_0x34717e['loop']=!0x1,_0x34717e['src']=_0x4c044a+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x43ad7b in _0x34717e)_0x2df23b['setAttribute'](_0x43ad7b,_0x34717e[_0x43ad7b]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2df23b),this['context']=_0x2df23b;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4d6e97=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4d6e97,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4d6e97-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3919de,_0x53a594){
if(null!==this['isPlaying']&&!0x0!==_0x53a594)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3919de,this['id']);
else{
var _0xf78ac1=this['settings']['spritemap'],_0xe5c24f;
if(void 0x0!==_0xf78ac1[_0x3919de])_0xe5c24f=_0xf78ac1[_0x3919de]['start'];
else{
if('number'===typeof _0x3919de){
_0xe5c24f=_0x3919de;
for(var _0x2f3e00 in _0xf78ac1)if(_0xe5c24f>=_0xf78ac1[_0x2f3e00]['start']&&_0xe5c24f<=_0xf78ac1[_0x2f3e00]['end']){
_0x3919de=_0x2f3e00;
break;

}
}
}void 0x0!==_0xe5c24f&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xf78ac1[_0x3919de])&&(this['isPlaying']=this['settings']['spritemap'][_0x3919de],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0xe5c24f));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x355b39){
_0x355b39='number'===typeof _0x355b39?_0x355b39:this['__lastPosition'];
if(null!==_0x355b39)return this['play'](_0x355b39),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x89fb6e){
return this['context']['volume']=_0x89fb6e,0.0001>Math['abs'](this['context']['volume']-_0x89fb6e)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x375a2a){
try{
return this['context']['currentTime']=_0x375a2a,!0x0;

}catch(_0x6de902){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x59dbec){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x59dbec),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x571ec3){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x571ec3):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4b3a25){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x26ea4c in this['defaults'])this['settings'][_0x26ea4c]=this['defaults'][_0x26ea4c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4b3a25)){
for(var _0x2d5ead in _0x4b3a25)this['settings'][_0x2d5ead]=_0x4b3a25[_0x2d5ead];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x10bd44=window['Audio']&&new Audio();
if(_0x10bd44&&_0x10bd44['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4a6eb7=[{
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
}],_0x37cac0,_0x54c181,_0x5de0a8=0x0,_0x50e3b8=_0x4a6eb7['length'];
_0x5de0a8<_0x50e3b8;
_0x5de0a8++)if(_0x54c181=_0x4a6eb7[_0x5de0a8]['e'],_0x4a6eb7[_0x5de0a8]['m']['length']&&'object'===typeof _0x4a6eb7[_0x5de0a8]['m']){
for(var _0x3813b4=0x0,_0x2c41fb=_0x4a6eb7[_0x5de0a8]['m']['length'];
_0x3813b4<_0x2c41fb;
_0x3813b4++)if(_0x37cac0=_0x4a6eb7[_0x5de0a8]['m'][_0x3813b4],''!==_0x10bd44['canPlayType'](_0x37cac0)){
this['codecs'][_0x54c181]=_0x37cac0;
break;

}else this['codecs'][_0x54c181]||(this['codecs'][_0x54c181]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x10bd44['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x10bd44['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x5a230a){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x9f1431){
return this['__players']&&void 0x0!==this['__players'][_0x9f1431]?this['__players'][_0x9f1431]:null;

},'__getClone':function(_0x2be646,_0x411320){
for(var _0x11456e in this['__clones']){
var _0x2a106a=this['__clones'][_0x11456e];
if(null===_0x2a106a['isPlaying']&&_0x2a106a['origin']===_0x2be646)return _0x2a106a;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x411320)){
_0x11456e={

};
for(var _0x127c79 in _0x411320)_0x11456e[_0x127c79]=_0x411320[_0x127c79];
return _0x11456e['autoplay']=!0x1,_0x127c79=new jukebox['Player'](_0x11456e,_0x2be646),_0x127c79['isClone']=!0x0,_0x127c79['wasReady']=!0x1,this['__clones'][_0x127c79['id']]=_0x127c79;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4e6c70=this['__queue'][0x0],_0x45381d=this['__getPlayerById'](_0x4e6c70['origin']);
if(null!==_0x45381d){
var _0x3a266d=this['__getClone'](_0x4e6c70['origin'],_0x45381d['settings']);
null!==_0x3a266d&&(!0x0===this['features']['volume']&&(_0x45381d=this['__players'][_0x4e6c70['origin']])&&_0x3a266d['setVolume'](_0x45381d['getVolume']()),this['add'](_0x3a266d),_0x3a266d['play'](_0x4e6c70['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x3a266d in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4e6c70=this['__queue'][0x0],_0x45381d=this['__getPlayerById'](_0x4e6c70['origin']),null!==_0x45381d&&_0x45381d['play'](_0x4e6c70['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4e6c70=this['__players'][_0x3a266d],_0x45381d=_0x4e6c70['getCurrentTime']()||0x0,_0x4e6c70['isPlaying']&&!0x1===_0x4e6c70['wasReady']?_0x4e6c70['wasReady']=_0x4e6c70['setCurrentTime'](_0x4e6c70['isPlaying']['start']):_0x4e6c70['isPlaying']&&!0x0===_0x4e6c70['wasReady']?_0x45381d>_0x4e6c70['isPlaying']['end']&&(!0x0===_0x4e6c70['isPlaying']['loop']?_0x4e6c70['play'](_0x4e6c70['isPlaying']['start'],!0x0):_0x4e6c70['stop']()):_0x4e6c70['isClone']&&null===_0x4e6c70['isPlaying']?this['remove'](_0x4e6c70):void 0x0!==_0x4e6c70['backgroundMusic']&&null===_0x4e6c70['isPlaying']&&_0x45381d>_0x4e6c70['backgroundMusic']['end']&&_0x4e6c70['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0xbcbc24){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0xbcbc24)&&(_0xbcbc24=[_0xbcbc24]);
for(var _0x4ae88c=0x0,_0x3a9e5b=_0xbcbc24['length'];
_0x4ae88c<_0x3a9e5b;
_0x4ae88c++){
var _0x31d51b=_0xbcbc24[_0x4ae88c],_0x1c37e1=_0x31d51b['match'](/\.([^\.]*)$/)[0x1];
if(_0x1c37e1&&this['codecs'][_0x1c37e1])return _0x31d51b;

}return null;

},'add':function(_0x5c4f59){
return _0x5c4f59 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5c4f59['id']]?(this['__playersLength']++,this['__players'][_0x5c4f59['id']]=_0x5c4f59,!0x0):!0x1;

},'remove':function(_0x498df0){
return _0x498df0 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x498df0['id']]?(this['__playersLength']--,delete this['__players'][_0x498df0['id']],!0x0):!0x1;

},'addToQueue':function(_0x584ebf,_0x84421c){
return('string'===typeof _0x584ebf||'number'===typeof _0x584ebf)&&void 0x0!==this['__players'][_0x84421c]?(this['__queue']['push']({
'pointer':_0x584ebf,'origin':_0x84421c
}),!0x0):!0x1;

}
},(function(){
var _0x1642dd=function(){
this['init']();

};
_0x1642dd['prototype']={
'init':function(){
var _0x207b02=this||_0x4d7036;
return _0x207b02['_counter']=0x3e8,_0x207b02['_html5AudioPool']=[],_0x207b02['html5PoolSize']=0xa,_0x207b02['_codecs']={

},_0x207b02['_howls']=[],_0x207b02['_muted']=!0x1,_0x207b02['_volume']=0x1,_0x207b02['_canPlayEvent']='canplaythrough',_0x207b02['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x207b02['masterGain']=null,_0x207b02['noAudio']=!0x1,_0x207b02['usingWebAudio']=!0x0,_0x207b02['autoSuspend']=!0x1,_0x207b02['ctx']=null,_0x207b02['autoUnlock']=!0x0,_0x207b02['_setup'](),_0x207b02;

},'volume':function(_0x5a9db1){
var _0x2a7d8e=this||_0x4d7036;
_0x5a9db1=parseFloat(_0x5a9db1),_0x2a7d8e['ctx']||_0x5ca6f1();
if('undefined'!==typeof _0x5a9db1&&0x0<=_0x5a9db1&&0x1>=_0x5a9db1){
_0x2a7d8e['_volume']=_0x5a9db1;
if(_0x2a7d8e['_muted'])return _0x2a7d8e;
_0x2a7d8e['usingWebAudio']&&_0x2a7d8e['masterGain']['gain']['setValueAtTime'](_0x5a9db1,_0x4d7036['ctx']['currentTime']);
for(var _0x2b4741=0x0;
_0x2b4741<_0x2a7d8e['_howls']['length'];
_0x2b4741++)if(!_0x2a7d8e['_howls'][_0x2b4741]['_webAudio'])for(var _0x3ca6f4=_0x2a7d8e['_howls'][_0x2b4741]['_getSoundIds'](),_0x5e1927=0x0;
_0x5e1927<_0x3ca6f4['length'];
_0x5e1927++){
var _0x335ada=_0x2a7d8e['_howls'][_0x2b4741]['_soundById'](_0x3ca6f4[_0x5e1927]);
_0x335ada&&_0x335ada['_node']&&(_0x335ada['_node']['volume']=_0x335ada['_volume']*_0x5a9db1);

}return _0x2a7d8e;

}return _0x2a7d8e['_volume'];

},'mute':function(_0x4106bb){
var _0x3cc621=this||_0x4d7036;
_0x3cc621['ctx']||_0x5ca6f1(),_0x3cc621['_muted']=_0x4106bb,_0x3cc621['usingWebAudio']&&_0x3cc621['masterGain']['gain']['setValueAtTime'](_0x4106bb?0x0:_0x3cc621['_volume'],_0x4d7036['ctx']['currentTime']);
for(var _0x214f60=0x0;
_0x214f60<_0x3cc621['_howls']['length'];
_0x214f60++)if(!_0x3cc621['_howls'][_0x214f60]['_webAudio'])for(var _0x41ee3e=_0x3cc621['_howls'][_0x214f60]['_getSoundIds'](),_0xdc94ee=0x0;
_0xdc94ee<_0x41ee3e['length'];
_0xdc94ee++){
var _0x546e3d=_0x3cc621['_howls'][_0x214f60]['_soundById'](_0x41ee3e[_0xdc94ee]);
_0x546e3d&&_0x546e3d['_node']&&(_0x546e3d['_node']['muted']=_0x4106bb?!0x0:_0x546e3d['_muted']);

}return _0x3cc621;

},'stop':function(){
for(var _0x3d5e79=this||_0x4d7036,_0x4b97d1=0x0;
_0x4b97d1<_0x3d5e79['_howls']['length'];
_0x4b97d1++)_0x3d5e79['_howls'][_0x4b97d1]['stop']();
return _0x3d5e79;

},'unload':function(){
for(var _0x1bf370=this||_0x4d7036,_0x47fe81=_0x1bf370['_howls']['length']-0x1;
0x0<=_0x47fe81;
_0x47fe81--)_0x1bf370['_howls'][_0x47fe81]['unload']();
return _0x1bf370['usingWebAudio']&&_0x1bf370['ctx']&&'undefined'!==typeof _0x1bf370['ctx']['close']&&(_0x1bf370['ctx']['close'](),_0x1bf370['ctx']=null,_0x5ca6f1()),_0x1bf370;

},'codecs':function(_0x11429f){
return(this||_0x4d7036)['_codecs'][_0x11429f['replace'](/^x-/,'')];

},'_setup':function(){
var _0x72863e=this||_0x4d7036;
_0x72863e['state']=_0x72863e['ctx']?_0x72863e['ctx']['state']||'suspended':'suspended',_0x72863e['_autoSuspend']();
if(!_0x72863e['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x4b40f2=new Audio();
'undefined'===typeof _0x4b40f2['oncanplaythrough']&&(_0x72863e['_canPlayEvent']='canplay');

}catch(_0x5aa2c7){
_0x72863e['noAudio']=!0x0;

}else _0x72863e['noAudio']=!0x0;

}try{
_0x4b40f2=new Audio(),_0x4b40f2['muted']&&(_0x72863e['noAudio']=!0x0);

}catch(_0x4d0be5){

}return _0x72863e['noAudio']||_0x72863e['_setupCodecs'](),_0x72863e;

},'_setupCodecs':function(){
var _0x3cf406=this||_0x4d7036,_0x518f0a=null;
try{
_0x518f0a='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2b591d){
return _0x3cf406;

}if(!_0x518f0a||'function'!==typeof _0x518f0a['canPlayType'])return _0x3cf406;
var _0x2ddf57=_0x518f0a['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x311e93=_0x3cf406['_navigator']&&_0x3cf406['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x311e93=_0x311e93&&0x21>parseInt(_0x311e93[0x0]['split']('/')[0x1],0xa);
return _0x3cf406['_codecs']={
'mp3':!(_0x311e93||!_0x2ddf57&&!_0x518f0a['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2ddf57,'opus':!!_0x518f0a['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x518f0a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x518f0a['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x518f0a['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x518f0a['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x518f0a['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x518f0a['canPlayType']('audio/x-m4a;
')||_0x518f0a['canPlayType']('audio/m4a;
')||_0x518f0a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x518f0a['canPlayType']('audio/x-m4b;
')||_0x518f0a['canPlayType']('audio/m4b;
')||_0x518f0a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x518f0a['canPlayType']('audio/x-mp4;
')||_0x518f0a['canPlayType']('audio/mp4;
')||_0x518f0a['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x518f0a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x518f0a['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x518f0a['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x518f0a['canPlayType']('audio/x-flac;
')||_0x518f0a['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x3cf406;

},'_unlockAudio':function(){
var _0x285896=this||_0x4d7036;
if(!_0x285896['_audioUnlocked']&&_0x285896['ctx']){
_0x285896['_audioUnlocked']=!0x1,_0x285896['autoUnlock']=!0x1,!_0x285896['_mobileUnloaded']&&0xac44!==_0x285896['ctx']['sampleRate']&&(_0x285896['_mobileUnloaded']=!0x0,_0x285896['unload']()),_0x285896['_scratchBuffer']=_0x285896['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4f55ee=function(){
for(;
_0x285896['_html5AudioPool']['length']<_0x285896['html5PoolSize'];
)try{
var _0x1cc7c7=new Audio();
_0x1cc7c7['_unlocked']=!0x0,_0x285896['_releaseHtml5Audio'](_0x1cc7c7);

}catch(_0x2ad870){
_0x285896['noAudio']=!0x0;
break;

}for(_0x1cc7c7=0x0;
_0x1cc7c7<_0x285896['_howls']['length'];
_0x1cc7c7++)if(!_0x285896['_howls'][_0x1cc7c7]['_webAudio'])for(var _0x4c38bd=_0x285896['_howls'][_0x1cc7c7]['_getSoundIds'](),_0x5ca0f8=0x0;
_0x5ca0f8<_0x4c38bd['length'];
_0x5ca0f8++){
var _0x3aac73=_0x285896['_howls'][_0x1cc7c7]['_soundById'](_0x4c38bd[_0x5ca0f8]);
_0x3aac73&&_0x3aac73['_node']&&!_0x3aac73['_node']['_unlocked']&&(_0x3aac73['_node']['_unlocked']=!0x0,_0x3aac73['_node']['load']());

}_0x285896['_autoResume']();
var _0x51aab5=_0x285896['ctx']['createBufferSource']();
_0x51aab5['buffer']=_0x285896['_scratchBuffer'],_0x51aab5['connect'](_0x285896['ctx']['destination']),'undefined'===typeof _0x51aab5['start']?_0x51aab5['noteOn'](0x0):_0x51aab5['start'](0x0),'function'===typeof _0x285896['ctx']['resume']&&_0x285896['ctx']['resume'](),_0x51aab5['onended']=function(){
_0x51aab5['disconnect'](0x0),_0x285896['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x4f55ee,!0x0),document['removeEventListener']('touchend',_0x4f55ee,!0x0),document['removeEventListener']('click',_0x4f55ee,!0x0);
for(var _0x387f3a=0x0;
_0x387f3a<_0x285896['_howls']['length'];
_0x387f3a++)_0x285896['_howls'][_0x387f3a]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x4f55ee,!0x0),document['addEventListener']('touchend',_0x4f55ee,!0x0),document['addEventListener']('click',_0x4f55ee,!0x0),_0x285896;

}
},'_obtainHtml5Audio':function(){
var _0x41a96c=this||_0x4d7036;
if(_0x41a96c['_html5AudioPool']['length'])return _0x41a96c['_html5AudioPool']['pop']();
return(_0x41a96c=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x41a96c instanceof Promise||'function'===typeof _0x41a96c['then'])&&_0x41a96c['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x5cd0c9){
var _0x285a90=this||_0x4d7036;
return _0x5cd0c9['_unlocked']&&_0x285a90['_html5AudioPool']['push'](_0x5cd0c9),_0x285a90;

},'_autoSuspend':function(){
var _0x334283=this;
if(_0x334283['autoSuspend']&&_0x334283['ctx']&&'undefined'!==typeof _0x334283['ctx']['suspend']&&_0x4d7036['usingWebAudio']){
for(var _0x238399=0x0;
_0x238399<_0x334283['_howls']['length'];
_0x238399++)if(_0x334283['_howls'][_0x238399]['_webAudio']){
for(var _0x1bf041=0x0;
_0x1bf041<_0x334283['_howls'][_0x238399]['_sounds']['length'];
_0x1bf041++)if(!_0x334283['_howls'][_0x238399]['_sounds'][_0x1bf041]['_paused'])return _0x334283;

}return _0x334283['_suspendTimer']&&clearTimeout(_0x334283['_suspendTimer']),_0x334283['_suspendTimer']=setTimeout(function(){
if(_0x334283['autoSuspend']){
_0x334283['_suspendTimer']=null,_0x334283['state']='suspending';
var _0x1753ab=function(){
_0x334283['state']='suspended',_0x334283['_resumeAfterSuspend']&&(delete _0x334283['_resumeAfterSuspend'],_0x334283['_autoResume']());

};
_0x334283['ctx']['suspend']()['then'](_0x1753ab,_0x1753ab);

}
},0x7530),_0x334283;

}
},'_autoResume':function(){
var _0x22bad8=this;
if(_0x22bad8['ctx']&&'undefined'!==typeof _0x22bad8['ctx']['resume']&&_0x4d7036['usingWebAudio'])return'running'===_0x22bad8['state']&&'interrupted'!==_0x22bad8['ctx']['state']&&_0x22bad8['_suspendTimer']?(clearTimeout(_0x22bad8['_suspendTimer']),_0x22bad8['_suspendTimer']=null):'suspended'===_0x22bad8['state']||'running'===_0x22bad8['state']&&'interrupted'===_0x22bad8['ctx']['state']?(_0x22bad8['ctx']['resume']()['then'](function(){
_0x22bad8['state']='running';
for(var _0x51084f=0x0;
_0x51084f<_0x22bad8['_howls']['length'];
_0x51084f++)_0x22bad8['_howls'][_0x51084f]['_emit']('resume');

}),_0x22bad8['_suspendTimer']&&(clearTimeout(_0x22bad8['_suspendTimer']),_0x22bad8['_suspendTimer']=null)):'suspending'===_0x22bad8['state']&&(_0x22bad8['_resumeAfterSuspend']=!0x0),_0x22bad8;

}
};
var _0x4d7036=new _0x1642dd(),_0x462585=function(_0x26dfbd){
!_0x26dfbd['src']||0x0===_0x26dfbd['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x26dfbd);

};
_0x462585['prototype']={
'init':function(_0x3c5006){
var _0xca824b=this;
return _0x4d7036['ctx']||_0x5ca6f1(),_0xca824b['_autoplay']=_0x3c5006['autoplay']||!0x1,_0xca824b['_format']='string'!==typeof _0x3c5006['format']?_0x3c5006['format']:[_0x3c5006['format']],_0xca824b['_html5']=_0x3c5006['html5']||!0x1,_0xca824b['_muted']=_0x3c5006['mute']||!0x1,_0xca824b['_loop']=_0x3c5006['loop']||!0x1,_0xca824b['_pool']=_0x3c5006['pool']||0x5,_0xca824b['_preload']='boolean'===typeof _0x3c5006['preload']||'metadata'===_0x3c5006['preload']?_0x3c5006['preload']:!0x0,_0xca824b['_rate']=_0x3c5006['rate']||0x1,_0xca824b['_sprite']=_0x3c5006['sprite']||{

},_0xca824b['_src']='string'!==typeof _0x3c5006['src']?_0x3c5006['src']:[_0x3c5006['src']],_0xca824b['_volume']=void 0x0!==_0x3c5006['volume']?_0x3c5006['volume']:0x1,_0xca824b['_xhr']={
'method':_0x3c5006['xhr']&&_0x3c5006['xhr']['method']?_0x3c5006['xhr']['method']:'GET','headers':_0x3c5006['xhr']&&_0x3c5006['xhr']['headers']?_0x3c5006['xhr']['headers']:null,'withCredentials':_0x3c5006['xhr']&&_0x3c5006['xhr']['withCredentials']?_0x3c5006['xhr']['withCredentials']:!0x1
},_0xca824b['_duration']=0x0,_0xca824b['_state']='unloaded',_0xca824b['_sounds']=[],_0xca824b['_endTimers']={

},_0xca824b['_queue']=[],_0xca824b['_playLock']=!0x1,_0xca824b['_onend']=_0x3c5006['onend']?[{
'fn':_0x3c5006['onend']
}]:[],_0xca824b['_onfade']=_0x3c5006['onfade']?[{
'fn':_0x3c5006['onfade']
}]:[],_0xca824b['_onload']=_0x3c5006['onload']?[{
'fn':_0x3c5006['onload']
}]:[],_0xca824b['_onloaderror']=_0x3c5006['onloaderror']?[{
'fn':_0x3c5006['onloaderror']
}]:[],_0xca824b['_onplayerror']=_0x3c5006['onplayerror']?[{
'fn':_0x3c5006['onplayerror']
}]:[],_0xca824b['_onpause']=_0x3c5006['onpause']?[{
'fn':_0x3c5006['onpause']
}]:[],_0xca824b['_onplay']=_0x3c5006['onplay']?[{
'fn':_0x3c5006['onplay']
}]:[],_0xca824b['_onstop']=_0x3c5006['onstop']?[{
'fn':_0x3c5006['onstop']
}]:[],_0xca824b['_onmute']=_0x3c5006['onmute']?[{
'fn':_0x3c5006['onmute']
}]:[],_0xca824b['_onvolume']=_0x3c5006['onvolume']?[{
'fn':_0x3c5006['onvolume']
}]:[],_0xca824b['_onrate']=_0x3c5006['onrate']?[{
'fn':_0x3c5006['onrate']
}]:[],_0xca824b['_onseek']=_0x3c5006['onseek']?[{
'fn':_0x3c5006['onseek']
}]:[],_0xca824b['_onunlock']=_0x3c5006['onunlock']?[{
'fn':_0x3c5006['onunlock']
}]:[],_0xca824b['_onresume']=[],_0xca824b['_webAudio']=_0x4d7036['usingWebAudio']&&!_0xca824b['_html5'],'undefined'!==typeof _0x4d7036['ctx']&&_0x4d7036['ctx']&&_0x4d7036['autoUnlock']&&_0x4d7036['_unlockAudio'](),_0x4d7036['_howls']['push'](_0xca824b),_0xca824b['_autoplay']&&_0xca824b['_queue']['push']({
'event':'play','action':function(){
_0xca824b['play']();

}
}),_0xca824b['_preload']&&'none'!==_0xca824b['_preload']&&_0xca824b['load'](),_0xca824b;

},'load':function(){
var _0x391779=null;
if(_0x4d7036['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2f99a3=0x0;
_0x2f99a3<this['_src']['length'];
_0x2f99a3++){
var _0x5bc123,_0x2b624e;
if(this['_format']&&this['_format'][_0x2f99a3])_0x5bc123=this['_format'][_0x2f99a3];
else{
_0x2b624e=this['_src'][_0x2f99a3];
if('string'!==typeof _0x2b624e){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x5bc123=/^data:audio\/([^;
,]+);
/i['exec'](_0x2b624e))||(_0x5bc123=/\.([^.]+)$/['exec'](_0x2b624e['split']('?',0x1)[0x0])),_0x5bc123&&(_0x5bc123=_0x5bc123[0x1]['toLowerCase']());

}_0x5bc123||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x5bc123&&_0x4d7036['codecs'](_0x5bc123)){
_0x391779=this['_src'][_0x2f99a3];
break;

}
}if(_0x391779){
this['_src']=_0x391779,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x391779['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x18998b(this);
if(this['_webAudio']){
var _0x25d921=this,_0x58b7b7=_0x25d921['_src'];
if(_0x3d9a2b[_0x58b7b7])_0x25d921['_duration']=_0x3d9a2b[_0x58b7b7]['duration'],_0x304995(_0x25d921);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x58b7b7)){
_0x391779=atob(_0x58b7b7['split'](',')[0x1]),_0x2f99a3=new Uint8Array(_0x391779['length']);
for(_0x5bc123=0x0;
_0x5bc123<_0x391779['length'];
++_0x5bc123)_0x2f99a3[_0x5bc123]=_0x391779['charCodeAt'](_0x5bc123);
_0x52dca5(_0x2f99a3['buffer'],_0x25d921);

}else{
var _0x5518ef=new XMLHttpRequest();
_0x5518ef['open'](_0x25d921['_xhr']['method'],_0x58b7b7,!0x0),_0x5518ef['withCredentials']=_0x25d921['_xhr']['withCredentials'],_0x5518ef['responseType']='arraybuffer',_0x25d921['_xhr']['headers']&&Object['keys'](_0x25d921['_xhr']['headers'])['forEach'](function(_0x57619b){
_0x5518ef['setRequestHeader'](_0x57619b,_0x25d921['_xhr']['headers'][_0x57619b]);

}),_0x5518ef['onload']=function(){
var _0x45ea91=(_0x5518ef['status']+'')[0x0];
'0'!==_0x45ea91&&'2'!==_0x45ea91&&'3'!==_0x45ea91?_0x25d921['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x5518ef['status']+'.'):_0x52dca5(_0x5518ef['response'],_0x25d921);

},_0x5518ef['onerror']=function(){
_0x25d921['_webAudio']&&(_0x25d921['_html5']=!0x0,_0x25d921['_webAudio']=!0x1,_0x25d921['_sounds']=[],delete _0x3d9a2b[_0x58b7b7],_0x25d921['load']());

};
try{
_0x5518ef['send']();

}catch(_0x2f200d){
_0x5518ef['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x585b8c,_0x4ec780){
var _0x541687=this,_0x19b2a6=null;
if('number'===typeof _0x585b8c)_0x19b2a6=_0x585b8c,_0x585b8c=null;
else{
if('string'===typeof _0x585b8c&&'loaded'===_0x541687['_state']&&!_0x541687['_sprite'][_0x585b8c])return null;
if('undefined'===typeof _0x585b8c&&(_0x585b8c='__default',!_0x541687['_playLock'])){
for(var _0x1fbeb2=0x0,_0x456ab8=0x0;
_0x456ab8<_0x541687['_sounds']['length'];
_0x456ab8++)_0x541687['_sounds'][_0x456ab8]['_paused']&&!_0x541687['_sounds'][_0x456ab8]['_ended']&&(_0x1fbeb2++,_0x19b2a6=_0x541687['_sounds'][_0x456ab8]['_id']);
0x1===_0x1fbeb2?_0x585b8c=null:_0x19b2a6=null;

}
}var _0x6897db=_0x19b2a6?_0x541687['_soundById'](_0x19b2a6):_0x541687['_inactiveSound']();
if(!_0x6897db)return null;
_0x19b2a6&&!_0x585b8c&&(_0x585b8c=_0x6897db['_sprite']||'__default');
if('loaded'!==_0x541687['_state']){
_0x6897db['_sprite']=_0x585b8c,_0x6897db['_ended']=!0x1;
var _0xaeb300=_0x6897db['_id'];
return _0x541687['_queue']['push']({
'event':'play','action':function(){
_0x541687['play'](_0xaeb300);

}
}),_0xaeb300;

}if(_0x19b2a6&&!_0x6897db['_paused'])return _0x4ec780||_0x541687['_loadQueue']('play'),_0x6897db['_id'];
_0x541687['_webAudio']&&_0x4d7036['_autoResume']();
var _0xcbbd27=Math['max'](0x0,0x0<_0x6897db['_seek']?_0x6897db['_seek']:_0x541687['_sprite'][_0x585b8c][0x0]/0x3e8),_0x3b74bc=Math['max'](0x0,(_0x541687['_sprite'][_0x585b8c][0x0]+_0x541687['_sprite'][_0x585b8c][0x1])/0x3e8-_0xcbbd27),_0x2b229c=0x3e8*_0x3b74bc/Math['abs'](_0x6897db['_rate']),_0x44eb13=_0x541687['_sprite'][_0x585b8c][0x0]/0x3e8,_0x405d7e=(_0x541687['_sprite'][_0x585b8c][0x0]+_0x541687['_sprite'][_0x585b8c][0x1])/0x3e8;
_0x6897db['_sprite']=_0x585b8c,_0x6897db['_ended']=!0x1;
var _0x1bfe6f=function(){
_0x6897db['_paused']=!0x1,_0x6897db['_seek']=_0xcbbd27,_0x6897db['_start']=_0x44eb13,_0x6897db['_stop']=_0x405d7e,_0x6897db['_loop']=!(!_0x6897db['_loop']&&!_0x541687['_sprite'][_0x585b8c][0x2]);

};
if(_0xcbbd27>=_0x405d7e)_0x541687['_ended'](_0x6897db);
else{
var _0x27c158=_0x6897db['_node'];
if(_0x541687['_webAudio'])_0x19b2a6=function(){
_0x541687['_playLock']=!0x1,_0x1bfe6f(),_0x541687['_refreshBuffer'](_0x6897db),_0x27c158['gain']['setValueAtTime'](_0x6897db['_muted']||_0x541687['_muted']?0x0:_0x6897db['_volume'],_0x4d7036['ctx']['currentTime']),_0x6897db['_playStart']=_0x4d7036['ctx']['currentTime'],'undefined'===typeof _0x27c158['bufferSource']['start']?_0x6897db['_loop']?_0x27c158['bufferSource']['noteGrainOn'](0x0,_0xcbbd27,0x15180):_0x27c158['bufferSource']['noteGrainOn'](0x0,_0xcbbd27,_0x3b74bc):_0x6897db['_loop']?_0x27c158['bufferSource']['start'](0x0,_0xcbbd27,0x15180):_0x27c158['bufferSource']['start'](0x0,_0xcbbd27,_0x3b74bc),Infinity!==_0x2b229c&&(_0x541687['_endTimers'][_0x6897db['_id']]=setTimeout(_0x541687['_ended']['bind'](_0x541687,_0x6897db),_0x2b229c)),_0x4ec780||setTimeout(function(){
_0x541687['_emit']('play',_0x6897db['_id']),_0x541687['_loadQueue']();

},0x0);

},'running'===_0x4d7036['state']&&'interrupted'!==_0x4d7036['ctx']['state']?_0x19b2a6():(_0x541687['_playLock']=!0x0,_0x541687['once']('resume',_0x19b2a6),_0x541687['_clearTimer'](_0x6897db['_id']));
else{
var _0x4f19c8=function(){
_0x27c158['currentTime']=_0xcbbd27,_0x27c158['muted']=_0x6897db['_muted']||_0x541687['_muted']||_0x4d7036['_muted']||_0x27c158['muted'],_0x27c158['volume']=_0x6897db['_volume']*_0x4d7036['volume'](),_0x27c158['playbackRate']=_0x6897db['_rate'];
try{
var _0x56f124=_0x27c158['play']();
_0x56f124&&'undefined'!==typeof Promise&&(_0x56f124 instanceof Promise||'function'===typeof _0x56f124['then'])?(_0x541687['_playLock']=!0x0,_0x1bfe6f(),_0x56f124['then'](function(){
_0x541687['_playLock']=!0x1,_0x27c158['_unlocked']=!0x0,_0x4ec780||(_0x541687['_emit']('play',_0x6897db['_id']),_0x541687['_loadQueue']());

})['catch'](function(){
_0x541687['_playLock']=!0x1,_0x541687['_emit']('playerror',_0x6897db['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x6897db['_ended']=!0x0,_0x6897db['_paused']=!0x0;

})):_0x4ec780||(_0x541687['_playLock']=!0x1,_0x1bfe6f(),_0x541687['_emit']('play',_0x6897db['_id']),_0x541687['_loadQueue']()),_0x27c158['playbackRate']=_0x6897db['_rate'],_0x27c158['paused']?_0x541687['_emit']('playerror',_0x6897db['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x585b8c||_0x6897db['_loop']?_0x541687['_endTimers'][_0x6897db['_id']]=setTimeout(_0x541687['_ended']['bind'](_0x541687,_0x6897db),_0x2b229c):(_0x541687['_endTimers'][_0x6897db['_id']]=function(){
_0x541687['_ended'](_0x6897db),_0x27c158['removeEventListener']('ended',_0x541687['_endTimers'][_0x6897db['_id']],!0x1);

},_0x27c158['addEventListener']('ended',_0x541687['_endTimers'][_0x6897db['_id']],!0x1));

}catch(_0x350789){
_0x541687['_emit']('playerror',_0x6897db['_id'],_0x350789);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x27c158['src']&&(_0x27c158['src']=_0x541687['_src'],_0x27c158['load']()),_0x19b2a6=window&&window['ejecta']||!_0x27c158['readyState']&&_0x4d7036['_navigator']['isCocoonJS'];
if(0x3<=_0x27c158['readyState']||_0x19b2a6)_0x4f19c8();
else{
_0x541687['_playLock']=!0x0;
var _0x1a5c5e=function(){
_0x4f19c8(),_0x27c158['removeEventListener'](_0x4d7036['_canPlayEvent'],_0x1a5c5e,!0x1);

};
_0x27c158['addEventListener'](_0x4d7036['_canPlayEvent'],_0x1a5c5e,!0x1),_0x541687['_clearTimer'](_0x6897db['_id']);

}
}return _0x6897db['_id'];

}
},'pause':function(_0x194748,_0x537bef){
var _0x5ca876=this;
if('loaded'!==_0x5ca876['_state']||_0x5ca876['_playLock'])return _0x5ca876['_queue']['push']({
'event':'pause','action':function(){
_0x5ca876['pause'](_0x194748);

}
}),_0x5ca876;
for(var _0x4ac0bc=_0x5ca876['_getSoundIds'](_0x194748),_0x3391da=0x0;
_0x3391da<_0x4ac0bc['length'];
_0x3391da++){
_0x5ca876['_clearTimer'](_0x4ac0bc[_0x3391da]);
var _0x2de0c5=_0x5ca876['_soundById'](_0x4ac0bc[_0x3391da]);
if(_0x2de0c5&&!_0x2de0c5['_paused']&&(_0x2de0c5['_seek']=_0x5ca876['seek'](_0x4ac0bc[_0x3391da]),_0x2de0c5['_rateSeek']=0x0,_0x2de0c5['_paused']=!0x0,_0x5ca876['_stopFade'](_0x4ac0bc[_0x3391da]),_0x2de0c5['_node'])){
if(_0x5ca876['_webAudio']){
if(!_0x2de0c5['_node']['bufferSource'])continue;
'undefined'===typeof _0x2de0c5['_node']['bufferSource']['stop']?_0x2de0c5['_node']['bufferSource']['noteOff'](0x0):_0x2de0c5['_node']['bufferSource']['stop'](0x0),_0x5ca876['_cleanBuffer'](_0x2de0c5['_node']);

}else(!isNaN(_0x2de0c5['_node']['duration'])||Infinity===_0x2de0c5['_node']['duration'])&&_0x2de0c5['_node']['pause']();

}_0x537bef||_0x5ca876['_emit']('pause',_0x2de0c5?_0x2de0c5['_id']:null);

}return _0x5ca876;

},'stop':function(_0x35399c,_0x1b36eb){
var _0x35dc72=this;
if('loaded'!==_0x35dc72['_state']||_0x35dc72['_playLock'])return _0x35dc72['_queue']['push']({
'event':'stop','action':function(){
_0x35dc72['stop'](_0x35399c);

}
}),_0x35dc72;
for(var _0x29475f=_0x35dc72['_getSoundIds'](_0x35399c),_0x1a2db9=0x0;
_0x1a2db9<_0x29475f['length'];
_0x1a2db9++){
_0x35dc72['_clearTimer'](_0x29475f[_0x1a2db9]);
var _0x1c7d36=_0x35dc72['_soundById'](_0x29475f[_0x1a2db9]);
if(_0x1c7d36){
_0x1c7d36['_seek']=_0x1c7d36['_start']||0x0,_0x1c7d36['_rateSeek']=0x0,_0x1c7d36['_paused']=!0x0,_0x1c7d36['_ended']=!0x0,_0x35dc72['_stopFade'](_0x29475f[_0x1a2db9]);
if(_0x1c7d36['_node']){
if(_0x35dc72['_webAudio'])_0x1c7d36['_node']['bufferSource']&&('undefined'===typeof _0x1c7d36['_node']['bufferSource']['stop']?_0x1c7d36['_node']['bufferSource']['noteOff'](0x0):_0x1c7d36['_node']['bufferSource']['stop'](0x0),_0x35dc72['_cleanBuffer'](_0x1c7d36['_node']));
else{
if(!isNaN(_0x1c7d36['_node']['duration'])||Infinity===_0x1c7d36['_node']['duration'])_0x1c7d36['_node']['currentTime']=_0x1c7d36['_start']||0x0,_0x1c7d36['_node']['pause'](),Infinity===_0x1c7d36['_node']['duration']&&_0x35dc72['_clearSound'](_0x1c7d36['_node']);

}
}_0x1b36eb||_0x35dc72['_emit']('stop',_0x1c7d36['_id']);

}
}return _0x35dc72;

},'mute':function(_0x3b1a0f,_0x939ecc){
var _0x180ff7=this;
if('loaded'!==_0x180ff7['_state']||_0x180ff7['_playLock'])return _0x180ff7['_queue']['push']({
'event':'mute','action':function(){
_0x180ff7['mute'](_0x3b1a0f,_0x939ecc);

}
}),_0x180ff7;
if('undefined'===typeof _0x939ecc){
if('boolean'===typeof _0x3b1a0f)_0x180ff7['_muted']=_0x3b1a0f;
else return _0x180ff7['_muted'];

}for(var _0x4b1184=_0x180ff7['_getSoundIds'](_0x939ecc),_0x203f14=0x0;
_0x203f14<_0x4b1184['length'];
_0x203f14++){
var _0xc3375a=_0x180ff7['_soundById'](_0x4b1184[_0x203f14]);
_0xc3375a&&(_0xc3375a['_muted']=_0x3b1a0f,_0xc3375a['_interval']&&_0x180ff7['_stopFade'](_0xc3375a['_id']),_0x180ff7['_webAudio']&&_0xc3375a['_node']?_0xc3375a['_node']['gain']['setValueAtTime'](_0x3b1a0f?0x0:_0xc3375a['_volume'],_0x4d7036['ctx']['currentTime']):_0xc3375a['_node']&&(_0xc3375a['_node']['muted']=_0x4d7036['_muted']?!0x0:_0x3b1a0f),_0x180ff7['_emit']('mute',_0xc3375a['_id']));

}return _0x180ff7;

},'volume':function(){
var _0x4a0e45=this,_0x58e42e=arguments,_0x547ad2,_0x2512b9;
if(0x0===_0x58e42e['length'])return _0x4a0e45['_volume'];
0x1===_0x58e42e['length']||0x2===_0x58e42e['length']&&'undefined'===typeof _0x58e42e[0x1]?0x0<=_0x4a0e45['_getSoundIds']()['indexOf'](_0x58e42e[0x0])?_0x2512b9=parseInt(_0x58e42e[0x0],0xa):_0x547ad2=parseFloat(_0x58e42e[0x0]):0x2<=_0x58e42e['length']&&(_0x547ad2=parseFloat(_0x58e42e[0x0]),_0x2512b9=parseInt(_0x58e42e[0x1],0xa));
var _0x4209ce;
if('undefined'!==typeof _0x547ad2&&0x0<=_0x547ad2&&0x1>=_0x547ad2){
if('loaded'!==_0x4a0e45['_state']||_0x4a0e45['_playLock'])return _0x4a0e45['_queue']['push']({
'event':'volume','action':function(){
_0x4a0e45['volume']['apply'](_0x4a0e45,_0x58e42e);

}
}),_0x4a0e45;
'undefined'===typeof _0x2512b9&&(_0x4a0e45['_volume']=_0x547ad2),_0x2512b9=_0x4a0e45['_getSoundIds'](_0x2512b9);
for(var _0x5b04d7=0x0;
_0x5b04d7<_0x2512b9['length'];
_0x5b04d7++)if(_0x4209ce=_0x4a0e45['_soundById'](_0x2512b9[_0x5b04d7]))_0x4209ce['_volume']=_0x547ad2,_0x58e42e[0x2]||_0x4a0e45['_stopFade'](_0x2512b9[_0x5b04d7]),_0x4a0e45['_webAudio']&&_0x4209ce['_node']&&!_0x4209ce['_muted']?_0x4209ce['_node']['gain']['setValueAtTime'](_0x547ad2,_0x4d7036['ctx']['currentTime']):_0x4209ce['_node']&&!_0x4209ce['_muted']&&(_0x4209ce['_node']['volume']=_0x547ad2*_0x4d7036['volume']()),_0x4a0e45['_emit']('volume',_0x4209ce['_id']);

}else return(_0x4209ce=_0x2512b9?_0x4a0e45['_soundById'](_0x2512b9):_0x4a0e45['_sounds'][0x0])?_0x4209ce['_volume']:0x0;
return _0x4a0e45;

},'fade':function(_0x218f89,_0x3286b7,_0x40fbcf,_0x3135f5){
var _0x161ba5=this;
if('loaded'!==_0x161ba5['_state']||_0x161ba5['_playLock'])return _0x161ba5['_queue']['push']({
'event':'fade','action':function(){
_0x161ba5['fade'](_0x218f89,_0x3286b7,_0x40fbcf,_0x3135f5);

}
}),_0x161ba5;
_0x218f89=Math['min'](Math['max'](0x0,parseFloat(_0x218f89)),0x1),_0x3286b7=Math['min'](Math['max'](0x0,parseFloat(_0x3286b7)),0x1),_0x40fbcf=parseFloat(_0x40fbcf),_0x161ba5['volume'](_0x218f89,_0x3135f5);
for(var _0x41bdf7=_0x161ba5['_getSoundIds'](_0x3135f5),_0x5e4a5c=0x0;
_0x5e4a5c<_0x41bdf7['length'];
_0x5e4a5c++){
var _0x18b389=_0x161ba5['_soundById'](_0x41bdf7[_0x5e4a5c]);
if(_0x18b389){
_0x3135f5||_0x161ba5['_stopFade'](_0x41bdf7[_0x5e4a5c]);
if(_0x161ba5['_webAudio']&&!_0x18b389['_muted']){
var _0x2a59a4=_0x4d7036['ctx']['currentTime'],_0x5320c8=_0x2a59a4+_0x40fbcf/0x3e8;
_0x18b389['_volume']=_0x218f89,_0x18b389['_node']['gain']['setValueAtTime'](_0x218f89,_0x2a59a4),_0x18b389['_node']['gain']['linearRampToValueAtTime'](_0x3286b7,_0x5320c8);

}_0x161ba5['_startFadeInterval'](_0x18b389,_0x218f89,_0x3286b7,_0x40fbcf,_0x41bdf7[_0x5e4a5c],'undefined'===typeof _0x3135f5);

}
}return _0x161ba5;

},'_startFadeInterval':function(_0x4b9c8b,_0x187bcc,_0x4259b7,_0x81a476,_0x56deb7,_0x28a6e5){
var _0x2a6c04=this,_0x50b3e5=_0x187bcc,_0x2ee235=_0x4259b7-_0x187bcc;
_0x56deb7=Math['abs'](_0x2ee235/0.01),_0x56deb7=Math['max'](0x4,0x0<_0x56deb7?_0x81a476/_0x56deb7:_0x81a476);
var _0x3f1f9c=Date['now']();
_0x4b9c8b['_fadeTo']=_0x4259b7,_0x4b9c8b['_interval']=setInterval(function(){
var _0x50a754=(Date['now']()-_0x3f1f9c)/_0x81a476;
_0x3f1f9c=Date['now'](),_0x50b3e5+=_0x2ee235*_0x50a754,_0x50b3e5=0x0>_0x2ee235?Math['max'](_0x4259b7,_0x50b3e5):Math['min'](_0x4259b7,_0x50b3e5),_0x50b3e5=Math['round'](0x64*_0x50b3e5)/0x64,_0x2a6c04['_webAudio']?_0x4b9c8b['_volume']=_0x50b3e5:_0x2a6c04['volume'](_0x50b3e5,_0x4b9c8b['_id'],!0x0),_0x28a6e5&&(_0x2a6c04['_volume']=_0x50b3e5);
if(_0x4259b7<_0x187bcc&&_0x50b3e5<=_0x4259b7||_0x4259b7>_0x187bcc&&_0x50b3e5>=_0x4259b7)clearInterval(_0x4b9c8b['_interval']),_0x4b9c8b['_interval']=null,_0x4b9c8b['_fadeTo']=null,_0x2a6c04['volume'](_0x4259b7,_0x4b9c8b['_id']),_0x2a6c04['_emit']('fade',_0x4b9c8b['_id']);

},_0x56deb7);

},'_stopFade':function(_0x589435){
var _0x257e2c=this['_soundById'](_0x589435);
return _0x257e2c&&_0x257e2c['_interval']&&(this['_webAudio']&&_0x257e2c['_node']['gain']['cancelScheduledValues'](_0x4d7036['ctx']['currentTime']),clearInterval(_0x257e2c['_interval']),_0x257e2c['_interval']=null,this['volume'](_0x257e2c['_fadeTo'],_0x589435),_0x257e2c['_fadeTo']=null,this['_emit']('fade',_0x589435)),this;

},'loop':function(){
var _0x2c065f=arguments,_0x6aad12,_0xed599d;
if(0x0===_0x2c065f['length'])return this['_loop'];
if(0x1===_0x2c065f['length']){
if('boolean'===typeof _0x2c065f[0x0])this['_loop']=_0x6aad12=_0x2c065f[0x0];
else return(_0x2c065f=this['_soundById'](parseInt(_0x2c065f[0x0],0xa)))?_0x2c065f['_loop']:!0x1;

}else 0x2===_0x2c065f['length']&&(_0x6aad12=_0x2c065f[0x0],_0xed599d=parseInt(_0x2c065f[0x1],0xa));
_0xed599d=this['_getSoundIds'](_0xed599d);
for(var _0x58aaa3=0x0;
_0x58aaa3<_0xed599d['length'];
_0x58aaa3++)if(_0x2c065f=this['_soundById'](_0xed599d[_0x58aaa3])){
if(_0x2c065f['_loop']=_0x6aad12,this['_webAudio']&&_0x2c065f['_node']&&_0x2c065f['_node']['bufferSource']&&(_0x2c065f['_node']['bufferSource']['loop']=_0x6aad12))_0x2c065f['_node']['bufferSource']['loopStart']=_0x2c065f['_start']||0x0,_0x2c065f['_node']['bufferSource']['loopEnd']=_0x2c065f['_stop'];

}return this;

},'rate':function(){
var _0x57d683=this,_0x3492a5=arguments,_0x4ca9dd,_0x359170;
0x0===_0x3492a5['length']?_0x359170=_0x57d683['_sounds'][0x0]['_id']:0x1===_0x3492a5['length']?0x0<=_0x57d683['_getSoundIds']()['indexOf'](_0x3492a5[0x0])?_0x359170=parseInt(_0x3492a5[0x0],0xa):_0x4ca9dd=parseFloat(_0x3492a5[0x0]):0x2===_0x3492a5['length']&&(_0x4ca9dd=parseFloat(_0x3492a5[0x0]),_0x359170=parseInt(_0x3492a5[0x1],0xa));
var _0x5c4b4d;
if('number'===typeof _0x4ca9dd){
if('loaded'!==_0x57d683['_state']||_0x57d683['_playLock'])return _0x57d683['_queue']['push']({
'event':'rate','action':function(){
_0x57d683['rate']['apply'](_0x57d683,_0x3492a5);

}
}),_0x57d683;
'undefined'===typeof _0x359170&&(_0x57d683['_rate']=_0x4ca9dd),_0x359170=_0x57d683['_getSoundIds'](_0x359170);
for(var _0x178fe7=0x0;
_0x178fe7<_0x359170['length'];
_0x178fe7++)if(_0x5c4b4d=_0x57d683['_soundById'](_0x359170[_0x178fe7])){
_0x57d683['playing'](_0x359170[_0x178fe7])&&(_0x5c4b4d['_rateSeek']=_0x57d683['seek'](_0x359170[_0x178fe7]),_0x5c4b4d['_playStart']=_0x57d683['_webAudio']?_0x4d7036['ctx']['currentTime']:_0x5c4b4d['_playStart']),_0x5c4b4d['_rate']=_0x4ca9dd,_0x57d683['_webAudio']&&_0x5c4b4d['_node']&&_0x5c4b4d['_node']['bufferSource']?_0x5c4b4d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4ca9dd,_0x4d7036['ctx']['currentTime']):_0x5c4b4d['_node']&&(_0x5c4b4d['_node']['playbackRate']=_0x4ca9dd);
var _0x28c15e=_0x57d683['seek'](_0x359170[_0x178fe7]),_0x28c15e=0x3e8*((_0x57d683['_sprite'][_0x5c4b4d['_sprite']][0x0]+_0x57d683['_sprite'][_0x5c4b4d['_sprite']][0x1])/0x3e8-_0x28c15e)/Math['abs'](_0x5c4b4d['_rate']);
if(_0x57d683['_endTimers'][_0x359170[_0x178fe7]]||!_0x5c4b4d['_paused'])_0x57d683['_clearTimer'](_0x359170[_0x178fe7]),_0x57d683['_endTimers'][_0x359170[_0x178fe7]]=setTimeout(_0x57d683['_ended']['bind'](_0x57d683,_0x5c4b4d),_0x28c15e);
_0x57d683['_emit']('rate',_0x5c4b4d['_id']);

}
}else return(_0x5c4b4d=_0x57d683['_soundById'](_0x359170))?_0x5c4b4d['_rate']:_0x57d683['_rate'];
return _0x57d683;

},'seek':function(){
var _0x4299ef=this,_0x3dd550=arguments,_0x425c0c,_0x18f60b;
0x0===_0x3dd550['length']?_0x18f60b=_0x4299ef['_sounds'][0x0]['_id']:0x1===_0x3dd550['length']?0x0<=_0x4299ef['_getSoundIds']()['indexOf'](_0x3dd550[0x0])?_0x18f60b=parseInt(_0x3dd550[0x0],0xa):_0x4299ef['_sounds']['length']&&(_0x18f60b=_0x4299ef['_sounds'][0x0]['_id'],_0x425c0c=parseFloat(_0x3dd550[0x0])):0x2===_0x3dd550['length']&&(_0x425c0c=parseFloat(_0x3dd550[0x0]),_0x18f60b=parseInt(_0x3dd550[0x1],0xa));
if('undefined'===typeof _0x18f60b)return _0x4299ef;
if('loaded'!==_0x4299ef['_state']||_0x4299ef['_playLock'])return _0x4299ef['_queue']['push']({
'event':'seek','action':function(){
_0x4299ef['seek']['apply'](_0x4299ef,_0x3dd550);

}
}),_0x4299ef;
var _0x464e22=_0x4299ef['_soundById'](_0x18f60b);
if(_0x464e22){
if('number'===typeof _0x425c0c&&0x0<=_0x425c0c){
var _0x1a98c8=_0x4299ef['playing'](_0x18f60b);
_0x1a98c8&&_0x4299ef['pause'](_0x18f60b,!0x0),_0x464e22['_seek']=_0x425c0c,_0x464e22['_ended']=!0x1,_0x4299ef['_clearTimer'](_0x18f60b),!_0x4299ef['_webAudio']&&_0x464e22['_node']&&!isNaN(_0x464e22['_node']['duration'])&&(_0x464e22['_node']['currentTime']=_0x425c0c);
var _0x442c57=function(){
_0x4299ef['_emit']('seek',_0x18f60b),_0x1a98c8&&_0x4299ef['play'](_0x18f60b,!0x0);

};
if(_0x1a98c8&&!_0x4299ef['_webAudio']){
var _0x26ee0b=function(){
_0x4299ef['_playLock']?setTimeout(_0x26ee0b,0x0):_0x442c57();

};
setTimeout(_0x26ee0b,0x0);

}else _0x442c57();

}else return _0x4299ef['_webAudio']?(_0x425c0c=_0x4299ef['playing'](_0x18f60b)?_0x4d7036['ctx']['currentTime']-_0x464e22['_playStart']:0x0,_0x464e22['_seek']+((_0x464e22['_rateSeek']?_0x464e22['_rateSeek']-_0x464e22['_seek']:0x0)+_0x425c0c*Math['abs'](_0x464e22['_rate']))):_0x464e22['_node']['currentTime'];

}return _0x4299ef;

},'playing':function(_0x570047){
if('number'===typeof _0x570047)return(_0x570047=this['_soundById'](_0x570047))?!_0x570047['_paused']:!0x1;
for(_0x570047=0x0;
_0x570047<this['_sounds']['length'];
_0x570047++)if(!this['_sounds'][_0x570047]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x178491){
var _0x4b1538=this['_duration'];
return(_0x178491=this['_soundById'](_0x178491))&&(_0x4b1538=this['_sprite'][_0x178491['_sprite']][0x1]/0x3e8),_0x4b1538;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xc9ab0=this['_sounds'],_0x425a8d=0x0;
_0x425a8d<_0xc9ab0['length'];
_0x425a8d++)_0xc9ab0[_0x425a8d]['_paused']||this['stop'](_0xc9ab0[_0x425a8d]['_id']),this['_webAudio']||(this['_clearSound'](_0xc9ab0[_0x425a8d]['_node']),_0xc9ab0[_0x425a8d]['_node']['removeEventListener']('error',_0xc9ab0[_0x425a8d]['_errorFn'],!0x1),_0xc9ab0[_0x425a8d]['_node']['removeEventListener'](_0x4d7036['_canPlayEvent'],_0xc9ab0[_0x425a8d]['_loadFn'],!0x1),_0x4d7036['_releaseHtml5Audio'](_0xc9ab0[_0x425a8d]['_node'])),delete _0xc9ab0[_0x425a8d]['_node'],this['_clearTimer'](_0xc9ab0[_0x425a8d]['_id']);
_0x425a8d=_0x4d7036['_howls']['indexOf'](this),0x0<=_0x425a8d&&_0x4d7036['_howls']['splice'](_0x425a8d,0x1),_0xc9ab0=!0x0;
for(_0x425a8d=0x0;
_0x425a8d<_0x4d7036['_howls']['length'];
_0x425a8d++)if(_0x4d7036['_howls'][_0x425a8d]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x4d7036['_howls'][_0x425a8d]['_src'])){
_0xc9ab0=!0x1;
break;

}return _0x3d9a2b&&_0xc9ab0&&delete _0x3d9a2b[this['_src']],_0x4d7036['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x21cbcb,_0x1be6ef,_0x702591,_0xbbfea1){
return _0x21cbcb=this['_on'+_0x21cbcb],'function'===typeof _0x1be6ef&&_0x21cbcb['push'](_0xbbfea1?{
'id':_0x702591,'fn':_0x1be6ef,'once':_0xbbfea1
}:{
'id':_0x702591,'fn':_0x1be6ef
}),this;

},'off':function(_0x1676d1,_0x413d8c,_0x40583b){
var _0x11f9b4=this['_on'+_0x1676d1],_0x5af758=0x0;
'number'===typeof _0x413d8c&&(_0x40583b=_0x413d8c,_0x413d8c=null);
if(_0x413d8c||_0x40583b)for(_0x5af758=0x0;
_0x5af758<_0x11f9b4['length'];
_0x5af758++){
if(_0x1676d1=_0x40583b===_0x11f9b4[_0x5af758]['id'],_0x413d8c===_0x11f9b4[_0x5af758]['fn']&&_0x1676d1||!_0x413d8c&&_0x1676d1){
_0x11f9b4['splice'](_0x5af758,0x1);
break;

}
}else{
if(_0x1676d1)this['_on'+_0x1676d1]=[];
else{
_0x413d8c=Object['keys'](this);
for(_0x5af758=0x0;
_0x5af758<_0x413d8c['length'];
_0x5af758++)0x0===_0x413d8c[_0x5af758]['indexOf']('_on')&&Array['isArray'](this[_0x413d8c[_0x5af758]])&&(this[_0x413d8c[_0x5af758]]=[]);

}
}return this;

},'once':function(_0x139e78,_0x55c2c9,_0x42cc7a){
return this['on'](_0x139e78,_0x55c2c9,_0x42cc7a,0x1),this;

},'_emit':function(_0x31e8aa,_0x17d242,_0x51f41b){
for(var _0x302e0a=this['_on'+_0x31e8aa],_0x2f677a=_0x302e0a['length']-0x1;
0x0<=_0x2f677a;
_0x2f677a--)if(!_0x302e0a[_0x2f677a]['id']||_0x302e0a[_0x2f677a]['id']===_0x17d242||'load'===_0x31e8aa)setTimeout(function(_0x5eef2f){
_0x5eef2f['call'](this,_0x17d242,_0x51f41b);

}['bind'](this,_0x302e0a[_0x2f677a]['fn']),0x0),_0x302e0a[_0x2f677a]['once']&&this['off'](_0x31e8aa,_0x302e0a[_0x2f677a]['fn'],_0x302e0a[_0x2f677a]['id']);
return this['_loadQueue'](_0x31e8aa),this;

},'_loadQueue':function(_0xf0a6fb){
if(0x0<this['_queue']['length']){
var _0x438311=this['_queue'][0x0];
_0x438311['event']===_0xf0a6fb&&(this['_queue']['shift'](),this['_loadQueue']()),_0xf0a6fb||_0x438311['action']();

}return this;

},'_ended':function(_0x11f296){
var _0x469fa6=_0x11f296['_sprite'];
if(!this['_webAudio']&&_0x11f296['_node']&&!_0x11f296['_node']['paused']&&!_0x11f296['_node']['ended']&&_0x11f296['_node']['currentTime']<_0x11f296['_stop'])return setTimeout(this['_ended']['bind'](this,_0x11f296),0x64),this;
_0x469fa6=!(!_0x11f296['_loop']&&!this['_sprite'][_0x469fa6][0x2]),this['_emit']('end',_0x11f296['_id']),!this['_webAudio']&&_0x469fa6&&this['stop'](_0x11f296['_id'],!0x0)['play'](_0x11f296['_id']);
if(this['_webAudio']&&_0x469fa6){
this['_emit']('play',_0x11f296['_id']),_0x11f296['_seek']=_0x11f296['_start']||0x0,_0x11f296['_rateSeek']=0x0,_0x11f296['_playStart']=_0x4d7036['ctx']['currentTime'];
var _0x3a751a=0x3e8*(_0x11f296['_stop']-_0x11f296['_start'])/Math['abs'](_0x11f296['_rate']);
this['_endTimers'][_0x11f296['_id']]=setTimeout(this['_ended']['bind'](this,_0x11f296),_0x3a751a);

}return this['_webAudio']&&!_0x469fa6&&(_0x11f296['_paused']=!0x0,_0x11f296['_ended']=!0x0,_0x11f296['_seek']=_0x11f296['_start']||0x0,_0x11f296['_rateSeek']=0x0,this['_clearTimer'](_0x11f296['_id']),this['_cleanBuffer'](_0x11f296['_node']),_0x4d7036['_autoSuspend']()),!this['_webAudio']&&!_0x469fa6&&this['stop'](_0x11f296['_id'],!0x0),this;

},'_clearTimer':function(_0x3c2c69){
if(this['_endTimers'][_0x3c2c69]){
if('function'!==typeof this['_endTimers'][_0x3c2c69])clearTimeout(this['_endTimers'][_0x3c2c69]);
else{
var _0x472f1b=this['_soundById'](_0x3c2c69);
_0x472f1b&&_0x472f1b['_node']&&_0x472f1b['_node']['removeEventListener']('ended',this['_endTimers'][_0x3c2c69],!0x1);

}delete this['_endTimers'][_0x3c2c69];

}return this;

},'_soundById':function(_0x485022){
for(var _0x44e2bf=0x0;
_0x44e2bf<this['_sounds']['length'];
_0x44e2bf++)if(_0x485022===this['_sounds'][_0x44e2bf]['_id'])return this['_sounds'][_0x44e2bf];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x169244=0x0;
_0x169244<this['_sounds']['length'];
_0x169244++)if(this['_sounds'][_0x169244]['_ended'])return this['_sounds'][_0x169244]['reset']();
return new _0x18998b(this);

},'_drain':function(){
var _0x2ab05e=this['_pool'],_0x4b5f02=0x0,_0x4c682d=0x0;
if(!(this['_sounds']['length']<_0x2ab05e)){
for(_0x4c682d=0x0;
_0x4c682d<this['_sounds']['length'];
_0x4c682d++)this['_sounds'][_0x4c682d]['_ended']&&_0x4b5f02++;
for(_0x4c682d=this['_sounds']['length']-0x1;
0x0<=_0x4c682d&&!(_0x4b5f02<=_0x2ab05e);
_0x4c682d--)this['_sounds'][_0x4c682d]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4c682d]['_node']&&this['_sounds'][_0x4c682d]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4c682d,0x1),_0x4b5f02--);

}
},'_getSoundIds':function(_0x11afc0){
if('undefined'===typeof _0x11afc0){
_0x11afc0=[];
for(var _0x2008e3=0x0;
_0x2008e3<this['_sounds']['length'];
_0x2008e3++)_0x11afc0['push'](this['_sounds'][_0x2008e3]['_id']);
return _0x11afc0;

}return[_0x11afc0];

},'_refreshBuffer':function(_0xce8f31){
_0xce8f31['_node']['bufferSource']=_0x4d7036['ctx']['createBufferSource'](),_0xce8f31['_node']['bufferSource']['buffer']=_0x3d9a2b[this['_src']],_0xce8f31['_panner']?_0xce8f31['_node']['bufferSource']['connect'](_0xce8f31['_panner']):_0xce8f31['_node']['bufferSource']['connect'](_0xce8f31['_node']);
if(_0xce8f31['_node']['bufferSource']['loop']=_0xce8f31['_loop'])_0xce8f31['_node']['bufferSource']['loopStart']=_0xce8f31['_start']||0x0,_0xce8f31['_node']['bufferSource']['loopEnd']=_0xce8f31['_stop']||0x0;
return _0xce8f31['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xce8f31['_rate'],_0x4d7036['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x226a52){
var _0x2aa55a=_0x4d7036['_navigator']&&0x0<=_0x4d7036['_navigator']['vendor']['indexOf']('Apple');
if(_0x4d7036['_scratchBuffer']&&_0x226a52['bufferSource']&&(_0x226a52['bufferSource']['onended']=null,_0x226a52['bufferSource']['disconnect'](0x0),_0x2aa55a))try{
_0x226a52['bufferSource']['buffer']=_0x4d7036['_scratchBuffer'];

}catch(_0x6a97dd){

}return _0x226a52['bufferSource']=null,this;

},'_clearSound':function(_0x1fd934){
/MSIE |Trident\//['test'](_0x4d7036['_navigator']&&_0x4d7036['_navigator']['userAgent'])||(_0x1fd934['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x18998b=function(_0x53d159){
this['_parent']=_0x53d159,this['init']();

};
_0x18998b['prototype']={
'init':function(){
var _0x51068f=this['_parent'];
return this['_muted']=_0x51068f['_muted'],this['_loop']=_0x51068f['_loop'],this['_volume']=_0x51068f['_volume'],this['_rate']=_0x51068f['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x4d7036['_counter'],_0x51068f['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x788c48=this['_parent'],_0x40df36=_0x4d7036['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x788c48['_webAudio']?(this['_node']='undefined'===typeof _0x4d7036['ctx']['createGain']?_0x4d7036['ctx']['createGainNode']():_0x4d7036['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x40df36,_0x4d7036['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x4d7036['masterGain'])):_0x4d7036['noAudio']||(this['_node']=_0x4d7036['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x4d7036['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x788c48['_src'],this['_node']['preload']=!0x0===_0x788c48['_preload']?'auto':_0x788c48['_preload'],this['_node']['volume']=_0x40df36*_0x4d7036['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0xfc852b=this['_parent'];
return this['_muted']=_0xfc852b['_muted'],this['_loop']=_0xfc852b['_loop'],this['_volume']=_0xfc852b['_volume'],this['_rate']=_0xfc852b['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x4d7036['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4fe95b=this['_parent'];
_0x4fe95b['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x4fe95b['_sprite'])['length']&&(_0x4fe95b['_sprite']={
'__default':[0x0,0x3e8*_0x4fe95b['_duration']]
}),'loaded'!==_0x4fe95b['_state']&&(_0x4fe95b['_state']='loaded',_0x4fe95b['_emit']('load'),_0x4fe95b['_loadQueue']()),this['_node']['removeEventListener'](_0x4d7036['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3d9a2b={

},_0x52dca5=function(_0x49a9b3,_0x24de76){
var _0x3cfa46=function(){
_0x24de76['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x1b5729=function(_0x1dafd1){
_0x1dafd1&&0x0<_0x24de76['_sounds']['length']?(_0x3d9a2b[_0x24de76['_src']]=_0x1dafd1,_0x304995(_0x24de76,_0x1dafd1)):_0x3cfa46();

};
'undefined'!==typeof Promise&&0x1===_0x4d7036['ctx']['decodeAudioData']['length']?_0x4d7036['ctx']['decodeAudioData'](_0x49a9b3)['then'](_0x1b5729)['catch'](_0x3cfa46):_0x4d7036['ctx']['decodeAudioData'](_0x49a9b3,_0x1b5729,_0x3cfa46);

},_0x304995=function(_0x283739,_0x2ec7f2){
_0x2ec7f2&&!_0x283739['_duration']&&(_0x283739['_duration']=_0x2ec7f2['duration']),0x0===Object['keys'](_0x283739['_sprite'])['length']&&(_0x283739['_sprite']={
'__default':[0x0,0x3e8*_0x283739['_duration']]
}),'loaded'!==_0x283739['_state']&&(_0x283739['_state']='loaded',_0x283739['_emit']('load'),_0x283739['_loadQueue']());

},_0x5ca6f1=function(){
if(_0x4d7036['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x4d7036['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x4d7036['ctx']=new webkitAudioContext():_0x4d7036['usingWebAudio']=!0x1;

}catch(_0x1f3a19){
_0x4d7036['usingWebAudio']=!0x1;

}_0x4d7036['ctx']||(_0x4d7036['usingWebAudio']=!0x1);
var _0xb38913=/iP(hone|od|ad)/['test'](_0x4d7036['_navigator']&&_0x4d7036['_navigator']['platform']),_0x3fb34d=_0x4d7036['_navigator']&&_0x4d7036['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3fb34d=_0x3fb34d?parseInt(_0x3fb34d[0x1],0xa):null;
_0xb38913&&_0x3fb34d&&0x9>_0x3fb34d&&(_0xb38913=/safari/['test'](_0x4d7036['_navigator']&&_0x4d7036['_navigator']['userAgent']['toLowerCase']()),_0x4d7036['_navigator']&&!_0xb38913&&(_0x4d7036['usingWebAudio']=!0x1)),_0x4d7036['usingWebAudio']&&(_0x4d7036['masterGain']='undefined'===typeof _0x4d7036['ctx']['createGain']?_0x4d7036['ctx']['createGainNode']():_0x4d7036['ctx']['createGain'](),_0x4d7036['masterGain']['gain']['setValueAtTime'](_0x4d7036['_muted']?0x0:_0x4d7036['_volume'],_0x4d7036['ctx']['currentTime']),_0x4d7036['masterGain']['connect'](_0x4d7036['ctx']['destination'])),_0x4d7036['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x4d7036,'Howl':_0x462585
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x4d7036,exports['Howl']=_0x462585),'undefined'!==typeof global?(global['HowlerGlobal']=_0x1642dd,global['Howler']=_0x4d7036,global['Howl']=_0x462585,global['Sound']=_0x18998b):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x1642dd,window['Howler']=_0x4d7036,window['Howl']=_0x462585,window['Sound']=_0x18998b);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x166fd4){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x4a61fe=this['_howls']['length']-0x1;
0x0<=_0x4a61fe;
_0x4a61fe--)this['_howls'][_0x4a61fe]['stereo'](_0x166fd4);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x2ec2db,_0x8d7b1,_0x957225){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x8d7b1='number'!==typeof _0x8d7b1?this['_pos'][0x1]:_0x8d7b1,_0x957225='number'!==typeof _0x957225?this['_pos'][0x2]:_0x957225;
if('number'===typeof _0x2ec2db)this['_pos']=[_0x2ec2db,_0x8d7b1,_0x957225],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x1c89ef,_0x14c941,_0x40861f,_0x178241,_0x48ae93,_0x1e9117){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x2d3bcb=this['_orientation'];
_0x14c941='number'!==typeof _0x14c941?_0x2d3bcb[0x1]:_0x14c941,_0x40861f='number'!==typeof _0x40861f?_0x2d3bcb[0x2]:_0x40861f,_0x178241='number'!==typeof _0x178241?_0x2d3bcb[0x3]:_0x178241,_0x48ae93='number'!==typeof _0x48ae93?_0x2d3bcb[0x4]:_0x48ae93,_0x1e9117='number'!==typeof _0x1e9117?_0x2d3bcb[0x5]:_0x1e9117;
if('number'===typeof _0x1c89ef)this['_orientation']=[_0x1c89ef,_0x14c941,_0x40861f,_0x178241,_0x48ae93,_0x1e9117],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x1c89ef,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x14c941,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x40861f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x178241,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x48ae93,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1e9117,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x1c89ef,_0x14c941,_0x40861f,_0x178241,_0x48ae93,_0x1e9117);
else return _0x2d3bcb;
return this;

};
var _0x41c723=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x25184d){
return this['_orientation']=_0x25184d['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x25184d['stereo']||null,this['_pos']=_0x25184d['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x25184d['coneInnerAngle']?_0x25184d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x25184d['coneOuterAngle']?_0x25184d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x25184d['coneOuterGain']?_0x25184d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x25184d['distanceModel']?_0x25184d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x25184d['maxDistance']?_0x25184d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x25184d['panningModel']?_0x25184d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x25184d['refDistance']?_0x25184d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x25184d['rolloffFactor']?_0x25184d['rolloffFactor']:0x1
},this['_onstereo']=_0x25184d['onstereo']?[{
'fn':_0x25184d['onstereo']
}]:[],this['_onpos']=_0x25184d['onpos']?[{
'fn':_0x25184d['onpos']
}]:[],this['_onorientation']=_0x25184d['onorientation']?[{
'fn':_0x25184d['onorientation']
}]:[],_0x41c723['call'](this,_0x25184d);

},Howl['prototype']['stereo']=function(_0x465d67,_0x325a57){
var _0x5627c2=this;
if(!_0x5627c2['_webAudio'])return _0x5627c2;
if('loaded'!==_0x5627c2['_state'])return _0x5627c2['_queue']['push']({
'event':'stereo','action':function(){
_0x5627c2['stereo'](_0x465d67,_0x325a57);

}
}),_0x5627c2;
var _0x3e7a13='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x325a57){
if('number'===typeof _0x465d67)_0x5627c2['_stereo']=_0x465d67,_0x5627c2['_pos']=[_0x465d67,0x0,0x0];
else return _0x5627c2['_stereo'];

}for(var _0xba0972=_0x5627c2['_getSoundIds'](_0x325a57),_0x46b519=0x0;
_0x46b519<_0xba0972['length'];
_0x46b519++){
var _0x25e3ce=_0x5627c2['_soundById'](_0xba0972[_0x46b519]);
if(_0x25e3ce){
if('number'===typeof _0x465d67)_0x25e3ce['_stereo']=_0x465d67,_0x25e3ce['_pos']=[_0x465d67,0x0,0x0],_0x25e3ce['_node']&&(_0x25e3ce['_pannerAttr']['panningModel']='equalpower',(!_0x25e3ce['_panner']||!_0x25e3ce['_panner']['pan'])&&_0x21a63e(_0x25e3ce,_0x3e7a13),'spatial'===_0x3e7a13?'undefined'!==typeof _0x25e3ce['_panner']['positionX']?(_0x25e3ce['_panner']['positionX']['setValueAtTime'](_0x465d67,Howler['ctx']['currentTime']),_0x25e3ce['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x25e3ce['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x25e3ce['_panner']['setPosition'](_0x465d67,0x0,0x0):_0x25e3ce['_panner']['pan']['setValueAtTime'](_0x465d67,Howler['ctx']['currentTime'])),_0x5627c2['_emit']('stereo',_0x25e3ce['_id']);
else return _0x25e3ce['_stereo'];

}
}return _0x5627c2;

},Howl['prototype']['pos']=function(_0x53759e,_0x3a86f1,_0x5af904,_0x210807){
var _0x4a5dd8=this;
if(!_0x4a5dd8['_webAudio'])return _0x4a5dd8;
if('loaded'!==_0x4a5dd8['_state'])return _0x4a5dd8['_queue']['push']({
'event':'pos','action':function(){
_0x4a5dd8['pos'](_0x53759e,_0x3a86f1,_0x5af904,_0x210807);

}
}),_0x4a5dd8;
_0x3a86f1='number'!==typeof _0x3a86f1?0x0:_0x3a86f1,_0x5af904='number'!==typeof _0x5af904?-0.5:_0x5af904;
if('undefined'===typeof _0x210807){
if('number'===typeof _0x53759e)_0x4a5dd8['_pos']=[_0x53759e,_0x3a86f1,_0x5af904];
else return _0x4a5dd8['_pos'];

}for(var _0x54e332=_0x4a5dd8['_getSoundIds'](_0x210807),_0x4c79b3=0x0;
_0x4c79b3<_0x54e332['length'];
_0x4c79b3++){
var _0x4d5314=_0x4a5dd8['_soundById'](_0x54e332[_0x4c79b3]);
if(_0x4d5314){
if('number'===typeof _0x53759e)_0x4d5314['_pos']=[_0x53759e,_0x3a86f1,_0x5af904],_0x4d5314['_node']&&((!_0x4d5314['_panner']||_0x4d5314['_panner']['pan'])&&_0x21a63e(_0x4d5314,'spatial'),'undefined'!==typeof _0x4d5314['_panner']['positionX']?(_0x4d5314['_panner']['positionX']['setValueAtTime'](_0x53759e,Howler['ctx']['currentTime']),_0x4d5314['_panner']['positionY']['setValueAtTime'](_0x3a86f1,Howler['ctx']['currentTime']),_0x4d5314['_panner']['positionZ']['setValueAtTime'](_0x5af904,Howler['ctx']['currentTime'])):_0x4d5314['_panner']['setPosition'](_0x53759e,_0x3a86f1,_0x5af904)),_0x4a5dd8['_emit']('pos',_0x4d5314['_id']);
else return _0x4d5314['_pos'];

}
}return _0x4a5dd8;

},Howl['prototype']['orientation']=function(_0x58948d,_0x39f58e,_0xdc6a7e,_0x458db7){
var _0x1ee84c=this;
if(!_0x1ee84c['_webAudio'])return _0x1ee84c;
if('loaded'!==_0x1ee84c['_state'])return _0x1ee84c['_queue']['push']({
'event':'orientation','action':function(){
_0x1ee84c['orientation'](_0x58948d,_0x39f58e,_0xdc6a7e,_0x458db7);

}
}),_0x1ee84c;
_0x39f58e='number'!==typeof _0x39f58e?_0x1ee84c['_orientation'][0x1]:_0x39f58e,_0xdc6a7e='number'!==typeof _0xdc6a7e?_0x1ee84c['_orientation'][0x2]:_0xdc6a7e;
if('undefined'===typeof _0x458db7){
if('number'===typeof _0x58948d)_0x1ee84c['_orientation']=[_0x58948d,_0x39f58e,_0xdc6a7e];
else return _0x1ee84c['_orientation'];

}for(var _0x4716a4=_0x1ee84c['_getSoundIds'](_0x458db7),_0x149649=0x0;
_0x149649<_0x4716a4['length'];
_0x149649++){
var _0x25cbbb=_0x1ee84c['_soundById'](_0x4716a4[_0x149649]);
if(_0x25cbbb){
if('number'===typeof _0x58948d)_0x25cbbb['_orientation']=[_0x58948d,_0x39f58e,_0xdc6a7e],_0x25cbbb['_node']&&(_0x25cbbb['_panner']||(_0x25cbbb['_pos']||(_0x25cbbb['_pos']=_0x1ee84c['_pos']||[0x0,0x0,-0.5]),_0x21a63e(_0x25cbbb,'spatial')),'undefined'!==typeof _0x25cbbb['_panner']['orientationX']?(_0x25cbbb['_panner']['orientationX']['setValueAtTime'](_0x58948d,Howler['ctx']['currentTime']),_0x25cbbb['_panner']['orientationY']['setValueAtTime'](_0x39f58e,Howler['ctx']['currentTime']),_0x25cbbb['_panner']['orientationZ']['setValueAtTime'](_0xdc6a7e,Howler['ctx']['currentTime'])):_0x25cbbb['_panner']['setOrientation'](_0x58948d,_0x39f58e,_0xdc6a7e)),_0x1ee84c['_emit']('orientation',_0x25cbbb['_id']);
else return _0x25cbbb['_orientation'];

}
}return _0x1ee84c;

},Howl['prototype']['pannerAttr']=function(){
var _0xfa96f7=arguments,_0xbbd128,_0x59d45b;
if(!this['_webAudio'])return this;
if(0x0===_0xfa96f7['length'])return this['_pannerAttr'];
if(0x1===_0xfa96f7['length']){
if('object'===typeof _0xfa96f7[0x0])_0xbbd128=_0xfa96f7[0x0],'undefined'===typeof _0x59d45b&&(_0xbbd128['pannerAttr']||(_0xbbd128['pannerAttr']={
'coneInnerAngle':_0xbbd128['coneInnerAngle'],'coneOuterAngle':_0xbbd128['coneOuterAngle'],'coneOuterGain':_0xbbd128['coneOuterGain'],'distanceModel':_0xbbd128['distanceModel'],'maxDistance':_0xbbd128['maxDistance'],'refDistance':_0xbbd128['refDistance'],'rolloffFactor':_0xbbd128['rolloffFactor'],'panningModel':_0xbbd128['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xbbd128['pannerAttr']['coneInnerAngle']?_0xbbd128['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xbbd128['pannerAttr']['coneOuterAngle']?_0xbbd128['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xbbd128['pannerAttr']['coneOuterGain']?_0xbbd128['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xbbd128['pannerAttr']['distanceModel']?_0xbbd128['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xbbd128['pannerAttr']['maxDistance']?_0xbbd128['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xbbd128['pannerAttr']['refDistance']?_0xbbd128['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xbbd128['pannerAttr']['rolloffFactor']?_0xbbd128['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xbbd128['pannerAttr']['panningModel']?_0xbbd128['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0xfa96f7=this['_soundById'](parseInt(_0xfa96f7[0x0],0xa)))?_0xfa96f7['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0xfa96f7['length']&&(_0xbbd128=_0xfa96f7[0x0],_0x59d45b=parseInt(_0xfa96f7[0x1],0xa));
_0x59d45b=this['_getSoundIds'](_0x59d45b);
for(var _0x15a3dc=0x0;
_0x15a3dc<_0x59d45b['length'];
_0x15a3dc++)if(_0xfa96f7=this['_soundById'](_0x59d45b[_0x15a3dc])){
var _0xbba00=_0xfa96f7['_pannerAttr'],_0xbba00={
'coneInnerAngle':'undefined'!==typeof _0xbbd128['coneInnerAngle']?_0xbbd128['coneInnerAngle']:_0xbba00['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xbbd128['coneOuterAngle']?_0xbbd128['coneOuterAngle']:_0xbba00['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xbbd128['coneOuterGain']?_0xbbd128['coneOuterGain']:_0xbba00['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xbbd128['distanceModel']?_0xbbd128['distanceModel']:_0xbba00['distanceModel'],'maxDistance':'undefined'!==typeof _0xbbd128['maxDistance']?_0xbbd128['maxDistance']:_0xbba00['maxDistance'],'refDistance':'undefined'!==typeof _0xbbd128['refDistance']?_0xbbd128['refDistance']:_0xbba00['refDistance'],'rolloffFactor':'undefined'!==typeof _0xbbd128['rolloffFactor']?_0xbbd128['rolloffFactor']:_0xbba00['rolloffFactor'],'panningModel':'undefined'!==typeof _0xbbd128['panningModel']?_0xbbd128['panningModel']:_0xbba00['panningModel']
},_0x2ac0c9=_0xfa96f7['_panner'];
_0x2ac0c9?(_0x2ac0c9['coneInnerAngle']=_0xbba00['coneInnerAngle'],_0x2ac0c9['coneOuterAngle']=_0xbba00['coneOuterAngle'],_0x2ac0c9['coneOuterGain']=_0xbba00['coneOuterGain'],_0x2ac0c9['distanceModel']=_0xbba00['distanceModel'],_0x2ac0c9['maxDistance']=_0xbba00['maxDistance'],_0x2ac0c9['refDistance']=_0xbba00['refDistance'],_0x2ac0c9['rolloffFactor']=_0xbba00['rolloffFactor'],_0x2ac0c9['panningModel']=_0xbba00['panningModel']):(_0xfa96f7['_pos']||(_0xfa96f7['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x21a63e(_0xfa96f7,'spatial'));

}return this;

};
var _0x17787e=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x4f6823=this['_parent'];
this['_orientation']=_0x4f6823['_orientation'],this['_stereo']=_0x4f6823['_stereo'],this['_pos']=_0x4f6823['_pos'],this['_pannerAttr']=_0x4f6823['_pannerAttr'],_0x17787e['call'](this),this['_stereo']?_0x4f6823['stereo'](this['_stereo']):this['_pos']&&_0x4f6823['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4060b9=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x2e5eaa=this['_parent'];
return this['_orientation']=_0x2e5eaa['_orientation'],this['_stereo']=_0x2e5eaa['_stereo'],this['_pos']=_0x2e5eaa['_pos'],this['_pannerAttr']=_0x2e5eaa['_pannerAttr'],this['_stereo']?_0x2e5eaa['stereo'](this['_stereo']):this['_pos']?_0x2e5eaa['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x2e5eaa['_refreshBuffer'](this)),_0x4060b9['call'](this);

};
var _0x21a63e=function(_0x1ef4b4,_0xc76411){
'spatial'===(_0xc76411||'spatial')?(_0x1ef4b4['_panner']=Howler['ctx']['createPanner'](),_0x1ef4b4['_panner']['coneInnerAngle']=_0x1ef4b4['_pannerAttr']['coneInnerAngle'],_0x1ef4b4['_panner']['coneOuterAngle']=_0x1ef4b4['_pannerAttr']['coneOuterAngle'],_0x1ef4b4['_panner']['coneOuterGain']=_0x1ef4b4['_pannerAttr']['coneOuterGain'],_0x1ef4b4['_panner']['distanceModel']=_0x1ef4b4['_pannerAttr']['distanceModel'],_0x1ef4b4['_panner']['maxDistance']=_0x1ef4b4['_pannerAttr']['maxDistance'],_0x1ef4b4['_panner']['refDistance']=_0x1ef4b4['_pannerAttr']['refDistance'],_0x1ef4b4['_panner']['rolloffFactor']=_0x1ef4b4['_pannerAttr']['rolloffFactor'],_0x1ef4b4['_panner']['panningModel']=_0x1ef4b4['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1ef4b4['_panner']['positionX']?(_0x1ef4b4['_panner']['positionX']['setValueAtTime'](_0x1ef4b4['_pos'][0x0],Howler['ctx']['currentTime']),_0x1ef4b4['_panner']['positionY']['setValueAtTime'](_0x1ef4b4['_pos'][0x1],Howler['ctx']['currentTime']),_0x1ef4b4['_panner']['positionZ']['setValueAtTime'](_0x1ef4b4['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1ef4b4['_panner']['setPosition'](_0x1ef4b4['_pos'][0x0],_0x1ef4b4['_pos'][0x1],_0x1ef4b4['_pos'][0x2]),'undefined'!==typeof _0x1ef4b4['_panner']['orientationX']?(_0x1ef4b4['_panner']['orientationX']['setValueAtTime'](_0x1ef4b4['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1ef4b4['_panner']['orientationY']['setValueAtTime'](_0x1ef4b4['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1ef4b4['_panner']['orientationZ']['setValueAtTime'](_0x1ef4b4['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1ef4b4['_panner']['setOrientation'](_0x1ef4b4['_orientation'][0x0],_0x1ef4b4['_orientation'][0x1],_0x1ef4b4['_orientation'][0x2])):(_0x1ef4b4['_panner']=Howler['ctx']['createStereoPanner'](),_0x1ef4b4['_panner']['pan']['setValueAtTime'](_0x1ef4b4['_stereo'],Howler['ctx']['currentTime'])),_0x1ef4b4['_panner']['connect'](_0x1ef4b4['_node']),_0x1ef4b4['_paused']||_0x1ef4b4['_parent']['pause'](_0x1ef4b4['_id'],!0x0)['play'](_0x1ef4b4['_id'],!0x0);

};

}()),!function(_0x13b48a,_0x3ff32b){
'object'==typeof exports&&'undefined'!=typeof module?_0x3ff32b():'function'==typeof define&&define['amd']?define(_0x3ff32b):_0x3ff32b();

}(0x0,function(){
function _0x49cb3b(_0x15a5bf){
var _0x1f3df8=this['constructor'];
return this['then'](function(_0x29baf7){
return _0x1f3df8['resolve'](_0x15a5bf())['then'](function(){
return _0x29baf7;

});

},function(_0x5bc771){
return _0x1f3df8['resolve'](_0x15a5bf())['then'](function(){
return _0x1f3df8['reject'](_0x5bc771);

});

});

}function _0x4ce2e0(){

}function _0x186c1b(_0x1fdcfd){
if(!(this instanceof _0x186c1b))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1fdcfd)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x4098ae(_0x1fdcfd,this);

}function _0x37ee4c(_0x5b2ee2,_0x3c055d){
for(;
0x3===_0x5b2ee2['_state'];
)_0x5b2ee2=_0x5b2ee2['_value'];
0x0!==_0x5b2ee2['_state']?(_0x5b2ee2['_handled']=!0x0,_0x186c1b['_immediateFn'](function(){
var _0x149c9b=0x1===_0x5b2ee2['_state']?_0x3c055d['onFulfilled']:_0x3c055d['onRejected'];
if(null!==_0x149c9b){
var _0x43c7ef;
try{
_0x43c7ef=_0x149c9b(_0x5b2ee2['_value']);

}catch(_0x1929a0){
return void _0x46857c(_0x3c055d['promise'],_0x1929a0);

}_0x25f3be(_0x3c055d['promise'],_0x43c7ef);

}else(0x1===_0x5b2ee2['_state']?_0x25f3be:_0x46857c)(_0x3c055d['promise'],_0x5b2ee2['_value']);

})):_0x5b2ee2['_deferreds']['push'](_0x3c055d);

}function _0x25f3be(_0x42f382,_0x20adc6){
try{
if(_0x20adc6===_0x42f382)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x20adc6&&('object'==typeof _0x20adc6||'function'==typeof _0x20adc6)){
var _0x449cb7=_0x20adc6['then'];
if(_0x20adc6 instanceof _0x186c1b)return _0x42f382['_state']=0x3,_0x42f382['_value']=_0x20adc6,void _0x16deaa(_0x42f382);
if('function'==typeof _0x449cb7)return void _0x4098ae(function(){
_0x449cb7['apply'](_0x20adc6,arguments);

},_0x42f382);

}_0x42f382['_state']=0x1,_0x42f382['_value']=_0x20adc6,_0x16deaa(_0x42f382);

}catch(_0x414eda){
_0x46857c(_0x42f382,_0x414eda);

}
}function _0x46857c(_0x47815d,_0x726353){
_0x47815d['_state']=0x2,_0x47815d['_value']=_0x726353,_0x16deaa(_0x47815d);

}function _0x16deaa(_0x5a5717){
0x2===_0x5a5717['_state']&&0x0===_0x5a5717['_deferreds']['length']&&_0x186c1b['_immediateFn'](function(){
_0x5a5717['_handled']||_0x186c1b['_unhandledRejectionFn'](_0x5a5717['_value']);

});
for(var _0x4667d8=0x0,_0x234b32=_0x5a5717['_deferreds']['length'];
_0x234b32>_0x4667d8;
_0x4667d8++)_0x37ee4c(_0x5a5717,_0x5a5717['_deferreds'][_0x4667d8]);
_0x5a5717['_deferreds']=null;

}function _0x4098ae(_0x1c93e1,_0x131ddf){
var _0x4a04a1=!0x1;
try{
_0x1c93e1(function(_0x21700c){
_0x4a04a1||(_0x4a04a1=!0x0,_0x25f3be(_0x131ddf,_0x21700c));

},function(_0x1a1bb8){
_0x4a04a1||(_0x4a04a1=!0x0,_0x46857c(_0x131ddf,_0x1a1bb8));

});

}catch(_0x2c26d4){
_0x4a04a1||(_0x4a04a1=!0x0,_0x46857c(_0x131ddf,_0x2c26d4));

}
}var _0x118cad=setTimeout;
_0x186c1b['prototype']['catch']=function(_0x1efca3){
return this['then'](null,_0x1efca3);

},_0x186c1b['prototype']['then']=function(_0x1611cb,_0x35055e){
var _0x207060=new this['constructor'](_0x4ce2e0);
return _0x37ee4c(this,new function(_0xaceb30,_0x1870cd,_0x48c103){
this['onFulfilled']='function'==typeof _0xaceb30?_0xaceb30:null,this['onRejected']='function'==typeof _0x1870cd?_0x1870cd:null,this['promise']=_0x48c103;

}(_0x1611cb,_0x35055e,_0x207060)),_0x207060;

},_0x186c1b['prototype']['finally']=_0x49cb3b,_0x186c1b['all']=function(_0x29155a){
return new _0x186c1b(function(_0x12c41c,_0x5c8aaf){
function _0x3ea94c(_0xd6f909,_0x315eab){
try{
if(_0x315eab&&('object'==typeof _0x315eab||'function'==typeof _0x315eab)){
var _0x32a1fd=_0x315eab['then'];
if('function'==typeof _0x32a1fd)return void _0x32a1fd['call'](_0x315eab,function(_0x26a645){
_0x3ea94c(_0xd6f909,_0x26a645);

},_0x5c8aaf);

}_0x136060[_0xd6f909]=_0x315eab,0x0==--_0x4fd52c&&_0x12c41c(_0x136060);

}catch(_0x4ca432){
_0x5c8aaf(_0x4ca432);

}
}if(!_0x29155a||'undefined'==typeof _0x29155a['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x136060=Array['prototype']['slice']['call'](_0x29155a);
if(0x0===_0x136060['length'])return _0x12c41c([]);
for(var _0x4fd52c=_0x136060['length'],_0x37269c=0x0;
_0x136060['length']>_0x37269c;
_0x37269c++)_0x3ea94c(_0x37269c,_0x136060[_0x37269c]);

});

},_0x186c1b['resolve']=function(_0x3f6baa){
return _0x3f6baa&&'object'==typeof _0x3f6baa&&_0x3f6baa['constructor']===_0x186c1b?_0x3f6baa:new _0x186c1b(function(_0x5cb692){
_0x5cb692(_0x3f6baa);

});

},_0x186c1b['reject']=function(_0x446f9d){
return new _0x186c1b(function(_0x2944b0,_0x523d5){
_0x523d5(_0x446f9d);

});

},_0x186c1b['race']=function(_0xc83db3){
return new _0x186c1b(function(_0x486868,_0x591932){
for(var _0x2ea2eb=0x0,_0x7bf620=_0xc83db3['length'];
_0x7bf620>_0x2ea2eb;
_0x2ea2eb++)_0xc83db3[_0x2ea2eb]['then'](_0x486868,_0x591932);

});

},_0x186c1b['_immediateFn']='function'==typeof setImmediate&&function(_0xd8c1d){
setImmediate(_0xd8c1d);

}||function(_0x7babb3){
_0x118cad(_0x7babb3,0x0);

},_0x186c1b['_unhandledRejectionFn']=function(_0x37f496){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x37f496);

};
var _0x422a54=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x422a54?_0x422a54['Promise']['prototype']['finally']||(_0x422a54['Promise']['prototype']['finally']=_0x49cb3b):_0x422a54['Promise']=_0x186c1b;

}),(function(){
var _0x205b82=(function(){
var _0x3e7784=!![];
return function(_0x339550,_0x1e5399){
var _0x2af403=_0x3e7784?function(){
if(_0x1e5399){
var _0x1b41f8=_0x1e5399['apply'](_0x339550,arguments);
return _0x1e5399=null,_0x1b41f8;

}
}:function(){

};
return _0x3e7784=![],_0x2af403;

};

}()),_0x5a1bf8=_0x205b82(this,function(){
var _0x547df4=function(){
var _0x1bb4e1;
try{
_0x1bb4e1=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x15f187){
_0x1bb4e1=window;

}return _0x1bb4e1;

},_0x40fa41=_0x547df4(),_0x5e1999=new RegExp('[HMbATCUzQLOPiHGWlibFEQTuxuFERgAlpZQuGVhVXbPDDXgSRgZAJA]','g'),_0x5ba297='HcMdnb-ATfCactUozQrLyO.marPiketjHs.GcWlomibFEQTuxuFERgAlpZQuGVhVXbPDDXgSRgZAJA'['replace'](_0x5e1999,'')['split'](';
'),_0x546b22,_0x18f187,_0x197f57,_0x523931,_0x3d8856=function(_0x59b733,_0x2465bf,_0x112d95){
if(_0x59b733['length']!=_0x2465bf)return![];
for(var _0x50c5e9=0x0;
_0x50c5e9<_0x2465bf;
_0x50c5e9++){
for(var _0x5eabc3=0x0;
_0x5eabc3<_0x112d95['length'];
_0x5eabc3+=0x2){
if(_0x50c5e9==_0x112d95[_0x5eabc3]&&_0x59b733['charCodeAt'](_0x50c5e9)!=_0x112d95[_0x5eabc3+0x1])return![];

}
}return!![];

},_0x1141c2=function(_0x51a6be,_0x262bc6,_0x2c81ab){
return _0x3d8856(_0x262bc6,_0x2c81ab,_0x51a6be);

},_0x503511=function(_0x5915e5,_0x534191,_0x9d33b1){
return _0x1141c2(_0x534191,_0x5915e5,_0x9d33b1);

},_0xfffa3e=function(_0x5c22d9,_0x230ada,_0x1ea712){
return _0x503511(_0x230ada,_0x1ea712,_0x5c22d9);

};
for(var _0x2a9f0c in _0x40fa41){
if(_0x3d8856(_0x2a9f0c,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x546b22=_0x2a9f0c;
break;

}
}for(var _0x55b06a in _0x40fa41[_0x546b22]){
if(_0xfffa3e(0x6,_0x55b06a,[0x5,0x6e,0x0,0x64])){
_0x18f187=_0x55b06a;
break;

}
}for(var _0x55fe02 in _0x40fa41[_0x546b22]){
if(_0x503511(_0x55fe02,[0x7,0x6e,0x0,0x6c],0x8)){
_0x197f57=_0x55fe02;
break;

}
}if(!('~'>_0x18f187))for(var _0x46ed70 in _0x40fa41[_0x546b22][_0x197f57]){
if(_0x1141c2([0x7,0x65,0x0,0x68],_0x46ed70,0x8)){
_0x523931=_0x46ed70;
break;

}
}if(!_0x546b22||!_0x40fa41[_0x546b22])return;
var _0x6edb9f=_0x40fa41[_0x546b22][_0x18f187],_0x1d42f7=!!_0x40fa41[_0x546b22][_0x197f57]&&_0x40fa41[_0x546b22][_0x197f57][_0x523931],_0x25e2b2=_0x6edb9f||_0x1d42f7;
if(!_0x25e2b2)return;
var _0x337224=![];
for(var _0x4d8498=0x0;
_0x4d8498<_0x5ba297['length'];
_0x4d8498++){
var _0x18f187=_0x5ba297[_0x4d8498],_0x1c07ae=_0x18f187[0x0]===String['fromCharCode'](0x2e)?_0x18f187['slice'](0x1):_0x18f187,_0x86e9a2=_0x25e2b2['length']-_0x1c07ae['length'],_0x574aba=_0x25e2b2['indexOf'](_0x1c07ae,_0x86e9a2),_0x52f47a=_0x574aba!==-0x1&&_0x574aba===_0x86e9a2;
_0x52f47a&&((_0x25e2b2['length']==_0x18f187['length']||_0x18f187['indexOf']('.')===0x0)&&(_0x337224=!![]));

}if(!_0x337224){
var _0x5d322e=new RegExp('[rhMKdExsCmQLGeeXjFBZHGqSg]','g'),_0x5026e9='rahbMKoudt:ExsbClamnkQLGeeXjFBZHGqSg'['replace'](_0x5d322e,'');
_0x40fa41[_0x546b22][_0x197f57]=_0x5026e9;

}
});
_0x5a1bf8();
function _0x2b258e(_0x464261,_0x4419fb){
document['addEventListener']?_0x464261['addEventListener']('scroll',_0x4419fb,!0x1):_0x464261['attachEvent']('scroll',_0x4419fb);

}function _0x4ceba5(_0x466ed5){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x466ed5)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x4b63b2(_0x56c24d,_0x16b473){
_0x56c24d['a']['style']['cssText']='max-width:none;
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
font:'+_0x16b473+';
';

}function _0x3a25a3(_0x5ec69b){
var _0x121428=_0x5ec69b['a']['offsetWidth'],_0x5abdec=_0x121428+0x64;
return _0x5ec69b['f']['style']['width']=_0x5abdec+'px',_0x5ec69b['c']['scrollLeft']=_0x5abdec,_0x5ec69b['b']['scrollLeft']=_0x5ec69b['b']['scrollWidth']+0x64,_0x5ec69b['g']!==_0x121428?(_0x5ec69b['g']=_0x121428,!0x0):!0x1;

}function _0x18d7a0(_0x1ae636,_0x1aa592){
function _0x21b2f7(){
var _0x39120e=_0x27cca5;
_0x3a25a3(_0x39120e)&&_0x39120e['a']['parentNode']&&_0x1aa592(_0x39120e['g']);

}var _0x27cca5=_0x1ae636;
_0x2b258e(_0x1ae636['b'],_0x21b2f7),_0x2b258e(_0x1ae636['c'],_0x21b2f7),_0x3a25a3(_0x1ae636);

}function _0x36c102(_0x238599,_0x224362){
var _0x2a661b=_0x224362||{

};
this['family']=_0x238599,this['style']=_0x2a661b['style']||'normal',this['weight']=_0x2a661b['weight']||'normal',this['stretch']=_0x2a661b['stretch']||'normal';

}function _0x1188b7(){
return null===_0x386ca7&&(_0x386ca7=!!document['fonts']),_0x386ca7;

}function _0xdb12cb(){
if(null===_0x355607){
var _0x1e3bda=document['createElement']('div');
try{
_0x1e3bda['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x953ca3){

}_0x355607=''!==_0x1e3bda['style']['font'];

}return _0x355607;

}function _0x1dc549(_0x5f5bed,_0x37fe2b){
return[_0x5f5bed['style'],_0x5f5bed['weight'],_0xdb12cb()?_0x5f5bed['stretch']:'','100px',_0x37fe2b]['join']('\x20');

}var _0x50dc74=null,_0x24fc20=null,_0x355607=null,_0x386ca7=null;
_0x36c102['prototype']['load']=function(_0x2ef432,_0x3620a4){
var _0xd7f548=this,_0x435c55=_0x2ef432||'BESbswy',_0x24b2d6=0x0,_0x4630d1=_0x3620a4||0xbb8,_0x5167ca=new Date()['getTime']();
return new Promise(function(_0x215e77,_0x1fecdb){
var _0x30fde9;
if(_0x30fde9=_0x1188b7())null===_0x24fc20&&(_0x1188b7()&&/Apple/['test'](window['navigator']['vendor'])?(_0x30fde9=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x24fc20=!!_0x30fde9&&0x25b>parseInt(_0x30fde9[0x1],0xa)):_0x24fc20=!0x1),_0x30fde9=!_0x24fc20;
if(_0x30fde9){
_0x30fde9=new Promise(function(_0x1ac289,_0x49c206){
function _0x493647(){
new Date()['getTime']()-_0x5167ca>=_0x4630d1?_0x49c206(Error(''+_0x4630d1+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1dc549(_0xd7f548,'\x22'+_0xd7f548['family']+'\x22'),_0x435c55)['then'](function(_0x36eda0){
0x1<=_0x36eda0['length']?_0x1ac289():setTimeout(_0x493647,0x19);

},_0x49c206);

}_0x493647();

});
var _0x579e88=new Promise(function(_0x441cef,_0x397787){
_0x24b2d6=setTimeout(function(){
_0x397787(Error(''+_0x4630d1+'ms\x20timeout\x20exceeded'));

},_0x4630d1);

});
Promise['race']([_0x579e88,_0x30fde9])['then'](function(){
clearTimeout(_0x24b2d6),_0x215e77(_0xd7f548);

},_0x1fecdb);

}else{
var _0x491367=function(){
function _0x4cce8e(){
var _0x30b5df;
if(_0x30b5df=-0x1!=_0x1c7d2d&&-0x1!=_0x5bb501||-0x1!=_0x1c7d2d&&-0x1!=_0x52354d||-0x1!=_0x5bb501&&-0x1!=_0x52354d)(_0x30b5df=_0x1c7d2d!=_0x5bb501&&_0x1c7d2d!=_0x52354d&&_0x5bb501!=_0x52354d)||(null===_0x50dc74&&(_0x30b5df=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x50dc74=!!_0x30b5df&&(0x218>parseInt(_0x30b5df[0x1],0xa)||0x218===parseInt(_0x30b5df[0x1],0xa)&&0xb>=parseInt(_0x30b5df[0x2],0xa))),_0x30b5df=_0x50dc74&&(_0x1c7d2d==_0x233617&&_0x5bb501==_0x233617&&_0x52354d==_0x233617||_0x1c7d2d==_0xdb4146&&_0x5bb501==_0xdb4146&&_0x52354d==_0xdb4146||_0x1c7d2d==_0x24d56a&&_0x5bb501==_0x24d56a&&_0x52354d==_0x24d56a)),_0x30b5df=!_0x30b5df;
_0x30b5df&&(_0x475141['parentNode']&&_0x475141['parentNode']['removeChild'](_0x475141),clearTimeout(_0x24b2d6),_0x215e77(_0xd7f548));

}function _0x294792(){
if(new Date()['getTime']()-_0x5167ca>=_0x4630d1)_0x475141['parentNode']&&_0x475141['parentNode']['removeChild'](_0x475141),_0x1fecdb(Error(''+_0x4630d1+'ms\x20timeout\x20exceeded'));
else{
var _0x44fb4a=document['hidden'];
if(!0x0===_0x44fb4a||void 0x0===_0x44fb4a)_0x1c7d2d=_0x4b7f91['a']['offsetWidth'],_0x5bb501=_0x43f448['a']['offsetWidth'],_0x52354d=_0x29ebd0['a']['offsetWidth'],_0x4cce8e();
_0x24b2d6=setTimeout(_0x294792,0x32);

}
}var _0x4b7f91=new _0x4ceba5(_0x435c55),_0x43f448=new _0x4ceba5(_0x435c55),_0x29ebd0=new _0x4ceba5(_0x435c55),_0x1c7d2d=-0x1,_0x5bb501=-0x1,_0x52354d=-0x1,_0x233617=-0x1,_0xdb4146=-0x1,_0x24d56a=-0x1,_0x475141=document['createElement']('div');
_0x475141['dir']='ltr',_0x4b63b2(_0x4b7f91,_0x1dc549(_0xd7f548,'sans-serif')),_0x4b63b2(_0x43f448,_0x1dc549(_0xd7f548,'serif')),_0x4b63b2(_0x29ebd0,_0x1dc549(_0xd7f548,'monospace')),_0x475141['appendChild'](_0x4b7f91['a']),_0x475141['appendChild'](_0x43f448['a']),_0x475141['appendChild'](_0x29ebd0['a']),document['body']['appendChild'](_0x475141),_0x233617=_0x4b7f91['a']['offsetWidth'],_0xdb4146=_0x43f448['a']['offsetWidth'],_0x24d56a=_0x29ebd0['a']['offsetWidth'],_0x294792(),_0x18d7a0(_0x4b7f91,function(_0x3f9627){
_0x1c7d2d=_0x3f9627,_0x4cce8e();

}),_0x4b63b2(_0x4b7f91,_0x1dc549(_0xd7f548,'\x22'+_0xd7f548['family']+'\x22,sans-serif')),_0x18d7a0(_0x43f448,function(_0x32ea30){
_0x5bb501=_0x32ea30,_0x4cce8e();

}),_0x4b63b2(_0x43f448,_0x1dc549(_0xd7f548,'\x22'+_0xd7f548['family']+'\x22,serif')),_0x18d7a0(_0x29ebd0,function(_0x2400f7){
_0x52354d=_0x2400f7,_0x4cce8e();

}),_0x4b63b2(_0x29ebd0,_0x1dc549(_0xd7f548,'\x22'+_0xd7f548['family']+'\x22,monospace'));

};
document['body']?_0x491367():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x5752dc(){
document['removeEventListener']('DOMContentLoaded',_0x5752dc),_0x491367();

}):document['attachEvent']('onreadystatechange',function _0x17ff33(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x17ff33),_0x491367();

});

}
});

},'object'===typeof module?module['exports']=_0x36c102:(window['FontFaceObserver']=_0x36c102,window['FontFaceObserver']['prototype']['load']=_0x36c102['prototype']['load']);

}()),function(_0x55194a){
Number['prototype']['map']=function(_0x2ce0d2,_0x14764f,_0xb9555e,_0xdda409){
return _0xb9555e+(_0xdda409-_0xb9555e)*((this-_0x2ce0d2)/(_0x14764f-_0x2ce0d2));

},Number['prototype']['limit']=function(_0x35006a,_0x556621){
return Math['min'](_0x556621,Math['max'](_0x35006a,this));

},Number['prototype']['round']=function(_0x208400){
return _0x208400=Math['pow'](0xa,_0x208400||0x0),Math['round'](this*_0x208400)/_0x208400;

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

},Object['defineProperty'](Array['prototype'],'erase',{
'value':function(_0x4d5059){
for(var _0x37fbf2=this['length'];
_0x37fbf2--;
)this[_0x37fbf2]===_0x4d5059&&this['splice'](_0x37fbf2,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x397d8b){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x343b4f=Array['prototype']['slice']['call'](arguments,0x1),_0x5acfe9=this,_0x3dad99=function(){

},_0x949926=function(){
return _0x5acfe9['apply'](this instanceof _0x3dad99&&_0x397d8b?this:_0x397d8b,_0x343b4f['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x3dad99['prototype']=this['prototype'],_0x949926['prototype']=new _0x3dad99(),_0x949926;

},_0x55194a['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x55194a,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x55194a['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x474f35){
return'#'==_0x474f35['charAt'](0x0)?document['getElementById'](_0x474f35['substr'](0x1)):document['getElementsByTagName'](_0x474f35);

},'$new':function(_0x339253){
return document['createElement'](_0x339253);

},'copy':function(_0x408273){
if(!_0x408273||'object'!=typeof _0x408273||_0x408273 instanceof HTMLElement||_0x408273 instanceof ig['Class'])return _0x408273;
if(_0x408273 instanceof Array){
for(var _0x110e56=[],_0x77af6a=0x0,_0x3711ea=_0x408273['length'];
_0x77af6a<_0x3711ea;
_0x77af6a++)_0x110e56[_0x77af6a]=ig['copy'](_0x408273[_0x77af6a]);

}else{
for(_0x77af6a in(_0x110e56={

},_0x408273))_0x110e56[_0x77af6a]=ig['copy'](_0x408273[_0x77af6a]);

}return _0x110e56;

},'merge':function(_0x68f080,_0x4c3955){
for(var _0x12605a in _0x4c3955){
var _0x247750=_0x4c3955[_0x12605a];
if('object'!=typeof _0x247750||_0x247750 instanceof HTMLElement||_0x247750 instanceof ig['Class']||null===_0x247750)_0x68f080[_0x12605a]=_0x247750;
else{
if(!_0x68f080[_0x12605a]||'object'!=typeof _0x68f080[_0x12605a])_0x68f080[_0x12605a]=_0x247750 instanceof Array?[]:{

};
ig['merge'](_0x68f080[_0x12605a],_0x247750);

}
}return _0x68f080;

},'ksort':function(_0xe99feb){
if(!_0xe99feb||'object'!=typeof _0xe99feb)return[];
var _0x39cd4e=[],_0x5e9159=[],_0x20ff77;
for(_0x20ff77 in _0xe99feb)_0x39cd4e['push'](_0x20ff77);
_0x39cd4e['sort']();
for(_0x20ff77=0x0;
_0x20ff77<_0x39cd4e['length'];
_0x20ff77++)_0x5e9159['push'](_0xe99feb[_0x39cd4e[_0x20ff77]]);
return _0x5e9159;

},'setVendorAttribute':function(_0x2fdf1e,_0x2712ea,_0x28d36a){
var _0x368749=_0x2712ea['charAt'](0x0)['toUpperCase']()+_0x2712ea['substr'](0x1);
_0x2fdf1e[_0x2712ea]=_0x2fdf1e['ms'+_0x368749]=_0x2fdf1e['moz'+_0x368749]=_0x2fdf1e['webkit'+_0x368749]=_0x2fdf1e['o'+_0x368749]=_0x28d36a;

},'getVendorAttribute':function(_0x56235b,_0x190821){
var _0x235977=_0x190821['charAt'](0x0)['toUpperCase']()+_0x190821['substr'](0x1);
return _0x56235b[_0x190821]||_0x56235b['ms'+_0x235977]||_0x56235b['moz'+_0x235977]||_0x56235b['webkit'+_0x235977]||_0x56235b['o'+_0x235977];

},'normalizeVendorAttribute':function(_0x5797dc,_0x53c041){
var _0x3fbd92=ig['getVendorAttribute'](_0x5797dc,_0x53c041);
!_0x5797dc[_0x53c041]&&_0x3fbd92&&(_0x5797dc[_0x53c041]=_0x3fbd92);

},'getImagePixels':function(_0x210862,_0x352c69,_0x543ef8,_0x2b1dba,_0x3e05e0){
var _0x24d5ee=ig['$new']('canvas');
_0x24d5ee['width']=_0x210862['width'],_0x24d5ee['height']=_0x210862['height'];
var _0x85609d=_0x24d5ee['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x24d5ee,_0x85609d);
var _0x1e9f94=ig['getVendorAttribute'](_0x85609d,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x85609d,'getImageDataHD');
var _0x19b71e=_0x210862['width']/_0x1e9f94,_0x191d89=_0x210862['height']/_0x1e9f94;
return _0x24d5ee['width']=Math['ceil'](_0x19b71e),_0x24d5ee['height']=Math['ceil'](_0x191d89),_0x85609d['drawImage'](_0x210862,0x0,0x0,_0x19b71e,_0x191d89),0x1===_0x1e9f94?_0x85609d['getImageData'](_0x352c69,_0x543ef8,_0x2b1dba,_0x3e05e0):_0x85609d['getImageDataHD'](_0x352c69,_0x543ef8,_0x2b1dba,_0x3e05e0);

},'module':function(_0x1adfb2){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1adfb2]&&ig['modules'][_0x1adfb2]['body'])throw'Module\x20\x27'+_0x1adfb2+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x1adfb2,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x1adfb2]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x321875){
ig['_current']['body']=_0x321875,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3b6991){
ig['resources']['push'](_0x3b6991);

},'setNocache':function(_0x59d3a2){
ig['nocache']=_0x59d3a2?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x35480c,_0x2895ee){
ig['modules'][_0x35480c]={
'name':_0x35480c,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x589eeb=ig['prefix']+ig['lib']+_0x35480c['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x17c3dc=ig['$new']('script');
_0x17c3dc['type']='text/javascript',_0x17c3dc['src']=_0x589eeb,_0x17c3dc['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x17c3dc['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x35480c+'\x20at\x20'+_0x589eeb+'\x20required\x20from\x20'+_0x2895ee;

},ig['$']('head')[0x0]['appendChild'](_0x17c3dc);

},'_execModules':function(){
for(var _0x5507b8=!0x1,_0x568938=0x0;
_0x568938<ig['_loadQueue']['length'];
_0x568938++){
for(var _0x4b2a8e=ig['_loadQueue'][_0x568938],_0x60009=!0x0,_0xcfd58a=0x0;
_0xcfd58a<_0x4b2a8e['requires']['length'];
_0xcfd58a++){
var _0x413fdb=_0x4b2a8e['requires'][_0xcfd58a];
ig['modules'][_0x413fdb]?ig['modules'][_0x413fdb]['loaded']||(_0x60009=!0x1):(_0x60009=!0x1,ig['_loadScript'](_0x413fdb,_0x4b2a8e['name']));

}_0x60009&&_0x4b2a8e['body']&&(ig['_loadQueue']['splice'](_0x568938,0x1),_0x4b2a8e['loaded']=!0x0,_0x4b2a8e['body'](),_0x5507b8=!0x0,_0x568938--);

}if(_0x5507b8)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5507b8=[];
for(_0x568938=0x0;
_0x568938<ig['_loadQueue']['length'];
_0x568938++){
_0x60009=[],_0x413fdb=ig['_loadQueue'][_0x568938]['requires'];
for(_0xcfd58a=0x0;
_0xcfd58a<_0x413fdb['length'];
_0xcfd58a++)_0x4b2a8e=ig['modules'][_0x413fdb[_0xcfd58a]],(!_0x4b2a8e||!_0x4b2a8e['loaded'])&&_0x60009['push'](_0x413fdb[_0xcfd58a]);
_0x5507b8['push'](ig['_loadQueue'][_0x568938]['name']+'\x20(requires:\x20'+_0x60009['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5507b8['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x55194a['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x55194a['innerWidth'],'height':_0x55194a['innerHeight']
},ig['ua']['screen']={
'width':_0x55194a['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x55194a['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x55194a||_0x55194a['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x55194a['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x55194a,'requestAnimationFrame');
if(_0x55194a['requestAnimationFrame']){
var _0x4d819e=0x1,_0x16a4d8={

};
_0x55194a['ig']['setAnimation']=function(_0x1ff20c){
var _0xc8a54d=_0x4d819e++;
_0x16a4d8[_0xc8a54d]=!0x0;
var _0x449c2d=function(){
_0x16a4d8[_0xc8a54d]&&(_0x55194a['requestAnimationFrame'](_0x449c2d),_0x1ff20c());

};
return _0x55194a['requestAnimationFrame'](_0x449c2d),_0xc8a54d;

},_0x55194a['ig']['clearAnimation']=function(_0x17e75b){
delete _0x16a4d8[_0x17e75b];

};

}else _0x55194a['ig']['setAnimation']=function(_0x553288){
return _0x55194a['setInterval'](_0x553288,0x3e8/0x3c);

},_0x55194a['ig']['clearAnimation']=function(_0x5de5d2){
_0x55194a['clearInterval'](_0x5de5d2);

};
var _0x1f7d78=!0x1,_0x14d76c=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1744e6=0x0;
_0x55194a['ig']['Class']=function(){

};
var _0x112bf6=function(_0x55ec4a){
var _0x3b8741=this['prototype'],_0x4bdc49={

},_0xf7ce50;
for(_0xf7ce50 in _0x55ec4a)'function'==typeof _0x55ec4a[_0xf7ce50]&&'function'==typeof _0x3b8741[_0xf7ce50]&&_0x14d76c['test'](_0x55ec4a[_0xf7ce50])?(_0x4bdc49[_0xf7ce50]=_0x3b8741[_0xf7ce50],_0x3b8741[_0xf7ce50]=function(_0x175cab,_0xaf5f12){
return function(){
var _0x1cbebc=this['parent'];
this['parent']=_0x4bdc49[_0x175cab];
var _0x2e4cf8=_0xaf5f12['apply'](this,arguments);
return this['parent']=_0x1cbebc,_0x2e4cf8;

};

}(_0xf7ce50,_0x55ec4a[_0xf7ce50])):_0x3b8741[_0xf7ce50]=_0x55ec4a[_0xf7ce50];

};
_0x55194a['ig']['Class']['extend']=function(_0x9e5d0e){
function _0x52eb2c(){
if(!_0x1f7d78){
if(this['staticInstantiate']){
var _0x12ea26=this['staticInstantiate']['apply'](this,arguments);
if(_0x12ea26)return _0x12ea26;

}for(var _0x4d426a in this)'object'==typeof this[_0x4d426a]&&(this[_0x4d426a]=ig['copy'](this[_0x4d426a]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x200094=this['prototype'];
_0x1f7d78=!0x0;
var _0x444772=new this();
_0x1f7d78=!0x1;
for(var _0x130529 in _0x9e5d0e)_0x444772[_0x130529]='function'==typeof _0x9e5d0e[_0x130529]&&'function'==typeof _0x200094[_0x130529]&&_0x14d76c['test'](_0x9e5d0e[_0x130529])?function(_0x1e82c9,_0xc8b5d3){
return function(){
var _0x4fbc4f=this['parent'];
this['parent']=_0x200094[_0x1e82c9];
var _0x251593=_0xc8b5d3['apply'](this,arguments);
return this['parent']=_0x4fbc4f,_0x251593;

};

}(_0x130529,_0x9e5d0e[_0x130529]):_0x9e5d0e[_0x130529];
return _0x52eb2c['prototype']=_0x444772,_0x52eb2c['prototype']['constructor']=_0x52eb2c,_0x52eb2c['extend']=_0x55194a['ig']['Class']['extend'],_0x52eb2c['inject']=_0x112bf6,_0x52eb2c['classId']=_0x444772['classId']=++_0x1744e6,_0x52eb2c;

},_0x55194a['ImpactMixin']&&ig['merge'](ig,_0x55194a['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4fa7bf){
return ig['Image']['cache'][_0x4fa7bf]||null;

},'init':function(_0x37da64){
this['path']=_0x37da64,this['load']();

},'load':function(_0x241220){
this['loaded']?_0x241220&&_0x241220(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x241220||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x4dde3a){
var _0x56cd7c=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xdc046d=this['width']*_0x4dde3a,_0x2cade2=this['height']*_0x4dde3a,_0x5b49a6=ig['$new']('canvas');
_0x5b49a6['width']=_0xdc046d,_0x5b49a6['height']=_0x2cade2;
for(var _0x20c225=_0x5b49a6['getContext']('2d'),_0x5b1b69=_0x20c225['getImageData'](0x0,0x0,_0xdc046d,_0x2cade2),_0x1d7884=0x0;
_0x1d7884<_0x2cade2;
_0x1d7884++)for(var _0x5912f4=0x0;
_0x5912f4<_0xdc046d;
_0x5912f4++){
var _0x4c2291=0x4*(Math['floor'](_0x1d7884/_0x4dde3a)*this['width']+Math['floor'](_0x5912f4/_0x4dde3a)),_0x5d1da4=0x4*(_0x1d7884*_0xdc046d+_0x5912f4);
_0x5b1b69['data'][_0x5d1da4]=_0x56cd7c['data'][_0x4c2291],_0x5b1b69['data'][_0x5d1da4+0x1]=_0x56cd7c['data'][_0x4c2291+0x1],_0x5b1b69['data'][_0x5d1da4+0x2]=_0x56cd7c['data'][_0x4c2291+0x2],_0x5b1b69['data'][_0x5d1da4+0x3]=_0x56cd7c['data'][_0x4c2291+0x3];

}_0x20c225['putImageData'](_0x5b1b69,0x0,0x0),this['data']=_0x5b49a6;

},'draw':function(_0xa7e1f6,_0x4b25da,_0x22695e,_0x248b5d,_0x1ff459,_0x2f0c14){
if(this['loaded']){
var _0x24319e=ig['system']['scale'];
_0x1ff459=(_0x1ff459?_0x1ff459:this['width'])*_0x24319e,_0x2f0c14=(_0x2f0c14?_0x2f0c14:this['height'])*_0x24319e,ig['system']['context']['drawImage'](this['data'],_0x22695e?_0x22695e*_0x24319e:0x0,_0x248b5d?_0x248b5d*_0x24319e:0x0,_0x1ff459,_0x2f0c14,ig['system']['getDrawPos'](_0xa7e1f6),ig['system']['getDrawPos'](_0x4b25da),_0x1ff459,_0x2f0c14),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2d8c2b,_0x3ade4c,_0x471d51,_0x6f24d6,_0x10def7,_0x21ddf9,_0x51422b){
_0x10def7=_0x10def7?_0x10def7:_0x6f24d6;
if(this['loaded']&&!(_0x6f24d6>this['width']||_0x10def7>this['height'])){
var _0x5b6fc4=ig['system']['scale'],_0x5255de=Math['floor'](_0x6f24d6*_0x5b6fc4),_0x3d7e01=Math['floor'](_0x10def7*_0x5b6fc4),_0x35fa40=_0x21ddf9?-0x1:0x1,_0x535910=_0x51422b?-0x1:0x1;
if(_0x21ddf9||_0x51422b)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x35fa40,_0x535910);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x471d51*_0x6f24d6)%this['width']*_0x5b6fc4,Math['floor'](_0x471d51*_0x6f24d6/this['width'])*_0x10def7*_0x5b6fc4,_0x5255de,_0x3d7e01,ig['system']['getDrawPos'](_0x2d8c2b)*_0x35fa40-(_0x21ddf9?_0x5255de:0x0),ig['system']['getDrawPos'](_0x3ade4c)*_0x535910-(_0x51422b?_0x3d7e01:0x0),_0x5255de,_0x3d7e01),(_0x21ddf9||_0x51422b)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x2361b4 in ig['Image']['cache'])ig['Image']['cache'][_0x2361b4]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1d9fc0){
this['_loadMetrics'](this['data']),this['parent'](_0x1d9fc0),this['height']-=0x2;

},'widthForString':function(_0x4ae53f){
if(-0x1!==_0x4ae53f['indexOf']('\x0a')){
_0x4ae53f=_0x4ae53f['split']('\x0a');
for(var _0xf0bca9=0x0,_0x4724e7=0x0;
_0x4724e7<_0x4ae53f['length'];
_0x4724e7++)_0xf0bca9=Math['max'](_0xf0bca9,this['_widthForLine'](_0x4ae53f[_0x4724e7]));
return _0xf0bca9;

}return this['_widthForLine'](_0x4ae53f);

},'_widthForLine':function(_0x39bc0d){
for(var _0x4dcf18=0x0,_0x3f7753=0x0;
_0x3f7753<_0x39bc0d['length'];
_0x3f7753++)_0x4dcf18+=this['widthMap'][_0x39bc0d['charCodeAt'](_0x3f7753)-this['firstChar']];
return 0x0<_0x39bc0d['length']&&(_0x4dcf18+=this['letterSpacing']*(_0x39bc0d['length']-0x1)),_0x4dcf18;

},'heightForString':function(_0x53ab43){
return _0x53ab43['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1c0837,_0x1b867c,_0x4fb100,_0x25f6fe){
'string'!=typeof _0x1c0837&&(_0x1c0837=_0x1c0837['toString']());
if(-0x1!==_0x1c0837['indexOf']('\x0a')){
_0x1c0837=_0x1c0837['split']('\x0a');
for(var _0x5155b8=this['height']+this['lineSpacing'],_0x9acb6d=0x0;
_0x9acb6d<_0x1c0837['length'];
_0x9acb6d++)this['draw'](_0x1c0837[_0x9acb6d],_0x1b867c,_0x4fb100+_0x9acb6d*_0x5155b8,_0x25f6fe);

}else{
if(_0x25f6fe==ig['Font']['ALIGN']['RIGHT']||_0x25f6fe==ig['Font']['ALIGN']['CENTER'])_0x9acb6d=this['_widthForLine'](_0x1c0837),_0x1b867c-=_0x25f6fe==ig['Font']['ALIGN']['CENTER']?_0x9acb6d/0x2:_0x9acb6d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x9acb6d=0x0;
_0x9acb6d<_0x1c0837['length'];
_0x9acb6d++)_0x25f6fe=_0x1c0837['charCodeAt'](_0x9acb6d),_0x1b867c+=this['_drawChar'](_0x25f6fe-this['firstChar'],_0x1b867c,_0x4fb100);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1c0837['length'];

}
},'_drawChar':function(_0x5b183f,_0x2cab41,_0x7c11e4){
if(!this['loaded']||0x0>_0x5b183f||_0x5b183f>=this['indices']['length'])return 0x0;
var _0x460ce6=ig['system']['scale'],_0x37be44=this['widthMap'][_0x5b183f]*_0x460ce6,_0x5d3966=this['height']*_0x460ce6;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x5b183f]*_0x460ce6,0x0,_0x37be44,_0x5d3966,ig['system']['getDrawPos'](_0x2cab41),ig['system']['getDrawPos'](_0x7c11e4),_0x37be44,_0x5d3966),this['widthMap'][_0x5b183f]+this['letterSpacing'];

},'_loadMetrics':function(_0x45066f){
this['widthMap']=[],this['indices']=[];
for(var _0x4175f4=ig['getImagePixels'](_0x45066f,0x0,_0x45066f['height']-0x1,_0x45066f['width'],0x1),_0x3c1078=0x0,_0x48a006=0x0;
_0x48a006<_0x45066f['width'];
_0x48a006++){
var _0x3bd645=0x4*_0x48a006+0x3;
0x7f<_0x4175f4['data'][_0x3bd645]?_0x3c1078++:0x80>_0x4175f4['data'][_0x3bd645]&&_0x3c1078&&(this['widthMap']['push'](_0x3c1078),this['indices']['push'](_0x48a006-_0x3c1078),_0x3c1078=0x0);

}this['widthMap']['push'](_0x3c1078),this['indices']['push'](_0x48a006-_0x3c1078);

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
for(var _0x38f026=new Audio(),_0x3f575a=0x0;
_0x3f575a<ig['Sound']['use']['length'];
_0x3f575a++){
var _0xa52754=ig['Sound']['use'][_0x3f575a];
if(_0x38f026['canPlayType'](_0xa52754['mime'])){
this['format']=_0xa52754;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x1eb6f8=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x2415d5=this['audioContext']['createBufferSource']();
_0x2415d5['buffer']=_0x1eb6f8,_0x2415d5['connect'](this['audioContext']['destination']),_0x2415d5['start'](0x0);

},'load':function(_0x1f32b7,_0x135afb,_0x5cd26a){
return _0x135afb&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x1f32b7,_0x135afb,_0x5cd26a):this['loadHTML5Audio'](_0x1f32b7,_0x135afb,_0x5cd26a);

},'loadWebAudio':function(_0x102987,_0x4de275,_0x5980f3){
_0x4de275=ig['prefix']+_0x102987['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x102987])return this['clips'][_0x102987];
var _0x34d83c=new ig['Sound']['WebAudioSource']();
this['clips'][_0x102987]=_0x34d83c;
var _0x19a3e5=new XMLHttpRequest();
_0x19a3e5['open']('GET',_0x4de275,!0x0),_0x19a3e5['responseType']='arraybuffer';
var _0x5a67c7=this;
return _0x19a3e5['onload']=function(_0x5e9696){
_0x5a67c7['audioContext']['decodeAudioData'](_0x19a3e5['response'],function(_0x1f91f5){
_0x34d83c['buffer']=_0x1f91f5,_0x5980f3&&_0x5980f3(_0x102987,!0x0,_0x5e9696);

},function(_0x4d1155){
_0x5980f3&&_0x5980f3(_0x102987,!0x1,_0x4d1155);

});

},_0x19a3e5['onerror']=function(_0x57ce44){
_0x5980f3&&_0x5980f3(_0x102987,!0x1,_0x57ce44);

},_0x19a3e5['send'](),_0x34d83c;

},'loadHTML5Audio':function(_0x335dee,_0x1f40b2,_0x5f32e6){
var _0x2379ce=ig['prefix']+_0x335dee['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x335dee]){
if(this['clips'][_0x335dee]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x335dee];
if(_0x1f40b2&&this['clips'][_0x335dee]['length']<ig['Sound']['channels'])for(_0x1f40b2=this['clips'][_0x335dee]['length'];
_0x1f40b2<ig['Sound']['channels'];
_0x1f40b2++){
var _0x3281f5=new Audio(_0x2379ce);
_0x3281f5['load'](),this['clips'][_0x335dee]['push'](_0x3281f5);

}return this['clips'][_0x335dee][0x0];

}var _0x4293a2=new Audio(_0x2379ce);
_0x5f32e6&&(ig['ua']['mobile']?setTimeout(function(){
_0x5f32e6(_0x335dee,!0x0,null);

},0x0):(_0x4293a2['addEventListener']('canplaythrough',function _0x5cf209(_0x1d61e9){
_0x4293a2['removeEventListener']('canplaythrough',_0x5cf209,!0x1),_0x5f32e6(_0x335dee,!0x0,_0x1d61e9);

},!0x1),_0x4293a2['addEventListener']('error',function(_0xeed8d3){
_0x5f32e6(_0x335dee,!0x1,_0xeed8d3);

},!0x1))),_0x4293a2['preload']='auto',_0x4293a2['load'](),this['clips'][_0x335dee]=[_0x4293a2];
if(_0x1f40b2){
for(_0x1f40b2=0x1;
_0x1f40b2<ig['Sound']['channels'];
_0x1f40b2++)_0x3281f5=new Audio(_0x2379ce),_0x3281f5['load'](),this['clips'][_0x335dee]['push'](_0x3281f5);

}return _0x4293a2;

},'get':function(_0x501673){
if((_0x501673=this['clips'][_0x501673])&&_0x501673 instanceof ig['Sound']['WebAudioSource'])return _0x501673;
for(var _0x30cf63=0x0,_0x3a214e;
_0x3a214e=_0x501673[_0x30cf63++];
)if(_0x3a214e['paused']||_0x3a214e['ended'])return _0x3a214e['ended']&&(_0x3a214e['currentTime']=0x0),_0x3a214e;
return _0x501673[0x0]['pause'](),_0x501673[0x0]['currentTime']=0x0,_0x501673[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x2b1a5e,_0x3694e9){
if(ig['Sound']['enabled']){
var _0x2f3158=_0x2b1a5e instanceof ig['Sound']?_0x2b1a5e['path']:_0x2b1a5e,_0x440600=ig['soundManager']['load'](_0x2f3158,!0x1);
if(_0x440600 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x2f3158+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x440600['loop']=this['_loop'],_0x440600['volume']=this['_volume'],_0x440600['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x440600),_0x3694e9&&(this['namedTracks'][_0x3694e9]=_0x440600),this['currentTrack']||(this['currentTrack']=_0x440600);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x3f3495){
if(_0x3f3495&&this['namedTracks'][_0x3f3495])_0x3f3495=this['namedTracks'][_0x3f3495],_0x3f3495!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x3f3495);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1c24da){
this['_loop']=_0x1c24da;
for(var _0x27047d in this['tracks'])this['tracks'][_0x27047d]['loop']=_0x1c24da;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x16bacd){
this['_volume']=_0x16bacd['limit'](0x0,0x1);
for(var _0x1d3ba6 in this['tracks'])this['tracks'][_0x1d3ba6]['volume']=this['_volume'];

},'fadeOut':function(_0x1e0a4c){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x1e0a4c),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3fbcf1=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3fbcf1?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3fbcf1;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x183048,_0x5449b5){
this['path']=_0x183048,this['multiChannel']=!0x1!==_0x5449b5,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x597afe){
this['_loop']=_0x597afe,this['currentClip']&&(this['currentClip']['loop']=_0x597afe);

},'load':function(_0x221e11){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x221e11):ig['addResource'](this):_0x221e11&&_0x221e11(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['loop']=this['_loop'],this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
}),ig['Sound']['WebAudioSource']=ig['Class']['extend']({
'sources':[],'gain':null,'buffer':null,'_loop':!0x1,'init':function(){
this['gain']=ig['soundManager']['audioContext']['createGain'](),this['gain']['connect'](ig['soundManager']['audioContext']['destination']),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
});

},'play':function(){
if(this['buffer']){
var _0x40bfb1=ig['soundManager']['audioContext']['createBufferSource']();
_0x40bfb1['buffer']=this['buffer'],_0x40bfb1['connect'](this['gain']),_0x40bfb1['loop']=this['_loop'];
var _0x4508a7=this;
this['sources']['push'](_0x40bfb1),_0x40bfb1['onended']=function(){
_0x4508a7['sources']['erase'](_0x40bfb1);

},_0x40bfb1['start'](0x0);

}
},'pause':function(){
for(var _0x56bf9f=0x0;
_0x56bf9f<this['sources']['length'];
_0x56bf9f++)try{
this['sources'][_0x56bf9f]['stop']();

}catch(_0x5c9473){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2c71db){
this['_loop']=_0x2c71db;
for(var _0x4f1a8c=0x0;
_0x4f1a8c<this['sources']['length'];
_0x4f1a8c++)this['sources'][_0x4f1a8c]['loop']=_0x2c71db;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x5ba7bb){
this['gain']['gain']['value']=_0x5ba7bb;

}
}),ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;
\x20codecs=mp4a.40.2'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;
\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;
\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
},ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']],ig['Sound']['channels']=0x4,ig['Sound']['enabled']=!0x0,ig['normalizeVendorAttribute'](window,'AudioContext'),ig['Sound']['useWebAudio']=!!window['AudioContext'];

}),ig['baked']=!0x0,ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3c5224,_0x3cd481){
this['gameClass']=_0x3c5224,this['resources']=_0x3cd481,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x594501=0x0;
_0x594501<this['resources']['length'];
_0x594501++)this['_unloaded']['push'](this['resources'][_0x594501]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2ec53c=0x0;
_0x2ec53c<this['resources']['length'];
_0x2ec53c++)this['loadResource'](this['resources'][_0x2ec53c]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x4885c7){
_0x4885c7['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x50ca84=ig['system']['scale'],_0x5ac622=(0.6*ig['system']['width'])['floor'](),_0x3561d6=(0.1*ig['system']['height'])['floor'](),_0x438f9d=(0.5*ig['system']['width']-_0x5ac622/0x2)['floor'](),_0x9831ba=(0.5*ig['system']['height']-_0x3561d6/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x438f9d*_0x50ca84,_0x9831ba*_0x50ca84,_0x5ac622*_0x50ca84,_0x3561d6*_0x50ca84),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x438f9d*_0x50ca84+_0x50ca84,_0x9831ba*_0x50ca84+_0x50ca84,_0x5ac622*_0x50ca84-_0x50ca84-_0x50ca84,_0x3561d6*_0x50ca84-_0x50ca84-_0x50ca84),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x438f9d*_0x50ca84,_0x9831ba*_0x50ca84,_0x5ac622*_0x50ca84*this['_drawStatus'],_0x3561d6*_0x50ca84);

},'_loadCallback':function(_0x3374f6,_0x16408b){
if(_0x16408b)this['_unloaded']['erase'](_0x3374f6);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x3374f6;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x42e355){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x42e355||0x0;

},'set':function(_0xc015e4){
this['target']=_0xc015e4||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x1846fc=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x1846fc;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0xe668c6=Date['now']();
ig['Timer']['time']+=Math['min']((_0xe668c6-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0xe668c6;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x3f2d99,_0x18a952,_0x6f1476,_0x45a064,_0x506b84){
this['fps']=_0x18a952,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x3f2d99),this['resize'](_0x6f1476,_0x45a064,_0x506b84),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3e7ada,_0x45e405,_0x392223){
this['width']=_0x3e7ada,this['height']=_0x45e405,this['scale']=_0x392223||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2f1caf){
this['running']?this['newGameClass']=_0x2f1caf:this['setGameNow'](_0x2f1caf);

},'setGameNow':function(_0x6d9d44){
ig['game']=new _0x6d9d44(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x46c94a){
if('function'==typeof _0x46c94a['run'])this['delegate']=_0x46c94a,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x40ae2c){
this['context']['fillStyle']=_0x40ae2c,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x1e4112){
return Math['round'](_0x1e4112)*this['scale'];

},'SMOOTH':function(_0x358c55){
return Math['round'](_0x358c55*this['scale']);

},'SUBPIXEL':function(_0x11f963){
return _0x11f963*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x38b072,_0x1af546){
ig['setVendorAttribute'](_0x1af546,'imageSmoothingEnabled',!0x1),_0x38b072['style']['imageRendering']='-moz-crisp-edges',_0x38b072['style']['imageRendering']='-o-crisp-edges',_0x38b072['style']['imageRendering']='-webkit-optimize-contrast',_0x38b072['style']['imageRendering']='crisp-edges',_0x38b072['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x430173,_0x35f658){
ig['setVendorAttribute'](_0x35f658,'imageSmoothingEnabled',!0x0),_0x430173['style']['imageRendering']='',_0x430173['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x137b4f){
var _0x4b37b6=this['bindings'][0x0>_0x137b4f['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4b37b6&&(this['actions'][_0x4b37b6]=!0x0,this['presses'][_0x4b37b6]=!0x0,this['delayedKeyup'][_0x4b37b6]=!0x0,_0x137b4f['stopPropagation'](),_0x137b4f['preventDefault']());

},'mousemove':function(_0x304d8b){
var _0x366dac=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x57e11e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x57e11e=ig['system']['canvas']['getBoundingClientRect']()),_0x304d8b=_0x304d8b['touches']?_0x304d8b['touches'][0x0]:_0x304d8b,this['mouse']['x']=(_0x304d8b['clientX']-_0x57e11e['left'])/_0x366dac,this['mouse']['y']=(_0x304d8b['clientY']-_0x57e11e['top'])/_0x366dac;

},'contextmenu':function(_0xc5d04d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0xc5d04d['stopPropagation'](),_0xc5d04d['preventDefault']());

},'keydown':function(_0x14f896){
var _0x53714c=_0x14f896['target']['tagName'];
if(!('INPUT'==_0x53714c||'TEXTAREA'==_0x53714c)){
if(_0x53714c='keydown'==_0x14f896['type']?_0x14f896['keyCode']:0x2==_0x14f896['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x53714c&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x14f896['type']||'mousedown'==_0x14f896['type'])&&this['mousemove'](_0x14f896),_0x53714c=this['bindings'][_0x53714c])this['actions'][_0x53714c]=!0x0,this['locks'][_0x53714c]||(this['presses'][_0x53714c]=!0x0,this['locks'][_0x53714c]=!0x0),_0x14f896['preventDefault']();

}
},'keyup':function(_0x1c3fe1){
var _0x9de21e=_0x1c3fe1['target']['tagName'];
if(!('INPUT'==_0x9de21e||'TEXTAREA'==_0x9de21e)){
if(_0x9de21e=this['bindings']['keyup'==_0x1c3fe1['type']?_0x1c3fe1['keyCode']:0x2==_0x1c3fe1['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x9de21e]=!0x0,_0x1c3fe1['preventDefault']();

}
},'devicemotion':function(_0xd5619c){
this['accel']=_0xd5619c['accelerationIncludingGravity'];

},'bind':function(_0x297438,_0x4424c9){
0x0>_0x297438?this['initMouse']():0x0<_0x297438&&this['initKeyboard'](),this['bindings'][_0x297438]=_0x4424c9;

},'bindTouch':function(_0x52c6f4,_0x3547a1){
var _0x13e955=ig['$'](_0x52c6f4),_0x4e31d6=this;
_0x13e955['addEventListener']('touchstart',function(_0x26dbee){
_0x4e31d6['touchStart'](_0x26dbee,_0x3547a1);

},!0x1),_0x13e955['addEventListener']('touchend',function(_0xc77114){
_0x4e31d6['touchEnd'](_0xc77114,_0x3547a1);

},!0x1),_0x13e955['addEventListener']('MSPointerDown',function(_0x5b49d4){
_0x4e31d6['touchStart'](_0x5b49d4,_0x3547a1);

},!0x1),_0x13e955['addEventListener']('MSPointerUp',function(_0x34c31f){
_0x4e31d6['touchEnd'](_0x34c31f,_0x3547a1);

},!0x1);

},'unbind':function(_0x4605c1){
this['delayedKeyup'][this['bindings'][_0x4605c1]]=!0x0,this['bindings'][_0x4605c1]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x23493d){
return this['actions'][_0x23493d];

},'pressed':function(_0x39fb35){
return this['presses'][_0x39fb35];

},'released':function(_0x23e92f){
return!!this['delayedKeyup'][_0x23e92f];

},'clearPressed':function(){
for(var _0x21e0e9 in this['delayedKeyup'])this['actions'][_0x21e0e9]=!0x1,this['locks'][_0x21e0e9]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x514a30,_0x1bb2b7){
return this['actions'][_0x1bb2b7]=!0x0,this['presses'][_0x1bb2b7]=!0x0,_0x514a30['stopPropagation'](),_0x514a30['preventDefault'](),!0x1;

},'touchEnd':function(_0x578a17,_0x22c406){
return this['delayedKeyup'][_0x22c406]=!0x0,_0x578a17['stopPropagation'](),_0x578a17['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xb514c2,_0x163eeb,_0xad3010,_0x4e5111,_0x21c396,_0x1507fb,_0x3d85ae){
ig['system']=new ig['System'](_0xb514c2,_0xad3010,_0x4e5111,_0x21c396,_0x1507fb||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x3d85ae||ig['Loader'])(_0x163eeb,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x18f33c,_0x2da3fb,_0x51be1f){
this['width']=_0x2da3fb,this['height']=_0x51be1f,this['image']=new ig['Image'](_0x18f33c);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x58d9e4,_0xdc5228,_0xa3106d,_0x2b7b88){
this['sheet']=_0x58d9e4,this['pivot']={
'x':_0x58d9e4['width']/0x2,'y':_0x58d9e4['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0xdc5228,this['sequence']=_0xa3106d,this['stop']=!!_0x2b7b88,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x46c36f){
this['timer']['set'](this['frameTime']*-_0x46c36f-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x5ac56d=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x5ac56d/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x5ac56d%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x23e9b8,_0x5cfcfc){
var _0x3000e2=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x23e9b8>ig['system']['width']||_0x5cfcfc>ig['system']['height']||(0x0>_0x23e9b8+_0x3000e2||0x0>_0x5cfcfc+_0x3000e2)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x23e9b8,_0x5cfcfc,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x23e9b8+this['pivot']['x']),ig['system']['getDrawPos'](_0x5cfcfc+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2fc6af,_0x4cd0e6,_0x59437b){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x2fc6af,this['pos']['y']=this['last']['y']=_0x4cd0e6,ig['merge'](this,_0x59437b);

},'reset':function(_0x29451d,_0x4cba5c,_0x5f39ad){
var _0x541d60=this['constructor']['prototype'];
this['pos']['x']=_0x29451d,this['pos']['y']=_0x4cba5c,this['last']['x']=_0x29451d,this['last']['y']=_0x4cba5c,this['vel']['x']=_0x541d60['vel']['x'],this['vel']['y']=_0x541d60['vel']['y'],this['accel']['x']=_0x541d60['accel']['x'],this['accel']['y']=_0x541d60['accel']['y'],this['health']=_0x541d60['health'],this['_killed']=_0x541d60['_killed'],this['standing']=_0x541d60['standing'],this['type']=_0x541d60['type'],this['checkAgainst']=_0x541d60['checkAgainst'],this['collides']=_0x541d60['collides'],ig['merge'](this,_0x5f39ad);

},'addAnim':function(_0x498dfd,_0x359de6,_0x2544fb,_0x4dc651){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x498dfd+'\x20to.';
return _0x359de6=new ig['Animation'](this['animSheet'],_0x359de6,_0x2544fb,_0x4dc651),this['anims'][_0x498dfd]=_0x359de6,this['currentAnim']||(this['currentAnim']=_0x359de6),_0x359de6;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x583463=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x583463),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x148c78,_0x2fafca,_0x17fa5e,_0x4476a2){
return _0x2fafca?(_0x148c78+_0x2fafca*ig['system']['tick'])['limit'](-_0x4476a2,_0x4476a2):_0x17fa5e?(_0x2fafca=_0x17fa5e*ig['system']['tick'],0x0<_0x148c78-_0x2fafca?_0x148c78-_0x2fafca:0x0>_0x148c78+_0x2fafca?_0x148c78+_0x2fafca:0x0):_0x148c78['limit'](-_0x4476a2,_0x4476a2);

},'handleMovementTrace':function(_0x16904b){
this['standing']=!0x1,_0x16904b['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x16904b['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x16904b['collision']['slope']){
var _0xab54f0=_0x16904b['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1e8548=this['vel']['x']*_0xab54f0['nx']+this['vel']['y']*_0xab54f0['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xab54f0['nx']*_0x1e8548)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0xab54f0['ny']*_0x1e8548)*this['bounciness'];

}else _0x1e8548=(this['vel']['x']*_0xab54f0['x']+this['vel']['y']*_0xab54f0['y'])/(_0xab54f0['x']*_0xab54f0['x']+_0xab54f0['y']*_0xab54f0['y']),this['vel']['x']=_0xab54f0['x']*_0x1e8548,this['vel']['y']=_0xab54f0['y']*_0x1e8548,_0xab54f0=Math['atan2'](_0xab54f0['x'],_0xab54f0['y']),_0xab54f0>this['slopeStanding']['min']&&_0xab54f0<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x16904b['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x52613e){
this['health']-=_0x52613e,0x0>=this['health']&&this['kill']();

},'touches':function(_0x23738b){
return!(this['pos']['x']>=_0x23738b['pos']['x']+_0x23738b['size']['x']||this['pos']['x']+this['size']['x']<=_0x23738b['pos']['x']||this['pos']['y']>=_0x23738b['pos']['y']+_0x23738b['size']['y']||this['pos']['y']+this['size']['y']<=_0x23738b['pos']['y']);

},'distanceTo':function(_0x216bce){
var _0xd33995=this['pos']['x']+this['size']['x']/0x2-(_0x216bce['pos']['x']+_0x216bce['size']['x']/0x2);
return _0x216bce=this['pos']['y']+this['size']['y']/0x2-(_0x216bce['pos']['y']+_0x216bce['size']['y']/0x2),Math['sqrt'](_0xd33995*_0xd33995+_0x216bce*_0x216bce);

},'angleTo':function(_0x2e764e){
return Math['atan2'](_0x2e764e['pos']['y']+_0x2e764e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2e764e['pos']['x']+_0x2e764e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0xae6066,_0x5a59e4){
_0xae6066['checkAgainst']&_0x5a59e4['type']&&_0xae6066['check'](_0x5a59e4),_0x5a59e4['checkAgainst']&_0xae6066['type']&&_0x5a59e4['check'](_0xae6066),_0xae6066['collides']&&_0x5a59e4['collides']&&_0xae6066['collides']+_0x5a59e4['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0xae6066,_0x5a59e4);

},ig['Entity']['solveCollision']=function(_0x5190f7,_0x59c54a){
var _0x24d1f9=null;
if(_0x5190f7['collides']==ig['Entity']['COLLIDES']['LITE']||_0x59c54a['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x24d1f9=_0x5190f7;
else{
if(_0x59c54a['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5190f7['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x24d1f9=_0x59c54a;

}_0x5190f7['last']['x']+_0x5190f7['size']['x']>_0x59c54a['last']['x']&&_0x5190f7['last']['x']<_0x59c54a['last']['x']+_0x59c54a['size']['x']?(_0x5190f7['last']['y']<_0x59c54a['last']['y']?ig['Entity']['seperateOnYAxis'](_0x5190f7,_0x59c54a,_0x24d1f9):ig['Entity']['seperateOnYAxis'](_0x59c54a,_0x5190f7,_0x24d1f9),_0x5190f7['collideWith'](_0x59c54a,'y'),_0x59c54a['collideWith'](_0x5190f7,'y')):_0x5190f7['last']['y']+_0x5190f7['size']['y']>_0x59c54a['last']['y']&&_0x5190f7['last']['y']<_0x59c54a['last']['y']+_0x59c54a['size']['y']&&(_0x5190f7['last']['x']<_0x59c54a['last']['x']?ig['Entity']['seperateOnXAxis'](_0x5190f7,_0x59c54a,_0x24d1f9):ig['Entity']['seperateOnXAxis'](_0x59c54a,_0x5190f7,_0x24d1f9),_0x5190f7['collideWith'](_0x59c54a,'x'),_0x59c54a['collideWith'](_0x5190f7,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x498532,_0x249376,_0x4512){
var _0x21d94c=_0x498532['pos']['x']+_0x498532['size']['x']-_0x249376['pos']['x'];
_0x4512?(_0x4512['vel']['x']=-_0x4512['vel']['x']*_0x4512['bounciness']+(_0x498532===_0x4512?_0x249376:_0x498532)['vel']['x'],_0x249376=ig['game']['collisionMap']['trace'](_0x4512['pos']['x'],_0x4512['pos']['y'],_0x4512==_0x498532?-_0x21d94c:_0x21d94c,0x0,_0x4512['size']['x'],_0x4512['size']['y']),_0x4512['pos']['x']=_0x249376['pos']['x']):(_0x4512=(_0x498532['vel']['x']-_0x249376['vel']['x'])/0x2,_0x498532['vel']['x']=-_0x4512,_0x249376['vel']['x']=_0x4512,_0x4512=ig['game']['collisionMap']['trace'](_0x498532['pos']['x'],_0x498532['pos']['y'],-_0x21d94c/0x2,0x0,_0x498532['size']['x'],_0x498532['size']['y']),_0x498532['pos']['x']=Math['floor'](_0x4512['pos']['x']),_0x498532=ig['game']['collisionMap']['trace'](_0x249376['pos']['x'],_0x249376['pos']['y'],_0x21d94c/0x2,0x0,_0x249376['size']['x'],_0x249376['size']['y']),_0x249376['pos']['x']=Math['ceil'](_0x498532['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0xe62ec0,_0x29014a,_0x2db69b){
var _0x45eb41=_0xe62ec0['pos']['y']+_0xe62ec0['size']['y']-_0x29014a['pos']['y'];
if(_0x2db69b){
_0x29014a=_0xe62ec0===_0x2db69b?_0x29014a:_0xe62ec0,_0x2db69b['vel']['y']=-_0x2db69b['vel']['y']*_0x2db69b['bounciness']+_0x29014a['vel']['y'];
var _0x1b202d=0x0;
_0x2db69b==_0xe62ec0&&Math['abs'](_0x2db69b['vel']['y']-_0x29014a['vel']['y'])<_0x2db69b['minBounceVelocity']&&(_0x2db69b['standing']=!0x0,_0x1b202d=_0x29014a['vel']['x']*ig['system']['tick']),_0xe62ec0=ig['game']['collisionMap']['trace'](_0x2db69b['pos']['x'],_0x2db69b['pos']['y'],_0x1b202d,_0x2db69b==_0xe62ec0?-_0x45eb41:_0x45eb41,_0x2db69b['size']['x'],_0x2db69b['size']['y']),_0x2db69b['pos']['y']=_0xe62ec0['pos']['y'],_0x2db69b['pos']['x']=_0xe62ec0['pos']['x'];

}else ig['game']['gravity']&&(_0x29014a['standing']||0x0<_0xe62ec0['vel']['y'])?(_0x2db69b=ig['game']['collisionMap']['trace'](_0xe62ec0['pos']['x'],_0xe62ec0['pos']['y'],0x0,-(_0xe62ec0['pos']['y']+_0xe62ec0['size']['y']-_0x29014a['pos']['y']),_0xe62ec0['size']['x'],_0xe62ec0['size']['y']),_0xe62ec0['pos']['y']=_0x2db69b['pos']['y'],0x0<_0xe62ec0['bounciness']&&_0xe62ec0['vel']['y']>_0xe62ec0['minBounceVelocity']?_0xe62ec0['vel']['y']*=-_0xe62ec0['bounciness']:(_0xe62ec0['standing']=!0x0,_0xe62ec0['vel']['y']=0x0)):(_0x2db69b=(_0xe62ec0['vel']['y']-_0x29014a['vel']['y'])/0x2,_0xe62ec0['vel']['y']=-_0x2db69b,_0x29014a['vel']['y']=_0x2db69b,_0x1b202d=_0x29014a['vel']['x']*ig['system']['tick'],_0x2db69b=ig['game']['collisionMap']['trace'](_0xe62ec0['pos']['x'],_0xe62ec0['pos']['y'],_0x1b202d,-_0x45eb41/0x2,_0xe62ec0['size']['x'],_0xe62ec0['size']['y']),_0xe62ec0['pos']['y']=_0x2db69b['pos']['y'],_0xe62ec0=ig['game']['collisionMap']['trace'](_0x29014a['pos']['x'],_0x29014a['pos']['y'],0x0,_0x45eb41/0x2,_0x29014a['size']['x'],_0x29014a['size']['y']),_0x29014a['pos']['y']=_0xe62ec0['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x404212,_0x87edb3){
this['tilesize']=_0x404212,this['data']=_0x87edb3,this['height']=_0x87edb3['length'],this['width']=_0x87edb3[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4b17d4,_0x4bcf87){
var _0x532907=Math['floor'](_0x4b17d4/this['tilesize']),_0x2cc1ac=Math['floor'](_0x4bcf87/this['tilesize']);
return 0x0<=_0x532907&&_0x532907<this['width']&&0x0<=_0x2cc1ac&&_0x2cc1ac<this['height']?this['data'][_0x2cc1ac][_0x532907]:0x0;

},'setTile':function(_0x5bd7c5,_0x493ab4,_0x307215){
_0x5bd7c5=Math['floor'](_0x5bd7c5/this['tilesize']),_0x493ab4=Math['floor'](_0x493ab4/this['tilesize']),0x0<=_0x5bd7c5&&_0x5bd7c5<this['width']&&0x0<=_0x493ab4&&_0x493ab4<this['height']&&(this['data'][_0x493ab4][_0x5bd7c5]=_0x307215);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x1b2617,_0x2dabc3,_0x37df62){
this['parent'](_0x1b2617,_0x2dabc3),this['tiledef']=_0x37df62||ig['CollisionMap']['defaultTileDef'];
for(var _0x418a75 in this['tiledef'])_0x418a75|0x0>this['lastSlope']&&(this['lastSlope']=_0x418a75|0x0);

},'trace':function(_0x4d85a2,_0x336a5a,_0x4b5de3,_0x501e7b,_0x4d5296,_0x42c1f6){
var _0x48d11b={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4d85a2,'y':_0x336a5a
},'tile':{
'x':0x0,'y':0x0
}
},_0x3f5392=Math['ceil']((Math['max'](Math['abs'](_0x4b5de3),Math['abs'](_0x501e7b))+0.1)/this['tilesize']);
if(0x1<_0x3f5392){
for(var _0x268102=_0x4b5de3/_0x3f5392,_0x539f0f=_0x501e7b/_0x3f5392,_0x34e14b=0x0;
_0x34e14b<_0x3f5392&&(_0x268102||_0x539f0f)&&!(this['_traceStep'](_0x48d11b,_0x4d85a2,_0x336a5a,_0x268102,_0x539f0f,_0x4d5296,_0x42c1f6,_0x4b5de3,_0x501e7b,_0x34e14b),_0x4d85a2=_0x48d11b['pos']['x'],_0x336a5a=_0x48d11b['pos']['y'],_0x48d11b['collision']['x']&&(_0x4b5de3=_0x268102=0x0),_0x48d11b['collision']['y']&&(_0x501e7b=_0x539f0f=0x0),_0x48d11b['collision']['slope']);
_0x34e14b++);

}else this['_traceStep'](_0x48d11b,_0x4d85a2,_0x336a5a,_0x4b5de3,_0x501e7b,_0x4d5296,_0x42c1f6,_0x4b5de3,_0x501e7b,0x0);
return _0x48d11b;

},'_traceStep':function(_0x455f83,_0x12fd7d,_0x541d15,_0x5b01a7,_0xb25986,_0x17c82c,_0x53102f,_0x3187f6,_0x1e0ca0,_0x32a739){
_0x455f83['pos']['x']+=_0x5b01a7,_0x455f83['pos']['y']+=_0xb25986;
var _0x6c0ced=0x0;
if(_0x5b01a7){
var _0x1d90e8=0x0<_0x5b01a7?_0x17c82c:0x0,_0x22b192=0x0>_0x5b01a7?this['tilesize']:0x0,_0x6c0ced=Math['max'](Math['floor'](_0x541d15/this['tilesize']),0x0),_0x3dc196=Math['min'](Math['ceil']((_0x541d15+_0x53102f)/this['tilesize']),this['height']);
_0x5b01a7=Math['floor']((_0x455f83['pos']['x']+_0x1d90e8)/this['tilesize']);
var _0x1d0b05=Math['floor']((_0x12fd7d+_0x1d90e8)/this['tilesize']);
if(0x0<_0x32a739||_0x5b01a7==_0x1d0b05||0x0>_0x1d0b05||_0x1d0b05>=this['width'])_0x1d0b05=-0x1;
if(0x0<=_0x5b01a7&&_0x5b01a7<this['width']){
for(var _0x575a55=_0x6c0ced;
_0x575a55<_0x3dc196&&!(-0x1!=_0x1d0b05&&(_0x6c0ced=this['data'][_0x575a55][_0x1d0b05],0x1<_0x6c0ced&&_0x6c0ced<=this['lastSlope']&&this['_checkTileDef'](_0x455f83,_0x6c0ced,_0x12fd7d,_0x541d15,_0x3187f6,_0x1e0ca0,_0x17c82c,_0x53102f,_0x1d0b05,_0x575a55)));
_0x575a55++)if(_0x6c0ced=this['data'][_0x575a55][_0x5b01a7],0x1==_0x6c0ced||_0x6c0ced>this['lastSlope']||0x1<_0x6c0ced&&this['_checkTileDef'](_0x455f83,_0x6c0ced,_0x12fd7d,_0x541d15,_0x3187f6,_0x1e0ca0,_0x17c82c,_0x53102f,_0x5b01a7,_0x575a55)){
if(0x1<_0x6c0ced&&_0x6c0ced<=this['lastSlope']&&_0x455f83['collision']['slope'])break;
_0x455f83['collision']['x']=!0x0,_0x455f83['tile']['x']=_0x6c0ced,_0x12fd7d=_0x455f83['pos']['x']=_0x5b01a7*this['tilesize']-_0x1d90e8+_0x22b192,_0x3187f6=0x0;
break;

}
}
}if(_0xb25986){
_0x1d90e8=0x0<_0xb25986?_0x53102f:0x0,_0xb25986=0x0>_0xb25986?this['tilesize']:0x0,_0x6c0ced=Math['max'](Math['floor'](_0x455f83['pos']['x']/this['tilesize']),0x0),_0x22b192=Math['min'](Math['ceil']((_0x455f83['pos']['x']+_0x17c82c)/this['tilesize']),this['width']),_0x575a55=Math['floor']((_0x455f83['pos']['y']+_0x1d90e8)/this['tilesize']),_0x3dc196=Math['floor']((_0x541d15+_0x1d90e8)/this['tilesize']);
if(0x0<_0x32a739||_0x575a55==_0x3dc196||0x0>_0x3dc196||_0x3dc196>=this['height'])_0x3dc196=-0x1;
if(0x0<=_0x575a55&&_0x575a55<this['height']){
for(_0x5b01a7=_0x6c0ced;
_0x5b01a7<_0x22b192&&!(-0x1!=_0x3dc196&&(_0x6c0ced=this['data'][_0x3dc196][_0x5b01a7],0x1<_0x6c0ced&&_0x6c0ced<=this['lastSlope']&&this['_checkTileDef'](_0x455f83,_0x6c0ced,_0x12fd7d,_0x541d15,_0x3187f6,_0x1e0ca0,_0x17c82c,_0x53102f,_0x5b01a7,_0x3dc196)));
_0x5b01a7++)if(_0x6c0ced=this['data'][_0x575a55][_0x5b01a7],0x1==_0x6c0ced||_0x6c0ced>this['lastSlope']||0x1<_0x6c0ced&&this['_checkTileDef'](_0x455f83,_0x6c0ced,_0x12fd7d,_0x541d15,_0x3187f6,_0x1e0ca0,_0x17c82c,_0x53102f,_0x5b01a7,_0x575a55)){
if(0x1<_0x6c0ced&&_0x6c0ced<=this['lastSlope']&&_0x455f83['collision']['slope'])break;
_0x455f83['collision']['y']=!0x0,_0x455f83['tile']['y']=_0x6c0ced,_0x455f83['pos']['y']=_0x575a55*this['tilesize']-_0x1d90e8+_0xb25986;
break;

}
}
}
},'_checkTileDef':function(_0x13c509,_0x38daad,_0x19aec9,_0x2fc024,_0x2711c4,_0x19b4ce,_0x38cd1c,_0x264546,_0x415758,_0xcd23aa){
var _0x5aa1ec=this['tiledef'][_0x38daad];
if(!_0x5aa1ec)return!0x1;
_0x38daad=(_0x5aa1ec[0x2]-_0x5aa1ec[0x0])*this['tilesize'];
var _0x330c15=(_0x5aa1ec[0x3]-_0x5aa1ec[0x1])*this['tilesize'],_0x5cba6d=_0x5aa1ec[0x4];
_0x38cd1c=_0x19aec9+_0x2711c4+(0x0>_0x330c15?_0x38cd1c:0x0)-(_0x415758+_0x5aa1ec[0x0])*this['tilesize'],_0x264546=_0x2fc024+_0x19b4ce+(0x0<_0x38daad?_0x264546:0x0)-(_0xcd23aa+_0x5aa1ec[0x1])*this['tilesize'];
if(0x0<_0x38daad*_0x264546-_0x330c15*_0x38cd1c){
if(0x0>_0x2711c4*-_0x330c15+_0x19b4ce*_0x38daad)return _0x5cba6d;
_0x415758=Math['sqrt'](_0x38daad*_0x38daad+_0x330c15*_0x330c15),_0xcd23aa=_0x330c15/_0x415758,_0x415758=-_0x38daad/_0x415758;
var _0x3b1f5f=_0x38cd1c*_0xcd23aa+_0x264546*_0x415758,_0x5aa1ec=_0xcd23aa*_0x3b1f5f,_0x3b1f5f=_0x415758*_0x3b1f5f;
if(_0x5aa1ec*_0x5aa1ec+_0x3b1f5f*_0x3b1f5f>=_0x2711c4*_0x2711c4+_0x19b4ce*_0x19b4ce)return _0x5cba6d||0.5>_0x38daad*(_0x264546-_0x19b4ce)-_0x330c15*(_0x38cd1c-_0x2711c4);
return _0x13c509['pos']['x']=_0x19aec9+_0x2711c4-_0x5aa1ec,_0x13c509['pos']['y']=_0x2fc024+_0x19b4ce-_0x3b1f5f,_0x13c509['collision']['slope']={
'x':_0x38daad,'y':_0x330c15,'nx':_0xcd23aa,'ny':_0x415758
},!0x0;

}return!0x1;

}
});
var _0x508a2e=0x1/0x3,_0x4f3464=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x4f3464,!0x0],0x6:[0x0,_0x4f3464,0x1,_0x508a2e,!0x0],0x7:[0x0,_0x508a2e,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x4f3464,0x1,0x1,0x0,!0x0],0x2b:[_0x508a2e,0x1,_0x4f3464,0x0,!0x0],0x36:[0x0,0x1,_0x508a2e,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x508a2e,!0x0],0x1c:[0x0,_0x508a2e,0x1,_0x4f3464,!0x0],0x1d:[0x0,_0x4f3464,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x508a2e,0x1,!0x0],0x2c:[_0x508a2e,0x0,_0x4f3464,0x1,!0x0],0x37:[_0x4f3464,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x508a2e,0x0,0x0,!0x0],0x11:[0x1,_0x4f3464,0x0,_0x508a2e,!0x0],0x12:[0x1,0x1,0x0,_0x4f3464,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x508a2e,0x1,0x0,0x0,!0x0],0x29:[_0x4f3464,0x1,_0x508a2e,0x0,!0x0],0x34:[0x1,0x1,_0x4f3464,0x0,!0x0],0x26:[0x1,_0x4f3464,0x0,0x1,!0x0],0x27:[0x1,_0x508a2e,0x0,_0x4f3464,!0x0],0x28:[0x1,0x0,0x0,_0x508a2e,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x4f3464,0x1,!0x0],0x2a:[_0x4f3464,0x0,_0x508a2e,0x1,!0x0],0x35:[_0x508a2e,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x354108,_0x58b7ee,_0x23b1e0,_0x463987){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x354108+_0x23b1e0,'y':_0x58b7ee+_0x463987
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

},'init':function(_0x469997,_0x3ea440,_0x116e7c){
this['parent'](_0x469997,_0x3ea440),this['setTileset'](_0x116e7c);

},'setTileset':function(_0x56b60f){
this['tilesetName']=_0x56b60f instanceof ig['Image']?_0x56b60f['path']:_0x56b60f,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0xd6af24,_0x15030c){
this['scroll']['x']=_0xd6af24/this['distance'],this['scroll']['y']=_0x15030c/this['distance'];

},'preRenderMapToChunks':function(){
var _0x259659=this['width']*this['tilesize']*ig['system']['scale'],_0x541b62=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x259659,_0x541b62),this['chunkSize']);
var _0x5b924b=Math['ceil'](_0x259659/this['chunkSize']),_0x115132=Math['ceil'](_0x541b62/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x261c16=0x0;
_0x261c16<_0x115132;
_0x261c16++){
this['preRenderedChunks'][_0x261c16]=[];
for(var _0x18fa8e=0x0;
_0x18fa8e<_0x5b924b;
_0x18fa8e++)this['preRenderedChunks'][_0x261c16][_0x18fa8e]=this['preRenderChunk'](_0x18fa8e,_0x261c16,_0x18fa8e==_0x5b924b-0x1?_0x259659-_0x18fa8e*this['chunkSize']:this['chunkSize'],_0x261c16==_0x115132-0x1?_0x541b62-_0x261c16*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x405998,_0x5ed4b4,_0x4ed7b7,_0xb932e5){
var _0x1e654c=_0x4ed7b7/this['tilesize']/ ig['system']['scale']+0x1,_0x23bcb6=_0xb932e5/this['tilesize']/ ig['system']['scale']+0x1,_0x19f3ce=_0x405998*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x56d927=_0x5ed4b4*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x405998=Math['floor'](_0x405998*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x33a510=Math['floor'](_0x5ed4b4*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x5ed4b4=ig['$new']('canvas'),_0x5ed4b4['width']=_0x4ed7b7,_0x5ed4b4['height']=_0xb932e5,_0x5ed4b4['retinaResolutionEnabled']=!0x1,_0xb932e5=_0x5ed4b4['getContext']('2d'),ig['System']['scaleMode'](_0x5ed4b4,_0xb932e5),_0x4ed7b7=ig['system']['context'],ig['system']['context']=_0xb932e5;
for(_0xb932e5=0x0;
_0xb932e5<_0x1e654c;
_0xb932e5++)for(var _0x1d0725=0x0;
_0x1d0725<_0x23bcb6;
_0x1d0725++)if(_0xb932e5+_0x405998<this['width']&&_0x1d0725+_0x33a510<this['height']){
var _0x347d67=this['data'][_0x1d0725+_0x33a510][_0xb932e5+_0x405998];
_0x347d67&&this['tiles']['drawTile'](_0xb932e5*this['tilesize']-_0x19f3ce,_0x1d0725*this['tilesize']-_0x56d927,_0x347d67-0x1,this['tilesize']);

}return ig['system']['context']=_0x4ed7b7,_0x1e654c=new Image(),_0x1e654c['src']=_0x5ed4b4['toDataURL'](),_0x1e654c['width']=_0x5ed4b4['width'],_0x1e654c['height']=_0x5ed4b4['height'],_0x1e654c;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x144020=ig['system']['getDrawPos'](this['scroll']['x']),_0x2d0ef0=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x5e4a0a=this['width']*this['tilesize']*ig['system']['scale'],_0x144020=(_0x144020%_0x5e4a0a+_0x5e4a0a)%_0x5e4a0a,_0x5e4a0a=this['height']*this['tilesize']*ig['system']['scale'],_0x2d0ef0=(_0x2d0ef0%_0x5e4a0a+_0x5e4a0a)%_0x5e4a0a;
var _0x5e4a0a=Math['max'](Math['floor'](_0x144020/this['chunkSize']),0x0),_0x2d7f0f=Math['max'](Math['floor'](_0x2d0ef0/this['chunkSize']),0x0),_0x4f5552=Math['ceil']((_0x144020+ig['system']['realWidth'])/this['chunkSize']),_0x24251f=Math['ceil']((_0x2d0ef0+ig['system']['realHeight'])/this['chunkSize']),_0x52a656=this['preRenderedChunks'][0x0]['length'],_0x554e01=this['preRenderedChunks']['length'];
this['repeat']||(_0x4f5552=Math['min'](_0x4f5552,_0x52a656),_0x24251f=Math['min'](_0x24251f,_0x554e01));
for(var _0x1f61d6=0x0,_0x320293=_0x2d7f0f;
_0x320293<_0x24251f;
_0x320293++){
for(var _0x50f644=0x0,_0x50e259=_0x5e4a0a;
_0x50e259<_0x4f5552;
_0x50e259++){
var _0x26a11b=this['preRenderedChunks'][_0x320293%_0x554e01][_0x50e259%_0x52a656],_0x248f2f=-_0x144020+_0x50e259*this['chunkSize']-_0x50f644,_0x1a18cf=-_0x2d0ef0+_0x320293*this['chunkSize']-_0x1f61d6;
ig['system']['context']['drawImage'](_0x26a11b,_0x248f2f,_0x1a18cf),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x248f2f,_0x1a18cf,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x26a11b['width']<this['chunkSize']&&_0x248f2f+_0x26a11b['width']<ig['system']['realWidth']&&(_0x50f644+=this['chunkSize']-_0x26a11b['width'],_0x320293==_0x2d7f0f&&_0x4f5552++);

}this['repeat']&&_0x26a11b['height']<this['chunkSize']&&_0x1a18cf+_0x26a11b['height']<ig['system']['realHeight']&&(_0x1f61d6+=this['chunkSize']-_0x26a11b['height'],_0x24251f++);

}
},'drawTiled':function(){
for(var _0x38dcdf=0x0,_0x6307d1=null,_0x57b45e=(this['scroll']['x']/this['tilesize'])['toInt'](),_0xb7beb6=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x25b5a3=this['scroll']['x']%this['tilesize'],_0x46f084=this['scroll']['y']%this['tilesize'],_0x27f5d9=-_0x25b5a3-this['tilesize'],_0x25b5a3=ig['system']['width']+this['tilesize']-_0x25b5a3,_0x485d90=ig['system']['height']+this['tilesize']-_0x46f084,_0x4f125f=-0x1,_0x46f084=-_0x46f084-this['tilesize'];
_0x46f084<_0x485d90;
_0x4f125f++,_0x46f084+=this['tilesize']){
var _0x540b02=_0x4f125f+_0xb7beb6;
if(_0x540b02>=this['height']||0x0>_0x540b02){
if(!this['repeat'])continue;
_0x540b02=(_0x540b02%this['height']+this['height'])%this['height'];

}for(var _0x3453b0=-0x1,_0x2cc645=_0x27f5d9;
_0x2cc645<_0x25b5a3;
_0x3453b0++,_0x2cc645+=this['tilesize']){
_0x38dcdf=_0x3453b0+_0x57b45e;
if(_0x38dcdf>=this['width']||0x0>_0x38dcdf){
if(!this['repeat'])continue;
_0x38dcdf=(_0x38dcdf%this['width']+this['width'])%this['width'];

}if(_0x38dcdf=this['data'][_0x540b02][_0x38dcdf])(_0x6307d1=this['anims'][_0x38dcdf-0x1])?_0x6307d1['draw'](_0x2cc645,_0x46f084):this['tiles']['drawTile'](_0x2cc645,_0x46f084,_0x38dcdf-0x1,this['tilesize']);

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

},'loadLevel':function(_0x24e382){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x4912e6=0x0;
_0x4912e6<_0x24e382['entities']['length'];
_0x4912e6++){
var _0x135e16=_0x24e382['entities'][_0x4912e6];
this['spawnEntity'](_0x135e16['type'],_0x135e16['x'],_0x135e16['y'],_0x135e16['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x4912e6=0x0;
_0x4912e6<_0x24e382['layer']['length'];
_0x4912e6++)if(_0x135e16=_0x24e382['layer'][_0x4912e6],'collision'==_0x135e16['name'])this['collisionMap']=new ig['CollisionMap'](_0x135e16['tilesize'],_0x135e16['data']);
else{
var _0x44cdef=new ig['BackgroundMap'](_0x135e16['tilesize'],_0x135e16['data'],_0x135e16['tilesetName']);
_0x44cdef['anims']=this['backgroundAnims'][_0x135e16['tilesetName']]||{

},_0x44cdef['repeat']=_0x135e16['repeat'],_0x44cdef['distance']=_0x135e16['distance'],_0x44cdef['foreground']=!!_0x135e16['foreground'],_0x44cdef['preRender']=!!_0x135e16['preRender'],_0x44cdef['name']=_0x135e16['name'],this['backgroundMaps']['push'](_0x44cdef);

}for(_0x4912e6=0x0;
_0x4912e6<this['entities']['length'];
_0x4912e6++)this['entities'][_0x4912e6]['ready']();

},'loadLevelDeferred':function(_0x2cc358){
this['_levelToLoad']=_0x2cc358;

},'getMapByName':function(_0x49ea01){
if('collision'==_0x49ea01)return this['collisionMap'];
for(var _0x166e19=0x0;
_0x166e19<this['backgroundMaps']['length'];
_0x166e19++)if(this['backgroundMaps'][_0x166e19]['name']==_0x49ea01)return this['backgroundMaps'][_0x166e19];
return null;

},'getEntityByName':function(_0x10890b){
return this['namedEntities'][_0x10890b];

},'getEntitiesByType':function(_0x1a21a9){
_0x1a21a9='string'===typeof _0x1a21a9?ig['global'][_0x1a21a9]:_0x1a21a9;
for(var _0x10b4c6=[],_0xfa4b19=0x0;
_0xfa4b19<this['entities']['length'];
_0xfa4b19++){
var _0x58c68f=this['entities'][_0xfa4b19];
_0x58c68f instanceof _0x1a21a9&&!_0x58c68f['_killed']&&_0x10b4c6['push'](_0x58c68f);

}return _0x10b4c6;

},'spawnEntity':function(_0x1334cf,_0x1c0058,_0x2f24d8,_0x5e9963){
var _0x62aeb9='string'===typeof _0x1334cf?ig['global'][_0x1334cf]:_0x1334cf;
if(!_0x62aeb9)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1334cf;
return _0x1334cf=new _0x62aeb9(_0x1c0058,_0x2f24d8,_0x5e9963||{

}),this['entities']['push'](_0x1334cf),_0x1334cf['name']&&(this['namedEntities'][_0x1334cf['name']]=_0x1334cf),_0x1334cf;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x545d66){
_0x545d66['name']&&delete this['namedEntities'][_0x545d66['name']],_0x545d66['_killed']=!0x0,_0x545d66['type']=ig['Entity']['TYPE']['NONE'],_0x545d66['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x545d66['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x545d66);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x58b37f=0x0;
_0x58b37f<this['_deferredKill']['length'];
_0x58b37f++)this['_deferredKill'][_0x58b37f]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x58b37f]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x397f4d in this['backgroundAnims']){
var _0x58b37f=this['backgroundAnims'][_0x397f4d],_0x2dbdd1;
for(_0x2dbdd1 in _0x58b37f)_0x58b37f[_0x2dbdd1]['update']();

}
},'updateEntities':function(){
for(var _0x36d2fb=0x0;
_0x36d2fb<this['entities']['length'];
_0x36d2fb++){
var _0x2fddef=this['entities'][_0x36d2fb];
_0x2fddef['_killed']||_0x2fddef['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x5026d9;
for(_0x5026d9=0x0;
_0x5026d9<this['backgroundMaps']['length'];
_0x5026d9++){
var _0x38e17f=this['backgroundMaps'][_0x5026d9];
if(_0x38e17f['foreground'])break;
_0x38e17f['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x38e17f['draw']();

}this['drawEntities']();
for(_0x5026d9;
_0x5026d9<this['backgroundMaps']['length'];
_0x5026d9++)_0x38e17f=this['backgroundMaps'][_0x5026d9],_0x38e17f['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x38e17f['draw']();

},'drawEntities':function(){
for(var _0x5b53f9=0x0;
_0x5b53f9<this['entities']['length'];
_0x5b53f9++)this['entities'][_0x5b53f9]['draw']();

},'checkEntities':function(){
for(var _0xa55ed7={

},_0x1ffa24=0x0;
_0x1ffa24<this['entities']['length'];
_0x1ffa24++){
var _0x1089df=this['entities'][_0x1ffa24];
if(!(_0x1089df['type']==ig['Entity']['TYPE']['NONE']&&_0x1089df['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1089df['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x3f09b7={

},_0x40c04a=Math['floor'](_0x1089df['pos']['y']/this['cellSize']),_0x48c95a=Math['floor']((_0x1089df['pos']['x']+_0x1089df['size']['x'])/this['cellSize'])+0x1,_0x4c8582=Math['floor']((_0x1089df['pos']['y']+_0x1089df['size']['y'])/this['cellSize'])+0x1,_0x5ded43=Math['floor'](_0x1089df['pos']['x']/this['cellSize']);
_0x5ded43<_0x48c95a;
_0x5ded43++)for(var _0x5e215e=_0x40c04a;
_0x5e215e<_0x4c8582;
_0x5e215e++)if(_0xa55ed7[_0x5ded43]){
if(_0xa55ed7[_0x5ded43][_0x5e215e]){
for(var _0xb84c0e=_0xa55ed7[_0x5ded43][_0x5e215e],_0x24cae3=0x0;
_0x24cae3<_0xb84c0e['length'];
_0x24cae3++)_0x1089df['touches'](_0xb84c0e[_0x24cae3])&&!_0x3f09b7[_0xb84c0e[_0x24cae3]['id']]&&(_0x3f09b7[_0xb84c0e[_0x24cae3]['id']]=!0x0,ig['Entity']['checkPair'](_0x1089df,_0xb84c0e[_0x24cae3]));
_0xb84c0e['push'](_0x1089df);

}else _0xa55ed7[_0x5ded43][_0x5e215e]=[_0x1089df];

}else _0xa55ed7[_0x5ded43]={

},_0xa55ed7[_0x5ded43][_0x5e215e]=[_0x1089df];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x3b236a,_0x5522fd){
return _0x3b236a['zIndex']-_0x5522fd['zIndex'];

},'POS_X':function(_0x5c00d0,_0x3b2387){
return _0x5c00d0['pos']['x']+_0x5c00d0['size']['x']-(_0x3b2387['pos']['x']+_0x3b2387['size']['x']);

},'POS_Y':function(_0x5a0280,_0x5721d6){
return _0x5a0280['pos']['y']+_0x5a0280['size']['y']-(_0x5721d6['pos']['y']+_0x5721d6['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x31ff66){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0x31ff66&&_0x31ff66(this['path'],!0x0)):this['parent'](_0x31ff66);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x5b468e){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x5b468e);

},'draw':function(_0xa155f5,_0x18abb8,_0x3aa7c0,_0x6d1993,_0x3307e8,_0x8a1176,_0x3050dc,_0x3ff0df){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x3307e8=_0x3307e8?_0x3307e8:this['width'],_0x8a1176=_0x8a1176?_0x8a1176:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x3aa7c0?_0x3aa7c0:0x0)+this['frameData']['frame']['x'],(_0x6d1993?_0x6d1993:0x0)+this['frameData']['frame']['y'],_0x3307e8,_0x8a1176,ig['system']['getDrawPos'](_0xa155f5),ig['system']['getDrawPos'](_0x18abb8),_0x3050dc?_0x3050dc:_0x3307e8,_0x3ff0df?_0x3ff0df:_0x8a1176);

}else _0x3307e8=_0x3307e8?_0x3307e8:this['width'],_0x8a1176=_0x8a1176?_0x8a1176:this['height'],ig['system']['context']['drawImage'](this['data'],_0x3aa7c0?_0x3aa7c0:0x0,_0x6d1993?_0x6d1993:0x0,_0x3307e8,_0x8a1176,ig['system']['getDrawPos'](_0xa155f5),ig['system']['getDrawPos'](_0x18abb8),_0x3050dc?_0x3050dc:_0x3307e8,_0x3ff0df?_0x3ff0df:_0x8a1176);
ig['Image']['drawCount']++;

},'drawImage':function(_0x39568b,_0x4f2e44,_0x2ba223,_0x2362f5,_0x5f279f,_0x1b9a91,_0x52b80b,_0x4e55cc){
_0x39568b=_0x39568b?_0x39568b:0x0,_0x4f2e44=_0x4f2e44?_0x4f2e44:0x0,0x2>=arguments['length']?this['draw'](_0x39568b,_0x4f2e44):0x4>=arguments['length']?(_0x2ba223=_0x2ba223?_0x2ba223:this['width'],_0x2362f5=_0x2362f5?_0x2362f5:this['height'],this['draw'](_0x39568b,_0x4f2e44,0x0,0x0,this['width'],this['height'],_0x2ba223,_0x2362f5)):(_0x2ba223=_0x2ba223?_0x2ba223:this['width'],_0x2362f5=_0x2362f5?_0x2362f5:this['height'],_0x52b80b=_0x52b80b?_0x52b80b:this['width'],_0x4e55cc=_0x4e55cc?_0x4e55cc:this['height'],this['draw'](_0x5f279f?_0x5f279f:0x0,_0x1b9a91?_0x1b9a91:0x0,_0x39568b,_0x4f2e44,_0x2ba223,_0x2362f5,_0x52b80b,_0x4e55cc));

},'drawCtx':function(_0x17f8ae,_0x5e892e,_0x1ce4bc,_0x3a7c51,_0x332fbd,_0x3653c0,_0x3e9cf3,_0x58f2a7,_0x396989){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x3653c0=_0x3653c0?_0x3653c0:this['width'],_0x3e9cf3=_0x3e9cf3?_0x3e9cf3:this['height'],_0x17f8ae['drawImage'](this['atlasImage'],(_0x3a7c51?_0x3a7c51:0x0)+this['frameData']['frame']['x'],(_0x332fbd?_0x332fbd:0x0)+this['frameData']['frame']['y'],_0x3653c0,_0x3e9cf3,ig['system']['getDrawPos'](_0x5e892e),ig['system']['getDrawPos'](_0x1ce4bc),_0x58f2a7?_0x58f2a7:_0x3653c0,_0x396989?_0x396989:_0x3e9cf3);

}else _0x3653c0=_0x3653c0?_0x3653c0:this['width'],_0x3e9cf3=_0x3e9cf3?_0x3e9cf3:this['height'],_0x17f8ae['drawImage'](this['data'],_0x3a7c51?_0x3a7c51:0x0,_0x332fbd?_0x332fbd:0x0,_0x3653c0,_0x3e9cf3,ig['system']['getDrawPos'](_0x5e892e),ig['system']['getDrawPos'](_0x1ce4bc),_0x58f2a7?_0x58f2a7:_0x3653c0,_0x396989?_0x396989:_0x3e9cf3);
ig['Image']['drawCount']++;

},'drawImageCtx':function(_0x10f971,_0x373c0b,_0x168528,_0x5c1b43,_0x3d0d62,_0x57da63,_0x51697d,_0x174824,_0x877ec){
_0x373c0b=_0x373c0b?_0x373c0b:0x0,_0x168528=_0x168528?_0x168528:0x0,0x2>=arguments['length']?this['drawCtx'](_0x10f971,_0x373c0b,_0x168528):0x5>=arguments['length']?(_0x5c1b43=_0x5c1b43?_0x5c1b43:this['width'],_0x3d0d62=_0x3d0d62?_0x3d0d62:this['height'],this['drawCtx'](_0x10f971,_0x373c0b,_0x168528,0x0,0x0,this['width'],this['height'],_0x5c1b43,_0x3d0d62)):(_0x5c1b43=_0x5c1b43?_0x5c1b43:this['width'],_0x3d0d62=_0x3d0d62?_0x3d0d62:this['height'],_0x174824=_0x174824?_0x174824:this['width'],_0x877ec=_0x877ec?_0x877ec:this['height'],this['drawCtx'](_0x10f971,_0x57da63?_0x57da63:0x0,_0x51697d?_0x51697d:0x0,_0x373c0b,_0x168528,_0x5c1b43,_0x3d0d62,_0x174824,_0x877ec));

},'drawTile':function(_0x1ee5b5,_0x1d8f05,_0x5b10a4,_0x3d77d5,_0x47f375,_0x46ee0d,_0x31136e){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x47f375=_0x47f375?_0x47f375:_0x3d77d5;
var _0x31d1bc=Math['floor'](_0x3d77d5),_0x1e6aff=Math['floor'](_0x47f375),_0x3a84be=_0x46ee0d?-0x1:0x1,_0x4a9676=_0x31136e?-0x1:0x1;
if(_0x46ee0d||_0x31136e)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3a84be,_0x4a9676);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x5b10a4*_0x3d77d5)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x5b10a4*_0x3d77d5/this['width'])*_0x47f375+this['frameData']['frame']['y'],_0x31d1bc,_0x1e6aff,ig['system']['getDrawPos'](_0x1ee5b5)*_0x3a84be-(_0x46ee0d?_0x31d1bc:0x0),ig['system']['getDrawPos'](_0x1d8f05)*_0x4a9676-(_0x31136e?_0x1e6aff:0x0),_0x31d1bc,_0x1e6aff),(_0x46ee0d||_0x31136e)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x1ee5b5,_0x1d8f05,_0x5b10a4,_0x3d77d5,_0x47f375,_0x46ee0d,_0x31136e);

},'drawTileTint':function(_0x1a7147,_0x4f4e03,_0x1c4c3e,_0x217a1d,_0x296043,_0x483adb,_0x452a89,_0x285ca3){
if(_0x1a7147=this['getTintedImageCanvas'](_0x1a7147)){
if(_0x483adb=_0x483adb?_0x483adb:_0x296043,this['loaded']&&!(_0x296043>this['width']||_0x483adb>this['height'])){
var _0x29ff51=ig['system']['scale'],_0x5a3322=Math['floor'](_0x296043*_0x29ff51),_0x34c59a=Math['floor'](_0x483adb*_0x29ff51),_0x15cecb=_0x452a89?-0x1:0x1,_0x1cdfce=_0x285ca3?-0x1:0x1;
if(_0x452a89||_0x285ca3)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x15cecb,_0x1cdfce);
ig['system']['context']['drawImage'](_0x1a7147,Math['floor'](_0x217a1d*_0x296043)%this['width']*_0x29ff51,Math['floor'](_0x217a1d*_0x296043/this['width'])*_0x483adb*_0x29ff51,_0x5a3322,_0x34c59a,ig['system']['getDrawPos'](_0x4f4e03)*_0x15cecb-(_0x452a89?_0x5a3322:0x0),ig['system']['getDrawPos'](_0x1c4c3e)*_0x1cdfce-(_0x285ca3?_0x34c59a:0x0),_0x5a3322,_0x34c59a),(_0x452a89||_0x285ca3)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x2296ba,_0x5aeace,_0x4986c5,_0x1ed46e,_0x421371,_0x25a3f3,_0x36673f,_0x5de428,_0x488f33){
if(_0x2296ba=this['getTintedImageCanvas'](_0x2296ba))_0x25a3f3=_0x25a3f3?_0x25a3f3:this['width'],_0x36673f=_0x36673f?_0x36673f:this['height'],ig['system']['context']['drawImage'](_0x2296ba,_0x1ed46e?_0x1ed46e:0x0,_0x421371?_0x421371:0x0,_0x25a3f3,_0x36673f,ig['system']['getDrawPos'](_0x5aeace),ig['system']['getDrawPos'](_0x4986c5),_0x5de428?_0x5de428:_0x25a3f3,_0x488f33?_0x488f33:_0x36673f),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x1a89f3){
if(!this['tintCache'][_0x1a89f3]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x4c05bb=ig['$new']('canvas');
_0x4c05bb['width']=this['width'],_0x4c05bb['height']=this['height'],this['atlasImage']?_0x4c05bb['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x4c05bb['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x1141c7=_0x4c05bb['getContext']('2d'),_0x8115f1=_0x1141c7['getImageData'](0x0,0x0,this['width'],this['height']),_0x123092=_0x8115f1['data'],_0xdcb94f,_0x2a5c1d=_0x123092['length'],_0x4bb078,_0x2bd594,_0x558c7b,_0x37d2ee,_0x3f9e2e=parseInt(_0x1a89f3['substr'](0x1,0x2),0x10)/0xff,_0x3d4838=parseInt(_0x1a89f3['substr'](0x3,0x2),0x10)/0xff,_0x113e9a=parseInt(_0x1a89f3['substr'](0x5,0x2),0x10)/0xff,_0x39719f=0x0;
_0x39719f<_0x2a5c1d;
_0x39719f+=0x4)_0xdcb94f=_0x123092[_0x39719f+0x3]/0xff,_0x37d2ee=_0xdcb94f+0x1-0x1*_0xdcb94f,_0x4bb078=_0x123092[_0x39719f]/0xff*_0xdcb94f,_0x2bd594=_0x123092[_0x39719f+0x1]/0xff*_0xdcb94f,_0x558c7b=_0x123092[_0x39719f+0x2]/0xff*_0xdcb94f,_0x37d2ee=0xff/_0x37d2ee,_0x123092[_0x39719f]=(_0x4bb078*_0x3f9e2e+_0x3f9e2e*(0x1-_0xdcb94f))*_0x37d2ee,_0x123092[_0x39719f+0x1]=(_0x2bd594*_0x3d4838+_0x3d4838*(0x1-_0xdcb94f))*_0x37d2ee,_0x123092[_0x39719f+0x2]=(_0x558c7b*_0x113e9a+_0x113e9a*(0x1-_0xdcb94f))*_0x37d2ee;
_0x1141c7['putImageData'](_0x8115f1,0x0,0x0),this['tintCache'][_0x1a89f3]=_0x4c05bb;

}return this['tintCache'][_0x1a89f3];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x1158e7,_0xa629cc){
if(this['tint']){
var _0x41f149=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1158e7>ig['system']['width']||_0xa629cc>ig['system']['height']||(0x0>_0x1158e7+_0x41f149||0x0>_0xa629cc+_0x41f149)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x1158e7,_0xa629cc,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1158e7+this['pivot']['x']),ig['system']['getDrawPos'](_0xa629cc+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x1158e7,_0xa629cc);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0x523309){
this['path']=_0x523309;

},'load':function(_0xa8d5a2){
this['loadCallback']=_0xa8d5a2||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0x53e8fd){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.6\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0x53e8fd;
for(_0x53e8fd=0x0;
_0x53e8fd<packerplugin['textures']['length'];
_0x53e8fd++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.6\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0x53e8fd();

},'loadAllJson':function(){
for(var _0xc6b01b=0x0;
_0xc6b01b<ig['packer']['textureExistStatus']['length'];
_0xc6b01b++)0x1==ig['packer']['textureExistStatus'][_0xc6b01b]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0xc6b01b]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0xc6b01b]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x42b8a7=0x0;
_0x42b8a7<ig['packer']['textureJson']['length'];
_0x42b8a7++){
var _0x1c7761=ig['packer']['textureJson'][_0x42b8a7],_0x8bead;
for(_0x8bead in _0x1c7761['frames'])ig['packer']['pathMap'][_0x8bead]={
'path':_0x8bead,'textureIndex':_0x42b8a7
};
_0x1c7761='media/graphics/packed/'+packerplugin['textures'][_0x42b8a7]+'.png',0x0<=packerplugin['textures'][_0x42b8a7]['indexOf']('big-jpg')&&(_0x1c7761='media/graphics/packed/'+packerplugin['textures'][_0x42b8a7]+'.jpg'),_0x1c7761=new ig['AtlasImage'](_0x1c7761),ig['packer']['textureAtlas'][_0x42b8a7]=_0x1c7761,ig['addResource'](_0x1c7761);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x1edec0){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x1edec0)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0xb8831 in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0xb8831)){
var _0xd033d0=ig['Image']['cache'][_0xb8831];
ig['packer']['isImageInAtlas'](_0xd033d0['path'])&&(_0xd033d0['loaded']=ig['packer']['isImageLoadedForPath'](_0xd033d0['path']));

}
},'isImageLoadedForPath':function(_0x13181c){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0x13181c]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x3a929a){
return _0x3a929a=ig['packer']['pathMap'][_0x3a929a]['textureIndex'],!ig['packer']['textureAtlas'][_0x3a929a]['loaded']?null:ig['packer']['textureAtlas'][_0x3a929a]['data'];

},'getFrameData':function(_0x2fe791){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x2fe791]['textureIndex']]['frames'][_0x2fe791];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x30570a=0x1,_0x1caf33={

};
window['ig']['setAnimation']=function(_0x4fb615,_0x171dd1){
var _0x10daae=_0x30570a++;
_0x1caf33[_0x10daae]=!0x0;
var _0x301e45=0x3e8/0x3c,_0x440d7d=0x3c,_0x428bbd=0x0,_0x72f073=0x0,_0x2aefb9=0x0,_0xd17007=0x0,_0x19809e=function(){
_0x1caf33[_0x10daae]&&(timestamp=Date['now'](),_0x72f073=_0x428bbd,_0x428bbd=timestamp,_0xd17007=_0x428bbd-_0x72f073,_0x440d7d=0.8*_0x440d7d+0.2*(0x3e8/_0xd17007),0x3c<_0x440d7d&&0x3f<=_0x440d7d?(_0x2aefb9=Math['min'](Math['max'](0x2*_0x301e45+_0x72f073-timestamp,0x0),_0x301e45),setTimeout(function(){
window['requestAnimationFrame'](_0x19809e,_0x171dd1);

},_0x2aefb9),_0x4fb615(timestamp)):(window['requestAnimationFrame'](_0x19809e,_0x171dd1),_0x4fb615()));

};
return window['requestAnimationFrame'](_0x19809e,_0x171dd1),_0x10daae;

},window['ig']['clearAnimation']=function(_0x367047){
delete _0x1caf33[_0x367047];

};

}else window['ig']['setAnimation']=function(_0x20b878){
return window['setInterval'](_0x20b878,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x1d8c52){
window['clearInterval'](_0x1d8c52);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x1dcc7b=Date['now'](),_0x3a2a37=(_0x1dcc7b-ig['Timer']['_last'])/0x3e8;
0x0>_0x3a2a37&&(_0x3a2a37=0x0),ig['Timer']['time']+=Math['min'](_0x3a2a37,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x1dcc7b;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x179065,_0x16db68){
_0x16db68['imageSmoothingEnabled']=_0x16db68['msImageSmoothingEnabled']=_0x16db68['mozImageSmoothingEnabled']=_0x16db68['oImageSmoothingEnabled']=!0x1,_0x179065['style']['imageRendering']='-moz-crisp-edges',_0x179065['style']['imageRendering']='-o-crisp-edges',_0x179065['style']['imageRendering']='-webkit-optimize-contrast',_0x179065['style']['imageRendering']='crisp-edges',_0x179065['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3c55d3,_0x5167f2){
_0x5167f2['imageSmoothingEnabled']=_0x5167f2['msImageSmoothingEnabled']=_0x5167f2['oImageSmoothingEnabled']=!0x0,_0x3c55d3['style']['imageRendering']='',_0x3c55d3['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5a733f=!0x1;
try{
_0x5a733f=window['self']!==window['top'],!0x1===_0x5a733f&&(_0x5a733f=0x0<window['frames']['length']);

}catch(_0x52f359){
_0x5a733f=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x31ede0){
var _0x1294de=_0x31ede0['target']['tagName'];
if(!('INPUT'==_0x1294de||'TEXTAREA'==_0x1294de)){
if(_0x1294de='keydown'==_0x31ede0['type']?_0x31ede0['keyCode']:0x2==_0x31ede0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5a733f&&0x0>_0x1294de&&window['focus'](),('touchstart'==_0x31ede0['type']||'mousedown'==_0x31ede0['type'])&&this['mousemove'](_0x31ede0),_0x1294de=this['bindings'][_0x1294de])this['actions'][_0x1294de]=!0x0,this['locks'][_0x1294de]||(this['presses'][_0x1294de]=!0x0,this['locks'][_0x1294de]=!0x0),_0x31ede0['stopPropagation'](),_0x31ede0['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x255e16){
this['parent'](_0x255e16);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x51b034){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x5c7298){
this['parent'](_0x5c7298);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x6be4bd){

}
},'clearState':function(_0x3fcbfb){
this['actions'][_0x3fcbfb]=!0x1;

},'clearAllState':function(){
for(var _0xee3b2c in this['actions'])this['clearState'](_0xee3b2c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x1441d8,_0x1c7fb0){
this['x']=_0x1441d8||0x0,this['y']=_0x1c7fb0||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x37b0d5){
return typeof _0x37b0d5===this['valType']&&(this['y']=_0x37b0d5),this['y'];

},'col':function(_0x1314c7){
return typeof _0x1314c7===this['valType']&&(this['x']=_0x1314c7),this['x'];

},'add':function(_0x3ec468){
return _0x3ec468 instanceof Vector2?(this['x']+=_0x3ec468['x'],this['y']+=_0x3ec468['y']):(this['x']+=_0x3ec468,this['y']+=_0x3ec468),this;

},'sub':function(_0x32f3a2){
return _0x32f3a2 instanceof Vector2?(this['x']-=_0x32f3a2['x'],this['y']-=_0x32f3a2['y']):(this['x']-=_0x32f3a2,this['y']-=_0x32f3a2),this;

},'mul':function(_0xe15bd3){
return _0xe15bd3 instanceof Vector2?(this['x']*=_0xe15bd3['x'],this['y']*=_0xe15bd3['y']):(this['x']*=_0xe15bd3,this['y']*=_0xe15bd3),this;

},'div':function(_0x53e71e){
return _0x53e71e instanceof Vector2?(0x0!=_0x53e71e['x']&&(this['x']/=_0x53e71e['x']),0x0!=_0x53e71e['y']&&(this['y']/=_0x53e71e['y'])):0x0!=_0x53e71e&&(this['x']/=_0x53e71e,this['y']/=_0x53e71e),this;

},'equals':function(_0x3bf464){
return this['x']==_0x3bf464['x']&&this['y']==_0x3bf464['y'];

},'dot':function(_0x2d7a34){
return this['x']*_0x2d7a34['x']+this['y']*_0x2d7a34['y'];

},'cross':function(_0x25e844){
return this['x']*_0x25e844['y']-this['y']*_0x25e844['x'];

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

},'angleTo':function(_0x3c5c9a){
return Math['acos'](this['dot'](_0x3c5c9a)/(this['length']()*_0x3c5c9a['length']()));

},'toArray':function(_0x5b5c2b){
return[this['x'],this['y']]['slice'](0x0,_0x5b5c2b||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x2fed85,_0x12fe45){
return this['x']=_0x2fed85,this['y']=_0x12fe45,this;

},'unit':function(){
var _0x13d26c=this['length']();
if(0x0<_0x13d26c)return new Vector2(this['x']/_0x13d26c,this['y']/_0x13d26c);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x2d9f5e=this['x'];
return this['x']=-this['y'],this['y']=_0x2d9f5e,this;

},'turnLeft':function(){
var _0x4fb30e=this['x'];
return this['x']=this['y'],this['y']=-_0x4fb30e,this;

},'rotate':function(_0x5f3c02){
var _0x6e618e=this['clone']();
return this['x']=_0x6e618e['x']*Math['cos'](_0x5f3c02)-_0x6e618e['y']*Math['sin'](_0x5f3c02),this['y']=_0x6e618e['x']*Math['sin'](_0x5f3c02)+_0x6e618e['y']*Math['cos'](_0x5f3c02),this;

}
},Vector2['negative']=function(_0xb09571){
return new Vector2(-_0xb09571['x'],-_0xb09571['y']);

},Vector2['add']=function(_0x576bc9,_0x35f63b){
return _0x35f63b instanceof Vector2?new Vector2(_0x576bc9['x']+_0x35f63b['x'],_0x576bc9['y']+_0x35f63b['y']):new Vector2(_0x576bc9['x']+v,_0x576bc9['y']+v);

},Vector2['subtract']=function(_0x2438d9,_0x1020a5){
return _0x1020a5 instanceof Vector2?new Vector2(_0x2438d9['x']-_0x1020a5['x'],_0x2438d9['y']-_0x1020a5['y']):new Vector2(_0x2438d9['x']-v,_0x2438d9['y']-v);

},Vector2['multiply']=function(_0x43bed0,_0x36d012){
return _0x36d012 instanceof Vector2?new Vector2(_0x43bed0['x']*_0x36d012['x'],_0x43bed0['y']*_0x36d012['y']):new Vector2(_0x43bed0['x']*v,_0x43bed0['y']*v);

},Vector2['divide']=function(_0x5b0dd2,_0x4cab6e){
return _0x4cab6e instanceof Vector2?new Vector2(_0x5b0dd2['x']/_0x4cab6e['x'],_0x5b0dd2['y']/_0x4cab6e['y']):new Vector2(_0x5b0dd2['x']/v,_0x5b0dd2['y']/v);

},Vector2['equals']=function(_0x2cc57d,_0x23ea09){
return _0x2cc57d['x']==_0x23ea09['x']&&_0x2cc57d['y']==_0x23ea09['y'];

},Vector2['dot']=function(_0x563931,_0x36ed1e){
return _0x563931['x']*_0x36ed1e['x']+_0x563931['y']*_0x36ed1e['y'];

},Vector2['cross']=function(_0x5b053f,_0x4d0fc5){
return _0x5b053f['x']*_0x4d0fc5['y']-_0x5b053f['y']*_0x4d0fc5['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x28eeb3,_0x2dcae1,_0x4d2738,_0x2cf5c4){
this['r']=_0x28eeb3||0x0,this['g']=_0x2dcae1||0x0,this['b']=_0x4d2738||0x0,this['a']=_0x2cf5c4||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x49413e=this['r']['toString'](0x10),_0x5778b2=this['g']['toString'](0x10),_0x5f2b7e=this['b']['toString'](0x10);
0x2>_0x49413e['length'];
)_0x49413e='0'+_0x49413e;
for(;
0x2>_0x5778b2['length'];
)_0x5778b2='0'+_0x5778b2;
for(;
0x2>_0x5f2b7e['length'];
)_0x5f2b7e='0'+_0x5f2b7e;
return'#'+_0x49413e+_0x5778b2+_0x5f2b7e;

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
},{
'name':'rajdhani','source':'media/fonts/rajdhani-semibold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x442a6c=document['createElement']('style');
_0x442a6c['type']='text/css';
for(var _0x5abc9b='',_0xd03c9d=0x0;
_0xd03c9d<this['fonts']['length'];
_0xd03c9d++)var _0x437481=this['fonts'][_0xd03c9d],_0x5abc9b=_0x5abc9b+('@font-face\x20{
font-family:\x20\x27'+_0x437481['name']+'\x27;
src:\x20url(\x27'+_0x437481['source']+'.eot\x27);
src:\x20url(\x27'+_0x437481['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x437481['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x437481['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x437481['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x437481['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x442a6c['appendChild'](document['createTextNode'](_0x5abc9b)),document['head']['appendChild'](_0x442a6c);

}
},'isValid':function(){
for(var _0x5b64f5=0x0;
_0x5b64f5<this['fonts']['length'];
_0x5b64f5++)if(!this['_isValidName'](this['fonts'][_0x5b64f5]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x7b45c1){
return-0x1==_0x7b45c1['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x419b39,_0x543f77){
this['onload']=_0x419b39,this['onerror']=_0x543f77;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x408b1d=[],_0x1e9cd2=0x0;
_0x1e9cd2<this['fontInfo']['fonts']['length'];
_0x1e9cd2++){
var _0x83fe0c=new FontFaceObserver(this['fontInfo']['fonts'][_0x1e9cd2]['name']);
_0x408b1d['push'](_0x83fe0c['load']());

}Promise['all'](_0x408b1d)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.2','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0xd67621,_0x3571d6,_0x269edc,_0x3b7c84){
if(this['JQUERYAVAILABLE'])_0xd67621['on'](_0x3571d6,_0x269edc);
else _0xd67621['addEventListener'](_0x3571d6,_0x269edc,_0x3b7c84);

},'create':function(_0x2fc6ea){
return this['JQUERYAVAILABLE']?$('<'+_0x2fc6ea+'>'):ig['$new'](_0x2fc6ea);

},'getElementByClass':function(_0x11cda7){
return this['JQUERYAVAILABLE']?$('.'+_0x11cda7):document['getElementsByClassName'](_0x11cda7);

},'getElementById':function(_0x5efe15){
return this['JQUERYAVAILABLE']?0x0<$(_0x5efe15)['length']?$(_0x5efe15):null:ig['$'](_0x5efe15);

},'appendChild':function(_0x47d921,_0x31fe75){
this['JQUERYAVAILABLE']?_0x47d921['append'](_0x31fe75):_0x47d921['appendChild'](_0x31fe75);

},'appendToBody':function(_0x525fa5){
this['JQUERYAVAILABLE']?$('body')['append'](_0x525fa5):document['body']['appendChild'](_0x525fa5);

},'appendToHead':function(_0x2ed867){
this['JQUERYAVAILABLE']?$('head')['append'](_0x2ed867):document['head']['appendChild'](_0x2ed867);

},'removeChild':function(_0x31b602,_0x109e97){
this['JQUERYAVAILABLE']?_0x31b602['remove'](_0x109e97):_0x31b602['removeChild'](_0x109e97);

},'removeFromBody':function(_0x5cee46){
this['JQUERYAVAILABLE']?$(_0x5cee46)['remove']():document['body']['removeChild'](_0x5cee46);

},'removeFromHead':function(_0x352712){
this['JQUERYAVAILABLE']?$(_0x352712)['remove']():document['head']['removeChild'](_0x352712);

},'text':function(_0x1732b6,_0x1b9d61){
this['JQUERYAVAILABLE']?_0x1732b6['text'](_0x1b9d61):_0x1732b6['innerText']=_0x1b9d61;

},'val':function(_0x34ae43,_0x3178c0){
this['JQUERYAVAILABLE']?_0x34ae43['val'](_0x3178c0):_0x34ae43['value']=_0x3178c0;

},'getVal':function(_0x56804d){
return this['JQUERYAVAILABLE']?_0x56804d['val']():_0x56804d['value'];

},'getAttr':function(_0x17ef8a,_0x32cfa0){
return this['JQUERYAVAILABLE']?_0x17ef8a['attr'](_0x32cfa0):_0x17ef8a['getAttribute'](_0x32cfa0);

},'getText':function(_0x420489){
return this['JQUERYAVAILABLE']?_0x420489['text']():_0x420489['innerText'];

},'html':function(_0x4eccb5,_0x3acb61){
this['JQUERYAVAILABLE']?_0x4eccb5['html'](_0x3acb61):_0x4eccb5['innerHTML']=_0x3acb61;

},'resize':function(_0x303059,_0x2124c3,_0x5f2f02){
if(this['JQUERYAVAILABLE'])_0x303059['width'](_0x2124c3['toFixed'](0x2)),_0x303059['height'](_0x5f2f02['toFixed'](0x2));
else{
var _0x24d30d=_0x303059['style']['visibility'];
_0x2124c3='width:'+_0x2124c3['toFixed'](0x2)+'px;
\x20height:'+_0x5f2f02['toFixed'](0x2)+'px;
',this['attr'](_0x303059,'style',_0x2124c3),_0x303059['style']['visibility']=_0x24d30d;

}
},'resizeOffsetLeft':function(_0x3e3f5f,_0x423aff,_0x24c082,_0x2ec45b){
if(this['JQUERYAVAILABLE'])_0x3e3f5f['width'](_0x423aff['toFixed'](0x2)),_0x3e3f5f['height'](_0x24c082['toFixed'](0x2)),_0x3e3f5f['css']('left',_0x2ec45b);
else{
var _0xe3f3f8=_0x3e3f5f['style']['visibility'];
_0x423aff='width:'+_0x423aff['toFixed'](0x2)+'px;
\x20height:'+_0x24c082['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2ec45b['toFixed'](0x2)+'px;
',this['attr'](_0x3e3f5f,'style',_0x423aff),_0x3e3f5f['style']['visibility']=_0xe3f3f8;

}
},'resizeOffset':function(_0x45b780,_0x3e0e94,_0x3c4467,_0x1982c9,_0x4bbf6e){
if(this['JQUERYAVAILABLE'])_0x45b780['width'](_0x3e0e94['toFixed'](0x2)),_0x45b780['height'](_0x3c4467['toFixed'](0x2)),_0x45b780['css']('left',_0x1982c9),_0x45b780['css']('top',_0x4bbf6e);
else{
var _0x417250=_0x45b780['style']['visibility'];
_0x3e0e94='width:'+_0x3e0e94['toFixed'](0x2)+'px;
\x20height:'+_0x3c4467['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1982c9['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4bbf6e['toFixed'](0x2)+'px;
',this['attr'](_0x45b780,'style',_0x3e0e94),_0x45b780['style']['visibility']=_0x417250;

}
},'css':function(_0x16a491,_0x57030a){
if(this['JQUERYAVAILABLE'])_0x16a491['css'](_0x57030a);
else{
var _0x115812='',_0x34ecc3;
for(_0x34ecc3 in _0x57030a)_0x115812+=_0x34ecc3+':'+_0x57030a[_0x34ecc3]+';
';
this['attr'](_0x16a491,'style',_0x115812);

}
},'getOffsets':function(_0x5163a0){
return this['JQUERYAVAILABLE']?(_0x5163a0=_0x5163a0['offset'](),{
'left':_0x5163a0['left'],'top':_0x5163a0['top']
}):{
'left':_0x5163a0['offsetLeft'],'top':_0x5163a0['offsetTop']
};

},'attr':function(_0x408ef9,_0x492486,_0x24c3e4){
if('undefined'===typeof _0x24c3e4)return this['JQUERYAVAILABLE']?_0x408ef9['attr'](_0x492486):_0x408ef9['getAttribute'](_0x492486);
this['JQUERYAVAILABLE']?_0x408ef9['attr'](_0x492486,_0x24c3e4):_0x408ef9['setAttribute'](_0x492486,_0x24c3e4);

},'show':function(_0xc10063){
_0xc10063&&'undefined'!==typeof _0xc10063&&(this['JQUERYAVAILABLE']?(_0xc10063['show'](),_0xc10063['css']('visibility','visible')):_0xc10063&&(_0xc10063['style']?_0xc10063['style']['visibility']='visible':_0xc10063[0x0]&&(_0xc10063[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4c0145){
_0x4c0145&&'undefined'!==typeof _0x4c0145&&(this['JQUERYAVAILABLE']?(_0x4c0145['hide'](),_0x4c0145['css']('visibility','hidden')):_0x4c0145&&(_0x4c0145['style']?_0x4c0145['style']['visibility']='hidden':_0x4c0145[0x0]&&(_0x4c0145[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x431d33){
for(var _0x226ef2=window['location']['search']['substring'](0x1)['split']('&'),_0x67c892=0x0;
_0x67c892<_0x226ef2['length'];
_0x67c892++){
var _0x3820b3=_0x226ef2[_0x67c892]['match'](/([^=]+?)=(.+)/);
if(_0x3820b3&&decodeURIComponent(_0x3820b3[0x1])==_0x431d33)return decodeURIComponent(_0x3820b3[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x39d95b=this['getQueryVariable']('device');
if(_0x39d95b)switch(_0x39d95b){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xad4b19=this['getQueryVariable']('force-rotate');
if(_0xad4b19)switch(_0xad4b19){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x427072,_0x38dc75){
this['JQUERYAVAILABLE']?_0x427072['css']('zIndex',_0x38dc75):_0x427072&&(_0x427072['style']?_0x427072['style']['zIndex']=_0x38dc75:_0x427072[0x0]&&(_0x427072[0x0]['style']['zIndex']=_0x38dc75));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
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
},'init':function(_0x422d70){
this['domHandler']=_0x422d70;
if('undefined'===typeof _0x422d70)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x833bf8=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x833bf8['x'],this['mobile']['actualSize']['y']/_0x833bf8['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3f2612=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3f2612=_0x3f2612['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x833bf8['x']*_0x3f2612,this['mobile']['actualSize']['y']=_0x833bf8['y']*_0x3f2612,this['scaleRatioMultiplier']['x']=_0x3f2612,this['scaleRatioMultiplier']['y']=_0x3f2612;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x833bf8=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x833bf8['x'],this['desktop']['actualSize']['y']/_0x833bf8['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3f2612=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3f2612=_0x3f2612['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x833bf8['x']*_0x3f2612,this['desktop']['actualSize']['y']=_0x833bf8['y']*_0x3f2612,this['scaleRatioMultiplier']['x']=_0x3f2612,this['scaleRatioMultiplier']['y']=_0x3f2612);

},'resizeLayers':function(){
for(var _0x1458f9=0x0;
_0x1458f9<this['coreDivsToResize']['length'];
_0x1458f9++){
var _0xbefe6=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1458f9]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0xdd2933=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3d0c62=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xdd2933&&(_0xdd2933=0x0),0x0>_0x3d0c62&&(_0x3d0c62=0x0),ig['domHandler']['resizeOffset'](_0xbefe6,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xdd2933,_0x3d0c62);
var _0x3686eb=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xbefe6,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3686eb=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xdd2933=Math['min'](_0x3686eb['x'],_0x3686eb['y']),_0x3686eb=this['mobile']['actualResolution']['y']*_0xdd2933,_0x1360e4=this['mobile']['actualResolution']['x']*_0xdd2933,_0xdd2933=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3686eb/0x2),_0x3d0c62=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x1360e4/0x2);
0x0>_0xdd2933&&(_0xdd2933=0x0),0x0>_0x3d0c62&&(_0x3d0c62=0x0),ig['domHandler']['resizeOffset'](_0xbefe6,Math['floor'](_0x3686eb),Math['floor'](_0x1360e4),_0xdd2933,_0x3d0c62);

}
}
}else ig['domHandler']['resize'](_0xbefe6,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xbefe6,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xdd2933=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3d0c62=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xdd2933&&(_0xdd2933=0x0),0x0>_0x3d0c62&&(_0x3d0c62=0x0),ig['domHandler']['resizeOffset'](_0xbefe6,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xdd2933,_0x3d0c62));

}for(var _0x57f98c in this['adsToResize'])_0x1458f9=ig['domHandler']['getElementById']('#'+_0x57f98c),_0xbefe6=ig['domHandler']['getElementById']('#'+_0x57f98c+'-Box'),_0x3686eb=(window['innerWidth']-this['adsToResize'][_0x57f98c]['box-width'])/0x2+'px',_0xdd2933=(window['innerHeight']-this['adsToResize'][_0x57f98c]['box-height'])/0x2+'px',_0x1458f9&&ig['domHandler']['css'](_0x1458f9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xbefe6&&ig['domHandler']['css'](_0xbefe6,{
'left':_0x3686eb,'top':_0xdd2933
});
_0x1458f9=ig['domHandler']['getElementById']('#canvas'),_0xbefe6=ig['domHandler']['getOffsets'](_0x1458f9),_0x1458f9=_0xbefe6['left'],_0xbefe6=_0xbefe6['top'],_0x3686eb=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x57f98c in this['dynamicClickableEntityDivs']){
_0xdd2933=ig['domHandler']['getElementById']('#'+_0x57f98c);
if(ig['ua']['mobile']){
var _0x1360e4=this['dynamicClickableEntityDivs'][_0x57f98c]['entity_pos_x'],_0x30be4f=this['dynamicClickableEntityDivs'][_0x57f98c]['entity_pos_y'],_0x53afc2=this['dynamicClickableEntityDivs'][_0x57f98c]['width'],_0x3d0c62=this['dynamicClickableEntityDivs'][_0x57f98c]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x1360e4=Math['floor'](_0x1458f9+_0x1360e4*this['scaleRatioMultiplier']['x'])+'px',_0x30be4f=Math['floor'](_0xbefe6+_0x30be4f*this['scaleRatioMultiplier']['y'])+'px',_0x53afc2=Math['floor'](_0x53afc2*this['scaleRatioMultiplier']['x'])+'px',_0x3d0c62=Math['floor'](_0x3d0c62*this['scaleRatioMultiplier']['y'])+'px'):(_0x1360e4=Math['floor'](_0x1360e4*this['sizeRatio']['x'])+'px',_0x30be4f=Math['floor'](_0x30be4f*this['sizeRatio']['y'])+'px',_0x53afc2=Math['floor'](_0x53afc2*this['sizeRatio']['x'])+'px',_0x3d0c62=Math['floor'](_0x3d0c62*this['sizeRatio']['y'])+'px');

}else _0x1360e4=this['dynamicClickableEntityDivs'][_0x57f98c]['entity_pos_x'],_0x30be4f=this['dynamicClickableEntityDivs'][_0x57f98c]['entity_pos_y'],_0x53afc2=this['dynamicClickableEntityDivs'][_0x57f98c]['width'],_0x3d0c62=this['dynamicClickableEntityDivs'][_0x57f98c]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x1360e4=Math['floor'](_0x1360e4*this['sizeRatio']['x'])+'px',_0x30be4f=Math['floor'](_0x30be4f*this['sizeRatio']['y'])+'px',_0x53afc2=Math['floor'](_0x53afc2*this['sizeRatio']['x'])+'px',_0x3d0c62=Math['floor'](_0x3d0c62*this['sizeRatio']['y'])+'px'):(_0x1360e4=Math['floor'](_0x1458f9+_0x1360e4*this['scaleRatioMultiplier']['x'])+'px',_0x30be4f=Math['floor'](_0xbefe6+_0x30be4f*this['scaleRatioMultiplier']['y'])+'px',_0x53afc2=Math['floor'](_0x53afc2*this['scaleRatioMultiplier']['x'])+'px',_0x3d0c62=Math['floor'](_0x3d0c62*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0xdd2933,{
'float':'left','position':'absolute','left':_0x1360e4,'top':_0x30be4f,'width':_0x53afc2,'height':_0x3d0c62,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x57f98c]['font-size']&&ig['domHandler']['css'](_0xdd2933,{
'font-size':this['dynamicClickableEntityDivs'][_0x57f98c]['font-size']*_0x3686eb+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x293a83=!0x1,_0x293a83=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x543bcf=this['domHandler']['getElementById']('#orientate'),_0x41c1a2=this['domHandler']['getElementById']('#game');
_0x293a83?(this['domHandler']['show'](_0x543bcf),this['domHandler']['hide'](_0x41c1a2)):(this['domHandler']['show'](_0x41c1a2),this['domHandler']['hide'](_0x543bcf));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x154e74 in this['adsToResize']){
var _0x23d4ed=ig['domHandler']['getElementById']('#'+_0x154e74),_0x12181a=ig['domHandler']['getElementById']('#'+_0x154e74+'-Box'),_0x2724df=(window['innerWidth']-this['adsToResize'][_0x154e74]['box-width'])/0x2+'px',_0x4e816e=(window['innerHeight']-this['adsToResize'][_0x154e74]['box-height'])/0x2+'px';
_0x23d4ed&&ig['domHandler']['css'](_0x23d4ed,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x12181a&&ig['domHandler']['css'](_0x12181a,{
'left':_0x2724df,'top':_0x4e816e
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3e1f7a){
return _0x3e1f7a['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x4a3c23){
return _0x4a3c23['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x59fa92){
return _0x59fa92['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x3ad5ed){
window['scrollTo'](0x0,0x1),_0x3ad5ed['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x53d8c4=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x3c7199='ontouchstart'in document['documentElement'];
if(_0x53d8c4&&_0x3c7199){
var _0x4f11d4=_0x53d8c4=!0x1,_0x3ad431=0x0,_0x35d155=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x53d8c4=!0x0);

}catch(_0x103703){

}try{
if(_0x53d8c4)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x4153c9){

}_0x53d8c4=document['head']||document['body'],_0x3c7199=document['createElement']('style'),_0x3c7199['type']='text/css',_0x3c7199['styleSheet']?_0x3c7199['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x3c7199['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x53d8c4['appendChild'](_0x3c7199);
try{
addEventListener('test',null,{
get 'passive'(){
_0x4f11d4=!0x0;

}
});

}catch(_0x51b922){

}document['addEventListener']('touchstart',function(_0x5713e9){
0x1===_0x5713e9['touches']['length']&&(_0x3ad431=_0x5713e9['touches'][0x0]['clientY'],_0x35d155=0x0===window['pageYOffset']);

},!!_0x4f11d4&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x1ecc95){
var _0x5a0ce4;
if(_0x5a0ce4=_0x35d155){
_0x35d155=!0x1,_0x5a0ce4=_0x1ecc95['touches'][0x0]['clientY'];
var _0x35f037=_0x5a0ce4-_0x3ad431;
_0x5a0ce4=(_0x3ad431=_0x5a0ce4,0x0<_0x35f037);

}if(_0x5a0ce4)return _0x1ecc95['preventDefault']();

},!!_0x4f11d4&&{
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
},'run':function(_0xf198ff,_0xc8c5ad){
if(this['apiAvailable'][_0xf198ff])this['apiAvailable'][_0xf198ff](_0xc8c5ad);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x2d0e2f){
this['debug']&&console['log']('play\x20sound\x20',_0x2d0e2f);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x5ee8ef){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x5ee8ef?this['stayMuteFlag']=!0x0:_0x5ee8ef&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x501aab){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x501aab?this['stayMuteFlag']=!0x1:_0x501aab&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4f0529,_0x240991){
this['parent'](_0x4f0529,_0x240991);
for(var _0x27f008 in _0x4f0529)this['soundList'][_0x27f008]=_0x27f008,ig['music']['add'](_0x4f0529[_0x27f008]['path']+'.*',_0x27f008);
_0x240991&&_0x240991['loop']&&(ig['music']['loop']=_0x240991['loop']);

},'play':function(_0x20ae1d){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x20ae1d?ig['music']['play'](_0x20ae1d):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x621e76){
console['log']('impactmusic:',_0x621e76),ig['music']['volume']=0x0>_0x621e76?0x0:isNaN(_0x621e76)?0x1:0x1<_0x621e76?0x1:_0x621e76;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x41c532){
this['parent'](_0x41c532),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x406a80){
this['parent'](_0x406a80),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x38ae00,_0x243331){
this['parent'](_0x38ae00,_0x243331);
for(var _0x117cbc in _0x38ae00){
var _0x8c54ea=new ig['Sound'](_0x38ae00[_0x117cbc]['path']+'.*');
this['soundList'][_0x117cbc]=_0x8c54ea;

}
},'play':function(_0x1e382e){
this['stayMuteFlag']||('object'===typeof _0x1e382e?(console['log'](_0x1e382e+'\x20exists'),_0x1e382e['play']()):'string'===typeof _0x1e382e&&this['soundList'][_0x1e382e]['play']());

},'stop':function(_0x585d4a){
this['parent'](_0x585d4a),_0x585d4a['stop']();

},'volume':function(_0x53e4ac){
ig['soundManager']['volume']=0x0>_0x53e4ac?0x0:isNaN(_0x53e4ac)?0x1:0x1<_0x53e4ac?0x1:_0x53e4ac;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2099b0){
this['parent'](_0x2099b0),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x2305ef){
this['parent'](_0x2305ef),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x390d84,_0x2ac898){
this['parent'](_0x390d84,_0x2ac898);
for(var _0x5c40d7 in _0x390d84){
var _0x294596=_0x390d84[_0x5c40d7]['path'],_0x294596=new Howl({
'src':[_0x294596+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x294596+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':_0x390d84[_0x5c40d7]['loop']||!0x1
});
this['soundList'][_0x5c40d7]=_0x294596;

}
},'play':function(_0x1dd179){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1dd179?_0x1dd179['play']():'string'===typeof _0x1dd179&&this['soundList'][_0x1dd179]['play']());

},'stop':function(_0x46783c){
this['parent'](_0x46783c),'object'===typeof _0x46783c?_0x46783c['stop']():'string'===typeof _0x46783c&&this['soundList'][_0x46783c]['stop']();

},'volume':function(_0x891c33){
for(var _0x1717dd in this['soundList']){
if(0x0>_0x891c33){
this['soundList'][_0x1717dd]['volume'](0x0);
break;

}isNaN(_0x891c33)?this['soundList'][_0x1717dd]['volume'](0x1):0x1<_0x891c33?this['soundList'][_0x1717dd]['volume'](0x1):this['soundList'][_0x1717dd]['volume'](_0x891c33);

}
},'getVolume':function(){
for(var _0x3b49f3 in this['soundList'])return this['soundList'][_0x3b49f3]['volume']();

},'mute':function(_0x2da3bb){
this['parent'](_0x2da3bb),Howler['mute'](!0x0);

},'unmute':function(_0x5d5135){
this['parent'](_0x5d5135),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1c9a85,_0x1732d5){
this['parent'](_0x1c9a85,_0x1732d5);
for(var _0x3b0874 in _0x1c9a85){
var _0x18c06c=_0x1c9a85[_0x3b0874]['path'],_0x18c06c=new Howl({
'src':[_0x18c06c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x18c06c+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x3b0874]=_0x18c06c;

}
},'play':function(_0x4ffae5){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x4ffae5)this['bgmPlaying']=!0x0,_0x4ffae5['play']();
else{
if('string'===typeof _0x4ffae5)this['bgmPlaying']=!0x0,this['soundList'][_0x4ffae5]['play']();
else for(var _0x16349d in this['soundList']){
this['soundList'][_0x16349d]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x39a850){
this['parent'](_0x39a850);
if(this['bgmPlaying']){
for(var _0x3faadb in this['soundList'])this['soundList'][_0x3faadb]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1d5bfb){
console['log']('howler',_0x1d5bfb);
for(var _0x1c4752 in this['soundList']){
if(0x0>_0x1d5bfb){
this['soundList'][_0x1c4752]['volume'](0x0);
break;

}isNaN(_0x1d5bfb)?this['soundList'][_0x1c4752]['volume'](0x1):0x1<_0x1d5bfb?this['soundList'][_0x1c4752]['volume'](0x1):this['soundList'][_0x1c4752]['volume'](_0x1d5bfb);

}
},'getVolume':function(){
for(var _0x351819 in this['soundList'])return this['soundList'][_0x351819]['volume']();

},'mute':function(_0x5e3722){
this['parent'](_0x5e3722),Howler['mute'](!0x0);

},'unmute':function(_0x375599){
this['parent'](_0x375599),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x554dc6,_0xb737a9){
this['parent'](_0x554dc6,_0xb737a9);
for(var _0xa6c6f7 in _0x554dc6){
this['soundList'][_0xa6c6f7]=_0xa6c6f7;
var _0x2b5b70=_0x554dc6[_0xa6c6f7]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2b5b70+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2b5b70+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x554dc6[_0xa6c6f7]['startMp3'],'end':_0x554dc6[_0xa6c6f7]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1929c3){
console['log']('jukebox:',_0x1929c3),0x0>=_0x1929c3?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1929c3)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1929c3?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1929c3);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x275f58){
this['parent'](_0x275f58),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x23c400){
this['parent'](_0x23c400),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1a77cf){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x23bcb1){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x283127){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1a77cf));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1a77cf,this['initWebAudio'](_0x1a77cf));

},'initWebAudio':function(_0x512c8d){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x3beb8f='start',_0x1e0c7a='stop',_0x79f08e=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x79f08e['start']&&(_0x3beb8f='noteOn'),this['webaudio']['compatibility']['start']=_0x3beb8f,'function'!==typeof _0x79f08e['stop']&&(_0x1e0c7a='noteOff'),this['webaudio']['compatibility']['stop']=_0x1e0c7a;
for(var _0x34dafb in _0x512c8d){
this['soundList'][_0x34dafb]=_0x34dafb;
var _0x1e0c7a=_0x512c8d[_0x34dafb]['path'],_0x3beb8f=_0x1e0c7a+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x524413=_0x1e0c7a+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x524413=_0x3beb8f):(_0x1e0c7a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1e0c7a['indexOf']('safari')&&-0x1>=_0x1e0c7a['indexOf']('chrome')&&(_0x524413=_0x3beb8f),_0x1e0c7a['indexOf']('win64')&&(_0x524413=_0x3beb8f));
var _0x4ecd3d=new XMLHttpRequest();
_0x4ecd3d['open']('GET',_0x524413,!0x0),_0x4ecd3d['responseType']='arraybuffer',_0x4ecd3d['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4ecd3d['response'],function(_0x1d09af){
this['webaudio']['buffer']=_0x1d09af,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x524413+'\x22.');

});

}['bind'](this),_0x4ecd3d['send']();
if(0x4==_0x4ecd3d['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x48e611){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x512c8d));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x252f0f=function(){
var _0x53f08d=webaudio['context'],_0x1ecc71=_0x53f08d['createBuffer'](0x1,0x1,0x5622),_0x2febce=_0x53f08d['createBufferSource']();
_0x2febce['buffer']=_0x1ecc71,_0x2febce['connect'](_0x53f08d['destination']),'undefined'===typeof _0x2febce['start']?_0x2febce['noteOn'](0x0):_0x2febce['start'](0x0),setTimeout(function(){
(_0x2febce['playbackState']===_0x2febce['PLAYING_STATE']||_0x2febce['playbackState']===_0x2febce['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x252f0f,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x252f0f,!0x1);

}
},'initHTML5Audio':function(_0x249c34){
if(this['useHTML5Audio']&&this['audio']){
var _0x334088=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x334088['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x334088['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x334088['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x334088['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x334088['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x334088['canPlayType']('audio/x-m4a;
')||_0x334088['canPlayType']('audio/m4a;
')||_0x334088['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x334088['canPlayType']('audio/x-mp4;
')||_0x334088['canPlayType']('audio/mp4;
')||_0x334088['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x334088['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x18e0bf in _0x249c34){
this['soundList'][_0x18e0bf]=_0x18e0bf;
var _0x45faf2=_0x249c34[_0x18e0bf]['path'],_0x334088=_0x45faf2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x45faf2=_0x45faf2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x244152=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x244152=_0x334088:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x244152=_0x45faf2);
if(_0x244152){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x244152=_0x45faf2):(_0x249c34=navigator['userAgent']['toLowerCase'](),-0x1!=_0x249c34['indexOf']('safari')&&-0x1>=_0x249c34['indexOf']('chrome')&&(_0x244152=_0x45faf2)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x244152,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x244152,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x5159ff=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x5159ff,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5159ff,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x5bd537,_0x49524f){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x49524f&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1f3c0b='start',_0x536f43='stop',_0x6a42d1=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x6a42d1['start']&&(_0x1f3c0b='noteOn'),this['webaudio']['compatibility']['start']=_0x1f3c0b,'function'!==typeof _0x6a42d1['stop']&&(_0x536f43='noteOff'),this['webaudio']['compatibility']['stop']=_0x536f43,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x4ee57b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x5bd537||isNaN(_0x5bd537))_0x5bd537=0x0,this['pausedTime']&&(_0x5bd537=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x5bd537,this['webaudio']['buffer']['duration']-_0x5bd537),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x5bd537));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x5bd537);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0xb75939=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x5bd537)&&(_0x5bd537=0x0,this['pausedTime']&&(_0x5bd537=this['pausedTime'])),_0x1f3c0b=this['_duration']-_0x5bd537,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x3e6741=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x3e6741;

}this['play']();

}['bind'](this),0x3e8*_0x1f3c0b+this['playDelay']),0x4===_0xb75939['readyState']||!_0xb75939['readyState']&&navigator['isCocoonJS'])_0xb75939['readyState']=0x4,_0xb75939['currentTime']=_0x5bd537,_0xb75939['muted']=this['muteFlag']||_0xb75939['muted'],_0xb75939['volume']=this['_volume'],setTimeout(function(){
_0xb75939['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x5e163e=function(){
typeof('function'==this['play'])&&(this['play'](),_0xb75939['removeEventListener']('canplaythrough',_0x5e163e,!0x1));

}['bind'](this);
_0xb75939['addEventListener']('canplaythrough',_0x5e163e,!0x1);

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
var _0xd0d482=this['audio'];
0x4==_0xd0d482['readyState']&&(this['pausedTime']=_0xd0d482['currentTime'],_0xd0d482['currentTime']=0x0,_0xd0d482['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x467ac3){
if(isNaN(_0x467ac3)||null==_0x467ac3)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x467ac3,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x5d8514){
this['parent'](_0x5d8514),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3496cb){
this['parent'](_0x3496cb),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'bump':{
'path':'media/audio/sfx/bump'
},'coin':{
'path':'media/audio/sfx/coin'
},'click':{
'path':'media/audio/sfx/click'
},'popup':{
'path':'media/audio/sfx/popup'
},'counting':{
'path':'media/audio/sfx/counting'
},'startengine':{
'path':'media/audio/sfx/startengine'
},'engineloop':{
'path':'media/audio/sfx/engineloop','loop':!0x0
},'skid1':{
'path':'media/audio/sfx/skid1'
},'skid2':{
'path':'media/audio/sfx/skid2'
},'skid3':{
'path':'media/audio/sfx/skid3'
},'skid4':{
'path':'media/audio/sfx/skid4'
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

},'muteSFX':function(_0x1860b9){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x1860b9);

},'muteBGM':function(_0xf39f8a){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xf39f8a);

},'unmuteSFX':function(_0x19042b){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x19042b);

},'unmuteBGM':function(_0x42d264){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x42d264);

},'muteAll':function(_0x191a7e){
this['muteSFX'](_0x191a7e),this['muteBGM'](_0x191a7e);

},'unmuteAll':function(_0x4cfd42){
this['unlockWebAudio'](),this['unmuteSFX'](_0x4cfd42),this['unmuteBGM'](_0x4cfd42);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1d3ca6;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x351756=this['bgmPlayer']['jukeboxPlayer'];
if(_0x351756){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1d3ca6=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x1b773c=0.1;
ig['ua']['mobile']&&(_0x1b773c=0.115,ig['ua']['android']&&(_0x1b773c=0.45,_0x1d3ca6&&(_0x1b773c=0.3))),_0x351756['settings']['spritemap']['music']&&(_0x1d3ca6=_0x351756['settings']['spritemap']['music']['end']-_0x1b773c,_0x351756['getCurrentTime']()>=_0x1d3ca6&&(_0x1d3ca6=_0x351756['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x351756['play'](_0x1d3ca6,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b773c)):_0x351756['setCurrentTime'](_0x1d3ca6)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1d3ca6=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x1b773c=0.1,ig['ua']['mobile']&&(_0x1b773c=0.115,ig['ua']['android']&&(_0x1b773c=0.45,_0x1d3ca6&&(_0x1b773c=0.3))),_0x351756=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x351756=0.05),ig['music']['currentTrack']&&(_0x1d3ca6=ig['music']['currentTrack']['duration']-_0x1b773c,ig['music']['currentTrack']['currentTime']>=_0x1d3ca6&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x351756,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b773c)):ig['music']['currentTrack']['currentTime']=_0x351756)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.2','config':{
'muteOnBlur':!0x0,'pauseOnBlur':!0x0,'clearInputStateOnBlur':!0x0,'allowResumeWithoutFocus':{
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
!0x0===this['config']['clearInputStateOnBlur']&&'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),!0x0===this['config']['pauseOnBlur']&&'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['pauseGame']&&ig['game']['pauseGame'](),!0x0===this['config']['muteOnBlur']&&'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceMuteAll']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['resumeGame']&&ig['game']['resumeGame'](),'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceUnMuteAll']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x3a208f=null;
return this['browserPrefixes']['forEach'](function(_0x5b4a27){
if(this['getHiddenPropertyName'](_0x5b4a27)in document)return _0x3a208f=_0x5b4a27;

}['bind'](this)),_0x3a208f;

},'getHiddenPropertyName':function(_0x200f7a){
return _0x200f7a?_0x200f7a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x968d05){
return(_0x968d05?_0x968d05:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x56c3cc){
return _0x56c3cc?_0x56c3cc+'VisibilityState':'visibilityState';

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

},'focus':function(_0xf5a89d){
window['focus']&&_0xf5a89d&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x2c2f6d){
if(!this['hasView']()||'pause'===_0x2c2f6d['type']||'pageHide'===_0x2c2f6d['type']||'blur'===_0x2c2f6d['type']||'focusout'===_0x2c2f6d['type']){
if('blur'===_0x2c2f6d['type']||'focusout'===_0x2c2f6d['type']){
var _0x42ec01=_0x2c2f6d['path']||_0x2c2f6d['composedPath']&&_0x2c2f6d['composedPath']();
if(_0x42ec01&&0x2<_0x42ec01['length']||_0x2c2f6d['srcElement']&&('INPUT'===_0x2c2f6d['srcElement']['tagName']||'TEXTAREA'===_0x2c2f6d['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x2c2f6d);

}if('focus'===_0x2c2f6d['type']||'focusin'===_0x2c2f6d['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2c2f6d);

},'startDelayedEventHandler':function(_0x238db1){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x431188){
this['handleDelayedEvent'](_0x431188);

}['bind'](this,_0x238db1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x238db1):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x97f646){
this['handleDelayedEvent'](_0x97f646);

}['bind'](this,_0x238db1),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x238db1):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x4a27e3){
this['handleDelayedEvent'](_0x4a27e3);

}['bind'](this,_0x238db1),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x238db1);

},'onChange':function(_0x13ebb1){
this['startDelayedEventHandler'](_0x13ebb1);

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

},'isSet':function(_0x293170){
return null!==this['get'](_0x293170);

},'initUnset':function(_0x4ab0a1,_0xb3fc7c){
null===this['get'](_0x4ab0a1)&&this['set'](_0x4ab0a1,_0xb3fc7c);

},'get':function(_0x40081c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x40081c));

}catch(_0x34cf3c){
return window['localStorage']['getItem'](_0x40081c);

}
},'getInt':function(_0x30449c){
return~~this['get'](_0x30449c);

},'getFloat':function(_0x424ab5){
return parseFloat(this['get'](_0x424ab5));

},'getBool':function(_0x11b343){
return!!this['get'](_0x11b343);

},'key':function(_0x50c17c){
return this['isCapable']()?window['localStorage']['key'](_0x50c17c):null;

},'set':function(_0x369e52,_0x380913){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x369e52,JSON['stringify'](_0x380913));

}catch(_0x36ec74){
console['log'](_0x36ec74);

}
},'setHighest':function(_0x9256cf,_0x2f52ef){
_0x2f52ef>this['getFloat'](_0x9256cf)&&this['set'](_0x9256cf,_0x2f52ef);

},'remove':function(_0xc46a67){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xc46a67);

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
for(var _0x20e148 in this['bindings']){
this[_0x20e148]=_0x20e148;
for(var _0x3525c4=0x0;
_0x3525c4<this['bindings'][_0x20e148]['length'];
_0x3525c4++)ig['input']['bind'](this['bindings'][_0x20e148][_0x3525c4],_0x20e148);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x1fe662=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x1fe662/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x1fe662/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x10956e in this['bindings']){
this[_0x10956e]=_0x10956e;
for(var _0xa52b68=0x0;
_0xa52b68<this['bindings'][_0x10956e]['length'];
_0xa52b68++)ig['input']['bind'](this['bindings'][_0x10956e][_0xa52b68],_0x10956e);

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
var _0x3db077=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3db077&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x3db077;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5c6deb){
return'object'==typeof _0x5c6deb?_0x5c6deb['pressed']:0x1==_0x5c6deb;

},'buttonDown':function(_0xf08212){
if(_0xf08212=this['bindings'][_0xf08212])this['states'][_0xf08212]=!0x0,this['downLocks'][_0xf08212]||(this['presses'][_0xf08212]=!0x0,this['downLocks'][_0xf08212]=!0x0);

},'buttonUp':function(_0x23c366){
if((_0x23c366=this['bindings'][_0x23c366])&&this['downLocks'][_0x23c366]&&!this['upLocks'][_0x23c366])this['states'][_0x23c366]=!0x1,this['releases'][_0x23c366]=!0x0,this['upLocks'][_0x23c366]=!0x0;

},'clearPressed':function(){
for(var _0x159b9a in this['releases'])this['states'][_0x159b9a]=!0x1,this['downLocks'][_0x159b9a]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x128a7e,_0x456cb5){
this['bindings'][_0x128a7e]=_0x456cb5;

},'unbind':function(_0x3ed4ac){
this['releases'][this['bindings'][_0x3ed4ac]]=!0x0,this['bindings'][_0x3ed4ac]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x288012){
return this['states'][_0x288012];

},'pressed':function(_0x4ecbd4){
return this['presses'][_0x4ecbd4];

},'released':function(_0x3b929a){
return this['releases'][_0x3b929a];

},'clamp':function(_0x35fcb4,_0x793bf3,_0x127a3a){
return _0x35fcb4<_0x793bf3?_0x793bf3:_0x35fcb4>_0x127a3a?_0x127a3a:_0x35fcb4;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x22a58a in this['bindings']){
for(var _0x3ba640=!0x1,_0x4da59b=0x0;
_0x4da59b<this['list']['length'];
_0x4da59b++){
var _0x4b5ad3=this['list'][_0x4da59b];
if(_0x4b5ad3&&_0x4b5ad3['buttons']&&this['buttonPressed'](_0x4b5ad3['buttons'][_0x22a58a])){
_0x3ba640=!0x0;
break;

}
}_0x3ba640?this['buttonDown'](_0x22a58a):this['buttonUp'](_0x22a58a);

}for(_0x4da59b=0x0;
_0x4da59b<this['list']['length'];
_0x4da59b++)if((_0x4b5ad3=this['list'][_0x4da59b])&&_0x4b5ad3['axes']){
_0x22a58a=_0x4b5ad3['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3ba640=_0x4b5ad3['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4fae45=_0x4b5ad3['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4b5ad3=_0x4b5ad3['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x22a58a)?0x0:_0x22a58a,this['leftStick']['y']+=isNaN(_0x3ba640)?0x0:_0x3ba640,this['rightStick']['x']+=isNaN(_0x4fae45)?0x0:_0x4fae45,this['rightStick']['y']+=isNaN(_0x4b5ad3)?0x0:_0x4b5ad3;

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
for(var _0x9fcf17 in this['bindings'])for(var _0x1b7be2=0x0;
_0x1b7be2<this['bindings'][_0x9fcf17]['length'];
_0x1b7be2++)ig['gamepadInput']['bind'](this['bindings'][_0x9fcf17][_0x1b7be2],_0x9fcf17);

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
for(var _0x4cafaf=[],_0x3b1085=0x0;
_0x3b1085<ig['multitouchInput']['touches']['length'];
_0x3b1085++){
var _0x508eed=ig['multitouchInput']['touches'][_0x3b1085];
_0x4cafaf['push']({
'x':_0x508eed['x'],'y':_0x508eed['y']
});

}return _0x4cafaf;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4746f6){
if(ig['ua']['touchDevice']){
var _0x26df10=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x41e7c5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x26df10=ig['system']['scale']*(_0x26df10/ ig['system']['realWidth']),_0x41e7c5=ig['system']['scale']*(_0x41e7c5/ ig['system']['realHeight']);
if(_0x4746f6['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4746f6['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x22e70b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x22e70b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1cac9e=0x0;
_0x1cac9e<_0x4746f6['touches']['length'];
_0x1cac9e++){
var _0x1db7e0=_0x4746f6['touches'][_0x1cac9e];
_0x1db7e0&&this['touches']['push']({
'x':(_0x1db7e0['clientX']-_0x22e70b['left'])/_0x26df10,'y':(_0x1db7e0['clientY']-_0x22e70b['top'])/_0x41e7c5
});

}
}else this['windowMove'](_0x4746f6);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x567bd1){

}
},'touchdown':function(_0x314ea0){
var _0x546a67=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1af430=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x546a67=ig['system']['scale']*(_0x546a67/ ig['system']['realWidth']),_0x1af430=ig['system']['scale']*(_0x1af430/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x314ea0);
else{
if(ig['ua']['touchDevice']&&_0x314ea0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x314ea0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x23fea0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x23fea0=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2fe646=0x0;
_0x2fe646<_0x314ea0['touches']['length'];
_0x2fe646++){
var _0x3c611c=_0x314ea0['touches'][_0x2fe646];
_0x3c611c&&this['touches']['push']({
'x':(_0x3c611c['clientX']-_0x23fea0['left'])/_0x546a67,'y':(_0x3c611c['clientY']-_0x23fea0['top'])/_0x1af430
});

}
}
}
},'touchup':function(_0x303a25){
var _0x5ea6e2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x5ea6e2=ig['system']['scale']*(_0x5ea6e2/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x303a25);
else{
this['lastEventUp']=_0x303a25;
var _0x327124={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x327124=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x303a25=(_0x303a25['changedTouches'][0x0]['clientX']-_0x327124['left'])/_0x5ea6e2;
for(_0x5ea6e2=0x0;
_0x5ea6e2<this['touches']['length'];
_0x5ea6e2++)this['touches'][_0x5ea6e2]['x']>=_0x303a25-0x28&&this['touches'][_0x5ea6e2]['x']<=_0x303a25+0x28&&this['touches']['splice'](_0x5ea6e2,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2c5235){

}
},'windowKeyDown':function(_0x332d3){
var _0x124309=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5683b0=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x124309=ig['system']['scale']*(_0x124309/ ig['system']['realWidth']),_0x5683b0=ig['system']['scale']*(_0x5683b0/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5a33c5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5a33c5=ig['system']['canvas']['getBoundingClientRect']()),_0x332d3=_0x332d3['changedTouches']?_0x332d3['changedTouches']:[_0x332d3];
for(var _0x332a54=0x0;
_0x332a54<_0x332d3['length'];
++_0x332a54){
for(var _0x20c4f0=_0x332d3[_0x332a54],_0x1b24c6='undefined'!=typeof _0x20c4f0['identifier']?_0x20c4f0['identifier']:'undefined'!=typeof _0x20c4f0['pointerId']?_0x20c4f0['pointerId']:0x1,_0x110be4=(_0x20c4f0['clientX']-_0x5a33c5['left'])/_0x124309,_0x20c4f0=(_0x20c4f0['clientY']-_0x5a33c5['top'])/_0x5683b0,_0x3fa5a9=0x0;
_0x3fa5a9<this['touches']['length'];
++_0x3fa5a9)this['touches'][_0x3fa5a9]['identifier']==_0x1b24c6&&this['touches']['splice'](_0x3fa5a9,0x1);
this['touches']['push']({
'x':_0x110be4,'y':_0x20c4f0,'identifier':_0x1b24c6
});

}for(_0x124309=0x0;
_0x124309<this['touches']['length'];
_0x124309++);

}
},'windowKeyUp':function(_0x93f114){
_0x93f114='undefined'!=typeof _0x93f114['identifier']?_0x93f114['identifier']:'undefined'!=typeof _0x93f114['pointerId']?_0x93f114['pointerId']:0x1;
for(var _0xcfbcfe=0x0;
_0xcfbcfe<this['touches']['length'];
++_0xcfbcfe)this['touches'][_0xcfbcfe]['identifier']==_0x93f114&&this['touches']['splice'](_0xcfbcfe,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5b5049){

}
},'windowMove':function(_0x4fcdb9){
var _0x4637c5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1f325d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4637c5=ig['system']['scale']*(_0x4637c5/ ig['system']['realWidth']),_0x1f325d=ig['system']['scale']*(_0x1f325d/ ig['system']['realHeight']),_0x5eaab4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5eaab4=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x626d73='undefined'!=typeof _0x4fcdb9['identifier']?_0x4fcdb9['identifier']:'undefined'!=typeof _0x4fcdb9['pointerId']?_0x4fcdb9['pointerId']:0x1,_0x4f943b=0x0;
_0x4f943b<this['touches']['length'];
++_0x4f943b)if(this['touches'][_0x4f943b]['identifier']==_0x626d73){
var _0x30c8e3=(_0x4fcdb9['clientY']-_0x5eaab4['top'])/_0x1f325d;
this['touches'][_0x4f943b]['x']=(_0x4fcdb9['clientX']-_0x5eaab4['left'])/_0x4637c5,this['touches'][_0x4f943b]['y']=_0x30c8e3;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x314739){

}
},'clear':function(){
for(var _0x40d236=0x0;
_0x40d236<this['released']['length'];
++_0x40d236)this['released'][_0x40d236]&&(this['released']['splice'](_0x40d236,0x1),_0x40d236--);

},'pollMultitouch':function(_0x69b170){
!this['multitouchCapable']&&0x1<_0x69b170&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x3a7f1a,_0x256f07){
for(var _0x94b488=0x0;
_0x94b488<_0x256f07['length'];
_0x94b488++)for(var _0x4e41fe=0x0;
_0x4e41fe<_0x3a7f1a['length'];
_0x4e41fe++)_0x3a7f1a[_0x4e41fe]['identifier']===_0x256f07[_0x94b488]['identifier']&&(_0x3a7f1a['splice'](_0x4e41fe,0x1),_0x4e41fe--);

},'updateSizeProperties':function(){
var _0x52c68c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x352c5c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x52c68c/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x352c5c/ ig['system']['realHeight']);

},'upgrade':function(_0x5e2e49,_0x48961e,_0xee2537){
var _0x40488c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x40488c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x36bac3=(_0xee2537['clientX']-_0x40488c['left'])/this['scaleX'],_0x40488c=(_0xee2537['clientY']-_0x40488c['top'])/this['scaleY'],_0x4c7c6e=0x0;
_0x4c7c6e<_0x5e2e49['length'];
_0x4c7c6e++)if(void 0x0!==typeof _0x5e2e49[_0x4c7c6e]['identifier']&&void 0x0!==typeof _0xee2537['identifier']&&_0xee2537['identifier']===_0x5e2e49[_0x4c7c6e]['identifier']){
_0x5e2e49['splice'](_0x4c7c6e,0x1),_0x48961e['push']({
'identifier':_0xee2537['identifier'],'x':_0x36bac3,'y':_0x40488c
});
break;

}
},'updateArray':function(_0x32282c,_0x1403fb){
var _0x4cc3fa={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4cc3fa=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2e68f8=(_0x1403fb['clientX']-_0x4cc3fa['left'])/this['scaleX'],_0x4cc3fa=(_0x1403fb['clientY']-_0x4cc3fa['top'])/this['scaleY'],_0x231672=0x0;
_0x231672<_0x32282c['length'];
_0x231672++)if(void 0x0!==typeof _0x32282c[_0x231672]['identifier']&&void 0x0!==typeof _0x1403fb['identifier']&&_0x1403fb['identifier']===_0x32282c[_0x231672]['identifier']){
_0x32282c[_0x231672]['x']=_0x2e68f8,_0x32282c[_0x231672]['y']=_0x4cc3fa;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x3e78f4,_0x34c711){
null===this['get'](_0x3e78f4)&&this['set'](_0x3e78f4,_0x34c711);

},'set':function(_0x705e39,_0x1cfa5f){
this['tempData'][_0x705e39]=JSON['stringify'](_0x1cfa5f);

},'setHighest':function(_0x5dbb63,_0x3e5294){
_0x3e5294>this['getFloat'](_0x5dbb63)&&this['set'](_0x5dbb63,_0x3e5294);

},'get':function(_0x288e84){
return'undefined'==typeof this['tempData'][_0x288e84]?null:JSON['parse'](this['tempData'][_0x288e84]);

},'getInt':function(_0x34c20f){
return~~this['get'](_0x34c20f);

},'getFloat':function(_0x387749){
return parseFloat(this['get'](_0x387749));

},'getBool':function(_0xb8a17e){
return!!this['get'](_0xb8a17e);

},'isSet':function(_0x1d36d4){
return null!==this['get'](_0x1d36d4);

},'remove':function(_0x212cac){
delete this['tempData'][_0x212cac];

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

}catch(_0x1bfee7){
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

},'press':function(_0x230b8e){
return ig['input']['pressed'](_0x230b8e)||this['gamepad']&&this['gamepad']['press'](_0x230b8e)?!0x0:!0x1;

},'held':function(_0x5a7d13){
return ig['input']['state'](_0x5a7d13)||this['gamepad']&&this['gamepad']['state'](_0x5a7d13)?!0x0:!0x1;

},'release':function(_0x90c3ef){
return ig['input']['released'](_0x90c3ef)||this['gamepad']&&this['gamepad']['released'](_0x90c3ef)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0xa01f65,_0x5ef056,_0x501009,_0x10ec2f,_0x1ebfb1){
return _0xa01f65['x']>_0x5ef056+_0x10ec2f||_0xa01f65['x']<_0x5ef056||_0xa01f65['y']>_0x501009+_0x1ebfb1||_0xa01f65['y']<_0x501009?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0xc57216){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x48d43e){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x48d43e):null;

},'storageGet':function(_0x5ba11e){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x5ba11e):null;

},'storageSet':function(_0x4285ee,_0x396079){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x4285ee,_0x396079):null;

},'assert':function(_0x2f7503,_0x45755e,_0x29b1cc){
if(_0x45755e!==_0x29b1cc)throw'actualValue:'+_0x45755e+'\x20not\x20equal\x20to\x20testValue:'+_0x29b1cc+'\x20at\x20'+_0x2f7503;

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
var _0x2410f8=this['storage']['get'](this['storageName']);
if(null===_0x2410f8||'undefined'===typeof _0x2410f8)_0x2410f8=this['initData']();
for(var _0x307f91 in _0x2410f8)this['sessionData'][_0x307f91]=_0x2410f8[_0x307f91];
this['storage']['set'](this['storageName'],_0x2410f8);

},ig['Game']['prototype']['saveAll']=function(){
var _0x370cf8=this['storage']['get'](this['storageName']),_0x5b6aa8;
for(_0x5b6aa8 in _0x370cf8)_0x370cf8[_0x5b6aa8]=this['sessionData'][_0x5b6aa8];
this['storage']['set'](this['storageName'],_0x370cf8);

},ig['Game']['prototype']['load']=function(_0x4dd89d){
return this['storage']['get'](this['storageName'])[_0x4dd89d];

},ig['Game']['prototype']['save']=function(_0x3780bb,_0x56f4e7){
var _0x317eed=this['storage']['get'](this['storageName']);
_0x317eed[_0x3780bb]=_0x56f4e7,this['storage']['set'](this['storageName'],_0x317eed);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'logo':new ig['Image']('media/graphics/sprites/ui/title.png'),'loadingBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'loadingBg':new ig['Image']('media/graphics/loading/loading-bar-bg.png'),'init':function(_0x581e58,_0x448989){
this['parent'](_0x581e58,_0x448989),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x57fb0c){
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
\x20font-family:\x20montserrat;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x3b7804){
console['log'](_0x3b7804);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x57fb0c&&_0x57fb0c();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,0x1<this['_drawStatus']&&(this['_drawStatus']=0x1),ig['system']['context']['fillStyle']='#686868',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0xd7e12f,_0x42f953,_0x167a42,_0x8a660c,_0x6d61ef=0x1;
ig['system']['width']>this['bg']['width']?_0x6d61ef=ig['system']['width']/this['bg']['width']:ig['system']['height']>this['bg']['height']&&(_0x6d61ef=ig['system']['height']/this['bg']['height']),_0xd7e12f=this['bg']['width']*_0x6d61ef,_0x42f953=this['bg']['height']*_0x6d61ef,_0x167a42=ig['system']['width']-_0xd7e12f+(ig['system']['width']+0x190*_0x6d61ef<_0xd7e12f?0x190*_0x6d61ef:0x0),_0x8a660c=ig['system']['height']-_0x42f953,1.1<ig['responsive']['scaleY']&&(_0x167a42=-(0x226*_0x6d61ef)),ig['packer']?this['bg']['drawImage'](_0x167a42,_0x8a660c,_0xd7e12f,_0x42f953):ig['system']['context']['drawImage'](this['bg']['data'],_0x167a42,_0x8a660c,_0xd7e12f,_0x42f953),this['logo']['draw'](ig['system']['width']/0x2-this['logo']['width']/0x2,0xfa),_0x167a42=ig['system']['width']/0x2-this['loadingBg']['width']/0x2,_0x8a660c=ig['system']['height']/0x2+0x15e,this['loadingBg']['draw'](_0x167a42,_0x8a660c),_0xd7e12f=this['_drawStatus']*this['loadingBar']['width'],_0x42f953=this['loadingBar']['height'],_0x167a42=ig['system']['width']/0x2-this['loadingBar']['width']/0x2,_0x8a660c+=this['loadingBg']['height']/0x2-_0x42f953/0x2,this['loadingBar']['drawImage'](_0x167a42,_0x8a660c,_0xd7e12f,_0x42f953),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x28b7c9=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x28b7c9['save'](),_0x28b7c9['textBaseline']='bottom',_0x28b7c9['textAlign']='left',_0x28b7c9['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x28b7c9['fillStyle']=fillStyle||'#000',_0x28b7c9['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x28b7c9['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x53e547){
for(var _0xad98c=0x0;
_0xad98c<this['length'];
++_0xad98c)if(this[_0xad98c]===_0x53e547)return _0xad98c;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x27842e=[],_0x4b3def=0x0;
_0x4b3def<this['tweens']['length'];
_0x4b3def++)this['tweens'][_0x4b3def]['update'](),this['tweens'][_0x4b3def]['complete']||_0x27842e['push'](this['tweens'][_0x4b3def]);
this['tweens']=_0x27842e;

}
},ig['Entity']['prototype']['tween']=function(_0x3d04e2,_0x2d7c3e,_0x2a32b2){
return _0x3d04e2=new ig['Tween'](this,_0x3d04e2,_0x2d7c3e,_0x2a32b2),this['tweens']['push'](_0x3d04e2),_0x3d04e2;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x204b52=0x0;
_0x204b52<this['tweens']['length'];
_0x204b52++)this['tweens'][_0x204b52]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x1180ea=0x0;
_0x1180ea<this['tweens']['length'];
_0x1180ea++)this['tweens'][_0x1180ea]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x12b402){
for(var _0x2fb572=0x0;
_0x2fb572<this['tweens']['length'];
_0x2fb572++)this['tweens'][_0x2fb572]['stop'](_0x12b402);

},ig['Tween']=function(_0x189c4d,_0x308309,_0x4f14a8,_0x4a0fac){
var _0x52b6f6={

},_0x5230db={

},_0x37720f={

},_0x393202=0x0,_0x27eee4=!0x1,_0x4f4d16=!0x1,_0x3af9f4=!0x1;
this['duration']=_0x4f14a8,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onAfterDelay']=null,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x4a0fac),this['loopNum']=this['loopCount'],this['chain']=function(_0x2cc5eb){
return _0x3af9f4=_0x2cc5eb,this;

},this['initEnd']=function(_0x40ee80,_0x393195,_0x2c5c69){
if('object'!==typeof _0x393195[_0x40ee80])_0x2c5c69[_0x40ee80]=_0x393195[_0x40ee80];
else{
for(subprop in _0x393195[_0x40ee80])_0x2c5c69[_0x40ee80]||(_0x2c5c69[_0x40ee80]={

}),this['initEnd'](subprop,_0x393195[_0x40ee80],_0x2c5c69[_0x40ee80]);

}
},this['initStart']=function(_0x51284b,_0x113b82,_0x4e5fa6,_0xe66933){
if('object'!==typeof _0x4e5fa6[_0x51284b])'undefined'!==typeof _0x113b82[_0x51284b]&&(_0xe66933[_0x51284b]=_0x4e5fa6[_0x51284b]);
else{
for(subprop in _0x4e5fa6[_0x51284b])_0xe66933[_0x51284b]||(_0xe66933[_0x51284b]={

}),'undefined'!==typeof _0x113b82[_0x51284b]&&this['initStart'](subprop,_0x113b82[_0x51284b],_0x4e5fa6[_0x51284b],_0xe66933[_0x51284b]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x393202=0x0,-0x1==_0x189c4d['tweens']['indexOf'](this)&&_0x189c4d['tweens']['push'](this),_0x4f4d16=!0x0,_0x27eee4=new ig['Timer']();
for(var _0x3eac9c in _0x308309)this['initEnd'](_0x3eac9c,_0x308309,_0x5230db);
for(_0x3eac9c in _0x5230db)this['initStart'](_0x3eac9c,_0x5230db,_0x189c4d,_0x52b6f6),this['initDelta'](_0x3eac9c,_0x37720f,_0x189c4d,_0x5230db);
return this;

},this['initDelta']=function(_0x154931,_0x494731,_0x24c154,_0x1194fd){
if('object'!==typeof _0x1194fd[_0x154931])_0x494731[_0x154931]=_0x1194fd[_0x154931]-_0x24c154[_0x154931];
else{
for(subprop in _0x1194fd[_0x154931])_0x494731[_0x154931]||(_0x494731[_0x154931]={

}),this['initDelta'](subprop,_0x494731[_0x154931],_0x24c154[_0x154931],_0x1194fd[_0x154931]);

}
},this['propUpdate']=function(_0x488bd4,_0x224cef,_0x44aac9,_0x8685c7,_0x13a3e6){
if('object'!==typeof _0x44aac9[_0x488bd4])_0x224cef[_0x488bd4]='undefined'!=typeof _0x44aac9[_0x488bd4]?_0x44aac9[_0x488bd4]+_0x8685c7[_0x488bd4]*_0x13a3e6:_0x224cef[_0x488bd4];
else{
for(subprop in _0x44aac9[_0x488bd4])this['propUpdate'](subprop,_0x224cef[_0x488bd4],_0x44aac9[_0x488bd4],_0x8685c7[_0x488bd4],_0x13a3e6);

}
},this['propSet']=function(_0x190b68,_0x4a0021,_0x5a357b){
if('object'!==typeof _0x4a0021[_0x190b68])_0x5a357b[_0x190b68]=_0x4a0021[_0x190b68];
else{
for(subprop in _0x4a0021[_0x190b68])_0x5a357b[_0x190b68]||(_0x5a357b[_0x190b68]={

}),this['propSet'](subprop,_0x4a0021[_0x190b68],_0x5a357b[_0x190b68]);

}
},this['update']=function(){
if(!_0x4f4d16)return!0x1;
if(this['delay']){
if(_0x27eee4['delta']()<this['delay'])return;
this['delay']=0x0,_0x27eee4['reset']();
if(this['onAfterDelay']instanceof Function)this['onAfterDelay']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3e29b1=(_0x27eee4['delta']()+_0x393202)/this['duration'],_0x3e29b1=0x1<_0x3e29b1?0x1:_0x3e29b1,_0x1aa7f3=this['easing'](_0x3e29b1);
for(property in _0x37720f)this['propUpdate'](property,_0x189c4d,_0x52b6f6,_0x37720f,_0x1aa7f3);
if(this['onUpdate']instanceof Function)this['onUpdate']();
if(0x1<=_0x3e29b1){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete']instanceof Function)this['onComplete']();
return _0x3af9f4&&_0x3af9f4['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x52b6f6)this['propSet'](property,_0x52b6f6,_0x189c4d);
_0x393202=0x0,_0x27eee4['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3e29b1={

},_0x1aa7f3={

},ig['merge'](_0x3e29b1,_0x5230db),ig['merge'](_0x1aa7f3,_0x52b6f6),ig['merge'](_0x52b6f6,_0x3e29b1),ig['merge'](_0x5230db,_0x1aa7f3);
for(property in _0x5230db)this['initDelta'](property,_0x37720f,_0x189c4d,_0x5230db);
_0x393202=0x0,_0x27eee4['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x27eee4&&_0x27eee4['delta']&&(_0x393202+=_0x27eee4['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x27eee4&&_0x27eee4['reset']&&_0x27eee4['reset']();

},this['stop']=function(_0x1633d){
_0x1633d&&(this['loop']=this['complete']=this['paused']=!0x1,_0x393202+=_0x4f14a8,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x108a82){
return _0x108a82;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1b771c){
return _0x1b771c*_0x1b771c;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x332586){
return-_0x332586*(_0x332586-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1ec6ca){
return 0x1>(_0x1ec6ca*=0x2)?0.5*_0x1ec6ca*_0x1ec6ca:-0.5*(--_0x1ec6ca*(_0x1ec6ca-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x36ea85){
return _0x36ea85*_0x36ea85*_0x36ea85;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x31ba9a){
return--_0x31ba9a*_0x31ba9a*_0x31ba9a+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x5f46c9){
return 0x1>(_0x5f46c9*=0x2)?0.5*_0x5f46c9*_0x5f46c9*_0x5f46c9:0.5*((_0x5f46c9-=0x2)*_0x5f46c9*_0x5f46c9+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x6c451b){
return _0x6c451b*_0x6c451b*_0x6c451b*_0x6c451b;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x3c37bd){
return-(--_0x3c37bd*_0x3c37bd*_0x3c37bd*_0x3c37bd-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5a8a06){
return 0x1>(_0x5a8a06*=0x2)?0.5*_0x5a8a06*_0x5a8a06*_0x5a8a06*_0x5a8a06:-0.5*((_0x5a8a06-=0x2)*_0x5a8a06*_0x5a8a06*_0x5a8a06-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1d812c){
return _0x1d812c*_0x1d812c*_0x1d812c*_0x1d812c*_0x1d812c;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x394189){
return(_0x394189-=0x1)*_0x394189*_0x394189*_0x394189*_0x394189+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x4507fd){
return 0x1>(_0x4507fd*=0x2)?0.5*_0x4507fd*_0x4507fd*_0x4507fd*_0x4507fd*_0x4507fd:0.5*((_0x4507fd-=0x2)*_0x4507fd*_0x4507fd*_0x4507fd*_0x4507fd+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x489770){
return-Math['cos'](_0x489770*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x346147){
return Math['sin'](_0x346147*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x536027){
return-0.5*(Math['cos'](Math['PI']*_0x536027)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x1811b1){
return 0x0==_0x1811b1?0x0:Math['pow'](0x2,0xa*(_0x1811b1-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x136acd){
return 0x1==_0x136acd?0x1:-Math['pow'](0x2,-0xa*_0x136acd)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x1287bb){
return 0x0==_0x1287bb?0x0:0x1==_0x1287bb?0x1:0x1>(_0x1287bb*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x1287bb-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x1287bb-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1060e6){
return-(Math['sqrt'](0x1-_0x1060e6*_0x1060e6)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x4b08b4){
return Math['sqrt'](0x1- --_0x4b08b4*_0x4b08b4);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x50781c){
return 0x1>(_0x50781c/=0.5)?-0.5*(Math['sqrt'](0x1-_0x50781c*_0x50781c)-0x1):0.5*(Math['sqrt'](0x1-(_0x50781c-=0x2)*_0x50781c)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3f04ba){
var _0x1cb911,_0x6c0cc3=0.1,_0x52b6b4=0.4;
if(0x0==_0x3f04ba)return 0x0;
if(0x1==_0x3f04ba)return 0x1;
return _0x52b6b4||(_0x52b6b4=0.3),!_0x6c0cc3||0x1>_0x6c0cc3?(_0x6c0cc3=0x1,_0x1cb911=_0x52b6b4/0x4):_0x1cb911=_0x52b6b4/(0x2*Math['PI'])*Math['asin'](0x1/_0x6c0cc3),-(_0x6c0cc3*Math['pow'](0x2,0xa*(_0x3f04ba-=0x1))*Math['sin'](0x2*(_0x3f04ba-_0x1cb911)*Math['PI']/_0x52b6b4));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x50b394){
var _0x354245,_0x2ecfc1=0.1,_0x41e407=0.4;
if(0x0==_0x50b394)return 0x0;
if(0x1==_0x50b394)return 0x1;
return _0x41e407||(_0x41e407=0.3),!_0x2ecfc1||0x1>_0x2ecfc1?(_0x2ecfc1=0x1,_0x354245=_0x41e407/0x4):_0x354245=_0x41e407/(0x2*Math['PI'])*Math['asin'](0x1/_0x2ecfc1),_0x2ecfc1*Math['pow'](0x2,-0xa*_0x50b394)*Math['sin'](0x2*(_0x50b394-_0x354245)*Math['PI']/_0x41e407)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0xe8db47){
var _0x3a96e8,_0x3799d0=0.1,_0x5723d0=0.4;
if(0x0==_0xe8db47)return 0x0;
if(0x1==_0xe8db47)return 0x1;
return _0x5723d0||(_0x5723d0=0.3),!_0x3799d0||0x1>_0x3799d0?(_0x3799d0=0x1,_0x3a96e8=_0x5723d0/0x4):_0x3a96e8=_0x5723d0/(0x2*Math['PI'])*Math['asin'](0x1/_0x3799d0),0x1>(_0xe8db47*=0x2)?-0.5*_0x3799d0*Math['pow'](0x2,0xa*(_0xe8db47-=0x1))*Math['sin'](0x2*(_0xe8db47-_0x3a96e8)*Math['PI']/_0x5723d0):0.5*_0x3799d0*Math['pow'](0x2,-0xa*(_0xe8db47-=0x1))*Math['sin'](0x2*(_0xe8db47-_0x3a96e8)*Math['PI']/_0x5723d0)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x27e3e6){
return _0x27e3e6*_0x27e3e6*(2.70158*_0x27e3e6-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2977ff){
return(_0x2977ff-=0x1)*_0x2977ff*(2.70158*_0x2977ff+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x481756){
return 0x1>(_0x481756*=0x2)?0.5*_0x481756*_0x481756*(3.5949095*_0x481756-2.5949095):0.5*((_0x481756-=0x2)*_0x481756*(3.5949095*_0x481756+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x1b5919){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x1b5919);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x50048c){
return(_0x50048c/=0x1)<0x1/2.75?7.5625*_0x50048c*_0x50048c:_0x50048c<0x2/2.75?7.5625*(_0x50048c-=1.5/2.75)*_0x50048c+0.75:_0x50048c<2.5/2.75?7.5625*(_0x50048c-=2.25/2.75)*_0x50048c+0.9375:7.5625*(_0x50048c-=2.625/2.75)*_0x50048c+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1cfb2f){
return 0.5>_0x1cfb2f?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1cfb2f):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1cfb2f-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x3f68fc,_0x3591e1){
var _0x403f42=_0x3f68fc['length']-0x1,_0x12c194=_0x403f42*_0x3591e1,_0x31e04d=Math['floor'](_0x12c194),_0x23c8f2=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x3591e1?_0x23c8f2(_0x3f68fc[0x0],_0x3f68fc[0x1],_0x12c194):0x1<_0x3591e1?_0x23c8f2(_0x3f68fc[_0x403f42],_0x3f68fc[_0x403f42-0x1],_0x403f42-_0x12c194):_0x23c8f2(_0x3f68fc[_0x31e04d],_0x3f68fc[_0x31e04d+0x1>_0x403f42?_0x403f42:_0x31e04d+0x1],_0x12c194-_0x31e04d);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x4a341e){
this['standing']=!0x1,_0x4a341e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4a341e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4a341e['collision']['slope']){
var _0x2dcca2=_0x4a341e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2276bc=this['vel']['x']*_0x2dcca2['nx']+this['vel']['y']*_0x2dcca2['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2dcca2['nx']*_0x2276bc)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x2dcca2['ny']*_0x2276bc)*this['bounciness'];

}else _0x2276bc=(this['vel']['x']*_0x2dcca2['x']+this['vel']['y']*_0x2dcca2['y'])/(_0x2dcca2['x']*_0x2dcca2['x']+_0x2dcca2['y']*_0x2dcca2['y']),this['vel']['x']=_0x2dcca2['x']*_0x2276bc,this['vel']['y']=_0x2dcca2['y']*_0x2276bc,_0x2dcca2=Math['atan2'](_0x2dcca2['x'],_0x2dcca2['y']),_0x2dcca2>this['slopeStanding']['min']&&_0x2dcca2<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x4a341e['pos']['x'],this['pos']['y']=_0x4a341e['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xa59d82){
for(var _0x2071a3=0x0;
_0x2071a3<this['length'];
++_0x2071a3)if(this[_0x2071a3]===_0xa59d82)return _0x2071a3;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x4447e7){
this['_tweens']['push'](_0x4447e7);

},'remove':function(_0x35eaa9){
_0x35eaa9=this['_tweens']['indexOf'](_0x35eaa9),-0x1!==_0x35eaa9&&this['_tweens']['splice'](_0x35eaa9,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x3e672c=0x0,_0x5c34e4=null;
_0x3e672c<this['_tweens']['length'];
)_0x5c34e4=this['_tweens'][_0x3e672c],_0x5c34e4['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x5c34e4),_0x5c34e4['pause']()),_0x3e672c++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x552fef=0x0;
_0x552fef<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x552fef]['resume'](),_0x552fef++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x3c7b91,_0x26a521){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x36c255=0x0;
for(_0x3c7b91=void 0x0!==_0x3c7b91?_0x3c7b91:ig['game']['tweens']['now']();
_0x36c255<this['_tweens']['length'];
)this['_tweens'][_0x36c255]['update'](_0x3c7b91)||_0x26a521?_0x36c255++:this['_tweens']['splice'](_0x36c255,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x558899){
this['_object']=_0x558899;

},'to':function(_0x472135,_0x5eeb42){
return this['_valuesEnd']=_0x472135,void 0x0!==_0x5eeb42&&(this['_duration']=_0x5eeb42),this;

},'start':function(_0x319aba){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x319aba?_0x319aba:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x1398a7 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x1398a7]instanceof Array){
if(0x0===this['_valuesEnd'][_0x1398a7]['length'])continue;
this['_valuesEnd'][_0x1398a7]=[this['_object'][_0x1398a7]]['concat'](this['_valuesEnd'][_0x1398a7]);

}void 0x0!==this['_object'][_0x1398a7]&&(this['_valuesStart'][_0x1398a7]=this['_object'][_0x1398a7],!0x1===this['_valuesStart'][_0x1398a7]instanceof Array&&(this['_valuesStart'][_0x1398a7]*=0x1),this['_valuesStartRepeat'][_0x1398a7]=this['_valuesStart'][_0x1398a7]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x111f42=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x111f42,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x32af65=0x0,_0x2e1869=this['_chainedTweens']['length'];
_0x32af65<_0x2e1869;
_0x32af65++)this['_chainedTweens'][_0x32af65]['stop']();

},'delay':function(_0x50b0c1){
return this['_delayTime']=_0x50b0c1,this;

},'repeat':function(_0x1b79fe){
return this['_repeat']=_0x1b79fe,this;

},'repeatDelay':function(_0xbd20e6){
return this['_repeatDelayTime']=_0xbd20e6,this;

},'yoyo':function(_0x530c57){
return this['_yoyo']=_0x530c57,this;

},'easing':function(_0x15517d){
return this['_easingFunction']=_0x15517d,this;

},'interpolation':function(_0x5dfe41){
return this['_interpolationFunction']=_0x5dfe41,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x11ea1b){
return this['_onStartCallback']=_0x11ea1b,this;

},'onUpdate':function(_0x3b470e){
return this['_onUpdateCallback']=_0x3b470e,this;

},'onComplete':function(_0x3501dd){
return this['_onCompleteCallback']=_0x3501dd,this;

},'onStop':function(_0x3626ef){
return this['_onStopCallback']=_0x3626ef,this;

},'onPause':function(_0x3a1fa8){
return this['_onPauseCallback']=_0x3a1fa8,this;

},'onResume':function(_0x5dc341){
return this['_onResumeCallback']=_0x5dc341,this;

},'update':function(_0x6d2f4f){
var _0x43c222,_0x3499fb,_0xc5286b;
if(_0x6d2f4f<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x3499fb=(_0x6d2f4f-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x3499fb=0x1<_0x3499fb?0x1:_0x3499fb,_0xc5286b=this['_easingFunction'](_0x3499fb);
for(_0x43c222 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x43c222]){
var _0x3dcfdc=this['_valuesStart'][_0x43c222]||0x0,_0x5f08a8=this['_valuesEnd'][_0x43c222];
_0x5f08a8 instanceof Array?this['_object'][_0x43c222]=this['_interpolationFunction'](_0x5f08a8,_0xc5286b):('string'===typeof _0x5f08a8&&(_0x5f08a8='+'===_0x5f08a8['charAt'](0x0)||'-'===_0x5f08a8['charAt'](0x0)?_0x3dcfdc+parseFloat(_0x5f08a8):parseFloat(_0x5f08a8)),'number'===typeof _0x5f08a8&&(this['_object'][_0x43c222]=_0x3dcfdc+(_0x5f08a8-_0x3dcfdc)*_0xc5286b));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0xc5286b);
if(0x1===_0x3499fb){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x43c222 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x43c222]&&(this['_valuesStartRepeat'][_0x43c222]=_valuesStartRepeat[_0x43c222]+parseFloat(_valuesEnd[_0x43c222])),this['_yoyo']&&(_0x3499fb=this['_valuesStartRepeat'][_0x43c222],this['_valuesStartRepeat'][_0x43c222]=this['_valuesEnd'][_0x43c222],this['_valuesEnd'][_0x43c222]=_0x3499fb),this['_valuesStart'][_0x43c222]=this['_valuesStartRepeat'][_0x43c222];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x6d2f4f+this['_repeatDelayTime']:_0x6d2f4f+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x6d2f4f=0x0;
for(_0x43c222=this['_chainedTweens']['length'];
_0x6d2f4f<_0x43c222;
_0x6d2f4f++)this['_chainedTweens'][_0x6d2f4f]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x501dac=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x27da75,_0x1c6bdd){
var _0x2fa689=_0x27da75['length']-0x1,_0x3d45e6=_0x2fa689*_0x1c6bdd,_0x364aae=Math['floor'](_0x3d45e6),_0x3d4662=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x1c6bdd?_0x3d4662(_0x27da75[0x0],_0x27da75[0x1],_0x3d45e6):0x1<_0x1c6bdd?_0x3d4662(_0x27da75[_0x2fa689],_0x27da75[_0x2fa689-0x1],_0x2fa689-_0x3d45e6):_0x3d4662(_0x27da75[_0x364aae],_0x27da75[_0x364aae+0x1>_0x2fa689?_0x2fa689:_0x364aae+0x1],_0x3d45e6-_0x364aae);

},'Bezier':function(_0x1936ec,_0x2371dd){
for(var _0x1ec761=0x0,_0x476368=_0x1936ec['length']-0x1,_0xb64e98=Math['pow'],_0x56da20=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x1d4da4=0x0;
_0x1d4da4<=_0x476368;
_0x1d4da4++)_0x1ec761+=_0xb64e98(0x1-_0x2371dd,_0x476368-_0x1d4da4)*_0xb64e98(_0x2371dd,_0x1d4da4)*_0x1936ec[_0x1d4da4]*_0x56da20(_0x476368,_0x1d4da4);
return _0x1ec761;

},'CatmullRom':function(_0x4d0fe7,_0x21bc80){
var _0x3d61c8=_0x4d0fe7['length']-0x1,_0x38d05f=_0x3d61c8*_0x21bc80,_0x157bcf=Math['floor'](_0x38d05f),_0x462ac5=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x4d0fe7[0x0]===_0x4d0fe7[_0x3d61c8]?(0x0>_0x21bc80&&(_0x157bcf=Math['floor'](_0x38d05f=_0x3d61c8*(0x1+_0x21bc80))),_0x462ac5(_0x4d0fe7[(_0x157bcf-0x1+_0x3d61c8)%_0x3d61c8],_0x4d0fe7[_0x157bcf],_0x4d0fe7[(_0x157bcf+0x1)%_0x3d61c8],_0x4d0fe7[(_0x157bcf+0x2)%_0x3d61c8],_0x38d05f-_0x157bcf)):0x0>_0x21bc80?_0x4d0fe7[0x0]-(_0x462ac5(_0x4d0fe7[0x0],_0x4d0fe7[0x0],_0x4d0fe7[0x1],_0x4d0fe7[0x1],-_0x38d05f)-_0x4d0fe7[0x0]):0x1<_0x21bc80?_0x4d0fe7[_0x3d61c8]-(_0x462ac5(_0x4d0fe7[_0x3d61c8],_0x4d0fe7[_0x3d61c8],_0x4d0fe7[_0x3d61c8-0x1],_0x4d0fe7[_0x3d61c8-0x1],_0x38d05f-_0x3d61c8)-_0x4d0fe7[_0x3d61c8]):_0x462ac5(_0x4d0fe7[_0x157bcf?_0x157bcf-0x1:0x0],_0x4d0fe7[_0x157bcf],_0x4d0fe7[_0x3d61c8<_0x157bcf+0x1?_0x3d61c8:_0x157bcf+0x1],_0x4d0fe7[_0x3d61c8<_0x157bcf+0x2?_0x3d61c8:_0x157bcf+0x2],_0x38d05f-_0x157bcf);

},'Utils':{
'Linear':function(_0xf40581,_0x2bd187,_0x2aed55){
return(_0x2bd187-_0xf40581)*_0x2aed55+_0xf40581;

},'Bernstein':function(_0x1f5277,_0x4fc22c){
var _0x55197c=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x55197c(_0x1f5277)/_0x55197c(_0x4fc22c)/_0x55197c(_0x1f5277-_0x4fc22c);

},'Factorial':function(_0x4b34f8){
var _0x51cf46=0x1;
if(_0x501dac[_0x4b34f8])return _0x501dac[_0x4b34f8];
for(var _0x5209af=_0x4b34f8;
0x1<_0x5209af;
_0x5209af--)_0x51cf46*=_0x5209af;
return _0x501dac[_0x4b34f8]=_0x51cf46;

},'CatmullRom':function(_0x2d8acd,_0x57e3c6,_0x512c2f,_0x44f0ba,_0xf144f1){
_0x2d8acd=0.5*(_0x512c2f-_0x2d8acd),_0x44f0ba=0.5*(_0x44f0ba-_0x57e3c6);
var _0x5c8d3f=_0xf144f1*_0xf144f1;
return(0x2*_0x57e3c6-0x2*_0x512c2f+_0x2d8acd+_0x44f0ba)*_0xf144f1*_0x5c8d3f+(-0x3*_0x57e3c6+0x3*_0x512c2f-0x2*_0x2d8acd-_0x44f0ba)*_0x5c8d3f+_0x2d8acd*_0xf144f1+_0x57e3c6;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x5eb602=getQueryVariable('webview');
if(_0x5eb602)switch(_0x5eb602){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x5eb602=getQueryVariable('debug'))switch(_0x5eb602){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0xea364c,_0x3d4c54){
this['game']=_0xea364c,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x3d4c54);

},'loadLevel':function(_0x5cfe77){
for(var _0x4f2669 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x261873=ig['domHandler']['getElementById']('#'+_0x4f2669);
ig['domHandler']['hide'](_0x261873);

}return this['currentLevel']=_0x5cfe77,this['game']['loadLevel'](this['levels'][_0x5cfe77]),!0x0;

},'loadLevelWithoutEntities':function(_0xcaece6){
return this['currentLevel']=_0xcaece6,this['game']['loadLevelWithoutEntities'](this['levels'][_0xcaece6]),!0x0;

},'append':function(_0x4e55a9){
return newLevels=[],'object'===typeof _0x4e55a9?(_0x4e55a9['constructor']===[]['constructor']?newLevels=_0x4e55a9:newLevels[0x0]=_0x4e55a9,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x7d8e77){
var _0x5090f5=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x7d8e77&&(_0x5090f5=i);
return 0x0<=_0x5090f5?this['loadLevel'](_0x5090f5):!0x1;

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

},'isSet':function(_0x1f85d6){
return null!==this['get'](_0x1f85d6);

},'initUnset':function(_0xd0eeeb,_0x2f538a){
null===this['get'](_0xd0eeeb)&&this['set'](_0xd0eeeb,_0x2f538a);

},'get':function(_0x2ae44c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2ae44c));

}catch(_0x1b4302){
return window['localStorage']['getItem'](_0x2ae44c);

}
},'getInt':function(_0x2260b6){
return~~this['get'](_0x2260b6);

},'getFloat':function(_0x298ed1){
return parseFloat(this['get'](_0x298ed1));

},'getBool':function(_0x41c318){
return!!this['get'](_0x41c318);

},'key':function(_0x5e8a3a){
return this['isCapable']()?window['localStorage']['key'](_0x5e8a3a):null;

},'set':function(_0x59b9b5,_0x4bd101){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x59b9b5,JSON['stringify'](_0x4bd101));

}catch(_0x24441d){
console['log'](_0x24441d);

}
},'setHighest':function(_0x7d47d5,_0x3a467f){
_0x3a467f>this['getFloat'](_0x7d47d5)&&this['set'](_0x7d47d5,_0x3a467f);

},'remove':function(_0x2894ce){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2894ce);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'version':'1.0.0','enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x732a82){

}
},'requestFullscreen':function(){
var _0x471b15=document['documentElement'];
_0x471b15['requestFullscreen']?_0x471b15['requestFullscreen']():_0x471b15['webkitRequestFullscreen']?_0x471b15['webkitRequestFullscreen']():_0x471b15['mozRequestFullScreen']?_0x471b15['mozRequestFullScreen']():_0x471b15['msRequestFullscreen']?_0x471b15['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0xc92b77){
var _0x8ba981=ig['Fullscreen']['divs'],_0x26cc47;
for(_0x26cc47 in _0x8ba981)_0x8ba981=ig['domHandler']['getElementById']('#'+_0x26cc47),ig['domHandler']['hide'](_0x8ba981);
return this['parent'](_0xc92b77);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x46663f=ig['Fullscreen']['divs'],_0x81a0dd;
for(_0x81a0dd in _0x46663f){
var _0x4218a6=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2f808a=ig['domHandler']['getElementById']('#'+_0x81a0dd),_0x55c3ad=_0x46663f[_0x81a0dd]['entity_pos_x'],_0xdf6ff4=_0x46663f[_0x81a0dd]['entity_pos_y'],_0x666a26=_0x46663f[_0x81a0dd]['width'],_0x1ed8f=_0x46663f[_0x81a0dd]['height'],_0x419b51=ig['domHandler']['getElementById']('#canvas'),_0x155945=ig['domHandler']['getOffsets'](_0x419b51);
ig['ua']['mobile']?(_0x419b51=_0x155945['left'],_0x155945=_0x155945['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x55c3ad=Math['floor'](_0x419b51+_0x55c3ad*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xdf6ff4=Math['floor'](_0x155945+_0xdf6ff4*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x666a26=Math['floor'](_0x666a26*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1ed8f=Math['floor'](_0x1ed8f*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x55c3ad=Math['floor'](_0x55c3ad*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xdf6ff4=Math['floor'](_0xdf6ff4*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x666a26=Math['floor'](_0x666a26*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ed8f=Math['floor'](_0x1ed8f*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x419b51=_0x155945['left'],_0x155945=_0x155945['top'],_0x55c3ad=Math['floor'](_0x419b51+_0x55c3ad*_0x4218a6)+'px',_0xdf6ff4=Math['floor'](_0x155945+_0xdf6ff4*_0x4218a6)+'px',_0x666a26=Math['floor'](_0x666a26*_0x4218a6)+'px',_0x1ed8f=Math['floor'](_0x1ed8f*_0x4218a6)+'px'),ig['domHandler']['css'](_0x2f808a,{
'float':'left','position':'absolute','left':_0x55c3ad,'top':_0xdf6ff4,'width':_0x666a26,'height':_0x1ed8f,'z-index':0x3
}),_0x46663f[_0x81a0dd]['font-size']&&ig['domHandler']['css'](_0x2f808a,{
'font-size':_0x46663f[_0x81a0dd]['font-size']*_0x4218a6+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x54d4f7,_0x226322,_0xd27960){
this['parent'](_0x54d4f7,_0x226322,_0xd27960),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x6fb181=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x6fb181?(ig['domHandler']['show'](_0x6fb181),ig['domHandler']['attr'](_0x6fb181,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x4f9dc7,_0xfbeb21){
_0x4f9dc7=this['pos']['x'],_0xfbeb21=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x4f9dc7&&this['prevPos']['y']===_0xfbeb21)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x3a8600=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x3a8600),this['prevPos']['x']=_0x4f9dc7,this['prevPos']['y']=_0xfbeb21;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x2816f0=this['identifier'],_0x51b4cf=this['invisImagePath'],_0x4272e4=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4272e4,'id',_0x2816f0),ig['domHandler']['attr'](_0x4272e4,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x27d657=ig['domHandler']['create']('a'),_0x45a7da=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x45a7da,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x45a7da,'src',_0x51b4cf),ig['domHandler']['addEvent'](_0x4272e4,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x27d657,_0x45a7da),ig['domHandler']['appendChild'](_0x4272e4,_0x27d657),ig['domHandler']['appendToBody'](_0x4272e4),ig['Fullscreen']['divs'][_0x2816f0]={

},ig['Fullscreen']['divs'][_0x2816f0]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x2816f0]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x2816f0]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x2816f0]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x4272e4);

},'updateCSS':function(_0x428dd6){
var _0x3b632d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x462901=ig['domHandler']['getElementById']('#canvas'),_0x462901=ig['domHandler']['getOffsets'](_0x462901),_0x410f77=_0x462901['left'],_0x16bab9=_0x462901['top'];
console['log'](_0x462901['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x462901=Math['floor'](_0x410f77+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x16bab9=Math['floor'](_0x16bab9+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x410f77=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3b632d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x462901=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16bab9=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x410f77=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3b632d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x462901=ig['domHandler']['getElementById']('#canvas'),_0x462901=ig['domHandler']['getOffsets'](_0x462901),_0x410f77=_0x462901['left'],_0x16bab9=_0x462901['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x462901=Math['floor'](_0x410f77+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16bab9=Math['floor'](_0x16bab9+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x410f77=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3b632d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x462901=Math['floor'](_0x410f77+this['pos']['x']*_0x3b632d)+'px',_0x16bab9=Math['floor'](_0x16bab9+this['pos']['y']*_0x3b632d)+'px',_0x410f77=Math['floor'](this['size']['x']*_0x3b632d)+'px',_0x3b632d=Math['floor'](this['size']['y']*_0x3b632d)+'px');
ig['domHandler']['css'](_0x428dd6,{
'float':'left','position':'absolute','left':_0x462901,'top':_0x16bab9,'width':_0x410f77,'height':_0x3b632d,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x5a7b8e,_0x1e3dad,_0x4526f1){
switch(_0x4526f1){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x5a7b8e,_0x1e3dad);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x5a7b8e,_0x1e3dad);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x5a7b8e,_0x1e3dad);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x5a7b8e,_0x1e3dad);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x5a7b8e,_0x1e3dad);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x5a7b8e,_0x1e3dad);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x5a7b8e,_0x1e3dad);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x5a7b8e,_0x1e3dad);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x5a7b8e,_0x1e3dad);
default:return this['toAnchorDefault'](_0x5a7b8e,_0x1e3dad);

}
},'toAnchorDefault':function(_0x306617,_0x5e319a){
return{
'x':_0x306617+(this['width']-this['originalWidth'])/0x2,'y':_0x5e319a+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x5bbd70,_0x5673c1){
return{
'x':_0x5bbd70+this['halfWidth'],'y':_0x5673c1+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x39187a,_0x2169ac){
return{
'x':_0x39187a,'y':_0x2169ac+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2f3a56,_0x24abd9){
return{
'x':_0x2f3a56+this['halfWidth'],'y':_0x24abd9
};

},'toAnchorRightMiddle':function(_0x433799,_0x1bb9e7){
return{
'x':_0x433799+this['width'],'y':_0x1bb9e7+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x21dbba,_0x2accf1){
return{
'x':_0x21dbba+this['halfWidth'],'y':_0x2accf1+this['height']
};

},'toAnchorTopLeft':function(_0x592066,_0x36f060){
return{
'x':_0x592066,'y':_0x36f060
};

},'toAnchorBottomLeft':function(_0x239f5f,_0x4ce465){
return{
'x':_0x239f5f,'y':_0x4ce465+this['height']
};

},'toAnchorTopRight':function(_0x3c8a18,_0x50e882){
return{
'x':_0x3c8a18+this['width'],'y':_0x50e882
};

},'toAnchorBottomRight':function(_0x3966af,_0x13292a){
return{
'x':_0x3966af+this['width'],'y':_0x13292a+this['height']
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

},'drawScaledImage':function(_0x168fec,_0x1f118e,_0x21831f,_0x3bf741,_0x227317,_0x515455,_0x56bdcf){
_0x515455||(_0x515455=0x0),_0x56bdcf||(_0x56bdcf=0x0);
var _0x3a9f96=ig['system']['context'];
_0x3a9f96['save'](),_0x3a9f96['translate'](_0x1f118e,_0x21831f),(0x1!=_0x3bf741||0x1!=_0x227317)&&_0x3a9f96['scale'](_0x3bf741,_0x227317),_0x168fec['draw'](-_0x168fec['width']*_0x515455,-_0x168fec['height']*_0x56bdcf),_0x3a9f96['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0xf145f1=window['innerWidth'],_0x6d439b=window['innerHeight'],_0x385243=_0xf145f1/_0x6d439b,_0x5a1194=this['originalResolution']['x']/this['originalResolution']['y'],_0x413b51=0x0,_0x5ccec6=0x0;
this['windowSize']=new Vector2(_0xf145f1,_0x6d439b),_0x385243<_0x5a1194?(_0x413b51=this['originalResolution']['x'],_0x5ccec6=_0x413b51/_0x385243,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x5ccec6/this['originalResolution']['y']):(_0x5ccec6=this['originalResolution']['y'],_0x413b51=_0x5ccec6*_0x385243,ig['responsive']['scaleX']=_0x413b51/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0xf145f1/_0x413b51,_0x6d439b/_0x5ccec6),this['desktop']['actualResolution']=new Vector2(_0x413b51,_0x5ccec6),this['mobile']['actualResolution']=new Vector2(_0x413b51,_0x5ccec6),this['desktop']['actualSize']=new Vector2(_0xf145f1,_0x6d439b),this['mobile']['actualSize']=new Vector2(_0xf145f1,_0x6d439b),ig['responsive']['width']=_0x413b51,ig['responsive']['height']=_0x5ccec6,ig['responsive']['halfWidth']=_0x413b51/0x2,ig['responsive']['halfHeight']=_0x5ccec6/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x2c1c1f=0x0;
_0x2c1c1f<this['coreDivsToResize']['length'];
_0x2c1c1f++){
var _0xb87d73=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2c1c1f]),_0x552184=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3bac21=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x552184&&(_0x552184=0x0),0x0>_0x3bac21&&(_0x3bac21=0x0),ig['domHandler']['resizeOffset'](_0xb87d73,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x552184,_0x3bac21);

}for(var _0x2ffcf8 in this['adsToResize'])_0x2c1c1f=ig['domHandler']['getElementById']('#'+_0x2ffcf8),_0xb87d73=ig['domHandler']['getElementById']('#'+_0x2ffcf8+'-Box'),_0x552184=(window['innerWidth']-this['adsToResize'][_0x2ffcf8]['box-width'])/0x2+'px',_0x3bac21=(window['innerHeight']-this['adsToResize'][_0x2ffcf8]['box-height'])/0x2+'px',_0x2c1c1f&&ig['domHandler']['css'](_0x2c1c1f,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xb87d73&&ig['domHandler']['css'](_0xb87d73,{
'left':_0x552184,'top':_0x3bac21
});
_0x2c1c1f=ig['domHandler']['getElementById']('#canvas'),_0xb87d73=ig['domHandler']['getOffsets'](_0x2c1c1f),_0x2c1c1f=_0xb87d73['left'],_0xb87d73=_0xb87d73['top'],_0x552184=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2ffcf8 in this['dynamicClickableEntityDivs'])_0x3bac21=ig['domHandler']['getElementById']('#'+_0x2ffcf8),ig['domHandler']['css'](_0x3bac21,{
'float':'left','position':'absolute','left':Math['floor'](_0x2c1c1f+this['dynamicClickableEntityDivs'][_0x2ffcf8]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0xb87d73+this['dynamicClickableEntityDivs'][_0x2ffcf8]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2ffcf8]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2ffcf8]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2ffcf8]['font-size']&&ig['domHandler']['css'](_0x3bac21,{
'font-size':this['dynamicClickableEntityDivs'][_0x2ffcf8]['font-size']*_0x552184+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['onResizeScreen'](),ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x4ede52=window['innerWidth'],_0x223171=window['innerHeight'],_0x59b1e7=_0x4ede52/_0x223171,_0x4b0d24=ig['responsive']['originalWidth'],_0x18cdf7=ig['responsive']['originalHeight'],_0x20302f=_0x4b0d24/_0x18cdf7,_0xa01ec8=Math['max'](_0x4b0d24,_0x18cdf7);
ig['ua']['mobile']&&(_0xa01ec8=0x280),minSize=Math['min'](_0x4b0d24,_0x18cdf7),_0x59b1e7>_0x20302f?(_0x223171>_0x18cdf7&&(_0x223171=_0x18cdf7),_0x4ede52=Math['floor'](window['innerWidth']/window['innerHeight']*_0x223171),_0x4ede52>_0xa01ec8&&(_0x4ede52=_0xa01ec8),_0x223171=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4ede52)):(_0x4ede52>_0x4b0d24&&(_0x4ede52=_0x4b0d24),_0x223171=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4ede52),_0x223171>_0xa01ec8&&(_0x223171=_0xa01ec8),_0x4ede52=Math['floor'](window['innerWidth']/window['innerHeight']*_0x223171)),_0x4b0d24=_0x59b1e7=0x1,window['innerWidth']>_0xa01ec8&&(_0x59b1e7=window['innerWidth']/_0xa01ec8),window['innerHeight']>_0xa01ec8&&(_0x4b0d24=window['innerHeight']/_0xa01ec8),wgl['system']['engine']['setSize'](_0x4ede52,_0x223171),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x59b1e7,_0x4b0d24)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0xa01ec8&&(ig['gameScene']['zoomFactor']=_0xa01ec8/minSize),ig['wglW']=_0x4ede52,ig['wglH']=_0x223171,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x27f73a,_0x3bb3a0,_0xcd2b08){
this['parent'](_0x27f73a,_0x3bb3a0,_0xcd2b08),!this['anchorType']&&!_0xcd2b08['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x27f73a,this['anchoredPositionY']=_0x3bb3a0;

},'setAnchoredPosition':function(_0x5b0e8e,_0x110c61,_0xe6c2e1){
_0xe6c2e1||(_0xe6c2e1='default'),this['anchorType']=_0xe6c2e1,this['anchoredPositionX']=_0x5b0e8e,this['anchoredPositionY']=_0x110c61;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0xb5c23b=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0xb5c23b['x'],this['pos']['y']=_0xb5c23b['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.ducle-plugins')['requires']('impact.entity')['defines'](function(){
ig['random']=function(_0x37bb42,_0x54441b){
return Math['round'](Math['random']()*(_0x54441b-_0x37bb42))+_0x37bb42;

},ig['randomFloat']=function(_0x4c2b13,_0x299709,_0x39a9af){
return _0x39a9af=Math['pow'](0xa,_0x39a9af||0x4),Math['round']((Math['random']()*(_0x299709-_0x4c2b13)+_0x4c2b13)*_0x39a9af)/_0x39a9af;

},ig['randomExcept']=function(_0x1ee097,_0x50a606,_0x54b8fd){
var _0x105538=Math['round'](Math['random']()*(_0x50a606-_0x1ee097))+_0x1ee097;
return _0x105538==_0x54b8fd?this['randomExcept'](_0x1ee097,_0x50a606,_0x54b8fd):_0x105538;

},ig['randomExceptArr']=function(_0x257f6c,_0x12ad75){
var _0x2f4158=Math['round'](Math['random']()*(_0x257f6c['length']-0x1));
return _0x257f6c[_0x2f4158]==_0x12ad75?this['randomExceptArr'](_0x257f6c,_0x12ad75):_0x257f6c[_0x2f4158];

},ig['checkValidRange']=function(_0x3303de,_0xf68973,_0x594848){
return _0xf68973<=_0x3303de&&_0x3303de<=_0x594848;

},ig['isEmptyArray']=function(_0x426d6f){
return!('undefined'!=typeof _0x426d6f&&null!=_0x426d6f&&null!=_0x426d6f['length']&&0x0<_0x426d6f['length']);

},ig['distance']=function(_0x7d6123,_0x38efbd){
var _0x18aa6c=_0x7d6123['x']-_0x38efbd['x'],_0x4b0446=_0x7d6123['y']-_0x38efbd['y'];
return Math['sqrt'](_0x18aa6c*_0x18aa6c+_0x4b0446*_0x4b0446);

},ig['lineAndCircle']=function(_0x53d31e,_0x50c87d,_0x2518f2,_0xb112de,_0x54bf15){
Math['abs'](_0x53d31e*_0xb112de+_0x50c87d*_0x54bf15+_0x2518f2),Math['sqrt'](_0x53d31e*_0x53d31e+_0x50c87d*_0x50c87d);

},ig['twoPointAndCircle']=function(_0x1829f4,_0x18291d,_0x3a5fbf,_0x330ba9){
ig['lineAndCircle'](_0x1829f4['y']-_0x18291d['y'],_0x18291d['x']-_0x1829f4['x'],(_0x1829f4['y']-_0x18291d['y'])*-_0x1829f4['x']+(_0x18291d['x']-_0x1829f4['x'])*-_0x1829f4['y'],_0x3a5fbf['x'],_0x3a5fbf['y'],_0x330ba9);

},ig['getXWithYFromTwoPoint']=function(_0x2b03b5,_0x274e8a,_0x14b639){
return(-(_0x274e8a['x']-_0x2b03b5['x'])*_0x14b639-((_0x2b03b5['y']-_0x274e8a['y'])*-_0x2b03b5['x']+(_0x274e8a['x']-_0x2b03b5['x'])*-_0x2b03b5['y']))/(_0x2b03b5['y']-_0x274e8a['y']);

},ig['isOdd']=function(_0x5deaa5){
return _0x5deaa5&0x1;

},ig['isNegative']=function(_0x4a59ce){
return 0x0<=_0x4a59ce?!0x0:!0x1;

},ig['inteceptCircleLineSeg']=function(_0x37b1ea,_0x2732f2){
var _0x5ec7ed,_0x2eafbb,_0x31eb7c,_0x39c053,_0x14703e,_0x15c23d,_0x2edb26;
_0x31eb7c=_0x2732f2['p2']['x']-_0x2732f2['p1']['x'],_0x39c053=_0x2732f2['p2']['y']-_0x2732f2['p1']['y'],_0x5ec7ed=_0x2732f2['p1']['x']-_0x37b1ea['center']['x'],_0x2eafbb=_0x2732f2['p1']['y']-_0x37b1ea['center']['y'],_0x15c23d=0x2*(_0x31eb7c*_0x31eb7c+_0x39c053*_0x39c053),_0x14703e=-0x2*(_0x31eb7c*_0x5ec7ed+_0x39c053*_0x2eafbb),_0x2eafbb=Math['sqrt'](_0x14703e*_0x14703e-0x2*_0x15c23d*(_0x5ec7ed*_0x5ec7ed+_0x2eafbb*_0x2eafbb-_0x37b1ea['radius']*_0x37b1ea['radius']));
if(isNaN(_0x2eafbb))return[];
return _0x5ec7ed=(_0x14703e-_0x2eafbb)/_0x15c23d,_0x14703e=(_0x14703e+_0x2eafbb)/_0x15c23d,_0x2eafbb={

},_0x2edb26={

},_0x15c23d=[],0x1>=_0x5ec7ed&&0x0<=_0x5ec7ed&&(_0x2eafbb['x']=_0x2732f2['p1']['x']+_0x31eb7c*_0x5ec7ed,_0x2eafbb['y']=_0x2732f2['p1']['y']+_0x39c053*_0x5ec7ed,_0x15c23d[0x0]=_0x2eafbb),0x1>=_0x14703e&&0x0<=_0x14703e&&(_0x2edb26['x']=_0x2732f2['p1']['x']+_0x31eb7c*_0x14703e,_0x2edb26['y']=_0x2732f2['p1']['y']+_0x39c053*_0x14703e,_0x15c23d[_0x15c23d['length']]=_0x2edb26),_0x15c23d;

};

}),ig['baked']=!0x0,ig['module']('plugins.costum.common')['requires']('impact.game')['defines'](function(){
ig['randomInt']=function(_0x37304f,_0x3409f0){
return Math['floor'](Math['random']()*(_0x3409f0-_0x37304f+0x1))+_0x37304f;

},ig['randomFloat']=function(_0x537a1f,_0x5f3fd5,_0x51b086){
return _0x537a1f=(Math['random']()*(_0x5f3fd5-_0x537a1f)+_0x537a1f)['toFixed'](_0x51b086?_0x51b086:0x1),parseFloat(_0x537a1f);

},ig['deg2rad']=function(_0x23b656){
return _0x23b656*Math['PI']/0xb4;

},ig['rad2deg']=function(_0x4e8d5f){
return 0xb4*_0x4e8d5f/Math['PI'];

},ig['createCanvas2D']=function(_0x40d6d8,_0x567edc){
var _0x1a651b=document['createElement']('canvas');
return _0x1a651b['width']=_0x40d6d8,_0x1a651b['height']=_0x567edc,_0x1a651b['getContext']('2d');

},ig['getSound']=function(_0x25849b){
return ig['soundHandler']&&ig['soundHandler']['sfxPlayer']?ig['soundHandler']['sfxPlayer']['soundList'][_0x25849b]:console['warn']('Error');

},ig['intToHex']=function(_0x342a06){
'string'==typeof _0x342a06&&(_0x342a06=parseInt(_0x342a06));
if(!Number['isInteger'](_0x342a06))return!0x1;
return _0x342a06=Number(_0x342a06)['toString'](0x10),0x2>_0x342a06['length']&&(_0x342a06='0'+_0x342a06),_0x342a06;

},ig['rgbToHex']=function(){

},ig['hexToRgb']=function(_0x4d5104,_0x2ea19c){
var _0x51b98e,_0x3cdfd5;
if(/^#([A-Fa-f0-9]{
3
}){
1,2
}$/['test'](_0x4d5104))return _0x51b98e=_0x4d5104['substring'](0x1)['split'](''),0x3==_0x51b98e['length']&&(_0x51b98e=[_0x51b98e[0x0],_0x51b98e[0x0],_0x51b98e[0x1],_0x51b98e[0x1],_0x51b98e[0x2],_0x51b98e[0x2]]),_0x51b98e='0x'+_0x51b98e['join'](''),_0x3cdfd5=_0x2ea19c||0x1,{
'r':_0x51b98e>>0x10&0xff,'g':_0x51b98e>>0x8&0xff,'b':_0x51b98e&0xff,'stringVer':function(){
return'rgba('+[this['r'],this['g'],this['b'],_0x3cdfd5]['join']()+')';

}
};
console['warn']('Bad\x20Hex');

},ig['drawRunLineRect']=function(_0x8671ba,_0x4dffcf,_0x1d9694,_0x3271ba,_0x39f279,_0x23510a,_0xfbbc5e,_0x490bbf,_0x495e2d){
var _0x16ae72=0x2*(_0x3271ba+_0x39f279);
for(_0xfbbc5e=_0x16ae72/_0xfbbc5e*_0x490bbf;
_0xfbbc5e>_0x16ae72;
)_0xfbbc5e-=_0x16ae72;
_0x16ae72=_0x4dffcf+_0x3271ba/0x2+_0xfbbc5e,_0xfbbc5e=_0x1d9694,_0x490bbf=_0x16ae72-_0x23510a;
var _0x469786=_0xfbbc5e;
state=tailLeft=left=0x0,_0x16ae72>_0x4dffcf+_0x3271ba&&(left=_0x16ae72-(_0x4dffcf+_0x3271ba),_0x16ae72=_0x4dffcf+_0x3271ba,_0xfbbc5e+=left,state=0x1),_0xfbbc5e>_0x1d9694+_0x39f279&&(left=_0xfbbc5e-(_0x1d9694+_0x39f279),_0xfbbc5e=_0x1d9694+_0x39f279,_0x16ae72-=left,state=0x2),_0x16ae72<_0x4dffcf&&(left=_0x4dffcf-_0x16ae72,_0x16ae72=_0x4dffcf,_0xfbbc5e-=left,state=0x3),_0xfbbc5e<_0x1d9694&&(left=_0x1d9694-_0xfbbc5e,_0xfbbc5e=_0x1d9694,_0x16ae72+=left,state=0x4),_0x8671ba['save'](),_0x8671ba['beginPath'](),_0x8671ba['moveTo'](_0x16ae72,_0xfbbc5e);
switch(state){
case 0x1:_0x490bbf=_0x16ae72,_0x469786=_0xfbbc5e-_0x23510a,_0x469786<_0x1d9694&&(_0x490bbf=_0x16ae72-(_0x1d9694-_0x469786),_0x469786=_0x1d9694,_0x8671ba['lineTo'](_0x4dffcf+_0x3271ba,_0x1d9694));
break;
case 0x2:_0x490bbf=_0x16ae72+_0x23510a,_0x469786=_0xfbbc5e,_0x490bbf>_0x4dffcf+_0x3271ba&&(_0x469786=_0xfbbc5e-(_0x490bbf-(_0x4dffcf+_0x3271ba)),_0x490bbf=_0x4dffcf+_0x3271ba,_0x8671ba['lineTo'](_0x4dffcf+_0x3271ba,_0x1d9694+_0x39f279));
break;
case 0x3:_0x490bbf=_0x16ae72,_0x469786=_0xfbbc5e+_0x23510a,_0x469786>_0x1d9694+_0x39f279&&(_0x490bbf=_0x16ae72+(_0x469786-(_0x1d9694+_0x39f279)),_0x469786=_0x1d9694+_0x39f279,_0x8671ba['lineTo'](_0x4dffcf,_0x1d9694+_0x39f279));
break;
case 0x4:_0x490bbf=_0x16ae72-_0x23510a,_0x469786=_0xfbbc5e,_0x490bbf<_0x4dffcf&&(_0x469786=_0xfbbc5e+(_0x4dffcf-_0x490bbf),_0x490bbf=_0x4dffcf,_0x8671ba['lineTo'](_0x4dffcf,_0x1d9694));

}_0x8671ba['lineTo'](_0x490bbf,_0x469786),_0x4dffcf=_0x495e2d||{

},_0x8671ba['lineWidth']=_0x4dffcf['lineWidth']?_0x4dffcf['lineWidth']:0x4,_0x8671ba['shadowColor']=_0x4dffcf['shadowColor']?_0x4dffcf['shadowColor']:'#000',_0x8671ba['shadowBlur']=_0x4dffcf['shadowBlur']?_0x4dffcf['shadowBlur']:0xa,_0x8671ba['strokeStyle']=_0x4dffcf['strokeStyle']?_0x4dffcf['strokeStyle']:'#000',_0x8671ba['stroke'](),_0x8671ba['restore']();

},ig['deg2pointline']=function(_0x342f8c,_0x45b543,_0x47bc09,_0x26760c){
return _0x342f8c=Math['atan2'](_0x26760c-_0x45b543,_0x47bc09-_0x342f8c),ig['rad2deg'](_0x342f8c);

},getWindowToCanvas=function(_0x21d6aa,_0x22dd83){
var _0x4101db=ig['system']['context']['canvas']['getBoundingClientRect']();
console['log'](_0x4101db,_0x21d6aa,_0x22dd83),_0x4101db=ig['system']['context']['getTransform']();
if(_0x4101db['isIdentity'])return{
'x':_0x21d6aa,'y':_0x22dd83
};
return _0x4101db=_0x4101db['invertSelf'](),{
'x':Math['round'](_0x21d6aa*_0x4101db['a']+_0x22dd83*_0x4101db['c']+_0x4101db['e']),'y':Math['round'](_0x21d6aa*_0x4101db['b']+_0x22dd83*_0x4101db['d']+_0x4101db['f'])
};

},CanvasRenderingContext2D['prototype']['roundRect']=function(_0x187acf,_0x187307,_0x3a3997,_0x114e17,_0x832c02,_0x22a9cf,_0x36d351){
var _0x20d915={
'upperLeft':0x0,'upperRight':0x0,'lowerLeft':0x0,'lowerRight':0x0
};
'undefined'==typeof _0x36d351&&(_0x36d351=!0x0);
if('object'===typeof _0x832c02){
for(var _0x3dd800 in _0x832c02)_0x20d915[_0x3dd800]=_0x832c02[_0x3dd800];

}else{
if(!isNaN(_0x832c02)){
for(_0x3dd800 in _0x20d915)_0x20d915[_0x3dd800]=_0x832c02;

}
}this['beginPath'](),this['moveTo'](_0x187acf+_0x20d915['upperLeft'],_0x187307),this['lineTo'](_0x187acf+_0x3a3997-_0x20d915['upperRight'],_0x187307),this['quadraticCurveTo'](_0x187acf+_0x3a3997,_0x187307,_0x187acf+_0x3a3997,_0x187307+_0x20d915['upperRight']),this['lineTo'](_0x187acf+_0x3a3997,_0x187307+_0x114e17-_0x20d915['lowerRight']),this['quadraticCurveTo'](_0x187acf+_0x3a3997,_0x187307+_0x114e17,_0x187acf+_0x3a3997-_0x20d915['lowerRight'],_0x187307+_0x114e17),this['lineTo'](_0x187acf+_0x20d915['lowerLeft'],_0x187307+_0x114e17),this['quadraticCurveTo'](_0x187acf,_0x187307+_0x114e17,_0x187acf,_0x187307+_0x114e17-_0x20d915['lowerLeft']),this['lineTo'](_0x187acf,_0x187307+_0x20d915['upperLeft']),this['quadraticCurveTo'](_0x187acf,_0x187307,_0x187acf+_0x20d915['upperLeft'],_0x187307),this['closePath'](),_0x36d351&&this['stroke'](),_0x22a9cf&&this['fill']();

};

}),ig['baked']=!0x0,ig['module']('plugins.costum.texture-pattern')['requires']('impact.image')['defines'](function(){
ig['Image']['inject']({
'canvasOff':null,'canvasCtx':null,'patterns':[],'tintCache':{

},'onload':function(_0x3d175a){
this['parent'](_0x3d175a),_0x3d175a=document['createElement']('canvas'),_0x3d175a['width']=this['width'],_0x3d175a['height']=this['height'];
var _0x15b335=_0x3d175a['getContext']('2d');
this['canvasOff']=_0x3d175a,this['canvasCtx']=_0x15b335,ig['packer']?this['drawCtx'](this['canvasCtx'],0x0,0x0):this['canvasCtx']['drawImage'](this['data'],0x0,0x0),this['canvasPattern']=this['canvasCtx']['createPattern'](this['canvasOff'],'no-repeat'),this['shadow']=this['getTintedImageCanvas']('#000');

},'drawImageTint':function(_0x170735,_0x1312af,_0x71317e,_0x10f2b3,_0x17a4d7,_0x70be3,_0x47a0f7,_0x2206cd,_0x516f8a){
if(!ig['packer'])return console['warn']('Require\x20Texture\x20Packer\x20Plugin');
_0x1312af=_0x1312af?_0x1312af:0x0,_0x71317e=_0x71317e?_0x71317e:0x0,0x3>=arguments['length']?this['drawTint'](_0x170735,_0x1312af,_0x71317e):0x5>=arguments['length']?(_0x10f2b3=_0x10f2b3?_0x10f2b3:this['width'],_0x17a4d7=_0x17a4d7?_0x17a4d7:this['height'],this['drawTint'](_0x170735,_0x1312af,_0x71317e,0x0,0x0,this['width'],this['height'],_0x10f2b3,_0x17a4d7)):(_0x10f2b3=_0x10f2b3?_0x10f2b3:this['width'],_0x17a4d7=_0x17a4d7?_0x17a4d7:this['height'],_0x2206cd=_0x2206cd?_0x2206cd:this['width'],_0x516f8a=_0x516f8a?_0x516f8a:this['height'],this['drawTint'](_0x170735,_0x70be3?_0x70be3:0x0,_0x47a0f7?_0x47a0f7:0x0,_0x1312af,_0x71317e,_0x10f2b3,_0x17a4d7,_0x2206cd,_0x516f8a));

},'drawImageTintCtx':function(_0x230203,_0x1816b4,_0x49adda,_0x4138b6,_0x456dc3,_0x3846d3,_0x8c7d78,_0x5d06e9,_0x12e083,_0x210ea3){
if(!ig['packer'])return console['warn']('Require\x20Texture\x20Packer\x20Plugin');
_0x49adda=_0x49adda?_0x49adda:0x0,_0x4138b6=_0x4138b6?_0x4138b6:0x0,0x3>=arguments['length']?this['drawTintCtx'](_0x230203,_0x1816b4,_0x49adda,_0x4138b6):0x5>=arguments['length']?(_0x456dc3=_0x456dc3?_0x456dc3:this['width'],_0x3846d3=_0x3846d3?_0x3846d3:this['height'],this['drawTintCtx'](_0x230203,_0x1816b4,_0x49adda,_0x4138b6,0x0,0x0,this['width'],this['height'],_0x456dc3,_0x3846d3)):(_0x456dc3=_0x456dc3?_0x456dc3:this['width'],_0x3846d3=_0x3846d3?_0x3846d3:this['height'],_0x12e083=_0x12e083?_0x12e083:this['width'],_0x210ea3=_0x210ea3?_0x210ea3:this['height'],this['drawTintCtx'](_0x230203,_0x1816b4,_0x8c7d78?_0x8c7d78:0x0,_0x5d06e9?_0x5d06e9:0x0,_0x49adda,_0x4138b6,_0x456dc3,_0x3846d3,_0x12e083,_0x210ea3));

},'drawTintCtx':function(_0x2c9c4d,_0x2e7453,_0x13e6a3,_0xba542d,_0x5b779c,_0x3e872f,_0x5ec806,_0x5514a1,_0x17e6d9,_0x5678b3){
if(_0x2e7453=this['getTintedImageCanvas'](_0x2e7453))_0x5ec806=_0x5ec806?_0x5ec806:this['width'],_0x5514a1=_0x5514a1?_0x5514a1:this['height'],_0x2c9c4d['drawImage'](_0x2e7453,_0x5b779c?_0x5b779c:0x0,_0x3e872f?_0x3e872f:0x0,_0x5ec806,_0x5514a1,ig['system']['getDrawPos'](_0x13e6a3),ig['system']['getDrawPos'](_0xba542d),_0x17e6d9?_0x17e6d9:_0x5ec806,_0x5678b3?_0x5678b3:_0x5514a1),ig['Image']['drawCount']++;

},'createPattern':function(_0x158761,_0x541a34,_0x58c4a4,_0xcb3a55){
_0x158761=_0x158761?_0x158761:0x0,_0x541a34=_0x541a34?_0x541a34:0x0,_0x58c4a4=_0x58c4a4?_0x58c4a4:this['width'],_0xcb3a55=_0xcb3a55?_0xcb3a55:this['height'];
var _0x1bcf59=document['createElement']('canvas');
_0x1bcf59['width']=_0x58c4a4,_0x1bcf59['height']=_0xcb3a55;
var _0x2c4913=_0x1bcf59['getContext']('2d');
ig['packer']?this['drawImageCtx'](_0x2c4913,_0x158761,_0x541a34,_0x58c4a4,_0xcb3a55,0x0,0x0,_0x58c4a4,_0xcb3a55):_0x2c4913['drawImage'](this['data'],_0x158761,_0x541a34,_0x58c4a4,_0xcb3a55,0x0,0x0,_0x58c4a4,_0xcb3a55),this['patterns']['push'](_0x2c4913['createPattern'](_0x1bcf59,'no-repeat'));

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x3ef039,_0x16707b,_0x1e4089){
this['parent'](_0x3ef039,_0x16707b,_0x1e4089),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x3ef039=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x16707b=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x3ef039['chain'](_0x16707b),_0x3ef039['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x265db0){
for(k in dynamicClickableEntityDivs)if(k==_0x265db0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x15980d,_0x3f4fa7,_0x5dd688){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x15980d)?(ig['game']['showOverlay']([_0x15980d]),$('#'+_0x15980d)['find']('[href]')['attr']('href',_0x3f4fa7)):this['createClickableOutboundLayer'](_0x15980d,_0x3f4fa7,'media/graphics/misc/invisible.png',_0x5dd688));

},'createClickableOutboundLayer':function(_0x23b460,_0x15944b,_0x398c06,_0x1dd425){
var _0x126523=ig['$new']('div');
_0x126523['id']=_0x23b460,document['body']['appendChild'](_0x126523),_0x126523=$('#'+_0x126523['id']),_0x126523['css']('float','left'),_0x126523['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x52be94=window['innerHeight']/mobileHeight,_0x57df31=window['innerWidth']/mobileWidth;
_0x126523['css']('left',this['pos']['x']*_0x57df31),_0x126523['css']('top',this['pos']['y']*_0x52be94),_0x126523['css']('width',this['size']['x']*_0x57df31),_0x126523['css']('height',this['size']['y']*_0x52be94);

}else _0x52be94=w/0x2-destW/0x2,_0x57df31=h/0x2-destH/0x2,console['log'](_0x52be94,_0x57df31),_0x126523['css']('left',_0x52be94+this['pos']['x']*multiplier),_0x126523['css']('top',_0x57df31+this['pos']['y']*multiplier),_0x126523['css']('width',this['size']['x']*multiplier),_0x126523['css']('height',this['size']['y']*multiplier);
_0x1dd425?_0x126523['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x15944b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x398c06+'\x27></a>'):_0x126523['html']('<a\x20href=\x27'+_0x15944b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x398c06+'\x27></a>'),dynamicClickableEntityDivs[_0x23b460]={

},dynamicClickableEntityDivs[_0x23b460]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x23b460]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x23b460]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x23b460]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.costum.entity-ui')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityUI=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'zIndex':0x270f,'alpha':0x1,'visible':!0x0,'initSize':{
'x':0x0,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'responsive':!0x0,'anchor':'center','align':'center','image':null,'init':function(_0x38c50f,_0x4fba1b,_0x233621){
this['parent'](_0x38c50f,_0x4fba1b,_0x233621),this['size']=new Vector2(this['size']['x'],this['size']['y']),this['scale']=new Vector2(this['scale']['x'],this['scale']['y']),this['pos']=new Vector2(_0x38c50f,_0x4fba1b),this['image']&&(this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height']),this['initScale']=this['scale']['clone'](),this['initSize']=this['size']['clone'](),this['initPos']=this['pos']['clone'](),this['scale']['set'](0x1,0x1),this['setup']();

},'setup':function(){

},'update':function(){
this['size']['x']=this['initSize']['x']*this['initScale']['x']*this['scale']['x'],this['size']['y']=this['initSize']['y']*this['initScale']['y']*this['scale']['y'],this['responsiveHandler'](),this['alignPosition']();

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x20b33e=ig['system']['context'];
_0x20b33e['save'](),0x1!=this['alpha']&&(_0x20b33e['globalAlpha']=this['alpha']);
if(this['image']){
var _0x2c64c6=this['size']['x'],_0x5ec1e3=this['size']['y'];
ig['packer']?this['image']['drawImage'](this['pos']['x'],this['pos']['y'],_0x2c64c6,_0x5ec1e3):_0x20b33e['drawImage'](this['image']['data'],this['pos']['x'],this['pos']['y'],_0x2c64c6,_0x5ec1e3);

}_0x20b33e['restore']();

}
},'setImage':function(_0x2a8b81){
_0x2a8b81 instanceof ig['Image']&&(this['image']=_0x2a8b81,this['initSize']['x']=this['image']['width'],this['initSize']['y']=this['image']['height']);

},'setScale':function(_0x519fdb,_0x17ffa5){
0x2==arguments['length']?(this['scale']['x']=_0x519fdb,this['scale']['y']=_0x17ffa5):0x1==arguments['length']&&(this['scale']={
'x':_0x519fdb,'y':_0x519fdb
});

},'setPos':function(_0x3caabb,_0x4cc95c){
this['initPos']['x']=_0x3caabb,this['initPos']['y']=_0x4cc95c;

},'addText':function(){

},'alignPosition':function(){
switch(this['align']){
case'center-middle':case'middle-center':case'middle':case'center':this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;
break;
case'top-right':case'right-top':this['pos']['x']-=this['size']['x'];
break;
case'top-center':case'center-top':case'top':this['pos']['x']-=this['size']['x']/0x2;
break;
case'right-middle':case'middle-right':case'right':this['pos']['x']-=this['size']['x'],this['pos']['y']-=this['size']['y']/0x2;
break;
case'left-middle':case'middle-left':case'left':this['pos']['y']-=this['size']['y']/0x2;
break;
case'bottom-right':case'right-bottom':this['pos']['x']+=this['size']['x'],this['pos']['y']+=this['size']['y'];
break;
case'bottom-left':case'left-bottom':this['pos']['y']+=this['size']['y'];
break;
case'bottom-center':case'center-bottom':case'bottom':this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']+=this['size']['y'];

}
},'responsiveHandler':function(){
if(this['responsive']&&ig['responsive']){
var _0x48fb35=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x48fb35['x'],this['pos']['y']=_0x48fb35['y'];

}else{
if(this['responsive'])switch(this['anchor']){
case'top-center':case'center-top':case'top':this['pos']['x']=ig['system']['width']/0x2+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-right':case'right-top':this['pos']['x']=ig['system']['width']+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-left':case'left-top':this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'center-middle':case'middle-center':case'middle':case'center':this['pos']['x']=ig['system']['width']/0x2+this['initPos']['x'],this['pos']['y']=ig['system']['height']/0x2+this['initPos']['y'];
break;
case'left-middle':case'middle-left':case'left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=ig['system']['height']/0x2+this['initPos']['y'];
break;
case'right-middle':case'middle-right':case'right':this['pos']['x']=ig['system']['width']+this['initPos']['x'],this['pos']['y']=ig['system']['height']/0x2+this['initPos']['y'];
break;
case'bottom-center':case'center-bottom':case'bottom':this['pos']['x']=ig['system']['width']/0x2+this['initPos']['x'],this['pos']['y']=ig['system']['height']+this['initPos']['y'];
break;
case'bottom-right':case'right-bottom':this['pos']['x']=ig['system']['width']+this['initPos']['x'],this['pos']['y']=ig['system']['height']+this['initPos']['y'];
break;
case'bottom-left':case'left-bottom':this['pos']['x']=this['initPos']['x'],this['pos']['y']=ig['system']['height']+this['initPos']['y'];
break;
default:this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}else this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('plugins.costum.entity-ui','plugins.data.vector')['defines'](function(){
EntityButton=EntityUI['extend']({
'tag':'button','clickable':!0x0,'visible':!0x0,'scaling':!0x0,'muteSfx':!0x1,'isHold':!0x1,'isHover':!0x1,'isClick':!0x1,'isTweening':!0x1,'sfxType':'click','size':{
'x':0xc8,'y':0x64
},'debugger':!0x1,'init':function(_0x343e5e,_0x18998c,_0x299d70){
this['parent'](_0x343e5e,_0x18998c,_0x299d70),this['onStart']();

},'update':function(){
this['parent'](),this['checkCollide']();

},'checkCollide':function(){
this['visible']&&this['clickable']&&(x=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'],y=ig['game']['io']['mouse']['pos']['y']+ig['game']['screen']['y'],x>=this['pos']['x']&&x<=this['pos']['x']+this['size']['x']&&y>=this['pos']['y']&&y<=this['pos']['y']+this['size']['y']?(this['isHover']||this['hover'](),this['isHover']=!0x0):(this['isHover']&&this['unhover'](),this['isHover']=!0x1));

},'draw':function(){
this['visible']&&(this['parent'](),this['drawDebug']());

},'drawDebug':function(){
this['debugger']&&(ig['system']['context']['save'](),ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']),ig['system']['context']['restore']());

},'hide':function(){
this['alpha']=0x0,this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0,this['alpha']=0x1;

},'instantHide':function(){
console['log']('Instant'),this['visible']=!0x1;

},'instantShow':function(){
this['visible']=!0x0;

},'onStart':function(){

},'enable':function(){
this['clickable']=!0x0;

},'disable':function(){
this['clickable']=!0x1;

},'fxIn':function(){
this['setScale'](0.85);

},'fxOut':function(){
this['setScale'](0x1);

},'clicked':function(){
if(this['visible']&&this['clickable']&&(this['muteSfx']||ig['game']['playSfx']('click'),this['isClick']=!0x0,this['fxIn'](),this['onClick']instanceof Function))this['onClick']();

},'clicking':function(){
if(this['isClick']&&(this['isHold']=!0x0,this['onHold']instanceof Function))this['onHold']();

},'hover':function(){
if(this['onHover']instanceof Function)this['onHover']();

},'unhover':function(){
if(this['onLeaveHover']instanceof Function)this['onLeaveHover']();

},'outside':function(){

},'over':function(){

},'leave':function(){
if(this['isClick']&&(this['fxOut'](),this['onLeave']instanceof Function))this['onLeave']();

},'released':function(){
if(this['isClick']&&(this['isClick']=this['isHold']=!0x1,this['fxOut'](),this['onReleased']instanceof Function))this['onReleased']();

},'releasedOutside':function(){
if(this['isClick']&&(this['isClick']=this['isHold']=!0x1,this['fxOut'](),this['onReleasedOutside']instanceof Function))this['onReleasedOutside']();

},'onClick':function(){

},'onHold':function(){

},'onReleased':function(){

},'onReleasedOutside':function(){

},'onHover':function(){

},'onLeave':function(){

},'onShow':function(){

},'onHide':function(){

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x543279){
this['pos']=new Vector2(_0x543279['pos']['x'],_0x543279['pos']['y']),this['size']=new Vector2(_0x543279['size']['x'],_0x543279['size']['y']);
var _0x451a1e='more-games',_0x527a81='https://example.invalid',_0x327e64=!0x1;
_0x543279['div_layer_name']&&(_0x451a1e=_0x543279['div_layer_name']),_0x543279['link']&&(_0x527a81=_0x543279['link']),_0x543279['newWindow']&&(_0x327e64=_0x543279['newWindow']),this['createClickableLayer'](_0x451a1e,_0x527a81,_0x327e64);

},'createClickableLayer':function(_0xdfba36,_0x31aed8,_0x3b6e1d){
this['identifier']=_0xdfba36;
var _0x99cefe=ig['domHandler']['getElementById']('#'+_0xdfba36);
_0x99cefe?(ig['domHandler']['show'](_0x99cefe),ig['domHandler']['attr'](_0x99cefe,'href',_0x31aed8)):this['createClickableOutboundLayer'](_0xdfba36,_0x31aed8,this['invisImagePath'],_0x3b6e1d);

},'update':function(_0x95bb9e,_0x3d50ea,_0x4a99b1,_0x52eead){
this['pos']['x']===_0x95bb9e&&this['pos']['y']===_0x3d50ea&&this['size']['x']===_0x4a99b1&&this['size']['y']===_0x52eead||(this['pos']['x']=_0x95bb9e,this['pos']['y']=_0x3d50ea,this['size']['x']=_0x4a99b1,this['size']['y']=_0x52eead,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x95bb9e=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x95bb9e));

},'createClickableOutboundLayer':function(_0x1ceff1,_0x49fbe9,_0x28d858,_0x2f62d1){
var _0x36218c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x36218c,'id',_0x1ceff1);
var _0x2867b0=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x36218c,'mousedown',function(_0x1e81e2){
_0x1e81e2['preventDefault']();

}),_0x2f62d1?(ig['domHandler']['attr'](_0x2867b0,'href',_0x49fbe9),ig['domHandler']['attr'](_0x2867b0,'target','_blank')):ig['domHandler']['attr'](_0x2867b0,'href',_0x49fbe9),_0x49fbe9=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x49fbe9,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x49fbe9,'src',_0x28d858),ig['domHandler']['addEvent'](_0x36218c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x2867b0,_0x49fbe9),ig['domHandler']['appendChild'](_0x36218c,_0x2867b0),ig['domHandler']['appendToBody'](_0x36218c),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1ceff1]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1ceff1]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1ceff1]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1ceff1]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1ceff1]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x36218c);

},'updateCSS':function(_0xd3887c){
var _0x284617=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4ea572=ig['domHandler']['getElementById']('#canvas'),_0x42e85d=ig['domHandler']['getOffsets'](_0x4ea572),_0x4ea572=_0x42e85d['left'],_0x42e85d=_0x42e85d['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x4ea572=Math['floor'](_0x4ea572+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x42e85d=Math['floor'](_0x42e85d+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2a6f09=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x284617=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x4ea572=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x42e85d=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2a6f09=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x284617=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x4ea572=ig['domHandler']['getElementById']('#canvas'),_0x42e85d=ig['domHandler']['getOffsets'](_0x4ea572),_0x4ea572=_0x42e85d['left'],_0x42e85d=_0x42e85d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4ea572=Math['floor'](_0x4ea572+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x42e85d=Math['floor'](_0x42e85d+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2a6f09=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x284617=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4ea572=Math['floor'](_0x4ea572+this['pos']['x']*_0x284617)+'px',_0x42e85d=Math['floor'](_0x42e85d+this['pos']['y']*_0x284617)+'px',_0x2a6f09=Math['floor'](this['size']['x']*_0x284617)+'px',_0x284617=Math['floor'](this['size']['y']*_0x284617)+'px');
ig['domHandler']['css'](_0xd3887c,{
'float':'left','position':'absolute','left':_0x4ea572,'top':_0x42e85d,'width':_0x2a6f09,'height':_0x284617,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x549dd9,_0x50bd0e,_0x440784){
this['parent'](_0x549dd9,_0x50bd0e,_0x440784);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x440784&&_0x440784['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x440784['div_layer_name']?_0x440784['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3d657d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3d657d);

},'hide':function(){
var _0x3af9c6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x3af9c6);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2b82f9,_0xbd7303,_0x232067){
this['parent'](_0x2b82f9,_0xbd7303,_0x232067);
if(_0x232067)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2b82f9=_0x232067['div_layer_name'],console['log']('settings.centralize:',_0x232067['centralize']),_0x232067['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2b82f9='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2b82f9,'centralize':centralize
});

}catch(_0x582377){
console['log'](_0x582377);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-linked')['requires']('game.entities.buttons.button','plugins.data.vector')['defines'](function(){
EntityButtonLink=EntityButton['extend']({
'upperLinked':null,'belowLinked':null,'offsetPosY':0xa,'isLinkActive':!0x1,'linkWith':function(_0x106f81){
this['pos']['y']>_0x106f81['pos']['y']?this['upperLinked']=_0x106f81:this['belowLinked']=_0x106f81;

},'update':function(){
this['parent']();

},'onLinkActivated':function(){

},'active':function(){

},'linkedCall':function(){

},'updateLinkedPos':function(){
this['upperLinked']&&(this['upperLinked']['pos']['y']=this['pos']['y']-this['offsetPosY']-this['upperLinked']['size']['y'],this['upperLinked']['alignTextPosition']()),this['belowLinked']&&(this['belowLinked']['pos']['y']=this['pos']['y']+this['offsetPosY']+this['size']['y'],this['belowLinked']['alignTextPosition']());

},'onStart':function(){

},'hover':function(){
if(this['onHover']instanceof Function)this['onHover']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-text')['requires']('game.entities.buttons.button-linked','plugins.data.vector')['defines'](function(){
EntityButtonText=EntityButtonLink['extend']({
'tag':'button-text','size':{
'x':0x15e,'y':0x8c
},'offsetText':{
'x':0x0,'y':0x0
},'spaceText':{
'x':0x28,'y':0x0
},'textPos':{
'x':0x0,'y':0x0
},'text':'','textAlign':'center','fontSize':0x64,'fontColor':'#fff','fontStyle':'rajdhani','fontAlign':'center','fontWeight':'normal','fontVerticalAlign':'middle','solidImage':!0x0,'imageColor':'#000','stroke':!0x1,'strokeSize':0x1,'strokeColor':'#000','tripleGrdColor':!0x1,'data':{

},'debugger':!0x1,'_fontSize':0x0,'init':function(_0x2b59b9,_0x3adfba,_0x1aea9d){
this['parent'](_0x2b59b9,_0x3adfba,_0x1aea9d),this['_fontSize']=this['fontSize'];

},'update':function(){
this['parent'](),this['alignTextPosition']();

},'fxIn':function(){
this['setScale'](0.85),this['fontSize']=0.8*this['_fontSize'];

},'fxOut':function(){
this['setScale'](0x1),this['fontSize']=this['_fontSize'];

},'draw':function(){
if(this['visible']){
var _0x2e6892=ig['system']['context'];
0x1!=this['alpha']&&(_0x2e6892['globalAlpha']=this['alpha']);
if(null==this['image']&&this['solidImage']){
_0x2e6892['save']();
var _0x2d2f72=this['size']['x']+0x0,_0x54854d=this['size']['y'],_0x7507e6=this['pos']['x']-0x0,_0x58aa55=this['pos']['y'],_0x56013f=ig['hexToRgb'](this['imageColor']),_0x271b5c=_0x2e6892['createLinearGradient'](_0x7507e6,0x0,_0x7507e6+_0x2d2f72,0x0);
this['tripleGrdColor']?(_0x271b5c['addColorStop'](0x0,'rgba('+[_0x56013f['r'],_0x56013f['g'],_0x56013f['b']]['join']()+',0)'),_0x271b5c['addColorStop'](0.4,this['imageColor']),_0x271b5c['addColorStop'](0.6,this['imageColor']),_0x271b5c['addColorStop'](0x1,'rgba('+[_0x56013f['r'],_0x56013f['g'],_0x56013f['b']]['join']()+',0)')):(_0x271b5c['addColorStop'](0x0,'rgba('+[_0x56013f['r'],_0x56013f['g'],_0x56013f['b']]['join']()+',0)'),_0x271b5c['addColorStop'](0x1,this['imageColor'])),_0x2e6892['fillStyle']=_0x271b5c,_0x2e6892['fillRect'](_0x7507e6,_0x58aa55,_0x2d2f72,_0x54854d),_0x2e6892['restore']();

}_0x2e6892['save'](),_0x2e6892['fillStyle']='#000',_0x2e6892['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],_0x2e6892['textAlign']=this['fontAlign'],_0x2e6892['textBaseline']=this['fontVerticalAlign'],_0x2e6892['fillText'](this['text'],this['textPos']['x']+this['offsetText']['x']-0x2,this['textPos']['y']+this['offsetText']['y']+0x3),_0x2e6892['fillStyle']=this['fontColor'],_0x2e6892['fillText'](this['text'],this['textPos']['x']+this['offsetText']['x'],this['textPos']['y']+this['offsetText']['y']),this['drawDebug'](),_0x2e6892['restore']();

}
},'alignTextPosition':function(){
this['textPos']={
'x':this['pos']['x'],'y':this['pos']['y']
};
switch(this['textAlign']){
case'center-middle':case'middle-center':case'middle':case'center':this['textPos']['x']+=this['size']['x']/0x2,this['textPos']['y']+=this['size']['y']/0x2;
break;
case'top-right':case'right-top':this['textPos']['x']+=this['size']['x'];
break;
case'top-center':case'center-top':case'top':this['textPos']['x']+=this['size']['x']/0x2;
break;
case'right-middle':case'middle-right':case'right':this['textPos']['x']+=this['size']['x'],this['textPos']['y']+=this['size']['y']/0x2;
break;
case'left-middle':case'middle-left':case'left':this['textPos']['y']+=this['size']['y']/0x2;
break;
case'bottom-right':case'right-bottom':this['textPos']['x']+=this['size']['x'],this['textPos']['y']+=this['size']['y'];
break;
case'bottom-left':case'left-bottom':this['textPos']['y']+=this['size']['y'];
break;
case'bottom-center':case'center-bottom':case'bottom':this['textPos']['x']+=this['size']['x']/0x2,this['textPos']['y']+=this['size']['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-text','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonText['extend']({
'gravityFactor':0x0,'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x5bbc6e,_0xa1016,_0x49a706){
this['parent'](_0x5bbc6e,_0xa1016,_0x49a706),ig['global']['wm']||(this['div_layer_name']=_0x49a706['div_layer_name']?_0x49a706['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']&&(this['clickableLayer']['size']=this['size'],this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));

},'enable':function(){
this['parent'](),this['showDiv']();

},'disable':function(){
this['parent'](),this['hideDiv']();

},'show':function(){
this['parent'](),this['showDiv']();

},'hide':function(){
this['parent'](),this['hideDiv']();

},'showDiv':function(){
var _0x22f36d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x22f36d&&ig['domHandler']['show'](_0x22f36d);

},'hideDiv':function(){
var _0x399c65=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x399c65&&ig['domHandler']['hide'](_0x399c65);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4407c4){
this['objectArray']['push'](_0x4407c4);

},'clickObject':function(_0x1413b5){
this['isFirstPressed']&&'function'==typeof _0x1413b5['clicked']&&(_0x1413b5['clicked'](),this['addToClickedObjectList'](_0x1413b5)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1413b5['clicking']&&_0x1413b5['clicking'](),this['isReleased']&&'function'==typeof _0x1413b5['released']&&(_0x1413b5['released'](),this['removeFromClickedObjectList'](_0x1413b5));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x46fcfa=null,_0x4192b5=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4192b5&&(_0x4192b5=this['objectArray'][a]['zIndex'],_0x46fcfa=this['objectArray'][a]);
if(null!=_0x46fcfa)null!=this['hoveringItem']?this['hoveringItem']!=_0x46fcfa&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x46fcfa['over']&&_0x46fcfa['over']()):'function'==typeof _0x46fcfa['over']&&_0x46fcfa['over'](),this['hoveringItem']=_0x46fcfa,this['clickObject'](_0x46fcfa),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x46fcfa=0x0;
_0x46fcfa<this['clickedObjectList']['length'];
_0x46fcfa++)_0x4192b5=this['clickedObjectList'][_0x46fcfa],'function'==typeof _0x4192b5['releasedOutside']&&_0x4192b5['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2b224f){
this['clickedObjectList']['push'](_0x2b224f);

},'removeFromClickedObjectList':function(_0x439a9f){
for(var _0x5a6e2c=[],_0x336b20=0x0;
_0x336b20<this['clickedObjectList']['length'];
_0x336b20++){
var _0x442598=this['clickedObjectList'][_0x336b20];
_0x442598!=_0x439a9f&&_0x5a6e2c['push'](_0x442598);

}this['clickedObjectList']=_0x5a6e2c;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3f1781,_0x400b7e,_0x36d68b){
this['parent'](_0x3f1781,_0x400b7e,_0x36d68b);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x666d91,_0x1c5f25,_0x41e0d){
this['parent'](_0x666d91,_0x1c5f25,_0x41e0d),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x4e86a6){
for(k in dynamicClickableEntityDivs)if(k==_0x4e86a6)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x10b5e3,_0x51e987,_0x338e8d){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x10b5e3)?(ig['game']['showOverlay']([_0x10b5e3]),$('#'+_0x10b5e3)['find']('[href]')['attr']('href',_0x51e987)):this['createClickableOutboundLayer'](_0x10b5e3,_0x51e987,'media/graphics/misc/invisible.png',_0x338e8d));

},'createClickableOutboundLayer':function(_0x4351f2,_0x48299b,_0x356214,_0x40e307){
var _0x5856ae=ig['$new']('div');
_0x5856ae['id']=_0x4351f2,document['body']['appendChild'](_0x5856ae),$('#'+_0x5856ae['id'])['css']('float','left'),$('#'+_0x5856ae['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x5856ae['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x5856ae['id'])['css']('position','absolute');
var _0x2f7f26=w/0x2-destW/0x2,_0x22bd9c=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x5856ae['id'])['css']('left',this['pos']['x']),$('#'+_0x5856ae['id'])['css']('top',this['pos']['y'])):($('#'+_0x5856ae['id'])['css']('left',_0x2f7f26+this['pos']['x']*multiplier),$('#'+_0x5856ae['id'])['css']('top',_0x22bd9c+this['pos']['y']*multiplier)),_0x40e307?$('#'+_0x5856ae['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x48299b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x356214+'\x27></a>'):$('#'+_0x5856ae['id'])['html']('<a\x20href=\x27'+_0x48299b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x356214+'\x27></a>'),dynamicClickableEntityDivs[_0x4351f2]={

},dynamicClickableEntityDivs[_0x4351f2]['width']=$('#'+_0x5856ae['id'])['width'](),dynamicClickableEntityDivs[_0x4351f2]['height']=$('#'+_0x5856ae['id'])['height'](),dynamicClickableEntityDivs[_0x4351f2]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4351f2]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2dcf10=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2dcf10['length'];
i++)_0x2dcf10[i]!=this&&(_0x2dcf10[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2c375e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2c375e['length'];
i++)_0x2c375e[i]!=this&&(_0x2c375e[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0xe3ab87,_0x32e540,_0x2d43df){
this['parent'](_0xe3ab87,_0x32e540,_0x2d43df),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x43cf9c,_0x3fd5b3,_0x2228ed,_0x5d20a1,_0x2822ee){
return _0x43cf9c={
'x':_0x3fd5b3,'y':_0x2228ed,'width':_0x5d20a1,'height':_0x2822ee,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x43cf9c
},this['objects']['push'](_0x43cf9c),_0x43cf9c;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x8d99df=ig['system']['tick'];
_0x8d99df>0x1/0x3c&&(_0x8d99df=0x1/0x3c),this['updateLocalTween'](_0x8d99df),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3ee560){

}
},'addLocalDelayedCall':function(_0x252b53,_0x213c0c){
this['addLocalTweenTo'](null,{

},_0x252b53,this['easeNone'],0x0,_0x213c0c);

},'addLocalTweenTo':function(_0x18843f,_0x1c3cc6,_0xbe1e90,_0x21a698,_0x3a7f1d,_0xabe711){
'undefined'==typeof _0x3a7f1d&&(_0x3a7f1d=0x0),'undefined'==typeof _0x21a698&&(_0x21a698=this['easeNone']),'undefined'==typeof _0xabe711&&(_0xabe711=null),_0xbe1e90={
'obj':_0x18843f,'endProperties':_0x1c3cc6,'duration':_0xbe1e90,'easing':_0x21a698,'delay':_0x3a7f1d,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0xabe711
};
for(var _0x537a06 in _0x1c3cc6)Object['hasOwnProperty']['call'](_0x1c3cc6,_0x537a06)&&(_0xbe1e90['startProperties'][_0x537a06]=_0x18843f[_0x537a06],_0xbe1e90['deltaProperties'][_0x537a06]=_0x1c3cc6[_0x537a06]-_0x18843f[_0x537a06]);
this['localTweens']['push'](_0xbe1e90);

},'updateLocalTween':function(_0x231bd4){
for(var _0x335170=0x0;
_0x335170<this['localTweens']['length'];
_0x335170++){
var _0x4c782a=this['localTweens'][_0x335170];
if(0x0<_0x4c782a['delay'])_0x4c782a['delay']-=_0x231bd4;
else{
_0x4c782a['elapsed']+=_0x231bd4;
for(var _0x6e2de8 in _0x4c782a['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x4c782a['deltaProperties'],_0x6e2de8)){
var _0xa6041a=_0x4c782a['deltaProperties'][_0x6e2de8],_0x261140=_0x4c782a['startProperties'][_0x6e2de8],_0x5dee50=_0x4c782a['easing'],_0x48e48c=_0x4c782a['elapsed']/_0x4c782a['duration'];
0x1<_0x48e48c&&(_0x48e48c=0x1),_0x48e48c=_0x5dee50(_0x48e48c),_0x4c782a['obj'][_0x6e2de8]=_0x261140+_0xa6041a*_0x48e48c;

}if(_0x4c782a['elapsed']>=_0x4c782a['duration']&&(this['localTweens']['splice'](_0x335170,0x1),_0x335170--,_0x4c782a['onComplete']))_0x4c782a['onComplete']();

}
}
},'quadOut':function(_0x2003f2){
return-_0x2003f2*(_0x2003f2-0x2);

},'quartOut':function(_0x3a6b61){
return-(--_0x3a6b61*_0x3a6b61*_0x3a6b61*_0x3a6b61-0x1);

},'backOut':function(_0x2a2454){
return(_0x2a2454-=0x1)*_0x2a2454*(2.70158*_0x2a2454+1.70158)+0x1;

},'easeNone':function(_0x4315fe){
return _0x4315fe;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x3a8016=ig['system']['context'];
_0x3a8016['fillStyle']='#ffffff',_0x3a8016['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x3a8016=0x0;
_0x3a8016<this['objects']['length'];
_0x3a8016++){
var _0x196f6f=this['objects'][_0x3a8016];
0x1<_0x196f6f['alpha']&&(_0x196f6f['alpha']=0x1);
if(0x0!=_0x196f6f['scaleX']&&0x0!=_0x196f6f['scaleY']&&0x0<_0x196f6f['alpha'])this[_0x196f6f['drawFunctionName']](_0x196f6f);

}
}
},'drawLogoShield':function(_0x209b7a){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1,this['logoCanvas']['height']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1);
var _0x19bd42=this['logoCanvas']['getContext']('2d'),_0x20cfe9=_0x209b7a['width']*_0x209b7a['scaleX'],_0x2301ac=_0x209b7a['height']*_0x209b7a['scaleY'],_0x5038dc=0x0,_0x3012fd=0x0;
_0x19bd42['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x19bd42['save'](),_0x19bd42['fillStyle']='#e35026',_0x19bd42['beginPath'](),_0x19bd42['moveTo'](_0x5038dc+0.06*_0x20cfe9,_0x3012fd),_0x19bd42['lineTo'](_0x5038dc+0.94*_0x20cfe9,_0x3012fd),_0x19bd42['lineTo'](_0x5038dc+0.86*_0x20cfe9,_0x3012fd+0.89*_0x2301ac),_0x19bd42['lineTo'](_0x5038dc+0.5*_0x20cfe9,_0x3012fd+_0x2301ac),_0x19bd42['lineTo'](_0x5038dc+0.14*_0x20cfe9,_0x3012fd+0.89*_0x2301ac),_0x19bd42['closePath'](),_0x19bd42['fill'](),_0x19bd42['fillStyle']='#ee652b',_0x19bd42['beginPath'](),_0x19bd42['moveTo'](_0x5038dc+0.5*_0x20cfe9,_0x3012fd+0.07*_0x2301ac),_0x19bd42['lineTo'](_0x5038dc+0.86*_0x20cfe9,_0x3012fd+0.07*_0x2301ac),_0x19bd42['lineTo'](_0x5038dc+0.79*_0x20cfe9,_0x3012fd+0.84*_0x2301ac),_0x19bd42['lineTo'](_0x5038dc+0.5*_0x20cfe9,_0x3012fd+0.92*_0x2301ac),_0x19bd42['closePath'](),_0x19bd42['fill'](),_0x19bd42['restore'](),_0x5038dc=ig['system']['width']/0x2+_0x209b7a['x']-_0x20cfe9/0x2,_0x3012fd=ig['system']['height']/0x2+_0x209b7a['y']-_0x2301ac/0x2,_0x19bd42=ig['system']['context'],_0x19bd42['globalAlpha']=_0x209b7a['alpha'],_0x19bd42['drawImage'](this['logoCanvas'],0x0,0x0,_0x20cfe9,_0x2301ac,_0x5038dc,_0x3012fd,_0x20cfe9,_0x2301ac),_0x19bd42['globalAlpha']=0x1;

},'drawLetterM':function(_0x473466){
var _0x399c0a=ig['system']['context'],_0x37b887=_0x473466['width']*_0x473466['scaleX'],_0x232e60=_0x473466['height']*_0x473466['scaleY'],_0x1cf715=ig['system']['width']/0x2+_0x473466['x']-_0x37b887/0x2,_0x14b3be=ig['system']['height']/0x2+_0x473466['y']-_0x232e60/0x2;
_0x399c0a['save'](),_0x399c0a['globalAlpha']=_0x473466['alpha'],_0x399c0a['fillStyle']='#ffffff',_0x399c0a['beginPath'](),_0x399c0a['moveTo'](_0x1cf715+0.25*_0x37b887,_0x14b3be+0.2*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.4*_0x37b887,_0x14b3be+0.2*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.5*_0x37b887,_0x14b3be+0.37*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.6*_0x37b887,_0x14b3be+0.2*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.75*_0x37b887,_0x14b3be+0.2*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.75*_0x37b887,_0x14b3be+0.7*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.6*_0x37b887,_0x14b3be+0.7*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.6*_0x37b887,_0x14b3be+0.45*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.5*_0x37b887,_0x14b3be+0.63*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.4*_0x37b887,_0x14b3be+0.45*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.4*_0x37b887,_0x14b3be+0.7*_0x232e60),_0x399c0a['lineTo'](_0x1cf715+0.25*_0x37b887,_0x14b3be+0.7*_0x232e60),_0x399c0a['closePath'](),_0x399c0a['fill'](),_0x399c0a['globalAlpha']=0x1,_0x399c0a['restore']();

},'drawText':function(_0x39dbab){
if(ig['splashLogoFontLoaded']){
var _0x2e72bd=ig['system']['context'],_0x5985fd=_0x39dbab['height']*_0x39dbab['scaleY'],_0x5574dc=ig['system']['width']/0x2+_0x39dbab['x'],_0x37234f=ig['system']['height']/0x2+_0x39dbab['y'];
_0x2e72bd['save'](),_0x2e72bd['globalAlpha']=_0x39dbab['alpha'],_0x39dbab=Math['round'](0x73/0x98*_0x5985fd);
var _0x5cce93=Math['round'](0x3e/0x98*_0x5985fd);
_0x2e72bd['textAlign']='left',_0x2e72bd['fillStyle']='#316198',_0x2e72bd['font']=_0x39dbab+'px\x20logofont',_0x2e72bd_0x2e72bd['font']=_0x5cce93+'px\x20logofont',_0x2e72bd['fillText']('HTML5\x20gaming\x20solutions',_0x5574dc-0.02*_0x5cce93,_0x37234f+_0x5985fd-0.1*_0x5cce93),_0x2e72bd['globalAlpha']=0x1,_0x2e72bd['restore']();

}
},'drawCover':function(_0x518cc7){
var _0xf26ef5=ig['system']['context'],_0x293c6b=ig['system']['width']/0x2+_0x518cc7['x'];
_0xf26ef5['save'](),_0xf26ef5['globalAlpha']=_0x518cc7['alpha'],_0xf26ef5['fillStyle']='#ffffff',_0xf26ef5['fillRect'](_0x293c6b-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0xf26ef5['globalAlpha']=0x1,_0xf26ef5['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x5e379c=function(_0x3dc132,_0x14a05b){
document['addEventListener']?_0x3dc132['addEventListener']('scroll',_0x14a05b,!0x1):_0x3dc132['attachEvent']('scroll',_0x14a05b);

},_0x42a464=function(_0x1c792f){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1c792f)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x229547=function(_0xcdfe5,_0x25f8ee){
_0xcdfe5['a']['style']['cssText']='max-width:none;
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
font:'+_0x25f8ee+';
';

},_0x56cc8c=function(_0x336a44){
var _0x2a2260=_0x336a44['a']['offsetWidth'],_0x5651bb=_0x2a2260+0x64;
return _0x336a44['f']['style']['width']=_0x5651bb+'px',_0x336a44['c']['scrollLeft']=_0x5651bb,_0x336a44['b']['scrollLeft']=_0x336a44['b']['scrollWidth']+0x64,_0x336a44['g']!==_0x2a2260?(_0x336a44['g']=_0x2a2260,!0x0):!0x1;

},_0x39c007=function(_0x2eeda2,_0x86776){
function _0x931f08(){
var _0x31ed8b=_0x45c40f;
_0x56cc8c(_0x31ed8b)&&_0x31ed8b['a']['parentNode']&&_0x86776(_0x31ed8b['g']);

}var _0x45c40f=_0x2eeda2;
_0x5e379c(_0x2eeda2['b'],_0x931f08),_0x5e379c(_0x2eeda2['c'],_0x931f08),_0x56cc8c(_0x2eeda2);

},_0x552f2a=function(_0x59003e,_0x37c40d){
var _0x57ef1e=_0x37c40d||{

};
this['family']=_0x59003e,this['style']=_0x57ef1e['style']||'normal',this['weight']=_0x57ef1e['weight']||'normal',this['stretch']=_0x57ef1e['stretch']||'normal';

},_0x531906=function(){
return null===_0x181f8c&&(_0x181f8c=!!document['fonts']),_0x181f8c;

},_0x451870=function(){
if(null===_0x464c92){
var _0x242f55=document['createElement']('div');
try{
_0x242f55['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x606aa0){

}_0x464c92=''!==_0x242f55['style']['font'];

}return _0x464c92;

},_0x5405cf=function(_0x5a189e,_0x5dbf99){
return[_0x5a189e['style'],_0x5a189e['weight'],_0x451870()?_0x5a189e['stretch']:'','100px',_0x5dbf99]['join']('\x20');

},_0x220aef=null,_0x1d4eda=null,_0x464c92=null,_0x181f8c=null;
_0x552f2a['prototype']['load']=function(_0x515fda,_0x4b5455){
var _0x659c62=this,_0x3d9ae6=_0x515fda||'BESbswy',_0x16cbd4=0x0,_0xa9de21=_0x4b5455||0xbb8,_0x30dbc4=new Date()['getTime']();
return new Promise(function(_0x5abbe6,_0xdb969a){
var _0xd7ea8a;
if(_0xd7ea8a=_0x531906())null===_0x1d4eda&&(_0x531906()&&/Apple/['test'](window['navigator']['vendor'])?(_0xd7ea8a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1d4eda=!!_0xd7ea8a&&0x25b>parseInt(_0xd7ea8a[0x1],0xa)):_0x1d4eda=!0x1),_0xd7ea8a=!_0x1d4eda;
if(_0xd7ea8a){
_0xd7ea8a=new Promise(function(_0x3511ad,_0x552561){
function _0xfc60a4(){
new Date()['getTime']()-_0x30dbc4>=_0xa9de21?_0x552561(Error(''+_0xa9de21+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5405cf(_0x659c62,'\x22'+_0x659c62['family']+'\x22'),_0x3d9ae6)['then'](function(_0x22e7ef){
0x1<=_0x22e7ef['length']?_0x3511ad():setTimeout(_0xfc60a4,0x19);

},_0x552561);

}_0xfc60a4();

});
var _0x1b5854=new Promise(function(_0x3c0f82,_0x1a5bd1){
_0x16cbd4=setTimeout(function(){
_0x1a5bd1(Error(''+_0xa9de21+'ms\x20timeout\x20exceeded'));

},_0xa9de21);

});
Promise['race']([_0x1b5854,_0xd7ea8a])['then'](function(){
clearTimeout(_0x16cbd4),_0x5abbe6(_0x659c62);

},_0xdb969a);

}else{
var _0xa8b457=function(){
function _0x54e8f0(){
var _0x307488;
if(_0x307488=-0x1!=_0x271f14&&-0x1!=_0x555b2a||-0x1!=_0x271f14&&-0x1!=_0x130ce4||-0x1!=_0x555b2a&&-0x1!=_0x130ce4)(_0x307488=_0x271f14!=_0x555b2a&&_0x271f14!=_0x130ce4&&_0x555b2a!=_0x130ce4)||(null===_0x220aef&&(_0x307488=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x220aef=!!_0x307488&&(0x218>parseInt(_0x307488[0x1],0xa)||0x218===parseInt(_0x307488[0x1],0xa)&&0xb>=parseInt(_0x307488[0x2],0xa))),_0x307488=_0x220aef&&(_0x271f14==_0x38798e&&_0x555b2a==_0x38798e&&_0x130ce4==_0x38798e||_0x271f14==_0x2e1140&&_0x555b2a==_0x2e1140&&_0x130ce4==_0x2e1140||_0x271f14==_0x5f2b2a&&_0x555b2a==_0x5f2b2a&&_0x130ce4==_0x5f2b2a)),_0x307488=!_0x307488;
_0x307488&&(_0x5e9153['parentNode']&&_0x5e9153['parentNode']['removeChild'](_0x5e9153),clearTimeout(_0x16cbd4),_0x5abbe6(_0x659c62));

}function _0xd01edf(){
if(new Date()['getTime']()-_0x30dbc4>=_0xa9de21)_0x5e9153['parentNode']&&_0x5e9153['parentNode']['removeChild'](_0x5e9153),_0xdb969a(Error(''+_0xa9de21+'ms\x20timeout\x20exceeded'));
else{
var _0x12b7ff=document['hidden'];
if(!0x0===_0x12b7ff||void 0x0===_0x12b7ff)_0x271f14=_0x472372['a']['offsetWidth'],_0x555b2a=_0x44e2e1['a']['offsetWidth'],_0x130ce4=_0x39384a['a']['offsetWidth'],_0x54e8f0();
_0x16cbd4=setTimeout(_0xd01edf,0x32);

}
}var _0x472372=new _0x42a464(_0x3d9ae6),_0x44e2e1=new _0x42a464(_0x3d9ae6),_0x39384a=new _0x42a464(_0x3d9ae6),_0x271f14=-0x1,_0x555b2a=-0x1,_0x130ce4=-0x1,_0x38798e=-0x1,_0x2e1140=-0x1,_0x5f2b2a=-0x1,_0x5e9153=document['createElement']('div');
_0x5e9153['dir']='ltr',_0x229547(_0x472372,_0x5405cf(_0x659c62,'sans-serif')),_0x229547(_0x44e2e1,_0x5405cf(_0x659c62,'serif')),_0x229547(_0x39384a,_0x5405cf(_0x659c62,'monospace')),_0x5e9153['appendChild'](_0x472372['a']),_0x5e9153['appendChild'](_0x44e2e1['a']),_0x5e9153['appendChild'](_0x39384a['a']),document['body']['appendChild'](_0x5e9153),_0x38798e=_0x472372['a']['offsetWidth'],_0x2e1140=_0x44e2e1['a']['offsetWidth'],_0x5f2b2a=_0x39384a['a']['offsetWidth'],_0xd01edf(),_0x39c007(_0x472372,function(_0x5cc5c0){
_0x271f14=_0x5cc5c0,_0x54e8f0();

}),_0x229547(_0x472372,_0x5405cf(_0x659c62,'\x22'+_0x659c62['family']+'\x22,sans-serif')),_0x39c007(_0x44e2e1,function(_0x22c395){
_0x555b2a=_0x22c395,_0x54e8f0();

}),_0x229547(_0x44e2e1,_0x5405cf(_0x659c62,'\x22'+_0x659c62['family']+'\x22,serif')),_0x39c007(_0x39384a,function(_0x3bb5df){
_0x130ce4=_0x3bb5df,_0x54e8f0();

}),_0x229547(_0x39384a,_0x5405cf(_0x659c62,'\x22'+_0x659c62['family']+'\x22,monospace'));

};
document['body']?_0xa8b457():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0xe0a4fe(){
document['removeEventListener']('DOMContentLoaded',_0xe0a4fe),_0xa8b457();

}):document['attachEvent']('onreadystatechange',function _0x533cca(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x533cca),_0xa8b457();

});

}
});

},'object'===typeof module?module['exports']=_0x552f2a:(window['FontFaceObserver']=_0x552f2a,window['FontFaceObserver']['prototype']['load']=_0x552f2a['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x552f2a=document['createElement']('style'),_0x552f2a['type']='text/css',_0x552f2a['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x552f2a),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.popup.base')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'titleText':'POPUP','zIndex':0x3e7,'alpha':0x0,'isActive':!0x1,'children':[],'showInit':!0x0,'gradientColors':['#7e7e7e','#424242','#141414'],'init':function(_0xe1afd,_0x500266,_0x29778d){
this['parent'](_0xe1afd,_0x500266,_0x29778d),this['setup'](),ig['game']['sortEntitiesDeferred'](),this['gradientColors']=[ig['hexToRgb'](this['gradientColors'][0x0],0.7)['stringVer'](),ig['hexToRgb'](this['gradientColors'][0x1],0.7)['stringVer'](),ig['hexToRgb'](this['gradientColors'][0x2],0.7)['stringVer']()],this['showInit']&&this['show']();

},'setup':function(){
this['initButtons']();

},'initButtons':function(){

},'spawnChild':function(_0x2f68f0,_0x16cc3d,_0x1e8bcf,_0x4af93b){
var _0x36e3b6='string'===typeof _0x2f68f0?ig['global'][_0x2f68f0]:_0x2f68f0;
if(!_0x36e3b6)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x2f68f0;
return _0x2f68f0=ig['game']['spawnEntity'](_0x36e3b6,_0x16cc3d,_0x1e8bcf,_0x4af93b||{

}),_0x2f68f0['parentName']=this['titleText'],this['children']['push'](_0x2f68f0),_0x2f68f0;

},'disableChild':function(){
for(var _0x5e74ef=0x0;
_0x5e74ef<this['children']['length'];
_0x5e74ef++){
var _0x549607=this['children'][_0x5e74ef];
_0x549607['disable']instanceof Function&&_0x549607['disable']();

}
},'enableChild':function(){
for(var _0x458da2=0x0;
_0x458da2<this['children']['length'];
_0x458da2++){
var _0x27126d=this['children'][_0x458da2];
_0x27126d['enable']instanceof Function&&_0x27126d['enable']();

}
},'hide':function(){
this['isActive']=!0x1;
for(var _0x37c2a6=0x0;
_0x37c2a6<this['children']['length'];
_0x37c2a6++){
var _0x219ea6=this['children'][_0x37c2a6];
_0x219ea6['hide']instanceof Function&&_0x219ea6['hide']();

}this['tween']({
'alpha':0x0
},0.2,{
'onComplete':this['onHide']['bind'](this)
})['start']();

},'show':function(){
ig['game']['playSfx']('popup'),this['tween']({
'alpha':0x1
},0.2,{
'onComplete':function(){
this['isActive']=!0x0,this['onShow']();

}['bind'](this)
})['start']();

},'kill':function(){
this['parent'](),this['children']['forEach'](function(_0x39d86a){
_0x39d86a['kill']();

});

},'onHide':function(){

},'onClose':function(){

},'onShow':function(){
for(var _0x530087=0x0;
_0x530087<this['children']['length'];
_0x530087++){
var _0x947ab1=this['children'][_0x530087];
_0x947ab1['show']instanceof Function&&_0x947ab1['show']();

}
},'draw':function(){
this['parent']();
var _0x21c9cf,_0x2b8078,_0x94bc73;
_0x21c9cf=ig['system']['width'],_0x2b8078=ig['system']['height'],_0x21c9cf/=0x2,_0x94bc73=_0x2b8078/0x2,_0x2b8078=ig['system']['context'],_0x2b8078['save'](),0x1!=this['alpha']&&(_0x2b8078['globalAlpha']=this['alpha']),_0x21c9cf=_0x2b8078['createRadialGradient'](_0x21c9cf,_0x94bc73,0xc8,_0x21c9cf,_0x94bc73,0x2bc),_0x21c9cf['addColorStop'](0x0,this['gradientColors'][0x0]),_0x21c9cf['addColorStop'](0.5,this['gradientColors'][0x1]),_0x21c9cf['addColorStop'](0x1,this['gradientColors'][0x2]),_0x2b8078['fillStyle']=_0x21c9cf,_0x2b8078['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawTitle'](),_0x2b8078['restore']();

},'drawTitle':function(){
var _0x29b5db=ig['system']['context'],_0x4b1431=ig['system']['width']/0x2,_0xac1352=ig['system']['height']/0x2;
_0x29b5db['fillStyle']='#000',_0x29b5db['font']='120px\x20rajdhani',_0x29b5db['textAlign']='center',_0x29b5db['textBaseline']='middle',_0x29b5db['fillText'](this['titleText'],_0x4b1431-0x3,_0xac1352+0x3-0xc8),_0x29b5db['fillStyle']='#fff',_0x29b5db['fillText'](this['titleText'],_0x4b1431,_0xac1352-0xc8);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.settings')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupSettings=EntityPopup['extend']({
'titleText':_STRINGS['Game']['SETTINGS'],'gradientColors':['#484848','#424242','#141414'],'initButtons':function(){
var _0x35f5ef=0x0,_0xf974da;
_0xf974da=this['spawnChild'](EntityButtonSound,0x0,_0x35f5ef,{
'zIndex':this['zIndex']+0x1,'anchor':'center','align':'center','scale':{
'x':0x2,'y':0x2
}
}),_0x35f5ef+=0x78+_0xf974da['size']['y'],this['spawnChild'](EntityButtonText,0x0,_0x35f5ef,{
'test':!0x0,'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickClose']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['close']
});

},'update':function(){
this['parent']();

},'draw':function(){
var _0x5224d4,_0x4cd2cb,_0x4d7d4a,_0x12a3ec,_0x507e1c,_0x4a7cda;
_0x5224d4=ig['system']['width'],_0x4cd2cb=ig['system']['height'],_0x507e1c=_0x5224d4/0x2,_0x4a7cda=_0x4cd2cb/0x2;
var _0x2d847c=ig['system']['context'];
_0x2d847c['save'](),0x1!=this['alpha']&&(_0x2d847c['globalAlpha']=this['alpha']);
var _0x5a18cc=_0x2d847c['createRadialGradient'](_0x507e1c,_0x4a7cda,0xc8,_0x507e1c,_0x4a7cda,0x2bc);
_0x5a18cc['addColorStop'](0x0,this['gradientColors'][0x0]),_0x5a18cc['addColorStop'](0.5,this['gradientColors'][0x1]),_0x5a18cc['addColorStop'](0x1,this['gradientColors'][0x2]),_0x2d847c['fillStyle']=_0x5a18cc,_0x2d847c['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x2d847c['fillStyle']='#000',_0x2d847c['font']='120px\x20rajdhani',_0x2d847c['textAlign']='center',_0x2d847c['textBaseline']='middle',_0x5224d4=_0x2d847c['measureText'](this['titleText'])['width']+0x190+0x0,_0x4cd2cb=0x82,_0x4d7d4a=_0x507e1c-_0x5224d4/0x2-0x0,_0x12a3ec=_0x4a7cda-0xd2-_0x4cd2cb/0x2,_0x5a18cc=_0x2d847c['createLinearGradient'](_0x4d7d4a,0x0,_0x4d7d4a+_0x5224d4,0x0),_0x5a18cc['addColorStop'](0x0,'rgba(0,0,0,0)'),_0x5a18cc['addColorStop'](0.4,'#000'),_0x5a18cc['addColorStop'](0.6,'#000'),_0x5a18cc['addColorStop'](0x1,'rgba(0,0,0,0)'),_0x2d847c['fillStyle']=_0x5a18cc,_0x2d847c['fillRect'](_0x4d7d4a,_0x12a3ec,_0x5224d4,_0x4cd2cb),_0x2d847c['fillText'](this['titleText'],_0x507e1c-0x3,_0x4a7cda+0x3-0xc8),_0x2d847c['fillStyle']='#fff',_0x2d847c['fillText'](this['titleText'],_0x507e1c,_0x4a7cda-0xc8),_0x2d847c['restore']();

},'onHide':function(){
this['onClose']();

},'onClickClose':function(){
this['hide']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.sfx-option')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupSfxOption=EntityPopup['extend']({
'titleText':'Sound\x20Option','initButtons':function(){
var _0x30be2b=0x0;
this['spawnChild'](EntityButtonText,0x0,_0x30be2b,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickSound1']['bind'](this),'imageColor':'#231f20','text':'Sound\x201'
}),_0x30be2b+=0x78,this['spawnChild'](EntityButtonText,0x0,_0x30be2b,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickSound2']['bind'](this),'imageColor':'#231f20','text':'Sound\x202'
}),_0x30be2b+=0x78,this['spawnChild'](EntityButtonText,0x0,_0x30be2b,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickSound3']['bind'](this),'imageColor':'#231f20','text':'Sound\x203'
}),this['spawnChild'](EntityButtonText,0x0,_0x30be2b+0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickSound4']['bind'](this),'imageColor':'#231f20','text':'Sound\x204'
});

},'onClickSound1':function(){
ig['global']['sfxLoop']='truck1',this['goToIngame']();

},'onClickSound2':function(){
ig['global']['sfxLoop']='truck2',this['goToIngame']();

},'onClickSound3':function(){
ig['global']['sfxLoop']='truck3',this['goToIngame']();

},'onClickSound4':function(){
ig['global']['sfxLoop']='truck4',this['goToIngame']();

},'goToIngame':function(){
this['kill'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelGameplay);

});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.background-item')['requires']('impact.entity')['defines'](function(){
EntityBackgroundItem=ig['Entity']['extend']({
'tag':'background-item','image':null,'zIndex':0x7,'offset':0x0,'offsetX':-0.5,'offsetY':-0x1,'scaleX':0x1,'scaleY':0x1,'costumScale':0.005,'sourceImagePos':{
'x':0x0,'y':0x0
},'currentLaneIndex':0x0,'spriteScale':0x1,'z':0x0,'segment':null,'frame':null,'visible':!0x1,'onRoad':!0x1,'timerOnActive':0x0,'debugger':!0x1,'init':function(_0x475489,_0x41c3f8,_0x4e9833){
this['parent'](_0x475489,_0x41c3f8,_0x4e9833),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
}),this['frame']={
'x':this['sourceImagePos']['x'],'y':this['sourceImagePos']['y'],'w':this['size']['x'],'h':this['size']['y'],'ox':0x0,'oy':0x0,'data':this['image']['data']
},ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['visible']&&(this['timerOnActive']+=ig['system']['tick'],0x1<this['timerOnActive']&&(this['visible']=!0x1));

},'updateIndex':function(_0x37b884){
this['zIndex']=_0x37b884?_0x37b884:0x8,ig['game']['sortEntitiesDeferred']();

},'setProperties':function(_0x6e7335,_0xa15184,_0x526303,_0x92f2fa,_0x47cd92,_0x3fb3e0,_0x32d570,_0x221ceb){
this['segment']=_0x6e7335,this['spriteScale']=_0xa15184,this['destX']=_0x526303,this['destY']=_0x92f2fa,this['offsetX']=_0x47cd92,this['offsetY']=_0x3fb3e0,this['clipY']=_0x32d570,this['visible']||this['updateIndex'](_0x221ceb),this['timerOnActive']=0x0,this['visible']=!0x0;

},'render':function(){
var _0x1b7c81=this['costumScale'],_0x4ffc1c=ig['system']['context'],_0x44cb4f=this['frame']['w']*this['spriteScale']*this['road']['width']/0x2*this['road']['characterScale']*_0x1b7c81*this['road']['roadWidth'],_0x1b7c81=this['frame']['h']*this['spriteScale']*this['road']['width']/0x2*this['road']['characterScale']*_0x1b7c81*this['road']['roadWidth'];
this['destX']+=_0x44cb4f*(this['offsetX']||0x0),this['destY']+=_0x1b7c81*(this['offsetY']||0x0);
var _0x200034=this['clipY']?Math['max'](0x0,this['destY']+_0x1b7c81-this['clipY']):0x0,_0x2495a=_0x1b7c81-_0x200034,_0x187bcd=this['road']['pos']['x']-0.5*_0x44cb4f,_0x12ab09=this['road']['pos']['y']+0.15*_0x1b7c81,_0x34d914=this['destX']+0.5*_0x44cb4f,_0x12a4c7=this['destY'];
_0x200034<_0x1b7c81&&(_0x4ffc1c['save'](),_0x4ffc1c['translate'](_0x34d914,_0x12a4c7),ig['packer']?this['image']['drawImage'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x200034/_0x1b7c81,_0x187bcd,_0x12ab09,_0x44cb4f,_0x2495a):_0x4ffc1c['drawImage'](this['frame']['data'],this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x200034/_0x1b7c81,_0x187bcd,_0x12ab09,_0x44cb4f,_0x2495a),_0x4ffc1c['restore'](),_0x4ffc1c['save'](),_0x187bcd+=_0x34d914,_0x12ab09+=_0x12a4c7,_0x34d914=ig['deg2pointline'](this['road']['sunPos']['x'],this['road']['sunPos']['y'],_0x187bcd+_0x44cb4f/0x2,_0x12ab09+_0x2495a)-0x5a,_0x34d914=ig['deg2rad'](_0x34d914),_0x34d914=Math['tan'](_0x34d914),_0x4ffc1c['setTransform'](0x1,0x0,_0x34d914,-0x1,0x0,0x0),_0x2495a*=0.5,_0x34d914=Math['round'](0x1*_0x44cb4f-_0x2495a*-_0x34d914),_0x4ffc1c['shadowColor']='rgba(0,0,0,0.7)',_0x4ffc1c['shadowOffsetX']=_0x187bcd+_0x44cb4f-_0x34d914,_0x4ffc1c['shadowOffsetY']=_0x12ab09+2.8*_0x2495a,this['image']['drawImage'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x200034/_0x1b7c81,0x0,0x0,_0x44cb4f,_0x2495a),_0x4ffc1c['restore']());

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),this['visible']&&this['render'](),this['debugger']&&(ig['system']['context']['strokeStyle']='blue',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']),this['road']&&(ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['road']['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['road']['pos']['y']['round']()+this['road']['height']['round']()-ig['game']['screen']['y'])-0.5,ig['system']['width']*ig['system']['scale'],0x2*ig['system']['scale']))),ig['system']['context']['restore']();

},'onHitCallback':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.road')['requires']('impact.entity','game.entities.objects.background-item')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'zIndex':0x5,'size':{
'x':0x438,'y':0x12c
},'plants':[new ig['Image']('media/graphics/sprites/roadside/bush.png')],'trees':[new ig['Image']('media/graphics/sprites/roadside/tree1.png'),new ig['Image']('media/graphics/sprites/roadside/tree2.png'),new ig['Image']('media/graphics/sprites/roadside/tree3.png')],'houses':[new ig['Image']('media/graphics/sprites/roadside/house1.png'),new ig['Image']('media/graphics/sprites/roadside/house2.png'),new ig['Image']('media/graphics/sprites/roadside/house3.png')],'textures':[new ig['Image']('media/graphics/sprites/textures/grass_1.png'),new ig['Image']('media/graphics/sprites/textures/grass_2.png'),new ig['Image']('media/graphics/sprites/textures/roadbase.png'),new ig['Image']('media/graphics/sprites/textures/roadside.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_1.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_2.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_3.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_4.png')],'endViewPosY':0x0,'debugger':!0x1,'init':function(_0x1a9e55,_0x433b15,_0x4b4eb7){
this['parent'](_0x1a9e55,_0x433b15,_0x4b4eb7),this['size']['x']=ig['responsive']['originalWidth'],this['initProps'](),this['initShadowLayer'](),this['initBackgroundLayer'](),this['preparePattern'](),this['reset']();

},'initShadowLayer':function(){
this['shadowCanvas']=document['createElement']('canvas'),this['shadowCanvas']['width']=ig['responsive']['originalWidth'],this['shadowCanvas']['height']=ig['responsive']['originalHeight'],this['shadowContext']=this['shadowCanvas']['getContext']('2d');

},'initBackgroundLayer':function(){
this['bgCanvas']=document['createElement']('canvas'),this['bgCanvas']['width']=ig['responsive']['originalWidth'],this['bgCanvas']['height']=ig['responsive']['originalHeight'],this['bgContext']=this['bgCanvas']['getContext']('2d');

},'resizeShadowLayer':function(){
this['bgCanvas']['width']=ig['system']['width'],this['bgCanvas']['height']=ig['system']['height'];

},'resizeBackgroundLayer':function(){
this['shadowCanvas']['width']=ig['system']['width'],this['shadowCanvas']['height']=ig['system']['height'];

},'clearShadowLayer':function(){
this['shadowContext']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'clearBackgroundLayer':function(){
this['shadowContext']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'preparePattern':function(){

},'offsetShake':{
'x':0x0,'y':0x0
},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=ig['responsive']['originalWidth'],this['height']=ig['responsive']['originalHeight'],this['size']={
'x':this['width'],'y':this['height']
},this['segments']=[],this['ctx']=ig['system']['context'],this['resolution']=this['sprites']=this['background']=null,this['roadWidth']=ig['responsive']['originalWidth']+0x64,this['roadLength']=0x12c,this['segmentLength']=0xfa,this['trackLength']=this['rumbleLength']=0x1,this['lanes']=0x3,this['lanesPosX']=[-0.67,0x0,0.67],this['currentLaneIndex']=0x1,this['fieldOfView']=0x78,this['cameraHeight']=1.25*ig['responsive']['originalWidth'],this['cameraDepth']=null,this['drawDistance']=0x28,this['playerX']=0x0,this['playerZ']=null,this['fogDensity']=0x3,this['fogDensity2']=0x14,this['fogDensity3']=0x4,this['fog3Distace']=this['drawDistance']-0x3,this['speed']=this['position']=0x0,this['maxSpeed']=this['segmentLength']/this['step'],this['accel']=this['maxSpeed']/0x5,this['breaking']=-this['maxSpeed'],this['decel']=-this['maxSpeed']/0x5,this['offRoadDecel']=-this['maxSpeed']/0x2,this['offRoadLimit']=this['maxSpeed']/0x4,this['characterScale']=0x1,this['sunPos']={
'x':ig['system']['width']/0x2,'y':0x0
},this['offsetSun']={
'x':0x46,'y':0x0
},this['leftSideItem']=!0x0;

},'reset':function(_0x589126){
_0x589126=_0x589126||{

},this['width']=this['toInt'](_0x589126['width'],this['width']),this['height']=this['toInt'](_0x589126['height'],this['height']),this['lanes']=this['toInt'](_0x589126['lanes'],this['lanes']),this['roadWidth']=this['toInt'](_0x589126['roadWidth'],this['roadWidth']),this['cameraHeight']=this['toInt'](_0x589126['cameraHeight'],this['cameraHeight']),this['drawDistance']=this['toInt'](_0x589126['drawDistance'],this['drawDistance']),this['fogDensity']=this['toInt'](_0x589126['fogDensity'],this['fogDensity']),this['fieldOfView']=this['toInt'](_0x589126['fieldOfView'],this['fieldOfView']),this['segmentLength']=this['toInt'](_0x589126['segmentLength'],this['segmentLength']),this['rumbleLength']=this['toInt'](_0x589126['rumbleLength'],this['rumbleLength']),this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['resolution']=this['height']/ ig['responsive']['originalHeight'],(0x0==this['segments']['length']||_0x589126['segmentLength']||_0x589126['rumbleLength'])&&this['resetRoad']();

},'resetRoad':function(){
this['segments']=[];
for(var _0x324d22=0x0;
_0x324d22<this['roadLength'];
_0x324d22++){
var _0x497203=null,_0x43197b,_0x137a30,_0x3fb578,_0x238f80=0x0,_0x5524a1=0.005,_0x290074=0xa;
if(_0x324d22>0.6*this['roadLength'])switch(_0x290074=0x5,_0x43197b=this['houses'],_0x137a30='houses',_0x3fb578=ig['random'](0x0,_0x43197b['length']-0x1),_0x3fb578){
case 0x0:_0x238f80=0x0,_0x5524a1=0.005;
break;
case 0x1:_0x238f80=0x0,_0x5524a1=0.005;
break;
case 0x2:_0x238f80=-0.2,_0x5524a1=0.005;

}else switch(_0x43197b=this['plants'],_0x137a30='plants',_0x3fb578=ig['random'](0x0,_0x43197b['length']-0x1),_0x3fb578){
case 0x0:_0x238f80=-0.4,_0x5524a1=0.005;

}_0x43197b=_0x43197b[_0x3fb578],_0x43197b={
'x':0x0,'y':0x0,'w':_0x43197b['width'],'h':_0x43197b['height'],'ox':0x0,'oy':0x0,'data':_0x43197b['data'],'sprite':_0x43197b
},0x0==_0x324d22%_0x290074&&(_0x497203=this['leftSideItem']?{
'frame':_0x43197b,'offset':-1.34+0.17+_0x238f80,'costumScale':0x0
}:{
'frame':_0x43197b,'offset':0.67-0.3-_0x238f80,'flip':!0x0,'costumScale':0x0
},_0x497203['costumScale']=_0x5524a1,_0x497203['tag']=_0x137a30,this['leftSideItem']=!this['leftSideItem'],_0x497203['side']=this['leftSideItem']?'left':'right'),_0x137a30=0x0==_0x324d22%0x2?0x1:0x0,_0x238f80=_0x324d22%0x5,_0x5524a1=-ig['randomFloat'](0x1,0x2),_0x290074=this['trees'][ig['randomInt'](0x0,this['trees']['length']-0x1)],this['segments']['push']({
'index':_0x324d22,'alpha':0x1,'p1':{
'world':{
'z':_0x324d22*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'z':(_0x324d22+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'backgroundItem':_0x497203,'texture':{
'grass':this['textures'][_0x137a30],'roadsideSc':_0x238f80
},'cars':[],'items':[],'spriteTree':{
'costumOffset':_0x5524a1,'frame':{
'x':0x0,'y':0x0,'w':_0x290074['width'],'h':_0x290074['height'],'ox':0x0,'oy':0x0,'data':_0x290074['data'],'sprite':_0x290074
},'offsetL':-1.34+0.17+_0x5524a1,'offsetR':0.67-0.3-_0x5524a1,'costumScale':0.008
},'obstacles':null,'fogColor':0x1==_0x137a30?'#739047':'#87a32f','color':~~(_0x324d22/this['rumbleLength'])%0x2?{
'road':'#949496','road1':'#8c8b89','road2':'#605b58','ground':'#778a52','rumble':'#fff','lane':'#e7e6e6'
}:{
'road':'#949496','road1':'#8c8b89','road2':'#605b58','ground':'#687b44','rumble':'#fff'
}
});

}this['trackLength']=this['segments']['length']*this['segmentLength'];

},'startShake':function(_0x3b9f20){
this['offsetShake']=_0x3b9f20;

},'stopShake':function(){
this['offsetShake']={
'x':0x0,'y':0x0
};

},'findSegment':function(_0x23b9fd){
return this['segments'][~~(_0x23b9fd/this['segmentLength'])%this['segments']['length']];

},'endViewSegment':null,'scanEndView':0x0,'updateEndViewPosY':function(_0x8eb9b9){
this['endViewPosY']=0xa*(Math['floor'](this['pos']['y']+_0x8eb9b9['p1']['screen']['y'])/0xa);

},'renderBackgroundLayer':function(){
this['clearBackgroundLayer'](),this['resizeBackgroundLayer'](),this['bgContext']['save'](),ig['game']['manager']&&ig['game']['manager']['drawBackground'](this['bgContext']),this['bgContext']['shadowColor']='#76a143',this['bgContext']['shadowBlur']=0x32,this['bgContext']['fillStyle']='#76a143';
for(var _0x5a55c4=0x0;
0x5>_0x5a55c4;
_0x5a55c4++)this['bgContext']['fillRect'](0x0,this['endViewPosY']-0xa,ig['system']['width'],0x32);
this['bgContext']['restore']();

},'counterDebug':0x0,'renderRoad':function(_0x175896){
this['counterDebug']=0x0,this['pos']['y']=~~this['pos']['y'];
var _0x28c243=this['findSegment'](this['position']),_0x2d337a,_0x36ee3c,_0x2765a8,_0x2897c2,_0x41eb55;
this['ctx']['drawImage'](this['bgCanvas'],this['offsetShake']['x'],this['offsetShake']['y']),this['clearShadowLayer']();
for(_0x2d337a=0x0;
_0x2d337a<this['drawDistance'];
_0x2d337a++)_0x36ee3c=this['segments'][(_0x28c243['index']+_0x2d337a)%this['segments']['length']],_0x36ee3c['looped']=_0x36ee3c['index']<_0x28c243['index'],_0x36ee3c['fog']={
'base':this['exponentialFog'](_0x2d337a/this['drawDistance'],this['fogDensity']),'side':this['exponentialFog'](_0x2d337a/this['drawDistance'],this['fogDensity2']),'item':_0x2d337a<this['fog3Distace']?0x1:this['exponentialFog']((_0x2d337a-this['fog3Distace'])/0x3,this['fogDensity3'])
},this['project'](_0x36ee3c['p1'],_0x175896*this['roadWidth'],this['cameraHeight'],this['position']-(_0x36ee3c['looped']?this['trackLength']:0x0),this['cameraDepth'],this['width'],this['height'],this['roadWidth'],this['offsetShake']),this['project'](_0x36ee3c['p2'],_0x175896*this['roadWidth'],this['cameraHeight'],this['position']-(_0x36ee3c['looped']?this['trackLength']:0x0),this['cameraDepth'],this['width'],this['height'],this['roadWidth'],this['offsetShake']),_0x2d337a+0x1==this['drawDistance']&&0x5>this['scanEndView']&&(this['updateEndViewPosY'](_0x36ee3c),this['scanEndView']++,this['renderBackgroundLayer']()),_0x36ee3c['p1']['camera']['z']<=this['cameraDepth']||_0x36ee3c['p2']['screen']['y']>=_0x36ee3c['p1']['screen']['y']||this['segment'](_0x36ee3c,this['ctx'],this['width'],this['lanes'],_0x36ee3c['p1']['screen']['x'],_0x36ee3c['p1']['screen']['y'],_0x36ee3c['p1']['screen']['w'],_0x36ee3c['p2']['screen']['x'],_0x36ee3c['p2']['screen']['y'],_0x36ee3c['p2']['screen']['w'],_0x36ee3c['fog'],_0x36ee3c['color'],_0x36ee3c['texture']['grass'],_0x36ee3c['fogColor'],_0x2d337a+0x1==this['drawDistance']||_0x2d337a+0xa==this['drawDistance']);
for(_0x2d337a=this['drawDistance']-0x1;
0x0<_0x2d337a;
_0x2d337a--){
_0x36ee3c=this['segments'][(_0x28c243['index']+_0x2d337a)%this['segments']['length']];
if(_0x36ee3c['items'])for(_0x2765a8=0x0;
_0x2765a8<_0x36ee3c['items']['length'];
_0x2765a8++){
var _0x27c877=_0x36ee3c['items'][_0x2765a8];
_0x27c877['isActive']?(roadItem=_0x27c877,spriteFrame=roadItem['frame'],_0x175896=this['interpolate'](_0x36ee3c['p1']['screen']['scale'],_0x36ee3c['p2']['screen']['scale'],0x0),_0x2897c2=this['interpolate'](_0x36ee3c['p1']['screen']['x'],_0x36ee3c['p2']['screen']['x'],0x0)+_0x175896*roadItem['offset']*this['roadWidth']*this['width']/0x2,_0x41eb55=this['interpolate'](_0x36ee3c['p1']['screen']['y'],_0x36ee3c['p2']['screen']['y'],0x0),this['prepareItem'](_0x36ee3c,_0x27c877,this['width'],this['height'],this['roadWidth'],spriteFrame,_0x175896,_0x2897c2,_0x41eb55,roadItem['offsetX'],-0x1,_0x36ee3c['clip'],roadItem['scaleX'])):_0x36ee3c['items']['splice'](_0x36ee3c['items']['indexOf'](_0x27c877),0x1);

}_0x36ee3c['spriteTree']&&(_0x2765a8=_0x36ee3c['spriteTree'],_0x175896=_0x36ee3c['p1']['screen']['scale'],_0x41eb55=_0x36ee3c['p1']['screen']['y'],_0x2765a8['fog']=_0x36ee3c['fog']['item'],_0x2897c2=_0x36ee3c['p1']['screen']['x']+_0x175896*_0x2765a8['offsetL']*this['roadWidth']*this['width']/0x2,this['preparetree'](_0x2765a8,this['width'],this['height'],this['roadWidth'],_0x2765a8['frame'],_0x175896,_0x2897c2,_0x41eb55,_0x2765a8['offsetL'],-0x1,_0x36ee3c['clip'],!0x0),_0x2897c2=_0x36ee3c['p1']['screen']['x']+_0x175896*_0x2765a8['offsetR']*this['roadWidth']*this['width']/0x2,this['preparetree'](_0x2765a8,this['width'],this['height'],this['roadWidth'],_0x2765a8['frame'],_0x175896,_0x2897c2,_0x41eb55,_0x2765a8['offsetR'],-0x1,_0x36ee3c['clip'])),_0x36ee3c['backgroundItem']&&(_0x2765a8=_0x36ee3c['backgroundItem'],_0x175896=_0x36ee3c['p1']['screen']['scale'],_0x2897c2=_0x36ee3c['p1']['screen']['x']+_0x175896*_0x2765a8['offset']*this['roadWidth']*this['width']/0x2,_0x41eb55=_0x36ee3c['p1']['screen']['y'],_0x2765a8['fog']=_0x36ee3c['fog']['item'],this['prepareBgSprite'](_0x2765a8,this['width'],this['height'],this['roadWidth'],_0x2765a8['frame'],_0x175896,_0x2897c2,_0x41eb55,_0x2765a8['offset'],-0x1,_0x36ee3c['clip']));

}this['ctx']['globalAlpha']=0.3,this['ctx']['drawImage'](this['shadowCanvas'],0x0,0x0),this['ctx']['globalAlpha']=0x1;
for(_0x2d337a=this['drawDistance']-0x1;
0x0<_0x2d337a;
_0x2d337a--){
_0x36ee3c=this['segments'][(_0x28c243['index']+_0x2d337a)%this['segments']['length']],_0x36ee3c['spriteTree']&&(_0x36ee3c['spriteTree']['leftside']&&this['drawSprite'](_0x36ee3c['spriteTree']['leftside']),_0x36ee3c['spriteTree']['rightside']&&this['drawSprite'](_0x36ee3c['spriteTree']['rightside']));
if(_0x36ee3c['items']){
for(_0x2765a8=0x0;
_0x2765a8<_0x36ee3c['items']['length'];
_0x2765a8++)roadItem=_0x36ee3c['items'][_0x2765a8],this['drawSprite'](roadItem);

}_0x36ee3c['backgroundItem']&&this['drawSprite'](_0x36ee3c['backgroundItem']);

}
},'prepareItem':function(_0x115e3a,_0x52c3fa,_0x4a2e38,_0x4175d1,_0x2c76be,_0x3f980b,_0x40047c,_0x5ccd56,_0x41567d,_0x3b0053,_0x48d20a,_0x5035c7){
_0x4175d1=_0x52c3fa['costumScale'],_0x4a2e38=_0x3f980b['w']*_0x40047c*this['width']/0x2*this['characterScale']*_0x4175d1*_0x2c76be,_0x2c76be*=_0x3f980b['h']*_0x40047c*this['width']/0x2*this['characterScale']*_0x4175d1,_0x52c3fa['size']['x']=0.84*_0x4a2e38,_0x52c3fa['size']['y']=0.3*_0x2c76be,_0x52c3fa['pos']['x']=this['pos']['x']+_0x5ccd56+_0x52c3fa['size']['x']*(_0x52c3fa['offsetX']||0x0),_0x52c3fa['pos']['y']=this['pos']['y']+_0x41567d+0.2*_0x2c76be*(_0x52c3fa['offsetY']||0x0),_0x5ccd56+=_0x4a2e38*(_0x52c3fa['offsetX']||0x0),_0x41567d+=_0x2c76be*(_0x52c3fa['offsetY']||0x0),_0x52c3fa['isMove']=!0x0;
if(_0x52c3fa['pos']['y']-_0x3f980b['h']>=ig['system']['height'])_0x52c3fa['onHitCallback'](_0x52c3fa,!0x1);
else _0x40047c=_0x5035c7?Math['max'](0x0,_0x41567d+_0x2c76be-_0x5035c7):0x0,_0x5035c7=~~_0x4a2e38,_0x2c76be=~~(_0x2c76be-_0x40047c),_0x5ccd56=~~(this['pos']['x']+_0x5ccd56),_0x41567d=~~(this['pos']['y']+_0x41567d),_0x52c3fa['fog']=_0x115e3a['fog']['item'],_0x52c3fa['drawData']={
'x':_0x5ccd56,'y':_0x41567d,'w':_0x5035c7,'h':_0x2c76be,'ow':_0x3f980b['w'],'oh':_0x3f980b['h'],'pattern':_0x52c3fa['image']['canvasPattern']
},_0x115e3a=ig['deg2pointline'](this['sunPos']['x'],this['sunPos']['y'],_0x5ccd56+_0x5035c7/0x2,_0x41567d+_0x2c76be)-0x5a,_0x115e3a=ig['deg2rad'](_0x115e3a),_0x3f980b=~~(0x1*_0x5035c7-_0x2c76be*-Math['tan'](_0x115e3a)),this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x115e3a),-0x1,_0x5ccd56+_0x5035c7-_0x3f980b,_0x41567d+0x2*_0x2c76be),this['shadowContext']['drawImage'](_0x52c3fa['image']['shadow'],0x0,0x0,_0x5035c7,_0x2c76be),this['shadowContext']['resetTransform']();

},'drawSprite':function(_0x1e6d8e){
var _0x71a33f=_0x1e6d8e['drawData'];
_0x1e6d8e=_0x1e6d8e['fog'],0x0>_0x71a33f['x']+_0x71a33f['w']||_0x71a33f['x']>ig['system']['width']||(this['ctx']['save'](),this['ctx']['globalAlpha']=_0x1e6d8e,this['ctx']['translate'](_0x71a33f['x'],_0x71a33f['y']),this['ctx']['scale'](_0x71a33f['w']/_0x71a33f['ow'],_0x71a33f['h']/_0x71a33f['oh']),this['ctx']['fillStyle']=_0x71a33f['pattern'],this['ctx']['fillRect'](0x0,0x0,_0x71a33f['ow'],_0x71a33f['oh']),this['ctx']['restore']());

},'drawImageSprite':function(_0x31ab12){
var _0x3d380a=_0x31ab12['drawData'],_0x4284a0=_0x31ab12['fog'];
_0x31ab12=_0x31ab12['frame']['sprite'],0x0>_0x3d380a['x']+_0x3d380a['w']||_0x3d380a['x']>ig['system']['width']||(this['ctx']['save'](),this['ctx']['globalAlpha']=_0x4284a0,_0x31ab12['drawImage'](_0x3d380a['x'],_0x3d380a['y'],_0x3d380a['w'],_0x3d380a['h']),this['ctx']['restore']());

},'prepareBgSprite':function(_0x156ba0,_0x169324,_0x1a7017,_0x259f37,_0x10ce12,_0x8ddc7,_0x4872cb,_0x5138cf,_0x9ac39f,_0x21b9c0,_0x197c37){
_0x1a7017=_0x156ba0['costumScale'],_0x169324=_0x10ce12['w']*_0x8ddc7*this['width']/0x2*this['characterScale']*_0x1a7017*_0x259f37,_0x1a7017=_0x10ce12['h']*_0x8ddc7*this['width']/0x2*this['characterScale']*_0x1a7017*_0x259f37,_0x4872cb+=_0x169324*(_0x9ac39f||0x0),_0x5138cf+=_0x1a7017*(_0x21b9c0||0x0),_0x9ac39f=_0x197c37?Math['max'](0x0,_0x5138cf+_0x1a7017-_0x197c37):0x0,_0x21b9c0=~~_0x169324,_0x197c37=~~(_0x1a7017-_0x9ac39f),_0x259f37=~~(this['pos']['x']-0.5*_0x169324),_0x8ddc7=~~(this['pos']['y']+0.15*_0x1a7017),_0x9ac39f<_0x1a7017&&(_0x259f37+=~~(_0x4872cb+0.5*_0x169324),_0x8ddc7+=~~_0x5138cf,_0x9ac39f=ig['deg2pointline'](this['sunPos']['x']+('left'==_0x156ba0['side']?this['offsetSun']['x']:-this['offsetSun']['x']),this['sunPos']['y'],_0x259f37+_0x21b9c0/0x2,_0x8ddc7+_0x197c37)-0x5a,_0x4872cb=ig['deg2rad'](_0x9ac39f),_0x197c37*=0.5,_0x9ac39f='left'==_0x156ba0['side']?-0x0:0x0,_0x5138cf=~~(0x1*_0x21b9c0-_0x197c37*-Math['tan'](_0x4872cb)),this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x4872cb),-0x1,_0x259f37+_0x21b9c0-_0x5138cf+_0x9ac39f,_0x8ddc7+~~(_0x197c37*('houses'==_0x156ba0['tag']?2.9:2.8))),this['shadowContext']['drawImage'](_0x10ce12['sprite']['shadow'],0x0,0x0,_0x21b9c0,_0x197c37),this['shadowContext']['resetTransform'](),_0x156ba0['drawData']={
'x':_0x259f37,'y':_0x8ddc7,'w':_0x21b9c0,'h':0x2*_0x197c37,'ow':_0x10ce12['sprite']['width'],'oh':_0x10ce12['sprite']['height'],'pattern':_0x10ce12['sprite']['canvasPattern']
});

},'preparetree':function(_0x1a9b25,_0x5621e0,_0x112bd0,_0x50739e,_0x4b653a,_0x198b2b,_0x5d9860,_0x43502f,_0x11294a,_0x31552a,_0x511791,_0x19302f){
_0x112bd0=_0x1a9b25['costumScale'],_0x5621e0=_0x4b653a['w']*_0x198b2b*this['width']/0x2*this['characterScale']*_0x112bd0*_0x50739e,_0x112bd0=_0x4b653a['h']*_0x198b2b*this['width']/0x2*this['characterScale']*_0x112bd0*_0x50739e,_0x5d9860+=_0x5621e0*(_0x11294a||0x0),_0x43502f+=_0x112bd0*(_0x31552a||0x0),_0x11294a=_0x511791?Math['max'](0x0,_0x43502f+_0x112bd0-_0x511791):0x0,_0x31552a=~~_0x5621e0,_0x511791=~~(_0x112bd0-_0x11294a),_0x50739e=~~(this['pos']['x']-0.5*_0x5621e0),_0x198b2b=~~(this['pos']['y']+0.15*_0x112bd0),_0x11294a<_0x112bd0&&(_0x50739e+=~~(_0x5d9860+0.5*_0x5621e0),_0x198b2b+=~~_0x43502f,-0x14>_0x50739e+_0x31552a||_0x50739e>ig['system']['width']+0x14?_0x19302f?_0x1a9b25['leftside']=null:_0x1a9b25['rightside']=null:(_0x11294a=ig['deg2pointline'](this['sunPos']['x']+(_0x19302f?-this['offsetSun']['x']:this['offsetSun']['x']),this['sunPos']['y'],_0x50739e+_0x31552a/0x2,_0x198b2b+_0x511791)-0x5a,_0x5d9860=ig['deg2rad'](_0x11294a),_0x511791*=0.5,_0x43502f=~~(0x1*_0x31552a-_0x511791*-Math['tan'](_0x5d9860)),_0x11294a=_0x19302f?0x3c:-0x3c,this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x5d9860),-0x1,_0x50739e+_0x31552a-_0x43502f+_0x11294a,_0x198b2b+~~(2.8*_0x511791)),this['shadowContext']['drawImage'](_0x4b653a['sprite']['shadow'],0x0,0x0,_0x31552a,_0x511791),this['shadowContext']['resetTransform'](),_0x511791*=0x2,_0x19302f?(_0x1a9b25['leftside']={

},_0x1a9b25['leftside']['fog']=_0x1a9b25['fog'],_0x1a9b25['leftside']['drawData']={
'x':_0x50739e,'y':_0x198b2b,'w':_0x31552a,'h':_0x511791,'ow':_0x4b653a['sprite']['width'],'oh':_0x4b653a['sprite']['height'],'pattern':_0x4b653a['sprite']['canvasPattern']
}):(_0x1a9b25['rightside']={

},_0x1a9b25['rightside']['fog']=_0x1a9b25['fog'],_0x1a9b25['rightside']['drawData']={
'x':_0x50739e,'y':_0x198b2b,'w':_0x31552a,'h':_0x511791,'ow':_0x4b653a['sprite']['width'],'oh':_0x4b653a['sprite']['height'],'pattern':_0x4b653a['sprite']['canvasPattern']
})));

},'project':function(_0x4dfb11,_0x3d8fe5,_0x636705,_0x2c0e90,_0x527d4c,_0xfa955,_0x4871b5,_0x5d75b9,_0x31d2ac){
_0x4dfb11['camera']['x']=(_0x4dfb11['world']['x']||0x0)-_0x3d8fe5,_0x4dfb11['camera']['y']=(_0x4dfb11['world']['y']||0x0)-_0x636705,_0x4dfb11['camera']['z']=(_0x4dfb11['world']['z']||0x0)-_0x2c0e90,_0x4dfb11['screen']['scale']=_0x527d4c/_0x4dfb11['camera']['z'],_0x4dfb11['screen']['x']=~~(_0xfa955/0x2+_0x4dfb11['screen']['scale']*_0x4dfb11['camera']['x']*_0xfa955/0x2)+_0x31d2ac['x'],_0x4dfb11['screen']['y']=~~(_0x4871b5/0x2-_0x4dfb11['screen']['scale']*_0x4dfb11['camera']['y']*_0x4871b5/0x2+_0x31d2ac['y']),_0x4dfb11['screen']['w']=~~(_0x4dfb11['screen']['scale']*_0x5d75b9*(_0xfa955/0x2));

},'getItemCorX':function(_0x122a6b,_0xd6a90c){
return(this['pos']['x']+_0x122a6b+(this['pos']['x']+_0xd6a90c))/0x2;

},'segment':function(_0x1386cf,_0x258dda,_0x34127c,_0x52a99a,_0x233caf,_0x49e792,_0x4450c4,_0x37f102,_0xe20b82,_0x4b5a49,_0x329889,_0x4c4a50,_0x5439fb,_0x3e4f8d){
_0x34127c=this['laneMarkerWidth'](_0x4450c4,_0x52a99a);
var _0x2b0333=this['laneMarkerWidth'](_0x4b5a49,_0x52a99a),_0x509718=this['spaceRumbleWidth'](_0x4450c4,_0x52a99a),_0x4e8730=this['spaceRumbleWidth'](_0x4b5a49,_0x52a99a);
_0x258dda['save'](),0.01<_0x1386cf['fog']['side']&&(_0x258dda['fillStyle']=_0x5439fb['canvasPattern'],_0x258dda['setTransform'](ig['system']['width']/_0x5439fb['width'],0x0,0x0,(_0xe20b82-_0x49e792)/_0x5439fb['height'],0x0,this['pos']['y']+_0x49e792),_0x258dda['fillRect'](0x0,0x0,_0x5439fb['width'],_0x5439fb['height']),_0x258dda['resetTransform']()),this['fog2'](_0x258dda,_0x329889['side'],0x0,_0x49e792,ig['system']['width'],_0x49e792,ig['system']['width'],_0xe20b82,0x0,_0xe20b82,_0x3e4f8d),this['polygon'](_0x1386cf,_0x258dda,_0x233caf-_0x4450c4,_0x49e792,_0x233caf+_0x4450c4,_0x49e792,_0x37f102+_0x4b5a49,_0xe20b82,_0x37f102-_0x4b5a49,_0xe20b82,_0x4c4a50['road2'],{

}),this['polygon'](_0x1386cf,_0x258dda,_0x233caf-_0x4450c4+_0x509718,_0x49e792,_0x233caf-_0x4450c4+_0x34127c,_0x49e792,_0x37f102-_0x4b5a49+_0x2b0333,_0xe20b82,_0x37f102-_0x4b5a49+_0x4e8730,_0xe20b82,_0x4c4a50['rumble']),this['polygon'](_0x1386cf,_0x258dda,_0x233caf+_0x4450c4-_0x509718,_0x49e792,_0x233caf+_0x4450c4-_0x34127c,_0x49e792,_0x37f102+_0x4b5a49-_0x2b0333,_0xe20b82,_0x37f102+_0x4b5a49-_0x4e8730,_0xe20b82,_0x4c4a50['rumble']);
if(_0x4c4a50['lane']){
_0x5439fb=0x2*_0x4450c4/_0x52a99a,_0x3e4f8d=0x2*_0x4b5a49/_0x52a99a,_0x233caf=_0x233caf-_0x4450c4+_0x5439fb,_0x37f102=_0x37f102-_0x4b5a49+_0x3e4f8d;
for(_0x4b5a49=0x1;
_0x4b5a49<_0x52a99a;
_0x233caf+=_0x5439fb,_0x37f102+=_0x3e4f8d,_0x4b5a49++)this['polygon'](_0x1386cf,_0x258dda,_0x233caf-_0x34127c/0x2,_0x49e792,_0x233caf+_0x34127c/0x2,_0x49e792,_0x37f102+_0x2b0333/0x2,_0xe20b82,_0x37f102-_0x2b0333/0x2,_0xe20b82,_0x4c4a50['lane']);

}_0x258dda['restore'](),this['fog'](_0x258dda,0x0,_0x49e792,ig['system']['width'],_0xe20b82-_0x49e792,_0x329889['base'],'#74a245');

},'rumbleWidth':function(_0x2a2a8a,_0x2d9bd2){
return _0x2a2a8a/Math['max'](0x6,0x2*_0x2d9bd2);

},'spaceRumbleWidth':function(_0x4ab2d0,_0x1bcd05){
return _0x4ab2d0/Math['max'](0x28,0x2*_0x1bcd05);

},'getRoadWidth':function(_0x2504ec,_0x562803){
return 0x2*_0x2504ec/_0x562803;

},'laneMarkerWidth':function(_0x105582,_0x46c5bd){
return _0x105582/Math['max'](0x10,0x2*_0x46c5bd);

},'exponentialFog':function(_0x1eacb4,_0x50606f){
return 0x1/Math['pow'](Math['E'],_0x1eacb4*_0x1eacb4*_0x50606f);

},'toInt':function(_0x53e3bf,_0x37a9a7){
if(null!==_0x53e3bf){
var _0x9809dd=parseInt(_0x53e3bf,0xa);
if(!isNaN(_0x9809dd))return _0x9809dd;

}return this['toInt'](_0x37a9a7,0x0);

},'randomChoice':function(_0x537df0){
return _0x537df0[this['randomInt'](0x0,_0x537df0['length']-0x1)];

},'interpolate':function(_0x7b9e1c,_0x556214,_0x186729){
return _0x7b9e1c+(_0x556214-_0x7b9e1c)*_0x186729;

},'percentRemaining':function(_0x114df0,_0x54e454){
return _0x114df0%_0x54e454/_0x54e454;

},'randomInt':function(_0xfd014,_0xad1348){
return~~this['interpolate'](_0xfd014,_0xad1348,Math['random']());

},'overlap':function(_0x2adbc7,_0x2285ea,_0x54c87c,_0x3fe113,_0x376257){
return _0x376257=(_0x376257||0x1)/0x2,!(_0x2adbc7+_0x2285ea*_0x376257<_0x54c87c-_0x3fe113*_0x376257||_0x2adbc7-_0x2285ea*_0x376257>_0x54c87c+_0x3fe113*_0x376257);

},'updatePosition':function(_0x1a4a4d){
this['currentSpeed']=_0x1a4a4d,this['position']=~~this['increase'](this['position'],ig['system']['tick']*_0x1a4a4d,this['trackLength']);

},'polygon':function(_0x5760c2,_0x2f5f3d,_0x4a85e7,_0x1d5ea9,_0x2b371d,_0x3c49cb,_0x34c88f,_0x2b0ea6,_0x18d8f5,_0x4dd173,_0x2e9746,_0x2b0d40){
var _0x1aab1a=_0x2b0d40?_0x2b0d40:{

};
_0x2b0d40=_0x1aab1a['texture'],_0x1aab1a=_0x1aab1a['type'],_0x2f5f3d['fillStyle']=_0x2e9746;
if(_0x2b0d40)switch(_0x1aab1a){
case'roadbase':_0x2f5f3d['beginPath'](),_0x2f5f3d['moveTo'](this['pos']['x']+_0x4a85e7,this['pos']['y']+_0x1d5ea9),_0x2f5f3d['lineTo'](this['pos']['x']+_0x2b371d,this['pos']['y']+_0x3c49cb),_0x2f5f3d['lineTo'](this['pos']['x']+_0x34c88f,this['pos']['y']+_0x2b0ea6),_0x2f5f3d['lineTo'](this['pos']['x']+_0x18d8f5,this['pos']['y']+_0x4dd173),_0x2f5f3d['clip']();
break;
case'roadside':_0x1d5ea9=ig['deg2pointline'](_0x2b371d,_0x3c49cb,_0x34c88f,_0x2b0ea6)-0x5a,_0x1d5ea9=ig['deg2rad'](-_0x1d5ea9),_0x34c88f=this['pos']['x']+_0x2b371d-(this['pos']['x']+_0x4a85e7),_0x4a85e7=this['pos']['x']+_0x4a85e7+_0x34c88f/0x2,_0x3c49cb=this['pos']['y']+_0x3c49cb,_0x2b0ea6=this['pos']['y']+_0x2b0ea6-_0x3c49cb,_0x2b371d=_0x34c88f/0x1e,_0x2b0ea6/=0xbe,_0x2f5f3d['setTransform'](0x1,0x0,Math['tan'](_0x1d5ea9),0x1,_0x4a85e7,_0x3c49cb),_0x2f5f3d['scale'](_0x2b371d,_0x2b0ea6),_0x2f5f3d['fillStyle']=_0x2b0d40['patterns'][_0x5760c2['texture']['roadsideSc']],_0x2f5f3d['fillRect'](0x0,0x0,_0x2b0d40['width'],_0x2b0d40['height']);
break;
case'roadline':_0x2f5f3d['globalAlpha']=0.5,_0x1d5ea9=ig['deg2pointline'](_0x2b371d,_0x3c49cb,_0x34c88f,_0x2b0ea6)-0x5a,_0x1d5ea9=ig['deg2rad'](-_0x1d5ea9),_0x34c88f=this['pos']['x']+_0x2b371d-(this['pos']['x']+_0x4a85e7),_0x4a85e7=this['pos']['x']+_0x2b371d,_0x3c49cb=this['pos']['y']+_0x3c49cb,_0x2b0ea6=this['pos']['y']+_0x2b0ea6-_0x3c49cb,_0x2b371d=_0x34c88f/0x1e,_0x2b0ea6/=0xbe,_0x2f5f3d['setTransform'](0x1,0x0,Math['tan'](_0x1d5ea9),0x1,_0x4a85e7,_0x3c49cb),_0x2f5f3d['scale'](_0x2b371d,_0x2b0ea6),_0x2f5f3d['fillStyle']=_0x2b0d40['patterns'][_0x5760c2['texture']['roadsideSc']],_0x2f5f3d['fillRect'](0x0,0x0,_0x2b0d40['size']['x'],_0x2b0d40['size']['y']);

}else _0x2f5f3d['beginPath'](),_0x2f5f3d['moveTo'](this['pos']['x']+_0x4a85e7,this['pos']['y']+_0x1d5ea9),_0x2f5f3d['lineTo'](this['pos']['x']+_0x2b371d,this['pos']['y']+_0x3c49cb),_0x2f5f3d['lineTo'](this['pos']['x']+_0x34c88f,this['pos']['y']+_0x2b0ea6),_0x2f5f3d['lineTo'](this['pos']['x']+_0x18d8f5,this['pos']['y']+_0x4dd173),_0x2f5f3d['fill']();
_0x2f5f3d['resetTransform']();

},'fog2':function(_0x2e7b89,_0x34dd4a,_0x1753fd,_0x1d483d,_0x26fc0c,_0x126421,_0x40dd5c,_0x371b17,_0x4d0bd7,_0x4e75e6,_0x5dd0cf){
0x1>_0x34dd4a&&(_0x2e7b89['fillStyle']=_0x5dd0cf,_0x2e7b89['globalAlpha']=0x1-_0x34dd4a,_0x2e7b89['beginPath'](),_0x2e7b89['moveTo'](_0x1753fd,this['pos']['y']+_0x1d483d),_0x2e7b89['lineTo'](_0x26fc0c,this['pos']['y']+_0x126421),_0x2e7b89['lineTo'](_0x40dd5c,this['pos']['y']+_0x371b17),_0x2e7b89['lineTo'](_0x4d0bd7,this['pos']['y']+_0x4e75e6),_0x2e7b89['closePath'](),_0x2e7b89['fill'](),_0x2e7b89['globalAlpha']=0x1);

},'fog':function(_0x2dbd11,_0x27056c,_0x2cc4ff,_0x48d8bb,_0x21c429,_0x3eedc7,_0x4d08fa){
0x1>_0x3eedc7&&(_0x2dbd11['globalAlpha']=0x1-_0x3eedc7,_0x2dbd11['fillStyle']=_0x4d08fa,_0x2dbd11['fillRect'](0x0,this['pos']['y']+_0x2cc4ff,ig['system']['width'],_0x21c429),_0x2dbd11['globalAlpha']=0x1);

},'increase':function(_0x531dd6,_0x3c8c02,_0x37c379){
for(_0x531dd6+=_0x3c8c02;
_0x531dd6>=_0x37c379;
)_0x531dd6-=_0x37c379;
for(;
0x0>_0x531dd6;
)_0x531dd6+=_0x37c379;
return _0x531dd6;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.tutorial-hand')['requires']('impact.entity')['defines'](function(){
EntityTutorialHand=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/ui/hand.png'),'handOffset':{
'x':0x0,'y':0x0
},'pointerOffset':{
'x':0x21,'y':0xe
},'maxOffsetHandSwipe':0x190,'zIndex':0xc,'alpha':0x0,'visible':!0x1,'step':0x0,'isSwipeLeft':!0x1,'lineProgress':0x0,'init':function(_0x57424f,_0x2e6b00,_0x532054){
this['parent'](_0x57424f,_0x2e6b00,_0x532054),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
});

},'show':function(_0x559b07){
this['step']=_0x559b07,this['alpha']=0x1;
switch(_0x559b07){
case 0x1:this['controlMoveLeft']();
break;
case 0x2:case 0x3:this['shakeTweenUpDown']();

}this['visible']=!0x0;

},'shakeTweenUpDown':function(){
var _0x45f130=this['tween']({
'handOffset':{
'y':0x14
}
},0.2,{

}),_0x6bf4d3=this['tween']({
'handOffset':{
'y':0x0
}
},0.2,{

})['chain'](_0x45f130);
_0x45f130['chain'](_0x6bf4d3)['start']();

},'shakeTweenLeftRight':function(){
var _0x496417=this['tween']({
'handOffset':{
'x':0x0
}
},0.2,{

}),_0xc06b67=this['tween']({
'handOffset':{
'x':0x14
}
},0.2,{

})['chain'](_0x496417);
_0x496417['chain'](_0xc06b67)['start']();

},'controlMoveLeft':function(){
this['isSwipeLeft']=!0x0,this['handOffset']['x']=0x0;
var _0x503ba7=this['tween']({

},0x1,{
'onComplete':function(){
this['controlMoveRight']();

}['bind'](this)
}),_0x503ba7=this['tween']({
'alpha':0x0
},0.5,{

})['chain'](_0x503ba7),_0x503ba7=this['tween']({
'handOffset':{
'x':-this['maxOffsetHandSwipe']
}
},0x1,{

})['chain'](_0x503ba7);
this['tween']({
'alpha':0x1
},0.3,{

})['chain'](_0x503ba7)['start']();

},'controlMoveRight':function(){
this['isSwipeLeft']=!0x1,this['handOffset']['x']=0x0;
var _0xe90717=this['tween']({
'alpha':0x1
},0.3,{

}),_0xe90717=this['tween']({

},0x1,{
'onComplete':function(){
this['controlMoveLeft']();

}['bind'](this)
}),_0xe90717=this['tween']({
'alpha':0x0
},0.5,{

})['chain'](_0xe90717),_0xe90717=this['tween']({
'handOffset':{
'x':this['maxOffsetHandSwipe']
}
},0x1,{

})['chain'](_0xe90717),_0xe90717=this['tween']({
'alpha':0x1
},0.3,{

})['chain'](_0xe90717);
_0xe90717['start']();

},'hide':function(){
this['stopTweens'](),this['alpha']=0x1,this['visible']=!0x1,this['step']=0x0,this['handOffset']={
'x':0x0,'y':0x0
};

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x820b9b,_0x5c3a37,_0x22039a,_0x3e993d=ig['system']['context'];
_0x820b9b=this['size']['x'],_0x5c3a37=this['size']['y'],_0x22039a=ig['system']['width']/0x2,_0x5c3a37=ig['system']['height']/0x2-_0x5c3a37/0x2,_0x22039a-=_0x820b9b/0x2,_0x3e993d['save'](),_0x3e993d['globalAlpha']=this['alpha'];
switch(this['step']){
case 0x1:_0x820b9b=this['isSwipeLeft']?-0xa:0x46;
var _0x1fde73=_0x22039a+this['pointerOffset']['x']-this['pointerOffset']['y']+_0x820b9b,_0x36f242=this['pointerOffset']['y'];
_0x22039a+=this['handOffset']['x']+_0x820b9b,this['isSwipeLeft']?(_0x820b9b=_0x1fde73,_0x1fde73=_0x22039a+this['pointerOffset']['x']-this['pointerOffset']['y'],_0x820b9b=_0x820b9b-_0x1fde73<0x2*_0x36f242?0x2*_0x36f242:_0x820b9b-_0x1fde73):_0x820b9b=_0x22039a-_0x1fde73+this['pointerOffset']['x']+this['pointerOffset']['y']<0x2*_0x36f242?0x2*_0x36f242:_0x22039a-_0x1fde73+this['pointerOffset']['x']+this['pointerOffset']['y'],_0x3e993d['fillStyle']='rgba(255,255,255,0.4)',_0x3e993d['roundRect'](_0x1fde73,_0x5c3a37,_0x820b9b,0x2*_0x36f242,1.5*_0x36f242,!0x0,!0x1);
break;
case 0x2:_0x5c3a37={
'lineWidth':0x6,'shadowColor':'#000','shadowBlur':0xa,'strokeStyle':'#fff'
},ig['drawRunLineRect'](_0x3e993d,0x1e,0xa0,0xc8,0x6e,0x32,0.3,this['lineProgress'],_0x5c3a37),this['lineProgress']+=0.01,_0x22039a=0x96-_0x820b9b/0x2,_0x5c3a37=0xfa+this['handOffset']['y'];
break;
case 0x3:_0x5c3a37={
'lineWidth':0xa,'shadowColor':'#000','shadowBlur':0x14,'strokeStyle':'#fff'
},ig['drawRunLineRect'](_0x3e993d,0x14,0x1e,0x12c,0x6e,0x32,0.3,this['lineProgress'],_0x5c3a37),this['lineProgress']+=0.01,_0x22039a=0x9b,_0x5c3a37=0x78+this['handOffset']['y'];
break;
default:return;

}_0x3e993d['translate'](_0x22039a,_0x5c3a37),_0x3e993d['rotate'](0x0),this['image']['draw'](0x0,0x0),_0x3e993d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.hud')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.objects.tutorial-hand')['defines'](function(){
EntityHUD=ig['Entity']['extend']({
'livesIcon':new ig['Image']('media/graphics/sprites/ui/lives.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/coins-icon.png'),'zIndex':0x63,'bLayerSizeX':0x0,'bLayerAlpha':0x0,'tweenTextPos':{
'x':0x0,'y':0x0
},'tweenTextAlpha':{
'x':0x0,'y':0x0
},'tweenText':'','isTweenTextShown':!0x1,'notificationPanelSizeX':0x0,'notificationPanelSizeY':0x64,'notificationText':'','isNotifTextShown':!0x1,'notificationLifeTime':1.5,'state':null,'init':function(_0x4ee9be,_0x3e3e92,_0x49eb6e){
this['parent'](_0x4ee9be,_0x3e3e92,_0x49eb6e),ig['game']['hud']=this;

},'onResizeScreen':function(){
this['bLayerSizeX']=1.5*ig['system']['width'];

},'reload':function(_0x261236,_0xed846a){
ig['game']['entities']['push'](this),ig['game']['sortEntitiesDeferred'](),this['bLayerAlpha']=0x1,this['hideBLayer'](_0x261236,_0xed846a);

},'showTweenText':function(_0x2f5bc9,_0x29a6ec,_0x466dff,_0x540084){
this['tweenText']=_0x2f5bc9,this['tweenTextPos']={
'x':_0x29a6ec,'y':_0x466dff
},_0x2f5bc9=this['tweenTextPos']['y']-0x14,this['tweenTextAlpha']=0x1,this['isTweenTextShown']=!0x0,_0x29a6ec=this['tween']({
'tweenTextAlpha':0x0
},0.5,{
'onComplete':function(){
this['isTweenTextShown']=!0x1,_0x540084&&_0x540084();

}['bind'](this)
}),this['tween']({
'tweenTextPos':{
'y':_0x2f5bc9
}
},0.5,{

})['chain'](_0x29a6ec)['start']();

},'showBLayer':function(_0x1410be){
this['state']='blackLayer',this['tween']({
'bLayerAlpha':0x1
},0.3,{
'onComplete':function(){
_0x1410be&&_0x1410be();

}['bind'](this)
})['start']();

},'hideBLayer':function(_0xe27d05,_0x4f985a){
this['state']='blackLayer';
var _0x1a99f1=this['tween']({
'bLayerAlpha':0x0
},0.3,{
'onComplete':function(){
this['state']=_0xe27d05,_0x4f985a&&_0x4f985a();

}['bind'](this)
});
this['tween']({

},0.3,{

})['chain'](_0x1a99f1)['start']();

},'showNotif':function(_0x367426){
this['notificationText']=_0x367426,_0x367426=Math['floor'](ig['system']['context']['measureText'](this['notificationText'])['width']),this['tween']({
'notificationPanelSizeX':0x168+_0x367426
},0.5,{
'onComplete':function(){
this['isNotifTextShown']=!0x0,this['hideNotif']();

}['bind'](this)
})['start']();

},'hideNotif':function(){
var _0x5d994e=this['tween']({
'notificationPanelSizeX':0x0
},0.5,{
'onComplete':function(){

}['bind'](this)
});
this['tween']({

},this['notificationLifeTime'],{
'onComplete':function(){
this['isNotifTextShown']=!0x1;

}['bind'](this)
})['start']()['chain'](_0x5d994e);

},'pause':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'update':function(){
this['parent']();

},'draw':function(){
ig['system']['context']['save'](),this['drawFps'](),this['drawIcons'](),this['drawTweenText'](),this['drawNotification'](),this['drawBLayer'](),ig['system']['context']['restore']();

},'drawFps':function(){
if(ig['debug']){
var _0x3bfdc7;
_0x3bfdc7=ig['system']['height'];
var _0xff974e=ig['system']['context'];
_0xff974e['fillStyle']='#fff',_0xff974e['font']='60px\x20rajdhani',_0xff974e['textAlign']='left',_0xff974e['textBaseline']='middle',_0xff974e['globalAlpha']=this['tweenTextAlpha'],_0xff974e['fillText']('FPS\x20:\x20'+Math['round'](0x3e8/ ig['debug']['debugTickAvg']),0x14,_0x3bfdc7/0x2-0xc8),_0xff974e['globalAlpha']=0x1;

}
},'drawIcons':function(){
if('gameplay'==this['state']){
this['livesIcon']['draw'](0x1e,0x1c),this['coinsIcon']['draw'](0x1e,0x14+this['livesIcon']['height']+0x28);
var _0x4901fd=ig['system']['context'];
_0x4901fd['fillStyle']='#fff',_0x4901fd['font']='60px\x20rajdhani',_0x4901fd['textAlign']='left',_0x4901fd['textBaseline']='middle',_0x4901fd['fillText'](ig['game']['manager']['currentLives'],0xfa,this['livesIcon']['height']/0x2+0x22),_0x4901fd['fillText'](ig['game']['manager']['coins'],0x69,1.5*this['livesIcon']['height']+0x3c);

}
},'drawTweenText':function(){
if(this['isTweenTextShown']){
var _0x392e31=ig['system']['context'];
_0x392e31['fillStyle']='#fff',_0x392e31['font']='60px\x20rajdhani',_0x392e31['textAlign']='left',_0x392e31['textBaseline']='middle',_0x392e31['fillText'](this['tweenText'],this['tweenTextPos']['x'],this['tweenTextPos']['y']);

}
},'drawNotification':function(){
var _0x560968,_0x4c6384,_0x452df8,_0x58fc47,_0x26af75=ig['system']['context'];
_0x560968=this['notificationPanelSizeX'];
if(0x0!=_0x560968){
_0x4c6384=this['notificationPanelSizeY'],_0x452df8=ig['system']['width']/0x2,_0x58fc47=ig['system']['height']/0x2-0x12c,_0x452df8-=_0x560968/0x2;
var _0x3a1681=ig['hexToRgb']('#231f20'),_0x1627b1=_0x26af75['createLinearGradient'](_0x452df8,0x0,_0x452df8+_0x560968,0x0);
_0x1627b1['addColorStop'](0x0,'rgba('+[_0x3a1681['r'],_0x3a1681['g'],_0x3a1681['b']]['join']()+',0)'),_0x1627b1['addColorStop'](0.4,'#231f20'),_0x1627b1['addColorStop'](0.6,'#231f20'),_0x1627b1['addColorStop'](0x1,'rgba('+[_0x3a1681['r'],_0x3a1681['g'],_0x3a1681['b']]['join']()+',0)'),_0x26af75['fillStyle']=_0x1627b1,_0x26af75['fillRect'](_0x452df8,_0x58fc47,_0x560968,_0x4c6384),this['isNotifTextShown']&&(_0x26af75['fillStyle']='white',_0x26af75['font']='60px\x20rajdhani',_0x26af75['textAlign']='center',_0x26af75['textBaseline']='middle',_0x26af75['fillText'](this['notificationText'],_0x452df8+_0x560968/0x2,_0x58fc47+_0x4c6384/0x2+0x9));

}
},'drawBLayer':function(){
if('blackLayer'==this['state']){
var _0x2aed6c,_0x376668,_0x2d1266=ig['system']['context'];
_0x2aed6c=ig['system']['width'],_0x376668=ig['system']['height'],_0x2d1266['globalAlpha']=this['bLayerAlpha'],_0x2d1266['fillStyle']='#000',_0x2d1266['fillRect'](0x0,0x0,_0x2aed6c,_0x376668),_0x2d1266['globalAlpha']=0x1;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.home')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.popup.settings','game.entities.popup.sfx-option','game.entities.controller.road','game.entities.controller.hud','game.entities.buttons.button-more-games')['defines'](function(){
EntityHome=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'logo':new ig['Image']('media/graphics/sprites/ui/title.png'),'test':new ig['Image']('media/graphics/sprites/obstacles/block.png'),'zIndex':0x1,'buttons':[],'init':function(_0x43a5ec,_0x427e13,_0x4996be){
this['parent'](_0x43a5ec,_0x427e13,_0x4996be),this['initButtons'](),ig['game']['hud']?ig['game']['hud']['reload']('mainmenu'):ig['game']['spawnEntity'](EntityHUD,0x0,0x0,{

});

},'initButtons':function(){
var _0x1186d0=-0x78,_0x1421de;
_SETTINGS['MoreGames']['Enabled']&&(_0x1421de=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,_0x1186d0,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x258,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','textAlign':'right','imageColor':'#1f1d1c','text':_STRINGS['Game']['moregames'],'onHover':function(){
this['fontSize']=0x82,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x64,this['setScale'](0x1);

}
}),_0x1186d0-=0x1e+_0x1421de['size']['y'],this['buttons']['push'](_0x1421de)),_0x1421de=ig['game']['spawnEntity'](EntityButtonText,0x0,_0x1186d0,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','textAlign':'right','imageColor':'#1f1d1c','onClick':this['onClickSettingsButton']['bind'](this),'text':_STRINGS['Game']['settings'],'onHover':function(){
this['fontSize']=0x82,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x64,this['setScale'](0x1);

}
}),this['buttons']['push'](_0x1421de),_0x1186d0-=0x1e+_0x1421de['size']['y'],_0x1421de=ig['game']['spawnEntity'](EntityButtonText,0x0,_0x1186d0,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x12c,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','fontSize':0x82,'textAlign':'right','imageColor':'#1f1d1c','onClick':this['onClickPlay']['bind'](this),'text':_STRINGS['Game']['play'],'onHover':function(){
this['fontSize']=0x96,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x82,this['setScale'](0x1);

}
}),this['buttons']['push'](_0x1421de);
for(_0x1186d0=0x0;
_0x1186d0<this['buttons']['length'];
_0x1186d0++)_0x1421de=this['buttons'][_0x1186d0],0x0<=_0x1186d0-0x1&&_0x1421de['linkWith'](this['buttons'][_0x1186d0-0x1]),_0x1186d0+0x1<this['buttons']['length']&&_0x1421de['linkWith'](this['buttons'][_0x1186d0+0x1]);

},'onClickPlay':function(){
this['disableButtons'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelGameplay);

});

},'onClickSettingsButton':function(){
this['disableButtons'](),this['popupSettings']=ig['game']['spawnEntity'](PopupSettings,0x0,0x0,{
'onClose':this['onCloseSettings']['bind'](this)
});

},'onCloseSettings':function(){
this['enableButtons'](),this['popupSettings']['kill']();

},'disableButtons':function(){
for(var _0x4fecdd=0x0;
_0x4fecdd<this['buttons']['length'];
_0x4fecdd++){
var _0x5d5a22=this['buttons'][_0x4fecdd];
_0x5d5a22['disable']instanceof Function&&_0x5d5a22['disable']();

}
},'enableButtons':function(){
for(var _0x3b175c=0x0;
_0x3b175c<this['buttons']['length'];
_0x3b175c++){
var _0x29bf77=this['buttons'][_0x3b175c];
_0x29bf77['enable']instanceof Function&&_0x29bf77['enable']();

}
},'draw':function(){
this['parent'](),this['drawBackground'](),this['logo']['draw'](ig['system']['width']/0x2-this['logo']['width']/0x2,0xf0);

},'drawBackground':function(){
var _0xf58f1a,_0x18bc34,_0x5750e4,_0x6c83ea;
_0x6c83ea=0x1,ig['system']['width']>this['bg']['width']?_0x6c83ea=ig['system']['width']/this['bg']['width']:ig['system']['height']>this['bg']['height']&&(_0x6c83ea=ig['system']['height']/this['bg']['height']),_0xf58f1a=this['bg']['width']*_0x6c83ea,_0x18bc34=this['bg']['height']*_0x6c83ea,_0x5750e4=ig['system']['width']-_0xf58f1a+(ig['system']['width']+0x190*_0x6c83ea<_0xf58f1a?0x190*_0x6c83ea:0x0),1.1<ig['responsive']['scaleY']&&(_0x5750e4=-(0x12c*_0x6c83ea)),_0x6c83ea=ig['system']['height']-_0x18bc34+(ig['system']['height']+0xc8*_0x6c83ea<_0x18bc34?0xc8*_0x6c83ea:0x0),ig['packer']?this['bg']['drawImage'](_0x5750e4,_0x6c83ea,_0xf58f1a,_0x18bc34):ig['system']['context']['drawImage'](this['bg']['data'],_0x5750e4,_0x6c83ea,_0xf58f1a,_0x18bc34);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.home')['requires']('impact.image','game.entities.controller.home','game.entities.pointer')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHome','x':0xcc,'y':0xc0
},{
'type':'EntityPointer','x':0x1d0,'y':0xb4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'isActive':!0x1,'imgOn':new ig['Image']('media/graphics/sprites/ui/btn-sound-on.png'),'imgOff':new ig['Image']('media/graphics/sprites/ui/btn-sound-off.png'),'name':'audio','init':function(_0x3282e1,_0x420ece,_0x4f784c){
this['parent'](_0x3282e1,_0x420ece,_0x4f784c),this['isActive']=ig['game']['load'](this['name']),this['setImage'](this['isActive']?this['imgOn']:this['imgOff']);

},'onClick':function(){
(this['isActive']=!this['isActive'])?(ig['soundHandler']['unmuteAll'](!0x0),ig['game']['save'](this['name'],!0x0)):(ig['soundHandler']['muteAll'](!0x0),ig['game']['save'](this['name'],!0x1)),this['setImage'](this['isActive']?this['imgOn']:this['imgOff']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.car')['requires']('impact.entity')['defines'](function(){
EntityCar=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['B'],'image':null,'idleImage':new ig['Image']('media/graphics/sprites/car/center.png'),'turnLeftImage':new ig['Image']('media/graphics/sprites/car/turn-left2.png'),'turnRightImage':new ig['Image']('media/graphics/sprites/car/turn-right2.png'),'currentLanePosX':0x0,'switchLaneTime':0.5,'isSwitchingLane':!0x1,'targetLane':0x0,'switchLaneSpeed':0.0004,'zIndex':0x7,'scale':0x1,'offsetShake':{
'x':0x0,'y':0x0
},'switchlaneSFX':['skid1','skid2','skid3','skid4'],'debugger':!0x1,'init':function(_0x26afac,_0x29d824,_0x170bf0){
this['parent'](_0x26afac,_0x29d824,_0x170bf0),this['setState'](0x0),this['setAnchoredPosition'](0x0,-0x122,'bottom'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2+this['offsetShake']['x'],this['pos']['y']+=this['offsetShake']['y'];
if(!ig['game']['manager']['isPaused']&&!ig['game']['manager']['isGameOver']&&this['isSwitchingLane']){
var _0x7c47af;
this['targetLane']<this['currentLanePosX']?(this['currentLanePosX']-=ig['system']['tick']*ig['game']['manager']['speed']*this['switchLaneSpeed'],_0x7c47af=!0x0):(this['currentLanePosX']+=ig['system']['tick']*ig['game']['manager']['speed']*this['switchLaneSpeed'],_0x7c47af=!0x1),_0x7c47af&&this['currentLanePosX']<this['targetLane']||!_0x7c47af&&this['currentLanePosX']>this['targetLane']?(this['currentLanePosX']=this['targetLane'],this['isSwitchingLane']=!0x1,this['setState'](0x0)):this['currentLanePosX']=~~(0x64*this['currentLanePosX'])/0x64;

}
},'testTweenLaneX':function(){
var _0xaf31=this['tween']({
'currentLanePosX':0x2
},0x5,{

}),_0x5e7147=this['tween']({
'currentLanePosX':-0x2
},0x5,{

});
_0xaf31['chain'](_0x5e7147),_0x5e7147['chain'](_0xaf31),_0xaf31['start']();

},'startShake':function(_0x3ee9fe){
this['offsetShake']=_0x3ee9fe;

},'stopShake':function(){
this['offsetShake']={
'x':0x0,'y':0x0
};

},'paused':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'setState':function(_0x13c826){
switch(_0x13c826){
case 0x0:this['image']=this['idleImage'];
break;
case 0x1:this['image']=this['turnLeftImage'];
break;
case 0x2:this['image']=this['turnRightImage'];
break;
default:this['image']=this['idleImage'];

}this['size']['x']=this['image']['width']/0x2,this['size']['y']=this['image']['height']/0x2;

},'moveTo':function(_0x5bd69c,_0x51cacc){
this['setState'](_0x51cacc),ig['game']['playSfx'](this['switchlaneSFX'][ig['randomInt'](0x0,this['switchlaneSFX']['length']-0x1)]),this['isSwitchingLane']=!0x0,this['targetLane']=_0x5bd69c;

},'draw':function(){
this['parent'](),ig['system']['context']['save']();
var _0x41654f=this['image']['width']*this['scale'],_0x4822e5=this['image']['height']*this['scale'],_0x267fb1=ig['system']['width']/0x2-_0x41654f/0x2,_0x3dc961=this['pos']['y']-_0x4822e5/0x2;
ig['system']['context']['resetTransform'](),ig['packer']?this['image']['drawImage'](_0x267fb1,_0x3dc961,_0x41654f,_0x4822e5):ig['system']['context']['drawImage'](this['image']['data'],_0x267fb1,_0x3dc961,_0x41654f,_0x4822e5),this['debugger']&&(ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale'])),ig['system']['context']['restore']();

},'check':function(_0x212af8){
!(_0x212af8 instanceof EntityGameManager)&&_0x212af8['onHitCallback']instanceof Function&&(_0x212af8['onHitCallback'](_0x212af8,!0x0),_0x212af8['kill']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.road-item')['requires']('impact.entity')['defines'](function(){
EntityRoadItem=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'tag':'road-item','image':null,'zIndex':0x7,'offset':0x0,'offsetX':-0.5,'offsetY':-0x1,'scaleX':0x1,'scaleY':0x1,'costumScale':0.005,'sourceImagePos':{
'x':0x0,'y':0x0
},'currentLaneIndex':0x0,'spriteScale':0x1,'z':0x0,'segment':null,'frame':null,'onRoad':!0x1,'isActive':!0x0,'isMove':!0x0,'unmoveTick':0x0,'delayToRemove':0x2,'init':function(_0x8935b8,_0x4a43b9,_0x2c8687){
this['parent'](_0x8935b8,_0x4a43b9,_0x2c8687),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
}),this['frame']={
'x':this['sourceImagePos']['x'],'y':this['sourceImagePos']['y'],'w':this['size']['x'],'h':this['size']['y'],'ox':0x0,'oy':0x0,'sprite':this['image']
};

},'update':function(){
ig['game']['manager']['isPaused']||(this['isMove']&&(this['unmoveTick']=0x0,this['isMove']=!0x1),this['unmoveTick']+=ig['system']['tick'],this['unmoveTick']>this['delayToRemove']&&(this['segment']&&(this['segment']['items']=[]),this['kill']()));

},'kill':function(){
this['parent'](),this['isActive']=!0x1;

},'onHitCallback':function(){

}
}),EntityObstacle=EntityRoadItem['extend']({
'tag':'obstacle','image':new ig['Image']('media/graphics/sprites/obstacles/block.png'),'costumScale':0.004
}),EntityCollectable=EntityRoadItem['extend']({
'tag':'collectable','image':new ig['Image']('media/graphics/sprites/collectables/coins.png'),'costumScale':0.005
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.paused')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupPaused=EntityPopup['extend']({
'titleText':_STRINGS['Game']['paused'],'initButtons':function(){
var _0x24c5f4=0x0;
this['spawnChild'](EntityButtonText,0x0,_0x24c5f4,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickResume']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['resume']
}),_0x24c5f4+=0x78,this['spawnChild'](EntityButtonText,0x0,_0x24c5f4,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickRetry']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['retry']
}),this['spawnChild'](EntityButtonText,0x0,_0x24c5f4+0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickMainMenu']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['mainmenu']
});

},'onClickMainMenu':function(){
this['hide'](),ig['game']['manager']['stopSfxLoop'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelHome);

});

},'onClickRetry':function(){
this['hide'](),ig['game']['manager']['stopSfxLoop'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['reloadLevel']();

});

},'onClickResume':function(){
this['hide'](),this['onClose']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.revive')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupRevive=EntityPopup['extend']({
'titleText':_STRINGS['Game']['revive'],'numChance':0x0,'notificationPanelSizeX':0x0,'notificationPanelSizeY':0xc8,'notificationText':'','isNotifTextShown':!0x1,'rvIcon':new ig['Image']('media/graphics/sprites/ui/rv-icon.png'),'initButtons':function(){
this['spawnChild'](ButtonYes,0x0,0x0,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickYes']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['yes']
}),this['spawnChild'](EntityButtonText,0x0,0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickNo']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['no']
});

},'update':function(){
this['parent']();

},'showNotif':function(_0x5827e3,_0x3f23b2){
this['notificationText']=_0x5827e3,this['tween']({
'notificationPanelSizeX':0x258
},0.5,{
'onComplete':function(){
this['isNotifTextShown']=!0x0,this['hideNotif'](_0x3f23b2);

}['bind'](this)
})['start']();

},'hideNotif':function(_0x1e50f6){
var _0x348334=this['tween']({
'notificationPanelSizeX':0x0
},0.5,{
'onComplete':function(){
_0x1e50f6&&_0x1e50f6();

}['bind'](this)
});
this['tween']({

},0x1,{
'onComplete':function(){
this['isNotifTextShown']=!0x1;

}['bind'](this)
})['chain'](_0x348334)['start']();

},'hide':function(){
this['isActive']=!0x1;
for(var _0x300bbc=0x0;
_0x300bbc<this['children']['length'];
_0x300bbc++){
var _0x4483d7=this['children'][_0x300bbc];
_0x4483d7['hide']instanceof Function&&_0x4483d7['hide']();

}
},'draw':function(){
this['parent']();
var _0x4c8c8a,_0x2a6457;
_0x4c8c8a=ig['system']['width'],_0x2a6457=ig['system']['height'],_0x4c8c8a/=0x2,_0x2a6457/=0x2;
var _0x18dbc4=ig['system']['context'],_0x5a226b=_STRINGS['Game']['reviveComment']+this['numChance'];
_0x18dbc4['save'](),0x1!=this['alpha']&&(_0x18dbc4['globalAlpha']=this['alpha']),this['isActive']&&(_0x18dbc4['fillStyle']='#000',_0x18dbc4['font']='60px\x20rajdhani',_0x18dbc4['textAlign']='center',_0x18dbc4['textBaseline']='middle',_0x18dbc4['fillText'](_0x5a226b,_0x4c8c8a-0x3,_0x2a6457+0x3-0x64),_0x18dbc4['fillStyle']='#fff',_0x18dbc4['fillText'](_0x5a226b,_0x4c8c8a,_0x2a6457-0x64)),this['drawNotification'](),_0x18dbc4['restore']();

},'drawTitle':function(){
this['isActive']&&this['parent']();

},'drawNotification':function(){
var _0xac9554,_0x4a0ee4,_0xf7b09c,_0x5116d3,_0x46579f=ig['system']['context'];
_0xac9554=this['notificationPanelSizeX'];
if(0x0!=_0xac9554){
_0x4a0ee4=this['notificationPanelSizeY'],_0xf7b09c=ig['system']['width']/0x2,_0x5116d3=ig['system']['height']/0x2-_0x4a0ee4/0x2,_0xf7b09c-=_0xac9554/0x2;
var _0x3d4c5e=ig['hexToRgb']('#231f20'),_0x2354c7=_0x46579f['createLinearGradient'](_0xf7b09c,0x0,_0xf7b09c+_0xac9554,0x0);
_0x2354c7['addColorStop'](0x0,'rgba('+[_0x3d4c5e['r'],_0x3d4c5e['g'],_0x3d4c5e['b']]['join']()+',0)'),_0x2354c7['addColorStop'](0.4,'#231f20'),_0x2354c7['addColorStop'](0.6,'#231f20'),_0x2354c7['addColorStop'](0x1,'rgba('+[_0x3d4c5e['r'],_0x3d4c5e['g'],_0x3d4c5e['b']]['join']()+',0)'),_0x46579f['fillStyle']=_0x2354c7,_0x46579f['fillRect'](_0xf7b09c,_0x5116d3,_0xac9554,_0x4a0ee4),this['isNotifTextShown']&&(_0x46579f['fillStyle']='white',_0x46579f['font']='140px\x20rajdhani',_0x46579f['textAlign']='center',_0x46579f['textBaseline']='middle',_0x46579f['fillText'](this['notificationText'],_0xf7b09c+_0xac9554/0x2,_0x5116d3+_0x4a0ee4/0x2+0x9));

}
},'onClickNo':function(){
this['hide'](),this['onClose'](),this['onRefuse']();

},'onClickYes':function(){
this['hide'](),this['showAd']();

},'onRefuse':function(){

},'onGiveReward':function(){

},'showAd':function(){
if(_SETTINGS['RewardedVideo']['Enabled'])try{
this['showNotif']('Reward\x20earned',this['onAdSuccess']['bind'](this));

}catch(_0x5ce959){
this['showNotif']('FAIL',this['onAdFailure']['bind'](this));

}else this['showNotif']('SKIPPED',this['onAdSuccess']['bind'](this));

},'onAdSuccess':function(){
this['onGiveReward']();

},'onAdFailure':function(){
this['onClickNo']();

}
}),ButtonYes=EntityButtonText['extend']({
'rvIcon':new ig['Image']('media/graphics/sprites/ui/rv-icon.png'),'draw':function(){
this['parent']();
var _0x158efa=this['pos']['x']+this['size']['x']-this['rvIcon']['width']-0x14;
y=this['pos']['y']+this['size']['y']/0x2-this['rvIcon']['height']/0x2,0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),this['rvIcon']['draw'](_0x158efa,y),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.gameover')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupGameover=EntityPopup['extend']({
'titleText':_STRINGS['Game']['gameover'],'container':new ig['Image']('media/graphics/sprites/ui/container.png'),'containerScore':new ig['Image']('media/graphics/sprites/ui/container-score.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/gameover-coin.png'),'containerBestScore':new ig['Image']('media/graphics/sprites/ui/container-bestscore.png'),'score':0x0,'bestScore':-0x14,'coins':0x0,'bonusScorePosY':0x0,'bonusScoreAlpha':0x1,'bonusScore':0x0,'countSfx':'counting','isPlaySfx':!0x1,'initButtons':function(){
var _0x27de20=this['container']['height']/0x2+0x50;
this['spawnChild'](EntityButtonText,0x0,_0x27de20,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickRetry']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['retry']
}),this['spawnChild'](EntityButtonText,0x0,_0x27de20+0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickMainMenu']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['mainmenu']
});

},'setup':function(){
this['parent'](),this['initScore']();

},'initScore':function(){
this['score']=ig['game']['score'],this['bestScore']=ig['game']['load']('best'),this['coins']=ig['game']['coins'],this['bonusScore']=0xa*this['coins'];

},'onShow':function(){
this['parent'](),this['tweenScore']();

},'tweenScore':function(){
var _0x3869e3=this['score']+this['bonusScore'],_0xc911ec=!0x1;
_0x3869e3>this['bestScore']&&(ig['game']['save']('best',_0x3869e3),_0xc911ec=!0x0);
var _0x47107a=this['tween']({
'bestScore':ig['game']['load']('best')
},0x1,{
'onComplete':function(){
this['stopSfx']();

}['bind'](this)
}),_0x31b8ed=this['tween']({

},0.5,{
'onComplete':function(){
this['playSfx']();

}['bind'](this)
})['chain'](_0x47107a),_0x3869e3=this['tween']({
'score':_0x3869e3,'coins':0x0
},1.5,{
'onComplete':function(){
_0xc911ec&&_0x31b8ed['start'](),this['stopSfx']();

}['bind'](this)
}),_0x47107a=this['tween']({
'bonusScoreAlpha':0x0
},0.5,{
'onComplete':function(){
this['playSfx']();

}['bind'](this)
})['chain'](_0x3869e3),_0x47107a=this['tween']({
'bonusScorePosY':0x0
},0.5,{

})['chain'](_0x47107a);
0x0==this['bonusScore']?_0x3869e3['start']():(this['isTweenBonusScore']=!0x0,_0x47107a['start']());

},'update':function(){
this['parent'](),ig['getSound'](this['countSfx'])['_sounds'][0x0]['_ended']&&this['isPlaySfx']&&this['playSfx']();

},'playSfx':function(){
ig['game']['playSfx'](this['countSfx']),this['isPlaySfx']=!0x0;

},'stopSfx':function(){
ig['getSound'](this['countSfx'])['stop'](),this['isPlaySfx']=!0x1;

},'onClickMainMenu':function(){
this['stopSfx'](),this['hide'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelHome);

});

},'onClickRetry':function(){
this['stopSfx'](),this['hide'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['reloadLevel']();

});

},'draw':function(){
var _0x1565d8,_0x325d60,_0x1f9964;
_0x1565d8=ig['system']['width'],_0x325d60=ig['system']['height'],_0x1565d8/=0x2,_0x325d60/=0x2;
var _0x54ebe9=ig['system']['context'];
_0x54ebe9['save'](),0x1!=this['alpha']&&(_0x54ebe9['globalAlpha']=this['alpha']),_0x1f9964=_0x54ebe9['createRadialGradient'](_0x1565d8,_0x325d60,0xc8,_0x1565d8,_0x325d60,0x2bc),_0x1f9964['addColorStop'](0x0,ig['hexToRgb']('#7e7e7e',0.7)['stringVer']()),_0x1f9964['addColorStop'](0.5,ig['hexToRgb']('#424242',0.7)['stringVer']()),_0x1f9964['addColorStop'](0x1,ig['hexToRgb']('#141414',0.7)['stringVer']()),_0x54ebe9['fillStyle']=_0x1f9964,_0x54ebe9['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x1f9964=_0x325d60-this['container']['height']/0x2,_0x54ebe9['fillStyle']='#fff',_0x54ebe9['font']='60px\x20rajdhani',_0x54ebe9['textAlign']='center',_0x54ebe9['textBaseline']='middle',this['container']['draw'](_0x1565d8-this['container']['width']/0x2,_0x1f9964),_0x1f9964+=0x46,_0x54ebe9['fillText'](_STRINGS['Game']['Score'],_0x1565d8,_0x1f9964-0x1e),this['containerScore']['draw'](_0x1565d8-this['containerScore']['width']/0x2,_0x1f9964),_0x54ebe9['font']='100px\x20rajdhani',_0x54ebe9['fillText'](Math['floor'](this['score']),_0x1565d8,_0x1f9964+this['containerScore']['height']/0x2+0x5),_0x1f9964+=0xb4,_0x54ebe9['font']='40px\x20rajdhani',_0x54ebe9['fillText'](_STRINGS['Game']['bestscore'],_0x1565d8,_0x1f9964-0x1e),this['containerBestScore']['draw'](_0x1565d8-this['containerBestScore']['width']/0x2,_0x1f9964),_0x54ebe9['font']='70px\x20rajdhani',_0x54ebe9['fillText'](Math['floor'](this['bestScore']),_0x1565d8,_0x1f9964+this['containerBestScore']['height']/0x2+0x5),_0x1f9964+=this['containerBestScore']['height']+0x14,this['coinsIcon']['draw'](_0x1565d8-this['coinsIcon']['width']/0x2-0x28,_0x1f9964),_0x54ebe9['font']='60px\x20rajdhani',_0x54ebe9['textAlign']='left',_0x54ebe9['fillText'](Math['floor'](this['coins']),_0x1565d8+0x14,_0x1f9964+this['coinsIcon']['height']/0x2+0x5),this['isTweenBonusScore']&&(_0x54ebe9['globalAlpha']=this['bonusScoreAlpha'],0x0==this['bonusScoreAlpha']&&(this['isTweenBonusScore']=!0x1),_0x54ebe9['fillText']('+\x20'+this['bonusScore'],_0x1565d8+0xc8,_0x325d60-this['bonusScorePosY']),_0x54ebe9['globalAlpha']=0x1),_0x1f9964=_0x325d60-this['container']['height']/0x2-0x64,_0x54ebe9['fillStyle']='#000',_0x54ebe9['font']='120px\x20rajdhani',_0x54ebe9['textAlign']='center',_0x54ebe9['fillText'](this['titleText'],_0x1565d8-0x3,_0x1f9964-0x3),_0x54ebe9['fillStyle']='#fff',_0x54ebe9['fillText'](this['titleText'],_0x1565d8,_0x1f9964),_0x54ebe9['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.tutorial')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.objects.tutorial-hand')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'handOffset':{
'x':0x0,'y':0x0
},'zIndex':0xa,'commentPanelSize':{
'x':0x0,'y':0xc8
},'isCommentPanelShow':!0x1,'isCommentTextShow':!0x1,'buttons':[],'titleTutorial':_STRINGS['Tutorial']['title'],'commentText':_STRINGS['Tutorial']['comment']['tutorial'],'step':0x0,'state':{
'moveLeft':!0x1,'moveRight':!0x1,'hit':!0x1,'collectable':!0x1,'obstacle':!0x1
},'init':function(_0x1b9b66,_0x280070,_0x4200ce){
this['parent'](_0x1b9b66,_0x280070,_0x4200ce),this['initButtons'](),ig['game']['tutorialManager']=this,this['hand']=ig['game']['spawnEntity'](EntityTutorialHand,0x0,0x0),this['nextStep'](!0x0);

},'onResizeScreen':function(){
this['isCommentPanelShow']&&(this['commentPanelSize']['x']=ig['system']['width']);

},'nextStep':function(_0x3da008){
this['step']=Math['floor'](this['step']),_0x3da008?this['step']+=0.5:this['step']++,this['showCommentPanel'](),this['hand']['hide']();
switch(this['step']){
case 0.5:this['firstSection']();
break;
case 0x1:this['controlSection']();
break;
case 0x2:this['collectableSection']();
break;
case 0x3:this['obstacleSection']();
break;
case 3.5:this['hitByObstacleSection']();
break;
case 0x4:this['endSection']();

}
},'firstSection':function(){
this['tween']({

},0x2,{
'onComplete':function(){
this['tween']({

},0.5,{
'onComplete':function(){
this['nextStep']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'controlSection':function(){
this['commentText']=ig['ua']['mobile']?_STRINGS['Tutorial']['comment']['controlmobile']:_STRINGS['Tutorial']['comment']['controldesktop'],this['hand']['show'](0x1);

},'obstacleSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['obstacle'],this['manager']['spawnObstacles']();

},'hitByObstacleSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['obstacle'],this['tween']({

},0x3,{
'onComplete':function(){
this['nextStep']();

}['bind'](this)
})['start'](),this['hand']['show'](0x3);

},'collectableSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['collectable'],this['manager']['spawnCollectables'](),this['hand']['show'](0x2);

},'endSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['end'],this['tween']({

},1.8,{
'onComplete':function(){
this['hideCommentPanel'](this['endTutorial']['bind'](this));

}['bind'](this)
})['start']();

},'endTutorial':function(){
ig['game']['tutorialManager']=null,this['hand']['kill'](),this['kill'](),ig['game']['save']('tutorial',!0x1),this['manager']['startGame']();

},'initButtons':function(){

},'disableButtons':function(){
for(var _0x5eeab3=0x0;
_0x5eeab3<this['buttons']['length'];
_0x5eeab3++){
var _0x329569=this['buttons'][_0x5eeab3];
_0x329569['disable']instanceof Function&&_0x329569['disable']();

}
},'enableButtons':function(){
for(var _0x3f671b=0x0;
_0x3f671b<this['buttons']['length'];
_0x3f671b++){
var _0x41908e=this['buttons'][_0x3f671b];
_0x41908e['enable']instanceof Function&&_0x41908e['enable']();

}
},'showCommentPanel':function(_0x360457){
this['isCommentPanelShow']=!0x0,this['tween']({
'commentPanelSize':{
'x':ig['system']['width']
}
},0.5,{
'onComplete':function(){
this['isCommentTextShow']=!0x0,_0x360457&&_0x360457();

}['bind'](this)
})['start']();

},'hideCommentPanel':function(_0x50fdc1){
this['isCommentTextShow']=!0x1,this['tween']({
'commentPanelSize':{
'x':0x0
}
},0.5,{
'onComplete':function(){
this['isCommentPanelShow']=!0x1,_0x50fdc1&&_0x50fdc1();

}['bind'](this)
})['start']();

},'setState':function(_0x3e1180,_0x3ca1e9){
this['state'][_0x3e1180]!=_0x3ca1e9&&(this['state'][_0x3e1180]=_0x3ca1e9,this['checkState'](_0x3e1180));

},'checkState':function(){
switch(this['step']){
case 0x1:this['state']['moveLeft']&&this['state']['moveRight']&&this['nextStep']();
break;
case 0x2:this['state']['collectable']&&this['nextStep']();
break;
case 0x3:this['state']['obstacle']&&this['nextStep']();

}
},'pause':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawTitle'](),this['drawCommentPanel']();

},'drawCommentText':function(){
if(this['isCommentTextShow']){
var _0x536647,_0x1f3f1b,_0x42fe99,_0x493559,_0x96b66c=ig['system']['context'];
_0x536647=this['commentPanelSize']['y'],fontSize=0x3c,spaceY=-0x7,_0x42fe99=ig['system']['width']/0x2,_0x1f3f1b=ig['system']['height']-_0x536647,_0x1f3f1b+=_0x536647/0x2,_0x96b66c['save'](),_0x536647=this['commentText']['split']('\x0a'),_0x1f3f1b-=(_0x536647['length']-0x1)*((fontSize+spaceY)/0x2),_0x96b66c['fillStyle']='white',_0x96b66c['font']=fontSize+'px\x20rajdhani',_0x96b66c['textAlign']='center',_0x96b66c['textBaseline']='middle';
for(var _0x2f60d5=0x0;
_0x2f60d5<_0x536647['length'];
_0x2f60d5++)_0x493559=_0x536647[_0x2f60d5],_0x96b66c['fillText'](_0x493559,_0x42fe99,_0x1f3f1b),_0x1f3f1b+=fontSize+spaceY;
_0x96b66c['restore']();

}
},'drawTitle':function(){
var _0x4a2f09,_0x427d70;
_0x4a2f09=ig['system']['width']/0x2,_0x427d70=ig['system']['width']>ig['system']['height']?0x1e:0xa5;
var _0x15cadc=ig['system']['context'];
_0x15cadc['save']();
var _0x5c5303=ig['hexToRgb']('#231f20'),_0x899d8a=_0x15cadc['createLinearGradient'](_0x4a2f09-0x12c,0x0,_0x4a2f09+0x12c,0x0);
_0x899d8a['addColorStop'](0x0,'rgba('+[_0x5c5303['r'],_0x5c5303['g'],_0x5c5303['b']]['join']()+',0)'),_0x899d8a['addColorStop'](0.4,'#231f20'),_0x899d8a['addColorStop'](0.6,'#231f20'),_0x899d8a['addColorStop'](0x1,'rgba('+[_0x5c5303['r'],_0x5c5303['g'],_0x5c5303['b']]['join']()+',0)'),_0x15cadc['fillStyle']=_0x899d8a,_0x15cadc['fillRect'](_0x4a2f09-0x12c,_0x427d70,0x258,0x78),_0x15cadc['fillStyle']='white',_0x15cadc['font']='100px\x20rajdhani',_0x15cadc['textAlign']='center',_0x15cadc['textBaseline']='middle',_0x15cadc['fillText'](this['titleTutorial'],_0x4a2f09,_0x427d70+0x3c+0x9),_0x15cadc['restore']();

},'drawCommentPanel':function(){
if(this['isCommentPanelShow']){
var _0xabca23,_0x152211,_0x4367ab,_0x4e17b7,_0x30ff35=ig['system']['context'];
_0xabca23=this['commentPanelSize']['x'],_0x152211=this['commentPanelSize']['y'],_0x4367ab=ig['system']['width']/0x2,_0x4e17b7=ig['system']['height']-_0x152211,_0x4367ab-=_0xabca23/0x2,_0x30ff35['save']();
var _0x2ca951=ig['hexToRgb']('#000'),_0x16c397=_0x30ff35['createLinearGradient'](0x0,0x0,ig['system']['width'],0x0);
_0x16c397['addColorStop'](0x0,'rgba('+[_0x2ca951['r'],_0x2ca951['g'],_0x2ca951['b']]['join']()+',0)'),_0x16c397['addColorStop'](0.4,'#000'),_0x16c397['addColorStop'](0.6,'#000'),_0x16c397['addColorStop'](0x1,'rgba('+[_0x2ca951['r'],_0x2ca951['g'],_0x2ca951['b']]['join']()+',0)'),_0x30ff35['fillStyle']=_0x16c397,_0x30ff35['fillRect'](_0x4367ab,_0x4e17b7,_0xabca23,_0x152211),_0x30ff35['restore'](),this['drawCommentText']();

}
},'isHandSwipeControlLeft':!0x1,'drawHandControl':function(){
if(0x1==this['step']){
var _0x7674a5,_0x2d5247,_0x1bb89a,_0x57e96b=ig['system']['context'];
_0x7674a5=this['hand']['width'],_0x2d5247=this['hand']['height'],_0x1bb89a=ig['system']['width']/0x2,_0x2d5247=ig['system']['height']/0x2-_0x2d5247/0x2,_0x7674a5=_0x1bb89a-_0x7674a5/0x2,_0x57e96b['save'](),_0x7674a5=_0x7674a5+(this['isHandSwipeControlLeft']?-0x28:0x14)+this['handOffset']['x'],_0x1bb89a=_0x7674a5+0x21;
var _0x513507=_0x2d5247+0xe;
_0x57e96b['fillStyle']='#fff',_0x57e96b['beginPath']();
for(_0x57e96b['arc'](_0x1bb89a,_0x513507,0xd,0x0,0x2*Math['PI']);
_0x1bb89a!=_0x7674a5;
)_0x1bb89a;
this['hand']['draw'](_0x7674a5,_0x2d5247),_0x57e96b['restore'](),this['handOffset']['x']=this['isHandSwipeControlLeft']?this['handOffset']['x']-0x5:this['handOffset']['x']+0x5,0x12c<this['handOffset']['x']?(this['isHandSwipeControlLeft']=!0x0,this['handOffset']['x']=0x0):-0x12c>this['handOffset']['x']&&(this['isHandSwipeControlLeft']=!0x1,this['handOffset']['x']=0x0);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.gameplay')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-sound','game.entities.buttons.button-text','game.entities.objects.car','game.entities.objects.road-item','game.entities.popup.paused','game.entities.popup.revive','game.entities.popup.gameover','game.entities.controller.tutorial','game.entities.controller.road')['defines'](function(){
EntityGameManager=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['BOTH'],'bg':new ig['Image']('media/graphics/backgrounds/game.png'),'livesIcon':new ig['Image']('media/graphics/sprites/ui/lives.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/coins-icon.png'),'btnPauseImg':new ig['Image']('media/graphics/sprites/ui/btn-pause.png'),'currentLaneIndex':0x1,'mouseSwipePosX':null,'initMouseSwipeSensitivity':0xc8,'mouseSwipeSensitivity':0x0,'normalSpeed':0x1388,'limitSpeed':0x1f40,'objectDistance':0x28,'lives':0x3,'currentLives':0x0,'numRevive':_SETTINGS['RewardedVideo']['limit'],'coins':0x0,'numBush':0x0,'numWheel':0x0,'isPaused':!0x1,'unReady':!0x1,'isGameOver':!0x1,'isGamePlay':!0x1,'gametimer':new ig['Timer'](),'shakeDelay':0.3,'toNormalSpeedDelay':0x3,'coinMultiply':0x64,'score':0x0,'offsetShake':{
'x':0x0,'y':0x0
},'buttons':[],'isStartingSFX':!0x1,'startSfx':'startengine','carloopSfx':'engineloop','sfxLoopType':'none','isSfxLoopPlay':!0x1,'init':function(_0x2f3352,_0x3f07d8,_0x355098){
this['parent'](_0x2f3352,_0x3f07d8,_0x355098),ig['game']['manager']=this,ig['global']['sfxLoop']&&(this['carloopSfx']=ig['global']['sfxLoop'],this['startSfx']='start'+this['carloopSfx']),this['initButton'](),this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{

}),this['car']=ig['game']['spawnEntity'](EntityCar,0x0,0x0,{
'road':this['road']
}),this['onResizeScreen'](),this['stopSfxLoop'](),ig['getSound'](this['carloopSfx'])['loop'](!0x0),this['speed']=0.01*this['normalSpeed'],ig['game']['hud']['reload']('gameplay',function(){
this['startRunEffect'](this['start']['bind'](this));

}['bind'](this));

},'initButton':function(){
var _0x36c341=ig['game']['spawnEntity'](EntityButton,-0x14,0x14,{
'zIndex':this['zIndex']+0x1,'anchor':'top-right','align':'top-right','image':this['btnPauseImg'],'scale':{
'x':1.5,'y':1.5
},'onClick':this['onClickPause']['bind'](this)
});
this['buttons']['push'](_0x36c341),_0x36c341=ig['game']['spawnEntity'](EntityButtonSound,-0x64,0x14,{
'zIndex':this['zIndex']+0x1,'anchor':'top-right','align':'top-right','scale':{
'x':1.5,'y':1.5
}
}),this['buttons']['push'](_0x36c341);

},'start':function(){
ig['game']['load']('tutorial')?this['startTutorial']():this['startGame']();

},'startGame':function(){
this['tutorial']=null,this['isGamePlay']=!0x0,this['currentLives']=this['lives'],this['gametimer']['reset'](),this['spawnObstacles'](),this['spawnCollectables']();

},'startTutorial':function(){
this['currentLives']=this['lives'],this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'manager':this
});

},'paused':function(){
this['pauseTweens'](),this['pauseSfxLoop'](),this['tutorial']&&this['tutorial']['pause'](),this['gametimer']['pause'](),this['isPaused']=!0x0,this['car']['paused'](),this['disableButtons']();

},'resume':function(){
this['isPaused']=!0x1,this['car']['resume'](),this['gametimer']['unpause'](),this['tutorial']&&this['tutorial']['resume'](),this['resumeTweens'](),this['resumeSfxLoop'](),this['enableButtons']();

},'gameover':function(){
this['stopSfxLoop'](),this['paused'](),ig['game']['coins']=this['coins'],ig['game']['score']=Math['floor'](this['getScore']()),ig['game']['score']>ig['game']['load']('best')&&ig['game']['save']('best',ig['game']['score']),this['isGameOver']=!0x0,this['popupGameover']=ig['game']['spawnEntity'](PopupGameover,0x0,0x0,{

});

},'update':function(){
this['road']['sunPos']={
'x':ig['system']['width']/0x2,'y':this['road']['endViewPosY']-0xa
},!this['isPaused']&&!this['isGameOver']&&(this['parent'](),this['checkKeyboardInput'](),this['road']['updatePosition'](this['speed']),this['updateSound'](),!this['tutorial']&&this['isGamePlay']&&(this['score']+=ig['system']['tick']*this['speed'],this['updateSpeed'](),this['updateSpawnTimer']()));

},'disableButtons':function(){
for(var _0xb3ab35=0x0;
_0xb3ab35<this['buttons']['length'];
_0xb3ab35++){
var _0x2c13a3=this['buttons'][_0xb3ab35];
_0x2c13a3['disable']instanceof Function&&_0x2c13a3['disable']();

}
},'enableButtons':function(){
for(var _0x13e5c6=0x0;
_0x13e5c6<this['buttons']['length'];
_0x13e5c6++){
var _0x396edf=this['buttons'][_0x13e5c6];
_0x396edf['enable']instanceof Function&&_0x396edf['enable']();

}
},'getScore':function(){
return(this['score']/0x3e8)['toFixed'](0x2);

},'updateSound':function(){
this['isSfxLoopPlay']&&(ig['getSound'](this['startSfx'])['_sounds'][0x0]['_ended']&&this['isStartingSFX']?this['playSfxLoop'](this['carloopSfx']):ig['getSound'](this['carloopSfx']));

},'playSfxLoop':function(_0x221f55){
ig['game']['playSfx'](_0x221f55),this['sfxLoopType']=_0x221f55,this['isStartingSFX']=_0x221f55==this['startSfx'],this['isSfxLoopPlay']=!0x0;

},'pauseSfxLoop':function(){
this['isSfxLoopPlay']&&ig['getSound'](this['sfxLoopType'])['pause']();

},'resumeSfxLoop':function(){
this['isSfxLoopPlay']&&ig['getSound'](this['sfxLoopType'])['play']();

},'stopSfxLoop':function(){
ig['getSound'](this['startSfx'])['stop'](),ig['getSound'](this['carloopSfx'])['stop'](),this['isSfxLoopPlay']=!0x1;

},'spawnObstacleTimer':0x0,'spawnObstacleDelay':0.8,'spawnCollectableTimer':0x0,'spawnCollectableDelay':0x2,'updateSpawnTimer':function(){
var _0x3bd714=Math['floor'](this['score']/0x3e8),_0x3bd714=0x0<_0x3bd714?Math['floor'](_0x3bd714/0x64):0x0;
this['spawnObstacleTimer']+=ig['system']['tick']*(this['speed']/0x2710),this['spawnCollectableTimer']+=ig['system']['tick']*(this['speed']/0x2710),this['spawnObstacleTimer']>this['spawnObstacleDelay']&&(this['spawnObstacles'](),this['spawnObstacleTimer']=0x0,this['spawnObstacleDelay']=0.8-_0x3bd714/0xa,0.5>this['spawnObstacleDelay']&&(this['spawnObstacleDelay']=0.5)),this['spawnCollectableTimer']>this['spawnCollectableDelay']&&(this['spawnCollectables'](),this['spawnCollectableTimer']=0x0,this['spawnCollectableDelay']=0x2-_0x3bd714/0xa,0x1>this['spawnCollectableDelay']&&(this['spawnCollectableDelay']=0x1));

},'spawnObstacles':function(){
if(this['road']){
for(var _0x5cd8a9=0x0;
0x3>_0x5cd8a9;
_0x5cd8a9++){
var _0x2405ad=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']-_0x5cd8a9)),_0x14d4e3=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+_0x5cd8a9));
if(0x0!=_0x2405ad['items']['length']||0x0!=_0x14d4e3['items']['length'])return;

}var _0x5cd8a9=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*this['objectDistance']),_0x2405ad=[0x0,0x1,0x2],_0x2281a8=_0x2405ad[ig['random'](0x0,_0x2405ad['length']-0x1)];
_0x2405ad['splice'](_0x2281a8,0x1);
var _0x137e95=this['road']['lanesPosX'][_0x2281a8],_0x14d4e3=_0x5cd8a9['index']*this['road']['segmentLength'],_0x2281a8=ig['game']['spawnEntity'](EntityObstacle,-0x3e8,-0x3e8,{
'segment':_0x5cd8a9,'currentLaneIndex':_0x2281a8,'offset':_0x137e95,'z':_0x14d4e3,'onHitCallback':this['onHitCallback']['bind'](this)
});
_0x5cd8a9['items']['push'](_0x2281a8),_0x2281a8=~~(this['score']/0x3e8),_0x2281a8=(0.5<_0x2281a8/0x3e8?0.51:_0x2281a8/0x3e8)+0.2,Math['random']()>_0x2281a8||(_0x2281a8=_0x2405ad[ig['random'](0x0,_0x2405ad['length']-0x1)],_0x137e95=this['road']['lanesPosX'][_0x2281a8],_0x2281a8=ig['game']['spawnEntity'](EntityObstacle,-0x3e8,-0x3e8,{
'segment':_0x5cd8a9,'currentLaneIndex':_0x2281a8,'offset':_0x137e95,'z':_0x14d4e3,'onHitCallback':this['onHitCallback']['bind'](this)
}),_0x5cd8a9['items']['push'](_0x2281a8));

}
},'spawnCollectables':function(){
if(this['road']){
var _0x10dcca=ig['randomInt'](0x2,0x3);
this['tutorial']&&(_0x10dcca=0x1);
for(var _0x35eecb=-0x2;
_0x35eecb<0x3*_0x10dcca;
_0x35eecb++){
var _0x2c9fa6=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+_0x35eecb));
if(0x0!=_0x2c9fa6['items']['length'])return;

}for(var _0x2c9fa6=[0x0,0x1,0x2],_0x35eecb=_0x2c9fa6[ig['random'](0x0,_0x2c9fa6['length']-0x1)],_0x45a3a5=this['road']['lanesPosX'][_0x35eecb],_0x86696c=0x0;
_0x86696c<_0x10dcca;
_0x86696c++){
var _0x2c9fa6=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+0x3*_0x86696c)),_0x51cd64=ig['game']['spawnEntity'](EntityCollectable,-0x3e8,-0x3e8,{
'currentLaneIndex':_0x35eecb,'offset':_0x45a3a5,'z':_0x2c9fa6['index']*this['road']['segmentLength'],'segment':_0x2c9fa6,'onHitCallback':this['onHitCallback']['bind'](this)
});
_0x2c9fa6['items']['push'](_0x51cd64);

}
}
},'clicked':function(){
if(!this['car']['isSwitchingLane']&&!this['isPaused']&&!this['isGameOver']){
var _0x50b156=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'];
null==this['mouseSwipePosX']&&(this['mouseSwipePosX']=_0x50b156);

}
},'clicking':function(){
if(null!=this['mouseSwipePosX']){
var _0x53c505=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'];
_0x53c505>this['mouseSwipePosX']+this['mouseSwipeSensitivity']?this['moveRight']():_0x53c505<this['mouseSwipePosX']-this['mouseSwipeSensitivity']&&this['moveLeft']();

}
},'released':function(){
this['mouseSwipePosX']=null;

},'checkKeyboardInput':function(){
this['car']['isSwitchingLane']||(ig['input']['pressed']('left')?this['moveLeft']():ig['input']['pressed']('right')&&this['moveRight']());

},'moveLeft':function(){
this['tutorial']&&0x1>this['tutorial']['step']||(this['mouseSwipePosX']=null,0x0!=this['currentLaneIndex']&&(this['currentLaneIndex']--,this['car']['moveTo'](this['road']['lanesPosX'][this['currentLaneIndex']],0x1),this['tutorial']&&this['tutorial']['setState']('moveLeft',!0x0)));

},'moveRight':function(){
this['tutorial']&&0x1>this['tutorial']['step']||(this['mouseSwipePosX']=null,0x2!=this['currentLaneIndex']&&(this['currentLaneIndex']++,this['car']['moveTo'](this['road']['lanesPosX'][this['currentLaneIndex']],0x2),this['tutorial']&&this['tutorial']['setState']('moveRight',!0x0)));

},'updaterSpeedCD':0x3,'updateSpeed':function(){
if(this['speed']>=this['limitSpeed'])this['speed']=this['normalSpeed']=this['limitSpeed'];
else{
if(!(this['normalSpeed']>=this['limitSpeed'])){
var _0x412893=Math['floor'](this['score']/0x3e8);
0x64<=_0x412893&&0x0==_0x412893%0x64&&0x0>this['updaterSpeedCD']&&(this['speed']=this['normalSpeed']+=0x2bc,this['updaterSpeedCD']=0x3,ig['game']['hud']['showNotif'](_STRINGS['Game']['speedup'])),0x0>this['updaterSpeedCD']||(this['updaterSpeedCD']-=ig['system']['tick']);

}
}
},'onHitByObstacle':function(){
this['currentLives']--,0x0==this['currentLives']?0x0<this['numRevive']?(this['numRevive']--,this['startHitEffect'](this['showRevivePopup']['bind'](this))):this['startHitEffect'](this['gameover']['bind'](this)):this['startHitEffect'](this['startRunEffect']['bind'](this)),this['unReady']=!0x0;

},'onHitByCollectable':function(){
this['coins']++;

},'startHitEffect':function(_0x166a97){
this['stopSfxLoop'](),this['speed']=0.1*this['normalSpeed'],this['stopTweens'](),this['tween']({

},this['shakeDelay'],{
'onUpdate':function(){
var _0x3250a9={
'x':ig['randomInt'](0xa,0x14),'y':ig['randomInt'](0xa,0x14)
};
this['offsetShake']={
'x':_0x3250a9['x']/0xa,'y':_0x3250a9['y']/0xa
},this['road']['startShake'](_0x3250a9),this['car']['startShake'](_0x3250a9);

}['bind'](this),'onComplete':function(){
this['offsetShake']={
'x':0x0,'y':0x0
},this['unReady']&&(this['unReady']=!0x1),this['road']['stopShake'](),this['car']['stopShake'](),_0x166a97&&_0x166a97();

}['bind'](this)
})['start']();

},'startRunEffect':function(_0xe94c59){
this['playSfxLoop'](this['startSfx']),this['stopTweens'](),this['tween']({
'speed':this['normalSpeed']
},this['toNormalSpeedDelay'],{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':function(){
this['speed']=this['normalSpeed'],_0xe94c59&&_0xe94c59();

}['bind'](this)
})['start']();

},'onHitCallback':function(_0x3af122,_0x4c94cf){
var _0x3cfaac=this['road']['findSegment'](_0x3af122['z']);
void 0x0!=_0x3cfaac&&(_0x3cfaac['items']['splice'](_0x3cfaac['items']['indexOf'](_0x3af122),0x1),'obstacle'==_0x3af122['tag']?_0x4c94cf?(ig['game']['playSfx']('bump'),this['unReady']||(this['onHitByObstacle'](),this['tutorial']&&this['tutorial']['hitByObstacleSection']())):this['tutorial']&&this['tutorial']['setState']('obstacle',!0x0):'collectable'==_0x3af122['tag']&&(_0x4c94cf?(ig['game']['playSfx']('coin'),this['onHitByCollectable'](),this['tutorial']&&this['tutorial']['setState']('collectable',!0x0)):this['tutorial']&&this['spawnCollectables']()));

},'showRevivePopup':function(){
this['paused'](),this['popupRevive']=ig['game']['spawnEntity'](PopupRevive,0x0,0x0,{
'onRefuse':this['gameover']['bind'](this),'numChance':this['numRevive']+0x1,'onGiveReward':this['onCloseRevivePopup']['bind'](this)
});

},'onCloseRevivePopup':function(){
this['popupRevive']['kill'](),this['currentLives']++,this['resume'](),this['startRunEffect']();

},'onClosePopupPause':function(){
this['popupPaused']['kill'](),this['resume']();

},'onClickPause':function(){
this['isGameOver']||(this['popupPaused']=ig['game']['spawnEntity'](PopupPaused,0x0,0x0,{
'onClose':this['onClosePopupPause']['bind'](this)
}),this['paused']());

},'onResizeScreen':function(){
this['updateItemPos'](),this['road']['resizeShadowLayer'](),this['size']={
'x':ig['system']['width'],'y':ig['system']['height']
},null==this['mouseSwipePosX'],this['mouseSwipeSensitivity']=this['initMouseSwipeSensitivity']*(ig['responsive']['originalWidth']/ ig['system']['width']);

},'updateItemPos':function(){
var _0x3980fe=ig['responsive']['toAnchor'](0x0,0x0,'middle-center');
Math['min'](Math['min'](ig['system']['width']/0x21c,ig['system']['height']/0x3c0),Math['min'](ig['system']['width']/0x3c0,ig['system']['height']/0x21c)),_0x3980fe=_0x3980fe['y']+0.5*ig['responsive']['originalHeight']-(this['road']['size']['y']+0xc8),_0x3980fe=0xc8>=_0x3980fe?0xc8:_0x3980fe,this['road']['setAnchoredPosition'](0.5*-this['road']['size']['x'],-this['road']['size']['y']-_0x3980fe,'bottom-center'),this['road']['scanEndView']=0x0,this['car']['scale']=0x1<_0x3980fe/0xc8?0x1+(_0x3980fe-0xc8)/this['car']['image']['width']:0x1;

},'draw':function(){
this['parent'](),this['road']['renderRoad'](this['car']['currentLanePosX']),this['drawScore']();

},'drawBackground':function(_0x494c99){
var _0x4dfdce,_0x5bbcdd=0x0,_0x228683=_0x494c99?_0x494c99:ig['system']['context'];
_0x228683['save']();
var _0x4c0381=ig['system']['width']/this['bg']['width'];
_0x494c99=this['bg']['width']*_0x4c0381,_0x4dfdce=this['bg']['height']*_0x4c0381,ig['system']['height']>ig['system']['width']&&this['bg']['height']*_0x4c0381-0x64<this['road']['endViewPosY']?(_0x4dfdce=this['road']['endViewPosY']+0x64,_0x4c0381=_0x4dfdce/this['bg']['height'],_0x494c99=this['bg']['width']*_0x4c0381):_0x4dfdce/0x2>this['road']['endViewPosY']&&(_0x5bbcdd=this['road']['endViewPosY']-_0x4dfdce/0x2),this['bg']['drawImageCtx'](_0x228683,0x0,0x0,this['bg']['width'],this['bg']['height'],ig['system']['width']/0x2-_0x494c99/0x2+this['offsetShake']['x'],_0x5bbcdd+this['offsetShake']['y'],_0x494c99,_0x4dfdce),_0x228683['restore']();

},'drawScore':function(){
if(!this['tutorial']){
var _0x5d0471;
_0x5d0471=ig['system']['width']/0x2;
var _0x1e8c71=ig['system']['context'];
_0x1e8c71['save']();
var _0x77fa3a=ig['hexToRgb']('#231f20'),_0x410dcc=_0x1e8c71['createLinearGradient'](_0x5d0471-0xc8,0x0,_0x5d0471+0xc8,0x0);
_0x410dcc['addColorStop'](0x0,'rgba('+[_0x77fa3a['r'],_0x77fa3a['g'],_0x77fa3a['b']]['join']()+',0)'),_0x410dcc['addColorStop'](0.4,'#231f20'),_0x410dcc['addColorStop'](0.6,'#231f20'),_0x410dcc['addColorStop'](0x1,'rgba('+[_0x77fa3a['r'],_0x77fa3a['g'],_0x77fa3a['b']]['join']()+',0)'),_0x1e8c71['fillStyle']=_0x410dcc,_0x1e8c71['fillRect'](_0x5d0471-0xc8,0x1e,0x190,0x78),_0x1e8c71['fillStyle']='white',_0x1e8c71['font']='120px\x20rajdhani',_0x1e8c71['textAlign']='center',_0x1e8c71['textBaseline']='middle',_0x77fa3a=this['getScore']()['split']('.'),_0x1e8c71['fillText'](_0x77fa3a[0x0]+'.',_0x5d0471,0x63),_0x5d0471+=_0x1e8c71['measureText'](_0x77fa3a[0x0])['width']/0x2,_0x1e8c71['font']='60px\x20rajdhani',_0x1e8c71['textAlign']='left',_0x1e8c71['fillText'](_0x77fa3a[0x1],_0x5d0471+0xf,0x6f),_0x1e8c71['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controller.gameplay','game.entities.pointer')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameManager','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x1d0,'y':0xb4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.packer.packer-plugin','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.costum.ducle-plugins','plugins.costum.common','plugins.costum.texture-pattern','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.game')['defines'](function(){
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
'name':'MJS-Countryside-Bus-Drive','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['loadAudio'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'tutorial':!![],'audio':!![],'sound':!![],'music':!![],'level':0x1,'coins':0x0,'score':0x0,'best':0x0
};

},'loadAudio':function(){
!ig['game']['load']('sound')&&ig['soundHandler']['sfxPlayer']['mute'](),!ig['game']['load']('music')&&ig['soundHandler']['bgmPlayer']['mute'](),!ig['game']['load']('audio')&&ig['soundHandler']['muteAll']();

},'playSfx':function(_0x43854d){
ig['soundHandler']['sfxPlayer']['play'](_0x43854d);

},'stopSfx':function(_0x2ba276){
ig['soundHandler']['sfxPlayer']['stop'](_0x2ba276);

},'onResizeScreen':function(){
for(var _0x2526f0=0x0;
_0x2526f0<this['entities']['length'];
_0x2526f0++){
this['entities'][_0x2526f0]['onResizeScreen']instanceof Function&&this['entities'][_0x2526f0]['onResizeScreen']();

}
},'setupInput':function(){
ig['input']['bind'](ig['KEY']['A'],'LEFT'),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'LEFT'),ig['input']['bind'](ig['KEY']['D'],'RIGHT'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'RIGHT');

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xa88ec2=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0xa88ec2,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0xa88ec2);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x1f2e52){
console['log'](_0x1f2e52);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]):this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x33cf19){
console['log'](_0x33cf19),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0x195f10){
for(i=0x0;
i<_0x195f10['length'];
i++){
if($('#'+_0x195f10[i]))$('#'+_0x195f10[i])['show']();
if(document['getElementById'](_0x195f10[i]))document['getElementById'](_0x195f10[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x124b6d){
for(i=0x0;
i<_0x124b6d['length'];
i++){
if($('#'+_0x124b6d[i]))$('#'+_0x124b6d[i])['hide']();
if(document['getElementById'](_0x124b6d[i]))document['getElementById'](_0x124b6d[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':1.2,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x321ca3=0x0;
_0x321ca3<this['entities']['length'];
_0x321ca3++){
this['entities'][_0x321ca3]['ignorePause']&&this['entities'][_0x321ca3]['update']();

}
},'checkWhilePaused':function(){
var _0x29accf={

};
for(var _0x5bbb87=0x0;
_0x5bbb87<this['entities']['length'];
_0x5bbb87++){
var _0x53d93c=this['entities'][_0x5bbb87];
if(_0x53d93c['ignorePause']){
if(_0x53d93c['type']==ig['Entity']['TYPE']['NONE']&&_0x53d93c['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x53d93c['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x2e567b={

},_0x18d288=Math['floor'](_0x53d93c['pos']['x']/this['cellSize']),_0x4ee7aa=Math['floor'](_0x53d93c['pos']['y']/this['cellSize']),_0x377473=Math['floor']((_0x53d93c['pos']['x']+_0x53d93c['size']['x'])/this['cellSize'])+0x1,_0x146fa5=Math['floor']((_0x53d93c['pos']['y']+_0x53d93c['size']['y'])/this['cellSize'])+0x1;
for(var _0x224788=_0x18d288;
_0x224788<_0x377473;
_0x224788++){
for(var _0x541223=_0x4ee7aa;
_0x541223<_0x146fa5;
_0x541223++){
if(!_0x29accf[_0x224788])_0x29accf[_0x224788]={

},_0x29accf[_0x224788][_0x541223]=[_0x53d93c];
else{
if(!_0x29accf[_0x224788][_0x541223])_0x29accf[_0x224788][_0x541223]=[_0x53d93c];
else{
var _0x24be95=_0x29accf[_0x224788][_0x541223];
for(var _0x4ff784=0x0;
_0x4ff784<_0x24be95['length'];
_0x4ff784++){
_0x53d93c['touches'](_0x24be95[_0x4ff784])&&!_0x2e567b[_0x24be95[_0x4ff784]['id']]&&(_0x2e567b[_0x24be95[_0x4ff784]['id']]=!![],ig['Entity']['checkPair'](_0x53d93c,_0x24be95[_0x4ff784]));

}_0x24be95['push'](_0x53d93c);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4b5ecd,_0x33e69b,_0x40fbcd){
var _0x142b0d=_0x4b5ecd['canvas'];
_0x4b5ecd['clearRect'](0x0,0x0,_0x33e69b,_0x40fbcd),_0x142b0d['style']['display']='none',_0x142b0d['offsetHeight'],_0x142b0d['style']['display']='inherit';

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
},'debugCL':function(_0x569f37){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x569f37)):(this['debug']['length']<0x32?this['debug']['push'](_0x569f37):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x569f37)),this['debugLine']++),console['log'](_0x569f37);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x4a9f8c=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x4a9f8c['save'](),_0x4a9f8c['textBaseline']='bottom',_0x4a9f8c['textAlign']='left',_0x4a9f8c['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x4a9f8c['fillStyle']=fillStyle||'#ffffff',_0x4a9f8c['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x4a9f8c['restore']();

}
}
}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x346a40=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x346a40,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x346a40,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

}['bind'](this)),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
