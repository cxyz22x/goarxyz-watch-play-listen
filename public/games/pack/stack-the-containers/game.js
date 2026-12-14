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
},'Results':{
'Title':'High\x20score'
},'Tutorial':{
'Init':'Tap\x20to\x20jump\x20and\x20avoid\x20obstacles.\x20Beware\x20of\x20the\x20running\x20technicians,\x20hitting\x20them\x20means\x20losing\x20a\x20health.'
},'Game':{
'Settings':'SETTINGS','GameOver':'GAME\x20OVER','Shop':'SHOP','Wave':'WAVE','Score':'SCORE','Best':'BEST','DescMagnet':'Coin\x20Magnet\x20Duration','DescShield':'Shield\x20Duration','DescDouble':'Double\x20Coin\x20Duration','DescMachine':'Machine\x20Gun\x20Duration','DescLaser':'Laser\x20Duration'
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
},'Versioning':{
'Version':'1.0.0','Build':'4','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x54c828=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x374b2e=_0x54c828['MobileAdInGamePreroll'],_0x50fa7f=_0x374b2e+_0x54c828['MobileAdInGamePreroll2'],_0x54c828=_0x50fa7f+_0x54c828['MobileAdInGamePreroll3'],_0x1f2315=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1f2315),_0x1f2315<=_0x374b2e?this['selectedOverlayName']='MobileAdInGamePreroll':_0x1f2315<=_0x50fa7f?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x1f2315<=_0x54c828&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4c2d1e){
var _0xec440e=_0x4c2d1e,_0x17763a=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0xec440e+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0xec440e--,0x0>_0xec440e&&(clearInterval(_0x17763a),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x2c3ffd=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x37f2b7=_0x2c3ffd['MobileAdInGameHeader'],_0xb51c2a=_0x37f2b7+_0x2c3ffd['MobileAdInGameHeader2'],_0x2c3ffd=_0xb51c2a+_0x2c3ffd['MobileAdInGameHeader3'],_0x5ab012=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5ab012),_0x5ab012<=_0x37f2b7?this['selectedOverlayName']='MobileAdInGameHeader':_0x5ab012<=_0xb51c2a?this['selectedOverlayName']='MobileAdInGameHeader2':_0x5ab012<=_0x2c3ffd&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x34aa0d){
var _0xdef321=setInterval(function(){
_0x34aa0d--,0x0>_0x34aa0d&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0xdef321));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3121c5=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x822a6f=_0x3121c5['MobileAdInGameFooter'],_0x2ef102=_0x822a6f+_0x3121c5['MobileAdInGameFooter2'],_0x3121c5=_0x2ef102+_0x3121c5['MobileAdInGameFooter3'],_0x53bf1d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x53bf1d),_0x53bf1d<=_0x822a6f?this['selectedOverlayName']='MobileAdInGameFooter':_0x53bf1d<=_0x2ef102?this['selectedOverlayName']='MobileAdInGameFooter2':_0x53bf1d<=_0x3121c5&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3ca576){
var _0x5a5c54=setInterval(function(){
_0x3ca576--,0x0>_0x3ca576&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x5a5c54));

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
var _0x570692=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x176317=_0x570692['MobileAdInGameEnd'],_0x404a24=_0x176317+_0x570692['MobileAdInGameEnd2'],_0x570692=_0x404a24+_0x570692['MobileAdInGameEnd3'],_0x12accc=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x12accc),_0x12accc<=_0x176317?this['selectedOverlayName']='MobileAdInGameEnd':_0x12accc<=_0x404a24?this['selectedOverlayName']='MobileAdInGameEnd2':_0x12accc<=_0x570692&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2806bd){
var _0x5de56b=_0x2806bd,_0x3eac0f=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5de56b+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x5de56b--,0x0>_0x5de56b&&(clearInterval(_0x3eac0f),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x533bc3,_0x3869c7){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x533bc3['document']?_0x3869c7(_0x533bc3,!0x0):function(_0x50f658){
if(!_0x50f658['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3869c7(_0x50f658);

}:_0x3869c7(_0x533bc3);

}('undefined'!=typeof window?window:this,function(_0x428938,_0x43e203){
function _0x3661c5(_0x4cd753,_0x53d2b1){
_0x53d2b1=_0x53d2b1||_0x4ce14a;
var _0x457ed6=_0x53d2b1['createElement']('script');
_0x457ed6['text']=_0x4cd753,_0x53d2b1['head']['appendChild'](_0x457ed6)['parentNode']['removeChild'](_0x457ed6);

}function _0x43af07(_0x9de880){
var _0x3e0353=!!_0x9de880&&'length'in _0x9de880&&_0x9de880['length'],_0x12fc23=_0x347245['type'](_0x9de880);
return'function'!==_0x12fc23&&!_0x347245['isWindow'](_0x9de880)&&('array'===_0x12fc23||0x0===_0x3e0353||'number'==typeof _0x3e0353&&0x0<_0x3e0353&&_0x3e0353-0x1 in _0x9de880);

}function _0x39f823(_0x54dc5b,_0x327b9c){
return _0x54dc5b['nodeName']&&_0x54dc5b['nodeName']['toLowerCase']()===_0x327b9c['toLowerCase']();

}function _0x40ad39(_0x47f191,_0x10bf8a,_0x72d3d6){
return _0x347245['isFunction'](_0x10bf8a)?_0x347245['grep'](_0x47f191,function(_0x136a72,_0x1214b0){
return!!_0x10bf8a['call'](_0x136a72,_0x1214b0,_0x136a72)!==_0x72d3d6;

}):_0x10bf8a['nodeType']?_0x347245['grep'](_0x47f191,function(_0x1da7a2){
return _0x1da7a2===_0x10bf8a!==_0x72d3d6;

}):'string'!=typeof _0x10bf8a?_0x347245['grep'](_0x47f191,function(_0x4d61ef){
return-0x1<_0x494caf['call'](_0x10bf8a,_0x4d61ef)!==_0x72d3d6;

}):_0x466112['test'](_0x10bf8a)?_0x347245['filter'](_0x10bf8a,_0x47f191,_0x72d3d6):(_0x10bf8a=_0x347245['filter'](_0x10bf8a,_0x47f191),_0x347245['grep'](_0x47f191,function(_0x465bbe){
return-0x1<_0x494caf['call'](_0x10bf8a,_0x465bbe)!==_0x72d3d6&&0x1===_0x465bbe['nodeType'];

}));

}function _0x2247ac(_0x96b898,_0xe22a5e){
for(;
(_0x96b898=_0x96b898[_0xe22a5e])&&0x1!==_0x96b898['nodeType'];
);
return _0x96b898;

}function _0x2531d3(_0x37a8b7){
return _0x37a8b7;

}function _0x4e36ed(_0x2bcacf){
throw _0x2bcacf;

}function _0x3a6271(_0x526f65,_0x47fde3,_0x516b0f,_0x6eb434){
var _0x6d250;
try{
_0x526f65&&_0x347245['isFunction'](_0x6d250=_0x526f65['promise'])?_0x6d250['call'](_0x526f65)['done'](_0x47fde3)['fail'](_0x516b0f):_0x526f65&&_0x347245['isFunction'](_0x6d250=_0x526f65['then'])?_0x6d250['call'](_0x526f65,_0x47fde3,_0x516b0f):_0x47fde3['apply'](void 0x0,[_0x526f65]['slice'](_0x6eb434));

}catch(_0x3184c7){
_0x516b0f['apply'](void 0x0,[_0x3184c7]);

}
}function _0xa3dc71(){
_0x4ce14a['removeEventListener']('DOMContentLoaded',_0xa3dc71),_0x428938['removeEventListener']('load',_0xa3dc71),_0x347245['ready']();

}function _0x224446(){
this['expando']=_0x347245['expando']+_0x224446['uid']++;

}function _0x56736c(_0x46b658,_0xb8e7e2,_0x2f4a51){
var _0x98e8f0;
if(void 0x0===_0x2f4a51&&0x1===_0x46b658['nodeType']){
if(_0x98e8f0='data-'+_0xb8e7e2['replace'](_0x19c674,'-$&')['toLowerCase'](),_0x2f4a51=_0x46b658['getAttribute'](_0x98e8f0),'string'==typeof _0x2f4a51){
try{
_0x2f4a51='true'===_0x2f4a51||'false'!==_0x2f4a51&&('null'===_0x2f4a51?null:_0x2f4a51===+_0x2f4a51+''?+_0x2f4a51:_0xb7bf8c['test'](_0x2f4a51)?JSON['parse'](_0x2f4a51):_0x2f4a51);

}catch(_0x4aeae5){

}_0x18bdaf['set'](_0x46b658,_0xb8e7e2,_0x2f4a51);

}else _0x2f4a51=void 0x0;

}return _0x2f4a51;

}function _0x213f58(_0x3cceaa,_0x3f7921,_0x4c4196,_0x11fa1d){
var _0x3b2889,_0x4cfc7a=0x1,_0x595018=0x14,_0x5bea33=_0x11fa1d?function(){
return _0x11fa1d['cur']();

}:function(){
return _0x347245['css'](_0x3cceaa,_0x3f7921,'');

},_0x161143=_0x5bea33(),_0x1d3597=_0x4c4196&&_0x4c4196[0x3]||(_0x347245['cssNumber'][_0x3f7921]?'':'px'),_0x4ee2c0=(_0x347245['cssNumber'][_0x3f7921]||'px'!==_0x1d3597&&+_0x161143)&&_0x2a40d0['exec'](_0x347245['css'](_0x3cceaa,_0x3f7921));
if(_0x4ee2c0&&_0x4ee2c0[0x3]!==_0x1d3597){
_0x1d3597=_0x1d3597||_0x4ee2c0[0x3],_0x4c4196=_0x4c4196||[],_0x4ee2c0=+_0x161143||0x1;
do _0x4cfc7a=_0x4cfc7a||'.5',_0x4ee2c0/=_0x4cfc7a,_0x347245['style'](_0x3cceaa,_0x3f7921,_0x4ee2c0+_0x1d3597);
while(_0x4cfc7a!==(_0x4cfc7a=_0x5bea33()/_0x161143)&&0x1!==_0x4cfc7a&&--_0x595018);

}return _0x4c4196&&(_0x4ee2c0=+_0x4ee2c0||+_0x161143||0x0,_0x3b2889=_0x4c4196[0x1]?_0x4ee2c0+(_0x4c4196[0x1]+0x1)*_0x4c4196[0x2]:+_0x4c4196[0x2],_0x11fa1d&&(_0x11fa1d['unit']=_0x1d3597,_0x11fa1d['start']=_0x4ee2c0,_0x11fa1d['end']=_0x3b2889)),_0x3b2889;

}function _0xec847d(_0x83d7b6,_0x5f5419){
for(var _0x422ca8,_0x57e4b8,_0x49ac62=[],_0x1355db=0x0,_0x37ae2b=_0x83d7b6['length'];
_0x1355db<_0x37ae2b;
_0x1355db++)if(_0x57e4b8=_0x83d7b6[_0x1355db],_0x57e4b8['style']){
if(_0x422ca8=_0x57e4b8['style']['display'],_0x5f5419){
if('none'===_0x422ca8&&(_0x49ac62[_0x1355db]=_0x3f6732['get'](_0x57e4b8,'display')||null,_0x49ac62[_0x1355db]||(_0x57e4b8['style']['display']='')),''===_0x57e4b8['style']['display']&&_0x583a53(_0x57e4b8)){
_0x422ca8=_0x49ac62;
var _0xd29d99=_0x1355db,_0xa8d2f1,_0x47a655=void 0x0;
_0xa8d2f1=_0x57e4b8['ownerDocument'];
var _0x11e82f=_0x57e4b8['nodeName'];
_0xa8d2f1=(_0x57e4b8=_0x3f5792[_0x11e82f])?_0x57e4b8:(_0x47a655=_0xa8d2f1['body']['appendChild'](_0xa8d2f1['createElement'](_0x11e82f)),_0x57e4b8=_0x347245['css'](_0x47a655,'display'),_0x47a655['parentNode']['removeChild'](_0x47a655),'none'===_0x57e4b8&&(_0x57e4b8='block'),_0x3f5792[_0x11e82f]=_0x57e4b8,_0x57e4b8),_0x422ca8[_0xd29d99]=_0xa8d2f1;

}
}else'none'!==_0x422ca8&&(_0x49ac62[_0x1355db]='none',_0x3f6732['set'](_0x57e4b8,'display',_0x422ca8));

}for(_0x1355db=0x0;
_0x1355db<_0x37ae2b;
_0x1355db++)null!=_0x49ac62[_0x1355db]&&(_0x83d7b6[_0x1355db]['style']['display']=_0x49ac62[_0x1355db]);
return _0x83d7b6;

}function _0x8416b5(_0x2504b7,_0x2c815d){
var _0x5244de;
return _0x5244de='undefined'!=typeof _0x2504b7['getElementsByTagName']?_0x2504b7['getElementsByTagName'](_0x2c815d||'*'):'undefined'!=typeof _0x2504b7['querySelectorAll']?_0x2504b7['querySelectorAll'](_0x2c815d||'*'):[],void 0x0===_0x2c815d||_0x2c815d&&_0x39f823(_0x2504b7,_0x2c815d)?_0x347245['merge']([_0x2504b7],_0x5244de):_0x5244de;

}function _0x3688bf(_0x269d87,_0x21c6f3){
for(var _0x212744=0x0,_0x212009=_0x269d87['length'];
_0x212744<_0x212009;
_0x212744++)_0x3f6732['set'](_0x269d87[_0x212744],'globalEval',!_0x21c6f3||_0x3f6732['get'](_0x21c6f3[_0x212744],'globalEval'));

}function _0x2be50b(_0x49787a,_0x3a984c,_0x32b49b,_0xc082b2,_0x2c3033){
for(var _0x3ef46c,_0x22cba7,_0x28f43c,_0x17856e,_0x2dafe5=_0x3a984c['createDocumentFragment'](),_0x1561f2=[],_0x125adf=0x0,_0x5a229a=_0x49787a['length'];
_0x125adf<_0x5a229a;
_0x125adf++)if(_0x3ef46c=_0x49787a[_0x125adf],_0x3ef46c||0x0===_0x3ef46c){
if('object'===_0x347245['type'](_0x3ef46c))_0x347245['merge'](_0x1561f2,_0x3ef46c['nodeType']?[_0x3ef46c]:_0x3ef46c);
else{
if(_0x2e0c34['test'](_0x3ef46c)){
_0x22cba7=_0x22cba7||_0x2dafe5['appendChild'](_0x3a984c['createElement']('div')),_0x28f43c=(_0x224ff0['exec'](_0x3ef46c)||['',''])[0x1]['toLowerCase'](),_0x28f43c=_0x3a7675[_0x28f43c]||_0x3a7675['_default'],_0x22cba7['innerHTML']=_0x28f43c[0x1]+_0x347245['htmlPrefilter'](_0x3ef46c)+_0x28f43c[0x2];
for(_0x28f43c=_0x28f43c[0x0];
_0x28f43c--;
)_0x22cba7=_0x22cba7['lastChild'];
_0x347245['merge'](_0x1561f2,_0x22cba7['childNodes']),_0x22cba7=_0x2dafe5['firstChild'],_0x22cba7['textContent']='';

}else _0x1561f2['push'](_0x3a984c['createTextNode'](_0x3ef46c));

}
}_0x2dafe5['textContent']='';
for(_0x125adf=0x0;
_0x3ef46c=_0x1561f2[_0x125adf++];
)if(_0xc082b2&&-0x1<_0x347245['inArray'](_0x3ef46c,_0xc082b2))_0x2c3033&&_0x2c3033['push'](_0x3ef46c);
else{
if(_0x17856e=_0x347245['contains'](_0x3ef46c['ownerDocument'],_0x3ef46c),_0x22cba7=_0x8416b5(_0x2dafe5['appendChild'](_0x3ef46c),'script'),_0x17856e&&_0x3688bf(_0x22cba7),_0x32b49b){
for(_0x28f43c=0x0;
_0x3ef46c=_0x22cba7[_0x28f43c++];
)_0x277e71['test'](_0x3ef46c['type']||'')&&_0x32b49b['push'](_0x3ef46c);

}
}return _0x2dafe5;

}function _0x401e23(){
return!0x0;

}function _0x4e8f4c(){
return!0x1;

}function _0x56954c(){
try{
return _0x4ce14a['activeElement'];

}catch(_0x37d741){

}
}function _0x5e6d6a(_0x4a985a,_0x58fe06,_0x589ee0,_0x24bef5,_0x32c4bc,_0x3b518f){
var _0x502cb7,_0x6f2d3;
if('object'==typeof _0x58fe06){
'string'!=typeof _0x589ee0&&(_0x24bef5=_0x24bef5||_0x589ee0,_0x589ee0=void 0x0);
for(_0x6f2d3 in _0x58fe06)_0x5e6d6a(_0x4a985a,_0x6f2d3,_0x589ee0,_0x24bef5,_0x58fe06[_0x6f2d3],_0x3b518f);
return _0x4a985a;

}if(null==_0x24bef5&&null==_0x32c4bc?(_0x32c4bc=_0x589ee0,_0x24bef5=_0x589ee0=void 0x0):null==_0x32c4bc&&('string'==typeof _0x589ee0?(_0x32c4bc=_0x24bef5,_0x24bef5=void 0x0):(_0x32c4bc=_0x24bef5,_0x24bef5=_0x589ee0,_0x589ee0=void 0x0)),!0x1===_0x32c4bc)_0x32c4bc=_0x4e8f4c;
else{
if(!_0x32c4bc)return _0x4a985a;

}return 0x1===_0x3b518f&&(_0x502cb7=_0x32c4bc,_0x32c4bc=function(_0x908a14){
return _0x347245()['off'](_0x908a14),_0x502cb7['apply'](this,arguments);

},_0x32c4bc['guid']=_0x502cb7['guid']||(_0x502cb7['guid']=_0x347245['guid']++)),_0x4a985a['each'](function(){
_0x347245['event']['add'](this,_0x58fe06,_0x32c4bc,_0x24bef5,_0x589ee0);

});

}function _0x464b74(_0x15e0b1,_0x27fad8){
return _0x39f823(_0x15e0b1,'table')&&_0x39f823(0xb!==_0x27fad8['nodeType']?_0x27fad8:_0x27fad8['firstChild'],'tr')?_0x347245('>tbody',_0x15e0b1)[0x0]||_0x15e0b1:_0x15e0b1;

}function _0x535eca(_0x1cebf6){
return _0x1cebf6['type']=(null!==_0x1cebf6['getAttribute']('type'))+'/'+_0x1cebf6['type'],_0x1cebf6;

}function _0x23bbce(_0x46bfb6){
var _0x4b2732=_0x14d328['exec'](_0x46bfb6['type']);
return _0x4b2732?_0x46bfb6['type']=_0x4b2732[0x1]:_0x46bfb6['removeAttribute']('type'),_0x46bfb6;

}function _0x6ccc5(_0x5b1bed,_0x3f7634){
var _0x14aa31,_0x37ba9e,_0x4e820d,_0xac00d5,_0x55b9a8,_0x14d0d3;
if(0x1===_0x3f7634['nodeType']){
if(_0x3f6732['hasData'](_0x5b1bed)&&(_0x14aa31=_0x3f6732['access'](_0x5b1bed),_0x37ba9e=_0x3f6732['set'](_0x3f7634,_0x14aa31),_0x14d0d3=_0x14aa31['events']))for(_0x4e820d in(delete _0x37ba9e['handle'],_0x37ba9e['events']={

},_0x14d0d3)){
_0x14aa31=0x0;
for(_0x37ba9e=_0x14d0d3[_0x4e820d]['length'];
_0x14aa31<_0x37ba9e;
_0x14aa31++)_0x347245['event']['add'](_0x3f7634,_0x4e820d,_0x14d0d3[_0x4e820d][_0x14aa31]);

}_0x18bdaf['hasData'](_0x5b1bed)&&(_0xac00d5=_0x18bdaf['access'](_0x5b1bed),_0x55b9a8=_0x347245['extend']({

},_0xac00d5),_0x18bdaf['set'](_0x3f7634,_0x55b9a8));

}
}function _0x3626a7(_0x1a1f29,_0x4f2d09,_0x55f3ed,_0x203751){
_0x4f2d09=_0x2d3189['apply']([],_0x4f2d09);
var _0x14443c,_0x12f4d9,_0x1bba45,_0x3127c2,_0x1b0f5f=0x0,_0x27a735=_0x1a1f29['length'],_0x325d61=_0x27a735-0x1,_0xf77293=_0x4f2d09[0x0],_0x5f7307=_0x347245['isFunction'](_0xf77293);
if(_0x5f7307||0x1<_0x27a735&&'string'==typeof _0xf77293&&!_0x3b9ed8['checkClone']&&_0xd84ce0['test'](_0xf77293))return _0x1a1f29['each'](function(_0x570f61){
var _0x1642cb=_0x1a1f29['eq'](_0x570f61);
_0x5f7307&&(_0x4f2d09[0x0]=_0xf77293['call'](this,_0x570f61,_0x1642cb['html']())),_0x3626a7(_0x1642cb,_0x4f2d09,_0x55f3ed,_0x203751);

});
if(_0x27a735&&(_0x14443c=_0x2be50b(_0x4f2d09,_0x1a1f29[0x0]['ownerDocument'],!0x1,_0x1a1f29,_0x203751),_0x12f4d9=_0x14443c['firstChild'],0x1===_0x14443c['childNodes']['length']&&(_0x14443c=_0x12f4d9),_0x12f4d9||_0x203751)){
_0x12f4d9=_0x347245['map'](_0x8416b5(_0x14443c,'script'),_0x535eca);
for(_0x1bba45=_0x12f4d9['length'];
_0x1b0f5f<_0x27a735;
_0x1b0f5f++)_0x3127c2=_0x14443c,_0x1b0f5f!==_0x325d61&&(_0x3127c2=_0x347245['clone'](_0x3127c2,!0x0,!0x0),_0x1bba45&&_0x347245['merge'](_0x12f4d9,_0x8416b5(_0x3127c2,'script'))),_0x55f3ed['call'](_0x1a1f29[_0x1b0f5f],_0x3127c2,_0x1b0f5f);
if(_0x1bba45){
_0x14443c=_0x12f4d9[_0x12f4d9['length']-0x1]['ownerDocument'],_0x347245['map'](_0x12f4d9,_0x23bbce);
for(_0x1b0f5f=0x0;
_0x1b0f5f<_0x1bba45;
_0x1b0f5f++)_0x3127c2=_0x12f4d9[_0x1b0f5f],_0x277e71['test'](_0x3127c2['type']||'')&&!_0x3f6732['access'](_0x3127c2,'globalEval')&&_0x347245['contains'](_0x14443c,_0x3127c2)&&(_0x3127c2['src']?_0x347245['_evalUrl']&&_0x347245['_evalUrl'](_0x3127c2['src']):_0x3661c5(_0x3127c2['textContent']['replace'](_0x347bb4,''),_0x14443c));

}
}return _0x1a1f29;

}function _0x222b9d(_0x117f77,_0x28a7e6,_0x75cc3){
for(var _0x432253=_0x28a7e6?_0x347245['filter'](_0x28a7e6,_0x117f77):_0x117f77,_0x147520=0x0;
null!=(_0x28a7e6=_0x432253[_0x147520]);
_0x147520++)_0x75cc3||0x1!==_0x28a7e6['nodeType']||_0x347245['cleanData'](_0x8416b5(_0x28a7e6)),_0x28a7e6['parentNode']&&(_0x75cc3&&_0x347245['contains'](_0x28a7e6['ownerDocument'],_0x28a7e6)&&_0x3688bf(_0x8416b5(_0x28a7e6,'script')),_0x28a7e6['parentNode']['removeChild'](_0x28a7e6));
return _0x117f77;

}function _0x5bfd18(_0x56a508,_0x566f70,_0x296658){
var _0x123204,_0x5de415,_0x238c3e,_0x3f02c5,_0x5e8cd5=_0x56a508['style'];
return _0x296658=_0x296658||_0xe0a85a(_0x56a508),_0x296658&&(_0x3f02c5=_0x296658['getPropertyValue'](_0x566f70)||_0x296658[_0x566f70],''!==_0x3f02c5||_0x347245['contains'](_0x56a508['ownerDocument'],_0x56a508)||(_0x3f02c5=_0x347245['style'](_0x56a508,_0x566f70)),!_0x3b9ed8['pixelMarginRight']()&&_0x58cd26['test'](_0x3f02c5)&&_0x545b5f['test'](_0x566f70)&&(_0x123204=_0x5e8cd5['width'],_0x5de415=_0x5e8cd5['minWidth'],_0x238c3e=_0x5e8cd5['maxWidth'],_0x5e8cd5['minWidth']=_0x5e8cd5['maxWidth']=_0x5e8cd5['width']=_0x3f02c5,_0x3f02c5=_0x296658['width'],_0x5e8cd5['width']=_0x123204,_0x5e8cd5['minWidth']=_0x5de415,_0x5e8cd5['maxWidth']=_0x238c3e)),void 0x0!==_0x3f02c5?_0x3f02c5+'':_0x3f02c5;

}function _0x4e75cb(_0xe7a136,_0x5210c5){
return{
'get':function(){
return _0xe7a136()?void delete this['get']:(this['get']=_0x5210c5)['apply'](this,arguments);

}
};

}function _0x3e71b6(_0x3020e0){
var _0xdbbd0a=_0x347245['cssProps'][_0x3020e0];
if(!_0xdbbd0a){
var _0xdbbd0a=_0x347245['cssProps'],_0x250c67;
_0x7f2d7f:if(_0x250c67=_0x3020e0,!(_0x250c67 in _0x4a2a47)){
for(var _0x3e923a=_0x250c67[0x0]['toUpperCase']()+_0x250c67['slice'](0x1),_0xd0bbd5=_0x12caac['length'];
_0xd0bbd5--;
)if(_0x250c67=_0x12caac[_0xd0bbd5]+_0x3e923a,_0x250c67 in _0x4a2a47)break _0x7f2d7f;
_0x250c67=void 0x0;

}_0xdbbd0a=_0xdbbd0a[_0x3020e0]=_0x250c67||_0x3020e0;

}return _0xdbbd0a;

}function _0x48476a(_0x11ba6f,_0x58f8ee,_0x2be5e8){
return(_0x11ba6f=_0x2a40d0['exec'](_0x58f8ee))?Math['max'](0x0,_0x11ba6f[0x2]-(_0x2be5e8||0x0))+(_0x11ba6f[0x3]||'px'):_0x58f8ee;

}function _0x2bd18a(_0x51b8c4,_0x4328e8,_0x3cfae6,_0x10b123,_0xfb085d){
var _0x20d3b4=0x0;
for(_0x4328e8=_0x3cfae6===(_0x10b123?'border':'content')?0x4:'width'===_0x4328e8?0x1:0x0;
0x4>_0x4328e8;
_0x4328e8+=0x2)'margin'===_0x3cfae6&&(_0x20d3b4+=_0x347245['css'](_0x51b8c4,_0x3cfae6+_0x4379a2[_0x4328e8],!0x0,_0xfb085d)),_0x10b123?('content'===_0x3cfae6&&(_0x20d3b4-=_0x347245['css'](_0x51b8c4,'padding'+_0x4379a2[_0x4328e8],!0x0,_0xfb085d)),'margin'!==_0x3cfae6&&(_0x20d3b4-=_0x347245['css'](_0x51b8c4,'border'+_0x4379a2[_0x4328e8]+'Width',!0x0,_0xfb085d))):(_0x20d3b4+=_0x347245['css'](_0x51b8c4,'padding'+_0x4379a2[_0x4328e8],!0x0,_0xfb085d),'padding'!==_0x3cfae6&&(_0x20d3b4+=_0x347245['css'](_0x51b8c4,'border'+_0x4379a2[_0x4328e8]+'Width',!0x0,_0xfb085d)));
return _0x20d3b4;

}function _0x2ab14f(_0x40ed8d,_0x36391b,_0x3631e8){
var _0x4059ae,_0x430425=_0xe0a85a(_0x40ed8d),_0x1c5218=_0x5bfd18(_0x40ed8d,_0x36391b,_0x430425),_0x4e375b='border-box'===_0x347245['css'](_0x40ed8d,'boxSizing',!0x1,_0x430425);
return _0x58cd26['test'](_0x1c5218)?_0x1c5218:(_0x4059ae=_0x4e375b&&(_0x3b9ed8['boxSizingReliable']()||_0x1c5218===_0x40ed8d['style'][_0x36391b]),'auto'===_0x1c5218&&(_0x1c5218=_0x40ed8d['offset'+_0x36391b[0x0]['toUpperCase']()+_0x36391b['slice'](0x1)]),_0x1c5218=parseFloat(_0x1c5218)||0x0,_0x1c5218+_0x2bd18a(_0x40ed8d,_0x36391b,_0x3631e8||(_0x4e375b?'border':'content'),_0x4059ae,_0x430425)+'px');

}function _0x4ebefd(_0x3a36dc,_0x5c6a87,_0x312884,_0x257bdf,_0xe6a836){
return new _0x4ebefd['prototype']['init'](_0x3a36dc,_0x5c6a87,_0x312884,_0x257bdf,_0xe6a836);

}function _0x18455f(){
_0x366b2d&&(!0x1===_0x4ce14a['hidden']&&_0x428938['requestAnimationFrame']?_0x428938['requestAnimationFrame'](_0x18455f):_0x428938['setTimeout'](_0x18455f,_0x347245['fx']['interval']),_0x347245['fx']['tick']());

}function _0x58eb25(){
return _0x428938['setTimeout'](function(){
_0x32f13f=void 0x0;

}),_0x32f13f=_0x347245['now']();

}function _0xb64751(_0x35d41b,_0x3972ff){
var _0x4d1052,_0xe02e4a=0x0,_0x374c9b={
'height':_0x35d41b
};
for(_0x3972ff=_0x3972ff?0x1:0x0;
0x4>_0xe02e4a;
_0xe02e4a+=0x2-_0x3972ff)_0x4d1052=_0x4379a2[_0xe02e4a],_0x374c9b['margin'+_0x4d1052]=_0x374c9b['padding'+_0x4d1052]=_0x35d41b;
return _0x3972ff&&(_0x374c9b['opacity']=_0x374c9b['width']=_0x35d41b),_0x374c9b;

}function _0x5c5c7f(_0x52eff7,_0x48c331,_0x10adc1){
for(var _0x1d12b7,_0x32ae88=(_0x22fcd7['tweeners'][_0x48c331]||[])['concat'](_0x22fcd7['tweeners']['*']),_0x10ebc3=0x0,_0xbff12e=_0x32ae88['length'];
_0x10ebc3<_0xbff12e;
_0x10ebc3++)if(_0x1d12b7=_0x32ae88[_0x10ebc3]['call'](_0x10adc1,_0x48c331,_0x52eff7))return _0x1d12b7;

}function _0x22fcd7(_0x1cbb1f,_0x26335f,_0x5de8a3){
var _0x3fa393,_0xa3351d,_0x2ee46c=0x0,_0x9e2a67=_0x22fcd7['prefilters']['length'],_0x1fadf6=_0x347245['Deferred']()['always'](function(){
delete _0x428e64['elem'];

}),_0x428e64=function(){
if(_0xa3351d)return!0x1;
for(var _0x56577e=_0x32f13f||_0x58eb25(),_0x56577e=Math['max'](0x0,_0x303c7b['startTime']+_0x303c7b['duration']-_0x56577e),_0x5ad126=0x1-(_0x56577e/_0x303c7b['duration']||0x0),_0x4aa3dd=0x0,_0x56f0dc=_0x303c7b['tweens']['length'];
_0x4aa3dd<_0x56f0dc;
_0x4aa3dd++)_0x303c7b['tweens'][_0x4aa3dd]['run'](_0x5ad126);
return _0x1fadf6['notifyWith'](_0x1cbb1f,[_0x303c7b,_0x5ad126,_0x56577e]),0x1>_0x5ad126&&_0x56f0dc?_0x56577e:(_0x56f0dc||_0x1fadf6['notifyWith'](_0x1cbb1f,[_0x303c7b,0x1,0x0]),_0x1fadf6['resolveWith'](_0x1cbb1f,[_0x303c7b]),!0x1);

},_0x303c7b=_0x1fadf6['promise']({
'elem':_0x1cbb1f,'props':_0x347245['extend']({

},_0x26335f),'opts':_0x347245['extend'](!0x0,{
'specialEasing':{

},'easing':_0x347245['easing']['_default']
},_0x5de8a3),'originalProperties':_0x26335f,'originalOptions':_0x5de8a3,'startTime':_0x32f13f||_0x58eb25(),'duration':_0x5de8a3['duration'],'tweens':[],'createTween':function(_0x3d47f4,_0x4bd974){
var _0x1a20ba=_0x347245['Tween'](_0x1cbb1f,_0x303c7b['opts'],_0x3d47f4,_0x4bd974,_0x303c7b['opts']['specialEasing'][_0x3d47f4]||_0x303c7b['opts']['easing']);
return _0x303c7b['tweens']['push'](_0x1a20ba),_0x1a20ba;

},'stop':function(_0x19a787){
var _0x15d5a1=0x0,_0x577bd1=_0x19a787?_0x303c7b['tweens']['length']:0x0;
if(_0xa3351d)return this;
for(_0xa3351d=!0x0;
_0x15d5a1<_0x577bd1;
_0x15d5a1++)_0x303c7b['tweens'][_0x15d5a1]['run'](0x1);
return _0x19a787?(_0x1fadf6['notifyWith'](_0x1cbb1f,[_0x303c7b,0x1,0x0]),_0x1fadf6['resolveWith'](_0x1cbb1f,[_0x303c7b,_0x19a787])):_0x1fadf6['rejectWith'](_0x1cbb1f,[_0x303c7b,_0x19a787]),this;

}
});
_0x26335f=_0x303c7b['props'],_0x5de8a3=_0x303c7b['opts']['specialEasing'];
var _0x289b8c,_0x59d9a5,_0x2924e5,_0x41a5be;
for(_0x3fa393 in _0x26335f)if(_0x289b8c=_0x347245['camelCase'](_0x3fa393),_0x59d9a5=_0x5de8a3[_0x289b8c],_0x2924e5=_0x26335f[_0x3fa393],Array['isArray'](_0x2924e5)&&(_0x59d9a5=_0x2924e5[0x1],_0x2924e5=_0x26335f[_0x3fa393]=_0x2924e5[0x0]),_0x3fa393!==_0x289b8c&&(_0x26335f[_0x289b8c]=_0x2924e5,delete _0x26335f[_0x3fa393]),_0x41a5be=_0x347245['cssHooks'][_0x289b8c],_0x41a5be&&'expand'in _0x41a5be){
for(_0x3fa393 in(_0x2924e5=_0x41a5be['expand'](_0x2924e5),delete _0x26335f[_0x289b8c],_0x2924e5))_0x3fa393 in _0x26335f||(_0x26335f[_0x3fa393]=_0x2924e5[_0x3fa393],_0x5de8a3[_0x3fa393]=_0x59d9a5);

}else _0x5de8a3[_0x289b8c]=_0x59d9a5;
for(;
_0x2ee46c<_0x9e2a67;
_0x2ee46c++)if(_0x3fa393=_0x22fcd7['prefilters'][_0x2ee46c]['call'](_0x303c7b,_0x1cbb1f,_0x26335f,_0x303c7b['opts']))return _0x347245['isFunction'](_0x3fa393['stop'])&&(_0x347245['_queueHooks'](_0x303c7b['elem'],_0x303c7b['opts']['queue'])['stop']=_0x347245['proxy'](_0x3fa393['stop'],_0x3fa393)),_0x3fa393;
return _0x347245['map'](_0x26335f,_0x5c5c7f,_0x303c7b),_0x347245['isFunction'](_0x303c7b['opts']['start'])&&_0x303c7b['opts']['start']['call'](_0x1cbb1f,_0x303c7b),_0x303c7b['progress'](_0x303c7b['opts']['progress'])['done'](_0x303c7b['opts']['done'],_0x303c7b['opts']['complete'])['fail'](_0x303c7b['opts']['fail'])['always'](_0x303c7b['opts']['always']),_0x347245['fx']['timer'](_0x347245['extend'](_0x428e64,{
'elem':_0x1cbb1f,'anim':_0x303c7b,'queue':_0x303c7b['opts']['queue']
})),_0x303c7b;

}function _0x138581(_0x2a6682){
return(_0x2a6682['match'](_0x3d22ef)||[])['join']('\x20');

}function _0x3055cf(_0x28743a){
return _0x28743a['getAttribute']&&_0x28743a['getAttribute']('class')||'';

}function _0x4d3b66(_0x70b06f,_0x4c0d83,_0x40a8df,_0x38e7cf){
var _0x5727b6;
if(Array['isArray'](_0x4c0d83))_0x347245['each'](_0x4c0d83,function(_0x2217dc,_0x5ef25b){
_0x40a8df||_0x33b0ab['test'](_0x70b06f)?_0x38e7cf(_0x70b06f,_0x5ef25b):_0x4d3b66(_0x70b06f+'['+('object'==typeof _0x5ef25b&&null!=_0x5ef25b?_0x2217dc:'')+']',_0x5ef25b,_0x40a8df,_0x38e7cf);

});
else{
if(_0x40a8df||'object'!==_0x347245['type'](_0x4c0d83))_0x38e7cf(_0x70b06f,_0x4c0d83);
else{
for(_0x5727b6 in _0x4c0d83)_0x4d3b66(_0x70b06f+'['+_0x5727b6+']',_0x4c0d83[_0x5727b6],_0x40a8df,_0x38e7cf);

}
}
}function _0x1afe32(_0x3e4f72){
return function(_0x49067f,_0x4d74ea){
'string'!=typeof _0x49067f&&(_0x4d74ea=_0x49067f,_0x49067f='*');
var _0x425d63,_0x424340=0x0,_0x13e298=_0x49067f['toLowerCase']()['match'](_0x3d22ef)||[];
if(_0x347245['isFunction'](_0x4d74ea)){
for(;
_0x425d63=_0x13e298[_0x424340++];
)'+'===_0x425d63[0x0]?(_0x425d63=_0x425d63['slice'](0x1)||'*',(_0x3e4f72[_0x425d63]=_0x3e4f72[_0x425d63]||[])['unshift'](_0x4d74ea)):(_0x3e4f72[_0x425d63]=_0x3e4f72[_0x425d63]||[])['push'](_0x4d74ea);

}
};

}function _0x3efd9f(_0x122f33,_0x173498,_0x26fe2a,_0x6edccc){
function _0x90b25(_0x56b537){
var _0x2ca28c;
return _0x3b3528[_0x56b537]=!0x0,_0x347245['each'](_0x122f33[_0x56b537]||[],function(_0x4c427e,_0x2e89d0){
var _0x5084b6=_0x2e89d0(_0x173498,_0x26fe2a,_0x6edccc);
return'string'!=typeof _0x5084b6||_0x40f0c6||_0x3b3528[_0x5084b6]?_0x40f0c6?!(_0x2ca28c=_0x5084b6):void 0x0:(_0x173498['dataTypes']['unshift'](_0x5084b6),_0x90b25(_0x5084b6),!0x1);

}),_0x2ca28c;

}var _0x3b3528={

},_0x40f0c6=_0x122f33===_0xc162ef;
return _0x90b25(_0x173498['dataTypes'][0x0])||!_0x3b3528['*']&&_0x90b25('*');

}function _0x188183(_0x141ffc,_0x3d8a9b){
var _0x363bae,_0x35c5cf,_0x1ec7bf=_0x347245['ajaxSettings']['flatOptions']||{

};
for(_0x363bae in _0x3d8a9b)void 0x0!==_0x3d8a9b[_0x363bae]&&((_0x1ec7bf[_0x363bae]?_0x141ffc:_0x35c5cf||(_0x35c5cf={

}))[_0x363bae]=_0x3d8a9b[_0x363bae]);
return _0x35c5cf&&_0x347245['extend'](!0x0,_0x141ffc,_0x35c5cf),_0x141ffc;

}var _0xb6c286=[],_0x4ce14a=_0x428938['document'],_0x442d3b=Object['getPrototypeOf'],_0x56ffaa=_0xb6c286['slice'],_0x2d3189=_0xb6c286['concat'],_0x358bbe=_0xb6c286['push'],_0x494caf=_0xb6c286['indexOf'],_0x4aee7f={

},_0x1faf50=_0x4aee7f['toString'],_0x141473=_0x4aee7f['hasOwnProperty'],_0x161d87=_0x141473['toString'],_0x2f9f96=_0x161d87['call'](Object),_0x3b9ed8={

},_0x347245=function(_0x32e31a,_0x53d263){
return new _0x347245['fn']['init'](_0x32e31a,_0x53d263);

},_0x53a97f=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x54695a=/^-ms-/,_0x59aa57=/-([a-z])/g,_0x15bf29=function(_0x5ca9fd,_0x516754){
return _0x516754['toUpperCase']();

};
_0x347245['fn']=_0x347245['prototype']={
'jquery':'3.2.1','constructor':_0x347245,'length':0x0,'toArray':function(){
return _0x56ffaa['call'](this);

},'get':function(_0x15bf8d){
return null==_0x15bf8d?_0x56ffaa['call'](this):0x0>_0x15bf8d?this[_0x15bf8d+this['length']]:this[_0x15bf8d];

},'pushStack':function(_0x319189){
return _0x319189=_0x347245['merge'](this['constructor'](),_0x319189),(_0x319189['prevObject']=this,_0x319189);

},'each':function(_0x3f27e1){
return _0x347245['each'](this,_0x3f27e1);

},'map':function(_0x19f42f){
return this['pushStack'](_0x347245['map'](this,function(_0x3556bc,_0x271fd8){
return _0x19f42f['call'](_0x3556bc,_0x271fd8,_0x3556bc);

}));

},'slice':function(){
return this['pushStack'](_0x56ffaa['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x99645f){
var _0x8f502d=this['length'];
return _0x99645f=+_0x99645f+(0x0>_0x99645f?_0x8f502d:0x0),this['pushStack'](0x0<=_0x99645f&&_0x99645f<_0x8f502d?[this[_0x99645f]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x358bbe,'sort':_0xb6c286['sort'],'splice':_0xb6c286['splice']
},_0x347245['extend']=_0x347245['fn']['extend']=function(){
var _0x461f44,_0x5d1661,_0xb36852,_0x368373,_0x550afa,_0xc365ab,_0xa4918f=arguments[0x0]||{

},_0xc9aece=0x1,_0x500a79=arguments['length'],_0x23737d=!0x1;
'boolean'==typeof _0xa4918f&&(_0x23737d=_0xa4918f,_0xa4918f=arguments[_0xc9aece]||{

},_0xc9aece++),'object'==typeof _0xa4918f||_0x347245['isFunction'](_0xa4918f)||(_0xa4918f={

});
for(_0xc9aece===_0x500a79&&(_0xa4918f=this,_0xc9aece--);
_0xc9aece<_0x500a79;
_0xc9aece++)if(null!=(_0x461f44=arguments[_0xc9aece])){
for(_0x5d1661 in _0x461f44)_0xb36852=_0xa4918f[_0x5d1661],_0x368373=_0x461f44[_0x5d1661],_0xa4918f!==_0x368373&&(_0x23737d&&_0x368373&&(_0x347245['isPlainObject'](_0x368373)||(_0x550afa=Array['isArray'](_0x368373)))?(_0x550afa?(_0x550afa=!0x1,_0xc365ab=_0xb36852&&Array['isArray'](_0xb36852)?_0xb36852:[]):_0xc365ab=_0xb36852&&_0x347245['isPlainObject'](_0xb36852)?_0xb36852:{

},_0xa4918f[_0x5d1661]=_0x347245['extend'](_0x23737d,_0xc365ab,_0x368373)):void 0x0!==_0x368373&&(_0xa4918f[_0x5d1661]=_0x368373));

}return _0xa4918f;

},_0x347245['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x51dcb0){
throw Error(_0x51dcb0);

},'noop':function(){

},'isFunction':function(_0x19bfbd){
return'function'===_0x347245['type'](_0x19bfbd);

},'isWindow':function(_0x1e0940){
return null!=_0x1e0940&&_0x1e0940===_0x1e0940['window'];

},'isNumeric':function(_0x187a83){
var _0x57b67a=_0x347245['type'](_0x187a83);
return('number'===_0x57b67a||'string'===_0x57b67a)&&!isNaN(_0x187a83-parseFloat(_0x187a83));

},'isPlainObject':function(_0x37b8d1){
var _0x110982,_0x4ec0ba;
return!(!_0x37b8d1||'[object\x20Object]'!==_0x1faf50['call'](_0x37b8d1))&&(!(_0x110982=_0x442d3b(_0x37b8d1))||(_0x4ec0ba=_0x141473['call'](_0x110982,'constructor')&&_0x110982['constructor'],'function'==typeof _0x4ec0ba&&_0x161d87['call'](_0x4ec0ba)===_0x2f9f96));

},'isEmptyObject':function(_0x303c4a){
for(var _0x32acad in _0x303c4a)return!0x1;
return!0x0;

},'type':function(_0xe5ef03){
return null==_0xe5ef03?_0xe5ef03+'':'object'==typeof _0xe5ef03||'function'==typeof _0xe5ef03?_0x4aee7f[_0x1faf50['call'](_0xe5ef03)]||'object':typeof _0xe5ef03;

},'globalEval':function(_0x4280ff){
_0x3661c5(_0x4280ff);

},'camelCase':function(_0x8cdf40){
return _0x8cdf40['replace'](_0x54695a,'ms-')['replace'](_0x59aa57,_0x15bf29);

},'each':function(_0x2166d1,_0x2bc3b4){
var _0x1a400f,_0x3121dd=0x0;
if(_0x43af07(_0x2166d1)){
for(_0x1a400f=_0x2166d1['length'];
_0x3121dd<_0x1a400f&&!0x1!==_0x2bc3b4['call'](_0x2166d1[_0x3121dd],_0x3121dd,_0x2166d1[_0x3121dd]);
_0x3121dd++);

}else{
for(_0x3121dd in _0x2166d1)if(!0x1===_0x2bc3b4['call'](_0x2166d1[_0x3121dd],_0x3121dd,_0x2166d1[_0x3121dd]))break;

}return _0x2166d1;

},'trim':function(_0x756acc){
return null==_0x756acc?'':(_0x756acc+'')['replace'](_0x53a97f,'');

},'makeArray':function(_0x8dc438,_0x61ad5b){
var _0x535522=_0x61ad5b||[];
return null!=_0x8dc438&&(_0x43af07(Object(_0x8dc438))?_0x347245['merge'](_0x535522,'string'==typeof _0x8dc438?[_0x8dc438]:_0x8dc438):_0x358bbe['call'](_0x535522,_0x8dc438)),_0x535522;

},'inArray':function(_0x5a1c20,_0x3b2360,_0x375c85){
return null==_0x3b2360?-0x1:_0x494caf['call'](_0x3b2360,_0x5a1c20,_0x375c85);

},'merge':function(_0x4d3ddc,_0x115441){
for(var _0x33c99d=+_0x115441['length'],_0x506bcc=0x0,_0xe68db0=_0x4d3ddc['length'];
_0x506bcc<_0x33c99d;
_0x506bcc++)_0x4d3ddc[_0xe68db0++]=_0x115441[_0x506bcc];
return _0x4d3ddc['length']=_0xe68db0,_0x4d3ddc;

},'grep':function(_0x4fcc13,_0x3d1f0d,_0x430787){
for(var _0x476460=[],_0x7ca85b=0x0,_0x34eb07=_0x4fcc13['length'],_0x4d3f1e=!_0x430787;
_0x7ca85b<_0x34eb07;
_0x7ca85b++)_0x430787=!_0x3d1f0d(_0x4fcc13[_0x7ca85b],_0x7ca85b),_0x430787!==_0x4d3f1e&&_0x476460['push'](_0x4fcc13[_0x7ca85b]);
return _0x476460;

},'map':function(_0x2557e2,_0x16fb90,_0x44ca5f){
var _0x1fd884,_0x41524c,_0x45b012=0x0,_0xc7f7b0=[];
if(_0x43af07(_0x2557e2)){
for(_0x1fd884=_0x2557e2['length'];
_0x45b012<_0x1fd884;
_0x45b012++)_0x41524c=_0x16fb90(_0x2557e2[_0x45b012],_0x45b012,_0x44ca5f),null!=_0x41524c&&_0xc7f7b0['push'](_0x41524c);

}else{
for(_0x45b012 in _0x2557e2)_0x41524c=_0x16fb90(_0x2557e2[_0x45b012],_0x45b012,_0x44ca5f),null!=_0x41524c&&_0xc7f7b0['push'](_0x41524c);

}return _0x2d3189['apply']([],_0xc7f7b0);

},'guid':0x1,'proxy':function(_0x22ccaa,_0x22c75c){
var _0xdd537d,_0x2d56c8,_0x4ff2d0;
if('string'==typeof _0x22c75c&&(_0xdd537d=_0x22ccaa[_0x22c75c],_0x22c75c=_0x22ccaa,_0x22ccaa=_0xdd537d),_0x347245['isFunction'](_0x22ccaa))return _0x2d56c8=_0x56ffaa['call'](arguments,0x2),_0x4ff2d0=function(){
return _0x22ccaa['apply'](_0x22c75c||this,_0x2d56c8['concat'](_0x56ffaa['call'](arguments)));

},_0x4ff2d0['guid']=_0x22ccaa['guid']=_0x22ccaa['guid']||_0x347245['guid']++,_0x4ff2d0;

},'now':Date['now'],'support':_0x3b9ed8
}),'function'==typeof Symbol&&(_0x347245['fn'][Symbol['iterator']]=_0xb6c286[Symbol['iterator']]),_0x347245['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x4e8007,_0x4efae1){
_0x4aee7f['[object\x20'+_0x4efae1+']']=_0x4efae1['toLowerCase']();

});
var _0x58d98d,_0x490723=_0x428938,_0x961a27=function(_0x4a26f2,_0x1ddfc1,_0x494444,_0x58b40a){
var _0x4035d5,_0x2a7870,_0x299f9b,_0x53ab0e,_0x4d6b4b,_0x317daa=_0x1ddfc1&&_0x1ddfc1['ownerDocument'],_0x2be23d=_0x1ddfc1?_0x1ddfc1['nodeType']:0x9;
if(_0x494444=_0x494444||[],'string'!=typeof _0x4a26f2||!_0x4a26f2||0x1!==_0x2be23d&&0x9!==_0x2be23d&&0xb!==_0x2be23d)return _0x494444;
if(!_0x58b40a&&((_0x1ddfc1?_0x1ddfc1['ownerDocument']||_0x1ddfc1:_0x17d264)!==_0x2e78cc&&_0x333a5a(_0x1ddfc1),_0x1ddfc1=_0x1ddfc1||_0x2e78cc,_0x3e5d03)){
if(0xb!==_0x2be23d&&(_0x53ab0e=_0x832fe5['exec'](_0x4a26f2))){
if(_0x4035d5=_0x53ab0e[0x1]){
if(0x9===_0x2be23d){
if(!(_0x2a7870=_0x1ddfc1['getElementById'](_0x4035d5)))return _0x494444;
if(_0x2a7870['id']===_0x4035d5)return _0x494444['push'](_0x2a7870),_0x494444;

}else{
if(_0x317daa&&(_0x2a7870=_0x317daa['getElementById'](_0x4035d5))&&_0x59978b(_0x1ddfc1,_0x2a7870)&&_0x2a7870['id']===_0x4035d5)return _0x494444['push'](_0x2a7870),_0x494444;

}
}else{
if(_0x53ab0e[0x2])return _0x1bfec0['apply'](_0x494444,_0x1ddfc1['getElementsByTagName'](_0x4a26f2)),_0x494444;
if((_0x4035d5=_0x53ab0e[0x3])&&_0x4e44f8['getElementsByClassName']&&_0x1ddfc1['getElementsByClassName'])return _0x1bfec0['apply'](_0x494444,_0x1ddfc1['getElementsByClassName'](_0x4035d5)),_0x494444;

}
}if(_0x4e44f8['qsa']&&!_0x37c55e[_0x4a26f2+'\x20']&&(!_0x403acf||!_0x403acf['test'](_0x4a26f2))){
if(0x1!==_0x2be23d)_0x317daa=_0x1ddfc1,_0x4d6b4b=_0x4a26f2;
else{
if('object'!==_0x1ddfc1['nodeName']['toLowerCase']()){
(_0x299f9b=_0x1ddfc1['getAttribute']('id'))?_0x299f9b=_0x299f9b['replace'](_0x87d533,_0x337f1e):_0x1ddfc1['setAttribute']('id',_0x299f9b=_0x159db9),_0x2a7870=_0x778080(_0x4a26f2);
for(_0x4035d5=_0x2a7870['length'];
_0x4035d5--;
)_0x2a7870[_0x4035d5]='#'+_0x299f9b+'\x20'+_0xc9d85a(_0x2a7870[_0x4035d5]);
_0x4d6b4b=_0x2a7870['join'](','),_0x317daa=_0x51b715['test'](_0x4a26f2)&&_0x58f0e8(_0x1ddfc1['parentNode'])||_0x1ddfc1;

}
}if(_0x4d6b4b)try{
return _0x1bfec0['apply'](_0x494444,_0x317daa['querySelectorAll'](_0x4d6b4b)),_0x494444;

}catch(_0x5cb22a){

}finally{
_0x299f9b===_0x159db9&&_0x1ddfc1['removeAttribute']('id');

}
}
}return _0x603649(_0x4a26f2['replace'](_0x2476f8,'$1'),_0x1ddfc1,_0x494444,_0x58b40a);

},_0x35a1b5=function(){
function _0x43b9b8(_0x10b007,_0x124b47){
return _0x32a902['push'](_0x10b007+'\x20')>_0x5d8ee7['cacheLength']&&delete _0x43b9b8[_0x32a902['shift']()],_0x43b9b8[_0x10b007+'\x20']=_0x124b47;

}var _0x32a902=[];
return _0x43b9b8;

},_0x4ba1d1=function(_0x4021a5){
return _0x4021a5[_0x159db9]=!0x0,_0x4021a5;

},_0xa84ead=function(_0x5a9de0){
var _0x5be5e5=_0x2e78cc['createElement']('fieldset');
try{
return!!_0x5a9de0(_0x5be5e5);

}catch(_0x5cd1de){
return!0x1;

}finally{
_0x5be5e5['parentNode']&&_0x5be5e5['parentNode']['removeChild'](_0x5be5e5);

}
},_0x5f0e0e=function(_0x3fab5e,_0x1c4c1c){
for(var _0x23f033=_0x3fab5e['split']('|'),_0x2f4466=_0x23f033['length'];
_0x2f4466--;
)_0x5d8ee7['attrHandle'][_0x23f033[_0x2f4466]]=_0x1c4c1c;

},_0x192c5d=function(_0x5c7da4,_0x510413){
var _0x3baeb1=_0x510413&&_0x5c7da4,_0x73bdf=_0x3baeb1&&0x1===_0x5c7da4['nodeType']&&0x1===_0x510413['nodeType']&&_0x5c7da4['sourceIndex']-_0x510413['sourceIndex'];
if(_0x73bdf)return _0x73bdf;
if(_0x3baeb1){
for(;
_0x3baeb1=_0x3baeb1['nextSibling'];
)if(_0x3baeb1===_0x510413)return-0x1;

}return _0x5c7da4?0x1:-0x1;

},_0x4dbb63=function(_0x520e5c){
return function(_0x234ea6){
return'input'===_0x234ea6['nodeName']['toLowerCase']()&&_0x234ea6['type']===_0x520e5c;

};

},_0x501714=function(_0x47c8be){
return function(_0x229000){
var _0x34b0c7=_0x229000['nodeName']['toLowerCase']();
return('input'===_0x34b0c7||'button'===_0x34b0c7)&&_0x229000['type']===_0x47c8be;

};

},_0x5a761c=function(_0x3b8151){
return function(_0x4c4ba7){
return'form'in _0x4c4ba7?_0x4c4ba7['parentNode']&&!0x1===_0x4c4ba7['disabled']?'label'in _0x4c4ba7?'label'in _0x4c4ba7['parentNode']?_0x4c4ba7['parentNode']['disabled']===_0x3b8151:_0x4c4ba7['disabled']===_0x3b8151:_0x4c4ba7['isDisabled']===_0x3b8151||_0x4c4ba7['isDisabled']!==!_0x3b8151&&_0x45110d(_0x4c4ba7)===_0x3b8151:_0x4c4ba7['disabled']===_0x3b8151:'label'in _0x4c4ba7&&_0x4c4ba7['disabled']===_0x3b8151;

};

},_0x178050=function(_0x1d627a){
return _0x4ba1d1(function(_0x243d6c){
return _0x243d6c=+_0x243d6c,_0x4ba1d1(function(_0x22e2ee,_0x208552){
for(var _0x202ad9,_0x258a15=_0x1d627a([],_0x22e2ee['length'],_0x243d6c),_0x30c43e=_0x258a15['length'];
_0x30c43e--;
)_0x22e2ee[_0x202ad9=_0x258a15[_0x30c43e]]&&(_0x22e2ee[_0x202ad9]=!(_0x208552[_0x202ad9]=_0x22e2ee[_0x202ad9]));

});

});

},_0x58f0e8=function(_0x31f7ec){
return _0x31f7ec&&'undefined'!=typeof _0x31f7ec['getElementsByTagName']&&_0x31f7ec;

},_0x2a47bc=function(){

},_0xc9d85a=function(_0x9ae674){
for(var _0x977357=0x0,_0x5d4fb5=_0x9ae674['length'],_0x2b8a45='';
_0x977357<_0x5d4fb5;
_0x977357++)_0x2b8a45+=_0x9ae674[_0x977357]['value'];
return _0x2b8a45;

},_0x31f2f4=function(_0x5e6a86,_0x13b366,_0x5b4abc){
var _0x3c6354=_0x13b366['dir'],_0x4418e2=_0x13b366['next'],_0x1040a1=_0x4418e2||_0x3c6354,_0x21b106=_0x5b4abc&&'parentNode'===_0x1040a1,_0x370b0c=_0x26770a++;
return _0x13b366['first']?function(_0x1b8e58,_0x585d32,_0xc381e){
for(;
_0x1b8e58=_0x1b8e58[_0x3c6354];
)if(0x1===_0x1b8e58['nodeType']||_0x21b106)return _0x5e6a86(_0x1b8e58,_0x585d32,_0xc381e);
return!0x1;

}:function(_0x5d6d85,_0x245cb2,_0x584c06){
var _0x175e21,_0x118a2b,_0x2d4eef,_0x1b6a58=[_0x2b3e68,_0x370b0c];
if(_0x584c06)for(;
_0x5d6d85=_0x5d6d85[_0x3c6354];
){
if((0x1===_0x5d6d85['nodeType']||_0x21b106)&&_0x5e6a86(_0x5d6d85,_0x245cb2,_0x584c06))return!0x0;

}else{
for(;
_0x5d6d85=_0x5d6d85[_0x3c6354];
)if(0x1===_0x5d6d85['nodeType']||_0x21b106){
if(_0x2d4eef=_0x5d6d85[_0x159db9]||(_0x5d6d85[_0x159db9]={

}),_0x118a2b=_0x2d4eef[_0x5d6d85['uniqueID']]||(_0x2d4eef[_0x5d6d85['uniqueID']]={

}),_0x4418e2&&_0x4418e2===_0x5d6d85['nodeName']['toLowerCase']())_0x5d6d85=_0x5d6d85[_0x3c6354]||_0x5d6d85;
else{
if((_0x175e21=_0x118a2b[_0x1040a1])&&_0x175e21[0x0]===_0x2b3e68&&_0x175e21[0x1]===_0x370b0c)return _0x1b6a58[0x2]=_0x175e21[0x2];
if(_0x118a2b[_0x1040a1]=_0x1b6a58,_0x1b6a58[0x2]=_0x5e6a86(_0x5d6d85,_0x245cb2,_0x584c06))return!0x0;

}
}
}return!0x1;

};

},_0x55f385=function(_0x331aa3){
return 0x1<_0x331aa3['length']?function(_0x59bf85,_0x3a2b17,_0x3c8c20){
for(var _0x394394=_0x331aa3['length'];
_0x394394--;
)if(!_0x331aa3[_0x394394](_0x59bf85,_0x3a2b17,_0x3c8c20))return!0x1;
return!0x0;

}:_0x331aa3[0x0];

},_0x1bfcdd=function(_0x1389b8,_0x369328,_0xe7d10e,_0x3c007a,_0x5a9c62){
for(var _0x1d9ca4,_0x141f47=[],_0x22870b=0x0,_0x3312e4=_0x1389b8['length'],_0x18f91e=null!=_0x369328;
_0x22870b<_0x3312e4;
_0x22870b++)(_0x1d9ca4=_0x1389b8[_0x22870b])&&(_0xe7d10e&&!_0xe7d10e(_0x1d9ca4,_0x3c007a,_0x5a9c62)||(_0x141f47['push'](_0x1d9ca4),_0x18f91e&&_0x369328['push'](_0x22870b)));
return _0x141f47;

},_0x4485f9=function(_0x2832dc,_0x49dce0,_0x3c17f8,_0x19f603,_0x4f84a3,_0x12f747){
return _0x19f603&&!_0x19f603[_0x159db9]&&(_0x19f603=_0x4485f9(_0x19f603)),_0x4f84a3&&!_0x4f84a3[_0x159db9]&&(_0x4f84a3=_0x4485f9(_0x4f84a3,_0x12f747)),_0x4ba1d1(function(_0x11c933,_0x21bd0f,_0x439779,_0x41f784){
var _0x5b5d0a,_0x370e33,_0x464bef=[],_0x479688=[],_0x3dbd27=_0x21bd0f['length'],_0xb9508d;
if(!(_0xb9508d=_0x11c933)){
_0xb9508d=_0x49dce0||'*';
for(var _0x4966d6=_0x439779['nodeType']?[_0x439779]:_0x439779,_0x3b8a8b=[],_0x3d97fa=0x0,_0x2b7a08=_0x4966d6['length'];
_0x3d97fa<_0x2b7a08;
_0x3d97fa++)_0x961a27(_0xb9508d,_0x4966d6[_0x3d97fa],_0x3b8a8b);
_0xb9508d=_0x3b8a8b;

}_0xb9508d=!_0x2832dc||!_0x11c933&&_0x49dce0?_0xb9508d:_0x1bfcdd(_0xb9508d,_0x464bef,_0x2832dc,_0x439779,_0x41f784),_0x4966d6=_0x3c17f8?_0x4f84a3||(_0x11c933?_0x2832dc:_0x3dbd27||_0x19f603)?[]:_0x21bd0f:_0xb9508d;
if(_0x3c17f8&&_0x3c17f8(_0xb9508d,_0x4966d6,_0x439779,_0x41f784),_0x19f603){
_0x5b5d0a=_0x1bfcdd(_0x4966d6,_0x479688),_0x19f603(_0x5b5d0a,[],_0x439779,_0x41f784);
for(_0x439779=_0x5b5d0a['length'];
_0x439779--;
)(_0x370e33=_0x5b5d0a[_0x439779])&&(_0x4966d6[_0x479688[_0x439779]]=!(_0xb9508d[_0x479688[_0x439779]]=_0x370e33));

}if(_0x11c933){
if(_0x4f84a3||_0x2832dc){
if(_0x4f84a3){
_0x5b5d0a=[];
for(_0x439779=_0x4966d6['length'];
_0x439779--;
)(_0x370e33=_0x4966d6[_0x439779])&&_0x5b5d0a['push'](_0xb9508d[_0x439779]=_0x370e33);
_0x4f84a3(null,_0x4966d6=[],_0x5b5d0a,_0x41f784);

}for(_0x439779=_0x4966d6['length'];
_0x439779--;
)(_0x370e33=_0x4966d6[_0x439779])&&-0x1<(_0x5b5d0a=_0x4f84a3?_0x39edc3(_0x11c933,_0x370e33):_0x464bef[_0x439779])&&(_0x11c933[_0x5b5d0a]=!(_0x21bd0f[_0x5b5d0a]=_0x370e33));

}
}else _0x4966d6=_0x1bfcdd(_0x4966d6===_0x21bd0f?_0x4966d6['splice'](_0x3dbd27,_0x4966d6['length']):_0x4966d6),_0x4f84a3?_0x4f84a3(null,_0x21bd0f,_0x4966d6,_0x41f784):_0x1bfec0['apply'](_0x21bd0f,_0x4966d6);

});

},_0x4ad71d=function(_0x54e9a6){
var _0x4cd23c,_0x5570f3,_0x3f2ba9,_0x43afe2=_0x54e9a6['length'],_0x5b7360=_0x5d8ee7['relative'][_0x54e9a6[0x0]['type']];
_0x5570f3=_0x5b7360||_0x5d8ee7['relative']['\x20'];
for(var _0x39be92=_0x5b7360?0x1:0x0,_0x306e36=_0x31f2f4(function(_0x56d4f9){
return _0x56d4f9===_0x4cd23c;

},_0x5570f3,!0x0),_0x1d28c6=_0x31f2f4(function(_0x28fdab){
return-0x1<_0x39edc3(_0x4cd23c,_0x28fdab);

},_0x5570f3,!0x0),_0x9ca72f=[function(_0x4884a1,_0x47d4c7,_0x4cff11){
return _0x4884a1=!_0x5b7360&&(_0x4cff11||_0x47d4c7!==_0x23aa83)||((_0x4cd23c=_0x47d4c7)['nodeType']?_0x306e36(_0x4884a1,_0x47d4c7,_0x4cff11):_0x1d28c6(_0x4884a1,_0x47d4c7,_0x4cff11)),(_0x4cd23c=null,_0x4884a1);

}];
_0x39be92<_0x43afe2;
_0x39be92++)if(_0x5570f3=_0x5d8ee7['relative'][_0x54e9a6[_0x39be92]['type']])_0x9ca72f=[_0x31f2f4(_0x55f385(_0x9ca72f),_0x5570f3)];
else{
if(_0x5570f3=_0x5d8ee7['filter'][_0x54e9a6[_0x39be92]['type']]['apply'](null,_0x54e9a6[_0x39be92]['matches']),_0x5570f3[_0x159db9]){
for(_0x3f2ba9=++_0x39be92;
_0x3f2ba9<_0x43afe2&&!_0x5d8ee7['relative'][_0x54e9a6[_0x3f2ba9]['type']];
_0x3f2ba9++);
return _0x4485f9(0x1<_0x39be92&&_0x55f385(_0x9ca72f),0x1<_0x39be92&&_0xc9d85a(_0x54e9a6['slice'](0x0,_0x39be92-0x1)['concat']({
'value':'\x20'===_0x54e9a6[_0x39be92-0x2]['type']?'*':''
}))['replace'](_0x2476f8,'$1'),_0x5570f3,_0x39be92<_0x3f2ba9&&_0x4ad71d(_0x54e9a6['slice'](_0x39be92,_0x3f2ba9)),_0x3f2ba9<_0x43afe2&&_0x4ad71d(_0x54e9a6=_0x54e9a6['slice'](_0x3f2ba9)),_0x3f2ba9<_0x43afe2&&_0xc9d85a(_0x54e9a6));

}_0x9ca72f['push'](_0x5570f3);

}return _0x55f385(_0x9ca72f);

},_0x29a726,_0x4e44f8,_0x5d8ee7,_0x433917,_0x5be6f8,_0x778080,_0x541bbd,_0x603649,_0x23aa83,_0x3a1b9b,_0x2c82e9,_0x333a5a,_0x2e78cc,_0x19ca6a,_0x3e5d03,_0x403acf,_0xec5078,_0x24543b,_0x59978b,_0x159db9='sizzle'+0x1*new Date(),_0x17d264=_0x490723['document'],_0x2b3e68=0x0,_0x26770a=0x0,_0xcf94a7=_0x35a1b5(),_0x2c0210=_0x35a1b5(),_0x37c55e=_0x35a1b5(),_0x3cc6c7=function(_0x2e90b0,_0x44dfe8){
return _0x2e90b0===_0x44dfe8&&(_0x2c82e9=!0x0),0x0;

},_0x4ba5a7={

}['hasOwnProperty'],_0x2be503=[],_0x2842f2=_0x2be503['pop'],_0xc9b53d=_0x2be503['push'],_0x1bfec0=_0x2be503['push'],_0x4b6249=_0x2be503['slice'],_0x39edc3=function(_0x725fb1,_0x4ddd18){
for(var _0x155c81=0x0,_0xff4419=_0x725fb1['length'];
_0x155c81<_0xff4419;
_0x155c81++)if(_0x725fb1[_0x155c81]===_0x4ddd18)return _0x155c81;
return-0x1;

},_0x454cdb=/[\x20\t\r\n\f]+/g,_0x2476f8=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x567000=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5ce452=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x3fbb66=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x6e098f=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x1dbd7f=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x510f89={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x121fb0=/^(?:input|select|textarea|button)$/i,_0x5d44ce=/^h\d$/i,_0x1823b1=/^[^{
]+\{
\s*\[native \w/,_0x832fe5=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x51b715=/[+~]/,_0x22fe1f=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x275c8d=function(_0x478f37,_0x5a3f68,_0x1ea33a){
return _0x478f37='0x'+_0x5a3f68-0x10000,_0x478f37!==_0x478f37||_0x1ea33a?_0x5a3f68:0x0>_0x478f37?String['fromCharCode'](_0x478f37+0x10000):String['fromCharCode'](_0x478f37>>0xa|0xd800,0x3ff&_0x478f37|0xdc00);

},_0x87d533=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x337f1e=function(_0x33994b,_0x31d9a3){
return _0x31d9a3?'\x00'===_0x33994b?'�':_0x33994b['slice'](0x0,-0x1)+'\x5c'+_0x33994b['charCodeAt'](_0x33994b['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x33994b;

},_0x21f578=function(){
_0x333a5a();

},_0x45110d=_0x31f2f4(function(_0x278ba3){
return!0x0===_0x278ba3['disabled']&&('form'in _0x278ba3||'label'in _0x278ba3);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1bfec0['apply'](_0x2be503=_0x4b6249['call'](_0x17d264['childNodes']),_0x17d264['childNodes']),_0x2be503[_0x17d264['childNodes']['length']]['nodeType'];

}catch(_0x3856e4){
_0x1bfec0={
'apply':_0x2be503['length']?function(_0x2ea93b,_0x99e5ae){
_0xc9b53d['apply'](_0x2ea93b,_0x4b6249['call'](_0x99e5ae));

}:function(_0x592227,_0x4f7921){
for(var _0xacaa54=_0x592227['length'],_0x485d28=0x0;
_0x592227[_0xacaa54++]=_0x4f7921[_0x485d28++];
);
_0x592227['length']=_0xacaa54-0x1;

}
};

}_0x4e44f8=_0x961a27['support']={

},_0x5be6f8=_0x961a27['isXML']=function(_0x166e29){
return _0x166e29=_0x166e29&&(_0x166e29['ownerDocument']||_0x166e29)['documentElement'],!!_0x166e29&&'HTML'!==_0x166e29['nodeName'];

},_0x333a5a=_0x961a27['setDocument']=function(_0x1cab0e){
var _0x3b67a0,_0x6290a7;
return _0x1cab0e=_0x1cab0e?_0x1cab0e['ownerDocument']||_0x1cab0e:_0x17d264,_0x1cab0e!==_0x2e78cc&&0x9===_0x1cab0e['nodeType']&&_0x1cab0e['documentElement']?(_0x2e78cc=_0x1cab0e,_0x19ca6a=_0x2e78cc['documentElement'],_0x3e5d03=!_0x5be6f8(_0x2e78cc),_0x17d264!==_0x2e78cc&&(_0x6290a7=_0x2e78cc['defaultView'])&&_0x6290a7['top']!==_0x6290a7&&(_0x6290a7['addEventListener']?_0x6290a7['addEventListener']('unload',_0x21f578,!0x1):_0x6290a7['attachEvent']&&_0x6290a7['attachEvent']('onunload',_0x21f578)),_0x4e44f8['attributes']=_0xa84ead(function(_0x251114){
return _0x251114['className']='i',!_0x251114['getAttribute']('className');

}),_0x4e44f8['getElementsByTagName']=_0xa84ead(function(_0x5a0a58){
return _0x5a0a58['appendChild'](_0x2e78cc['createComment']('')),!_0x5a0a58['getElementsByTagName']('*')['length'];

}),_0x4e44f8['getElementsByClassName']=_0x1823b1['test'](_0x2e78cc['getElementsByClassName']),_0x4e44f8['getById']=_0xa84ead(function(_0x598acb){
return _0x19ca6a['appendChild'](_0x598acb)['id']=_0x159db9,!_0x2e78cc['getElementsByName']||!_0x2e78cc['getElementsByName'](_0x159db9)['length'];

}),_0x4e44f8['getById']?(_0x5d8ee7['filter']['ID']=function(_0x453a78){
var _0x45f29d=_0x453a78['replace'](_0x22fe1f,_0x275c8d);
return function(_0x3813dc){
return _0x3813dc['getAttribute']('id')===_0x45f29d;

};

},_0x5d8ee7['find']['ID']=function(_0x53a95b,_0x21f7e2){
if('undefined'!=typeof _0x21f7e2['getElementById']&&_0x3e5d03){
var _0x3d38fe=_0x21f7e2['getElementById'](_0x53a95b);
return _0x3d38fe?[_0x3d38fe]:[];

}
}):(_0x5d8ee7['filter']['ID']=function(_0x45364f){
var _0x4437ab=_0x45364f['replace'](_0x22fe1f,_0x275c8d);
return function(_0x4dda40){
return(_0x4dda40='undefined'!=typeof _0x4dda40['getAttributeNode']&&_0x4dda40['getAttributeNode']('id'))&&_0x4dda40['value']===_0x4437ab;

};

},_0x5d8ee7['find']['ID']=function(_0x3e30a8,_0x52efed){
if('undefined'!=typeof _0x52efed['getElementById']&&_0x3e5d03){
var _0xc1cb47,_0x44e931,_0x15be69,_0xf8a368=_0x52efed['getElementById'](_0x3e30a8);
if(_0xf8a368){
if(_0xc1cb47=_0xf8a368['getAttributeNode']('id'),_0xc1cb47&&_0xc1cb47['value']===_0x3e30a8)return[_0xf8a368];
_0x15be69=_0x52efed['getElementsByName'](_0x3e30a8);
for(_0x44e931=0x0;
_0xf8a368=_0x15be69[_0x44e931++];
)if(_0xc1cb47=_0xf8a368['getAttributeNode']('id'),_0xc1cb47&&_0xc1cb47['value']===_0x3e30a8)return[_0xf8a368];

}return[];

}
}),_0x5d8ee7['find']['TAG']=_0x4e44f8['getElementsByTagName']?function(_0x5c405d,_0x361fd2){
return'undefined'!=typeof _0x361fd2['getElementsByTagName']?_0x361fd2['getElementsByTagName'](_0x5c405d):_0x4e44f8['qsa']?_0x361fd2['querySelectorAll'](_0x5c405d):void 0x0;

}:function(_0x98c314,_0xd563c0){
var _0x37c927,_0x4010f4=[],_0x34855d=0x0,_0x1b6a9d=_0xd563c0['getElementsByTagName'](_0x98c314);
if('*'===_0x98c314){
for(;
_0x37c927=_0x1b6a9d[_0x34855d++];
)0x1===_0x37c927['nodeType']&&_0x4010f4['push'](_0x37c927);
return _0x4010f4;

}return _0x1b6a9d;

},_0x5d8ee7['find']['CLASS']=_0x4e44f8['getElementsByClassName']&&function(_0x2b09f9,_0x1addf5){
if('undefined'!=typeof _0x1addf5['getElementsByClassName']&&_0x3e5d03)return _0x1addf5['getElementsByClassName'](_0x2b09f9);

},_0xec5078=[],_0x403acf=[],(_0x4e44f8['qsa']=_0x1823b1['test'](_0x2e78cc['querySelectorAll']))&&(_0xa84ead(function(_0x1e8d0e){
_0x19ca6a['appendChild'](_0x1e8d0e)['innerHTML']='<a\x20id=\x27'+_0x159db9+'\x27></a><select\x20id=\x27'+_0x159db9+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x1e8d0e['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x403acf['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x1e8d0e['querySelectorAll']('[selected]')['length']||_0x403acf['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x1e8d0e['querySelectorAll']('[id~='+_0x159db9+'-]')['length']||_0x403acf['push']('~='),_0x1e8d0e['querySelectorAll'](':checked')['length']||_0x403acf['push'](':checked'),_0x1e8d0e['querySelectorAll']('a#'+_0x159db9+'+*')['length']||_0x403acf['push']('.#.+[+~]');

}),_0xa84ead(function(_0x4a9d37){
_0x4a9d37['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x24d01a=_0x2e78cc['createElement']('input');
_0x24d01a['setAttribute']('type','hidden'),_0x4a9d37['appendChild'](_0x24d01a)['setAttribute']('name','D'),_0x4a9d37['querySelectorAll']('[name=d]')['length']&&_0x403acf['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x4a9d37['querySelectorAll'](':enabled')['length']&&_0x403acf['push'](':enabled',':disabled'),_0x19ca6a['appendChild'](_0x4a9d37)['disabled']=!0x0,0x2!==_0x4a9d37['querySelectorAll'](':disabled')['length']&&_0x403acf['push'](':enabled',':disabled'),_0x4a9d37['querySelectorAll']('*,:x'),_0x403acf['push'](',.*:');

})),(_0x4e44f8['matchesSelector']=_0x1823b1['test'](_0x24543b=_0x19ca6a['matches']||_0x19ca6a['webkitMatchesSelector']||_0x19ca6a['mozMatchesSelector']||_0x19ca6a['oMatchesSelector']||_0x19ca6a['msMatchesSelector']))&&_0xa84ead(function(_0x382f8a){
_0x4e44f8['disconnectedMatch']=_0x24543b['call'](_0x382f8a,'*'),_0x24543b['call'](_0x382f8a,'[s!=\x27\x27]:x'),_0xec5078['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x403acf=_0x403acf['length']&&RegExp(_0x403acf['join']('|')),_0xec5078=_0xec5078['length']&&RegExp(_0xec5078['join']('|')),_0x3b67a0=_0x1823b1['test'](_0x19ca6a['compareDocumentPosition']),_0x59978b=_0x3b67a0||_0x1823b1['test'](_0x19ca6a['contains'])?function(_0x570809,_0x1ec242){
var _0x2a48d5=0x9===_0x570809['nodeType']?_0x570809['documentElement']:_0x570809,_0x2d2aad=_0x1ec242&&_0x1ec242['parentNode'];
return _0x570809===_0x2d2aad||!(!_0x2d2aad||0x1!==_0x2d2aad['nodeType']||!(_0x2a48d5['contains']?_0x2a48d5['contains'](_0x2d2aad):_0x570809['compareDocumentPosition']&&0x10&_0x570809['compareDocumentPosition'](_0x2d2aad)));

}:function(_0x24291b,_0x475a89){
if(_0x475a89){
for(;
_0x475a89=_0x475a89['parentNode'];
)if(_0x475a89===_0x24291b)return!0x0;

}return!0x1;

},_0x3cc6c7=_0x3b67a0?function(_0xb0ee6,_0x4a1e12){
if(_0xb0ee6===_0x4a1e12)return _0x2c82e9=!0x0,0x0;
var _0x475e04=!_0xb0ee6['compareDocumentPosition']-!_0x4a1e12['compareDocumentPosition'];
return _0x475e04?_0x475e04:(_0x475e04=(_0xb0ee6['ownerDocument']||_0xb0ee6)===(_0x4a1e12['ownerDocument']||_0x4a1e12)?_0xb0ee6['compareDocumentPosition'](_0x4a1e12):0x1,0x1&_0x475e04||!_0x4e44f8['sortDetached']&&_0x4a1e12['compareDocumentPosition'](_0xb0ee6)===_0x475e04?_0xb0ee6===_0x2e78cc||_0xb0ee6['ownerDocument']===_0x17d264&&_0x59978b(_0x17d264,_0xb0ee6)?-0x1:_0x4a1e12===_0x2e78cc||_0x4a1e12['ownerDocument']===_0x17d264&&_0x59978b(_0x17d264,_0x4a1e12)?0x1:_0x3a1b9b?_0x39edc3(_0x3a1b9b,_0xb0ee6)-_0x39edc3(_0x3a1b9b,_0x4a1e12):0x0:0x4&_0x475e04?-0x1:0x1);

}:function(_0x2d7904,_0x3aa529){
if(_0x2d7904===_0x3aa529)return _0x2c82e9=!0x0,0x0;
var _0x3f3f61,_0x519da4=0x0;
_0x3f3f61=_0x2d7904['parentNode'];
var _0x237e53=_0x3aa529['parentNode'],_0x4d6ac4=[_0x2d7904],_0x15e27a=[_0x3aa529];
if(!_0x3f3f61||!_0x237e53)return _0x2d7904===_0x2e78cc?-0x1:_0x3aa529===_0x2e78cc?0x1:_0x3f3f61?-0x1:_0x237e53?0x1:_0x3a1b9b?_0x39edc3(_0x3a1b9b,_0x2d7904)-_0x39edc3(_0x3a1b9b,_0x3aa529):0x0;
if(_0x3f3f61===_0x237e53)return _0x192c5d(_0x2d7904,_0x3aa529);
for(_0x3f3f61=_0x2d7904;
_0x3f3f61=_0x3f3f61['parentNode'];
)_0x4d6ac4['unshift'](_0x3f3f61);
for(_0x3f3f61=_0x3aa529;
_0x3f3f61=_0x3f3f61['parentNode'];
)_0x15e27a['unshift'](_0x3f3f61);
for(;
_0x4d6ac4[_0x519da4]===_0x15e27a[_0x519da4];
)_0x519da4++;
return _0x519da4?_0x192c5d(_0x4d6ac4[_0x519da4],_0x15e27a[_0x519da4]):_0x4d6ac4[_0x519da4]===_0x17d264?-0x1:_0x15e27a[_0x519da4]===_0x17d264?0x1:0x0;

},_0x2e78cc):_0x2e78cc;

},_0x961a27['matches']=function(_0x575468,_0x48f727){
return _0x961a27(_0x575468,null,null,_0x48f727);

},_0x961a27['matchesSelector']=function(_0x1c9b3e,_0x1c74b5){
if((_0x1c9b3e['ownerDocument']||_0x1c9b3e)!==_0x2e78cc&&_0x333a5a(_0x1c9b3e),_0x1c74b5=_0x1c74b5['replace'](_0x3fbb66,'=\x27$1\x27]'),_0x4e44f8['matchesSelector']&&_0x3e5d03&&!_0x37c55e[_0x1c74b5+'\x20']&&(!_0xec5078||!_0xec5078['test'](_0x1c74b5))&&(!_0x403acf||!_0x403acf['test'](_0x1c74b5)))try{
var _0x1eb95a=_0x24543b['call'](_0x1c9b3e,_0x1c74b5);
if(_0x1eb95a||_0x4e44f8['disconnectedMatch']||_0x1c9b3e['document']&&0xb!==_0x1c9b3e['document']['nodeType'])return _0x1eb95a;

}catch(_0x5540e6){

}return 0x0<_0x961a27(_0x1c74b5,_0x2e78cc,null,[_0x1c9b3e])['length'];

},_0x961a27['contains']=function(_0x4a0e14,_0x20b18d){
return(_0x4a0e14['ownerDocument']||_0x4a0e14)!==_0x2e78cc&&_0x333a5a(_0x4a0e14),_0x59978b(_0x4a0e14,_0x20b18d);

},_0x961a27['attr']=function(_0x5341a2,_0x45e142){
(_0x5341a2['ownerDocument']||_0x5341a2)!==_0x2e78cc&&_0x333a5a(_0x5341a2);
var _0xd38666=_0x5d8ee7['attrHandle'][_0x45e142['toLowerCase']()],_0xd38666=_0xd38666&&_0x4ba5a7['call'](_0x5d8ee7['attrHandle'],_0x45e142['toLowerCase']())?_0xd38666(_0x5341a2,_0x45e142,!_0x3e5d03):void 0x0;
return void 0x0!==_0xd38666?_0xd38666:_0x4e44f8['attributes']||!_0x3e5d03?_0x5341a2['getAttribute'](_0x45e142):(_0xd38666=_0x5341a2['getAttributeNode'](_0x45e142))&&_0xd38666['specified']?_0xd38666['value']:null;

},_0x961a27['escape']=function(_0x433baf){
return(_0x433baf+'')['replace'](_0x87d533,_0x337f1e);

},_0x961a27['error']=function(_0x106197){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x106197);

},_0x961a27['uniqueSort']=function(_0xaf71a8){
var _0x14b804,_0x16cba5=[],_0x3173d7=0x0,_0x46937b=0x0;
if(_0x2c82e9=!_0x4e44f8['detectDuplicates'],_0x3a1b9b=!_0x4e44f8['sortStable']&&_0xaf71a8['slice'](0x0),_0xaf71a8['sort'](_0x3cc6c7),_0x2c82e9){
for(;
_0x14b804=_0xaf71a8[_0x46937b++];
)_0x14b804===_0xaf71a8[_0x46937b]&&(_0x3173d7=_0x16cba5['push'](_0x46937b));
for(;
_0x3173d7--;
)_0xaf71a8['splice'](_0x16cba5[_0x3173d7],0x1);

}return _0x3a1b9b=null,_0xaf71a8;

},_0x433917=_0x961a27['getText']=function(_0x42c383){
var _0x3148c7,_0x4f7de9='',_0x23a51c=0x0;
if(_0x3148c7=_0x42c383['nodeType']){
if(0x1===_0x3148c7||0x9===_0x3148c7||0xb===_0x3148c7){
if('string'==typeof _0x42c383['textContent'])return _0x42c383['textContent'];
for(_0x42c383=_0x42c383['firstChild'];
_0x42c383;
_0x42c383=_0x42c383['nextSibling'])_0x4f7de9+=_0x433917(_0x42c383);

}else{
if(0x3===_0x3148c7||0x4===_0x3148c7)return _0x42c383['nodeValue'];

}
}else{
for(;
_0x3148c7=_0x42c383[_0x23a51c++];
)_0x4f7de9+=_0x433917(_0x3148c7);

}return _0x4f7de9;

},_0x5d8ee7=_0x961a27['selectors']={
'cacheLength':0x32,'createPseudo':_0x4ba1d1,'match':_0x510f89,'attrHandle':{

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
'ATTR':function(_0x14567b){
return _0x14567b[0x1]=_0x14567b[0x1]['replace'](_0x22fe1f,_0x275c8d),_0x14567b[0x3]=(_0x14567b[0x3]||_0x14567b[0x4]||_0x14567b[0x5]||'')['replace'](_0x22fe1f,_0x275c8d),'~='===_0x14567b[0x2]&&(_0x14567b[0x3]='\x20'+_0x14567b[0x3]+'\x20'),_0x14567b['slice'](0x0,0x4);

},'CHILD':function(_0x51f3ee){
return _0x51f3ee[0x1]=_0x51f3ee[0x1]['toLowerCase'](),'nth'===_0x51f3ee[0x1]['slice'](0x0,0x3)?(_0x51f3ee[0x3]||_0x961a27['error'](_0x51f3ee[0x0]),_0x51f3ee[0x4]=+(_0x51f3ee[0x4]?_0x51f3ee[0x5]+(_0x51f3ee[0x6]||0x1):0x2*('even'===_0x51f3ee[0x3]||'odd'===_0x51f3ee[0x3])),_0x51f3ee[0x5]=+(_0x51f3ee[0x7]+_0x51f3ee[0x8]||'odd'===_0x51f3ee[0x3])):_0x51f3ee[0x3]&&_0x961a27['error'](_0x51f3ee[0x0]),_0x51f3ee;

},'PSEUDO':function(_0x16375f){
var _0x20f05e,_0x547ef5=!_0x16375f[0x6]&&_0x16375f[0x2];
return _0x510f89['CHILD']['test'](_0x16375f[0x0])?null:(_0x16375f[0x3]?_0x16375f[0x2]=_0x16375f[0x4]||_0x16375f[0x5]||'':_0x547ef5&&_0x6e098f['test'](_0x547ef5)&&(_0x20f05e=_0x778080(_0x547ef5,!0x0))&&(_0x20f05e=_0x547ef5['indexOf'](')',_0x547ef5['length']-_0x20f05e)-_0x547ef5['length'])&&(_0x16375f[0x0]=_0x16375f[0x0]['slice'](0x0,_0x20f05e),_0x16375f[0x2]=_0x547ef5['slice'](0x0,_0x20f05e)),_0x16375f['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x490630){
var _0x2cca65=_0x490630['replace'](_0x22fe1f,_0x275c8d)['toLowerCase']();
return'*'===_0x490630?function(){
return!0x0;

}:function(_0x6d932d){
return _0x6d932d['nodeName']&&_0x6d932d['nodeName']['toLowerCase']()===_0x2cca65;

};

},'CLASS':function(_0x57b14a){
var _0x218e12=_0xcf94a7[_0x57b14a+'\x20'];
return _0x218e12||(_0x218e12=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x57b14a+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0xcf94a7(_0x57b14a,function(_0x48fa83){
return _0x218e12['test']('string'==typeof _0x48fa83['className']&&_0x48fa83['className']||'undefined'!=typeof _0x48fa83['getAttribute']&&_0x48fa83['getAttribute']('class')||'');

});

},'ATTR':function(_0x45693e,_0x33d0c9,_0x4e7f6c){
return function(_0x52aa12){
return _0x52aa12=_0x961a27['attr'](_0x52aa12,_0x45693e),null==_0x52aa12?'!='===_0x33d0c9:!_0x33d0c9||(_0x52aa12+='','='===_0x33d0c9?_0x52aa12===_0x4e7f6c:'!='===_0x33d0c9?_0x52aa12!==_0x4e7f6c:'^='===_0x33d0c9?_0x4e7f6c&&0x0===_0x52aa12['indexOf'](_0x4e7f6c):'*='===_0x33d0c9?_0x4e7f6c&&-0x1<_0x52aa12['indexOf'](_0x4e7f6c):'$='===_0x33d0c9?_0x4e7f6c&&_0x52aa12['slice'](-_0x4e7f6c['length'])===_0x4e7f6c:'~='===_0x33d0c9?-0x1<('\x20'+_0x52aa12['replace'](_0x454cdb,'\x20')+'\x20')['indexOf'](_0x4e7f6c):'|='===_0x33d0c9&&(_0x52aa12===_0x4e7f6c||_0x52aa12['slice'](0x0,_0x4e7f6c['length']+0x1)===_0x4e7f6c+'-'));

};

},'CHILD':function(_0x22f511,_0x25dc65,_0x1974e8,_0x2b9998,_0x5cb4dd){
var _0x606b0a='nth'!==_0x22f511['slice'](0x0,0x3),_0x237c1d='last'!==_0x22f511['slice'](-0x4),_0xe690d9='of-type'===_0x25dc65;
return 0x1===_0x2b9998&&0x0===_0x5cb4dd?function(_0x57e0f0){
return!!_0x57e0f0['parentNode'];

}:function(_0x540b98,_0x508781,_0x592d61){
var _0x168123,_0x1896a1,_0x4c432a,_0x785a4c,_0xda4ac3,_0x5cbe16;
_0x508781=_0x606b0a!==_0x237c1d?'nextSibling':'previousSibling';
var _0x1db154=_0x540b98['parentNode'],_0x348094=_0xe690d9&&_0x540b98['nodeName']['toLowerCase']();
_0x592d61=!_0x592d61&&!_0xe690d9;
var _0xdeed8b=!0x1;
if(_0x1db154){
if(_0x606b0a){
for(;
_0x508781;
){
for(_0x785a4c=_0x540b98;
_0x785a4c=_0x785a4c[_0x508781];
)if(_0xe690d9?_0x785a4c['nodeName']['toLowerCase']()===_0x348094:0x1===_0x785a4c['nodeType'])return!0x1;
_0x5cbe16=_0x508781='only'===_0x22f511&&!_0x5cbe16&&'nextSibling';

}return!0x0;

}if(_0x5cbe16=[_0x237c1d?_0x1db154['firstChild']:_0x1db154['lastChild']],_0x237c1d&&_0x592d61){
_0x785a4c=_0x1db154,_0x4c432a=_0x785a4c[_0x159db9]||(_0x785a4c[_0x159db9]={

}),_0x1896a1=_0x4c432a[_0x785a4c['uniqueID']]||(_0x4c432a[_0x785a4c['uniqueID']]={

}),_0x168123=_0x1896a1[_0x22f511]||[],_0xdeed8b=(_0xda4ac3=_0x168123[0x0]===_0x2b3e68&&_0x168123[0x1])&&_0x168123[0x2];
for(_0x785a4c=_0xda4ac3&&_0x1db154['childNodes'][_0xda4ac3];
_0x785a4c=++_0xda4ac3&&_0x785a4c&&_0x785a4c[_0x508781]||(_0xdeed8b=_0xda4ac3=0x0)||_0x5cbe16['pop']();
)if(0x1===_0x785a4c['nodeType']&&++_0xdeed8b&&_0x785a4c===_0x540b98){
_0x1896a1[_0x22f511]=[_0x2b3e68,_0xda4ac3,_0xdeed8b];
break;

}
}else{
if(_0x592d61&&(_0x785a4c=_0x540b98,_0x4c432a=_0x785a4c[_0x159db9]||(_0x785a4c[_0x159db9]={

}),_0x1896a1=_0x4c432a[_0x785a4c['uniqueID']]||(_0x4c432a[_0x785a4c['uniqueID']]={

}),_0x168123=_0x1896a1[_0x22f511]||[],_0xda4ac3=_0x168123[0x0]===_0x2b3e68&&_0x168123[0x1],_0xdeed8b=_0xda4ac3),!0x1===_0xdeed8b){
for(;
(_0x785a4c=++_0xda4ac3&&_0x785a4c&&_0x785a4c[_0x508781]||(_0xdeed8b=_0xda4ac3=0x0)||_0x5cbe16['pop']())&&(!(_0xe690d9?_0x785a4c['nodeName']['toLowerCase']()===_0x348094:0x1===_0x785a4c['nodeType'])||!++_0xdeed8b||!(_0x592d61&&(_0x4c432a=_0x785a4c[_0x159db9]||(_0x785a4c[_0x159db9]={

}),_0x1896a1=_0x4c432a[_0x785a4c['uniqueID']]||(_0x4c432a[_0x785a4c['uniqueID']]={

}),_0x1896a1[_0x22f511]=[_0x2b3e68,_0xdeed8b]),_0x785a4c===_0x540b98));
);

}
}return _0xdeed8b-=_0x5cb4dd,_0xdeed8b===_0x2b9998||0x0===_0xdeed8b%_0x2b9998&&0x0<=_0xdeed8b/_0x2b9998;

}
};

},'PSEUDO':function(_0x4b84d6,_0x424a5f){
var _0x31071c,_0x55c143=_0x5d8ee7['pseudos'][_0x4b84d6]||_0x5d8ee7['setFilters'][_0x4b84d6['toLowerCase']()]||_0x961a27['error']('unsupported\x20pseudo:\x20'+_0x4b84d6);
return _0x55c143[_0x159db9]?_0x55c143(_0x424a5f):0x1<_0x55c143['length']?(_0x31071c=[_0x4b84d6,_0x4b84d6,'',_0x424a5f],_0x5d8ee7['setFilters']['hasOwnProperty'](_0x4b84d6['toLowerCase']())?_0x4ba1d1(function(_0xd6cbb3,_0x195578){
for(var _0x2baf7c,_0x37b4c0=_0x55c143(_0xd6cbb3,_0x424a5f),_0x3a4c32=_0x37b4c0['length'];
_0x3a4c32--;
)_0x2baf7c=_0x39edc3(_0xd6cbb3,_0x37b4c0[_0x3a4c32]),_0xd6cbb3[_0x2baf7c]=!(_0x195578[_0x2baf7c]=_0x37b4c0[_0x3a4c32]);

}):function(_0x417638){
return _0x55c143(_0x417638,0x0,_0x31071c);

}):_0x55c143;

}
},'pseudos':{
'not':_0x4ba1d1(function(_0x53adf5){
var _0x38f55=[],_0x6b1d68=[],_0xe4640e=_0x541bbd(_0x53adf5['replace'](_0x2476f8,'$1'));
return _0xe4640e[_0x159db9]?_0x4ba1d1(function(_0x2806a7,_0x19f92f,_0x454388,_0x18a77f){
var _0x5f2977;
_0x454388=_0xe4640e(_0x2806a7,null,_0x18a77f,[]);
for(_0x18a77f=_0x2806a7['length'];
_0x18a77f--;
)(_0x5f2977=_0x454388[_0x18a77f])&&(_0x2806a7[_0x18a77f]=!(_0x19f92f[_0x18a77f]=_0x5f2977));

}):function(_0x408048,_0x22f77,_0xa7eb25){
return _0x38f55[0x0]=_0x408048,_0xe4640e(_0x38f55,null,_0xa7eb25,_0x6b1d68),_0x38f55[0x0]=null,!_0x6b1d68['pop']();

};

}),'has':_0x4ba1d1(function(_0x29cc2b){
return function(_0x11d95a){
return 0x0<_0x961a27(_0x29cc2b,_0x11d95a)['length'];

};

}),'contains':_0x4ba1d1(function(_0x585509){
return _0x585509=_0x585509['replace'](_0x22fe1f,_0x275c8d),function(_0x41a648){
return-0x1<(_0x41a648['textContent']||_0x41a648['innerText']||_0x433917(_0x41a648))['indexOf'](_0x585509);

};

}),'lang':_0x4ba1d1(function(_0x41baab){
return _0x1dbd7f['test'](_0x41baab||'')||_0x961a27['error']('unsupported\x20lang:\x20'+_0x41baab),_0x41baab=_0x41baab['replace'](_0x22fe1f,_0x275c8d)['toLowerCase'](),function(_0x3d79a6){
var _0x4b98d5;
do if(_0x4b98d5=_0x3e5d03?_0x3d79a6['lang']:_0x3d79a6['getAttribute']('xml:lang')||_0x3d79a6['getAttribute']('lang'))return _0x4b98d5=_0x4b98d5['toLowerCase'](),_0x4b98d5===_0x41baab||0x0===_0x4b98d5['indexOf'](_0x41baab+'-');
while((_0x3d79a6=_0x3d79a6['parentNode'])&&0x1===_0x3d79a6['nodeType']);
return!0x1;

};

}),'target':function(_0x36e1d7){
var _0x52dbe2=_0x490723['location']&&_0x490723['location']['hash'];
return _0x52dbe2&&_0x52dbe2['slice'](0x1)===_0x36e1d7['id'];

},'root':function(_0x129d98){
return _0x129d98===_0x19ca6a;

},'focus':function(_0x1e1b0f){
return _0x1e1b0f===_0x2e78cc['activeElement']&&(!_0x2e78cc['hasFocus']||_0x2e78cc['hasFocus']())&&!(!_0x1e1b0f['type']&&!_0x1e1b0f['href']&&!~_0x1e1b0f['tabIndex']);

},'enabled':_0x5a761c(!0x1),'disabled':_0x5a761c(!0x0),'checked':function(_0x4e24a4){
var _0x3683d1=_0x4e24a4['nodeName']['toLowerCase']();
return'input'===_0x3683d1&&!!_0x4e24a4['checked']||'option'===_0x3683d1&&!!_0x4e24a4['selected'];

},'selected':function(_0x12f963){
return _0x12f963['parentNode']&&_0x12f963['parentNode']['selectedIndex'],!0x0===_0x12f963['selected'];

},'empty':function(_0x5c3dab){
for(_0x5c3dab=_0x5c3dab['firstChild'];
_0x5c3dab;
_0x5c3dab=_0x5c3dab['nextSibling'])if(0x6>_0x5c3dab['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x62e198){
return!_0x5d8ee7['pseudos']['empty'](_0x62e198);

},'header':function(_0x34ddb0){
return _0x5d44ce['test'](_0x34ddb0['nodeName']);

},'input':function(_0x5ade8e){
return _0x121fb0['test'](_0x5ade8e['nodeName']);

},'button':function(_0x521912){
var _0x272402=_0x521912['nodeName']['toLowerCase']();
return'input'===_0x272402&&'button'===_0x521912['type']||'button'===_0x272402;

},'text':function(_0x396b7f){
var _0x2940f7;
return'input'===_0x396b7f['nodeName']['toLowerCase']()&&'text'===_0x396b7f['type']&&(null==(_0x2940f7=_0x396b7f['getAttribute']('type'))||'text'===_0x2940f7['toLowerCase']());

},'first':_0x178050(function(){
return[0x0];

}),'last':_0x178050(function(_0x47c161,_0x15d952){
return[_0x15d952-0x1];

}),'eq':_0x178050(function(_0x4a2db3,_0x7caeb1,_0x3d2309){
return[0x0>_0x3d2309?_0x3d2309+_0x7caeb1:_0x3d2309];

}),'even':_0x178050(function(_0x2e1c83,_0x5be97b){
for(var _0x28721d=0x0;
_0x28721d<_0x5be97b;
_0x28721d+=0x2)_0x2e1c83['push'](_0x28721d);
return _0x2e1c83;

}),'odd':_0x178050(function(_0x44cd4e,_0x4f13ca){
for(var _0x3967d0=0x1;
_0x3967d0<_0x4f13ca;
_0x3967d0+=0x2)_0x44cd4e['push'](_0x3967d0);
return _0x44cd4e;

}),'lt':_0x178050(function(_0x153672,_0x2ce909,_0x2ab3ba){
for(_0x2ce909=0x0>_0x2ab3ba?_0x2ab3ba+_0x2ce909:_0x2ab3ba;
0x0<=--_0x2ce909;
)_0x153672['push'](_0x2ce909);
return _0x153672;

}),'gt':_0x178050(function(_0x50f411,_0x3be5b0,_0x3be99f){
for(_0x3be99f=0x0>_0x3be99f?_0x3be99f+_0x3be5b0:_0x3be99f;
++_0x3be99f<_0x3be5b0;
)_0x50f411['push'](_0x3be99f);
return _0x50f411;

})
}
},_0x5d8ee7['pseudos']['nth']=_0x5d8ee7['pseudos']['eq'];
for(_0x29a726 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5d8ee7['pseudos'][_0x29a726]=_0x4dbb63(_0x29a726);
for(_0x29a726 in{
'submit':!0x0,'reset':!0x0
})_0x5d8ee7['pseudos'][_0x29a726]=_0x501714(_0x29a726);
_0x2a47bc['prototype']=_0x5d8ee7['filters']=_0x5d8ee7['pseudos'],_0x5d8ee7['setFilters']=new _0x2a47bc(),_0x778080=_0x961a27['tokenize']=function(_0x121a41,_0x35b58b){
var _0x3add4b,_0x571804,_0xc16bb8,_0x33e1ba,_0x39f658,_0x2dd337,_0x4211f2;
if(_0x39f658=_0x2c0210[_0x121a41+'\x20'])return _0x35b58b?0x0:_0x39f658['slice'](0x0);
_0x39f658=_0x121a41,_0x2dd337=[];
for(_0x4211f2=_0x5d8ee7['preFilter'];
_0x39f658;
){
_0x3add4b&&!(_0x571804=_0x567000['exec'](_0x39f658))||(_0x571804&&(_0x39f658=_0x39f658['slice'](_0x571804[0x0]['length'])||_0x39f658),_0x2dd337['push'](_0xc16bb8=[])),_0x3add4b=!0x1,(_0x571804=_0x5ce452['exec'](_0x39f658))&&(_0x3add4b=_0x571804['shift'](),_0xc16bb8['push']({
'value':_0x3add4b,'type':_0x571804[0x0]['replace'](_0x2476f8,'\x20')
}),_0x39f658=_0x39f658['slice'](_0x3add4b['length']));
for(_0x33e1ba in _0x5d8ee7['filter'])!(_0x571804=_0x510f89[_0x33e1ba]['exec'](_0x39f658))||_0x4211f2[_0x33e1ba]&&!(_0x571804=_0x4211f2[_0x33e1ba](_0x571804))||(_0x3add4b=_0x571804['shift'](),_0xc16bb8['push']({
'value':_0x3add4b,'type':_0x33e1ba,'matches':_0x571804
}),_0x39f658=_0x39f658['slice'](_0x3add4b['length']));
if(!_0x3add4b)break;

}return _0x35b58b?_0x39f658['length']:_0x39f658?_0x961a27['error'](_0x121a41):_0x2c0210(_0x121a41,_0x2dd337)['slice'](0x0);

},_0x58d98d=(_0x541bbd=_0x961a27['compile']=function(_0x27b327,_0x47a2c4){
var _0x559483,_0x197ed9=[],_0x592279=[],_0x5302c8=_0x37c55e[_0x27b327+'\x20'];
if(!_0x5302c8){
_0x47a2c4||(_0x47a2c4=_0x778080(_0x27b327));
for(_0x559483=_0x47a2c4['length'];
_0x559483--;
)_0x5302c8=_0x4ad71d(_0x47a2c4[_0x559483]),_0x5302c8[_0x159db9]?_0x197ed9['push'](_0x5302c8):_0x592279['push'](_0x5302c8);
_0x559483=_0x37c55e;
var _0x1a9cde=0x0<_0x197ed9['length'],_0x73d05d=0x0<_0x592279['length'],_0x5302c8=function(_0x3d64d0,_0x508041,_0x33babd,_0x5178e3,_0x45504a){
var _0x1ed6df,_0x3e5b5d,_0x27bf69,_0x21fde4=0x0,_0x1198bd='0',_0x231cfd=_0x3d64d0&&[],_0x393e6d=[],_0x50c0b5=_0x23aa83,_0xed099e=_0x3d64d0||_0x73d05d&&_0x5d8ee7['find']['TAG']('*',_0x45504a),_0x3e9164=_0x2b3e68+=null==_0x50c0b5?0x1:Math['random']()||0.1,_0x1419b6=_0xed099e['length'];
for(_0x45504a&&(_0x23aa83=_0x508041===_0x2e78cc||_0x508041||_0x45504a);
_0x1198bd!==_0x1419b6&&null!=(_0x1ed6df=_0xed099e[_0x1198bd]);
_0x1198bd++){
if(_0x73d05d&&_0x1ed6df){
_0x3e5b5d=0x0;
for(_0x508041||_0x1ed6df['ownerDocument']===_0x2e78cc||(_0x333a5a(_0x1ed6df),_0x33babd=!_0x3e5d03);
_0x27bf69=_0x592279[_0x3e5b5d++];
)if(_0x27bf69(_0x1ed6df,_0x508041||_0x2e78cc,_0x33babd)){
_0x5178e3['push'](_0x1ed6df);
break;

}_0x45504a&&(_0x2b3e68=_0x3e9164);

}_0x1a9cde&&((_0x1ed6df=!_0x27bf69&&_0x1ed6df)&&_0x21fde4--,_0x3d64d0&&_0x231cfd['push'](_0x1ed6df));

}if(_0x21fde4+=_0x1198bd,_0x1a9cde&&_0x1198bd!==_0x21fde4){
for(_0x3e5b5d=0x0;
_0x27bf69=_0x197ed9[_0x3e5b5d++];
)_0x27bf69(_0x231cfd,_0x393e6d,_0x508041,_0x33babd);
if(_0x3d64d0){
if(0x0<_0x21fde4){
for(;
_0x1198bd--;
)_0x231cfd[_0x1198bd]||_0x393e6d[_0x1198bd]||(_0x393e6d[_0x1198bd]=_0x2842f2['call'](_0x5178e3));

}_0x393e6d=_0x1bfcdd(_0x393e6d);

}_0x1bfec0['apply'](_0x5178e3,_0x393e6d),_0x45504a&&!_0x3d64d0&&0x0<_0x393e6d['length']&&0x1<_0x21fde4+_0x197ed9['length']&&_0x961a27['uniqueSort'](_0x5178e3);

}return _0x45504a&&(_0x2b3e68=_0x3e9164,_0x23aa83=_0x50c0b5),_0x231cfd;

},_0x5302c8=_0x1a9cde?_0x4ba1d1(_0x5302c8):_0x5302c8,_0x5302c8=_0x559483(_0x27b327,_0x5302c8);
_0x5302c8['selector']=_0x27b327;

}return _0x5302c8;

},_0x603649=_0x961a27['select']=function(_0x350aaa,_0x1a9363,_0x40655a,_0x36f5c0){
var _0x465770,_0x3e427c,_0x2a18fb,_0x49635a,_0x4696ad,_0x4be59e='function'==typeof _0x350aaa&&_0x350aaa,_0x2fcd58=!_0x36f5c0&&_0x778080(_0x350aaa=_0x4be59e['selector']||_0x350aaa);
if(_0x40655a=_0x40655a||[],0x1===_0x2fcd58['length']){
if(_0x3e427c=_0x2fcd58[0x0]=_0x2fcd58[0x0]['slice'](0x0),0x2<_0x3e427c['length']&&'ID'===(_0x2a18fb=_0x3e427c[0x0])['type']&&0x9===_0x1a9363['nodeType']&&_0x3e5d03&&_0x5d8ee7['relative'][_0x3e427c[0x1]['type']]){
if(_0x1a9363=(_0x5d8ee7['find']['ID'](_0x2a18fb['matches'][0x0]['replace'](_0x22fe1f,_0x275c8d),_0x1a9363)||[])[0x0],!_0x1a9363)return _0x40655a;
_0x4be59e&&(_0x1a9363=_0x1a9363['parentNode']),_0x350aaa=_0x350aaa['slice'](_0x3e427c['shift']()['value']['length']);

}for(_0x465770=_0x510f89['needsContext']['test'](_0x350aaa)?0x0:_0x3e427c['length'];
_0x465770--&&!(_0x2a18fb=_0x3e427c[_0x465770],_0x5d8ee7['relative'][_0x49635a=_0x2a18fb['type']]);
)if((_0x4696ad=_0x5d8ee7['find'][_0x49635a])&&(_0x36f5c0=_0x4696ad(_0x2a18fb['matches'][0x0]['replace'](_0x22fe1f,_0x275c8d),_0x51b715['test'](_0x3e427c[0x0]['type'])&&_0x58f0e8(_0x1a9363['parentNode'])||_0x1a9363))){
if(_0x3e427c['splice'](_0x465770,0x1),_0x350aaa=_0x36f5c0['length']&&_0xc9d85a(_0x3e427c),!_0x350aaa)return _0x1bfec0['apply'](_0x40655a,_0x36f5c0),_0x40655a;
break;

}
}return(_0x4be59e||_0x541bbd(_0x350aaa,_0x2fcd58))(_0x36f5c0,_0x1a9363,!_0x3e5d03,_0x40655a,!_0x1a9363||_0x51b715['test'](_0x350aaa)&&_0x58f0e8(_0x1a9363['parentNode'])||_0x1a9363),_0x40655a;

},_0x4e44f8['sortStable']=_0x159db9['split']('')['sort'](_0x3cc6c7)['join']('')===_0x159db9,_0x4e44f8['detectDuplicates']=!!_0x2c82e9,_0x333a5a(),_0x4e44f8['sortDetached']=_0xa84ead(function(_0x441c0c){
return 0x1&_0x441c0c['compareDocumentPosition'](_0x2e78cc['createElement']('fieldset'));

}),_0xa84ead(function(_0x46e957){
return _0x46e957['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x46e957['firstChild']['getAttribute']('href');

})||_0x5f0e0e('type|href|height|width',function(_0x150ac9,_0xa28f99,_0x325c94){
if(!_0x325c94)return _0x150ac9['getAttribute'](_0xa28f99,'type'===_0xa28f99['toLowerCase']()?0x1:0x2);

}),_0x4e44f8['attributes']&&_0xa84ead(function(_0x49e71b){
return _0x49e71b['innerHTML']='<input/>',_0x49e71b['firstChild']['setAttribute']('value',''),''===_0x49e71b['firstChild']['getAttribute']('value');

})||_0x5f0e0e('value',function(_0x442478,_0x10e882,_0x4a8697){
if(!_0x4a8697&&'input'===_0x442478['nodeName']['toLowerCase']())return _0x442478['defaultValue'];

}),_0xa84ead(function(_0x2f3534){
return null==_0x2f3534['getAttribute']('disabled');

})||_0x5f0e0e('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4ec3b3,_0x8181cc,_0x4c18fd){
var _0x53b77f;
if(!_0x4c18fd)return!0x0===_0x4ec3b3[_0x8181cc]?_0x8181cc['toLowerCase']():(_0x53b77f=_0x4ec3b3['getAttributeNode'](_0x8181cc))&&_0x53b77f['specified']?_0x53b77f['value']:null;

}),_0x961a27),_0x347245['find']=_0x58d98d,_0x347245['expr']=_0x58d98d['selectors'],_0x347245['expr'][':']=_0x347245['expr']['pseudos'],_0x347245['uniqueSort']=_0x347245['unique']=_0x58d98d['uniqueSort'],_0x347245['text']=_0x58d98d['getText'],_0x347245['isXMLDoc']=_0x58d98d['isXML'],_0x347245['contains']=_0x58d98d['contains'],_0x347245['escapeSelector']=_0x58d98d['escape'];
var _0x2c4541=function(_0x47266f,_0xd40cae,_0x47f41c){
for(var _0x742ddc=[],_0x1d95ee=void 0x0!==_0x47f41c;
(_0x47266f=_0x47266f[_0xd40cae])&&0x9!==_0x47266f['nodeType'];
)if(0x1===_0x47266f['nodeType']){
if(_0x1d95ee&&_0x347245(_0x47266f)['is'](_0x47f41c))break;
_0x742ddc['push'](_0x47266f);

}return _0x742ddc;

},_0x42f3ab=function(_0x1aa0fc,_0x566a4f){
for(var _0x40f41b=[];
_0x1aa0fc;
_0x1aa0fc=_0x1aa0fc['nextSibling'])0x1===_0x1aa0fc['nodeType']&&_0x1aa0fc!==_0x566a4f&&_0x40f41b['push'](_0x1aa0fc);
return _0x40f41b;

},_0xabcfc=_0x347245['expr']['match']['needsContext'],_0x15fc4d=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x466112=/^.[^:#\[\.,]*$/;
_0x347245['filter']=function(_0x3eb24c,_0x4cb577,_0x3902b0){
var _0x270cc7=_0x4cb577[0x0];
return _0x3902b0&&(_0x3eb24c=':not('+_0x3eb24c+')'),0x1===_0x4cb577['length']&&0x1===_0x270cc7['nodeType']?_0x347245['find']['matchesSelector'](_0x270cc7,_0x3eb24c)?[_0x270cc7]:[]:_0x347245['find']['matches'](_0x3eb24c,_0x347245['grep'](_0x4cb577,function(_0x49c496){
return 0x1===_0x49c496['nodeType'];

}));

},_0x347245['fn']['extend']({
'find':function(_0x2d70d3){
var _0x64df15,_0x13a126,_0x41f6e1=this['length'],_0x131b8f=this;
if('string'!=typeof _0x2d70d3)return this['pushStack'](_0x347245(_0x2d70d3)['filter'](function(){
for(_0x64df15=0x0;
_0x64df15<_0x41f6e1;
_0x64df15++)if(_0x347245['contains'](_0x131b8f[_0x64df15],this))return!0x0;

}));
_0x13a126=this['pushStack']([]);
for(_0x64df15=0x0;
_0x64df15<_0x41f6e1;
_0x64df15++)_0x347245['find'](_0x2d70d3,_0x131b8f[_0x64df15],_0x13a126);
return 0x1<_0x41f6e1?_0x347245['uniqueSort'](_0x13a126):_0x13a126;

},'filter':function(_0x39bd59){
return this['pushStack'](_0x40ad39(this,_0x39bd59||[],!0x1));

},'not':function(_0x23ae22){
return this['pushStack'](_0x40ad39(this,_0x23ae22||[],!0x0));

},'is':function(_0x48b5d9){
return!!_0x40ad39(this,'string'==typeof _0x48b5d9&&_0xabcfc['test'](_0x48b5d9)?_0x347245(_0x48b5d9):_0x48b5d9||[],!0x1)['length'];

}
});
var _0xb41103,_0x289a91=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x347245['fn']['init']=function(_0x515dfb,_0x3340cc,_0x4df723){
var _0x157571,_0x950211;
if(!_0x515dfb)return this;
if(_0x4df723=_0x4df723||_0xb41103,'string'==typeof _0x515dfb){
if(_0x157571='<'===_0x515dfb[0x0]&&'>'===_0x515dfb[_0x515dfb['length']-0x1]&&0x3<=_0x515dfb['length']?[null,_0x515dfb,null]:_0x289a91['exec'](_0x515dfb),!_0x157571||!_0x157571[0x1]&&_0x3340cc)return!_0x3340cc||_0x3340cc['jquery']?(_0x3340cc||_0x4df723)['find'](_0x515dfb):this['constructor'](_0x3340cc)['find'](_0x515dfb);
if(_0x157571[0x1]){
if(_0x3340cc=_0x3340cc instanceof _0x347245?_0x3340cc[0x0]:_0x3340cc,_0x347245['merge'](this,_0x347245['parseHTML'](_0x157571[0x1],_0x3340cc&&_0x3340cc['nodeType']?_0x3340cc['ownerDocument']||_0x3340cc:_0x4ce14a,!0x0)),_0x15fc4d['test'](_0x157571[0x1])&&_0x347245['isPlainObject'](_0x3340cc)){
for(_0x157571 in _0x3340cc)_0x347245['isFunction'](this[_0x157571])?this[_0x157571](_0x3340cc[_0x157571]):this['attr'](_0x157571,_0x3340cc[_0x157571]);

}return this;

}return _0x950211=_0x4ce14a['getElementById'](_0x157571[0x2]),_0x950211&&(this[0x0]=_0x950211,this['length']=0x1),this;

}return _0x515dfb['nodeType']?(this[0x0]=_0x515dfb,this['length']=0x1,this):_0x347245['isFunction'](_0x515dfb)?void 0x0!==_0x4df723['ready']?_0x4df723['ready'](_0x515dfb):_0x515dfb(_0x347245):_0x347245['makeArray'](_0x515dfb,this);

})['prototype']=_0x347245['fn'],_0xb41103=_0x347245(_0x4ce14a);
var _0x296351=/^(?:parents|prev(?:Until|All))/,_0x393f03={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x347245['fn']['extend']({
'has':function(_0x3e4e4e){
var _0x26e0fa=_0x347245(_0x3e4e4e,this),_0x51ca02=_0x26e0fa['length'];
return this['filter'](function(){
for(var _0x1667b4=0x0;
_0x1667b4<_0x51ca02;
_0x1667b4++)if(_0x347245['contains'](this,_0x26e0fa[_0x1667b4]))return!0x0;

});

},'closest':function(_0xa7bb06,_0x2fc2c9){
var _0x2ca8d2,_0x5365d5=0x0,_0x2794eb=this['length'],_0x2e98fe=[],_0x47ca0d='string'!=typeof _0xa7bb06&&_0x347245(_0xa7bb06);
if(!_0xabcfc['test'](_0xa7bb06)){
for(;
_0x5365d5<_0x2794eb;
_0x5365d5++)for(_0x2ca8d2=this[_0x5365d5];
_0x2ca8d2&&_0x2ca8d2!==_0x2fc2c9;
_0x2ca8d2=_0x2ca8d2['parentNode'])if(0xb>_0x2ca8d2['nodeType']&&(_0x47ca0d?-0x1<_0x47ca0d['index'](_0x2ca8d2):0x1===_0x2ca8d2['nodeType']&&_0x347245['find']['matchesSelector'](_0x2ca8d2,_0xa7bb06))){
_0x2e98fe['push'](_0x2ca8d2);
break;

}
}return this['pushStack'](0x1<_0x2e98fe['length']?_0x347245['uniqueSort'](_0x2e98fe):_0x2e98fe);

},'index':function(_0x3a5808){
return _0x3a5808?'string'==typeof _0x3a5808?_0x494caf['call'](_0x347245(_0x3a5808),this[0x0]):_0x494caf['call'](this,_0x3a5808['jquery']?_0x3a5808[0x0]:_0x3a5808):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x5eece2,_0x5b2d7d){
return this['pushStack'](_0x347245['uniqueSort'](_0x347245['merge'](this['get'](),_0x347245(_0x5eece2,_0x5b2d7d))));

},'addBack':function(_0x3cce67){
return this['add'](null==_0x3cce67?this['prevObject']:this['prevObject']['filter'](_0x3cce67));

}
}),_0x347245['each']({
'parent':function(_0x5f48b2){
return(_0x5f48b2=_0x5f48b2['parentNode'])&&0xb!==_0x5f48b2['nodeType']?_0x5f48b2:null;

},'parents':function(_0x4c3a9c){
return _0x2c4541(_0x4c3a9c,'parentNode');

},'parentsUntil':function(_0x306808,_0xb0ee0e,_0x2682d8){
return _0x2c4541(_0x306808,'parentNode',_0x2682d8);

},'next':function(_0x26e371){
return _0x2247ac(_0x26e371,'nextSibling');

},'prev':function(_0x42fb6f){
return _0x2247ac(_0x42fb6f,'previousSibling');

},'nextAll':function(_0x164a1c){
return _0x2c4541(_0x164a1c,'nextSibling');

},'prevAll':function(_0xd92a26){
return _0x2c4541(_0xd92a26,'previousSibling');

},'nextUntil':function(_0x527d6,_0x1f172f,_0x23c5f7){
return _0x2c4541(_0x527d6,'nextSibling',_0x23c5f7);

},'prevUntil':function(_0x15f8b0,_0x355592,_0x340ce1){
return _0x2c4541(_0x15f8b0,'previousSibling',_0x340ce1);

},'siblings':function(_0x53150e){
return _0x42f3ab((_0x53150e['parentNode']||{

})['firstChild'],_0x53150e);

},'children':function(_0x3cc69f){
return _0x42f3ab(_0x3cc69f['firstChild']);

},'contents':function(_0x8bf051){
return _0x39f823(_0x8bf051,'iframe')?_0x8bf051['contentDocument']:(_0x39f823(_0x8bf051,'template')&&(_0x8bf051=_0x8bf051['content']||_0x8bf051),_0x347245['merge']([],_0x8bf051['childNodes']));

}
},function(_0x32e146,_0x27c6b7){
_0x347245['fn'][_0x32e146]=function(_0x3c4b32,_0x1fbf6f){
var _0x3cdd6e=_0x347245['map'](this,_0x27c6b7,_0x3c4b32);
return'Until'!==_0x32e146['slice'](-0x5)&&(_0x1fbf6f=_0x3c4b32),_0x1fbf6f&&'string'==typeof _0x1fbf6f&&(_0x3cdd6e=_0x347245['filter'](_0x1fbf6f,_0x3cdd6e)),0x1<this['length']&&(_0x393f03[_0x32e146]||_0x347245['uniqueSort'](_0x3cdd6e),_0x296351['test'](_0x32e146)&&_0x3cdd6e['reverse']()),this['pushStack'](_0x3cdd6e);

};

});
var _0x3d22ef=/[^\x20\t\r\n\f]+/g;
_0x347245['Callbacks']=function(_0x4ecdc4){
var _0x91d07d;
if('string'==typeof _0x4ecdc4){
var _0xd06fb5={

};
_0x91d07d=(_0x347245['each'](_0x4ecdc4['match'](_0x3d22ef)||[],function(_0x712ea7,_0x135200){
_0xd06fb5[_0x135200]=!0x0;

}),_0xd06fb5);

}else _0x91d07d=_0x347245['extend']({

},_0x4ecdc4);
_0x4ecdc4=_0x91d07d;
var _0x5e297c,_0x3fe234,_0x4fe9c2,_0x4e9e45,_0x4381c8=[],_0x5cba77=[],_0x6490c=-0x1,_0x4a5557=function(){
_0x4e9e45=_0x4e9e45||_0x4ecdc4['once'];
for(_0x4fe9c2=_0x5e297c=!0x0;
_0x5cba77['length'];
_0x6490c=-0x1)for(_0x3fe234=_0x5cba77['shift']();
++_0x6490c<_0x4381c8['length'];
)!0x1===_0x4381c8[_0x6490c]['apply'](_0x3fe234[0x0],_0x3fe234[0x1])&&_0x4ecdc4['stopOnFalse']&&(_0x6490c=_0x4381c8['length'],_0x3fe234=!0x1);
_0x4ecdc4['memory']||(_0x3fe234=!0x1),_0x5e297c=!0x1,_0x4e9e45&&(_0x4381c8=_0x3fe234?[]:'');

},_0xd75e78={
'add':function(){
return _0x4381c8&&(_0x3fe234&&!_0x5e297c&&(_0x6490c=_0x4381c8['length']-0x1,_0x5cba77['push'](_0x3fe234)),function _0xbec834(_0x373cc6){
_0x347245['each'](_0x373cc6,function(_0x44f8c1,_0x23beef){
_0x347245['isFunction'](_0x23beef)?_0x4ecdc4['unique']&&_0xd75e78['has'](_0x23beef)||_0x4381c8['push'](_0x23beef):_0x23beef&&_0x23beef['length']&&'string'!==_0x347245['type'](_0x23beef)&&_0xbec834(_0x23beef);

});

}(arguments),_0x3fe234&&!_0x5e297c&&_0x4a5557()),this;

},'remove':function(){
return _0x347245['each'](arguments,function(_0x15c934,_0x36fd33){
for(var _0x27962b;
-0x1<(_0x27962b=_0x347245['inArray'](_0x36fd33,_0x4381c8,_0x27962b));
)_0x4381c8['splice'](_0x27962b,0x1),_0x27962b<=_0x6490c&&_0x6490c--;

}),this;

},'has':function(_0x56e39b){
return _0x56e39b?-0x1<_0x347245['inArray'](_0x56e39b,_0x4381c8):0x0<_0x4381c8['length'];

},'empty':function(){
return _0x4381c8&&(_0x4381c8=[]),this;

},'disable':function(){
return _0x4e9e45=_0x5cba77=[],_0x4381c8=_0x3fe234='',this;

},'disabled':function(){
return!_0x4381c8;

},'lock':function(){
return _0x4e9e45=_0x5cba77=[],_0x3fe234||_0x5e297c||(_0x4381c8=_0x3fe234=''),this;

},'locked':function(){
return!!_0x4e9e45;

},'fireWith':function(_0x44b851,_0x235d8b){
return _0x4e9e45||(_0x235d8b=_0x235d8b||[],_0x235d8b=[_0x44b851,_0x235d8b['slice']?_0x235d8b['slice']():_0x235d8b],_0x5cba77['push'](_0x235d8b),_0x5e297c||_0x4a5557()),this;

},'fire':function(){
return _0xd75e78['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x4fe9c2;

}
};
return _0xd75e78;

},_0x347245['extend']({
'Deferred':function(_0x21a89d){
var _0x2bebda=[['notify','progress',_0x347245['Callbacks']('memory'),_0x347245['Callbacks']('memory'),0x2],['resolve','done',_0x347245['Callbacks']('once\x20memory'),_0x347245['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x347245['Callbacks']('once\x20memory'),_0x347245['Callbacks']('once\x20memory'),0x1,'rejected']],_0x1e0ce0='pending',_0x2394a1={
'state':function(){
return _0x1e0ce0;

},'always':function(){
return _0x532357['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x288552){
return _0x2394a1['then'](null,_0x288552);

},'pipe':function(){
var _0x1fb4bb=arguments;
return _0x347245['Deferred'](function(_0x252ffd){
_0x347245['each'](_0x2bebda,function(_0x48b698,_0x20123f){
var _0x3396d6=_0x347245['isFunction'](_0x1fb4bb[_0x20123f[0x4]])&&_0x1fb4bb[_0x20123f[0x4]];
_0x532357[_0x20123f[0x1]](function(){
var _0xe58f61=_0x3396d6&&_0x3396d6['apply'](this,arguments);
_0xe58f61&&_0x347245['isFunction'](_0xe58f61['promise'])?_0xe58f61['promise']()['progress'](_0x252ffd['notify'])['done'](_0x252ffd['resolve'])['fail'](_0x252ffd['reject']):_0x252ffd[_0x20123f[0x0]+'With'](this,_0x3396d6?[_0xe58f61]:arguments);

});

}),_0x1fb4bb=null;

})['promise']();

},'then':function(_0x3bcc4a,_0x5f345d,_0x205a9c){
function _0x5f28a9(_0x5be6db,_0x288b44,_0x364530,_0x58ba0a){
return function(){
var _0x1cffb0=this,_0x1fc123=arguments,_0x1ffa39=function(){
var _0x20ff09,_0x2241a4;
if(!(_0x5be6db<_0x5ad2e7)){
if(_0x20ff09=_0x364530['apply'](_0x1cffb0,_0x1fc123),_0x20ff09===_0x288b44['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2241a4=_0x20ff09&&('object'==typeof _0x20ff09||'function'==typeof _0x20ff09)&&_0x20ff09['then'],_0x347245['isFunction'](_0x2241a4)?_0x58ba0a?_0x2241a4['call'](_0x20ff09,_0x5f28a9(_0x5ad2e7,_0x288b44,_0x2531d3,_0x58ba0a),_0x5f28a9(_0x5ad2e7,_0x288b44,_0x4e36ed,_0x58ba0a)):(_0x5ad2e7++,_0x2241a4['call'](_0x20ff09,_0x5f28a9(_0x5ad2e7,_0x288b44,_0x2531d3,_0x58ba0a),_0x5f28a9(_0x5ad2e7,_0x288b44,_0x4e36ed,_0x58ba0a),_0x5f28a9(_0x5ad2e7,_0x288b44,_0x2531d3,_0x288b44['notifyWith']))):(_0x364530!==_0x2531d3&&(_0x1cffb0=void 0x0,_0x1fc123=[_0x20ff09]),(_0x58ba0a||_0x288b44['resolveWith'])(_0x1cffb0,_0x1fc123));

}
},_0x2b7435=_0x58ba0a?_0x1ffa39:function(){
try{
_0x1ffa39();

}catch(_0x5250af){
_0x347245['Deferred']['exceptionHook']&&_0x347245['Deferred']['exceptionHook'](_0x5250af,_0x2b7435['stackTrace']),_0x5be6db+0x1>=_0x5ad2e7&&(_0x364530!==_0x4e36ed&&(_0x1cffb0=void 0x0,_0x1fc123=[_0x5250af]),_0x288b44['rejectWith'](_0x1cffb0,_0x1fc123));

}
};
_0x5be6db?_0x2b7435():(_0x347245['Deferred']['getStackHook']&&(_0x2b7435['stackTrace']=_0x347245['Deferred']['getStackHook']()),_0x428938['setTimeout'](_0x2b7435));

};

}var _0x5ad2e7=0x0;
return _0x347245['Deferred'](function(_0x382696){
_0x2bebda[0x0][0x3]['add'](_0x5f28a9(0x0,_0x382696,_0x347245['isFunction'](_0x205a9c)?_0x205a9c:_0x2531d3,_0x382696['notifyWith'])),_0x2bebda[0x1][0x3]['add'](_0x5f28a9(0x0,_0x382696,_0x347245['isFunction'](_0x3bcc4a)?_0x3bcc4a:_0x2531d3)),_0x2bebda[0x2][0x3]['add'](_0x5f28a9(0x0,_0x382696,_0x347245['isFunction'](_0x5f345d)?_0x5f345d:_0x4e36ed));

})['promise']();

},'promise':function(_0xf65429){
return null!=_0xf65429?_0x347245['extend'](_0xf65429,_0x2394a1):_0x2394a1;

}
},_0x532357={

};
return _0x347245['each'](_0x2bebda,function(_0x2a3ad4,_0x5a395b){
var _0x21bb53=_0x5a395b[0x2],_0x20a46f=_0x5a395b[0x5];
_0x2394a1[_0x5a395b[0x1]]=_0x21bb53['add'],_0x20a46f&&_0x21bb53['add'](function(){
_0x1e0ce0=_0x20a46f;

},_0x2bebda[0x3-_0x2a3ad4][0x2]['disable'],_0x2bebda[0x0][0x2]['lock']),_0x21bb53['add'](_0x5a395b[0x3]['fire']),_0x532357[_0x5a395b[0x0]]=function(){
return _0x532357[_0x5a395b[0x0]+'With'](this===_0x532357?void 0x0:this,arguments),this;

},_0x532357[_0x5a395b[0x0]+'With']=_0x21bb53['fireWith'];

}),_0x2394a1['promise'](_0x532357),_0x21a89d&&_0x21a89d['call'](_0x532357,_0x532357),_0x532357;

},'when':function(_0x49a04e){
var _0x5ca651=arguments['length'],_0x19ec53=_0x5ca651,_0x312fd1=Array(_0x19ec53),_0x45782b=_0x56ffaa['call'](arguments),_0x483dcc=_0x347245['Deferred'](),_0x44d566=function(_0x8cef78){
return function(_0x37eeff){
_0x312fd1[_0x8cef78]=this,_0x45782b[_0x8cef78]=0x1<arguments['length']?_0x56ffaa['call'](arguments):_0x37eeff,--_0x5ca651||_0x483dcc['resolveWith'](_0x312fd1,_0x45782b);

};

};
if(0x1>=_0x5ca651&&(_0x3a6271(_0x49a04e,_0x483dcc['done'](_0x44d566(_0x19ec53))['resolve'],_0x483dcc['reject'],!_0x5ca651),'pending'===_0x483dcc['state']()||_0x347245['isFunction'](_0x45782b[_0x19ec53]&&_0x45782b[_0x19ec53]['then'])))return _0x483dcc['then']();
for(;
_0x19ec53--;
)_0x3a6271(_0x45782b[_0x19ec53],_0x44d566(_0x19ec53),_0x483dcc['reject']);
return _0x483dcc['promise']();

}
});
var _0x54e954=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x347245['Deferred']['exceptionHook']=function(_0x533dc0,_0x548d6c){
_0x428938['console']&&_0x428938['console']['warn']&&_0x533dc0&&_0x54e954['test'](_0x533dc0['name'])&&_0x428938['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x533dc0['message'],_0x533dc0['stack'],_0x548d6c);

},_0x347245['readyException']=function(_0x3da272){
_0x428938['setTimeout'](function(){
throw _0x3da272;

});

};
var _0x4c7349=_0x347245['Deferred']();
_0x347245['fn']['ready']=function(_0x5414a0){
return _0x4c7349['then'](_0x5414a0)['catch'](function(_0x1b2ffb){
_0x347245['readyException'](_0x1b2ffb);

}),this;

},_0x347245['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2de5f9){
(!0x0===_0x2de5f9?--_0x347245['readyWait']:_0x347245['isReady'])||(_0x347245['isReady']=!0x0,!0x0!==_0x2de5f9&&0x0<--_0x347245['readyWait']||_0x4c7349['resolveWith'](_0x4ce14a,[_0x347245]));

}
}),_0x347245['ready']['then']=_0x4c7349['then'],'complete'===_0x4ce14a['readyState']||'loading'!==_0x4ce14a['readyState']&&!_0x4ce14a['documentElement']['doScroll']?_0x428938['setTimeout'](_0x347245['ready']):(_0x4ce14a['addEventListener']('DOMContentLoaded',_0xa3dc71),_0x428938['addEventListener']('load',_0xa3dc71));
var _0xa9b551=function(_0x4c6e8e,_0x558d12,_0x5cfa05,_0x53dae8,_0x39398e,_0x497281,_0x4f72e3){
var _0x41f9de=0x0,_0x474ab9=_0x4c6e8e['length'],_0x297ef5=null==_0x5cfa05;
if('object'===_0x347245['type'](_0x5cfa05)){
for(_0x41f9de in(_0x39398e=!0x0,_0x5cfa05))_0xa9b551(_0x4c6e8e,_0x558d12,_0x41f9de,_0x5cfa05[_0x41f9de],!0x0,_0x497281,_0x4f72e3);

}else{
if(void 0x0!==_0x53dae8&&(_0x39398e=!0x0,_0x347245['isFunction'](_0x53dae8)||(_0x4f72e3=!0x0),_0x297ef5&&(_0x4f72e3?(_0x558d12['call'](_0x4c6e8e,_0x53dae8),_0x558d12=null):(_0x297ef5=_0x558d12,_0x558d12=function(_0x28b6bb,_0x1f6aa5,_0x23831a){
return _0x297ef5['call'](_0x347245(_0x28b6bb),_0x23831a);

})),_0x558d12)){
for(;
_0x41f9de<_0x474ab9;
_0x41f9de++)_0x558d12(_0x4c6e8e[_0x41f9de],_0x5cfa05,_0x4f72e3?_0x53dae8:_0x53dae8['call'](_0x4c6e8e[_0x41f9de],_0x41f9de,_0x558d12(_0x4c6e8e[_0x41f9de],_0x5cfa05)));

}
}return _0x39398e?_0x4c6e8e:_0x297ef5?_0x558d12['call'](_0x4c6e8e):_0x474ab9?_0x558d12(_0x4c6e8e[0x0],_0x5cfa05):_0x497281;

},_0x1b4f52=function(_0x3a49c3){
return 0x1===_0x3a49c3['nodeType']||0x9===_0x3a49c3['nodeType']||!+_0x3a49c3['nodeType'];

};
_0x224446['uid']=0x1,_0x224446['prototype']={
'cache':function(_0x58831e){
var _0x24d80a=_0x58831e[this['expando']];
return _0x24d80a||(_0x24d80a={

},_0x1b4f52(_0x58831e)&&(_0x58831e['nodeType']?_0x58831e[this['expando']]=_0x24d80a:Object['defineProperty'](_0x58831e,this['expando'],{
'value':_0x24d80a,'configurable':!0x0
}))),_0x24d80a;

},'set':function(_0x19811d,_0x362064,_0x988a99){
var _0x5ab36d;
_0x19811d=this['cache'](_0x19811d);
if('string'==typeof _0x362064)_0x19811d[_0x347245['camelCase'](_0x362064)]=_0x988a99;
else{
for(_0x5ab36d in _0x362064)_0x19811d[_0x347245['camelCase'](_0x5ab36d)]=_0x362064[_0x5ab36d];

}return _0x19811d;

},'get':function(_0xeb5a9f,_0x2cf1a9){
return void 0x0===_0x2cf1a9?this['cache'](_0xeb5a9f):_0xeb5a9f[this['expando']]&&_0xeb5a9f[this['expando']][_0x347245['camelCase'](_0x2cf1a9)];

},'access':function(_0x898ecf,_0x612d8a,_0x377d9e){
return void 0x0===_0x612d8a||_0x612d8a&&'string'==typeof _0x612d8a&&void 0x0===_0x377d9e?this['get'](_0x898ecf,_0x612d8a):(this['set'](_0x898ecf,_0x612d8a,_0x377d9e),void 0x0!==_0x377d9e?_0x377d9e:_0x612d8a);

},'remove':function(_0x523d1d,_0x495781){
var _0x4f471f,_0x5eca70=_0x523d1d[this['expando']];
if(void 0x0!==_0x5eca70){
if(void 0x0!==_0x495781){
Array['isArray'](_0x495781)?_0x495781=_0x495781['map'](_0x347245['camelCase']):(_0x495781=_0x347245['camelCase'](_0x495781),_0x495781=_0x495781 in _0x5eca70?[_0x495781]:_0x495781['match'](_0x3d22ef)||[]);
for(_0x4f471f=_0x495781['length'];
_0x4f471f--;
)delete _0x5eca70[_0x495781[_0x4f471f]];

}(void 0x0===_0x495781||_0x347245['isEmptyObject'](_0x5eca70))&&(_0x523d1d['nodeType']?_0x523d1d[this['expando']]=void 0x0:delete _0x523d1d[this['expando']]);

}
},'hasData':function(_0x35968b){
return _0x35968b=_0x35968b[this['expando']],void 0x0!==_0x35968b&&!_0x347245['isEmptyObject'](_0x35968b);

}
};
var _0x3f6732=new _0x224446(),_0x18bdaf=new _0x224446(),_0xb7bf8c=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x19c674=/[A-Z]/g;
_0x347245['extend']({
'hasData':function(_0x3a04dc){
return _0x18bdaf['hasData'](_0x3a04dc)||_0x3f6732['hasData'](_0x3a04dc);

},'data':function(_0x4f8b9c,_0x2e4bd1,_0xd8476){
return _0x18bdaf['access'](_0x4f8b9c,_0x2e4bd1,_0xd8476);

},'removeData':function(_0x4122c2,_0x125c20){
_0x18bdaf['remove'](_0x4122c2,_0x125c20);

},'_data':function(_0xc3aa15,_0x4343d2,_0x1e2ec4){
return _0x3f6732['access'](_0xc3aa15,_0x4343d2,_0x1e2ec4);

},'_removeData':function(_0x4ce3d7,_0x470a5b){
_0x3f6732['remove'](_0x4ce3d7,_0x470a5b);

}
}),_0x347245['fn']['extend']({
'data':function(_0x50f5c0,_0x4550a7){
var _0x25eacc,_0x5d02fe,_0x1fec02,_0x1ec103=this[0x0],_0x21369b=_0x1ec103&&_0x1ec103['attributes'];
if(void 0x0===_0x50f5c0){
if(this['length']&&(_0x1fec02=_0x18bdaf['get'](_0x1ec103),0x1===_0x1ec103['nodeType']&&!_0x3f6732['get'](_0x1ec103,'hasDataAttrs'))){
for(_0x25eacc=_0x21369b['length'];
_0x25eacc--;
)_0x21369b[_0x25eacc]&&(_0x5d02fe=_0x21369b[_0x25eacc]['name'],0x0===_0x5d02fe['indexOf']('data-')&&(_0x5d02fe=_0x347245['camelCase'](_0x5d02fe['slice'](0x5)),_0x56736c(_0x1ec103,_0x5d02fe,_0x1fec02[_0x5d02fe])));
_0x3f6732['set'](_0x1ec103,'hasDataAttrs',!0x0);

}return _0x1fec02;

}return'object'==typeof _0x50f5c0?this['each'](function(){
_0x18bdaf['set'](this,_0x50f5c0);

}):_0xa9b551(this,function(_0x877b09){
var _0x117887;
if(_0x1ec103&&void 0x0===_0x877b09){
if((_0x117887=_0x18bdaf['get'](_0x1ec103,_0x50f5c0),void 0x0!==_0x117887)||(_0x117887=_0x56736c(_0x1ec103,_0x50f5c0),void 0x0!==_0x117887))return _0x117887;

}else this['each'](function(){
_0x18bdaf['set'](this,_0x50f5c0,_0x877b09);

});

},null,_0x4550a7,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1d0482){
return this['each'](function(){
_0x18bdaf['remove'](this,_0x1d0482);

});

}
}),_0x347245['extend']({
'queue':function(_0x1b0fae,_0x367fc6,_0x1aade0){
var _0xdb69d1;
if(_0x1b0fae)return _0x367fc6=(_0x367fc6||'fx')+'queue',_0xdb69d1=_0x3f6732['get'](_0x1b0fae,_0x367fc6),_0x1aade0&&(!_0xdb69d1||Array['isArray'](_0x1aade0)?_0xdb69d1=_0x3f6732['access'](_0x1b0fae,_0x367fc6,_0x347245['makeArray'](_0x1aade0)):_0xdb69d1['push'](_0x1aade0)),_0xdb69d1||[];

},'dequeue':function(_0x233f0a,_0x1a5f63){
_0x1a5f63=_0x1a5f63||'fx';
var _0x33f176=_0x347245['queue'](_0x233f0a,_0x1a5f63),_0x119cd8=_0x33f176['length'],_0x43ee9e=_0x33f176['shift'](),_0xdd3845=_0x347245['_queueHooks'](_0x233f0a,_0x1a5f63),_0x495c68=function(){
_0x347245['dequeue'](_0x233f0a,_0x1a5f63);

};
'inprogress'===_0x43ee9e&&(_0x43ee9e=_0x33f176['shift'](),_0x119cd8--),_0x43ee9e&&('fx'===_0x1a5f63&&_0x33f176['unshift']('inprogress'),delete _0xdd3845['stop'],_0x43ee9e['call'](_0x233f0a,_0x495c68,_0xdd3845)),!_0x119cd8&&_0xdd3845&&_0xdd3845['empty']['fire']();

},'_queueHooks':function(_0x24a814,_0x255e08){
var _0x5d0051=_0x255e08+'queueHooks';
return _0x3f6732['get'](_0x24a814,_0x5d0051)||_0x3f6732['access'](_0x24a814,_0x5d0051,{
'empty':_0x347245['Callbacks']('once\x20memory')['add'](function(){
_0x3f6732['remove'](_0x24a814,[_0x255e08+'queue',_0x5d0051]);

})
});

}
}),_0x347245['fn']['extend']({
'queue':function(_0x3544b3,_0xc2baa3){
var _0x2a12dc=0x2;
return'string'!=typeof _0x3544b3&&(_0xc2baa3=_0x3544b3,_0x3544b3='fx',_0x2a12dc--),arguments['length']<_0x2a12dc?_0x347245['queue'](this[0x0],_0x3544b3):void 0x0===_0xc2baa3?this:this['each'](function(){
var _0x1927bb=_0x347245['queue'](this,_0x3544b3,_0xc2baa3);
_0x347245['_queueHooks'](this,_0x3544b3),'fx'===_0x3544b3&&'inprogress'!==_0x1927bb[0x0]&&_0x347245['dequeue'](this,_0x3544b3);

});

},'dequeue':function(_0x2e4f85){
return this['each'](function(){
_0x347245['dequeue'](this,_0x2e4f85);

});

},'clearQueue':function(_0x5ec8c1){
return this['queue'](_0x5ec8c1||'fx',[]);

},'promise':function(_0x36dc91,_0x25a4c9){
var _0x35111c,_0x389bd4=0x1,_0x289dfe=_0x347245['Deferred'](),_0x4268cd=this,_0x4c966b=this['length'],_0x571780=function(){
--_0x389bd4||_0x289dfe['resolveWith'](_0x4268cd,[_0x4268cd]);

};
'string'!=typeof _0x36dc91&&(_0x25a4c9=_0x36dc91,_0x36dc91=void 0x0);
for(_0x36dc91=_0x36dc91||'fx';
_0x4c966b--;
)(_0x35111c=_0x3f6732['get'](_0x4268cd[_0x4c966b],_0x36dc91+'queueHooks'))&&_0x35111c['empty']&&(_0x389bd4++,_0x35111c['empty']['add'](_0x571780));
return _0x571780(),_0x289dfe['promise'](_0x25a4c9);

}
});
var _0xcbd346=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x2a40d0=RegExp('^(?:([+-])=|)('+_0xcbd346+')([a-z%]*)$','i'),_0x4379a2=['Top','Right','Bottom','Left'],_0x583a53=function(_0x3d084a,_0x323df5){
return _0x3d084a=_0x323df5||_0x3d084a,'none'===_0x3d084a['style']['display']||''===_0x3d084a['style']['display']&&_0x347245['contains'](_0x3d084a['ownerDocument'],_0x3d084a)&&'none'===_0x347245['css'](_0x3d084a,'display');

},_0x2b39bf=function(_0x3bd463,_0xd19ad5,_0x34c598,_0x4e2fa5){
var _0x101827,_0x56db20={

};
for(_0x101827 in _0xd19ad5)_0x56db20[_0x101827]=_0x3bd463['style'][_0x101827],_0x3bd463['style'][_0x101827]=_0xd19ad5[_0x101827];
_0x34c598=_0x34c598['apply'](_0x3bd463,_0x4e2fa5||[]);
for(_0x101827 in _0xd19ad5)_0x3bd463['style'][_0x101827]=_0x56db20[_0x101827];
return _0x34c598;

},_0x3f5792={

};
_0x347245['fn']['extend']({
'show':function(){
return _0xec847d(this,!0x0);

},'hide':function(){
return _0xec847d(this);

},'toggle':function(_0x40dab0){
return'boolean'==typeof _0x40dab0?_0x40dab0?this['show']():this['hide']():this['each'](function(){
_0x583a53(this)?_0x347245(this)['show']():_0x347245(this)['hide']();

});

}
});
var _0x20ec00=/^(?:checkbox|radio)$/i,_0x224ff0=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x277e71=/^$|\/(?:java|ecma)script/i,_0x3a7675={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x3a7675['optgroup']=_0x3a7675['option'],_0x3a7675['tbody']=_0x3a7675['tfoot']=_0x3a7675['colgroup']=_0x3a7675['caption']=_0x3a7675['thead'],_0x3a7675['th']=_0x3a7675['td'];
var _0x2e0c34=/<|&#?\w+;
/,_0x1dab34=_0x4ce14a['createDocumentFragment']()['appendChild'](_0x4ce14a['createElement']('div')),_0x10b593=_0x4ce14a['createElement']('input');
_0x10b593['setAttribute']('type','radio'),_0x10b593['setAttribute']('checked','checked'),_0x10b593['setAttribute']('name','t'),_0x1dab34['appendChild'](_0x10b593),_0x3b9ed8['checkClone']=_0x1dab34['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x1dab34['innerHTML']='<textarea>x</textarea>',_0x3b9ed8['noCloneChecked']=!!_0x1dab34['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x35ac68=_0x4ce14a['documentElement'],_0x256b98=/^key/,_0x28bc80=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x3753f3=/^([^.]*)(?:\.(.+)|)/;
_0x347245['event']={
'global':{

},'add':function(_0xe1adb,_0x3dd831,_0x27dfab,_0x1927cc,_0x5870b3){
var _0x874b05,_0x22239c,_0x114b0e,_0x11cfe6,_0x37b832,_0x1c08ef,_0x659686,_0x2a5a86,_0x4660a5,_0x39a0b9;
if(_0x37b832=_0x3f6732['get'](_0xe1adb)){
_0x27dfab['handler']&&(_0x874b05=_0x27dfab,_0x27dfab=_0x874b05['handler'],_0x5870b3=_0x874b05['selector']),_0x5870b3&&_0x347245['find']['matchesSelector'](_0x35ac68,_0x5870b3),_0x27dfab['guid']||(_0x27dfab['guid']=_0x347245['guid']++),(_0x11cfe6=_0x37b832['events'])||(_0x11cfe6=_0x37b832['events']={

}),(_0x22239c=_0x37b832['handle'])||(_0x22239c=_0x37b832['handle']=function(_0x5013fa){
return'undefined'!=typeof _0x347245&&_0x347245['event']['triggered']!==_0x5013fa['type']?_0x347245['event']['dispatch']['apply'](_0xe1adb,arguments):void 0x0;

}),_0x3dd831=(_0x3dd831||'')['match'](_0x3d22ef)||[''];
for(_0x37b832=_0x3dd831['length'];
_0x37b832--;
)_0x114b0e=_0x3753f3['exec'](_0x3dd831[_0x37b832])||[],_0x4660a5=_0x39a0b9=_0x114b0e[0x1],_0x114b0e=(_0x114b0e[0x2]||'')['split']('.')['sort'](),_0x4660a5&&(_0x659686=_0x347245['event']['special'][_0x4660a5]||{

},_0x4660a5=(_0x5870b3?_0x659686['delegateType']:_0x659686['bindType'])||_0x4660a5,_0x659686=_0x347245['event']['special'][_0x4660a5]||{

},_0x1c08ef=_0x347245['extend']({
'type':_0x4660a5,'origType':_0x39a0b9,'data':_0x1927cc,'handler':_0x27dfab,'guid':_0x27dfab['guid'],'selector':_0x5870b3,'needsContext':_0x5870b3&&_0x347245['expr']['match']['needsContext']['test'](_0x5870b3),'namespace':_0x114b0e['join']('.')
},_0x874b05),(_0x2a5a86=_0x11cfe6[_0x4660a5])||(_0x2a5a86=_0x11cfe6[_0x4660a5]=[],_0x2a5a86['delegateCount']=0x0,_0x659686['setup']&&!0x1!==_0x659686['setup']['call'](_0xe1adb,_0x1927cc,_0x114b0e,_0x22239c)||_0xe1adb['addEventListener']&&_0xe1adb['addEventListener'](_0x4660a5,_0x22239c)),_0x659686['add']&&(_0x659686['add']['call'](_0xe1adb,_0x1c08ef),_0x1c08ef['handler']['guid']||(_0x1c08ef['handler']['guid']=_0x27dfab['guid'])),_0x5870b3?_0x2a5a86['splice'](_0x2a5a86['delegateCount']++,0x0,_0x1c08ef):_0x2a5a86['push'](_0x1c08ef),_0x347245['event']['global'][_0x4660a5]=!0x0);

}
},'remove':function(_0x269c1c,_0x4c3044,_0x178c54,_0x3f1580,_0x147dfc){
var _0x50c1cb,_0x37c751,_0x22ecea,_0x5293fd,_0x15b572,_0x18d924,_0x39f290,_0x45c11a,_0x1ff30d,_0x4210fe,_0x38ef83,_0x4d836e=_0x3f6732['hasData'](_0x269c1c)&&_0x3f6732['get'](_0x269c1c);
if(_0x4d836e&&(_0x5293fd=_0x4d836e['events'])){
_0x4c3044=(_0x4c3044||'')['match'](_0x3d22ef)||[''];
for(_0x15b572=_0x4c3044['length'];
_0x15b572--;
)if(_0x22ecea=_0x3753f3['exec'](_0x4c3044[_0x15b572])||[],_0x1ff30d=_0x38ef83=_0x22ecea[0x1],_0x4210fe=(_0x22ecea[0x2]||'')['split']('.')['sort'](),_0x1ff30d){
_0x39f290=_0x347245['event']['special'][_0x1ff30d]||{

},_0x1ff30d=(_0x3f1580?_0x39f290['delegateType']:_0x39f290['bindType'])||_0x1ff30d,_0x45c11a=_0x5293fd[_0x1ff30d]||[],_0x22ecea=_0x22ecea[0x2]&&RegExp('(^|\x5c.)'+_0x4210fe['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x37c751=_0x50c1cb=_0x45c11a['length'];
_0x50c1cb--;
)_0x18d924=_0x45c11a[_0x50c1cb],!_0x147dfc&&_0x38ef83!==_0x18d924['origType']||_0x178c54&&_0x178c54['guid']!==_0x18d924['guid']||_0x22ecea&&!_0x22ecea['test'](_0x18d924['namespace'])||_0x3f1580&&_0x3f1580!==_0x18d924['selector']&&('**'!==_0x3f1580||!_0x18d924['selector'])||(_0x45c11a['splice'](_0x50c1cb,0x1),_0x18d924['selector']&&_0x45c11a['delegateCount']--,_0x39f290['remove']&&_0x39f290['remove']['call'](_0x269c1c,_0x18d924));
_0x37c751&&!_0x45c11a['length']&&(_0x39f290['teardown']&&!0x1!==_0x39f290['teardown']['call'](_0x269c1c,_0x4210fe,_0x4d836e['handle'])||_0x347245['removeEvent'](_0x269c1c,_0x1ff30d,_0x4d836e['handle']),delete _0x5293fd[_0x1ff30d]);

}else{
for(_0x1ff30d in _0x5293fd)_0x347245['event']['remove'](_0x269c1c,_0x1ff30d+_0x4c3044[_0x15b572],_0x178c54,_0x3f1580,!0x0);

}_0x347245['isEmptyObject'](_0x5293fd)&&_0x3f6732['remove'](_0x269c1c,'handle\x20events');

}
},'dispatch':function(_0x292e2f){
var _0x18eb58=_0x347245['event']['fix'](_0x292e2f),_0x47f90f,_0x4c3476,_0x369cf6,_0x416dfd,_0x4809dd,_0x117bd6,_0x2103da=Array(arguments['length']);
_0x4c3476=(_0x3f6732['get'](this,'events')||{

})[_0x18eb58['type']]||[];
var _0x120e39=_0x347245['event']['special'][_0x18eb58['type']]||{

};
_0x2103da[0x0]=_0x18eb58;
for(_0x47f90f=0x1;
_0x47f90f<arguments['length'];
_0x47f90f++)_0x2103da[_0x47f90f]=arguments[_0x47f90f];
if(_0x18eb58['delegateTarget']=this,!_0x120e39['preDispatch']||!0x1!==_0x120e39['preDispatch']['call'](this,_0x18eb58)){
_0x117bd6=_0x347245['event']['handlers']['call'](this,_0x18eb58,_0x4c3476);
for(_0x47f90f=0x0;
(_0x416dfd=_0x117bd6[_0x47f90f++])&&!_0x18eb58['isPropagationStopped']();
){
_0x18eb58['currentTarget']=_0x416dfd['elem'];
for(_0x4c3476=0x0;
(_0x4809dd=_0x416dfd['handlers'][_0x4c3476++])&&!_0x18eb58['isImmediatePropagationStopped']();
)_0x18eb58['rnamespace']&&!_0x18eb58['rnamespace']['test'](_0x4809dd['namespace'])||(_0x18eb58['handleObj']=_0x4809dd,_0x18eb58['data']=_0x4809dd['data'],_0x369cf6=((_0x347245['event']['special'][_0x4809dd['origType']]||{

})['handle']||_0x4809dd['handler'])['apply'](_0x416dfd['elem'],_0x2103da),void 0x0!==_0x369cf6&&!0x1===(_0x18eb58['result']=_0x369cf6)&&(_0x18eb58['preventDefault'](),_0x18eb58['stopPropagation']()));

}return _0x120e39['postDispatch']&&_0x120e39['postDispatch']['call'](this,_0x18eb58),_0x18eb58['result'];

}
},'handlers':function(_0x44134a,_0x144384){
var _0x4e60b9,_0xd9c2df,_0x29cdd9,_0x46f172,_0xfc88ad,_0x67efe5=[],_0x4b662e=_0x144384['delegateCount'],_0x4be45a=_0x44134a['target'];
if(_0x4b662e&&_0x4be45a['nodeType']&&!('click'===_0x44134a['type']&&0x1<=_0x44134a['button'])){
for(;
_0x4be45a!==this;
_0x4be45a=_0x4be45a['parentNode']||this)if(0x1===_0x4be45a['nodeType']&&('click'!==_0x44134a['type']||!0x0!==_0x4be45a['disabled'])){
_0x46f172=[],_0xfc88ad={

};
for(_0x4e60b9=0x0;
_0x4e60b9<_0x4b662e;
_0x4e60b9++)_0xd9c2df=_0x144384[_0x4e60b9],_0x29cdd9=_0xd9c2df['selector']+'\x20',void 0x0===_0xfc88ad[_0x29cdd9]&&(_0xfc88ad[_0x29cdd9]=_0xd9c2df['needsContext']?-0x1<_0x347245(_0x29cdd9,this)['index'](_0x4be45a):_0x347245['find'](_0x29cdd9,this,null,[_0x4be45a])['length']),_0xfc88ad[_0x29cdd9]&&_0x46f172['push'](_0xd9c2df);
_0x46f172['length']&&_0x67efe5['push']({
'elem':_0x4be45a,'handlers':_0x46f172
});

}
}return _0x4be45a=this,_0x4b662e<_0x144384['length']&&_0x67efe5['push']({
'elem':_0x4be45a,'handlers':_0x144384['slice'](_0x4b662e)
}),_0x67efe5;

},'addProp':function(_0x286479,_0x2f7c35){
Object['defineProperty'](_0x347245['Event']['prototype'],_0x286479,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x347245['isFunction'](_0x2f7c35)?function(){
if(this['originalEvent'])return _0x2f7c35(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x286479];

},'set':function(_0x30094){
Object['defineProperty'](this,_0x286479,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x30094
});

}
});

},'fix':function(_0x45e15f){
return _0x45e15f[_0x347245['expando']]?_0x45e15f:new _0x347245['Event'](_0x45e15f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x56954c()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x56954c()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x39f823(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4a85c2){
return _0x39f823(_0x4a85c2['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x15cad0){
void 0x0!==_0x15cad0['result']&&_0x15cad0['originalEvent']&&(_0x15cad0['originalEvent']['returnValue']=_0x15cad0['result']);

}
}
}
},_0x347245['removeEvent']=function(_0x5be4b8,_0x20f2df,_0x4bf36b){
_0x5be4b8['removeEventListener']&&_0x5be4b8['removeEventListener'](_0x20f2df,_0x4bf36b);

},_0x347245['Event']=function(_0x174fc7,_0x5ca707){
return this instanceof _0x347245['Event']?(_0x174fc7&&_0x174fc7['type']?(this['originalEvent']=_0x174fc7,this['type']=_0x174fc7['type'],this['isDefaultPrevented']=_0x174fc7['defaultPrevented']||void 0x0===_0x174fc7['defaultPrevented']&&!0x1===_0x174fc7['returnValue']?_0x401e23:_0x4e8f4c,this['target']=_0x174fc7['target']&&0x3===_0x174fc7['target']['nodeType']?_0x174fc7['target']['parentNode']:_0x174fc7['target'],this['currentTarget']=_0x174fc7['currentTarget'],this['relatedTarget']=_0x174fc7['relatedTarget']):this['type']=_0x174fc7,_0x5ca707&&_0x347245['extend'](this,_0x5ca707),this['timeStamp']=_0x174fc7&&_0x174fc7['timeStamp']||_0x347245['now'](),void(this[_0x347245['expando']]=!0x0)):new _0x347245['Event'](_0x174fc7,_0x5ca707);

},_0x347245['Event']['prototype']={
'constructor':_0x347245['Event'],'isDefaultPrevented':_0x4e8f4c,'isPropagationStopped':_0x4e8f4c,'isImmediatePropagationStopped':_0x4e8f4c,'isSimulated':!0x1,'preventDefault':function(){
var _0x2eeb8c=this['originalEvent'];
this['isDefaultPrevented']=_0x401e23,_0x2eeb8c&&!this['isSimulated']&&_0x2eeb8c['preventDefault']();

},'stopPropagation':function(){
var _0x44d863=this['originalEvent'];
this['isPropagationStopped']=_0x401e23,_0x44d863&&!this['isSimulated']&&_0x44d863['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x410032=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x401e23,_0x410032&&!this['isSimulated']&&_0x410032['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x347245['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2338c4){
var _0x1079a1=_0x2338c4['button'];
return null==_0x2338c4['which']&&_0x256b98['test'](_0x2338c4['type'])?null!=_0x2338c4['charCode']?_0x2338c4['charCode']:_0x2338c4['keyCode']:!_0x2338c4['which']&&void 0x0!==_0x1079a1&&_0x28bc80['test'](_0x2338c4['type'])?0x1&_0x1079a1?0x1:0x2&_0x1079a1?0x3:0x4&_0x1079a1?0x2:0x0:_0x2338c4['which'];

}
},_0x347245['event']['addProp']),_0x347245['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x4b17c0,_0x3d18a0){
_0x347245['event']['special'][_0x4b17c0]={
'delegateType':_0x3d18a0,'bindType':_0x3d18a0,'handle':function(_0x21e521){
var _0x52933a,_0x4593d9=_0x21e521['relatedTarget'],_0x552691=_0x21e521['handleObj'];
return _0x4593d9&&(_0x4593d9===this||_0x347245['contains'](this,_0x4593d9))||(_0x21e521['type']=_0x552691['origType'],_0x52933a=_0x552691['handler']['apply'](this,arguments),_0x21e521['type']=_0x3d18a0),_0x52933a;

}
};

}),_0x347245['fn']['extend']({
'on':function(_0x29895b,_0x434b61,_0x2beee0,_0x4436c5){
return _0x5e6d6a(this,_0x29895b,_0x434b61,_0x2beee0,_0x4436c5);

},'one':function(_0x3772f5,_0x462ba7,_0x2de048,_0x5e626b){
return _0x5e6d6a(this,_0x3772f5,_0x462ba7,_0x2de048,_0x5e626b,0x1);

},'off':function(_0x4adec2,_0x41f656,_0x4b34de){
var _0x2eae9a,_0x129619;
if(_0x4adec2&&_0x4adec2['preventDefault']&&_0x4adec2['handleObj'])return _0x2eae9a=_0x4adec2['handleObj'],_0x347245(_0x4adec2['delegateTarget'])['off'](_0x2eae9a['namespace']?_0x2eae9a['origType']+'.'+_0x2eae9a['namespace']:_0x2eae9a['origType'],_0x2eae9a['selector'],_0x2eae9a['handler']),this;
if('object'==typeof _0x4adec2){
for(_0x129619 in _0x4adec2)this['off'](_0x129619,_0x41f656,_0x4adec2[_0x129619]);
return this;

}return!0x1!==_0x41f656&&'function'!=typeof _0x41f656||(_0x4b34de=_0x41f656,_0x41f656=void 0x0),!0x1===_0x4b34de&&(_0x4b34de=_0x4e8f4c),this['each'](function(){
_0x347245['event']['remove'](this,_0x4adec2,_0x4b34de,_0x41f656);

});

}
});
var _0x1df974=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x5ce381=/<script|<style|<link/i,_0xd84ce0=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x14d328=/^true\/(.*)/,_0x347bb4=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x347245['extend']({
'htmlPrefilter':function(_0x151ca6){
return _0x151ca6['replace'](_0x1df974,'<$1></$2>');

},'clone':function(_0x51824f,_0x4561c2,_0x2c6925){
var _0x468596,_0x16cebf,_0x10404e,_0x5b56f3,_0x3ff9cb=_0x51824f['cloneNode'](!0x0),_0x399861=_0x347245['contains'](_0x51824f['ownerDocument'],_0x51824f);
if(!_0x3b9ed8['noCloneChecked']&&!(0x1!==_0x51824f['nodeType']&&0xb!==_0x51824f['nodeType']||_0x347245['isXMLDoc'](_0x51824f))){
_0x5b56f3=_0x8416b5(_0x3ff9cb),_0x10404e=_0x8416b5(_0x51824f),_0x468596=0x0;
for(_0x16cebf=_0x10404e['length'];
_0x468596<_0x16cebf;
_0x468596++){
var _0x43e3fe=_0x10404e[_0x468596],_0x5d2aa3=_0x5b56f3[_0x468596],_0x2633cf=_0x5d2aa3['nodeName']['toLowerCase']();
'input'===_0x2633cf&&_0x20ec00['test'](_0x43e3fe['type'])?_0x5d2aa3['checked']=_0x43e3fe['checked']:'input'!==_0x2633cf&&'textarea'!==_0x2633cf||(_0x5d2aa3['defaultValue']=_0x43e3fe['defaultValue']);

}
}if(_0x4561c2){
if(_0x2c6925){
_0x10404e=_0x10404e||_0x8416b5(_0x51824f),_0x5b56f3=_0x5b56f3||_0x8416b5(_0x3ff9cb),_0x468596=0x0;
for(_0x16cebf=_0x10404e['length'];
_0x468596<_0x16cebf;
_0x468596++)_0x6ccc5(_0x10404e[_0x468596],_0x5b56f3[_0x468596]);

}else _0x6ccc5(_0x51824f,_0x3ff9cb);

}return _0x5b56f3=_0x8416b5(_0x3ff9cb,'script'),0x0<_0x5b56f3['length']&&_0x3688bf(_0x5b56f3,!_0x399861&&_0x8416b5(_0x51824f,'script')),_0x3ff9cb;

},'cleanData':function(_0x228c92){
for(var _0x200ac1,_0x5f37e6,_0x42fa14,_0x2b9665=_0x347245['event']['special'],_0x1369d5=0x0;
void 0x0!==(_0x5f37e6=_0x228c92[_0x1369d5]);
_0x1369d5++)if(_0x1b4f52(_0x5f37e6)){
if(_0x200ac1=_0x5f37e6[_0x3f6732['expando']]){
if(_0x200ac1['events']){
for(_0x42fa14 in _0x200ac1['events'])_0x2b9665[_0x42fa14]?_0x347245['event']['remove'](_0x5f37e6,_0x42fa14):_0x347245['removeEvent'](_0x5f37e6,_0x42fa14,_0x200ac1['handle']);

}_0x5f37e6[_0x3f6732['expando']]=void 0x0;

}_0x5f37e6[_0x18bdaf['expando']]&&(_0x5f37e6[_0x18bdaf['expando']]=void 0x0);

}
}
}),_0x347245['fn']['extend']({
'detach':function(_0x592f7a){
return _0x222b9d(this,_0x592f7a,!0x0);

},'remove':function(_0x366aca){
return _0x222b9d(this,_0x366aca);

},'text':function(_0x22aece){
return _0xa9b551(this,function(_0xad96bc){
return void 0x0===_0xad96bc?_0x347245['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0xad96bc);

});

},null,_0x22aece,arguments['length']);

},'append':function(){
return _0x3626a7(this,arguments,function(_0x36a17c){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x464b74(this,_0x36a17c)['appendChild'](_0x36a17c);

});

},'prepend':function(){
return _0x3626a7(this,arguments,function(_0x527a10){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3f4af0=_0x464b74(this,_0x527a10);
_0x3f4af0['insertBefore'](_0x527a10,_0x3f4af0['firstChild']);

}
});

},'before':function(){
return _0x3626a7(this,arguments,function(_0x5b9c02){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5b9c02,this);

});

},'after':function(){
return _0x3626a7(this,arguments,function(_0x34590c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x34590c,this['nextSibling']);

});

},'empty':function(){
for(var _0x44beef,_0x1a1ae0=0x0;
null!=(_0x44beef=this[_0x1a1ae0]);
_0x1a1ae0++)0x1===_0x44beef['nodeType']&&(_0x347245['cleanData'](_0x8416b5(_0x44beef,!0x1)),_0x44beef['textContent']='');
return this;

},'clone':function(_0x16eb80,_0x4dddfc){
return _0x16eb80=null!=_0x16eb80&&_0x16eb80,_0x4dddfc=null==_0x4dddfc?_0x16eb80:_0x4dddfc,this['map'](function(){
return _0x347245['clone'](this,_0x16eb80,_0x4dddfc);

});

},'html':function(_0x6e15f9){
return _0xa9b551(this,function(_0x3b8c5a){
var _0x59c9d6=this[0x0]||{

},_0x82f2bd=0x0,_0xb2c3de=this['length'];
if(void 0x0===_0x3b8c5a&&0x1===_0x59c9d6['nodeType'])return _0x59c9d6['innerHTML'];
if('string'==typeof _0x3b8c5a&&!_0x5ce381['test'](_0x3b8c5a)&&!_0x3a7675[(_0x224ff0['exec'](_0x3b8c5a)||['',''])[0x1]['toLowerCase']()]){
_0x3b8c5a=_0x347245['htmlPrefilter'](_0x3b8c5a);
try{
for(;
_0x82f2bd<_0xb2c3de;
_0x82f2bd++)_0x59c9d6=this[_0x82f2bd]||{

},0x1===_0x59c9d6['nodeType']&&(_0x347245['cleanData'](_0x8416b5(_0x59c9d6,!0x1)),_0x59c9d6['innerHTML']=_0x3b8c5a);
_0x59c9d6=0x0;

}catch(_0x134397){

}
}_0x59c9d6&&this['empty']()['append'](_0x3b8c5a);

},null,_0x6e15f9,arguments['length']);

},'replaceWith':function(){
var _0x11ce95=[];
return _0x3626a7(this,arguments,function(_0x1fe29d){
var _0x151bbf=this['parentNode'];
0x0>_0x347245['inArray'](this,_0x11ce95)&&(_0x347245['cleanData'](_0x8416b5(this)),_0x151bbf&&_0x151bbf['replaceChild'](_0x1fe29d,this));

},_0x11ce95);

}
}),_0x347245['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x353a52,_0x110864){
_0x347245['fn'][_0x353a52]=function(_0x4e7003){
for(var _0x3a136c=[],_0x370b54=_0x347245(_0x4e7003),_0x503ec6=_0x370b54['length']-0x1,_0x45159e=0x0;
_0x45159e<=_0x503ec6;
_0x45159e++)_0x4e7003=_0x45159e===_0x503ec6?this:this['clone'](!0x0),_0x347245(_0x370b54[_0x45159e])[_0x110864](_0x4e7003),_0x358bbe['apply'](_0x3a136c,_0x4e7003['get']());
return this['pushStack'](_0x3a136c);

};

});
var _0x545b5f=/^margin/,_0x58cd26=RegExp('^('+_0xcbd346+')(?!px)[a-z%]+$','i'),_0xe0a85a=function(_0x4fa90e){
var _0x32d7a3=_0x4fa90e['ownerDocument']['defaultView'];
return _0x32d7a3&&_0x32d7a3['opener']||(_0x32d7a3=_0x428938),_0x32d7a3['getComputedStyle'](_0x4fa90e);

},_0x2d18e4=function(){
if(_0x28ef0b){
_0x28ef0b['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x28ef0b['innerHTML']='',_0x35ac68['appendChild'](_0xaa9171);
var _0x46e7cb=_0x428938['getComputedStyle'](_0x28ef0b);
_0x38cf49='1%'!==_0x46e7cb['top'],_0x1df922='2px'===_0x46e7cb['marginLeft'],_0x37928e='4px'===_0x46e7cb['width'],_0x28ef0b['style']['marginRight']='50%',_0x8ff77='4px'===_0x46e7cb['marginRight'],_0x35ac68['removeChild'](_0xaa9171),_0x28ef0b=null;

}
},_0x38cf49,_0x37928e,_0x8ff77,_0x1df922,_0xaa9171=_0x4ce14a['createElement']('div'),_0x28ef0b=_0x4ce14a['createElement']('div');
_0x28ef0b['style']&&(_0x28ef0b['style']['backgroundClip']='content-box',_0x28ef0b['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3b9ed8['clearCloneStyle']='content-box'===_0x28ef0b['style']['backgroundClip'],_0xaa9171['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xaa9171['appendChild'](_0x28ef0b),_0x347245['extend'](_0x3b9ed8,{
'pixelPosition':function(){
return _0x2d18e4(),_0x38cf49;

},'boxSizingReliable':function(){
return _0x2d18e4(),_0x37928e;

},'pixelMarginRight':function(){
return _0x2d18e4(),_0x8ff77;

},'reliableMarginLeft':function(){
return _0x2d18e4(),_0x1df922;

}
})),!0x0;
var _0x158560=/^(none|table(?!-c[ea]).+)/,_0xb4891e=/^--/,_0x370905={
'position':'absolute','visibility':'hidden','display':'block'
},_0x30a6e9={
'letterSpacing':'0','fontWeight':'400'
},_0x12caac=['Webkit','Moz','ms'],_0x4a2a47=_0x4ce14a['createElement']('div')['style'];
_0x347245['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x112c2f,_0x5b8fba){
if(_0x5b8fba){
var _0x4e8eb2=_0x5bfd18(_0x112c2f,'opacity');
return''===_0x4e8eb2?'1':_0x4e8eb2;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0xce2efd,_0x415f5b,_0x5d61bf,_0xaeef3a){
if(_0xce2efd&&0x3!==_0xce2efd['nodeType']&&0x8!==_0xce2efd['nodeType']&&_0xce2efd['style']){
var _0x416d22,_0x425e82,_0x3a8279,_0x21c717=_0x347245['camelCase'](_0x415f5b),_0x5ec4e5=_0xb4891e['test'](_0x415f5b),_0x245b62=_0xce2efd['style'];
return _0x5ec4e5||(_0x415f5b=_0x3e71b6(_0x21c717)),_0x3a8279=_0x347245['cssHooks'][_0x415f5b]||_0x347245['cssHooks'][_0x21c717],void 0x0===_0x5d61bf?_0x3a8279&&'get'in _0x3a8279&&void 0x0!==(_0x416d22=_0x3a8279['get'](_0xce2efd,!0x1,_0xaeef3a))?_0x416d22:_0x245b62[_0x415f5b]:(_0x425e82=typeof _0x5d61bf,'string'===_0x425e82&&(_0x416d22=_0x2a40d0['exec'](_0x5d61bf))&&_0x416d22[0x1]&&(_0x5d61bf=_0x213f58(_0xce2efd,_0x415f5b,_0x416d22),_0x425e82='number'),null!=_0x5d61bf&&_0x5d61bf===_0x5d61bf&&('number'===_0x425e82&&(_0x5d61bf+=_0x416d22&&_0x416d22[0x3]||(_0x347245['cssNumber'][_0x21c717]?'':'px')),_0x3b9ed8['clearCloneStyle']||''!==_0x5d61bf||0x0!==_0x415f5b['indexOf']('background')||(_0x245b62[_0x415f5b]='inherit'),_0x3a8279&&'set'in _0x3a8279&&void 0x0===(_0x5d61bf=_0x3a8279['set'](_0xce2efd,_0x5d61bf,_0xaeef3a))||(_0x5ec4e5?_0x245b62['setProperty'](_0x415f5b,_0x5d61bf):_0x245b62[_0x415f5b]=_0x5d61bf)),void 0x0);

}
},'css':function(_0x4612ec,_0x544f9c,_0xd4fab7,_0xefff7b){
var _0xee205f,_0x38ec3a,_0x196f3f,_0x3e2810=_0x347245['camelCase'](_0x544f9c);
return _0xb4891e['test'](_0x544f9c)||(_0x544f9c=_0x3e71b6(_0x3e2810)),_0x196f3f=_0x347245['cssHooks'][_0x544f9c]||_0x347245['cssHooks'][_0x3e2810],_0x196f3f&&'get'in _0x196f3f&&(_0xee205f=_0x196f3f['get'](_0x4612ec,!0x0,_0xd4fab7)),void 0x0===_0xee205f&&(_0xee205f=_0x5bfd18(_0x4612ec,_0x544f9c,_0xefff7b)),'normal'===_0xee205f&&_0x544f9c in _0x30a6e9&&(_0xee205f=_0x30a6e9[_0x544f9c]),''===_0xd4fab7||_0xd4fab7?(_0x38ec3a=parseFloat(_0xee205f),!0x0===_0xd4fab7||isFinite(_0x38ec3a)?_0x38ec3a||0x0:_0xee205f):_0xee205f;

}
}),_0x347245['each'](['height','width'],function(_0x618c12,_0x59b863){
_0x347245['cssHooks'][_0x59b863]={
'get':function(_0x4e5ed7,_0x4cf0dd,_0x2a29ed){
if(_0x4cf0dd)return!_0x158560['test'](_0x347245['css'](_0x4e5ed7,'display'))||_0x4e5ed7['getClientRects']()['length']&&_0x4e5ed7['getBoundingClientRect']()['width']?_0x2ab14f(_0x4e5ed7,_0x59b863,_0x2a29ed):_0x2b39bf(_0x4e5ed7,_0x370905,function(){
return _0x2ab14f(_0x4e5ed7,_0x59b863,_0x2a29ed);

});

},'set':function(_0x32fd18,_0x53b8f2,_0x59a433){
var _0x3e6b20,_0x24a2fc=_0x59a433&&_0xe0a85a(_0x32fd18);
return _0x59a433=_0x59a433&&_0x2bd18a(_0x32fd18,_0x59b863,_0x59a433,'border-box'===_0x347245['css'](_0x32fd18,'boxSizing',!0x1,_0x24a2fc),_0x24a2fc),(_0x59a433&&(_0x3e6b20=_0x2a40d0['exec'](_0x53b8f2))&&'px'!==(_0x3e6b20[0x3]||'px')&&(_0x32fd18['style'][_0x59b863]=_0x53b8f2,_0x53b8f2=_0x347245['css'](_0x32fd18,_0x59b863)),_0x48476a(_0x32fd18,_0x53b8f2,_0x59a433));

}
};

}),_0x347245['cssHooks']['marginLeft']=_0x4e75cb(_0x3b9ed8['reliableMarginLeft'],function(_0x53945e,_0x239b66){
if(_0x239b66)return(parseFloat(_0x5bfd18(_0x53945e,'marginLeft'))||_0x53945e['getBoundingClientRect']()['left']-_0x2b39bf(_0x53945e,{
'marginLeft':0x0
},function(){
return _0x53945e['getBoundingClientRect']()['left'];

}))+'px';

}),_0x347245['each']({
'margin':'','padding':'','border':'Width'
},function(_0x106dcd,_0xbb0058){
_0x347245['cssHooks'][_0x106dcd+_0xbb0058]={
'expand':function(_0x4514d4){
var _0x333e05=0x0,_0xc8a4f={

};
for(_0x4514d4='string'==typeof _0x4514d4?_0x4514d4['split']('\x20'):[_0x4514d4];
0x4>_0x333e05;
_0x333e05++)_0xc8a4f[_0x106dcd+_0x4379a2[_0x333e05]+_0xbb0058]=_0x4514d4[_0x333e05]||_0x4514d4[_0x333e05-0x2]||_0x4514d4[0x0];
return _0xc8a4f;

}
},_0x545b5f['test'](_0x106dcd)||(_0x347245['cssHooks'][_0x106dcd+_0xbb0058]['set']=_0x48476a);

}),_0x347245['fn']['extend']({
'css':function(_0x1035c1,_0x2b2208){
return _0xa9b551(this,function(_0x97165,_0x5bf7bf,_0x11d592){
var _0x3b57cb,_0x2d0b7d={

},_0x1f4c86=0x0;
if(Array['isArray'](_0x5bf7bf)){
_0x11d592=_0xe0a85a(_0x97165);
for(_0x3b57cb=_0x5bf7bf['length'];
_0x1f4c86<_0x3b57cb;
_0x1f4c86++)_0x2d0b7d[_0x5bf7bf[_0x1f4c86]]=_0x347245['css'](_0x97165,_0x5bf7bf[_0x1f4c86],!0x1,_0x11d592);
return _0x2d0b7d;

}return void 0x0!==_0x11d592?_0x347245['style'](_0x97165,_0x5bf7bf,_0x11d592):_0x347245['css'](_0x97165,_0x5bf7bf);

},_0x1035c1,_0x2b2208,0x1<arguments['length']);

}
}),_0x347245['Tween']=_0x4ebefd,_0x4ebefd['prototype']={
'constructor':_0x4ebefd,'init':function(_0xe5fd9d,_0x556754,_0x4b1024,_0x3793df,_0x49132f,_0x38c4a3){
this['elem']=_0xe5fd9d,this['prop']=_0x4b1024,this['easing']=_0x49132f||_0x347245['easing']['_default'],this['options']=_0x556754,this['start']=this['now']=this['cur'](),this['end']=_0x3793df,this['unit']=_0x38c4a3||(_0x347245['cssNumber'][_0x4b1024]?'':'px');

},'cur':function(){
var _0x16faa4=_0x4ebefd['propHooks'][this['prop']];
return _0x16faa4&&_0x16faa4['get']?_0x16faa4['get'](this):_0x4ebefd['propHooks']['_default']['get'](this);

},'run':function(_0x594253){
var _0x2474e4,_0x30ac34=_0x4ebefd['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x2474e4=_0x347245['easing'][this['easing']](_0x594253,this['options']['duration']*_0x594253,0x0,0x1,this['options']['duration']):this['pos']=_0x2474e4=_0x594253,this['now']=(this['end']-this['start'])*_0x2474e4+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x30ac34&&_0x30ac34['set']?_0x30ac34['set'](this):_0x4ebefd['propHooks']['_default']['set'](this),this;

}
},_0x4ebefd['prototype']['init']['prototype']=_0x4ebefd['prototype'],_0x4ebefd['propHooks']={
'_default':{
'get':function(_0x49c3bf){
var _0x979718;
return 0x1!==_0x49c3bf['elem']['nodeType']||null!=_0x49c3bf['elem'][_0x49c3bf['prop']]&&null==_0x49c3bf['elem']['style'][_0x49c3bf['prop']]?_0x49c3bf['elem'][_0x49c3bf['prop']]:(_0x979718=_0x347245['css'](_0x49c3bf['elem'],_0x49c3bf['prop'],''),_0x979718&&'auto'!==_0x979718?_0x979718:0x0);

},'set':function(_0x24d15d){
_0x347245['fx']['step'][_0x24d15d['prop']]?_0x347245['fx']['step'][_0x24d15d['prop']](_0x24d15d):0x1!==_0x24d15d['elem']['nodeType']||null==_0x24d15d['elem']['style'][_0x347245['cssProps'][_0x24d15d['prop']]]&&!_0x347245['cssHooks'][_0x24d15d['prop']]?_0x24d15d['elem'][_0x24d15d['prop']]=_0x24d15d['now']:_0x347245['style'](_0x24d15d['elem'],_0x24d15d['prop'],_0x24d15d['now']+_0x24d15d['unit']);

}
}
},_0x4ebefd['propHooks']['scrollTop']=_0x4ebefd['propHooks']['scrollLeft']={
'set':function(_0xc86846){
_0xc86846['elem']['nodeType']&&_0xc86846['elem']['parentNode']&&(_0xc86846['elem'][_0xc86846['prop']]=_0xc86846['now']);

}
},_0x347245['easing']={
'linear':function(_0x3fc937){
return _0x3fc937;

},'swing':function(_0x5c0215){
return 0.5-Math['cos'](_0x5c0215*Math['PI'])/0x2;

},'_default':'swing'
},_0x347245['fx']=_0x4ebefd['prototype']['init'],_0x347245['fx']['step']={

};
var _0x32f13f,_0x366b2d,_0x58ae58=/^(?:toggle|show|hide)$/,_0x32e0c5=/queueHooks$/;
_0x347245['Animation']=_0x347245['extend'](_0x22fcd7,{
'tweeners':{
'*':[function(_0x2b3248,_0x266898){
var _0x26f97f=this['createTween'](_0x2b3248,_0x266898);
return _0x213f58(_0x26f97f['elem'],_0x2b3248,_0x2a40d0['exec'](_0x266898),_0x26f97f),_0x26f97f;

}]
},'tweener':function(_0x10b92c,_0x3ae234){
_0x347245['isFunction'](_0x10b92c)?(_0x3ae234=_0x10b92c,_0x10b92c=['*']):_0x10b92c=_0x10b92c['match'](_0x3d22ef);
for(var _0x55bf09,_0x201748=0x0,_0xa4a0d8=_0x10b92c['length'];
_0x201748<_0xa4a0d8;
_0x201748++)_0x55bf09=_0x10b92c[_0x201748],_0x22fcd7['tweeners'][_0x55bf09]=_0x22fcd7['tweeners'][_0x55bf09]||[],_0x22fcd7['tweeners'][_0x55bf09]['unshift'](_0x3ae234);

},'prefilters':[function(_0xa57653,_0x2dd9d7,_0x599c5e){
var _0x34ad51,_0x5b97b3,_0x19e7b1,_0x39afbe,_0xefae82,_0x1db04f,_0xa06e0c,_0x22f0f0,_0x21dadc='width'in _0x2dd9d7||'height'in _0x2dd9d7,_0x5074d9=this,_0x74f9fe={

},_0x5be015=_0xa57653['style'],_0x5cd8b7=_0xa57653['nodeType']&&_0x583a53(_0xa57653),_0x53fed4=_0x3f6732['get'](_0xa57653,'fxshow');
_0x599c5e['queue']||(_0x39afbe=_0x347245['_queueHooks'](_0xa57653,'fx'),null==_0x39afbe['unqueued']&&(_0x39afbe['unqueued']=0x0,_0xefae82=_0x39afbe['empty']['fire'],_0x39afbe['empty']['fire']=function(){
_0x39afbe['unqueued']||_0xefae82();

}),_0x39afbe['unqueued']++,_0x5074d9['always'](function(){
_0x5074d9['always'](function(){
_0x39afbe['unqueued']--,_0x347245['queue'](_0xa57653,'fx')['length']||_0x39afbe['empty']['fire']();

});

}));
for(_0x34ad51 in _0x2dd9d7)if(_0x5b97b3=_0x2dd9d7[_0x34ad51],_0x58ae58['test'](_0x5b97b3)){
if(delete _0x2dd9d7[_0x34ad51],_0x19e7b1=_0x19e7b1||'toggle'===_0x5b97b3,_0x5b97b3===(_0x5cd8b7?'hide':'show')){
if('show'!==_0x5b97b3||!_0x53fed4||void 0x0===_0x53fed4[_0x34ad51])continue;
_0x5cd8b7=!0x0;

}_0x74f9fe[_0x34ad51]=_0x53fed4&&_0x53fed4[_0x34ad51]||_0x347245['style'](_0xa57653,_0x34ad51);

}if(_0x1db04f=!_0x347245['isEmptyObject'](_0x2dd9d7),_0x1db04f||!_0x347245['isEmptyObject'](_0x74f9fe)){
for(_0x34ad51 in(_0x21dadc&&0x1===_0xa57653['nodeType']&&(_0x599c5e['overflow']=[_0x5be015['overflow'],_0x5be015['overflowX'],_0x5be015['overflowY']],_0xa06e0c=_0x53fed4&&_0x53fed4['display'],null==_0xa06e0c&&(_0xa06e0c=_0x3f6732['get'](_0xa57653,'display')),_0x22f0f0=_0x347245['css'](_0xa57653,'display'),'none'===_0x22f0f0&&(_0xa06e0c?_0x22f0f0=_0xa06e0c:(_0xec847d([_0xa57653],!0x0),_0xa06e0c=_0xa57653['style']['display']||_0xa06e0c,_0x22f0f0=_0x347245['css'](_0xa57653,'display'),_0xec847d([_0xa57653]))),('inline'===_0x22f0f0||'inline-block'===_0x22f0f0&&null!=_0xa06e0c)&&'none'===_0x347245['css'](_0xa57653,'float')&&(_0x1db04f||(_0x5074d9['done'](function(){
_0x5be015['display']=_0xa06e0c;

}),null==_0xa06e0c&&(_0x22f0f0=_0x5be015['display'],_0xa06e0c='none'===_0x22f0f0?'':_0x22f0f0)),_0x5be015['display']='inline-block')),_0x599c5e['overflow']&&(_0x5be015['overflow']='hidden',_0x5074d9['always'](function(){
_0x5be015['overflow']=_0x599c5e['overflow'][0x0],_0x5be015['overflowX']=_0x599c5e['overflow'][0x1],_0x5be015['overflowY']=_0x599c5e['overflow'][0x2];

})),_0x1db04f=!0x1,_0x74f9fe))_0x1db04f||(_0x53fed4?'hidden'in _0x53fed4&&(_0x5cd8b7=_0x53fed4['hidden']):_0x53fed4=_0x3f6732['access'](_0xa57653,'fxshow',{
'display':_0xa06e0c
}),_0x19e7b1&&(_0x53fed4['hidden']=!_0x5cd8b7),_0x5cd8b7&&_0xec847d([_0xa57653],!0x0),_0x5074d9['done'](function(){
_0x5cd8b7||_0xec847d([_0xa57653]),_0x3f6732['remove'](_0xa57653,'fxshow');
for(_0x34ad51 in _0x74f9fe)_0x347245['style'](_0xa57653,_0x34ad51,_0x74f9fe[_0x34ad51]);

})),_0x1db04f=_0x5c5c7f(_0x5cd8b7?_0x53fed4[_0x34ad51]:0x0,_0x34ad51,_0x5074d9),_0x34ad51 in _0x53fed4||(_0x53fed4[_0x34ad51]=_0x1db04f['start'],_0x5cd8b7&&(_0x1db04f['end']=_0x1db04f['start'],_0x1db04f['start']=0x0));

}
}],'prefilter':function(_0xde082f,_0x1f9284){
_0x1f9284?_0x22fcd7['prefilters']['unshift'](_0xde082f):_0x22fcd7['prefilters']['push'](_0xde082f);

}
}),_0x347245['speed']=function(_0x50914d,_0x1129a6,_0x1ceb48){
var _0x3f01dd=_0x50914d&&'object'==typeof _0x50914d?_0x347245['extend']({

},_0x50914d):{
'complete':_0x1ceb48||!_0x1ceb48&&_0x1129a6||_0x347245['isFunction'](_0x50914d)&&_0x50914d,'duration':_0x50914d,'easing':_0x1ceb48&&_0x1129a6||_0x1129a6&&!_0x347245['isFunction'](_0x1129a6)&&_0x1129a6
};
return _0x347245['fx']['off']?_0x3f01dd['duration']=0x0:'number'!=typeof _0x3f01dd['duration']&&(_0x3f01dd['duration']in _0x347245['fx']['speeds']?_0x3f01dd['duration']=_0x347245['fx']['speeds'][_0x3f01dd['duration']]:_0x3f01dd['duration']=_0x347245['fx']['speeds']['_default']),null!=_0x3f01dd['queue']&&!0x0!==_0x3f01dd['queue']||(_0x3f01dd['queue']='fx'),_0x3f01dd['old']=_0x3f01dd['complete'],_0x3f01dd['complete']=function(){
_0x347245['isFunction'](_0x3f01dd['old'])&&_0x3f01dd['old']['call'](this),_0x3f01dd['queue']&&_0x347245['dequeue'](this,_0x3f01dd['queue']);

},_0x3f01dd;

},_0x347245['fn']['extend']({
'fadeTo':function(_0x546fff,_0x4e5459,_0x2cf987,_0x3d6ec1){
return this['filter'](_0x583a53)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x4e5459
},_0x546fff,_0x2cf987,_0x3d6ec1);

},'animate':function(_0x1a0433,_0x340385,_0x88aba,_0xee0dc4){
var _0x2bbba8=_0x347245['isEmptyObject'](_0x1a0433),_0x1db9b1=_0x347245['speed'](_0x340385,_0x88aba,_0xee0dc4);
return _0x340385=function(){
var _0x33fe88=_0x22fcd7(this,_0x347245['extend']({

},_0x1a0433),_0x1db9b1);
(_0x2bbba8||_0x3f6732['get'](this,'finish'))&&_0x33fe88['stop'](!0x0);

},(_0x340385['finish']=_0x340385,_0x2bbba8||!0x1===_0x1db9b1['queue']?this['each'](_0x340385):this['queue'](_0x1db9b1['queue'],_0x340385));

},'stop':function(_0x2e1e7b,_0x27ac01,_0x150d86){
var _0x53f838=function(_0x1ef8cc){
var _0x23ea2e=_0x1ef8cc['stop'];
delete _0x1ef8cc['stop'],_0x23ea2e(_0x150d86);

};
return'string'!=typeof _0x2e1e7b&&(_0x150d86=_0x27ac01,_0x27ac01=_0x2e1e7b,_0x2e1e7b=void 0x0),_0x27ac01&&!0x1!==_0x2e1e7b&&this['queue'](_0x2e1e7b||'fx',[]),this['each'](function(){
var _0x4392e6=!0x0,_0x25784e=null!=_0x2e1e7b&&_0x2e1e7b+'queueHooks',_0x2aa915=_0x347245['timers'],_0x404e7e=_0x3f6732['get'](this);
if(_0x25784e)_0x404e7e[_0x25784e]&&_0x404e7e[_0x25784e]['stop']&&_0x53f838(_0x404e7e[_0x25784e]);
else{
for(_0x25784e in _0x404e7e)_0x404e7e[_0x25784e]&&_0x404e7e[_0x25784e]['stop']&&_0x32e0c5['test'](_0x25784e)&&_0x53f838(_0x404e7e[_0x25784e]);

}for(_0x25784e=_0x2aa915['length'];
_0x25784e--;
)_0x2aa915[_0x25784e]['elem']!==this||null!=_0x2e1e7b&&_0x2aa915[_0x25784e]['queue']!==_0x2e1e7b||(_0x2aa915[_0x25784e]['anim']['stop'](_0x150d86),_0x4392e6=!0x1,_0x2aa915['splice'](_0x25784e,0x1));
!_0x4392e6&&_0x150d86||_0x347245['dequeue'](this,_0x2e1e7b);

});

},'finish':function(_0x3ce8a3){
return!0x1!==_0x3ce8a3&&(_0x3ce8a3=_0x3ce8a3||'fx'),this['each'](function(){
var _0x147a72,_0x2b20df=_0x3f6732['get'](this),_0xbb3e30=_0x2b20df[_0x3ce8a3+'queue'];
_0x147a72=_0x2b20df[_0x3ce8a3+'queueHooks'];
var _0x2f92ca=_0x347245['timers'],_0xf99b2c=_0xbb3e30?_0xbb3e30['length']:0x0;
_0x2b20df['finish']=!0x0,_0x347245['queue'](this,_0x3ce8a3,[]),_0x147a72&&_0x147a72['stop']&&_0x147a72['stop']['call'](this,!0x0);
for(_0x147a72=_0x2f92ca['length'];
_0x147a72--;
)_0x2f92ca[_0x147a72]['elem']===this&&_0x2f92ca[_0x147a72]['queue']===_0x3ce8a3&&(_0x2f92ca[_0x147a72]['anim']['stop'](!0x0),_0x2f92ca['splice'](_0x147a72,0x1));
for(_0x147a72=0x0;
_0x147a72<_0xf99b2c;
_0x147a72++)_0xbb3e30[_0x147a72]&&_0xbb3e30[_0x147a72]['finish']&&_0xbb3e30[_0x147a72]['finish']['call'](this);
delete _0x2b20df['finish'];

});

}
}),_0x347245['each'](['toggle','show','hide'],function(_0x118000,_0x333dfb){
var _0x234eb2=_0x347245['fn'][_0x333dfb];
_0x347245['fn'][_0x333dfb]=function(_0x1bbc25,_0x4a8a39,_0x5b3b08){
return null==_0x1bbc25||'boolean'==typeof _0x1bbc25?_0x234eb2['apply'](this,arguments):this['animate'](_0xb64751(_0x333dfb,!0x0),_0x1bbc25,_0x4a8a39,_0x5b3b08);

};

}),_0x347245['each']({
'slideDown':_0xb64751('show'),'slideUp':_0xb64751('hide'),'slideToggle':_0xb64751('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4486cd,_0x4aa54c){
_0x347245['fn'][_0x4486cd]=function(_0x3128a2,_0x195a38,_0x98bf6){
return this['animate'](_0x4aa54c,_0x3128a2,_0x195a38,_0x98bf6);

};

}),_0x347245['timers']=[],_0x347245['fx']['tick']=function(){
var _0x3b558b,_0x183136=0x0,_0x424072=_0x347245['timers'];
for(_0x32f13f=_0x347245['now']();
_0x183136<_0x424072['length'];
_0x183136++)_0x3b558b=_0x424072[_0x183136],_0x3b558b()||_0x424072[_0x183136]!==_0x3b558b||_0x424072['splice'](_0x183136--,0x1);
_0x424072['length']||_0x347245['fx']['stop'](),_0x32f13f=void 0x0;

},_0x347245['fx']['timer']=function(_0x248208){
_0x347245['timers']['push'](_0x248208),_0x347245['fx']['start']();

},_0x347245['fx']['interval']=0xd,_0x347245['fx']['start']=function(){
_0x366b2d||(_0x366b2d=!0x0,_0x18455f());

},_0x347245['fx']['stop']=function(){
_0x366b2d=null;

},_0x347245['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x347245['fn']['delay']=function(_0x2bf620,_0xff9b61){
return _0x2bf620=_0x347245['fx']?_0x347245['fx']['speeds'][_0x2bf620]||_0x2bf620:_0x2bf620,_0xff9b61=_0xff9b61||'fx',this['queue'](_0xff9b61,function(_0x53f2f0,_0x2e2fa7){
var _0x37c870=_0x428938['setTimeout'](_0x53f2f0,_0x2bf620);
_0x2e2fa7['stop']=function(){
_0x428938['clearTimeout'](_0x37c870);

};

});

};
var _0x21d321=_0x4ce14a['createElement']('input'),_0x5488b2=_0x4ce14a['createElement']('select')['appendChild'](_0x4ce14a['createElement']('option'));
_0x21d321['type']='checkbox',_0x3b9ed8['checkOn']=''!==_0x21d321['value'],_0x3b9ed8['optSelected']=_0x5488b2['selected'],_0x21d321=_0x4ce14a['createElement']('input'),_0x21d321['value']='t',_0x21d321['type']='radio',_0x3b9ed8['radioValue']='t'===_0x21d321['value'];
var _0x530ac4,_0xeabb79=_0x347245['expr']['attrHandle'];
_0x347245['fn']['extend']({
'attr':function(_0x2fb02f,_0x1f3e54){
return _0xa9b551(this,_0x347245['attr'],_0x2fb02f,_0x1f3e54,0x1<arguments['length']);

},'removeAttr':function(_0x34807c){
return this['each'](function(){
_0x347245['removeAttr'](this,_0x34807c);

});

}
}),_0x347245['extend']({
'attr':function(_0x192430,_0x242123,_0x1bcb26){
var _0x341d0d,_0x4bd275,_0x588889=_0x192430['nodeType'];
if(0x3!==_0x588889&&0x8!==_0x588889&&0x2!==_0x588889)return'undefined'==typeof _0x192430['getAttribute']?_0x347245['prop'](_0x192430,_0x242123,_0x1bcb26):(0x1===_0x588889&&_0x347245['isXMLDoc'](_0x192430)||(_0x4bd275=_0x347245['attrHooks'][_0x242123['toLowerCase']()]||(_0x347245['expr']['match']['bool']['test'](_0x242123)?_0x530ac4:void 0x0)),void 0x0!==_0x1bcb26?null===_0x1bcb26?void _0x347245['removeAttr'](_0x192430,_0x242123):_0x4bd275&&'set'in _0x4bd275&&void 0x0!==(_0x341d0d=_0x4bd275['set'](_0x192430,_0x1bcb26,_0x242123))?_0x341d0d:(_0x192430['setAttribute'](_0x242123,_0x1bcb26+''),_0x1bcb26):_0x4bd275&&'get'in _0x4bd275&&null!==(_0x341d0d=_0x4bd275['get'](_0x192430,_0x242123))?_0x341d0d:(_0x341d0d=_0x347245['find']['attr'](_0x192430,_0x242123),null==_0x341d0d?void 0x0:_0x341d0d));

},'attrHooks':{
'type':{
'set':function(_0x25de1f,_0xa69356){
if(!_0x3b9ed8['radioValue']&&'radio'===_0xa69356&&_0x39f823(_0x25de1f,'input')){
var _0x513c8b=_0x25de1f['value'];
return _0x25de1f['setAttribute']('type',_0xa69356),_0x513c8b&&(_0x25de1f['value']=_0x513c8b),_0xa69356;

}
}
}
},'removeAttr':function(_0x4659bc,_0x395a6f){
var _0x391ad2,_0x1aadd1=0x0,_0x36b066=_0x395a6f&&_0x395a6f['match'](_0x3d22ef);
if(_0x36b066&&0x1===_0x4659bc['nodeType']){
for(;
_0x391ad2=_0x36b066[_0x1aadd1++];
)_0x4659bc['removeAttribute'](_0x391ad2);

}
}
}),_0x530ac4={
'set':function(_0x1e0820,_0x385cce,_0x123fc5){
return!0x1===_0x385cce?_0x347245['removeAttr'](_0x1e0820,_0x123fc5):_0x1e0820['setAttribute'](_0x123fc5,_0x123fc5),_0x123fc5;

}
},_0x347245['each'](_0x347245['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x39a1a0,_0x1ba99b){
var _0x32d15f=_0xeabb79[_0x1ba99b]||_0x347245['find']['attr'];
_0xeabb79[_0x1ba99b]=function(_0x413723,_0x5deb90,_0x5515f4){
var _0x542aad,_0x597440,_0x39b110=_0x5deb90['toLowerCase']();
return _0x5515f4||(_0x597440=_0xeabb79[_0x39b110],_0xeabb79[_0x39b110]=_0x542aad,_0x542aad=null!=_0x32d15f(_0x413723,_0x5deb90,_0x5515f4)?_0x39b110:null,_0xeabb79[_0x39b110]=_0x597440),_0x542aad;

};

});
var _0x2cd161=/^(?:input|select|textarea|button)$/i,_0x443563=/^(?:a|area)$/i;
_0x347245['fn']['extend']({
'prop':function(_0x1f3f41,_0x397de2){
return _0xa9b551(this,_0x347245['prop'],_0x1f3f41,_0x397de2,0x1<arguments['length']);

},'removeProp':function(_0x193d40){
return this['each'](function(){
delete this[_0x347245['propFix'][_0x193d40]||_0x193d40];

});

}
}),_0x347245['extend']({
'prop':function(_0x23b65b,_0x770f14,_0x347b7f){
var _0x22cb41,_0x5a5223,_0x27d26e=_0x23b65b['nodeType'];
if(0x3!==_0x27d26e&&0x8!==_0x27d26e&&0x2!==_0x27d26e)return 0x1===_0x27d26e&&_0x347245['isXMLDoc'](_0x23b65b)||(_0x770f14=_0x347245['propFix'][_0x770f14]||_0x770f14,_0x5a5223=_0x347245['propHooks'][_0x770f14]),void 0x0!==_0x347b7f?_0x5a5223&&'set'in _0x5a5223&&void 0x0!==(_0x22cb41=_0x5a5223['set'](_0x23b65b,_0x347b7f,_0x770f14))?_0x22cb41:_0x23b65b[_0x770f14]=_0x347b7f:_0x5a5223&&'get'in _0x5a5223&&null!==(_0x22cb41=_0x5a5223['get'](_0x23b65b,_0x770f14))?_0x22cb41:_0x23b65b[_0x770f14];

},'propHooks':{
'tabIndex':{
'get':function(_0x1d60c7){
var _0x540406=_0x347245['find']['attr'](_0x1d60c7,'tabindex');
return _0x540406?parseInt(_0x540406,0xa):_0x2cd161['test'](_0x1d60c7['nodeName'])||_0x443563['test'](_0x1d60c7['nodeName'])&&_0x1d60c7['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x3b9ed8['optSelected']||(_0x347245['propHooks']['selected']={
'get':function(_0x324d1c){
return _0x324d1c=_0x324d1c['parentNode'],(_0x324d1c&&_0x324d1c['parentNode']&&_0x324d1c['parentNode']['selectedIndex'],null);

},'set':function(_0x4554b7){
_0x4554b7=_0x4554b7['parentNode'],_0x4554b7&&(_0x4554b7['selectedIndex'],_0x4554b7['parentNode']&&_0x4554b7['parentNode']['selectedIndex']);

}
}),_0x347245['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x347245['propFix'][this['toLowerCase']()]=this;

}),_0x347245['fn']['extend']({
'addClass':function(_0x9350d0){
var _0x45d675,_0x2a1613,_0x120b71,_0x112f69,_0x1e9335,_0x49b43a,_0x2f0d76=0x0;
if(_0x347245['isFunction'](_0x9350d0))return this['each'](function(_0x1a2d9d){
_0x347245(this)['addClass'](_0x9350d0['call'](this,_0x1a2d9d,_0x3055cf(this)));

});
if('string'==typeof _0x9350d0&&_0x9350d0){
for(_0x45d675=_0x9350d0['match'](_0x3d22ef)||[];
_0x2a1613=this[_0x2f0d76++];
)if(_0x112f69=_0x3055cf(_0x2a1613),_0x120b71=0x1===_0x2a1613['nodeType']&&'\x20'+_0x138581(_0x112f69)+'\x20'){
for(_0x49b43a=0x0;
_0x1e9335=_0x45d675[_0x49b43a++];
)0x0>_0x120b71['indexOf']('\x20'+_0x1e9335+'\x20')&&(_0x120b71+=_0x1e9335+'\x20');
_0x120b71=_0x138581(_0x120b71),_0x112f69!==_0x120b71&&_0x2a1613['setAttribute']('class',_0x120b71);

}
}return this;

},'removeClass':function(_0x38a027){
var _0x5f5a43,_0x3a9109,_0xfc431d,_0x2ab0b0,_0x48acad,_0x1c0c19,_0x1d55c0=0x0;
if(_0x347245['isFunction'](_0x38a027))return this['each'](function(_0x1c7e6c){
_0x347245(this)['removeClass'](_0x38a027['call'](this,_0x1c7e6c,_0x3055cf(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x38a027&&_0x38a027){
for(_0x5f5a43=_0x38a027['match'](_0x3d22ef)||[];
_0x3a9109=this[_0x1d55c0++];
)if(_0x2ab0b0=_0x3055cf(_0x3a9109),_0xfc431d=0x1===_0x3a9109['nodeType']&&'\x20'+_0x138581(_0x2ab0b0)+'\x20'){
for(_0x1c0c19=0x0;
_0x48acad=_0x5f5a43[_0x1c0c19++];
)for(;
-0x1<_0xfc431d['indexOf']('\x20'+_0x48acad+'\x20');
)_0xfc431d=_0xfc431d['replace']('\x20'+_0x48acad+'\x20','\x20');
_0xfc431d=_0x138581(_0xfc431d),_0x2ab0b0!==_0xfc431d&&_0x3a9109['setAttribute']('class',_0xfc431d);

}
}return this;

},'toggleClass':function(_0x474f60,_0x2ad3ff){
var _0x1784d2=typeof _0x474f60;
return'boolean'==typeof _0x2ad3ff&&'string'===_0x1784d2?_0x2ad3ff?this['addClass'](_0x474f60):this['removeClass'](_0x474f60):_0x347245['isFunction'](_0x474f60)?this['each'](function(_0x1afe9f){
_0x347245(this)['toggleClass'](_0x474f60['call'](this,_0x1afe9f,_0x3055cf(this),_0x2ad3ff),_0x2ad3ff);

}):this['each'](function(){
var _0x558eab,_0x104a02,_0x2812a4,_0x4088c0;
if('string'===_0x1784d2){
_0x104a02=0x0,_0x2812a4=_0x347245(this);
for(_0x4088c0=_0x474f60['match'](_0x3d22ef)||[];
_0x558eab=_0x4088c0[_0x104a02++];
)_0x2812a4['hasClass'](_0x558eab)?_0x2812a4['removeClass'](_0x558eab):_0x2812a4['addClass'](_0x558eab);

}else void 0x0!==_0x474f60&&'boolean'!==_0x1784d2||(_0x558eab=_0x3055cf(this),_0x558eab&&_0x3f6732['set'](this,'__className__',_0x558eab),this['setAttribute']&&this['setAttribute']('class',_0x558eab||!0x1===_0x474f60?'':_0x3f6732['get'](this,'__className__')||''));

});

},'hasClass':function(_0x123fe1){
var _0x101156,_0x3ce045=0x0;
for(_0x123fe1='\x20'+_0x123fe1+'\x20';
_0x101156=this[_0x3ce045++];
)if(0x1===_0x101156['nodeType']&&-0x1<('\x20'+_0x138581(_0x3055cf(_0x101156))+'\x20')['indexOf'](_0x123fe1))return!0x0;
return!0x1;

}
});
var _0x489c90=/\r/g;
_0x347245['fn']['extend']({
'val':function(_0x1cba7b){
var _0x5e70e4,_0x4547f6,_0x2c9040,_0x1d8038=this[0x0];
if(arguments['length'])return _0x2c9040=_0x347245['isFunction'](_0x1cba7b),this['each'](function(_0x18d7b3){
var _0x5001c5;
0x1===this['nodeType']&&(_0x5001c5=_0x2c9040?_0x1cba7b['call'](this,_0x18d7b3,_0x347245(this)['val']()):_0x1cba7b,null==_0x5001c5?_0x5001c5='':'number'==typeof _0x5001c5?_0x5001c5+='':Array['isArray'](_0x5001c5)&&(_0x5001c5=_0x347245['map'](_0x5001c5,function(_0x443e69){
return null==_0x443e69?'':_0x443e69+'';

})),_0x5e70e4=_0x347245['valHooks'][this['type']]||_0x347245['valHooks'][this['nodeName']['toLowerCase']()],_0x5e70e4&&'set'in _0x5e70e4&&void 0x0!==_0x5e70e4['set'](this,_0x5001c5,'value')||(this['value']=_0x5001c5));

});
if(_0x1d8038)return _0x5e70e4=_0x347245['valHooks'][_0x1d8038['type']]||_0x347245['valHooks'][_0x1d8038['nodeName']['toLowerCase']()],_0x5e70e4&&'get'in _0x5e70e4&&void 0x0!==(_0x4547f6=_0x5e70e4['get'](_0x1d8038,'value'))?_0x4547f6:(_0x4547f6=_0x1d8038['value'],'string'==typeof _0x4547f6?_0x4547f6['replace'](_0x489c90,''):null==_0x4547f6?'':_0x4547f6);

}
}),_0x347245['extend']({
'valHooks':{
'option':{
'get':function(_0x2085fb){
var _0x1b83a3=_0x347245['find']['attr'](_0x2085fb,'value');
return null!=_0x1b83a3?_0x1b83a3:_0x138581(_0x347245['text'](_0x2085fb));

}
},'select':{
'get':function(_0x5825af){
var _0x4a5e49,_0x160e0f,_0x41cc17=_0x5825af['options'],_0xef1d63=_0x5825af['selectedIndex'],_0x12a284='select-one'===_0x5825af['type'],_0x5acc36=_0x12a284?null:[],_0x43755d=_0x12a284?_0xef1d63+0x1:_0x41cc17['length'];
for(_0x160e0f=0x0>_0xef1d63?_0x43755d:_0x12a284?_0xef1d63:0x0;
_0x160e0f<_0x43755d;
_0x160e0f++)if(_0x4a5e49=_0x41cc17[_0x160e0f],(_0x4a5e49['selected']||_0x160e0f===_0xef1d63)&&!_0x4a5e49['disabled']&&(!_0x4a5e49['parentNode']['disabled']||!_0x39f823(_0x4a5e49['parentNode'],'optgroup'))){
if(_0x5825af=_0x347245(_0x4a5e49)['val'](),_0x12a284)return _0x5825af;
_0x5acc36['push'](_0x5825af);

}return _0x5acc36;

},'set':function(_0x254b53,_0x5ac078){
for(var _0xd4e849,_0x1b35b4,_0x63e24d=_0x254b53['options'],_0x478df8=_0x347245['makeArray'](_0x5ac078),_0xf37bb3=_0x63e24d['length'];
_0xf37bb3--;
)_0x1b35b4=_0x63e24d[_0xf37bb3],(_0x1b35b4['selected']=-0x1<_0x347245['inArray'](_0x347245['valHooks']['option']['get'](_0x1b35b4),_0x478df8))&&(_0xd4e849=!0x0);
return _0xd4e849||(_0x254b53['selectedIndex']=-0x1),_0x478df8;

}
}
}
}),_0x347245['each'](['radio','checkbox'],function(){
_0x347245['valHooks'][this]={
'set':function(_0x3bbb4e,_0x5752af){
if(Array['isArray'](_0x5752af))return _0x3bbb4e['checked']=-0x1<_0x347245['inArray'](_0x347245(_0x3bbb4e)['val'](),_0x5752af);

}
},_0x3b9ed8['checkOn']||(_0x347245['valHooks'][this]['get']=function(_0x132974){
return null===_0x132974['getAttribute']('value')?'on':_0x132974['value'];

});

});
var _0x219b88=/^(?:focusinfocus|focusoutblur)$/;
_0x347245['extend'](_0x347245['event'],{
'trigger':function(_0x477e99,_0x180a1d,_0x527fad,_0x5806f8){
var _0x467643,_0x2ee6d6,_0x5ee13e,_0x39b1e3,_0x25cc74,_0x342abb,_0x3feafb,_0x30da8a=[_0x527fad||_0x4ce14a],_0x5e1daf=_0x141473['call'](_0x477e99,'type')?_0x477e99['type']:_0x477e99;
_0x467643=_0x141473['call'](_0x477e99,'namespace')?_0x477e99['namespace']['split']('.'):[];
if(_0x2ee6d6=_0x5ee13e=_0x527fad=_0x527fad||_0x4ce14a,0x3!==_0x527fad['nodeType']&&0x8!==_0x527fad['nodeType']&&!_0x219b88['test'](_0x5e1daf+_0x347245['event']['triggered'])&&(-0x1<_0x5e1daf['indexOf']('.')&&(_0x467643=_0x5e1daf['split']('.'),_0x5e1daf=_0x467643['shift'](),_0x467643['sort']()),_0x25cc74=0x0>_0x5e1daf['indexOf'](':')&&'on'+_0x5e1daf,_0x477e99=_0x477e99[_0x347245['expando']]?_0x477e99:new _0x347245['Event'](_0x5e1daf,'object'==typeof _0x477e99&&_0x477e99),_0x477e99['isTrigger']=_0x5806f8?0x2:0x3,_0x477e99['namespace']=_0x467643['join']('.'),_0x477e99['rnamespace']=_0x477e99['namespace']?RegExp('(^|\x5c.)'+_0x467643['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x477e99['result']=void 0x0,_0x477e99['target']||(_0x477e99['target']=_0x527fad),_0x180a1d=null==_0x180a1d?[_0x477e99]:_0x347245['makeArray'](_0x180a1d,[_0x477e99]),_0x3feafb=_0x347245['event']['special'][_0x5e1daf]||{

},_0x5806f8||!_0x3feafb['trigger']||!0x1!==_0x3feafb['trigger']['apply'](_0x527fad,_0x180a1d))){
if(!_0x5806f8&&!_0x3feafb['noBubble']&&!_0x347245['isWindow'](_0x527fad)){
_0x39b1e3=_0x3feafb['delegateType']||_0x5e1daf;
for(_0x219b88['test'](_0x39b1e3+_0x5e1daf)||(_0x2ee6d6=_0x2ee6d6['parentNode']);
_0x2ee6d6;
_0x2ee6d6=_0x2ee6d6['parentNode'])_0x30da8a['push'](_0x2ee6d6),_0x5ee13e=_0x2ee6d6;
_0x5ee13e===(_0x527fad['ownerDocument']||_0x4ce14a)&&_0x30da8a['push'](_0x5ee13e['defaultView']||_0x5ee13e['parentWindow']||_0x428938);

}for(_0x467643=0x0;
(_0x2ee6d6=_0x30da8a[_0x467643++])&&!_0x477e99['isPropagationStopped']();
)_0x477e99['type']=0x1<_0x467643?_0x39b1e3:_0x3feafb['bindType']||_0x5e1daf,(_0x342abb=(_0x3f6732['get'](_0x2ee6d6,'events')||{

})[_0x477e99['type']]&&_0x3f6732['get'](_0x2ee6d6,'handle'))&&_0x342abb['apply'](_0x2ee6d6,_0x180a1d),(_0x342abb=_0x25cc74&&_0x2ee6d6[_0x25cc74])&&_0x342abb['apply']&&_0x1b4f52(_0x2ee6d6)&&(_0x477e99['result']=_0x342abb['apply'](_0x2ee6d6,_0x180a1d),!0x1===_0x477e99['result']&&_0x477e99['preventDefault']());
return _0x477e99['type']=_0x5e1daf,_0x5806f8||_0x477e99['isDefaultPrevented']()||_0x3feafb['_default']&&!0x1!==_0x3feafb['_default']['apply'](_0x30da8a['pop'](),_0x180a1d)||!_0x1b4f52(_0x527fad)||_0x25cc74&&_0x347245['isFunction'](_0x527fad[_0x5e1daf])&&!_0x347245['isWindow'](_0x527fad)&&(_0x5ee13e=_0x527fad[_0x25cc74],_0x5ee13e&&(_0x527fad[_0x25cc74]=null),_0x347245['event']['triggered']=_0x5e1daf,_0x527fad[_0x5e1daf](),_0x347245['event']['triggered']=void 0x0,_0x5ee13e&&(_0x527fad[_0x25cc74]=_0x5ee13e)),_0x477e99['result'];

}
},'simulate':function(_0x57dfb0,_0x1266f8,_0x4958ca){
_0x57dfb0=_0x347245['extend'](new _0x347245['Event'](),_0x4958ca,{
'type':_0x57dfb0,'isSimulated':!0x0
}),_0x347245['event']['trigger'](_0x57dfb0,null,_0x1266f8);

}
}),_0x347245['fn']['extend']({
'trigger':function(_0xc635b2,_0x5f0890){
return this['each'](function(){
_0x347245['event']['trigger'](_0xc635b2,_0x5f0890,this);

});

},'triggerHandler':function(_0x359815,_0x471e1d){
var _0x3a91ea=this[0x0];
if(_0x3a91ea)return _0x347245['event']['trigger'](_0x359815,_0x471e1d,_0x3a91ea,!0x0);

}
}),_0x347245['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x53b5df,_0x57b396){
_0x347245['fn'][_0x57b396]=function(_0x4340b3,_0x4777ee){
return 0x0<arguments['length']?this['on'](_0x57b396,null,_0x4340b3,_0x4777ee):this['trigger'](_0x57b396);

};

}),_0x347245['fn']['extend']({
'hover':function(_0x4a3800,_0x4c0bc2){
return this['mouseenter'](_0x4a3800)['mouseleave'](_0x4c0bc2||_0x4a3800);

}
}),_0x3b9ed8['focusin']='onfocusin'in _0x428938,_0x3b9ed8['focusin']||_0x347245['each']({
'focus':'focusin','blur':'focusout'
},function(_0x541015,_0x45bdde){
var _0x3fbb99=function(_0xffeb94){
_0x347245['event']['simulate'](_0x45bdde,_0xffeb94['target'],_0x347245['event']['fix'](_0xffeb94));

};
_0x347245['event']['special'][_0x45bdde]={
'setup':function(){
var _0x2a4865=this['ownerDocument']||this,_0x210e89=_0x3f6732['access'](_0x2a4865,_0x45bdde);
_0x210e89||_0x2a4865['addEventListener'](_0x541015,_0x3fbb99,!0x0),_0x3f6732['access'](_0x2a4865,_0x45bdde,(_0x210e89||0x0)+0x1);

},'teardown':function(){
var _0xe11e47=this['ownerDocument']||this,_0x4ef380=_0x3f6732['access'](_0xe11e47,_0x45bdde)-0x1;
_0x4ef380?_0x3f6732['access'](_0xe11e47,_0x45bdde,_0x4ef380):(_0xe11e47['removeEventListener'](_0x541015,_0x3fbb99,!0x0),_0x3f6732['remove'](_0xe11e47,_0x45bdde));

}
};

});
var _0x41c2f9=_0x428938['location'],_0x1a8bf7=_0x347245['now'](),_0x10d78f=/\?/;
_0x347245['parseXML']=function(_0x1a4aae){
var _0x1d4e07;
if(!_0x1a4aae||'string'!=typeof _0x1a4aae)return null;
try{
_0x1d4e07=new _0x428938['DOMParser']()['parseFromString'](_0x1a4aae,'text/xml');

}catch(_0x28b249){
_0x1d4e07=void 0x0;

}return _0x1d4e07&&!_0x1d4e07['getElementsByTagName']('parsererror')['length']||_0x347245['error']('Invalid\x20XML:\x20'+_0x1a4aae),_0x1d4e07;

};
var _0x33b0ab=/\[\]$/,_0xbad3a9=/\r?\n/g,_0x1e2e4b=/^(?:submit|button|image|reset|file)$/i,_0x44616b=/^(?:input|select|textarea|keygen)/i;
_0x347245['param']=function(_0x465178,_0x2d892d){
var _0x1d9aa6,_0xec50d7=[],_0x39caeb=function(_0x1c6577,_0x409856){
var _0x5e089a=_0x347245['isFunction'](_0x409856)?_0x409856():_0x409856;
_0xec50d7[_0xec50d7['length']]=encodeURIComponent(_0x1c6577)+'='+encodeURIComponent(null==_0x5e089a?'':_0x5e089a);

};
if(Array['isArray'](_0x465178)||_0x465178['jquery']&&!_0x347245['isPlainObject'](_0x465178))_0x347245['each'](_0x465178,function(){
_0x39caeb(this['name'],this['value']);

});
else{
for(_0x1d9aa6 in _0x465178)_0x4d3b66(_0x1d9aa6,_0x465178[_0x1d9aa6],_0x2d892d,_0x39caeb);

}return _0xec50d7['join']('&');

},_0x347245['fn']['extend']({
'serialize':function(){
return _0x347245['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x187ada=_0x347245['prop'](this,'elements');
return _0x187ada?_0x347245['makeArray'](_0x187ada):this;

})['filter'](function(){
var _0x57761e=this['type'];
return this['name']&&!_0x347245(this)['is'](':disabled')&&_0x44616b['test'](this['nodeName'])&&!_0x1e2e4b['test'](_0x57761e)&&(this['checked']||!_0x20ec00['test'](_0x57761e));

})['map'](function(_0x1ca8e0,_0x29e23a){
var _0x522c50=_0x347245(this)['val']();
return null==_0x522c50?null:Array['isArray'](_0x522c50)?_0x347245['map'](_0x522c50,function(_0x70776a){
return{
'name':_0x29e23a['name'],'value':_0x70776a['replace'](_0xbad3a9,'\x0d\x0a')
};

}):{
'name':_0x29e23a['name'],'value':_0x522c50['replace'](_0xbad3a9,'\x0d\x0a')
};

})['get']();

}
});
var _0xba3764=/%20/g,_0x287371=/#.*$/,_0x11ee61=/([?&])_=[^&]*/,_0x294568=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0xded81d=/^(?:GET|HEAD)$/,_0x4815c1=/^\/\//,_0x4c8d32={

},_0xc162ef={

},_0x2a9325='*/'['concat']('*'),_0x1c3591=_0x4ce14a['createElement']('a');
_0x1c3591['href']=_0x41c2f9['href'],_0x347245['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x41c2f9['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x41c2f9['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2a9325,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x347245['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x507123,_0x2e2c69){
return _0x2e2c69?_0x188183(_0x188183(_0x507123,_0x347245['ajaxSettings']),_0x2e2c69):_0x188183(_0x347245['ajaxSettings'],_0x507123);

},'ajaxPrefilter':_0x1afe32(_0x4c8d32),'ajaxTransport':_0x1afe32(_0xc162ef),'ajax':function(_0xc735eb,_0x17d37f){
function _0x5bba26(_0x1ba20d,_0x1a6b16,_0x368ad0,_0x313a3b){
var _0xd00db7,_0x29d58c,_0x4c9a22,_0x533b64,_0x1e8522=_0x1a6b16;
if(!_0x26d2f9){
_0x26d2f9=!0x0,_0xc14ac1&&_0x428938['clearTimeout'](_0xc14ac1),_0x2c3582=void 0x0,_0x3fe5a5=_0x313a3b||'',_0x10c176['readyState']=0x0<_0x1ba20d?0x4:0x0,_0x313a3b=0xc8<=_0x1ba20d&&0x12c>_0x1ba20d||0x130===_0x1ba20d;
if(_0x368ad0){
_0x4c9a22=_0x59614e;
for(var _0x44408c=_0x10c176,_0x15b4b4,_0x23af13,_0x1034a7,_0x5c3314,_0x5d7add=_0x4c9a22['contents'],_0xefc2cc=_0x4c9a22['dataTypes'];
'*'===_0xefc2cc[0x0];
)_0xefc2cc['shift'](),void 0x0===_0x15b4b4&&(_0x15b4b4=_0x4c9a22['mimeType']||_0x44408c['getResponseHeader']('Content-Type'));
if(_0x15b4b4){
for(_0x23af13 in _0x5d7add)if(_0x5d7add[_0x23af13]&&_0x5d7add[_0x23af13]['test'](_0x15b4b4)){
_0xefc2cc['unshift'](_0x23af13);
break;

}
}if(_0xefc2cc[0x0]in _0x368ad0)_0x1034a7=_0xefc2cc[0x0];
else{
for(_0x23af13 in _0x368ad0){
if(!_0xefc2cc[0x0]||_0x4c9a22['converters'][_0x23af13+'\x20'+_0xefc2cc[0x0]]){
_0x1034a7=_0x23af13;
break;

}_0x5c3314||(_0x5c3314=_0x23af13);

}_0x1034a7=_0x1034a7||_0x5c3314;

}_0x4c9a22=_0x368ad0=_0x1034a7?(_0x1034a7!==_0xefc2cc[0x0]&&_0xefc2cc['unshift'](_0x1034a7),_0x368ad0[_0x1034a7]):void 0x0;

}var _0x3d14d5;
_0x2209a8:{
_0x368ad0=_0x59614e,_0x15b4b4=_0x4c9a22,_0x23af13=_0x10c176,_0x1034a7=_0x313a3b;
var _0x4dba73,_0x2d0bdb,_0x6a7320;
_0x4c9a22={

},_0x44408c=_0x368ad0['dataTypes']['slice']();
if(_0x44408c[0x1]){
for(_0x4dba73 in _0x368ad0['converters'])_0x4c9a22[_0x4dba73['toLowerCase']()]=_0x368ad0['converters'][_0x4dba73];

}for(_0x5c3314=_0x44408c['shift']();
_0x5c3314;
)if(_0x368ad0['responseFields'][_0x5c3314]&&(_0x23af13[_0x368ad0['responseFields'][_0x5c3314]]=_0x15b4b4),!_0x6a7320&&_0x1034a7&&_0x368ad0['dataFilter']&&(_0x15b4b4=_0x368ad0['dataFilter'](_0x15b4b4,_0x368ad0['dataType'])),_0x6a7320=_0x5c3314,_0x5c3314=_0x44408c['shift']()){
if('*'===_0x5c3314)_0x5c3314=_0x6a7320;
else{
if('*'!==_0x6a7320&&_0x6a7320!==_0x5c3314){
if(_0x4dba73=_0x4c9a22[_0x6a7320+'\x20'+_0x5c3314]||_0x4c9a22['*\x20'+_0x5c3314],!_0x4dba73){
for(_0x3d14d5 in _0x4c9a22)if(_0x2d0bdb=_0x3d14d5['split']('\x20'),_0x2d0bdb[0x1]===_0x5c3314&&(_0x4dba73=_0x4c9a22[_0x6a7320+'\x20'+_0x2d0bdb[0x0]]||_0x4c9a22['*\x20'+_0x2d0bdb[0x0]])){
!0x0===_0x4dba73?_0x4dba73=_0x4c9a22[_0x3d14d5]:!0x0!==_0x4c9a22[_0x3d14d5]&&(_0x5c3314=_0x2d0bdb[0x0],_0x44408c['unshift'](_0x2d0bdb[0x1]));
break;

}
}if(!0x0!==_0x4dba73){
if(_0x4dba73&&_0x368ad0['throws'])_0x15b4b4=_0x4dba73(_0x15b4b4);
else try{
_0x15b4b4=_0x4dba73(_0x15b4b4);

}catch(_0x22a262){
_0x3d14d5={
'state':'parsererror','error':_0x4dba73?_0x22a262:'No\x20conversion\x20from\x20'+_0x6a7320+'\x20to\x20'+_0x5c3314
};
break _0x2209a8;

}
}
}
}
}_0x3d14d5={
'state':'success','data':_0x15b4b4
};

}_0x4c9a22=_0x3d14d5,_0x313a3b?(_0x59614e['ifModified']&&(_0x533b64=_0x10c176['getResponseHeader']('Last-Modified'),_0x533b64&&(_0x347245['lastModified'][_0x445650]=_0x533b64),_0x533b64=_0x10c176['getResponseHeader']('etag'),_0x533b64&&(_0x347245['etag'][_0x445650]=_0x533b64)),0xcc===_0x1ba20d||'HEAD'===_0x59614e['type']?_0x1e8522='nocontent':0x130===_0x1ba20d?_0x1e8522='notmodified':(_0x1e8522=_0x4c9a22['state'],_0xd00db7=_0x4c9a22['data'],_0x29d58c=_0x4c9a22['error'],_0x313a3b=!_0x29d58c)):(_0x29d58c=_0x1e8522,!_0x1ba20d&&_0x1e8522||(_0x1e8522='error',0x0>_0x1ba20d&&(_0x1ba20d=0x0))),_0x10c176['status']=_0x1ba20d,_0x10c176['statusText']=(_0x1a6b16||_0x1e8522)+'',_0x313a3b?_0x2778ab['resolveWith'](_0x4c192c,[_0xd00db7,_0x1e8522,_0x10c176]):_0x2778ab['rejectWith'](_0x4c192c,[_0x10c176,_0x1e8522,_0x29d58c]),_0x10c176['statusCode'](_0x16056b),_0x16056b=void 0x0,_0xb3bd2b&&_0x4d0edd['trigger'](_0x313a3b?'ajaxSuccess':'ajaxError',[_0x10c176,_0x59614e,_0x313a3b?_0xd00db7:_0x29d58c]),_0xf73d6f['fireWith'](_0x4c192c,[_0x10c176,_0x1e8522]),_0xb3bd2b&&(_0x4d0edd['trigger']('ajaxComplete',[_0x10c176,_0x59614e]),--_0x347245['active']||_0x347245['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0xc735eb&&(_0x17d37f=_0xc735eb,_0xc735eb=void 0x0),_0x17d37f=_0x17d37f||{

};
var _0x2c3582,_0x445650,_0x3fe5a5,_0x54d60c,_0xc14ac1,_0x1da3fc,_0x26d2f9,_0xb3bd2b,_0x578513,_0x40e30e,_0x59614e=_0x347245['ajaxSetup']({

},_0x17d37f),_0x4c192c=_0x59614e['context']||_0x59614e,_0x4d0edd=_0x59614e['context']&&(_0x4c192c['nodeType']||_0x4c192c['jquery'])?_0x347245(_0x4c192c):_0x347245['event'],_0x2778ab=_0x347245['Deferred'](),_0xf73d6f=_0x347245['Callbacks']('once\x20memory'),_0x16056b=_0x59614e['statusCode']||{

},_0x14b763={

},_0x47a050={

},_0x167bdd='canceled',_0x10c176={
'readyState':0x0,'getResponseHeader':function(_0x215a26){
var _0x1e10d0;
if(_0x26d2f9){
if(!_0x54d60c){
for(_0x54d60c={

};
_0x1e10d0=_0x294568['exec'](_0x3fe5a5);
)_0x54d60c[_0x1e10d0[0x1]['toLowerCase']()]=_0x1e10d0[0x2];

}_0x1e10d0=_0x54d60c[_0x215a26['toLowerCase']()];

}return null==_0x1e10d0?null:_0x1e10d0;

},'getAllResponseHeaders':function(){
return _0x26d2f9?_0x3fe5a5:null;

},'setRequestHeader':function(_0xc021ff,_0x272c92){
return null==_0x26d2f9&&(_0xc021ff=_0x47a050[_0xc021ff['toLowerCase']()]=_0x47a050[_0xc021ff['toLowerCase']()]||_0xc021ff,_0x14b763[_0xc021ff]=_0x272c92),this;

},'overrideMimeType':function(_0x56fcd5){
return null==_0x26d2f9&&(_0x59614e['mimeType']=_0x56fcd5),this;

},'statusCode':function(_0x44d338){
var _0xbb41f5;
if(_0x44d338){
if(_0x26d2f9)_0x10c176['always'](_0x44d338[_0x10c176['status']]);
else{
for(_0xbb41f5 in _0x44d338)_0x16056b[_0xbb41f5]=[_0x16056b[_0xbb41f5],_0x44d338[_0xbb41f5]];

}
}return this;

},'abort':function(_0x49810f){
return _0x49810f=_0x49810f||_0x167bdd,(_0x2c3582&&_0x2c3582['abort'](_0x49810f),_0x5bba26(0x0,_0x49810f),this);

}
};
if(_0x2778ab['promise'](_0x10c176),_0x59614e['url']=((_0xc735eb||_0x59614e['url']||_0x41c2f9['href'])+'')['replace'](_0x4815c1,_0x41c2f9['protocol']+'//'),_0x59614e['type']=_0x17d37f['method']||_0x17d37f['type']||_0x59614e['method']||_0x59614e['type'],_0x59614e['dataTypes']=(_0x59614e['dataType']||'*')['toLowerCase']()['match'](_0x3d22ef)||[''],null==_0x59614e['crossDomain']){
_0x1da3fc=_0x4ce14a['createElement']('a');
try{
_0x1da3fc['href']=_0x59614e['url'],_0x1da3fc['href']=_0x1da3fc['href'],_0x59614e['crossDomain']=_0x1c3591['protocol']+'//'+_0x1c3591['host']!=_0x1da3fc['protocol']+'//'+_0x1da3fc['host'];

}catch(_0x54dc14){
_0x59614e['crossDomain']=!0x0;

}
}if(_0x59614e['data']&&_0x59614e['processData']&&'string'!=typeof _0x59614e['data']&&(_0x59614e['data']=_0x347245['param'](_0x59614e['data'],_0x59614e['traditional'])),_0x3efd9f(_0x4c8d32,_0x59614e,_0x17d37f,_0x10c176),_0x26d2f9)return _0x10c176;
(_0xb3bd2b=_0x347245['event']&&_0x59614e['global'])&&0x0===_0x347245['active']++&&_0x347245['event']['trigger']('ajaxStart'),_0x59614e['type']=_0x59614e['type']['toUpperCase'](),_0x59614e['hasContent']=!_0xded81d['test'](_0x59614e['type']),_0x445650=_0x59614e['url']['replace'](_0x287371,''),_0x59614e['hasContent']?_0x59614e['data']&&_0x59614e['processData']&&0x0===(_0x59614e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x59614e['data']=_0x59614e['data']['replace'](_0xba3764,'+')):(_0x40e30e=_0x59614e['url']['slice'](_0x445650['length']),_0x59614e['data']&&(_0x445650+=(_0x10d78f['test'](_0x445650)?'&':'?')+_0x59614e['data'],delete _0x59614e['data']),!0x1===_0x59614e['cache']&&(_0x445650=_0x445650['replace'](_0x11ee61,'$1'),_0x40e30e=(_0x10d78f['test'](_0x445650)?'&':'?')+'_='+_0x1a8bf7++ +_0x40e30e),_0x59614e['url']=_0x445650+_0x40e30e),_0x59614e['ifModified']&&(_0x347245['lastModified'][_0x445650]&&_0x10c176['setRequestHeader']('If-Modified-Since',_0x347245['lastModified'][_0x445650]),_0x347245['etag'][_0x445650]&&_0x10c176['setRequestHeader']('If-None-Match',_0x347245['etag'][_0x445650])),(_0x59614e['data']&&_0x59614e['hasContent']&&!0x1!==_0x59614e['contentType']||_0x17d37f['contentType'])&&_0x10c176['setRequestHeader']('Content-Type',_0x59614e['contentType']),_0x10c176['setRequestHeader']('Accept',_0x59614e['dataTypes'][0x0]&&_0x59614e['accepts'][_0x59614e['dataTypes'][0x0]]?_0x59614e['accepts'][_0x59614e['dataTypes'][0x0]]+('*'!==_0x59614e['dataTypes'][0x0]?',\x20'+_0x2a9325+';
\x20q=0.01':''):_0x59614e['accepts']['*']);
for(_0x578513 in _0x59614e['headers'])_0x10c176['setRequestHeader'](_0x578513,_0x59614e['headers'][_0x578513]);
if(_0x59614e['beforeSend']&&(!0x1===_0x59614e['beforeSend']['call'](_0x4c192c,_0x10c176,_0x59614e)||_0x26d2f9))return _0x10c176['abort']();
if(_0x167bdd='abort',_0xf73d6f['add'](_0x59614e['complete']),_0x10c176['done'](_0x59614e['success']),_0x10c176['fail'](_0x59614e['error']),_0x2c3582=_0x3efd9f(_0xc162ef,_0x59614e,_0x17d37f,_0x10c176)){
if(_0x10c176['readyState']=0x1,_0xb3bd2b&&_0x4d0edd['trigger']('ajaxSend',[_0x10c176,_0x59614e]),_0x26d2f9)return _0x10c176;
_0x59614e['async']&&0x0<_0x59614e['timeout']&&(_0xc14ac1=_0x428938['setTimeout'](function(){
_0x10c176['abort']('timeout');

},_0x59614e['timeout']));
try{
_0x26d2f9=!0x1,_0x2c3582['send'](_0x14b763,_0x5bba26);

}catch(_0xc4b399){
if(_0x26d2f9)throw _0xc4b399;
_0x5bba26(-0x1,_0xc4b399);

}
}else _0x5bba26(-0x1,'No\x20Transport');
return _0x10c176;

},'getJSON':function(_0xab9fc2,_0x4cd70c,_0x52df71){
return _0x347245['get'](_0xab9fc2,_0x4cd70c,_0x52df71,'json');

},'getScript':function(_0x3ea206,_0x3182c9){
return _0x347245['get'](_0x3ea206,void 0x0,_0x3182c9,'script');

}
}),_0x347245['each'](['get','post'],function(_0x34a525,_0x2eaf0a){
_0x347245[_0x2eaf0a]=function(_0x274b64,_0x3e0e45,_0x460201,_0xde3fa8){
return _0x347245['isFunction'](_0x3e0e45)&&(_0xde3fa8=_0xde3fa8||_0x460201,_0x460201=_0x3e0e45,_0x3e0e45=void 0x0),_0x347245['ajax'](_0x347245['extend']({
'url':_0x274b64,'type':_0x2eaf0a,'dataType':_0xde3fa8,'data':_0x3e0e45,'success':_0x460201
},_0x347245['isPlainObject'](_0x274b64)&&_0x274b64));

};

}),_0x347245['_evalUrl']=function(_0x19aefc){
return _0x347245['ajax']({
'url':_0x19aefc,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x347245['fn']['extend']({
'wrapAll':function(_0x4c2680){
var _0x289c16;
return this[0x0]&&(_0x347245['isFunction'](_0x4c2680)&&(_0x4c2680=_0x4c2680['call'](this[0x0])),_0x289c16=_0x347245(_0x4c2680,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x289c16['insertBefore'](this[0x0]),_0x289c16['map'](function(){
for(var _0x2ac2d1=this;
_0x2ac2d1['firstElementChild'];
)_0x2ac2d1=_0x2ac2d1['firstElementChild'];
return _0x2ac2d1;

})['append'](this)),this;

},'wrapInner':function(_0x2b90c2){
return _0x347245['isFunction'](_0x2b90c2)?this['each'](function(_0x56f047){
_0x347245(this)['wrapInner'](_0x2b90c2['call'](this,_0x56f047));

}):this['each'](function(){
var _0x5daac5=_0x347245(this),_0x4407a2=_0x5daac5['contents']();
_0x4407a2['length']?_0x4407a2['wrapAll'](_0x2b90c2):_0x5daac5['append'](_0x2b90c2);

});

},'wrap':function(_0x3c6cb1){
var _0xc58162=_0x347245['isFunction'](_0x3c6cb1);
return this['each'](function(_0x3ce493){
_0x347245(this)['wrapAll'](_0xc58162?_0x3c6cb1['call'](this,_0x3ce493):_0x3c6cb1);

});

},'unwrap':function(_0x4a6ec0){
return this['parent'](_0x4a6ec0)['not']('body')['each'](function(){
_0x347245(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x347245['expr']['pseudos']['hidden']=function(_0x2f4bbd){
return!_0x347245['expr']['pseudos']['visible'](_0x2f4bbd);

},_0x347245['expr']['pseudos']['visible']=function(_0x3b5a0d){
return!(!_0x3b5a0d['offsetWidth']&&!_0x3b5a0d['offsetHeight']&&!_0x3b5a0d['getClientRects']()['length']);

},_0x347245['ajaxSettings']['xhr']=function(){
try{
return new _0x428938['XMLHttpRequest']();

}catch(_0xd13212){

}
};
var _0x25e977={
'0':0xc8,0x4c7:0xcc
},_0x24ed4b=_0x347245['ajaxSettings']['xhr']();
_0x3b9ed8['cors']=!!_0x24ed4b&&'withCredentials'in _0x24ed4b,_0x3b9ed8['ajax']=_0x24ed4b=!!_0x24ed4b,_0x347245['ajaxTransport'](function(_0x4fea15){
var _0x34e54d,_0x389348;
if(_0x3b9ed8['cors']||_0x24ed4b&&!_0x4fea15['crossDomain'])return{
'send':function(_0x58f754,_0x158bba){
var _0x500b63,_0x9fcec5=_0x4fea15['xhr']();
if(_0x9fcec5['open'](_0x4fea15['type'],_0x4fea15['url'],_0x4fea15['async'],_0x4fea15['username'],_0x4fea15['password']),_0x4fea15['xhrFields']){
for(_0x500b63 in _0x4fea15['xhrFields'])_0x9fcec5[_0x500b63]=_0x4fea15['xhrFields'][_0x500b63];

}_0x4fea15['mimeType']&&_0x9fcec5['overrideMimeType']&&_0x9fcec5['overrideMimeType'](_0x4fea15['mimeType']),_0x4fea15['crossDomain']||_0x58f754['X-Requested-With']||(_0x58f754['X-Requested-With']='XMLHttpRequest');
for(_0x500b63 in _0x58f754)_0x9fcec5['setRequestHeader'](_0x500b63,_0x58f754[_0x500b63]);
_0x34e54d=function(_0x2cdca6){
return function(){
_0x34e54d&&(_0x34e54d=_0x389348=_0x9fcec5['onload']=_0x9fcec5['onerror']=_0x9fcec5['onabort']=_0x9fcec5['onreadystatechange']=null,'abort'===_0x2cdca6?_0x9fcec5['abort']():'error'===_0x2cdca6?'number'!=typeof _0x9fcec5['status']?_0x158bba(0x0,'error'):_0x158bba(_0x9fcec5['status'],_0x9fcec5['statusText']):_0x158bba(_0x25e977[_0x9fcec5['status']]||_0x9fcec5['status'],_0x9fcec5['statusText'],'text'!==(_0x9fcec5['responseType']||'text')||'string'!=typeof _0x9fcec5['responseText']?{
'binary':_0x9fcec5['response']
}:{
'text':_0x9fcec5['responseText']
},_0x9fcec5['getAllResponseHeaders']()));

};

},_0x9fcec5['onload']=_0x34e54d(),_0x389348=_0x9fcec5['onerror']=_0x34e54d('error'),void 0x0!==_0x9fcec5['onabort']?_0x9fcec5['onabort']=_0x389348:_0x9fcec5['onreadystatechange']=function(){
0x4===_0x9fcec5['readyState']&&_0x428938['setTimeout'](function(){
_0x34e54d&&_0x389348();

});

},_0x34e54d=_0x34e54d('abort');
try{
_0x9fcec5['send'](_0x4fea15['hasContent']&&_0x4fea15['data']||null);

}catch(_0x3e6978){
if(_0x34e54d)throw _0x3e6978;

}
},'abort':function(){
_0x34e54d&&_0x34e54d();

}
};

}),_0x347245['ajaxPrefilter'](function(_0x4fa980){
_0x4fa980['crossDomain']&&(_0x4fa980['contents']['script']=!0x1);

}),_0x347245['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x189cd3){
return _0x347245['globalEval'](_0x189cd3),_0x189cd3;

}
}
}),_0x347245['ajaxPrefilter']('script',function(_0x14bc70){
void 0x0===_0x14bc70['cache']&&(_0x14bc70['cache']=!0x1),_0x14bc70['crossDomain']&&(_0x14bc70['type']='GET');

}),_0x347245['ajaxTransport']('script',function(_0x35634a){
if(_0x35634a['crossDomain']){
var _0x5f2433,_0x198b08;
return{
'send':function(_0x3b7a78,_0x1026ee){
_0x5f2433=_0x347245('<script>')['prop']({
'charset':_0x35634a['scriptCharset'],'src':_0x35634a['url']
})['on']('load\x20error',_0x198b08=function(_0x7683a5){
_0x5f2433['remove'](),_0x198b08=null,_0x7683a5&&_0x1026ee('error'===_0x7683a5['type']?0x194:0xc8,_0x7683a5['type']);

}),_0x4ce14a['head']['appendChild'](_0x5f2433[0x0]);

},'abort':function(){
_0x198b08&&_0x198b08();

}
};

}
});
var _0x2ca996=[],_0x8c8446=/(=)\?(?=&|$)|\?\?/;
_0x347245['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x3e5e23=_0x2ca996['pop']()||_0x347245['expando']+'_'+_0x1a8bf7++;
return this[_0x3e5e23]=!0x0,_0x3e5e23;

}
}),_0x347245['ajaxPrefilter']('json\x20jsonp',function(_0x45200a,_0x1da6f7,_0x4d58ae){
var _0xb506e9,_0x3a645d,_0x17451d,_0xe8d308=!0x1!==_0x45200a['jsonp']&&(_0x8c8446['test'](_0x45200a['url'])?'url':'string'==typeof _0x45200a['data']&&0x0===(_0x45200a['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x8c8446['test'](_0x45200a['data'])&&'data');
if(_0xe8d308||'jsonp'===_0x45200a['dataTypes'][0x0])return _0xb506e9=_0x45200a['jsonpCallback']=_0x347245['isFunction'](_0x45200a['jsonpCallback'])?_0x45200a['jsonpCallback']():_0x45200a['jsonpCallback'],_0xe8d308?_0x45200a[_0xe8d308]=_0x45200a[_0xe8d308]['replace'](_0x8c8446,'$1'+_0xb506e9):!0x1!==_0x45200a['jsonp']&&(_0x45200a['url']+=(_0x10d78f['test'](_0x45200a['url'])?'&':'?')+_0x45200a['jsonp']+'='+_0xb506e9),_0x45200a['converters']['script\x20json']=function(){
return _0x17451d||_0x347245['error'](_0xb506e9+'\x20was\x20not\x20called'),_0x17451d[0x0];

},_0x45200a['dataTypes'][0x0]='json',_0x3a645d=_0x428938[_0xb506e9],_0x428938[_0xb506e9]=function(){
_0x17451d=arguments;

},_0x4d58ae['always'](function(){
void 0x0===_0x3a645d?_0x347245(_0x428938)['removeProp'](_0xb506e9):_0x428938[_0xb506e9]=_0x3a645d,_0x45200a[_0xb506e9]&&(_0x45200a['jsonpCallback']=_0x1da6f7['jsonpCallback'],_0x2ca996['push'](_0xb506e9)),_0x17451d&&_0x347245['isFunction'](_0x3a645d)&&_0x3a645d(_0x17451d[0x0]),_0x17451d=_0x3a645d=void 0x0;

}),'script';

});
var _0x3d24a7=_0x3b9ed8,_0x223f0d,_0x4e829c=_0x4ce14a['implementation']['createHTMLDocument']('')['body'];
_0x223f0d=(_0x4e829c['innerHTML']='<form></form><form></form>',0x2===_0x4e829c['childNodes']['length']),_0x3d24a7['createHTMLDocument']=_0x223f0d,_0x347245['parseHTML']=function(_0x3aa542,_0x25a0f7,_0x292b1c){
if('string'!=typeof _0x3aa542)return[];
'boolean'==typeof _0x25a0f7&&(_0x292b1c=_0x25a0f7,_0x25a0f7=!0x1);
var _0x21309f,_0x1f523d,_0x5e5686;
return _0x25a0f7||(_0x3b9ed8['createHTMLDocument']?(_0x25a0f7=_0x4ce14a['implementation']['createHTMLDocument'](''),_0x21309f=_0x25a0f7['createElement']('base'),_0x21309f['href']=_0x4ce14a['location']['href'],_0x25a0f7['head']['appendChild'](_0x21309f)):_0x25a0f7=_0x4ce14a),_0x1f523d=_0x15fc4d['exec'](_0x3aa542),_0x5e5686=!_0x292b1c&&[],_0x1f523d?[_0x25a0f7['createElement'](_0x1f523d[0x1])]:(_0x1f523d=_0x2be50b([_0x3aa542],_0x25a0f7,_0x5e5686),_0x5e5686&&_0x5e5686['length']&&_0x347245(_0x5e5686)['remove'](),_0x347245['merge']([],_0x1f523d['childNodes']));

},_0x347245['fn']['load']=function(_0x13d7fc,_0xb8d1c8,_0x4a207e){
var _0x283258,_0x2e723c,_0x316068,_0x5380b9=this,_0x3ceadc=_0x13d7fc['indexOf']('\x20');
return-0x1<_0x3ceadc&&(_0x283258=_0x138581(_0x13d7fc['slice'](_0x3ceadc)),_0x13d7fc=_0x13d7fc['slice'](0x0,_0x3ceadc)),_0x347245['isFunction'](_0xb8d1c8)?(_0x4a207e=_0xb8d1c8,_0xb8d1c8=void 0x0):_0xb8d1c8&&'object'==typeof _0xb8d1c8&&(_0x2e723c='POST'),0x0<_0x5380b9['length']&&_0x347245['ajax']({
'url':_0x13d7fc,'type':_0x2e723c||'GET','dataType':'html','data':_0xb8d1c8
})['done'](function(_0x25f6ff){
_0x316068=arguments,_0x5380b9['html'](_0x283258?_0x347245('<div>')['append'](_0x347245['parseHTML'](_0x25f6ff))['find'](_0x283258):_0x25f6ff);

})['always'](_0x4a207e&&function(_0x28ab98,_0x50dce3){
_0x5380b9['each'](function(){
_0x4a207e['apply'](this,_0x316068||[_0x28ab98['responseText'],_0x50dce3,_0x28ab98]);

});

}),this;

},_0x347245['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x154ab6,_0x563ba6){
_0x347245['fn'][_0x563ba6]=function(_0x23d2df){
return this['on'](_0x563ba6,_0x23d2df);

};

}),_0x347245['expr']['pseudos']['animated']=function(_0x1922c7){
return _0x347245['grep'](_0x347245['timers'],function(_0x4d0af1){
return _0x1922c7===_0x4d0af1['elem'];

})['length'];

},_0x347245['offset']={
'setOffset':function(_0x558f94,_0x422c1f,_0x1c768d){
var _0xeb3920,_0x850713,_0x23a842,_0x49ca2d,_0x286aef,_0x2e7e11,_0x5461a9=_0x347245['css'](_0x558f94,'position'),_0x49a1e3=_0x347245(_0x558f94),_0x3810be={

};
'static'===_0x5461a9&&(_0x558f94['style']['position']='relative'),_0x286aef=_0x49a1e3['offset'](),_0x23a842=_0x347245['css'](_0x558f94,'top'),_0x2e7e11=_0x347245['css'](_0x558f94,'left'),('absolute'===_0x5461a9||'fixed'===_0x5461a9)&&-0x1<(_0x23a842+_0x2e7e11)['indexOf']('auto')?(_0xeb3920=_0x49a1e3['position'](),_0x49ca2d=_0xeb3920['top'],_0x850713=_0xeb3920['left']):(_0x49ca2d=parseFloat(_0x23a842)||0x0,_0x850713=parseFloat(_0x2e7e11)||0x0),_0x347245['isFunction'](_0x422c1f)&&(_0x422c1f=_0x422c1f['call'](_0x558f94,_0x1c768d,_0x347245['extend']({

},_0x286aef))),null!=_0x422c1f['top']&&(_0x3810be['top']=_0x422c1f['top']-_0x286aef['top']+_0x49ca2d),null!=_0x422c1f['left']&&(_0x3810be['left']=_0x422c1f['left']-_0x286aef['left']+_0x850713),'using'in _0x422c1f?_0x422c1f['using']['call'](_0x558f94,_0x3810be):_0x49a1e3['css'](_0x3810be);

}
},_0x347245['fn']['extend']({
'offset':function(_0x5ef59a){
if(arguments['length'])return void 0x0===_0x5ef59a?this:this['each'](function(_0x3345e9){
_0x347245['offset']['setOffset'](this,_0x5ef59a,_0x3345e9);

});
var _0xe6a432,_0x2afbf1,_0x4c325f,_0x10be4f,_0x33088b=this[0x0];
if(_0x33088b)return _0x33088b['getClientRects']()['length']?(_0x4c325f=_0x33088b['getBoundingClientRect'](),_0xe6a432=_0x33088b['ownerDocument'],_0x2afbf1=_0xe6a432['documentElement'],_0x10be4f=_0xe6a432['defaultView'],{
'top':_0x4c325f['top']+_0x10be4f['pageYOffset']-_0x2afbf1['clientTop'],'left':_0x4c325f['left']+_0x10be4f['pageXOffset']-_0x2afbf1['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4ce889,_0x57166b,_0x23c6e1=this[0x0],_0x19df67={
'top':0x0,'left':0x0
};
return'fixed'===_0x347245['css'](_0x23c6e1,'position')?_0x57166b=_0x23c6e1['getBoundingClientRect']():(_0x4ce889=this['offsetParent'](),_0x57166b=this['offset'](),_0x39f823(_0x4ce889[0x0],'html')||(_0x19df67=_0x4ce889['offset']()),_0x19df67={
'top':_0x19df67['top']+_0x347245['css'](_0x4ce889[0x0],'borderTopWidth',!0x0),'left':_0x19df67['left']+_0x347245['css'](_0x4ce889[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x57166b['top']-_0x19df67['top']-_0x347245['css'](_0x23c6e1,'marginTop',!0x0),'left':_0x57166b['left']-_0x19df67['left']-_0x347245['css'](_0x23c6e1,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4966c8=this['offsetParent'];
_0x4966c8&&'static'===_0x347245['css'](_0x4966c8,'position');
)_0x4966c8=_0x4966c8['offsetParent'];
return _0x4966c8||_0x35ac68;

});

}
}),_0x347245['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x170991,_0x49a15a){
var _0xdbe128='pageYOffset'===_0x49a15a;
_0x347245['fn'][_0x170991]=function(_0x2c7c74){
return _0xa9b551(this,function(_0x540aff,_0x35432b,_0x597902){
var _0x1755ea;
return _0x347245['isWindow'](_0x540aff)?_0x1755ea=_0x540aff:0x9===_0x540aff['nodeType']&&(_0x1755ea=_0x540aff['defaultView']),void 0x0===_0x597902?_0x1755ea?_0x1755ea[_0x49a15a]:_0x540aff[_0x35432b]:void(_0x1755ea?_0x1755ea['scrollTo'](_0xdbe128?_0x1755ea['pageXOffset']:_0x597902,_0xdbe128?_0x597902:_0x1755ea['pageYOffset']):_0x540aff[_0x35432b]=_0x597902);

},_0x170991,_0x2c7c74,arguments['length']);

};

}),_0x347245['each'](['top','left'],function(_0x433e89,_0x3f8b4f){
_0x347245['cssHooks'][_0x3f8b4f]=_0x4e75cb(_0x3b9ed8['pixelPosition'],function(_0xff6689,_0x5b1aae){
if(_0x5b1aae)return _0x5b1aae=_0x5bfd18(_0xff6689,_0x3f8b4f),_0x58cd26['test'](_0x5b1aae)?_0x347245(_0xff6689)['position']()[_0x3f8b4f]+'px':_0x5b1aae;

});

}),_0x347245['each']({
'Height':'height','Width':'width'
},function(_0x5307f3,_0x210478){
_0x347245['each']({
'padding':'inner'+_0x5307f3,'content':_0x210478,'':'outer'+_0x5307f3
},function(_0x52abed,_0x388719){
_0x347245['fn'][_0x388719]=function(_0x3a18c0,_0x4220d7){
var _0x3dfe97=arguments['length']&&(_0x52abed||'boolean'!=typeof _0x3a18c0),_0x7d6dd4=_0x52abed||(!0x0===_0x3a18c0||!0x0===_0x4220d7?'margin':'border');
return _0xa9b551(this,function(_0x3062e0,_0x3e22d5,_0x361263){
var _0x3b1d67;
return _0x347245['isWindow'](_0x3062e0)?0x0===_0x388719['indexOf']('outer')?_0x3062e0['inner'+_0x5307f3]:_0x3062e0['document']['documentElement']['client'+_0x5307f3]:0x9===_0x3062e0['nodeType']?(_0x3b1d67=_0x3062e0['documentElement'],Math['max'](_0x3062e0['body']['scroll'+_0x5307f3],_0x3b1d67['scroll'+_0x5307f3],_0x3062e0['body']['offset'+_0x5307f3],_0x3b1d67['offset'+_0x5307f3],_0x3b1d67['client'+_0x5307f3])):void 0x0===_0x361263?_0x347245['css'](_0x3062e0,_0x3e22d5,_0x7d6dd4):_0x347245['style'](_0x3062e0,_0x3e22d5,_0x361263,_0x7d6dd4);

},_0x210478,_0x3dfe97?_0x3a18c0:void 0x0,_0x3dfe97);

};

});

}),_0x347245['fn']['extend']({
'bind':function(_0x521190,_0x2e91ab,_0x46e8e0){
return this['on'](_0x521190,null,_0x2e91ab,_0x46e8e0);

},'unbind':function(_0x1ad138,_0x5c329c){
return this['off'](_0x1ad138,null,_0x5c329c);

},'delegate':function(_0x20fe23,_0x5144a2,_0x326a49,_0xb61382){
return this['on'](_0x5144a2,_0x20fe23,_0x326a49,_0xb61382);

},'undelegate':function(_0x2142f3,_0x1c30c7,_0x3f5965){
return 0x1===arguments['length']?this['off'](_0x2142f3,'**'):this['off'](_0x1c30c7,_0x2142f3||'**',_0x3f5965);

}
}),_0x347245['holdReady']=function(_0x4c0499){
_0x4c0499?_0x347245['readyWait']++:_0x347245['ready'](!0x0);

},_0x347245['isArray']=Array['isArray'],_0x347245['parseJSON']=JSON['parse'],_0x347245['nodeName']=_0x39f823,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x347245;

});
var _0x1f21e0=_0x428938['jQuery'],_0x7472dd=_0x428938['$'];
return _0x347245['noConflict']=function(_0xd2cd7){
return _0x428938['$']===_0x347245&&(_0x428938['$']=_0x7472dd),_0xd2cd7&&_0x428938['jQuery']===_0x347245&&(_0x428938['jQuery']=_0x1f21e0),_0x347245;

},_0x43e203||(_0x428938['jQuery']=_0x428938['$']=_0x347245),_0x347245;

});
function getInternetExplorerVersion(){
var _0xc05ab8=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0xc05ab8=parseFloat(RegExp['$1'])),_0xc05ab8;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x429ff1){
for(var _0x1a5c46=window['location']['search']['substring'](0x1)['split']('&'),_0x47c88f=0x0;
_0x47c88f<_0x1a5c46['length'];
_0x47c88f++){
var _0x4b900a=_0x1a5c46[_0x47c88f]['match'](/([^=]+?)=(.+)/);
if(_0x4b900a&&decodeURIComponent(_0x4b900a[0x1])==_0x429ff1)return decodeURIComponent(_0x4b900a[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x23923a,_0x5783fd){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x5783fd||null,this['settings']={

};
for(var _0x18e158 in this['defaults'])this['settings'][_0x18e158]=this['defaults'][_0x18e158];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x23923a)){
for(var _0x21babe in _0x23923a)this['settings'][_0x21babe]=_0x23923a[_0x21babe];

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
var _0x120d4b=this,_0x1da6dd=this['settings'],_0x374489={

},_0x3ad666;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x374489=jukebox['Manager']['features']);
if(!0x0===_0x374489['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x2f1175=function(_0x23e195){
_0x120d4b['__addToManager'](_0x23e195);

};
this['context']['addEventListener']('canplaythrough',_0x2f1175,!0x0),window['setTimeout'](function(){
_0x120d4b['context']['removeEventListener']('canplaythrough',_0x2f1175,!0x0),_0x2f1175('timeout');

},_0x1da6dd['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x3ad666 in this['HTML5API'])this[_0x3ad666]=this['HTML5API'][_0x3ad666];
0x1<_0x374489['channels']?!0x0===_0x1da6dd['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x1da6dd['spritemap'][_0x1da6dd['autoplay']]&&this['play'](_0x1da6dd['autoplay']):0x1===_0x374489['channels']&&void 0x0!==_0x1da6dd['spritemap'][_0x1da6dd['autoplay']]&&(this['backgroundMusic']=_0x1da6dd['spritemap'][_0x1da6dd['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x1da6dd['autoplay'])),0x1==_0x374489['channels']&&!0x0!==_0x1da6dd['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x120d4b['isPlaying']&&(_0x120d4b['pause'](),_0x120d4b['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x120d4b['__wasAutoPaused']&&(_0x120d4b['resume'](),delete _0x120d4b['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x374489['flashaudio']){
for(_0x3ad666 in this['FLASHAPI'])this[_0x3ad666]=this['FLASHAPI'][_0x3ad666];
_0x374489=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x1da6dd['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x374489),!0x0===_0x1da6dd['autoplay']?this['play'](0x0):_0x1da6dd['spritemap'][_0x1da6dd['autoplay']]&&this['play'](_0x1da6dd['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x365382){
var _0x2dbe68,_0x518691=this['settings']['flashMediaElement'],_0x302d70,_0x904f20={
'flashvars':_0x365382['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2dbe68=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2dbe68);
var _0xeada69=document['createElement']('object');
_0xeada69['id']='jukebox-flashstream-'+this['id'],_0xeada69['setAttribute']('type','application/x-shockwave-flash'),_0xeada69['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0xeada69['setAttribute']('width','0'),_0xeada69['setAttribute']('height','0'),_0x904f20['movie']=_0x518691+'?x='+(Date['now']?Date['now']():+new Date()),_0x904f20['flashvars']=_0x365382['join']('&amp;
');
for(_0x302d70 in _0x904f20)_0x365382=document['createElement']('param'),_0x365382['setAttribute']('name',_0x302d70),_0x365382['setAttribute']('value',_0x904f20[_0x302d70]),_0xeada69['appendChild'](_0x365382);
_0x2dbe68['outerHTML']=_0xeada69['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2dbe68=document['createElement']('embed'),_0x2dbe68['id']='jukebox-flashstream-'+this['id'],_0x2dbe68['setAttribute']('type','application/x-shockwave-flash'),_0x2dbe68['setAttribute']('width','100'),_0x2dbe68['setAttribute']('height','100'),_0x904f20['play']=!0x1,_0x904f20['loop']=!0x1,_0x904f20['src']=_0x518691+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x302d70 in _0x904f20)_0x2dbe68['setAttribute'](_0x302d70,_0x904f20[_0x302d70]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2dbe68),this['context']=_0x2dbe68;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4e1b12=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4e1b12,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4e1b12-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x5640fc,_0x3e3bf8){
if(null!==this['isPlaying']&&!0x0!==_0x3e3bf8)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x5640fc,this['id']);
else{
var _0x4e5257=this['settings']['spritemap'],_0x6d70e3;
if(void 0x0!==_0x4e5257[_0x5640fc])_0x6d70e3=_0x4e5257[_0x5640fc]['start'];
else{
if('number'===typeof _0x5640fc){
_0x6d70e3=_0x5640fc;
for(var _0x15704d in _0x4e5257)if(_0x6d70e3>=_0x4e5257[_0x15704d]['start']&&_0x6d70e3<=_0x4e5257[_0x15704d]['end']){
_0x5640fc=_0x15704d;
break;

}
}
}void 0x0!==_0x6d70e3&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x4e5257[_0x5640fc])&&(this['isPlaying']=this['settings']['spritemap'][_0x5640fc],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x6d70e3));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x4375a8){
_0x4375a8='number'===typeof _0x4375a8?_0x4375a8:this['__lastPosition'];
if(null!==_0x4375a8)return this['play'](_0x4375a8),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1e4a8d){
return this['context']['volume']=_0x1e4a8d,0.0001>Math['abs'](this['context']['volume']-_0x1e4a8d)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x4f78b1){
try{
return this['context']['currentTime']=_0x4f78b1,!0x0;

}catch(_0x415765){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4fab51){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4fab51),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x222c5b){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x222c5b):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4c49ed){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x4db761 in this['defaults'])this['settings'][_0x4db761]=this['defaults'][_0x4db761];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4c49ed)){
for(var _0x23c499 in _0x4c49ed)this['settings'][_0x23c499]=_0x4c49ed[_0x23c499];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4ba979=window['Audio']&&new Audio();
if(_0x4ba979&&_0x4ba979['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x124cdf=[{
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
}],_0x1faab2,_0x3df662,_0x385def=0x0,_0x13bb0a=_0x124cdf['length'];
_0x385def<_0x13bb0a;
_0x385def++)if(_0x3df662=_0x124cdf[_0x385def]['e'],_0x124cdf[_0x385def]['m']['length']&&'object'===typeof _0x124cdf[_0x385def]['m']){
for(var _0x4b7166=0x0,_0x3e65cc=_0x124cdf[_0x385def]['m']['length'];
_0x4b7166<_0x3e65cc;
_0x4b7166++)if(_0x1faab2=_0x124cdf[_0x385def]['m'][_0x4b7166],''!==_0x4ba979['canPlayType'](_0x1faab2)){
this['codecs'][_0x3df662]=_0x1faab2;
break;

}else this['codecs'][_0x3df662]||(this['codecs'][_0x3df662]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x4ba979['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x4ba979['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x171491){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4b70cc){
return this['__players']&&void 0x0!==this['__players'][_0x4b70cc]?this['__players'][_0x4b70cc]:null;

},'__getClone':function(_0x5e3439,_0x3830e1){
for(var _0x3c05f4 in this['__clones']){
var _0xe7a7d2=this['__clones'][_0x3c05f4];
if(null===_0xe7a7d2['isPlaying']&&_0xe7a7d2['origin']===_0x5e3439)return _0xe7a7d2;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3830e1)){
_0x3c05f4={

};
for(var _0x1602d5 in _0x3830e1)_0x3c05f4[_0x1602d5]=_0x3830e1[_0x1602d5];
return _0x3c05f4['autoplay']=!0x1,_0x1602d5=new jukebox['Player'](_0x3c05f4,_0x5e3439),_0x1602d5['isClone']=!0x0,_0x1602d5['wasReady']=!0x1,this['__clones'][_0x1602d5['id']]=_0x1602d5;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xa6c538=this['__queue'][0x0],_0x52356a=this['__getPlayerById'](_0xa6c538['origin']);
if(null!==_0x52356a){
var _0x4b9c0d=this['__getClone'](_0xa6c538['origin'],_0x52356a['settings']);
null!==_0x4b9c0d&&(!0x0===this['features']['volume']&&(_0x52356a=this['__players'][_0xa6c538['origin']])&&_0x4b9c0d['setVolume'](_0x52356a['getVolume']()),this['add'](_0x4b9c0d),_0x4b9c0d['play'](_0xa6c538['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x4b9c0d in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xa6c538=this['__queue'][0x0],_0x52356a=this['__getPlayerById'](_0xa6c538['origin']),null!==_0x52356a&&_0x52356a['play'](_0xa6c538['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xa6c538=this['__players'][_0x4b9c0d],_0x52356a=_0xa6c538['getCurrentTime']()||0x0,_0xa6c538['isPlaying']&&!0x1===_0xa6c538['wasReady']?_0xa6c538['wasReady']=_0xa6c538['setCurrentTime'](_0xa6c538['isPlaying']['start']):_0xa6c538['isPlaying']&&!0x0===_0xa6c538['wasReady']?_0x52356a>_0xa6c538['isPlaying']['end']&&(!0x0===_0xa6c538['isPlaying']['loop']?_0xa6c538['play'](_0xa6c538['isPlaying']['start'],!0x0):_0xa6c538['stop']()):_0xa6c538['isClone']&&null===_0xa6c538['isPlaying']?this['remove'](_0xa6c538):void 0x0!==_0xa6c538['backgroundMusic']&&null===_0xa6c538['isPlaying']&&_0x52356a>_0xa6c538['backgroundMusic']['end']&&_0xa6c538['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x4eb59c){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x4eb59c)&&(_0x4eb59c=[_0x4eb59c]);
for(var _0x181c04=0x0,_0x344627=_0x4eb59c['length'];
_0x181c04<_0x344627;
_0x181c04++){
var _0x40c76d=_0x4eb59c[_0x181c04],_0x642a97=_0x40c76d['match'](/\.([^\.]*)$/)[0x1];
if(_0x642a97&&this['codecs'][_0x642a97])return _0x40c76d;

}return null;

},'add':function(_0x5f05cb){
return _0x5f05cb instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5f05cb['id']]?(this['__playersLength']++,this['__players'][_0x5f05cb['id']]=_0x5f05cb,!0x0):!0x1;

},'remove':function(_0x3fe377){
return _0x3fe377 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x3fe377['id']]?(this['__playersLength']--,delete this['__players'][_0x3fe377['id']],!0x0):!0x1;

},'addToQueue':function(_0x54d48e,_0x5aef54){
return('string'===typeof _0x54d48e||'number'===typeof _0x54d48e)&&void 0x0!==this['__players'][_0x5aef54]?(this['__queue']['push']({
'pointer':_0x54d48e,'origin':_0x5aef54
}),!0x0):!0x1;

}
},(function(){
var _0x2d984c=function(){
this['init']();

};
_0x2d984c['prototype']={
'init':function(){
var _0x5224a2=this||_0x209935;
return _0x5224a2['_counter']=0x3e8,_0x5224a2['_html5AudioPool']=[],_0x5224a2['html5PoolSize']=0xa,_0x5224a2['_codecs']={

},_0x5224a2['_howls']=[],_0x5224a2['_muted']=!0x1,_0x5224a2['_volume']=0x1,_0x5224a2['_canPlayEvent']='canplaythrough',_0x5224a2['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x5224a2['masterGain']=null,_0x5224a2['noAudio']=!0x1,_0x5224a2['usingWebAudio']=!0x0,_0x5224a2['autoSuspend']=!0x1,_0x5224a2['ctx']=null,_0x5224a2['autoUnlock']=!0x0,_0x5224a2['_setup'](),_0x5224a2;

},'volume':function(_0x334b24){
var _0x39cfb5=this||_0x209935;
_0x334b24=parseFloat(_0x334b24),_0x39cfb5['ctx']||_0xbb2189();
if('undefined'!==typeof _0x334b24&&0x0<=_0x334b24&&0x1>=_0x334b24){
_0x39cfb5['_volume']=_0x334b24;
if(_0x39cfb5['_muted'])return _0x39cfb5;
_0x39cfb5['usingWebAudio']&&_0x39cfb5['masterGain']['gain']['setValueAtTime'](_0x334b24,_0x209935['ctx']['currentTime']);
for(var _0x124c6e=0x0;
_0x124c6e<_0x39cfb5['_howls']['length'];
_0x124c6e++)if(!_0x39cfb5['_howls'][_0x124c6e]['_webAudio'])for(var _0x5a517e=_0x39cfb5['_howls'][_0x124c6e]['_getSoundIds'](),_0x4ae667=0x0;
_0x4ae667<_0x5a517e['length'];
_0x4ae667++){
var _0xea31cd=_0x39cfb5['_howls'][_0x124c6e]['_soundById'](_0x5a517e[_0x4ae667]);
_0xea31cd&&_0xea31cd['_node']&&(_0xea31cd['_node']['volume']=_0xea31cd['_volume']*_0x334b24);

}return _0x39cfb5;

}return _0x39cfb5['_volume'];

},'mute':function(_0x28819c){
var _0x29cc6d=this||_0x209935;
_0x29cc6d['ctx']||_0xbb2189(),_0x29cc6d['_muted']=_0x28819c,_0x29cc6d['usingWebAudio']&&_0x29cc6d['masterGain']['gain']['setValueAtTime'](_0x28819c?0x0:_0x29cc6d['_volume'],_0x209935['ctx']['currentTime']);
for(var _0x3f5dfc=0x0;
_0x3f5dfc<_0x29cc6d['_howls']['length'];
_0x3f5dfc++)if(!_0x29cc6d['_howls'][_0x3f5dfc]['_webAudio'])for(var _0x50e637=_0x29cc6d['_howls'][_0x3f5dfc]['_getSoundIds'](),_0x2f9410=0x0;
_0x2f9410<_0x50e637['length'];
_0x2f9410++){
var _0x84bc4b=_0x29cc6d['_howls'][_0x3f5dfc]['_soundById'](_0x50e637[_0x2f9410]);
_0x84bc4b&&_0x84bc4b['_node']&&(_0x84bc4b['_node']['muted']=_0x28819c?!0x0:_0x84bc4b['_muted']);

}return _0x29cc6d;

},'stop':function(){
for(var _0x425aaf=this||_0x209935,_0x310d34=0x0;
_0x310d34<_0x425aaf['_howls']['length'];
_0x310d34++)_0x425aaf['_howls'][_0x310d34]['stop']();
return _0x425aaf;

},'unload':function(){
for(var _0x5e16e8=this||_0x209935,_0x4ea84c=_0x5e16e8['_howls']['length']-0x1;
0x0<=_0x4ea84c;
_0x4ea84c--)_0x5e16e8['_howls'][_0x4ea84c]['unload']();
return _0x5e16e8['usingWebAudio']&&_0x5e16e8['ctx']&&'undefined'!==typeof _0x5e16e8['ctx']['close']&&(_0x5e16e8['ctx']['close'](),_0x5e16e8['ctx']=null,_0xbb2189()),_0x5e16e8;

},'codecs':function(_0xbfe358){
return(this||_0x209935)['_codecs'][_0xbfe358['replace'](/^x-/,'')];

},'_setup':function(){
var _0x32e28d=this||_0x209935;
_0x32e28d['state']=_0x32e28d['ctx']?_0x32e28d['ctx']['state']||'suspended':'suspended',_0x32e28d['_autoSuspend']();
if(!_0x32e28d['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x354627=new Audio();
'undefined'===typeof _0x354627['oncanplaythrough']&&(_0x32e28d['_canPlayEvent']='canplay');

}catch(_0x550197){
_0x32e28d['noAudio']=!0x0;

}else _0x32e28d['noAudio']=!0x0;

}try{
_0x354627=new Audio(),_0x354627['muted']&&(_0x32e28d['noAudio']=!0x0);

}catch(_0x288013){

}return _0x32e28d['noAudio']||_0x32e28d['_setupCodecs'](),_0x32e28d;

},'_setupCodecs':function(){
var _0x485cf9=this||_0x209935,_0x28eeb2=null;
try{
_0x28eeb2='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2bacda){
return _0x485cf9;

}if(!_0x28eeb2||'function'!==typeof _0x28eeb2['canPlayType'])return _0x485cf9;
var _0x260b32=_0x28eeb2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x339dd5=_0x485cf9['_navigator']&&_0x485cf9['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x339dd5=_0x339dd5&&0x21>parseInt(_0x339dd5[0x0]['split']('/')[0x1],0xa);
return _0x485cf9['_codecs']={
'mp3':!(_0x339dd5||!_0x260b32&&!_0x28eeb2['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x260b32,'opus':!!_0x28eeb2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x28eeb2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x28eeb2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x28eeb2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x28eeb2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x28eeb2['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x28eeb2['canPlayType']('audio/x-m4a;
')||_0x28eeb2['canPlayType']('audio/m4a;
')||_0x28eeb2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x28eeb2['canPlayType']('audio/x-m4b;
')||_0x28eeb2['canPlayType']('audio/m4b;
')||_0x28eeb2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x28eeb2['canPlayType']('audio/x-mp4;
')||_0x28eeb2['canPlayType']('audio/mp4;
')||_0x28eeb2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x28eeb2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x28eeb2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x28eeb2['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x28eeb2['canPlayType']('audio/x-flac;
')||_0x28eeb2['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x485cf9;

},'_unlockAudio':function(){
var _0x4d355d=this||_0x209935;
if(!_0x4d355d['_audioUnlocked']&&_0x4d355d['ctx']){
_0x4d355d['_audioUnlocked']=!0x1,_0x4d355d['autoUnlock']=!0x1,!_0x4d355d['_mobileUnloaded']&&0xac44!==_0x4d355d['ctx']['sampleRate']&&(_0x4d355d['_mobileUnloaded']=!0x0,_0x4d355d['unload']()),_0x4d355d['_scratchBuffer']=_0x4d355d['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x150e3f=function(){
for(;
_0x4d355d['_html5AudioPool']['length']<_0x4d355d['html5PoolSize'];
)try{
var _0x222188=new Audio();
_0x222188['_unlocked']=!0x0,_0x4d355d['_releaseHtml5Audio'](_0x222188);

}catch(_0x4b9624){
_0x4d355d['noAudio']=!0x0;
break;

}for(_0x222188=0x0;
_0x222188<_0x4d355d['_howls']['length'];
_0x222188++)if(!_0x4d355d['_howls'][_0x222188]['_webAudio'])for(var _0x21bbaf=_0x4d355d['_howls'][_0x222188]['_getSoundIds'](),_0x4b3ea7=0x0;
_0x4b3ea7<_0x21bbaf['length'];
_0x4b3ea7++){
var _0x291bb5=_0x4d355d['_howls'][_0x222188]['_soundById'](_0x21bbaf[_0x4b3ea7]);
_0x291bb5&&_0x291bb5['_node']&&!_0x291bb5['_node']['_unlocked']&&(_0x291bb5['_node']['_unlocked']=!0x0,_0x291bb5['_node']['load']());

}_0x4d355d['_autoResume']();
var _0x40ad7a=_0x4d355d['ctx']['createBufferSource']();
_0x40ad7a['buffer']=_0x4d355d['_scratchBuffer'],_0x40ad7a['connect'](_0x4d355d['ctx']['destination']),'undefined'===typeof _0x40ad7a['start']?_0x40ad7a['noteOn'](0x0):_0x40ad7a['start'](0x0),'function'===typeof _0x4d355d['ctx']['resume']&&_0x4d355d['ctx']['resume'](),_0x40ad7a['onended']=function(){
_0x40ad7a['disconnect'](0x0),_0x4d355d['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x150e3f,!0x0),document['removeEventListener']('touchend',_0x150e3f,!0x0),document['removeEventListener']('click',_0x150e3f,!0x0);
for(var _0x1ebe22=0x0;
_0x1ebe22<_0x4d355d['_howls']['length'];
_0x1ebe22++)_0x4d355d['_howls'][_0x1ebe22]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x150e3f,!0x0),document['addEventListener']('touchend',_0x150e3f,!0x0),document['addEventListener']('click',_0x150e3f,!0x0),_0x4d355d;

}
},'_obtainHtml5Audio':function(){
var _0x18848e=this||_0x209935;
if(_0x18848e['_html5AudioPool']['length'])return _0x18848e['_html5AudioPool']['pop']();
return(_0x18848e=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x18848e instanceof Promise||'function'===typeof _0x18848e['then'])&&_0x18848e['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x461dbd){
var _0x1def82=this||_0x209935;
return _0x461dbd['_unlocked']&&_0x1def82['_html5AudioPool']['push'](_0x461dbd),_0x1def82;

},'_autoSuspend':function(){
var _0x2cc038=this;
if(_0x2cc038['autoSuspend']&&_0x2cc038['ctx']&&'undefined'!==typeof _0x2cc038['ctx']['suspend']&&_0x209935['usingWebAudio']){
for(var _0x1e24a3=0x0;
_0x1e24a3<_0x2cc038['_howls']['length'];
_0x1e24a3++)if(_0x2cc038['_howls'][_0x1e24a3]['_webAudio']){
for(var _0x54d086=0x0;
_0x54d086<_0x2cc038['_howls'][_0x1e24a3]['_sounds']['length'];
_0x54d086++)if(!_0x2cc038['_howls'][_0x1e24a3]['_sounds'][_0x54d086]['_paused'])return _0x2cc038;

}return _0x2cc038['_suspendTimer']&&clearTimeout(_0x2cc038['_suspendTimer']),_0x2cc038['_suspendTimer']=setTimeout(function(){
if(_0x2cc038['autoSuspend']){
_0x2cc038['_suspendTimer']=null,_0x2cc038['state']='suspending';
var _0x35b86a=function(){
_0x2cc038['state']='suspended',_0x2cc038['_resumeAfterSuspend']&&(delete _0x2cc038['_resumeAfterSuspend'],_0x2cc038['_autoResume']());

};
_0x2cc038['ctx']['suspend']()['then'](_0x35b86a,_0x35b86a);

}
},0x7530),_0x2cc038;

}
},'_autoResume':function(){
var _0x5d0ef3=this;
if(_0x5d0ef3['ctx']&&'undefined'!==typeof _0x5d0ef3['ctx']['resume']&&_0x209935['usingWebAudio'])return'running'===_0x5d0ef3['state']&&'interrupted'!==_0x5d0ef3['ctx']['state']&&_0x5d0ef3['_suspendTimer']?(clearTimeout(_0x5d0ef3['_suspendTimer']),_0x5d0ef3['_suspendTimer']=null):'suspended'===_0x5d0ef3['state']||'running'===_0x5d0ef3['state']&&'interrupted'===_0x5d0ef3['ctx']['state']?(_0x5d0ef3['ctx']['resume']()['then'](function(){
_0x5d0ef3['state']='running';
for(var _0x4017f9=0x0;
_0x4017f9<_0x5d0ef3['_howls']['length'];
_0x4017f9++)_0x5d0ef3['_howls'][_0x4017f9]['_emit']('resume');

}),_0x5d0ef3['_suspendTimer']&&(clearTimeout(_0x5d0ef3['_suspendTimer']),_0x5d0ef3['_suspendTimer']=null)):'suspending'===_0x5d0ef3['state']&&(_0x5d0ef3['_resumeAfterSuspend']=!0x0),_0x5d0ef3;

}
};
var _0x209935=new _0x2d984c(),_0x4b2810=function(_0x4ef70e){
!_0x4ef70e['src']||0x0===_0x4ef70e['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4ef70e);

};
_0x4b2810['prototype']={
'init':function(_0x417139){
var _0x37eeb7=this;
return _0x209935['ctx']||_0xbb2189(),_0x37eeb7['_autoplay']=_0x417139['autoplay']||!0x1,_0x37eeb7['_format']='string'!==typeof _0x417139['format']?_0x417139['format']:[_0x417139['format']],_0x37eeb7['_html5']=_0x417139['html5']||!0x1,_0x37eeb7['_muted']=_0x417139['mute']||!0x1,_0x37eeb7['_loop']=_0x417139['loop']||!0x1,_0x37eeb7['_pool']=_0x417139['pool']||0x5,_0x37eeb7['_preload']='boolean'===typeof _0x417139['preload']||'metadata'===_0x417139['preload']?_0x417139['preload']:!0x0,_0x37eeb7['_rate']=_0x417139['rate']||0x1,_0x37eeb7['_sprite']=_0x417139['sprite']||{

},_0x37eeb7['_src']='string'!==typeof _0x417139['src']?_0x417139['src']:[_0x417139['src']],_0x37eeb7['_volume']=void 0x0!==_0x417139['volume']?_0x417139['volume']:0x1,_0x37eeb7['_xhr']={
'method':_0x417139['xhr']&&_0x417139['xhr']['method']?_0x417139['xhr']['method']:'GET','headers':_0x417139['xhr']&&_0x417139['xhr']['headers']?_0x417139['xhr']['headers']:null,'withCredentials':_0x417139['xhr']&&_0x417139['xhr']['withCredentials']?_0x417139['xhr']['withCredentials']:!0x1
},_0x37eeb7['_duration']=0x0,_0x37eeb7['_state']='unloaded',_0x37eeb7['_sounds']=[],_0x37eeb7['_endTimers']={

},_0x37eeb7['_queue']=[],_0x37eeb7['_playLock']=!0x1,_0x37eeb7['_onend']=_0x417139['onend']?[{
'fn':_0x417139['onend']
}]:[],_0x37eeb7['_onfade']=_0x417139['onfade']?[{
'fn':_0x417139['onfade']
}]:[],_0x37eeb7['_onload']=_0x417139['onload']?[{
'fn':_0x417139['onload']
}]:[],_0x37eeb7['_onloaderror']=_0x417139['onloaderror']?[{
'fn':_0x417139['onloaderror']
}]:[],_0x37eeb7['_onplayerror']=_0x417139['onplayerror']?[{
'fn':_0x417139['onplayerror']
}]:[],_0x37eeb7['_onpause']=_0x417139['onpause']?[{
'fn':_0x417139['onpause']
}]:[],_0x37eeb7['_onplay']=_0x417139['onplay']?[{
'fn':_0x417139['onplay']
}]:[],_0x37eeb7['_onstop']=_0x417139['onstop']?[{
'fn':_0x417139['onstop']
}]:[],_0x37eeb7['_onmute']=_0x417139['onmute']?[{
'fn':_0x417139['onmute']
}]:[],_0x37eeb7['_onvolume']=_0x417139['onvolume']?[{
'fn':_0x417139['onvolume']
}]:[],_0x37eeb7['_onrate']=_0x417139['onrate']?[{
'fn':_0x417139['onrate']
}]:[],_0x37eeb7['_onseek']=_0x417139['onseek']?[{
'fn':_0x417139['onseek']
}]:[],_0x37eeb7['_onunlock']=_0x417139['onunlock']?[{
'fn':_0x417139['onunlock']
}]:[],_0x37eeb7['_onresume']=[],_0x37eeb7['_webAudio']=_0x209935['usingWebAudio']&&!_0x37eeb7['_html5'],'undefined'!==typeof _0x209935['ctx']&&_0x209935['ctx']&&_0x209935['autoUnlock']&&_0x209935['_unlockAudio'](),_0x209935['_howls']['push'](_0x37eeb7),_0x37eeb7['_autoplay']&&_0x37eeb7['_queue']['push']({
'event':'play','action':function(){
_0x37eeb7['play']();

}
}),_0x37eeb7['_preload']&&'none'!==_0x37eeb7['_preload']&&_0x37eeb7['load'](),_0x37eeb7;

},'load':function(){
var _0x46f162=null;
if(_0x209935['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5bbf93=0x0;
_0x5bbf93<this['_src']['length'];
_0x5bbf93++){
var _0x4783b0,_0xa2292d;
if(this['_format']&&this['_format'][_0x5bbf93])_0x4783b0=this['_format'][_0x5bbf93];
else{
_0xa2292d=this['_src'][_0x5bbf93];
if('string'!==typeof _0xa2292d){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4783b0=/^data:audio\/([^;
,]+);
/i['exec'](_0xa2292d))||(_0x4783b0=/\.([^.]+)$/['exec'](_0xa2292d['split']('?',0x1)[0x0])),_0x4783b0&&(_0x4783b0=_0x4783b0[0x1]['toLowerCase']());

}_0x4783b0||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4783b0&&_0x209935['codecs'](_0x4783b0)){
_0x46f162=this['_src'][_0x5bbf93];
break;

}
}if(_0x46f162){
this['_src']=_0x46f162,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x46f162['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x3b3977(this);
if(this['_webAudio']){
var _0x5bb0d8=this,_0x51ba0a=_0x5bb0d8['_src'];
if(_0x5ad1ea[_0x51ba0a])_0x5bb0d8['_duration']=_0x5ad1ea[_0x51ba0a]['duration'],_0x173910(_0x5bb0d8);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x51ba0a)){
_0x46f162=atob(_0x51ba0a['split'](',')[0x1]),_0x5bbf93=new Uint8Array(_0x46f162['length']);
for(_0x4783b0=0x0;
_0x4783b0<_0x46f162['length'];
++_0x4783b0)_0x5bbf93[_0x4783b0]=_0x46f162['charCodeAt'](_0x4783b0);
_0x36dde7(_0x5bbf93['buffer'],_0x5bb0d8);

}else{
var _0x585092=new XMLHttpRequest();
_0x585092['open'](_0x5bb0d8['_xhr']['method'],_0x51ba0a,!0x0),_0x585092['withCredentials']=_0x5bb0d8['_xhr']['withCredentials'],_0x585092['responseType']='arraybuffer',_0x5bb0d8['_xhr']['headers']&&Object['keys'](_0x5bb0d8['_xhr']['headers'])['forEach'](function(_0x51c450){
_0x585092['setRequestHeader'](_0x51c450,_0x5bb0d8['_xhr']['headers'][_0x51c450]);

}),_0x585092['onload']=function(){
var _0x2077fd=(_0x585092['status']+'')[0x0];
'0'!==_0x2077fd&&'2'!==_0x2077fd&&'3'!==_0x2077fd?_0x5bb0d8['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x585092['status']+'.'):_0x36dde7(_0x585092['response'],_0x5bb0d8);

},_0x585092['onerror']=function(){
_0x5bb0d8['_webAudio']&&(_0x5bb0d8['_html5']=!0x0,_0x5bb0d8['_webAudio']=!0x1,_0x5bb0d8['_sounds']=[],delete _0x5ad1ea[_0x51ba0a],_0x5bb0d8['load']());

};
try{
_0x585092['send']();

}catch(_0x317823){
_0x585092['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0xe8d622,_0x34bdc3){
var _0x20d36d=this,_0x4ea9ab=null;
if('number'===typeof _0xe8d622)_0x4ea9ab=_0xe8d622,_0xe8d622=null;
else{
if('string'===typeof _0xe8d622&&'loaded'===_0x20d36d['_state']&&!_0x20d36d['_sprite'][_0xe8d622])return null;
if('undefined'===typeof _0xe8d622&&(_0xe8d622='__default',!_0x20d36d['_playLock'])){
for(var _0x5a7716=0x0,_0xebdd58=0x0;
_0xebdd58<_0x20d36d['_sounds']['length'];
_0xebdd58++)_0x20d36d['_sounds'][_0xebdd58]['_paused']&&!_0x20d36d['_sounds'][_0xebdd58]['_ended']&&(_0x5a7716++,_0x4ea9ab=_0x20d36d['_sounds'][_0xebdd58]['_id']);
0x1===_0x5a7716?_0xe8d622=null:_0x4ea9ab=null;

}
}var _0x39006a=_0x4ea9ab?_0x20d36d['_soundById'](_0x4ea9ab):_0x20d36d['_inactiveSound']();
if(!_0x39006a)return null;
_0x4ea9ab&&!_0xe8d622&&(_0xe8d622=_0x39006a['_sprite']||'__default');
if('loaded'!==_0x20d36d['_state']){
_0x39006a['_sprite']=_0xe8d622,_0x39006a['_ended']=!0x1;
var _0x51d299=_0x39006a['_id'];
return _0x20d36d['_queue']['push']({
'event':'play','action':function(){
_0x20d36d['play'](_0x51d299);

}
}),_0x51d299;

}if(_0x4ea9ab&&!_0x39006a['_paused'])return _0x34bdc3||_0x20d36d['_loadQueue']('play'),_0x39006a['_id'];
_0x20d36d['_webAudio']&&_0x209935['_autoResume']();
var _0x239d60=Math['max'](0x0,0x0<_0x39006a['_seek']?_0x39006a['_seek']:_0x20d36d['_sprite'][_0xe8d622][0x0]/0x3e8),_0x54e55b=Math['max'](0x0,(_0x20d36d['_sprite'][_0xe8d622][0x0]+_0x20d36d['_sprite'][_0xe8d622][0x1])/0x3e8-_0x239d60),_0x39e506=0x3e8*_0x54e55b/Math['abs'](_0x39006a['_rate']),_0x39b2bb=_0x20d36d['_sprite'][_0xe8d622][0x0]/0x3e8,_0x381611=(_0x20d36d['_sprite'][_0xe8d622][0x0]+_0x20d36d['_sprite'][_0xe8d622][0x1])/0x3e8;
_0x39006a['_sprite']=_0xe8d622,_0x39006a['_ended']=!0x1;
var _0x3e4e6d=function(){
_0x39006a['_paused']=!0x1,_0x39006a['_seek']=_0x239d60,_0x39006a['_start']=_0x39b2bb,_0x39006a['_stop']=_0x381611,_0x39006a['_loop']=!(!_0x39006a['_loop']&&!_0x20d36d['_sprite'][_0xe8d622][0x2]);

};
if(_0x239d60>=_0x381611)_0x20d36d['_ended'](_0x39006a);
else{
var _0x4123b2=_0x39006a['_node'];
if(_0x20d36d['_webAudio'])_0x4ea9ab=function(){
_0x20d36d['_playLock']=!0x1,_0x3e4e6d(),_0x20d36d['_refreshBuffer'](_0x39006a),_0x4123b2['gain']['setValueAtTime'](_0x39006a['_muted']||_0x20d36d['_muted']?0x0:_0x39006a['_volume'],_0x209935['ctx']['currentTime']),_0x39006a['_playStart']=_0x209935['ctx']['currentTime'],'undefined'===typeof _0x4123b2['bufferSource']['start']?_0x39006a['_loop']?_0x4123b2['bufferSource']['noteGrainOn'](0x0,_0x239d60,0x15180):_0x4123b2['bufferSource']['noteGrainOn'](0x0,_0x239d60,_0x54e55b):_0x39006a['_loop']?_0x4123b2['bufferSource']['start'](0x0,_0x239d60,0x15180):_0x4123b2['bufferSource']['start'](0x0,_0x239d60,_0x54e55b),Infinity!==_0x39e506&&(_0x20d36d['_endTimers'][_0x39006a['_id']]=setTimeout(_0x20d36d['_ended']['bind'](_0x20d36d,_0x39006a),_0x39e506)),_0x34bdc3||setTimeout(function(){
_0x20d36d['_emit']('play',_0x39006a['_id']),_0x20d36d['_loadQueue']();

},0x0);

},'running'===_0x209935['state']&&'interrupted'!==_0x209935['ctx']['state']?_0x4ea9ab():(_0x20d36d['_playLock']=!0x0,_0x20d36d['once']('resume',_0x4ea9ab),_0x20d36d['_clearTimer'](_0x39006a['_id']));
else{
var _0x5eb770=function(){
_0x4123b2['currentTime']=_0x239d60,_0x4123b2['muted']=_0x39006a['_muted']||_0x20d36d['_muted']||_0x209935['_muted']||_0x4123b2['muted'],_0x4123b2['volume']=_0x39006a['_volume']*_0x209935['volume'](),_0x4123b2['playbackRate']=_0x39006a['_rate'];
try{
var _0xec6c25=_0x4123b2['play']();
_0xec6c25&&'undefined'!==typeof Promise&&(_0xec6c25 instanceof Promise||'function'===typeof _0xec6c25['then'])?(_0x20d36d['_playLock']=!0x0,_0x3e4e6d(),_0xec6c25['then'](function(){
_0x20d36d['_playLock']=!0x1,_0x4123b2['_unlocked']=!0x0,_0x34bdc3||(_0x20d36d['_emit']('play',_0x39006a['_id']),_0x20d36d['_loadQueue']());

})['catch'](function(){
_0x20d36d['_playLock']=!0x1,_0x20d36d['_emit']('playerror',_0x39006a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x39006a['_ended']=!0x0,_0x39006a['_paused']=!0x0;

})):_0x34bdc3||(_0x20d36d['_playLock']=!0x1,_0x3e4e6d(),_0x20d36d['_emit']('play',_0x39006a['_id']),_0x20d36d['_loadQueue']()),_0x4123b2['playbackRate']=_0x39006a['_rate'],_0x4123b2['paused']?_0x20d36d['_emit']('playerror',_0x39006a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0xe8d622||_0x39006a['_loop']?_0x20d36d['_endTimers'][_0x39006a['_id']]=setTimeout(_0x20d36d['_ended']['bind'](_0x20d36d,_0x39006a),_0x39e506):(_0x20d36d['_endTimers'][_0x39006a['_id']]=function(){
_0x20d36d['_ended'](_0x39006a),_0x4123b2['removeEventListener']('ended',_0x20d36d['_endTimers'][_0x39006a['_id']],!0x1);

},_0x4123b2['addEventListener']('ended',_0x20d36d['_endTimers'][_0x39006a['_id']],!0x1));

}catch(_0x17e8ab){
_0x20d36d['_emit']('playerror',_0x39006a['_id'],_0x17e8ab);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4123b2['src']&&(_0x4123b2['src']=_0x20d36d['_src'],_0x4123b2['load']()),_0x4ea9ab=window&&window['ejecta']||!_0x4123b2['readyState']&&_0x209935['_navigator']['isCocoonJS'];
if(0x3<=_0x4123b2['readyState']||_0x4ea9ab)_0x5eb770();
else{
_0x20d36d['_playLock']=!0x0;
var _0x3dd5af=function(){
_0x5eb770(),_0x4123b2['removeEventListener'](_0x209935['_canPlayEvent'],_0x3dd5af,!0x1);

};
_0x4123b2['addEventListener'](_0x209935['_canPlayEvent'],_0x3dd5af,!0x1),_0x20d36d['_clearTimer'](_0x39006a['_id']);

}
}return _0x39006a['_id'];

}
},'pause':function(_0x2c9986,_0x15bbe3){
var _0x365934=this;
if('loaded'!==_0x365934['_state']||_0x365934['_playLock'])return _0x365934['_queue']['push']({
'event':'pause','action':function(){
_0x365934['pause'](_0x2c9986);

}
}),_0x365934;
for(var _0x228772=_0x365934['_getSoundIds'](_0x2c9986),_0x9ca6c7=0x0;
_0x9ca6c7<_0x228772['length'];
_0x9ca6c7++){
_0x365934['_clearTimer'](_0x228772[_0x9ca6c7]);
var _0xb4fdae=_0x365934['_soundById'](_0x228772[_0x9ca6c7]);
if(_0xb4fdae&&!_0xb4fdae['_paused']&&(_0xb4fdae['_seek']=_0x365934['seek'](_0x228772[_0x9ca6c7]),_0xb4fdae['_rateSeek']=0x0,_0xb4fdae['_paused']=!0x0,_0x365934['_stopFade'](_0x228772[_0x9ca6c7]),_0xb4fdae['_node'])){
if(_0x365934['_webAudio']){
if(!_0xb4fdae['_node']['bufferSource'])continue;
'undefined'===typeof _0xb4fdae['_node']['bufferSource']['stop']?_0xb4fdae['_node']['bufferSource']['noteOff'](0x0):_0xb4fdae['_node']['bufferSource']['stop'](0x0),_0x365934['_cleanBuffer'](_0xb4fdae['_node']);

}else(!isNaN(_0xb4fdae['_node']['duration'])||Infinity===_0xb4fdae['_node']['duration'])&&_0xb4fdae['_node']['pause']();

}_0x15bbe3||_0x365934['_emit']('pause',_0xb4fdae?_0xb4fdae['_id']:null);

}return _0x365934;

},'stop':function(_0x13daec,_0x513525){
var _0x141214=this;
if('loaded'!==_0x141214['_state']||_0x141214['_playLock'])return _0x141214['_queue']['push']({
'event':'stop','action':function(){
_0x141214['stop'](_0x13daec);

}
}),_0x141214;
for(var _0x4516bd=_0x141214['_getSoundIds'](_0x13daec),_0x5150b6=0x0;
_0x5150b6<_0x4516bd['length'];
_0x5150b6++){
_0x141214['_clearTimer'](_0x4516bd[_0x5150b6]);
var _0x2be527=_0x141214['_soundById'](_0x4516bd[_0x5150b6]);
if(_0x2be527){
_0x2be527['_seek']=_0x2be527['_start']||0x0,_0x2be527['_rateSeek']=0x0,_0x2be527['_paused']=!0x0,_0x2be527['_ended']=!0x0,_0x141214['_stopFade'](_0x4516bd[_0x5150b6]);
if(_0x2be527['_node']){
if(_0x141214['_webAudio'])_0x2be527['_node']['bufferSource']&&('undefined'===typeof _0x2be527['_node']['bufferSource']['stop']?_0x2be527['_node']['bufferSource']['noteOff'](0x0):_0x2be527['_node']['bufferSource']['stop'](0x0),_0x141214['_cleanBuffer'](_0x2be527['_node']));
else{
if(!isNaN(_0x2be527['_node']['duration'])||Infinity===_0x2be527['_node']['duration'])_0x2be527['_node']['currentTime']=_0x2be527['_start']||0x0,_0x2be527['_node']['pause'](),Infinity===_0x2be527['_node']['duration']&&_0x141214['_clearSound'](_0x2be527['_node']);

}
}_0x513525||_0x141214['_emit']('stop',_0x2be527['_id']);

}
}return _0x141214;

},'mute':function(_0x1f3293,_0x20a741){
var _0x7ee583=this;
if('loaded'!==_0x7ee583['_state']||_0x7ee583['_playLock'])return _0x7ee583['_queue']['push']({
'event':'mute','action':function(){
_0x7ee583['mute'](_0x1f3293,_0x20a741);

}
}),_0x7ee583;
if('undefined'===typeof _0x20a741){
if('boolean'===typeof _0x1f3293)_0x7ee583['_muted']=_0x1f3293;
else return _0x7ee583['_muted'];

}for(var _0xf9a832=_0x7ee583['_getSoundIds'](_0x20a741),_0x4e37a9=0x0;
_0x4e37a9<_0xf9a832['length'];
_0x4e37a9++){
var _0x585810=_0x7ee583['_soundById'](_0xf9a832[_0x4e37a9]);
_0x585810&&(_0x585810['_muted']=_0x1f3293,_0x585810['_interval']&&_0x7ee583['_stopFade'](_0x585810['_id']),_0x7ee583['_webAudio']&&_0x585810['_node']?_0x585810['_node']['gain']['setValueAtTime'](_0x1f3293?0x0:_0x585810['_volume'],_0x209935['ctx']['currentTime']):_0x585810['_node']&&(_0x585810['_node']['muted']=_0x209935['_muted']?!0x0:_0x1f3293),_0x7ee583['_emit']('mute',_0x585810['_id']));

}return _0x7ee583;

},'volume':function(){
var _0xc6985c=this,_0x30ecf1=arguments,_0x5389c8,_0x1239a1;
if(0x0===_0x30ecf1['length'])return _0xc6985c['_volume'];
0x1===_0x30ecf1['length']||0x2===_0x30ecf1['length']&&'undefined'===typeof _0x30ecf1[0x1]?0x0<=_0xc6985c['_getSoundIds']()['indexOf'](_0x30ecf1[0x0])?_0x1239a1=parseInt(_0x30ecf1[0x0],0xa):_0x5389c8=parseFloat(_0x30ecf1[0x0]):0x2<=_0x30ecf1['length']&&(_0x5389c8=parseFloat(_0x30ecf1[0x0]),_0x1239a1=parseInt(_0x30ecf1[0x1],0xa));
var _0x59725e;
if('undefined'!==typeof _0x5389c8&&0x0<=_0x5389c8&&0x1>=_0x5389c8){
if('loaded'!==_0xc6985c['_state']||_0xc6985c['_playLock'])return _0xc6985c['_queue']['push']({
'event':'volume','action':function(){
_0xc6985c['volume']['apply'](_0xc6985c,_0x30ecf1);

}
}),_0xc6985c;
'undefined'===typeof _0x1239a1&&(_0xc6985c['_volume']=_0x5389c8),_0x1239a1=_0xc6985c['_getSoundIds'](_0x1239a1);
for(var _0x7f8ac9=0x0;
_0x7f8ac9<_0x1239a1['length'];
_0x7f8ac9++)if(_0x59725e=_0xc6985c['_soundById'](_0x1239a1[_0x7f8ac9]))_0x59725e['_volume']=_0x5389c8,_0x30ecf1[0x2]||_0xc6985c['_stopFade'](_0x1239a1[_0x7f8ac9]),_0xc6985c['_webAudio']&&_0x59725e['_node']&&!_0x59725e['_muted']?_0x59725e['_node']['gain']['setValueAtTime'](_0x5389c8,_0x209935['ctx']['currentTime']):_0x59725e['_node']&&!_0x59725e['_muted']&&(_0x59725e['_node']['volume']=_0x5389c8*_0x209935['volume']()),_0xc6985c['_emit']('volume',_0x59725e['_id']);

}else return(_0x59725e=_0x1239a1?_0xc6985c['_soundById'](_0x1239a1):_0xc6985c['_sounds'][0x0])?_0x59725e['_volume']:0x0;
return _0xc6985c;

},'fade':function(_0x2eccb2,_0x2dd62e,_0x32ffaa,_0x3f9842){
var _0x36a894=this;
if('loaded'!==_0x36a894['_state']||_0x36a894['_playLock'])return _0x36a894['_queue']['push']({
'event':'fade','action':function(){
_0x36a894['fade'](_0x2eccb2,_0x2dd62e,_0x32ffaa,_0x3f9842);

}
}),_0x36a894;
_0x2eccb2=Math['min'](Math['max'](0x0,parseFloat(_0x2eccb2)),0x1),_0x2dd62e=Math['min'](Math['max'](0x0,parseFloat(_0x2dd62e)),0x1),_0x32ffaa=parseFloat(_0x32ffaa),_0x36a894['volume'](_0x2eccb2,_0x3f9842);
for(var _0x280ae5=_0x36a894['_getSoundIds'](_0x3f9842),_0x246011=0x0;
_0x246011<_0x280ae5['length'];
_0x246011++){
var _0x5b6629=_0x36a894['_soundById'](_0x280ae5[_0x246011]);
if(_0x5b6629){
_0x3f9842||_0x36a894['_stopFade'](_0x280ae5[_0x246011]);
if(_0x36a894['_webAudio']&&!_0x5b6629['_muted']){
var _0xd961c2=_0x209935['ctx']['currentTime'],_0x9ac15f=_0xd961c2+_0x32ffaa/0x3e8;
_0x5b6629['_volume']=_0x2eccb2,_0x5b6629['_node']['gain']['setValueAtTime'](_0x2eccb2,_0xd961c2),_0x5b6629['_node']['gain']['linearRampToValueAtTime'](_0x2dd62e,_0x9ac15f);

}_0x36a894['_startFadeInterval'](_0x5b6629,_0x2eccb2,_0x2dd62e,_0x32ffaa,_0x280ae5[_0x246011],'undefined'===typeof _0x3f9842);

}
}return _0x36a894;

},'_startFadeInterval':function(_0x682d5c,_0x2a05c0,_0xbe517a,_0x4377a9,_0x44532b,_0x274c37){
var _0x42065d=this,_0x35912f=_0x2a05c0,_0x1fc537=_0xbe517a-_0x2a05c0;
_0x44532b=Math['abs'](_0x1fc537/0.01),_0x44532b=Math['max'](0x4,0x0<_0x44532b?_0x4377a9/_0x44532b:_0x4377a9);
var _0x7d661c=Date['now']();
_0x682d5c['_fadeTo']=_0xbe517a,_0x682d5c['_interval']=setInterval(function(){
var _0xeb4491=(Date['now']()-_0x7d661c)/_0x4377a9;
_0x7d661c=Date['now'](),_0x35912f+=_0x1fc537*_0xeb4491,_0x35912f=0x0>_0x1fc537?Math['max'](_0xbe517a,_0x35912f):Math['min'](_0xbe517a,_0x35912f),_0x35912f=Math['round'](0x64*_0x35912f)/0x64,_0x42065d['_webAudio']?_0x682d5c['_volume']=_0x35912f:_0x42065d['volume'](_0x35912f,_0x682d5c['_id'],!0x0),_0x274c37&&(_0x42065d['_volume']=_0x35912f);
if(_0xbe517a<_0x2a05c0&&_0x35912f<=_0xbe517a||_0xbe517a>_0x2a05c0&&_0x35912f>=_0xbe517a)clearInterval(_0x682d5c['_interval']),_0x682d5c['_interval']=null,_0x682d5c['_fadeTo']=null,_0x42065d['volume'](_0xbe517a,_0x682d5c['_id']),_0x42065d['_emit']('fade',_0x682d5c['_id']);

},_0x44532b);

},'_stopFade':function(_0x587844){
var _0x3f7eef=this['_soundById'](_0x587844);
return _0x3f7eef&&_0x3f7eef['_interval']&&(this['_webAudio']&&_0x3f7eef['_node']['gain']['cancelScheduledValues'](_0x209935['ctx']['currentTime']),clearInterval(_0x3f7eef['_interval']),_0x3f7eef['_interval']=null,this['volume'](_0x3f7eef['_fadeTo'],_0x587844),_0x3f7eef['_fadeTo']=null,this['_emit']('fade',_0x587844)),this;

},'loop':function(){
var _0x240e53=arguments,_0x44fe0c,_0x8b72cb;
if(0x0===_0x240e53['length'])return this['_loop'];
if(0x1===_0x240e53['length']){
if('boolean'===typeof _0x240e53[0x0])this['_loop']=_0x44fe0c=_0x240e53[0x0];
else return(_0x240e53=this['_soundById'](parseInt(_0x240e53[0x0],0xa)))?_0x240e53['_loop']:!0x1;

}else 0x2===_0x240e53['length']&&(_0x44fe0c=_0x240e53[0x0],_0x8b72cb=parseInt(_0x240e53[0x1],0xa));
_0x8b72cb=this['_getSoundIds'](_0x8b72cb);
for(var _0x375198=0x0;
_0x375198<_0x8b72cb['length'];
_0x375198++)if(_0x240e53=this['_soundById'](_0x8b72cb[_0x375198])){
if(_0x240e53['_loop']=_0x44fe0c,this['_webAudio']&&_0x240e53['_node']&&_0x240e53['_node']['bufferSource']&&(_0x240e53['_node']['bufferSource']['loop']=_0x44fe0c))_0x240e53['_node']['bufferSource']['loopStart']=_0x240e53['_start']||0x0,_0x240e53['_node']['bufferSource']['loopEnd']=_0x240e53['_stop'];

}return this;

},'rate':function(){
var _0x2c6d2e=this,_0x3a3cf8=arguments,_0x283fc8,_0xeac882;
0x0===_0x3a3cf8['length']?_0xeac882=_0x2c6d2e['_sounds'][0x0]['_id']:0x1===_0x3a3cf8['length']?0x0<=_0x2c6d2e['_getSoundIds']()['indexOf'](_0x3a3cf8[0x0])?_0xeac882=parseInt(_0x3a3cf8[0x0],0xa):_0x283fc8=parseFloat(_0x3a3cf8[0x0]):0x2===_0x3a3cf8['length']&&(_0x283fc8=parseFloat(_0x3a3cf8[0x0]),_0xeac882=parseInt(_0x3a3cf8[0x1],0xa));
var _0x298d5a;
if('number'===typeof _0x283fc8){
if('loaded'!==_0x2c6d2e['_state']||_0x2c6d2e['_playLock'])return _0x2c6d2e['_queue']['push']({
'event':'rate','action':function(){
_0x2c6d2e['rate']['apply'](_0x2c6d2e,_0x3a3cf8);

}
}),_0x2c6d2e;
'undefined'===typeof _0xeac882&&(_0x2c6d2e['_rate']=_0x283fc8),_0xeac882=_0x2c6d2e['_getSoundIds'](_0xeac882);
for(var _0x151894=0x0;
_0x151894<_0xeac882['length'];
_0x151894++)if(_0x298d5a=_0x2c6d2e['_soundById'](_0xeac882[_0x151894])){
_0x2c6d2e['playing'](_0xeac882[_0x151894])&&(_0x298d5a['_rateSeek']=_0x2c6d2e['seek'](_0xeac882[_0x151894]),_0x298d5a['_playStart']=_0x2c6d2e['_webAudio']?_0x209935['ctx']['currentTime']:_0x298d5a['_playStart']),_0x298d5a['_rate']=_0x283fc8,_0x2c6d2e['_webAudio']&&_0x298d5a['_node']&&_0x298d5a['_node']['bufferSource']?_0x298d5a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x283fc8,_0x209935['ctx']['currentTime']):_0x298d5a['_node']&&(_0x298d5a['_node']['playbackRate']=_0x283fc8);
var _0x2436ca=_0x2c6d2e['seek'](_0xeac882[_0x151894]),_0x2436ca=0x3e8*((_0x2c6d2e['_sprite'][_0x298d5a['_sprite']][0x0]+_0x2c6d2e['_sprite'][_0x298d5a['_sprite']][0x1])/0x3e8-_0x2436ca)/Math['abs'](_0x298d5a['_rate']);
if(_0x2c6d2e['_endTimers'][_0xeac882[_0x151894]]||!_0x298d5a['_paused'])_0x2c6d2e['_clearTimer'](_0xeac882[_0x151894]),_0x2c6d2e['_endTimers'][_0xeac882[_0x151894]]=setTimeout(_0x2c6d2e['_ended']['bind'](_0x2c6d2e,_0x298d5a),_0x2436ca);
_0x2c6d2e['_emit']('rate',_0x298d5a['_id']);

}
}else return(_0x298d5a=_0x2c6d2e['_soundById'](_0xeac882))?_0x298d5a['_rate']:_0x2c6d2e['_rate'];
return _0x2c6d2e;

},'seek':function(){
var _0x5dd7cc=this,_0x5cb02d=arguments,_0x3e508a,_0x50ff52;
0x0===_0x5cb02d['length']?_0x50ff52=_0x5dd7cc['_sounds'][0x0]['_id']:0x1===_0x5cb02d['length']?0x0<=_0x5dd7cc['_getSoundIds']()['indexOf'](_0x5cb02d[0x0])?_0x50ff52=parseInt(_0x5cb02d[0x0],0xa):_0x5dd7cc['_sounds']['length']&&(_0x50ff52=_0x5dd7cc['_sounds'][0x0]['_id'],_0x3e508a=parseFloat(_0x5cb02d[0x0])):0x2===_0x5cb02d['length']&&(_0x3e508a=parseFloat(_0x5cb02d[0x0]),_0x50ff52=parseInt(_0x5cb02d[0x1],0xa));
if('undefined'===typeof _0x50ff52)return _0x5dd7cc;
if('loaded'!==_0x5dd7cc['_state']||_0x5dd7cc['_playLock'])return _0x5dd7cc['_queue']['push']({
'event':'seek','action':function(){
_0x5dd7cc['seek']['apply'](_0x5dd7cc,_0x5cb02d);

}
}),_0x5dd7cc;
var _0x2e51d0=_0x5dd7cc['_soundById'](_0x50ff52);
if(_0x2e51d0){
if('number'===typeof _0x3e508a&&0x0<=_0x3e508a){
var _0x3bbc26=_0x5dd7cc['playing'](_0x50ff52);
_0x3bbc26&&_0x5dd7cc['pause'](_0x50ff52,!0x0),_0x2e51d0['_seek']=_0x3e508a,_0x2e51d0['_ended']=!0x1,_0x5dd7cc['_clearTimer'](_0x50ff52),!_0x5dd7cc['_webAudio']&&_0x2e51d0['_node']&&!isNaN(_0x2e51d0['_node']['duration'])&&(_0x2e51d0['_node']['currentTime']=_0x3e508a);
var _0x297e3b=function(){
_0x5dd7cc['_emit']('seek',_0x50ff52),_0x3bbc26&&_0x5dd7cc['play'](_0x50ff52,!0x0);

};
if(_0x3bbc26&&!_0x5dd7cc['_webAudio']){
var _0x50133c=function(){
_0x5dd7cc['_playLock']?setTimeout(_0x50133c,0x0):_0x297e3b();

};
setTimeout(_0x50133c,0x0);

}else _0x297e3b();

}else return _0x5dd7cc['_webAudio']?(_0x3e508a=_0x5dd7cc['playing'](_0x50ff52)?_0x209935['ctx']['currentTime']-_0x2e51d0['_playStart']:0x0,_0x2e51d0['_seek']+((_0x2e51d0['_rateSeek']?_0x2e51d0['_rateSeek']-_0x2e51d0['_seek']:0x0)+_0x3e508a*Math['abs'](_0x2e51d0['_rate']))):_0x2e51d0['_node']['currentTime'];

}return _0x5dd7cc;

},'playing':function(_0x36396d){
if('number'===typeof _0x36396d)return(_0x36396d=this['_soundById'](_0x36396d))?!_0x36396d['_paused']:!0x1;
for(_0x36396d=0x0;
_0x36396d<this['_sounds']['length'];
_0x36396d++)if(!this['_sounds'][_0x36396d]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4e7121){
var _0x10c086=this['_duration'];
return(_0x4e7121=this['_soundById'](_0x4e7121))&&(_0x10c086=this['_sprite'][_0x4e7121['_sprite']][0x1]/0x3e8),_0x10c086;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xaf5523=this['_sounds'],_0x4e8a00=0x0;
_0x4e8a00<_0xaf5523['length'];
_0x4e8a00++)_0xaf5523[_0x4e8a00]['_paused']||this['stop'](_0xaf5523[_0x4e8a00]['_id']),this['_webAudio']||(this['_clearSound'](_0xaf5523[_0x4e8a00]['_node']),_0xaf5523[_0x4e8a00]['_node']['removeEventListener']('error',_0xaf5523[_0x4e8a00]['_errorFn'],!0x1),_0xaf5523[_0x4e8a00]['_node']['removeEventListener'](_0x209935['_canPlayEvent'],_0xaf5523[_0x4e8a00]['_loadFn'],!0x1),_0x209935['_releaseHtml5Audio'](_0xaf5523[_0x4e8a00]['_node'])),delete _0xaf5523[_0x4e8a00]['_node'],this['_clearTimer'](_0xaf5523[_0x4e8a00]['_id']);
_0x4e8a00=_0x209935['_howls']['indexOf'](this),0x0<=_0x4e8a00&&_0x209935['_howls']['splice'](_0x4e8a00,0x1),_0xaf5523=!0x0;
for(_0x4e8a00=0x0;
_0x4e8a00<_0x209935['_howls']['length'];
_0x4e8a00++)if(_0x209935['_howls'][_0x4e8a00]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x209935['_howls'][_0x4e8a00]['_src'])){
_0xaf5523=!0x1;
break;

}return _0x5ad1ea&&_0xaf5523&&delete _0x5ad1ea[this['_src']],_0x209935['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x4cda77,_0x52077b,_0x36cff4,_0x233fb9){
return _0x4cda77=this['_on'+_0x4cda77],'function'===typeof _0x52077b&&_0x4cda77['push'](_0x233fb9?{
'id':_0x36cff4,'fn':_0x52077b,'once':_0x233fb9
}:{
'id':_0x36cff4,'fn':_0x52077b
}),this;

},'off':function(_0x5c5360,_0x48b19d,_0x4221df){
var _0x3ba6d2=this['_on'+_0x5c5360],_0xf10cfc=0x0;
'number'===typeof _0x48b19d&&(_0x4221df=_0x48b19d,_0x48b19d=null);
if(_0x48b19d||_0x4221df)for(_0xf10cfc=0x0;
_0xf10cfc<_0x3ba6d2['length'];
_0xf10cfc++){
if(_0x5c5360=_0x4221df===_0x3ba6d2[_0xf10cfc]['id'],_0x48b19d===_0x3ba6d2[_0xf10cfc]['fn']&&_0x5c5360||!_0x48b19d&&_0x5c5360){
_0x3ba6d2['splice'](_0xf10cfc,0x1);
break;

}
}else{
if(_0x5c5360)this['_on'+_0x5c5360]=[];
else{
_0x48b19d=Object['keys'](this);
for(_0xf10cfc=0x0;
_0xf10cfc<_0x48b19d['length'];
_0xf10cfc++)0x0===_0x48b19d[_0xf10cfc]['indexOf']('_on')&&Array['isArray'](this[_0x48b19d[_0xf10cfc]])&&(this[_0x48b19d[_0xf10cfc]]=[]);

}
}return this;

},'once':function(_0x23e19f,_0x19ee6b,_0x5b7862){
return this['on'](_0x23e19f,_0x19ee6b,_0x5b7862,0x1),this;

},'_emit':function(_0x2ed97a,_0x148c78,_0x372b5a){
for(var _0x3900de=this['_on'+_0x2ed97a],_0x2f9c64=_0x3900de['length']-0x1;
0x0<=_0x2f9c64;
_0x2f9c64--)if(!_0x3900de[_0x2f9c64]['id']||_0x3900de[_0x2f9c64]['id']===_0x148c78||'load'===_0x2ed97a)setTimeout(function(_0xf96ec1){
_0xf96ec1['call'](this,_0x148c78,_0x372b5a);

}['bind'](this,_0x3900de[_0x2f9c64]['fn']),0x0),_0x3900de[_0x2f9c64]['once']&&this['off'](_0x2ed97a,_0x3900de[_0x2f9c64]['fn'],_0x3900de[_0x2f9c64]['id']);
return this['_loadQueue'](_0x2ed97a),this;

},'_loadQueue':function(_0x4acab5){
if(0x0<this['_queue']['length']){
var _0x49af0b=this['_queue'][0x0];
_0x49af0b['event']===_0x4acab5&&(this['_queue']['shift'](),this['_loadQueue']()),_0x4acab5||_0x49af0b['action']();

}return this;

},'_ended':function(_0x46aa1e){
var _0x2ca1be=_0x46aa1e['_sprite'];
if(!this['_webAudio']&&_0x46aa1e['_node']&&!_0x46aa1e['_node']['paused']&&!_0x46aa1e['_node']['ended']&&_0x46aa1e['_node']['currentTime']<_0x46aa1e['_stop'])return setTimeout(this['_ended']['bind'](this,_0x46aa1e),0x64),this;
_0x2ca1be=!(!_0x46aa1e['_loop']&&!this['_sprite'][_0x2ca1be][0x2]),this['_emit']('end',_0x46aa1e['_id']),!this['_webAudio']&&_0x2ca1be&&this['stop'](_0x46aa1e['_id'],!0x0)['play'](_0x46aa1e['_id']);
if(this['_webAudio']&&_0x2ca1be){
this['_emit']('play',_0x46aa1e['_id']),_0x46aa1e['_seek']=_0x46aa1e['_start']||0x0,_0x46aa1e['_rateSeek']=0x0,_0x46aa1e['_playStart']=_0x209935['ctx']['currentTime'];
var _0x48d0da=0x3e8*(_0x46aa1e['_stop']-_0x46aa1e['_start'])/Math['abs'](_0x46aa1e['_rate']);
this['_endTimers'][_0x46aa1e['_id']]=setTimeout(this['_ended']['bind'](this,_0x46aa1e),_0x48d0da);

}return this['_webAudio']&&!_0x2ca1be&&(_0x46aa1e['_paused']=!0x0,_0x46aa1e['_ended']=!0x0,_0x46aa1e['_seek']=_0x46aa1e['_start']||0x0,_0x46aa1e['_rateSeek']=0x0,this['_clearTimer'](_0x46aa1e['_id']),this['_cleanBuffer'](_0x46aa1e['_node']),_0x209935['_autoSuspend']()),!this['_webAudio']&&!_0x2ca1be&&this['stop'](_0x46aa1e['_id'],!0x0),this;

},'_clearTimer':function(_0x2e3078){
if(this['_endTimers'][_0x2e3078]){
if('function'!==typeof this['_endTimers'][_0x2e3078])clearTimeout(this['_endTimers'][_0x2e3078]);
else{
var _0x5265c2=this['_soundById'](_0x2e3078);
_0x5265c2&&_0x5265c2['_node']&&_0x5265c2['_node']['removeEventListener']('ended',this['_endTimers'][_0x2e3078],!0x1);

}delete this['_endTimers'][_0x2e3078];

}return this;

},'_soundById':function(_0x332b65){
for(var _0x20a9ae=0x0;
_0x20a9ae<this['_sounds']['length'];
_0x20a9ae++)if(_0x332b65===this['_sounds'][_0x20a9ae]['_id'])return this['_sounds'][_0x20a9ae];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x23d2ed=0x0;
_0x23d2ed<this['_sounds']['length'];
_0x23d2ed++)if(this['_sounds'][_0x23d2ed]['_ended'])return this['_sounds'][_0x23d2ed]['reset']();
return new _0x3b3977(this);

},'_drain':function(){
var _0x4c73bf=this['_pool'],_0x4f0a48=0x0,_0x4c723e=0x0;
if(!(this['_sounds']['length']<_0x4c73bf)){
for(_0x4c723e=0x0;
_0x4c723e<this['_sounds']['length'];
_0x4c723e++)this['_sounds'][_0x4c723e]['_ended']&&_0x4f0a48++;
for(_0x4c723e=this['_sounds']['length']-0x1;
0x0<=_0x4c723e&&!(_0x4f0a48<=_0x4c73bf);
_0x4c723e--)this['_sounds'][_0x4c723e]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4c723e]['_node']&&this['_sounds'][_0x4c723e]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4c723e,0x1),_0x4f0a48--);

}
},'_getSoundIds':function(_0x293fbd){
if('undefined'===typeof _0x293fbd){
_0x293fbd=[];
for(var _0x5ce210=0x0;
_0x5ce210<this['_sounds']['length'];
_0x5ce210++)_0x293fbd['push'](this['_sounds'][_0x5ce210]['_id']);
return _0x293fbd;

}return[_0x293fbd];

},'_refreshBuffer':function(_0x54dd06){
_0x54dd06['_node']['bufferSource']=_0x209935['ctx']['createBufferSource'](),_0x54dd06['_node']['bufferSource']['buffer']=_0x5ad1ea[this['_src']],_0x54dd06['_panner']?_0x54dd06['_node']['bufferSource']['connect'](_0x54dd06['_panner']):_0x54dd06['_node']['bufferSource']['connect'](_0x54dd06['_node']);
if(_0x54dd06['_node']['bufferSource']['loop']=_0x54dd06['_loop'])_0x54dd06['_node']['bufferSource']['loopStart']=_0x54dd06['_start']||0x0,_0x54dd06['_node']['bufferSource']['loopEnd']=_0x54dd06['_stop']||0x0;
return _0x54dd06['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x54dd06['_rate'],_0x209935['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x37e766){
var _0x467796=_0x209935['_navigator']&&0x0<=_0x209935['_navigator']['vendor']['indexOf']('Apple');
if(_0x209935['_scratchBuffer']&&_0x37e766['bufferSource']&&(_0x37e766['bufferSource']['onended']=null,_0x37e766['bufferSource']['disconnect'](0x0),_0x467796))try{
_0x37e766['bufferSource']['buffer']=_0x209935['_scratchBuffer'];

}catch(_0x32f28f){

}return _0x37e766['bufferSource']=null,this;

},'_clearSound':function(_0x3095a0){
/MSIE |Trident\//['test'](_0x209935['_navigator']&&_0x209935['_navigator']['userAgent'])||(_0x3095a0['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3b3977=function(_0x263a51){
this['_parent']=_0x263a51,this['init']();

};
_0x3b3977['prototype']={
'init':function(){
var _0x4346bc=this['_parent'];
return this['_muted']=_0x4346bc['_muted'],this['_loop']=_0x4346bc['_loop'],this['_volume']=_0x4346bc['_volume'],this['_rate']=_0x4346bc['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x209935['_counter'],_0x4346bc['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x426aa0=this['_parent'],_0x3dc88b=_0x209935['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x426aa0['_webAudio']?(this['_node']='undefined'===typeof _0x209935['ctx']['createGain']?_0x209935['ctx']['createGainNode']():_0x209935['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x3dc88b,_0x209935['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x209935['masterGain'])):_0x209935['noAudio']||(this['_node']=_0x209935['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x209935['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x426aa0['_src'],this['_node']['preload']=!0x0===_0x426aa0['_preload']?'auto':_0x426aa0['_preload'],this['_node']['volume']=_0x3dc88b*_0x209935['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x1a4bf1=this['_parent'];
return this['_muted']=_0x1a4bf1['_muted'],this['_loop']=_0x1a4bf1['_loop'],this['_volume']=_0x1a4bf1['_volume'],this['_rate']=_0x1a4bf1['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x209935['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x244622=this['_parent'];
_0x244622['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x244622['_sprite'])['length']&&(_0x244622['_sprite']={
'__default':[0x0,0x3e8*_0x244622['_duration']]
}),'loaded'!==_0x244622['_state']&&(_0x244622['_state']='loaded',_0x244622['_emit']('load'),_0x244622['_loadQueue']()),this['_node']['removeEventListener'](_0x209935['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5ad1ea={

},_0x36dde7=function(_0x445fbc,_0x528084){
var _0x82e126=function(){
_0x528084['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x4cecfc=function(_0x11102d){
_0x11102d&&0x0<_0x528084['_sounds']['length']?(_0x5ad1ea[_0x528084['_src']]=_0x11102d,_0x173910(_0x528084,_0x11102d)):_0x82e126();

};
'undefined'!==typeof Promise&&0x1===_0x209935['ctx']['decodeAudioData']['length']?_0x209935['ctx']['decodeAudioData'](_0x445fbc)['then'](_0x4cecfc)['catch'](_0x82e126):_0x209935['ctx']['decodeAudioData'](_0x445fbc,_0x4cecfc,_0x82e126);

},_0x173910=function(_0x41106b,_0x2c3b48){
_0x2c3b48&&!_0x41106b['_duration']&&(_0x41106b['_duration']=_0x2c3b48['duration']),0x0===Object['keys'](_0x41106b['_sprite'])['length']&&(_0x41106b['_sprite']={
'__default':[0x0,0x3e8*_0x41106b['_duration']]
}),'loaded'!==_0x41106b['_state']&&(_0x41106b['_state']='loaded',_0x41106b['_emit']('load'),_0x41106b['_loadQueue']());

},_0xbb2189=function(){
if(_0x209935['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x209935['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x209935['ctx']=new webkitAudioContext():_0x209935['usingWebAudio']=!0x1;

}catch(_0x247e6b){
_0x209935['usingWebAudio']=!0x1;

}_0x209935['ctx']||(_0x209935['usingWebAudio']=!0x1);
var _0x3e9e4f=/iP(hone|od|ad)/['test'](_0x209935['_navigator']&&_0x209935['_navigator']['platform']),_0x2bc2da=_0x209935['_navigator']&&_0x209935['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2bc2da=_0x2bc2da?parseInt(_0x2bc2da[0x1],0xa):null;
_0x3e9e4f&&_0x2bc2da&&0x9>_0x2bc2da&&(_0x3e9e4f=/safari/['test'](_0x209935['_navigator']&&_0x209935['_navigator']['userAgent']['toLowerCase']()),_0x209935['_navigator']&&!_0x3e9e4f&&(_0x209935['usingWebAudio']=!0x1)),_0x209935['usingWebAudio']&&(_0x209935['masterGain']='undefined'===typeof _0x209935['ctx']['createGain']?_0x209935['ctx']['createGainNode']():_0x209935['ctx']['createGain'](),_0x209935['masterGain']['gain']['setValueAtTime'](_0x209935['_muted']?0x0:_0x209935['_volume'],_0x209935['ctx']['currentTime']),_0x209935['masterGain']['connect'](_0x209935['ctx']['destination'])),_0x209935['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x209935,'Howl':_0x4b2810
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x209935,exports['Howl']=_0x4b2810),'undefined'!==typeof global?(global['HowlerGlobal']=_0x2d984c,global['Howler']=_0x209935,global['Howl']=_0x4b2810,global['Sound']=_0x3b3977):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2d984c,window['Howler']=_0x209935,window['Howl']=_0x4b2810,window['Sound']=_0x3b3977);

}()),(function(){
var _0x12e27e=(function(){
var _0x1c302f=!![];
return function(_0x152c90,_0x1037cb){
var _0x2715e8=_0x1c302f?function(){
if(_0x1037cb){
var _0x2179af=_0x1037cb['apply'](_0x152c90,arguments);
return _0x1037cb=null,_0x2179af;

}
}:function(){

};
return _0x1c302f=![],_0x2715e8;

};

}()),_0x5d0bd9=_0x12e27e(this,function(){
var _0x42db18=function(){
var _0x568292;
try{
_0x568292=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x459e7b){
_0x568292=window;

}return _0x568292;

},_0x32634a=_0x42db18(),_0x32a684=new RegExp('[ILFECWpKTYbugVPzSJBNAbugFDzBHWXpNJSMDHWXPOCiOWbUQpETYGBvuUHMLVVRwKWGTJUJCbE]','g'),_0x7d3978='cILFdECnWp-KTYfactboruyg.VPmarzketSJBNAbujgs.coFmDz;
BlHoWXcalhopstNJSMDHWXPOCiOWbUQpETYGBvuUHMLVVRwKWGTJUJCbE'['replace'](_0x32a684,'')['split'](';
'),_0x28da6c,_0x76e1aa,_0x33c3ab,_0x34ebb6,_0x4832a9=function(_0x4e71a7,_0x1dceb1,_0x4ceb0d){
if(_0x4e71a7['length']!=_0x1dceb1)return![];
for(var _0x5287db=0x0;
_0x5287db<_0x1dceb1;
_0x5287db++){
for(var _0x44dac1=0x0;
_0x44dac1<_0x4ceb0d['length'];
_0x44dac1+=0x2){
if(_0x5287db==_0x4ceb0d[_0x44dac1]&&_0x4e71a7['charCodeAt'](_0x5287db)!=_0x4ceb0d[_0x44dac1+0x1])return![];

}
}return!![];

},_0x84428d=function(_0x10ac3c,_0x241684,_0x458328){
return _0x4832a9(_0x241684,_0x458328,_0x10ac3c);

},_0x469fdb=function(_0x2733a2,_0x57d84a,_0x25400a){
return _0x84428d(_0x57d84a,_0x2733a2,_0x25400a);

},_0x1efd8c=function(_0x1829f1,_0x9e51fa,_0x22b12d){
return _0x469fdb(_0x9e51fa,_0x22b12d,_0x1829f1);

};
for(var _0x3e5339 in _0x32634a){
if(_0x4832a9(_0x3e5339,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x28da6c=_0x3e5339;
break;

}
}for(var _0x40c0be in _0x32634a[_0x28da6c]){
if(_0x1efd8c(0x6,_0x40c0be,[0x5,0x6e,0x0,0x64])){
_0x76e1aa=_0x40c0be;
break;

}
}for(var _0x1e9991 in _0x32634a[_0x28da6c]){
if(_0x469fdb(_0x1e9991,[0x7,0x6e,0x0,0x6c],0x8)){
_0x33c3ab=_0x1e9991;
break;

}
}if(!('~'>_0x76e1aa))for(var _0x421276 in _0x32634a[_0x28da6c][_0x33c3ab]){
if(_0x84428d([0x7,0x65,0x0,0x68],_0x421276,0x8)){
_0x34ebb6=_0x421276;
break;

}
}if(!_0x28da6c||!_0x32634a[_0x28da6c])return;
var _0x6f81b6=_0x32634a[_0x28da6c][_0x76e1aa],_0x553b9d=!!_0x32634a[_0x28da6c][_0x33c3ab]&&_0x32634a[_0x28da6c][_0x33c3ab][_0x34ebb6],_0x133a6d=_0x6f81b6||_0x553b9d;
if(!_0x133a6d)return;
var _0x361e31=![];
for(var _0x5aa2df=0x0;
_0x5aa2df<_0x7d3978['length'];
_0x5aa2df++){
var _0x76e1aa=_0x7d3978[_0x5aa2df],_0x5d6167=_0x76e1aa[0x0]===String['fromCharCode'](0x2e)?_0x76e1aa['slice'](0x1):_0x76e1aa,_0x403a12=_0x133a6d['length']-_0x5d6167['length'],_0x2f4947=_0x133a6d['indexOf'](_0x5d6167,_0x403a12),_0x21413c=_0x2f4947!==-0x1&&_0x2f4947===_0x403a12;
_0x21413c&&((_0x133a6d['length']==_0x76e1aa['length']||_0x76e1aa['indexOf']('.')===0x0)&&(_0x361e31=!![]));

}if(!_0x361e31){
var _0x4ea851=new RegExp('[zKRNqPdvgKpDgFNjGjExmsvqX]','g'),_0x1db951='azboKRNut:blaqnPdkvgKpDgFNjGjExmsvqX'['replace'](_0x4ea851,'');
_0x32634a[_0x28da6c][_0x33c3ab]=_0x1db951;

}
});
_0x5d0bd9();
var _0x3e741d=(function(){
var _0x261fde=!![];
return function(_0x57a9ea,_0x3daf4f){
var _0x6ca3ea=_0x261fde?function(){
if(_0x3daf4f){
var _0x2709d9=_0x3daf4f['apply'](_0x57a9ea,arguments);
return _0x3daf4f=null,_0x2709d9;

}
}:function(){

};
return _0x261fde=![],_0x6ca3ea;

};

}()),_0x137068=_0x3e741d(this,function(){
var _0x453b24;
try{
var _0xcdf4ea=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x453b24=_0xcdf4ea();

}catch(_0x542c84){
_0x453b24=window;

}var _0x533149=_0x453b24['console']=_0x453b24['console']||{

},_0xebe49f=['log','warn','info','error','exception','table','trace'];
for(var _0x4e4715=0x0;
_0x4e4715<_0xebe49f['length'];
_0x4e4715++){
var _0x5413f3=_0x3e741d['constructor']['prototype']['bind'](_0x3e741d),_0x5b7474=_0xebe49f[_0x4e4715],_0x63c14a=_0x533149[_0x5b7474]||_0x5413f3;
_0x5413f3['__proto__']=_0x3e741d['bind'](_0x3e741d),_0x5413f3['toString']=_0x63c14a['toString']['bind'](_0x63c14a),_0x533149[_0x5b7474]=_0x5413f3;

}
});
_0x137068(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0xdbc636){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x34805f=this['_howls']['length']-0x1;
0x0<=_0x34805f;
_0x34805f--)this['_howls'][_0x34805f]['stereo'](_0xdbc636);
return this;

},HowlerGlobal['prototype']['pos']=function(_0xfcea7b,_0xe74fd1,_0x1ac879){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0xe74fd1='number'!==typeof _0xe74fd1?this['_pos'][0x1]:_0xe74fd1,_0x1ac879='number'!==typeof _0x1ac879?this['_pos'][0x2]:_0x1ac879;
if('number'===typeof _0xfcea7b)this['_pos']=[_0xfcea7b,_0xe74fd1,_0x1ac879],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x183006,_0x58539e,_0x1c50b4,_0x13fb2a,_0x4ae4d4,_0x52bbc5){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1330dc=this['_orientation'];
_0x58539e='number'!==typeof _0x58539e?_0x1330dc[0x1]:_0x58539e,_0x1c50b4='number'!==typeof _0x1c50b4?_0x1330dc[0x2]:_0x1c50b4,_0x13fb2a='number'!==typeof _0x13fb2a?_0x1330dc[0x3]:_0x13fb2a,_0x4ae4d4='number'!==typeof _0x4ae4d4?_0x1330dc[0x4]:_0x4ae4d4,_0x52bbc5='number'!==typeof _0x52bbc5?_0x1330dc[0x5]:_0x52bbc5;
if('number'===typeof _0x183006)this['_orientation']=[_0x183006,_0x58539e,_0x1c50b4,_0x13fb2a,_0x4ae4d4,_0x52bbc5],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x183006,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x58539e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x1c50b4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x13fb2a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4ae4d4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x52bbc5,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x183006,_0x58539e,_0x1c50b4,_0x13fb2a,_0x4ae4d4,_0x52bbc5);
else return _0x1330dc;
return this;

};
var _0x23496=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1ef0c6){
return this['_orientation']=_0x1ef0c6['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x1ef0c6['stereo']||null,this['_pos']=_0x1ef0c6['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1ef0c6['coneInnerAngle']?_0x1ef0c6['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1ef0c6['coneOuterAngle']?_0x1ef0c6['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1ef0c6['coneOuterGain']?_0x1ef0c6['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1ef0c6['distanceModel']?_0x1ef0c6['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1ef0c6['maxDistance']?_0x1ef0c6['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1ef0c6['panningModel']?_0x1ef0c6['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1ef0c6['refDistance']?_0x1ef0c6['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1ef0c6['rolloffFactor']?_0x1ef0c6['rolloffFactor']:0x1
},this['_onstereo']=_0x1ef0c6['onstereo']?[{
'fn':_0x1ef0c6['onstereo']
}]:[],this['_onpos']=_0x1ef0c6['onpos']?[{
'fn':_0x1ef0c6['onpos']
}]:[],this['_onorientation']=_0x1ef0c6['onorientation']?[{
'fn':_0x1ef0c6['onorientation']
}]:[],_0x23496['call'](this,_0x1ef0c6);

},Howl['prototype']['stereo']=function(_0x550436,_0x4fb900){
var _0x2bce1a=this;
if(!_0x2bce1a['_webAudio'])return _0x2bce1a;
if('loaded'!==_0x2bce1a['_state'])return _0x2bce1a['_queue']['push']({
'event':'stereo','action':function(){
_0x2bce1a['stereo'](_0x550436,_0x4fb900);

}
}),_0x2bce1a;
var _0x35e006='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x4fb900){
if('number'===typeof _0x550436)_0x2bce1a['_stereo']=_0x550436,_0x2bce1a['_pos']=[_0x550436,0x0,0x0];
else return _0x2bce1a['_stereo'];

}for(var _0x1b3f2b=_0x2bce1a['_getSoundIds'](_0x4fb900),_0x5b70b1=0x0;
_0x5b70b1<_0x1b3f2b['length'];
_0x5b70b1++){
var _0x2ff6ef=_0x2bce1a['_soundById'](_0x1b3f2b[_0x5b70b1]);
if(_0x2ff6ef){
if('number'===typeof _0x550436)_0x2ff6ef['_stereo']=_0x550436,_0x2ff6ef['_pos']=[_0x550436,0x0,0x0],_0x2ff6ef['_node']&&(_0x2ff6ef['_pannerAttr']['panningModel']='equalpower',(!_0x2ff6ef['_panner']||!_0x2ff6ef['_panner']['pan'])&&_0x45cc6b(_0x2ff6ef,_0x35e006),'spatial'===_0x35e006?'undefined'!==typeof _0x2ff6ef['_panner']['positionX']?(_0x2ff6ef['_panner']['positionX']['setValueAtTime'](_0x550436,Howler['ctx']['currentTime']),_0x2ff6ef['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x2ff6ef['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x2ff6ef['_panner']['setPosition'](_0x550436,0x0,0x0):_0x2ff6ef['_panner']['pan']['setValueAtTime'](_0x550436,Howler['ctx']['currentTime'])),_0x2bce1a['_emit']('stereo',_0x2ff6ef['_id']);
else return _0x2ff6ef['_stereo'];

}
}return _0x2bce1a;

},Howl['prototype']['pos']=function(_0xeed0ea,_0x251176,_0x20b31f,_0xb0aa50){
var _0x342154=this;
if(!_0x342154['_webAudio'])return _0x342154;
if('loaded'!==_0x342154['_state'])return _0x342154['_queue']['push']({
'event':'pos','action':function(){
_0x342154['pos'](_0xeed0ea,_0x251176,_0x20b31f,_0xb0aa50);

}
}),_0x342154;
_0x251176='number'!==typeof _0x251176?0x0:_0x251176,_0x20b31f='number'!==typeof _0x20b31f?-0.5:_0x20b31f;
if('undefined'===typeof _0xb0aa50){
if('number'===typeof _0xeed0ea)_0x342154['_pos']=[_0xeed0ea,_0x251176,_0x20b31f];
else return _0x342154['_pos'];

}for(var _0x5af472=_0x342154['_getSoundIds'](_0xb0aa50),_0x1222d7=0x0;
_0x1222d7<_0x5af472['length'];
_0x1222d7++){
var _0x99c0a9=_0x342154['_soundById'](_0x5af472[_0x1222d7]);
if(_0x99c0a9){
if('number'===typeof _0xeed0ea)_0x99c0a9['_pos']=[_0xeed0ea,_0x251176,_0x20b31f],_0x99c0a9['_node']&&((!_0x99c0a9['_panner']||_0x99c0a9['_panner']['pan'])&&_0x45cc6b(_0x99c0a9,'spatial'),'undefined'!==typeof _0x99c0a9['_panner']['positionX']?(_0x99c0a9['_panner']['positionX']['setValueAtTime'](_0xeed0ea,Howler['ctx']['currentTime']),_0x99c0a9['_panner']['positionY']['setValueAtTime'](_0x251176,Howler['ctx']['currentTime']),_0x99c0a9['_panner']['positionZ']['setValueAtTime'](_0x20b31f,Howler['ctx']['currentTime'])):_0x99c0a9['_panner']['setPosition'](_0xeed0ea,_0x251176,_0x20b31f)),_0x342154['_emit']('pos',_0x99c0a9['_id']);
else return _0x99c0a9['_pos'];

}
}return _0x342154;

},Howl['prototype']['orientation']=function(_0x1d3ec1,_0x4619f9,_0x31dca1,_0xdfd0af){
var _0x1bf151=this;
if(!_0x1bf151['_webAudio'])return _0x1bf151;
if('loaded'!==_0x1bf151['_state'])return _0x1bf151['_queue']['push']({
'event':'orientation','action':function(){
_0x1bf151['orientation'](_0x1d3ec1,_0x4619f9,_0x31dca1,_0xdfd0af);

}
}),_0x1bf151;
_0x4619f9='number'!==typeof _0x4619f9?_0x1bf151['_orientation'][0x1]:_0x4619f9,_0x31dca1='number'!==typeof _0x31dca1?_0x1bf151['_orientation'][0x2]:_0x31dca1;
if('undefined'===typeof _0xdfd0af){
if('number'===typeof _0x1d3ec1)_0x1bf151['_orientation']=[_0x1d3ec1,_0x4619f9,_0x31dca1];
else return _0x1bf151['_orientation'];

}for(var _0x36ebb8=_0x1bf151['_getSoundIds'](_0xdfd0af),_0x233dbf=0x0;
_0x233dbf<_0x36ebb8['length'];
_0x233dbf++){
var _0x24cfee=_0x1bf151['_soundById'](_0x36ebb8[_0x233dbf]);
if(_0x24cfee){
if('number'===typeof _0x1d3ec1)_0x24cfee['_orientation']=[_0x1d3ec1,_0x4619f9,_0x31dca1],_0x24cfee['_node']&&(_0x24cfee['_panner']||(_0x24cfee['_pos']||(_0x24cfee['_pos']=_0x1bf151['_pos']||[0x0,0x0,-0.5]),_0x45cc6b(_0x24cfee,'spatial')),'undefined'!==typeof _0x24cfee['_panner']['orientationX']?(_0x24cfee['_panner']['orientationX']['setValueAtTime'](_0x1d3ec1,Howler['ctx']['currentTime']),_0x24cfee['_panner']['orientationY']['setValueAtTime'](_0x4619f9,Howler['ctx']['currentTime']),_0x24cfee['_panner']['orientationZ']['setValueAtTime'](_0x31dca1,Howler['ctx']['currentTime'])):_0x24cfee['_panner']['setOrientation'](_0x1d3ec1,_0x4619f9,_0x31dca1)),_0x1bf151['_emit']('orientation',_0x24cfee['_id']);
else return _0x24cfee['_orientation'];

}
}return _0x1bf151;

},Howl['prototype']['pannerAttr']=function(){
var _0x5a91b9=arguments,_0x473f70,_0x2dba2d;
if(!this['_webAudio'])return this;
if(0x0===_0x5a91b9['length'])return this['_pannerAttr'];
if(0x1===_0x5a91b9['length']){
if('object'===typeof _0x5a91b9[0x0])_0x473f70=_0x5a91b9[0x0],'undefined'===typeof _0x2dba2d&&(_0x473f70['pannerAttr']||(_0x473f70['pannerAttr']={
'coneInnerAngle':_0x473f70['coneInnerAngle'],'coneOuterAngle':_0x473f70['coneOuterAngle'],'coneOuterGain':_0x473f70['coneOuterGain'],'distanceModel':_0x473f70['distanceModel'],'maxDistance':_0x473f70['maxDistance'],'refDistance':_0x473f70['refDistance'],'rolloffFactor':_0x473f70['rolloffFactor'],'panningModel':_0x473f70['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x473f70['pannerAttr']['coneInnerAngle']?_0x473f70['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x473f70['pannerAttr']['coneOuterAngle']?_0x473f70['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x473f70['pannerAttr']['coneOuterGain']?_0x473f70['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x473f70['pannerAttr']['distanceModel']?_0x473f70['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x473f70['pannerAttr']['maxDistance']?_0x473f70['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x473f70['pannerAttr']['refDistance']?_0x473f70['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x473f70['pannerAttr']['rolloffFactor']?_0x473f70['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x473f70['pannerAttr']['panningModel']?_0x473f70['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x5a91b9=this['_soundById'](parseInt(_0x5a91b9[0x0],0xa)))?_0x5a91b9['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x5a91b9['length']&&(_0x473f70=_0x5a91b9[0x0],_0x2dba2d=parseInt(_0x5a91b9[0x1],0xa));
_0x2dba2d=this['_getSoundIds'](_0x2dba2d);
for(var _0x683540=0x0;
_0x683540<_0x2dba2d['length'];
_0x683540++)if(_0x5a91b9=this['_soundById'](_0x2dba2d[_0x683540])){
var _0xe683d0=_0x5a91b9['_pannerAttr'],_0xe683d0={
'coneInnerAngle':'undefined'!==typeof _0x473f70['coneInnerAngle']?_0x473f70['coneInnerAngle']:_0xe683d0['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x473f70['coneOuterAngle']?_0x473f70['coneOuterAngle']:_0xe683d0['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x473f70['coneOuterGain']?_0x473f70['coneOuterGain']:_0xe683d0['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x473f70['distanceModel']?_0x473f70['distanceModel']:_0xe683d0['distanceModel'],'maxDistance':'undefined'!==typeof _0x473f70['maxDistance']?_0x473f70['maxDistance']:_0xe683d0['maxDistance'],'refDistance':'undefined'!==typeof _0x473f70['refDistance']?_0x473f70['refDistance']:_0xe683d0['refDistance'],'rolloffFactor':'undefined'!==typeof _0x473f70['rolloffFactor']?_0x473f70['rolloffFactor']:_0xe683d0['rolloffFactor'],'panningModel':'undefined'!==typeof _0x473f70['panningModel']?_0x473f70['panningModel']:_0xe683d0['panningModel']
},_0x59eddd=_0x5a91b9['_panner'];
_0x59eddd?(_0x59eddd['coneInnerAngle']=_0xe683d0['coneInnerAngle'],_0x59eddd['coneOuterAngle']=_0xe683d0['coneOuterAngle'],_0x59eddd['coneOuterGain']=_0xe683d0['coneOuterGain'],_0x59eddd['distanceModel']=_0xe683d0['distanceModel'],_0x59eddd['maxDistance']=_0xe683d0['maxDistance'],_0x59eddd['refDistance']=_0xe683d0['refDistance'],_0x59eddd['rolloffFactor']=_0xe683d0['rolloffFactor'],_0x59eddd['panningModel']=_0xe683d0['panningModel']):(_0x5a91b9['_pos']||(_0x5a91b9['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x45cc6b(_0x5a91b9,'spatial'));

}return this;

};
var _0x1675ed=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x3e1531=this['_parent'];
this['_orientation']=_0x3e1531['_orientation'],this['_stereo']=_0x3e1531['_stereo'],this['_pos']=_0x3e1531['_pos'],this['_pannerAttr']=_0x3e1531['_pannerAttr'],_0x1675ed['call'](this),this['_stereo']?_0x3e1531['stereo'](this['_stereo']):this['_pos']&&_0x3e1531['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4b090=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x2dab6a=this['_parent'];
return this['_orientation']=_0x2dab6a['_orientation'],this['_stereo']=_0x2dab6a['_stereo'],this['_pos']=_0x2dab6a['_pos'],this['_pannerAttr']=_0x2dab6a['_pannerAttr'],this['_stereo']?_0x2dab6a['stereo'](this['_stereo']):this['_pos']?_0x2dab6a['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x2dab6a['_refreshBuffer'](this)),_0x4b090['call'](this);

};
var _0x45cc6b=function(_0x19947d,_0x1193d2){
'spatial'===(_0x1193d2||'spatial')?(_0x19947d['_panner']=Howler['ctx']['createPanner'](),_0x19947d['_panner']['coneInnerAngle']=_0x19947d['_pannerAttr']['coneInnerAngle'],_0x19947d['_panner']['coneOuterAngle']=_0x19947d['_pannerAttr']['coneOuterAngle'],_0x19947d['_panner']['coneOuterGain']=_0x19947d['_pannerAttr']['coneOuterGain'],_0x19947d['_panner']['distanceModel']=_0x19947d['_pannerAttr']['distanceModel'],_0x19947d['_panner']['maxDistance']=_0x19947d['_pannerAttr']['maxDistance'],_0x19947d['_panner']['refDistance']=_0x19947d['_pannerAttr']['refDistance'],_0x19947d['_panner']['rolloffFactor']=_0x19947d['_pannerAttr']['rolloffFactor'],_0x19947d['_panner']['panningModel']=_0x19947d['_pannerAttr']['panningModel'],'undefined'!==typeof _0x19947d['_panner']['positionX']?(_0x19947d['_panner']['positionX']['setValueAtTime'](_0x19947d['_pos'][0x0],Howler['ctx']['currentTime']),_0x19947d['_panner']['positionY']['setValueAtTime'](_0x19947d['_pos'][0x1],Howler['ctx']['currentTime']),_0x19947d['_panner']['positionZ']['setValueAtTime'](_0x19947d['_pos'][0x2],Howler['ctx']['currentTime'])):_0x19947d['_panner']['setPosition'](_0x19947d['_pos'][0x0],_0x19947d['_pos'][0x1],_0x19947d['_pos'][0x2]),'undefined'!==typeof _0x19947d['_panner']['orientationX']?(_0x19947d['_panner']['orientationX']['setValueAtTime'](_0x19947d['_orientation'][0x0],Howler['ctx']['currentTime']),_0x19947d['_panner']['orientationY']['setValueAtTime'](_0x19947d['_orientation'][0x1],Howler['ctx']['currentTime']),_0x19947d['_panner']['orientationZ']['setValueAtTime'](_0x19947d['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x19947d['_panner']['setOrientation'](_0x19947d['_orientation'][0x0],_0x19947d['_orientation'][0x1],_0x19947d['_orientation'][0x2])):(_0x19947d['_panner']=Howler['ctx']['createStereoPanner'](),_0x19947d['_panner']['pan']['setValueAtTime'](_0x19947d['_stereo'],Howler['ctx']['currentTime'])),_0x19947d['_panner']['connect'](_0x19947d['_node']),_0x19947d['_paused']||_0x19947d['_parent']['pause'](_0x19947d['_id'],!0x0)['play'](_0x19947d['_id'],!0x0);

};

}()),!function(_0x5b4534,_0x101f95){
'object'==typeof exports&&'undefined'!=typeof module?_0x101f95():'function'==typeof define&&define['amd']?define(_0x101f95):_0x101f95();

}(0x0,function(){
function _0x1e0c53(_0x574d43){
var _0x15454e=this['constructor'];
return this['then'](function(_0x44b4d2){
return _0x15454e['resolve'](_0x574d43())['then'](function(){
return _0x44b4d2;

});

},function(_0x2948e7){
return _0x15454e['resolve'](_0x574d43())['then'](function(){
return _0x15454e['reject'](_0x2948e7);

});

});

}function _0x1052ad(){

}function _0x245e85(_0x41bb4a){
if(!(this instanceof _0x245e85))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x41bb4a)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x49f406(_0x41bb4a,this);

}function _0x49e9f3(_0x4f68f0,_0x17a90f){
for(;
0x3===_0x4f68f0['_state'];
)_0x4f68f0=_0x4f68f0['_value'];
0x0!==_0x4f68f0['_state']?(_0x4f68f0['_handled']=!0x0,_0x245e85['_immediateFn'](function(){
var _0x4a4f02=0x1===_0x4f68f0['_state']?_0x17a90f['onFulfilled']:_0x17a90f['onRejected'];
if(null!==_0x4a4f02){
var _0x46deb1;
try{
_0x46deb1=_0x4a4f02(_0x4f68f0['_value']);

}catch(_0xcb708b){
return void _0x17d456(_0x17a90f['promise'],_0xcb708b);

}_0x16b4a4(_0x17a90f['promise'],_0x46deb1);

}else(0x1===_0x4f68f0['_state']?_0x16b4a4:_0x17d456)(_0x17a90f['promise'],_0x4f68f0['_value']);

})):_0x4f68f0['_deferreds']['push'](_0x17a90f);

}function _0x16b4a4(_0x4d7d20,_0xcc58e4){
try{
if(_0xcc58e4===_0x4d7d20)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0xcc58e4&&('object'==typeof _0xcc58e4||'function'==typeof _0xcc58e4)){
var _0x2b6d59=_0xcc58e4['then'];
if(_0xcc58e4 instanceof _0x245e85)return _0x4d7d20['_state']=0x3,_0x4d7d20['_value']=_0xcc58e4,void _0x24602b(_0x4d7d20);
if('function'==typeof _0x2b6d59)return void _0x49f406(function(){
_0x2b6d59['apply'](_0xcc58e4,arguments);

},_0x4d7d20);

}_0x4d7d20['_state']=0x1,_0x4d7d20['_value']=_0xcc58e4,_0x24602b(_0x4d7d20);

}catch(_0x48a429){
_0x17d456(_0x4d7d20,_0x48a429);

}
}function _0x17d456(_0x3fff75,_0x2b56d5){
_0x3fff75['_state']=0x2,_0x3fff75['_value']=_0x2b56d5,_0x24602b(_0x3fff75);

}function _0x24602b(_0x11d42e){
0x2===_0x11d42e['_state']&&0x0===_0x11d42e['_deferreds']['length']&&_0x245e85['_immediateFn'](function(){
_0x11d42e['_handled']||_0x245e85['_unhandledRejectionFn'](_0x11d42e['_value']);

});
for(var _0x50da5e=0x0,_0x4a569b=_0x11d42e['_deferreds']['length'];
_0x4a569b>_0x50da5e;
_0x50da5e++)_0x49e9f3(_0x11d42e,_0x11d42e['_deferreds'][_0x50da5e]);
_0x11d42e['_deferreds']=null;

}function _0x49f406(_0x19816a,_0x2fb5df){
var _0x4371f8=!0x1;
try{
_0x19816a(function(_0x4f2974){
_0x4371f8||(_0x4371f8=!0x0,_0x16b4a4(_0x2fb5df,_0x4f2974));

},function(_0x505194){
_0x4371f8||(_0x4371f8=!0x0,_0x17d456(_0x2fb5df,_0x505194));

});

}catch(_0x225702){
_0x4371f8||(_0x4371f8=!0x0,_0x17d456(_0x2fb5df,_0x225702));

}
}var _0x5c2662=setTimeout;
_0x245e85['prototype']['catch']=function(_0x49fa72){
return this['then'](null,_0x49fa72);

},_0x245e85['prototype']['then']=function(_0x1b1b71,_0x115b01){
var _0x5dfefc=new this['constructor'](_0x1052ad);
return _0x49e9f3(this,new function(_0x5c8bd9,_0x430fb1,_0x4e0ed4){
this['onFulfilled']='function'==typeof _0x5c8bd9?_0x5c8bd9:null,this['onRejected']='function'==typeof _0x430fb1?_0x430fb1:null,this['promise']=_0x4e0ed4;

}(_0x1b1b71,_0x115b01,_0x5dfefc)),_0x5dfefc;

},_0x245e85['prototype']['finally']=_0x1e0c53,_0x245e85['all']=function(_0x2e3564){
return new _0x245e85(function(_0x23039c,_0x5f3477){
function _0x5278f7(_0x4b8789,_0x1d1984){
try{
if(_0x1d1984&&('object'==typeof _0x1d1984||'function'==typeof _0x1d1984)){
var _0x2a8611=_0x1d1984['then'];
if('function'==typeof _0x2a8611)return void _0x2a8611['call'](_0x1d1984,function(_0x283f0c){
_0x5278f7(_0x4b8789,_0x283f0c);

},_0x5f3477);

}_0x47350e[_0x4b8789]=_0x1d1984,0x0==--_0x199b55&&_0x23039c(_0x47350e);

}catch(_0xb393fb){
_0x5f3477(_0xb393fb);

}
}if(!_0x2e3564||'undefined'==typeof _0x2e3564['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x47350e=Array['prototype']['slice']['call'](_0x2e3564);
if(0x0===_0x47350e['length'])return _0x23039c([]);
for(var _0x199b55=_0x47350e['length'],_0x2635c7=0x0;
_0x47350e['length']>_0x2635c7;
_0x2635c7++)_0x5278f7(_0x2635c7,_0x47350e[_0x2635c7]);

});

},_0x245e85['resolve']=function(_0x10ccfa){
return _0x10ccfa&&'object'==typeof _0x10ccfa&&_0x10ccfa['constructor']===_0x245e85?_0x10ccfa:new _0x245e85(function(_0x1a582c){
_0x1a582c(_0x10ccfa);

});

},_0x245e85['reject']=function(_0x178df3){
return new _0x245e85(function(_0x55d671,_0x208b2c){
_0x208b2c(_0x178df3);

});

},_0x245e85['race']=function(_0x38269b){
return new _0x245e85(function(_0x297cf5,_0x4ddf19){
for(var _0x1070eb=0x0,_0x4383ef=_0x38269b['length'];
_0x4383ef>_0x1070eb;
_0x1070eb++)_0x38269b[_0x1070eb]['then'](_0x297cf5,_0x4ddf19);

});

},_0x245e85['_immediateFn']='function'==typeof setImmediate&&function(_0x3fddf2){
setImmediate(_0x3fddf2);

}||function(_0x2ebfea){
_0x5c2662(_0x2ebfea,0x0);

},_0x245e85['_unhandledRejectionFn']=function(_0x183bac){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x183bac);

};
var _0x3637bb=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x3637bb?_0x3637bb['Promise']['prototype']['finally']||(_0x3637bb['Promise']['prototype']['finally']=_0x1e0c53):_0x3637bb['Promise']=_0x245e85;

}),(function(){
function _0x24cd8e(_0x4c0140,_0x27bcdb){
document['addEventListener']?_0x4c0140['addEventListener']('scroll',_0x27bcdb,!0x1):_0x4c0140['attachEvent']('scroll',_0x27bcdb);

}function _0x19ec7c(_0x38dc6c){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x38dc6c)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x4bd646(_0x38c764,_0x3ccba4){
_0x38c764['a']['style']['cssText']='max-width:none;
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
font:'+_0x3ccba4+';
';

}function _0x44f3bf(_0x17a1dd){
var _0x4e10b6=_0x17a1dd['a']['offsetWidth'],_0x439116=_0x4e10b6+0x64;
return _0x17a1dd['f']['style']['width']=_0x439116+'px',_0x17a1dd['c']['scrollLeft']=_0x439116,_0x17a1dd['b']['scrollLeft']=_0x17a1dd['b']['scrollWidth']+0x64,_0x17a1dd['g']!==_0x4e10b6?(_0x17a1dd['g']=_0x4e10b6,!0x0):!0x1;

}function _0x340245(_0x3db916,_0x91e3){
function _0x40de24(){
var _0x17a8e3=_0x571e0e;
_0x44f3bf(_0x17a8e3)&&_0x17a8e3['a']['parentNode']&&_0x91e3(_0x17a8e3['g']);

}var _0x571e0e=_0x3db916;
_0x24cd8e(_0x3db916['b'],_0x40de24),_0x24cd8e(_0x3db916['c'],_0x40de24),_0x44f3bf(_0x3db916);

}function _0x77acf7(_0x470e40,_0x2e25fe){
var _0x56f867=_0x2e25fe||{

};
this['family']=_0x470e40,this['style']=_0x56f867['style']||'normal',this['weight']=_0x56f867['weight']||'normal',this['stretch']=_0x56f867['stretch']||'normal';

}function _0xa61cf7(){
return null===_0x41ae02&&(_0x41ae02=!!document['fonts']),_0x41ae02;

}function _0x4dc6c0(){
if(null===_0x59a136){
var _0x367ae5=document['createElement']('div');
try{
_0x367ae5['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x47feca){

}_0x59a136=''!==_0x367ae5['style']['font'];

}return _0x59a136;

}function _0x5f4442(_0x3f785d,_0x2a65c4){
return[_0x3f785d['style'],_0x3f785d['weight'],_0x4dc6c0()?_0x3f785d['stretch']:'','100px',_0x2a65c4]['join']('\x20');

}var _0x294f66=null,_0x2bb3f8=null,_0x59a136=null,_0x41ae02=null;
_0x77acf7['prototype']['load']=function(_0x2a38ea,_0x41defc){
var _0x254b6c=this,_0x429f76=_0x2a38ea||'BESbswy',_0x4d5e77=0x0,_0x13099a=_0x41defc||0xbb8,_0x3624c3=new Date()['getTime']();
return new Promise(function(_0x26caca,_0x203416){
var _0x22eaed;
if(_0x22eaed=_0xa61cf7())null===_0x2bb3f8&&(_0xa61cf7()&&/Apple/['test'](window['navigator']['vendor'])?(_0x22eaed=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2bb3f8=!!_0x22eaed&&0x25b>parseInt(_0x22eaed[0x1],0xa)):_0x2bb3f8=!0x1),_0x22eaed=!_0x2bb3f8;
if(_0x22eaed){
_0x22eaed=new Promise(function(_0x23bf4c,_0x22f15b){
function _0x208cc2(){
new Date()['getTime']()-_0x3624c3>=_0x13099a?_0x22f15b(Error(''+_0x13099a+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5f4442(_0x254b6c,'\x22'+_0x254b6c['family']+'\x22'),_0x429f76)['then'](function(_0x5b3762){
0x1<=_0x5b3762['length']?_0x23bf4c():setTimeout(_0x208cc2,0x19);

},_0x22f15b);

}_0x208cc2();

});
var _0xbb4b9d=new Promise(function(_0x226413,_0x41af11){
_0x4d5e77=setTimeout(function(){
_0x41af11(Error(''+_0x13099a+'ms\x20timeout\x20exceeded'));

},_0x13099a);

});
Promise['race']([_0xbb4b9d,_0x22eaed])['then'](function(){
clearTimeout(_0x4d5e77),_0x26caca(_0x254b6c);

},_0x203416);

}else{
var _0x2af1ea=function(){
function _0x259daa(){
var _0x3a4b39;
if(_0x3a4b39=-0x1!=_0x5b7a3b&&-0x1!=_0x24a174||-0x1!=_0x5b7a3b&&-0x1!=_0x1f0901||-0x1!=_0x24a174&&-0x1!=_0x1f0901)(_0x3a4b39=_0x5b7a3b!=_0x24a174&&_0x5b7a3b!=_0x1f0901&&_0x24a174!=_0x1f0901)||(null===_0x294f66&&(_0x3a4b39=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x294f66=!!_0x3a4b39&&(0x218>parseInt(_0x3a4b39[0x1],0xa)||0x218===parseInt(_0x3a4b39[0x1],0xa)&&0xb>=parseInt(_0x3a4b39[0x2],0xa))),_0x3a4b39=_0x294f66&&(_0x5b7a3b==_0x44b890&&_0x24a174==_0x44b890&&_0x1f0901==_0x44b890||_0x5b7a3b==_0x36a58a&&_0x24a174==_0x36a58a&&_0x1f0901==_0x36a58a||_0x5b7a3b==_0x27fdd5&&_0x24a174==_0x27fdd5&&_0x1f0901==_0x27fdd5)),_0x3a4b39=!_0x3a4b39;
_0x3a4b39&&(_0x144829['parentNode']&&_0x144829['parentNode']['removeChild'](_0x144829),clearTimeout(_0x4d5e77),_0x26caca(_0x254b6c));

}function _0x590909(){
if(new Date()['getTime']()-_0x3624c3>=_0x13099a)_0x144829['parentNode']&&_0x144829['parentNode']['removeChild'](_0x144829),_0x203416(Error(''+_0x13099a+'ms\x20timeout\x20exceeded'));
else{
var _0xc45039=document['hidden'];
if(!0x0===_0xc45039||void 0x0===_0xc45039)_0x5b7a3b=_0x4928ea['a']['offsetWidth'],_0x24a174=_0x3adb49['a']['offsetWidth'],_0x1f0901=_0x1d92d8['a']['offsetWidth'],_0x259daa();
_0x4d5e77=setTimeout(_0x590909,0x32);

}
}var _0x4928ea=new _0x19ec7c(_0x429f76),_0x3adb49=new _0x19ec7c(_0x429f76),_0x1d92d8=new _0x19ec7c(_0x429f76),_0x5b7a3b=-0x1,_0x24a174=-0x1,_0x1f0901=-0x1,_0x44b890=-0x1,_0x36a58a=-0x1,_0x27fdd5=-0x1,_0x144829=document['createElement']('div');
_0x144829['dir']='ltr',_0x4bd646(_0x4928ea,_0x5f4442(_0x254b6c,'sans-serif')),_0x4bd646(_0x3adb49,_0x5f4442(_0x254b6c,'serif')),_0x4bd646(_0x1d92d8,_0x5f4442(_0x254b6c,'monospace')),_0x144829['appendChild'](_0x4928ea['a']),_0x144829['appendChild'](_0x3adb49['a']),_0x144829['appendChild'](_0x1d92d8['a']),document['body']['appendChild'](_0x144829),_0x44b890=_0x4928ea['a']['offsetWidth'],_0x36a58a=_0x3adb49['a']['offsetWidth'],_0x27fdd5=_0x1d92d8['a']['offsetWidth'],_0x590909(),_0x340245(_0x4928ea,function(_0x4d85fa){
_0x5b7a3b=_0x4d85fa,_0x259daa();

}),_0x4bd646(_0x4928ea,_0x5f4442(_0x254b6c,'\x22'+_0x254b6c['family']+'\x22,sans-serif')),_0x340245(_0x3adb49,function(_0x239f16){
_0x24a174=_0x239f16,_0x259daa();

}),_0x4bd646(_0x3adb49,_0x5f4442(_0x254b6c,'\x22'+_0x254b6c['family']+'\x22,serif')),_0x340245(_0x1d92d8,function(_0x58d9d9){
_0x1f0901=_0x58d9d9,_0x259daa();

}),_0x4bd646(_0x1d92d8,_0x5f4442(_0x254b6c,'\x22'+_0x254b6c['family']+'\x22,monospace'));

};
document['body']?_0x2af1ea():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4c3c30(){
document['removeEventListener']('DOMContentLoaded',_0x4c3c30),_0x2af1ea();

}):document['attachEvent']('onreadystatechange',function _0x108557(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x108557),_0x2af1ea();

});

}
});

},'object'===typeof module?module['exports']=_0x77acf7:(window['FontFaceObserver']=_0x77acf7,window['FontFaceObserver']['prototype']['load']=_0x77acf7['prototype']['load']);

}()),function(_0x28e912){
Number['prototype']['map']=function(_0x207907,_0x59e2f4,_0x319b8d,_0x1013c6){
return _0x319b8d+(_0x1013c6-_0x319b8d)*((this-_0x207907)/(_0x59e2f4-_0x207907));

},Number['prototype']['limit']=function(_0x9315,_0x1d53a4){
return Math['min'](_0x1d53a4,Math['max'](_0x9315,this));

},Number['prototype']['round']=function(_0xd74d7e){
return _0xd74d7e=Math['pow'](0xa,_0xd74d7e||0x0),Math['round'](this*_0xd74d7e)/_0xd74d7e;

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

},Array['prototype']['erase']=function(_0x594b7c){
for(var _0x382af7=this['length'];
_0x382af7--;
)this[_0x382af7]===_0x594b7c&&this['splice'](_0x382af7,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x5f1be8){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x2b6a44=Array['prototype']['slice']['call'](arguments,0x1),_0x45114e=this,_0x5330bf=function(){

},_0x37cc16=function(){
return _0x45114e['apply'](this instanceof _0x5330bf&&_0x5f1be8?this:_0x5f1be8,_0x2b6a44['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x5330bf['prototype']=this['prototype'],_0x37cc16['prototype']=new _0x5330bf(),_0x37cc16;

},_0x28e912['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x28e912,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x28e912['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2834b3){
return'#'==_0x2834b3['charAt'](0x0)?document['getElementById'](_0x2834b3['substr'](0x1)):document['getElementsByTagName'](_0x2834b3);

},'$new':function(_0x76f1ef){
return document['createElement'](_0x76f1ef);

},'copy':function(_0x30ec45){
if(!_0x30ec45||'object'!=typeof _0x30ec45||_0x30ec45 instanceof HTMLElement||_0x30ec45 instanceof ig['Class'])return _0x30ec45;
if(_0x30ec45 instanceof Array){
for(var _0x5093d7=[],_0x4c602b=0x0,_0x3155e6=_0x30ec45['length'];
_0x4c602b<_0x3155e6;
_0x4c602b++)_0x5093d7[_0x4c602b]=ig['copy'](_0x30ec45[_0x4c602b]);

}else{
for(_0x4c602b in(_0x5093d7={

},_0x30ec45))_0x5093d7[_0x4c602b]=ig['copy'](_0x30ec45[_0x4c602b]);

}return _0x5093d7;

},'merge':function(_0x112390,_0x10a401){
for(var _0x1df015 in _0x10a401){
var _0x4b2813=_0x10a401[_0x1df015];
if('object'!=typeof _0x4b2813||_0x4b2813 instanceof HTMLElement||_0x4b2813 instanceof ig['Class']||null===_0x4b2813)_0x112390[_0x1df015]=_0x4b2813;
else{
if(!_0x112390[_0x1df015]||'object'!=typeof _0x112390[_0x1df015])_0x112390[_0x1df015]=_0x4b2813 instanceof Array?[]:{

};
ig['merge'](_0x112390[_0x1df015],_0x4b2813);

}
}return _0x112390;

},'ksort':function(_0x3a2f7a){
if(!_0x3a2f7a||'object'!=typeof _0x3a2f7a)return[];
var _0x1311cf=[],_0x3d2237=[],_0x5cc204;
for(_0x5cc204 in _0x3a2f7a)_0x1311cf['push'](_0x5cc204);
_0x1311cf['sort']();
for(_0x5cc204=0x0;
_0x5cc204<_0x1311cf['length'];
_0x5cc204++)_0x3d2237['push'](_0x3a2f7a[_0x1311cf[_0x5cc204]]);
return _0x3d2237;

},'setVendorAttribute':function(_0x940449,_0x19fba,_0x247160){
var _0x2f3667=_0x19fba['charAt'](0x0)['toUpperCase']()+_0x19fba['substr'](0x1);
_0x940449[_0x19fba]='undefined'!==typeof _0x940449['imageSmoothingEnabled']?_0x940449['ms'+_0x2f3667]=_0x940449['moz'+_0x2f3667]=_0x940449['o'+_0x2f3667]=_0x247160:_0x940449['ms'+_0x2f3667]=_0x940449['moz'+_0x2f3667]=_0x940449['webkit'+_0x2f3667]=_0x940449['o'+_0x2f3667]=_0x247160;

},'getVendorAttribute':function(_0x5e8ce1,_0x3ec450){
var _0x4f4c20=_0x3ec450['charAt'](0x0)['toUpperCase']()+_0x3ec450['substr'](0x1);
return'undefined'!==typeof _0x5e8ce1['imageSmoothingEnabled']?_0x5e8ce1[_0x3ec450]||_0x5e8ce1['ms'+_0x4f4c20]||_0x5e8ce1['moz'+_0x4f4c20]||_0x5e8ce1['o'+_0x4f4c20]:_0x5e8ce1[_0x3ec450]||_0x5e8ce1['ms'+_0x4f4c20]||_0x5e8ce1['moz'+_0x4f4c20]||_0x5e8ce1['webkit'+_0x4f4c20]||_0x5e8ce1['o'+_0x4f4c20];

},'normalizeVendorAttribute':function(_0x27da0d,_0x4b560b){
var _0x23ba8d=ig['getVendorAttribute'](_0x27da0d,_0x4b560b);
!_0x27da0d[_0x4b560b]&&_0x23ba8d&&(_0x27da0d[_0x4b560b]=_0x23ba8d);

},'getImagePixels':function(_0x21c3fc,_0x37a6d3,_0x9f67df,_0x222f78,_0x248966){
var _0x3e0cea=ig['$new']('canvas');
_0x3e0cea['width']=_0x21c3fc['width'],_0x3e0cea['height']=_0x21c3fc['height'];
var _0x586f70=_0x3e0cea['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3e0cea,_0x586f70);
var _0x331052=ig['getVendorAttribute'](_0x586f70,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x586f70,'getImageDataHD');
var _0x443c75=_0x21c3fc['width']/_0x331052,_0x1c2d5f=_0x21c3fc['height']/_0x331052;
return _0x3e0cea['width']=Math['ceil'](_0x443c75),_0x3e0cea['height']=Math['ceil'](_0x1c2d5f),_0x586f70['drawImage'](_0x21c3fc,0x0,0x0,_0x443c75,_0x1c2d5f),0x1===_0x331052?_0x586f70['getImageData'](_0x37a6d3,_0x9f67df,_0x222f78,_0x248966):_0x586f70['getImageDataHD'](_0x37a6d3,_0x9f67df,_0x222f78,_0x248966);

},'module':function(_0x34765c){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x34765c]&&ig['modules'][_0x34765c]['body'])throw'Module\x20\x27'+_0x34765c+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x34765c,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x34765c]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x1efb3a){
ig['_current']['body']=_0x1efb3a,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3ded43){
ig['resources']['push'](_0x3ded43);

},'setNocache':function(_0x8cf641){
ig['nocache']=_0x8cf641?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x183ee0,_0x55dfc1){
ig['modules'][_0x183ee0]={
'name':_0x183ee0,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0xe93f9c=ig['prefix']+ig['lib']+_0x183ee0['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2764fc=ig['$new']('script');
_0x2764fc['type']='text/javascript',_0x2764fc['src']=_0xe93f9c,_0x2764fc['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2764fc['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x183ee0+'\x20at\x20'+_0xe93f9c+'\x20required\x20from\x20'+_0x55dfc1;

},ig['$']('head')[0x0]['appendChild'](_0x2764fc);

},'_execModules':function(){
for(var _0x4da2a6=!0x1,_0x51937c=0x0;
_0x51937c<ig['_loadQueue']['length'];
_0x51937c++){
for(var _0x162497=ig['_loadQueue'][_0x51937c],_0x35556c=!0x0,_0x4394fd=0x0;
_0x4394fd<_0x162497['requires']['length'];
_0x4394fd++){
var _0x25e999=_0x162497['requires'][_0x4394fd];
ig['modules'][_0x25e999]?ig['modules'][_0x25e999]['loaded']||(_0x35556c=!0x1):(_0x35556c=!0x1,ig['_loadScript'](_0x25e999,_0x162497['name']));

}_0x35556c&&_0x162497['body']&&(ig['_loadQueue']['splice'](_0x51937c,0x1),_0x162497['loaded']=!0x0,_0x162497['body'](),_0x4da2a6=!0x0,_0x51937c--);

}if(_0x4da2a6)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x4da2a6=[];
for(_0x51937c=0x0;
_0x51937c<ig['_loadQueue']['length'];
_0x51937c++){
_0x35556c=[],_0x25e999=ig['_loadQueue'][_0x51937c]['requires'];
for(_0x4394fd=0x0;
_0x4394fd<_0x25e999['length'];
_0x4394fd++)_0x162497=ig['modules'][_0x25e999[_0x4394fd]],(!_0x162497||!_0x162497['loaded'])&&_0x35556c['push'](_0x25e999[_0x4394fd]);
_0x4da2a6['push'](ig['_loadQueue'][_0x51937c]['name']+'\x20(requires:\x20'+_0x35556c['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x4da2a6['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x28e912['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x28e912['innerWidth'],'height':_0x28e912['innerHeight']
},ig['ua']['screen']={
'width':_0x28e912['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x28e912['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x28e912||_0x28e912['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x28e912['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x28e912,'requestAnimationFrame');
if(_0x28e912['requestAnimationFrame']){
var _0x3de1e6=0x1,_0xeea2f5={

};
_0x28e912['ig']['setAnimation']=function(_0x294f0a){
var _0x236ca2=_0x3de1e6++;
_0xeea2f5[_0x236ca2]=!0x0;
var _0xa76c4e=function(){
_0xeea2f5[_0x236ca2]&&(_0x28e912['requestAnimationFrame'](_0xa76c4e),_0x294f0a());

};
return _0x28e912['requestAnimationFrame'](_0xa76c4e),_0x236ca2;

},_0x28e912['ig']['clearAnimation']=function(_0x4f64fd){
delete _0xeea2f5[_0x4f64fd];

};

}else _0x28e912['ig']['setAnimation']=function(_0x176bdd){
return _0x28e912['setInterval'](_0x176bdd,0x3e8/0x3c);

},_0x28e912['ig']['clearAnimation']=function(_0x5bb505){
_0x28e912['clearInterval'](_0x5bb505);

};
var _0x4cef69=!0x1,_0x502a6f=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1be44b=0x0;
_0x28e912['ig']['Class']=function(){

};
var _0x374cca=function(_0x4f5995){
var _0x37c0bb=this['prototype'],_0x3c13cf={

},_0x1b2223;
for(_0x1b2223 in _0x4f5995)'function'==typeof _0x4f5995[_0x1b2223]&&'function'==typeof _0x37c0bb[_0x1b2223]&&_0x502a6f['test'](_0x4f5995[_0x1b2223])?(_0x3c13cf[_0x1b2223]=_0x37c0bb[_0x1b2223],_0x37c0bb[_0x1b2223]=function(_0x100513,_0xa0595b){
return function(){
var _0x4ecc4b=this['parent'];
this['parent']=_0x3c13cf[_0x100513];
var _0xeb9095=_0xa0595b['apply'](this,arguments);
return this['parent']=_0x4ecc4b,_0xeb9095;

};

}(_0x1b2223,_0x4f5995[_0x1b2223])):_0x37c0bb[_0x1b2223]=_0x4f5995[_0x1b2223];

};
_0x28e912['ig']['Class']['extend']=function(_0x5db506){
function _0x21119c(){
if(!_0x4cef69){
if(this['staticInstantiate']){
var _0x37cd81=this['staticInstantiate']['apply'](this,arguments);
if(_0x37cd81)return _0x37cd81;

}for(var _0x4f88cd in this)'object'==typeof this[_0x4f88cd]&&(this[_0x4f88cd]=ig['copy'](this[_0x4f88cd]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x488006=this['prototype'];
_0x4cef69=!0x0;
var _0x1276ff=new this();
_0x4cef69=!0x1;
for(var _0x6a649 in _0x5db506)_0x1276ff[_0x6a649]='function'==typeof _0x5db506[_0x6a649]&&'function'==typeof _0x488006[_0x6a649]&&_0x502a6f['test'](_0x5db506[_0x6a649])?function(_0x30892e,_0x1948be){
return function(){
var _0x2e8d8c=this['parent'];
this['parent']=_0x488006[_0x30892e];
var _0x27707b=_0x1948be['apply'](this,arguments);
return this['parent']=_0x2e8d8c,_0x27707b;

};

}(_0x6a649,_0x5db506[_0x6a649]):_0x5db506[_0x6a649];
return _0x21119c['prototype']=_0x1276ff,_0x21119c['prototype']['constructor']=_0x21119c,_0x21119c['extend']=_0x28e912['ig']['Class']['extend'],_0x21119c['inject']=_0x374cca,_0x21119c['classId']=_0x1276ff['classId']=++_0x1be44b,_0x21119c;

},_0x28e912['ImpactMixin']&&ig['merge'](ig,_0x28e912['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x3b9947){
return ig['Image']['cache'][_0x3b9947]||null;

},'init':function(_0x56b3e8){
this['path']=_0x56b3e8,this['load']();

},'load':function(_0xa3917d){
this['loaded']?_0xa3917d&&_0xa3917d(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0xa3917d||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x27dc00){
var _0x28d159=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xee15f4=this['width']*_0x27dc00,_0x40842d=this['height']*_0x27dc00,_0x11874e=ig['$new']('canvas');
_0x11874e['width']=_0xee15f4,_0x11874e['height']=_0x40842d;
for(var _0x5f0202=_0x11874e['getContext']('2d'),_0x4af32f=_0x5f0202['getImageData'](0x0,0x0,_0xee15f4,_0x40842d),_0x111f2f=0x0;
_0x111f2f<_0x40842d;
_0x111f2f++)for(var _0xe9f7ad=0x0;
_0xe9f7ad<_0xee15f4;
_0xe9f7ad++){
var _0x1d8c33=0x4*(Math['floor'](_0x111f2f/_0x27dc00)*this['width']+Math['floor'](_0xe9f7ad/_0x27dc00)),_0x316bc3=0x4*(_0x111f2f*_0xee15f4+_0xe9f7ad);
_0x4af32f['data'][_0x316bc3]=_0x28d159['data'][_0x1d8c33],_0x4af32f['data'][_0x316bc3+0x1]=_0x28d159['data'][_0x1d8c33+0x1],_0x4af32f['data'][_0x316bc3+0x2]=_0x28d159['data'][_0x1d8c33+0x2],_0x4af32f['data'][_0x316bc3+0x3]=_0x28d159['data'][_0x1d8c33+0x3];

}_0x5f0202['putImageData'](_0x4af32f,0x0,0x0),this['data']=_0x11874e;

},'draw':function(_0x22f789,_0x522707,_0x381a1a,_0x4cf14b,_0x11348c,_0x49acd3){
if(this['loaded']){
var _0x3e69d9=ig['system']['scale'];
_0x11348c=(_0x11348c?_0x11348c:this['width'])*_0x3e69d9,_0x49acd3=(_0x49acd3?_0x49acd3:this['height'])*_0x3e69d9,ig['system']['context']['drawImage'](this['data'],_0x381a1a?_0x381a1a*_0x3e69d9:0x0,_0x4cf14b?_0x4cf14b*_0x3e69d9:0x0,_0x11348c,_0x49acd3,ig['system']['getDrawPos'](_0x22f789),ig['system']['getDrawPos'](_0x522707),_0x11348c,_0x49acd3),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x27fffe,_0x4f79a6,_0x4ae7d3,_0x2359c4,_0x406196,_0x420475,_0x90dd47){
_0x406196=_0x406196?_0x406196:_0x2359c4;
if(this['loaded']&&!(_0x2359c4>this['width']||_0x406196>this['height'])){
var _0x26d1f7=ig['system']['scale'],_0x9b21cc=Math['floor'](_0x2359c4*_0x26d1f7),_0x1391b4=Math['floor'](_0x406196*_0x26d1f7),_0x214136=_0x420475?-0x1:0x1,_0x3b2a77=_0x90dd47?-0x1:0x1;
if(_0x420475||_0x90dd47)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x214136,_0x3b2a77);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4ae7d3*_0x2359c4)%this['width']*_0x26d1f7,Math['floor'](_0x4ae7d3*_0x2359c4/this['width'])*_0x406196*_0x26d1f7,_0x9b21cc,_0x1391b4,ig['system']['getDrawPos'](_0x27fffe)*_0x214136-(_0x420475?_0x9b21cc:0x0),ig['system']['getDrawPos'](_0x4f79a6)*_0x3b2a77-(_0x90dd47?_0x1391b4:0x0),_0x9b21cc,_0x1391b4),(_0x420475||_0x90dd47)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x3f4b27 in ig['Image']['cache'])ig['Image']['cache'][_0x3f4b27]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2225cf){
this['_loadMetrics'](this['data']),this['parent'](_0x2225cf);

},'widthForString':function(_0x39edaa){
if(-0x1!==_0x39edaa['indexOf']('\x0a')){
_0x39edaa=_0x39edaa['split']('\x0a');
for(var _0x2154b0=0x0,_0x24ba43=0x0;
_0x24ba43<_0x39edaa['length'];
_0x24ba43++)_0x2154b0=Math['max'](_0x2154b0,this['_widthForLine'](_0x39edaa[_0x24ba43]));
return _0x2154b0;

}return this['_widthForLine'](_0x39edaa);

},'_widthForLine':function(_0x2b9700){
for(var _0x204ea7=0x0,_0x5cba9f=0x0;
_0x5cba9f<_0x2b9700['length'];
_0x5cba9f++)_0x204ea7+=this['widthMap'][_0x2b9700['charCodeAt'](_0x5cba9f)-this['firstChar']]+this['letterSpacing'];
return _0x204ea7;

},'heightForString':function(_0x3583a3){
return _0x3583a3['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1685c7,_0x37be34,_0x1812f8,_0xf8cdf7){
'string'!=typeof _0x1685c7&&(_0x1685c7=_0x1685c7['toString']());
if(-0x1!==_0x1685c7['indexOf']('\x0a')){
_0x1685c7=_0x1685c7['split']('\x0a');
for(var _0x1eba99=this['height']+this['lineSpacing'],_0x4b6262=0x0;
_0x4b6262<_0x1685c7['length'];
_0x4b6262++)this['draw'](_0x1685c7[_0x4b6262],_0x37be34,_0x1812f8+_0x4b6262*_0x1eba99,_0xf8cdf7);

}else{
if(_0xf8cdf7==ig['Font']['ALIGN']['RIGHT']||_0xf8cdf7==ig['Font']['ALIGN']['CENTER'])_0x4b6262=this['_widthForLine'](_0x1685c7),_0x37be34-=_0xf8cdf7==ig['Font']['ALIGN']['CENTER']?_0x4b6262/0x2:_0x4b6262;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x4b6262=0x0;
_0x4b6262<_0x1685c7['length'];
_0x4b6262++)_0xf8cdf7=_0x1685c7['charCodeAt'](_0x4b6262),_0x37be34+=this['_drawChar'](_0xf8cdf7-this['firstChar'],_0x37be34,_0x1812f8);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1685c7['length'];

}
},'_drawChar':function(_0x45113d,_0x9971ff,_0x11a782){
if(!this['loaded']||0x0>_0x45113d||_0x45113d>=this['indices']['length'])return 0x0;
var _0x242d3e=ig['system']['scale'],_0x442eeb=this['widthMap'][_0x45113d]*_0x242d3e,_0x28f244=(this['height']-0x2)*_0x242d3e;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x45113d]*_0x242d3e,0x0,_0x442eeb,_0x28f244,ig['system']['getDrawPos'](_0x9971ff),ig['system']['getDrawPos'](_0x11a782),_0x442eeb,_0x28f244),this['widthMap'][_0x45113d]+this['letterSpacing'];

},'_loadMetrics':function(_0x3b426c){
this['height']=_0x3b426c['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x215824=ig['getImagePixels'](_0x3b426c,0x0,_0x3b426c['height']-0x1,_0x3b426c['width'],0x1),_0x56de0a=0x0,_0x50beea=0x0,_0x4e9349=0x0;
_0x4e9349<_0x3b426c['width'];
_0x4e9349++){
var _0x223e5d=0x4*_0x4e9349+0x3;
0x7f<_0x215824['data'][_0x223e5d]?_0x50beea++:0x80>_0x215824['data'][_0x223e5d]&&_0x50beea&&(this['widthMap']['push'](_0x50beea),this['indices']['push'](_0x4e9349-_0x50beea),_0x56de0a++,_0x50beea=0x0);

}this['widthMap']['push'](_0x50beea),this['indices']['push'](_0x4e9349-_0x50beea);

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
for(var _0x4711ad=new Audio(),_0x206284=0x0;
_0x206284<ig['Sound']['use']['length'];
_0x206284++){
var _0x23e9fc=ig['Sound']['use'][_0x206284];
if(_0x4711ad['canPlayType'](_0x23e9fc['mime'])){
this['format']=_0x23e9fc;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x5ac7c7,_0x13d3bd,_0x1ac97d){
var _0x483fdd=ig['prefix']+_0x5ac7c7['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5ac7c7]){
if(_0x13d3bd&&this['clips'][_0x5ac7c7]['length']<ig['Sound']['channels'])for(_0x13d3bd=this['clips'][_0x5ac7c7]['length'];
_0x13d3bd<ig['Sound']['channels'];
_0x13d3bd++){
var _0x384fdc=new Audio(_0x483fdd);
_0x384fdc['load'](),this['clips'][_0x5ac7c7]['push'](_0x384fdc);

}return this['clips'][_0x5ac7c7][0x0];

}var _0x2ed0c5=new Audio(_0x483fdd);
_0x1ac97d&&(_0x2ed0c5['addEventListener']('canplaythrough',function _0x4d35d2(_0x45ddb8){
_0x2ed0c5['removeEventListener']('canplaythrough',_0x4d35d2,!0x1),_0x1ac97d(_0x5ac7c7,!0x0,_0x45ddb8);

},!0x1),_0x2ed0c5['addEventListener']('error',function(_0x54ed81){
_0x1ac97d(_0x5ac7c7,!0x1,_0x54ed81);

},!0x1)),_0x2ed0c5['preload']='auto',_0x2ed0c5['load'](),this['clips'][_0x5ac7c7]=[_0x2ed0c5];
if(_0x13d3bd){
for(_0x13d3bd=0x1;
_0x13d3bd<ig['Sound']['channels'];
_0x13d3bd++)_0x384fdc=new Audio(_0x483fdd),_0x384fdc['load'](),this['clips'][_0x5ac7c7]['push'](_0x384fdc);

}return _0x2ed0c5;

},'get':function(_0x5bbc28){
_0x5bbc28=this['clips'][_0x5bbc28];
for(var _0x4c786b=0x0,_0x35fb94;
_0x35fb94=_0x5bbc28[_0x4c786b++];
)if(_0x35fb94['paused']||_0x35fb94['ended'])return _0x35fb94['ended']&&(_0x35fb94['currentTime']=0x0),_0x35fb94;
return _0x5bbc28[0x0]['pause'](),_0x5bbc28[0x0]['currentTime']=0x0,_0x5bbc28[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x54a91f,_0x3a3f8f){
if(ig['Sound']['enabled']){
var _0x3a8f27=ig['soundManager']['load'](_0x54a91f instanceof ig['Sound']?_0x54a91f['path']:_0x54a91f,!0x1);
_0x3a8f27['loop']=this['_loop'],_0x3a8f27['volume']=this['_volume'],_0x3a8f27['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x3a8f27),_0x3a3f8f&&(this['namedTracks'][_0x3a3f8f]=_0x3a8f27),this['currentTrack']||(this['currentTrack']=_0x3a8f27);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x25e665){
if(_0x25e665&&this['namedTracks'][_0x25e665])_0x25e665=this['namedTracks'][_0x25e665],_0x25e665!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x25e665);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x121bb1){
this['_loop']=_0x121bb1;
for(var _0x36fd24 in this['tracks'])this['tracks'][_0x36fd24]['loop']=_0x121bb1;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x27d0f7){
this['_volume']=_0x27d0f7['limit'](0x0,0x1);
for(var _0x436200 in this['tracks'])this['tracks'][_0x436200]['volume']=this['_volume'];

},'fadeOut':function(_0x487f85){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x487f85),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x298feb=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x298feb?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x298feb;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x2b0d2c,_0x322d3f){
this['path']=_0x2b0d2c,this['multiChannel']=!0x1!==_0x322d3f,this['load']();

},'load':function(_0x549d5c){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x549d5c):ig['addResource'](this):_0x549d5c&&_0x549d5c(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x4e56dc,_0x3b1eb1){
this['gameClass']=_0x4e56dc,this['resources']=_0x3b1eb1,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x8c7b6f=0x0;
_0x8c7b6f<this['resources']['length'];
_0x8c7b6f++)this['_unloaded']['push'](this['resources'][_0x8c7b6f]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x25a322=0x0;
_0x25a322<this['resources']['length'];
_0x25a322++)this['loadResource'](this['resources'][_0x25a322]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x538cef){
_0x538cef['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x39d2aa,_0x3e6710){
if(_0x3e6710)this['_unloaded']['erase'](_0x39d2aa);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x39d2aa;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x2f3ea5){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x2f3ea5||0x0;

},'set':function(_0x52dc6f){
this['target']=_0x52dc6f||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x2953d8=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x2953d8;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x100b2e=Date['now']();
ig['Timer']['time']+=Math['min']((_0x100b2e-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x100b2e;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1b07b9,_0xbfe7a9,_0x580cea,_0x429594,_0x548058){
this['fps']=_0xbfe7a9,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x1b07b9),this['resize'](_0x580cea,_0x429594,_0x548058),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x5807b3,_0x372c6d,_0x2010f2){
this['width']=_0x5807b3,this['height']=_0x372c6d,this['scale']=_0x2010f2||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4be89d){
this['running']?this['newGameClass']=_0x4be89d:this['setGameNow'](_0x4be89d);

},'setGameNow':function(_0x32e6f4){
ig['game']=new _0x32e6f4(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x4139a9){
if('function'==typeof _0x4139a9['run'])this['delegate']=_0x4139a9,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x474e83){
this['context']['fillStyle']=_0x474e83,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x493899){
return Math['round'](_0x493899)*this['scale'];

},'SMOOTH':function(_0xdcda2f){
return Math['round'](_0xdcda2f*this['scale']);

},'SUBPIXEL':function(_0x18657e){
return _0x18657e*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x5513f1,_0x242c2e){
ig['setVendorAttribute'](_0x242c2e,'imageSmoothingEnabled',!0x1),_0x5513f1['style']['imageRendering']='-moz-crisp-edges',_0x5513f1['style']['imageRendering']='-o-crisp-edges',_0x5513f1['style']['imageRendering']='-webkit-optimize-contrast',_0x5513f1['style']['imageRendering']='crisp-edges',_0x5513f1['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1fd253,_0x388c99){
ig['setVendorAttribute'](_0x388c99,'imageSmoothingEnabled',!0x0),_0x1fd253['style']['imageRendering']='',_0x1fd253['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x54d94a){
var _0x3e567f=this['bindings'][0x0>_0x54d94a['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x3e567f&&(this['actions'][_0x3e567f]=!0x0,this['presses'][_0x3e567f]=!0x0,this['delayedKeyup'][_0x3e567f]=!0x0,_0x54d94a['stopPropagation'](),_0x54d94a['preventDefault']());

},'mousemove':function(_0x1ce61c){
var _0x6be4c3=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x12cf40={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x12cf40=ig['system']['canvas']['getBoundingClientRect']()),_0x1ce61c=_0x1ce61c['touches']?_0x1ce61c['touches'][0x0]:_0x1ce61c,this['mouse']['x']=(_0x1ce61c['clientX']-_0x12cf40['left'])/_0x6be4c3,this['mouse']['y']=(_0x1ce61c['clientY']-_0x12cf40['top'])/_0x6be4c3;

},'contextmenu':function(_0xe7311f){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0xe7311f['stopPropagation'](),_0xe7311f['preventDefault']());

},'keydown':function(_0x4491cd){
var _0x1f0cf1=_0x4491cd['target']['tagName'];
if(!('INPUT'==_0x1f0cf1||'TEXTAREA'==_0x1f0cf1)){
if(_0x1f0cf1='keydown'==_0x4491cd['type']?_0x4491cd['keyCode']:0x2==_0x4491cd['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x1f0cf1&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x4491cd['type']||'mousedown'==_0x4491cd['type'])&&this['mousemove'](_0x4491cd),_0x1f0cf1=this['bindings'][_0x1f0cf1])this['actions'][_0x1f0cf1]=!0x0,this['locks'][_0x1f0cf1]||(this['presses'][_0x1f0cf1]=!0x0,this['locks'][_0x1f0cf1]=!0x0),_0x4491cd['preventDefault']();

}
},'keyup':function(_0xfea6f4){
var _0x12ab42=_0xfea6f4['target']['tagName'];
if(!('INPUT'==_0x12ab42||'TEXTAREA'==_0x12ab42)){
if(_0x12ab42=this['bindings']['keyup'==_0xfea6f4['type']?_0xfea6f4['keyCode']:0x2==_0xfea6f4['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x12ab42]=!0x0,_0xfea6f4['preventDefault']();

}
},'devicemotion':function(_0x40611a){
this['accel']=_0x40611a['accelerationIncludingGravity'];

},'bind':function(_0xf227e1,_0x5a4696){
0x0>_0xf227e1?this['initMouse']():0x0<_0xf227e1&&this['initKeyboard'](),this['bindings'][_0xf227e1]=_0x5a4696;

},'bindTouch':function(_0x54528c,_0x3ae2fb){
var _0x5bdc1d=ig['$'](_0x54528c),_0x1c733a=this;
_0x5bdc1d['addEventListener']('touchstart',function(_0x161fba){
_0x1c733a['touchStart'](_0x161fba,_0x3ae2fb);

},!0x1),_0x5bdc1d['addEventListener']('touchend',function(_0x15b692){
_0x1c733a['touchEnd'](_0x15b692,_0x3ae2fb);

},!0x1),_0x5bdc1d['addEventListener']('MSPointerDown',function(_0x427de9){
_0x1c733a['touchStart'](_0x427de9,_0x3ae2fb);

},!0x1),_0x5bdc1d['addEventListener']('MSPointerUp',function(_0x434bbb){
_0x1c733a['touchEnd'](_0x434bbb,_0x3ae2fb);

},!0x1);

},'unbind':function(_0x3ba406){
this['delayedKeyup'][this['bindings'][_0x3ba406]]=!0x0,this['bindings'][_0x3ba406]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x1ae663){
return this['actions'][_0x1ae663];

},'pressed':function(_0x1b6e06){
return this['presses'][_0x1b6e06];

},'released':function(_0x3db8be){
return!!this['delayedKeyup'][_0x3db8be];

},'clearPressed':function(){
for(var _0x3a8980 in this['delayedKeyup'])this['actions'][_0x3a8980]=!0x1,this['locks'][_0x3a8980]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x246527,_0x5924ae){
return this['actions'][_0x5924ae]=!0x0,this['presses'][_0x5924ae]=!0x0,_0x246527['stopPropagation'](),_0x246527['preventDefault'](),!0x1;

},'touchEnd':function(_0x1da92c,_0x5cff6e){
return this['delayedKeyup'][_0x5cff6e]=!0x0,_0x1da92c['stopPropagation'](),_0x1da92c['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3ddfeb,_0xcbbe88,_0x253f63,_0x5d0690,_0x1b995a,_0xcd5d36,_0x45111f){
ig['system']=new ig['System'](_0x3ddfeb,_0x253f63,_0x5d0690,_0x1b995a,_0xcd5d36||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x45111f||ig['Loader'])(_0xcbbe88,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x24a558,_0x22d464,_0x131021){
this['width']=_0x22d464,this['height']=_0x131021,this['image']=new ig['Image'](_0x24a558);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3013d5,_0x3d54a8,_0x45d5b2,_0x2b3114){
this['sheet']=_0x3013d5,this['pivot']={
'x':_0x3013d5['width']/0x2,'y':_0x3013d5['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x3d54a8,this['sequence']=_0x45d5b2,this['stop']=!!_0x2b3114,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x2d3349){
this['timer']['set'](this['frameTime']*-_0x2d3349-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1413ed=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1413ed/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1413ed%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4bf960,_0x25868d){
var _0x456897=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4bf960>ig['system']['width']||_0x25868d>ig['system']['height']||(0x0>_0x4bf960+_0x456897||0x0>_0x25868d+_0x456897)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4bf960,_0x25868d,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4bf960+this['pivot']['x']),ig['system']['getDrawPos'](_0x25868d+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4881ec,_0x5b1e0a,_0x24d1c1){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x4881ec,this['pos']['y']=this['last']['y']=_0x5b1e0a,ig['merge'](this,_0x24d1c1);

},'reset':function(_0x30df92,_0x17199e,_0x5ab834){
var _0x1e2d1b=this['constructor']['prototype'];
this['pos']['x']=_0x30df92,this['pos']['y']=_0x17199e,this['last']['x']=_0x30df92,this['last']['y']=_0x17199e,this['vel']['x']=_0x1e2d1b['vel']['x'],this['vel']['y']=_0x1e2d1b['vel']['y'],this['accel']['x']=_0x1e2d1b['accel']['x'],this['accel']['y']=_0x1e2d1b['accel']['y'],this['health']=_0x1e2d1b['health'],this['_killed']=_0x1e2d1b['_killed'],this['standing']=_0x1e2d1b['standing'],this['type']=_0x1e2d1b['type'],this['checkAgainst']=_0x1e2d1b['checkAgainst'],this['collides']=_0x1e2d1b['collides'],ig['merge'](this,_0x5ab834);

},'addAnim':function(_0x2b5231,_0x1f6db4,_0x557795,_0x451f10){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x2b5231+'\x20to.';
return _0x1f6db4=new ig['Animation'](this['animSheet'],_0x1f6db4,_0x557795,_0x451f10),this['anims'][_0x2b5231]=_0x1f6db4,this['currentAnim']||(this['currentAnim']=_0x1f6db4),_0x1f6db4;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x1c146c=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x1c146c),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x4d4361,_0x14b847,_0x64d2d7,_0x403a10){
return _0x14b847?(_0x4d4361+_0x14b847*ig['system']['tick'])['limit'](-_0x403a10,_0x403a10):_0x64d2d7?(_0x14b847=_0x64d2d7*ig['system']['tick'],0x0<_0x4d4361-_0x14b847?_0x4d4361-_0x14b847:0x0>_0x4d4361+_0x14b847?_0x4d4361+_0x14b847:0x0):_0x4d4361['limit'](-_0x403a10,_0x403a10);

},'handleMovementTrace':function(_0x5cbda1){
this['standing']=!0x1,_0x5cbda1['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x5cbda1['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5cbda1['collision']['slope']){
var _0x4facf1=_0x5cbda1['collision']['slope'];
if(0x0<this['bounciness']){
var _0x21b08d=this['vel']['x']*_0x4facf1['nx']+this['vel']['y']*_0x4facf1['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4facf1['nx']*_0x21b08d)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4facf1['ny']*_0x21b08d)*this['bounciness'];

}else _0x21b08d=(this['vel']['x']*_0x4facf1['x']+this['vel']['y']*_0x4facf1['y'])/(_0x4facf1['x']*_0x4facf1['x']+_0x4facf1['y']*_0x4facf1['y']),this['vel']['x']=_0x4facf1['x']*_0x21b08d,this['vel']['y']=_0x4facf1['y']*_0x21b08d,_0x4facf1=Math['atan2'](_0x4facf1['x'],_0x4facf1['y']),_0x4facf1>this['slopeStanding']['min']&&_0x4facf1<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5cbda1['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x4433e7){
this['health']-=_0x4433e7,0x0>=this['health']&&this['kill']();

},'touches':function(_0x471cd4){
return!(this['pos']['x']>=_0x471cd4['pos']['x']+_0x471cd4['size']['x']||this['pos']['x']+this['size']['x']<=_0x471cd4['pos']['x']||this['pos']['y']>=_0x471cd4['pos']['y']+_0x471cd4['size']['y']||this['pos']['y']+this['size']['y']<=_0x471cd4['pos']['y']);

},'distanceTo':function(_0x4057c4){
var _0x221c98=this['pos']['x']+this['size']['x']/0x2-(_0x4057c4['pos']['x']+_0x4057c4['size']['x']/0x2);
return _0x4057c4=this['pos']['y']+this['size']['y']/0x2-(_0x4057c4['pos']['y']+_0x4057c4['size']['y']/0x2),Math['sqrt'](_0x221c98*_0x221c98+_0x4057c4*_0x4057c4);

},'angleTo':function(_0x301627){
return Math['atan2'](_0x301627['pos']['y']+_0x301627['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x301627['pos']['x']+_0x301627['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x3cc50f,_0x4f1fa8){
_0x3cc50f['checkAgainst']&_0x4f1fa8['type']&&_0x3cc50f['check'](_0x4f1fa8),_0x4f1fa8['checkAgainst']&_0x3cc50f['type']&&_0x4f1fa8['check'](_0x3cc50f),_0x3cc50f['collides']&&_0x4f1fa8['collides']&&_0x3cc50f['collides']+_0x4f1fa8['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x3cc50f,_0x4f1fa8);

},ig['Entity']['solveCollision']=function(_0x40d9a9,_0x500576){
var _0x5f1633=null;
if(_0x40d9a9['collides']==ig['Entity']['COLLIDES']['LITE']||_0x500576['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5f1633=_0x40d9a9;
else{
if(_0x500576['collides']==ig['Entity']['COLLIDES']['LITE']||_0x40d9a9['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5f1633=_0x500576;

}_0x40d9a9['last']['x']+_0x40d9a9['size']['x']>_0x500576['last']['x']&&_0x40d9a9['last']['x']<_0x500576['last']['x']+_0x500576['size']['x']?(_0x40d9a9['last']['y']<_0x500576['last']['y']?ig['Entity']['seperateOnYAxis'](_0x40d9a9,_0x500576,_0x5f1633):ig['Entity']['seperateOnYAxis'](_0x500576,_0x40d9a9,_0x5f1633),_0x40d9a9['collideWith'](_0x500576,'y'),_0x500576['collideWith'](_0x40d9a9,'y')):_0x40d9a9['last']['y']+_0x40d9a9['size']['y']>_0x500576['last']['y']&&_0x40d9a9['last']['y']<_0x500576['last']['y']+_0x500576['size']['y']&&(_0x40d9a9['last']['x']<_0x500576['last']['x']?ig['Entity']['seperateOnXAxis'](_0x40d9a9,_0x500576,_0x5f1633):ig['Entity']['seperateOnXAxis'](_0x500576,_0x40d9a9,_0x5f1633),_0x40d9a9['collideWith'](_0x500576,'x'),_0x500576['collideWith'](_0x40d9a9,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x4f9199,_0x510083,_0x58d94a){
var _0x243e6d=_0x4f9199['pos']['x']+_0x4f9199['size']['x']-_0x510083['pos']['x'];
_0x58d94a?(_0x58d94a['vel']['x']=-_0x58d94a['vel']['x']*_0x58d94a['bounciness']+(_0x4f9199===_0x58d94a?_0x510083:_0x4f9199)['vel']['x'],_0x510083=ig['game']['collisionMap']['trace'](_0x58d94a['pos']['x'],_0x58d94a['pos']['y'],_0x58d94a==_0x4f9199?-_0x243e6d:_0x243e6d,0x0,_0x58d94a['size']['x'],_0x58d94a['size']['y']),_0x58d94a['pos']['x']=_0x510083['pos']['x']):(_0x58d94a=(_0x4f9199['vel']['x']-_0x510083['vel']['x'])/0x2,_0x4f9199['vel']['x']=-_0x58d94a,_0x510083['vel']['x']=_0x58d94a,_0x58d94a=ig['game']['collisionMap']['trace'](_0x4f9199['pos']['x'],_0x4f9199['pos']['y'],-_0x243e6d/0x2,0x0,_0x4f9199['size']['x'],_0x4f9199['size']['y']),_0x4f9199['pos']['x']=Math['floor'](_0x58d94a['pos']['x']),_0x4f9199=ig['game']['collisionMap']['trace'](_0x510083['pos']['x'],_0x510083['pos']['y'],_0x243e6d/0x2,0x0,_0x510083['size']['x'],_0x510083['size']['y']),_0x510083['pos']['x']=Math['ceil'](_0x4f9199['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x2f3132,_0x268aea,_0x52d37e){
var _0x90d43c=_0x2f3132['pos']['y']+_0x2f3132['size']['y']-_0x268aea['pos']['y'];
if(_0x52d37e){
_0x268aea=_0x2f3132===_0x52d37e?_0x268aea:_0x2f3132,_0x52d37e['vel']['y']=-_0x52d37e['vel']['y']*_0x52d37e['bounciness']+_0x268aea['vel']['y'];
var _0x4101db=0x0;
_0x52d37e==_0x2f3132&&Math['abs'](_0x52d37e['vel']['y']-_0x268aea['vel']['y'])<_0x52d37e['minBounceVelocity']&&(_0x52d37e['standing']=!0x0,_0x4101db=_0x268aea['vel']['x']*ig['system']['tick']),_0x2f3132=ig['game']['collisionMap']['trace'](_0x52d37e['pos']['x'],_0x52d37e['pos']['y'],_0x4101db,_0x52d37e==_0x2f3132?-_0x90d43c:_0x90d43c,_0x52d37e['size']['x'],_0x52d37e['size']['y']),_0x52d37e['pos']['y']=_0x2f3132['pos']['y'],_0x52d37e['pos']['x']=_0x2f3132['pos']['x'];

}else ig['game']['gravity']&&(_0x268aea['standing']||0x0<_0x2f3132['vel']['y'])?(_0x52d37e=ig['game']['collisionMap']['trace'](_0x2f3132['pos']['x'],_0x2f3132['pos']['y'],0x0,-(_0x2f3132['pos']['y']+_0x2f3132['size']['y']-_0x268aea['pos']['y']),_0x2f3132['size']['x'],_0x2f3132['size']['y']),_0x2f3132['pos']['y']=_0x52d37e['pos']['y'],0x0<_0x2f3132['bounciness']&&_0x2f3132['vel']['y']>_0x2f3132['minBounceVelocity']?_0x2f3132['vel']['y']*=-_0x2f3132['bounciness']:(_0x2f3132['standing']=!0x0,_0x2f3132['vel']['y']=0x0)):(_0x52d37e=(_0x2f3132['vel']['y']-_0x268aea['vel']['y'])/0x2,_0x2f3132['vel']['y']=-_0x52d37e,_0x268aea['vel']['y']=_0x52d37e,_0x4101db=_0x268aea['vel']['x']*ig['system']['tick'],_0x52d37e=ig['game']['collisionMap']['trace'](_0x2f3132['pos']['x'],_0x2f3132['pos']['y'],_0x4101db,-_0x90d43c/0x2,_0x2f3132['size']['x'],_0x2f3132['size']['y']),_0x2f3132['pos']['y']=_0x52d37e['pos']['y'],_0x2f3132=ig['game']['collisionMap']['trace'](_0x268aea['pos']['x'],_0x268aea['pos']['y'],0x0,_0x90d43c/0x2,_0x268aea['size']['x'],_0x268aea['size']['y']),_0x268aea['pos']['y']=_0x2f3132['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3f8b48,_0x1266a6){
this['tilesize']=_0x3f8b48,this['data']=_0x1266a6,this['height']=_0x1266a6['length'],this['width']=_0x1266a6[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4101de,_0x1d6989){
var _0x4df9c4=Math['floor'](_0x4101de/this['tilesize']),_0x1673b5=Math['floor'](_0x1d6989/this['tilesize']);
return 0x0<=_0x4df9c4&&_0x4df9c4<this['width']&&0x0<=_0x1673b5&&_0x1673b5<this['height']?this['data'][_0x1673b5][_0x4df9c4]:0x0;

},'setTile':function(_0x3159ed,_0xb7bed3,_0x22b3b8){
_0x3159ed=Math['floor'](_0x3159ed/this['tilesize']),_0xb7bed3=Math['floor'](_0xb7bed3/this['tilesize']),0x0<=_0x3159ed&&_0x3159ed<this['width']&&0x0<=_0xb7bed3&&_0xb7bed3<this['height']&&(this['data'][_0xb7bed3][_0x3159ed]=_0x22b3b8);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x137011,_0x335835,_0x518b01){
this['parent'](_0x137011,_0x335835),this['tiledef']=_0x518b01||ig['CollisionMap']['defaultTileDef'];
for(var _0x3ad056 in this['tiledef'])_0x3ad056|0x0>this['lastSlope']&&(this['lastSlope']=_0x3ad056|0x0);

},'trace':function(_0x4b8d4e,_0x418de8,_0x401412,_0x5e6b07,_0x3137ba,_0x172e84){
var _0x7ae46b={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4b8d4e,'y':_0x418de8
},'tile':{
'x':0x0,'y':0x0
}
},_0xe0a5b2=Math['ceil'](Math['max'](Math['abs'](_0x401412),Math['abs'](_0x5e6b07))/this['tilesize']);
if(0x1<_0xe0a5b2){
for(var _0x43e09e=_0x401412/_0xe0a5b2,_0x3a9372=_0x5e6b07/_0xe0a5b2,_0x29e1a7=0x0;
_0x29e1a7<_0xe0a5b2&&(_0x43e09e||_0x3a9372)&&!(this['_traceStep'](_0x7ae46b,_0x4b8d4e,_0x418de8,_0x43e09e,_0x3a9372,_0x3137ba,_0x172e84,_0x401412,_0x5e6b07,_0x29e1a7),_0x4b8d4e=_0x7ae46b['pos']['x'],_0x418de8=_0x7ae46b['pos']['y'],_0x7ae46b['collision']['x']&&(_0x401412=_0x43e09e=0x0),_0x7ae46b['collision']['y']&&(_0x5e6b07=_0x3a9372=0x0),_0x7ae46b['collision']['slope']);
_0x29e1a7++);

}else this['_traceStep'](_0x7ae46b,_0x4b8d4e,_0x418de8,_0x401412,_0x5e6b07,_0x3137ba,_0x172e84,_0x401412,_0x5e6b07,0x0);
return _0x7ae46b;

},'_traceStep':function(_0xe82669,_0x42bd0a,_0x242337,_0xf5cd14,_0x451d9c,_0x5933b8,_0x1b2e6f,_0x13f174,_0x14684a,_0x260ab0){
_0xe82669['pos']['x']+=_0xf5cd14,_0xe82669['pos']['y']+=_0x451d9c;
var _0x1c0ed6=0x0;
if(_0xf5cd14){
var _0x2e32c0=0x0<_0xf5cd14?_0x5933b8:0x0,_0xeb2453=0x0>_0xf5cd14?this['tilesize']:0x0,_0x1c0ed6=Math['max'](Math['floor'](_0x242337/this['tilesize']),0x0),_0x2c2b8f=Math['min'](Math['ceil']((_0x242337+_0x1b2e6f)/this['tilesize']),this['height']);
_0xf5cd14=Math['floor']((_0xe82669['pos']['x']+_0x2e32c0)/this['tilesize']);
var _0x879fab=Math['floor']((_0x42bd0a+_0x2e32c0)/this['tilesize']);
if(0x0<_0x260ab0||_0xf5cd14==_0x879fab||0x0>_0x879fab||_0x879fab>=this['width'])_0x879fab=-0x1;
if(0x0<=_0xf5cd14&&_0xf5cd14<this['width']){
for(var _0x467278=_0x1c0ed6;
_0x467278<_0x2c2b8f&&!(-0x1!=_0x879fab&&(_0x1c0ed6=this['data'][_0x467278][_0x879fab],0x1<_0x1c0ed6&&_0x1c0ed6<=this['lastSlope']&&this['_checkTileDef'](_0xe82669,_0x1c0ed6,_0x42bd0a,_0x242337,_0x13f174,_0x14684a,_0x5933b8,_0x1b2e6f,_0x879fab,_0x467278)));
_0x467278++)if(_0x1c0ed6=this['data'][_0x467278][_0xf5cd14],0x1==_0x1c0ed6||_0x1c0ed6>this['lastSlope']||0x1<_0x1c0ed6&&this['_checkTileDef'](_0xe82669,_0x1c0ed6,_0x42bd0a,_0x242337,_0x13f174,_0x14684a,_0x5933b8,_0x1b2e6f,_0xf5cd14,_0x467278)){
if(0x1<_0x1c0ed6&&_0x1c0ed6<=this['lastSlope']&&_0xe82669['collision']['slope'])break;
_0xe82669['collision']['x']=!0x0,_0xe82669['tile']['x']=_0x1c0ed6,_0x42bd0a=_0xe82669['pos']['x']=_0xf5cd14*this['tilesize']-_0x2e32c0+_0xeb2453,_0x13f174=0x0;
break;

}
}
}if(_0x451d9c){
_0x2e32c0=0x0<_0x451d9c?_0x1b2e6f:0x0,_0x451d9c=0x0>_0x451d9c?this['tilesize']:0x0,_0x1c0ed6=Math['max'](Math['floor'](_0xe82669['pos']['x']/this['tilesize']),0x0),_0xeb2453=Math['min'](Math['ceil']((_0xe82669['pos']['x']+_0x5933b8)/this['tilesize']),this['width']),_0x467278=Math['floor']((_0xe82669['pos']['y']+_0x2e32c0)/this['tilesize']),_0x2c2b8f=Math['floor']((_0x242337+_0x2e32c0)/this['tilesize']);
if(0x0<_0x260ab0||_0x467278==_0x2c2b8f||0x0>_0x2c2b8f||_0x2c2b8f>=this['height'])_0x2c2b8f=-0x1;
if(0x0<=_0x467278&&_0x467278<this['height']){
for(_0xf5cd14=_0x1c0ed6;
_0xf5cd14<_0xeb2453&&!(-0x1!=_0x2c2b8f&&(_0x1c0ed6=this['data'][_0x2c2b8f][_0xf5cd14],0x1<_0x1c0ed6&&_0x1c0ed6<=this['lastSlope']&&this['_checkTileDef'](_0xe82669,_0x1c0ed6,_0x42bd0a,_0x242337,_0x13f174,_0x14684a,_0x5933b8,_0x1b2e6f,_0xf5cd14,_0x2c2b8f)));
_0xf5cd14++)if(_0x1c0ed6=this['data'][_0x467278][_0xf5cd14],0x1==_0x1c0ed6||_0x1c0ed6>this['lastSlope']||0x1<_0x1c0ed6&&this['_checkTileDef'](_0xe82669,_0x1c0ed6,_0x42bd0a,_0x242337,_0x13f174,_0x14684a,_0x5933b8,_0x1b2e6f,_0xf5cd14,_0x467278)){
if(0x1<_0x1c0ed6&&_0x1c0ed6<=this['lastSlope']&&_0xe82669['collision']['slope'])break;
_0xe82669['collision']['y']=!0x0,_0xe82669['tile']['y']=_0x1c0ed6,_0xe82669['pos']['y']=_0x467278*this['tilesize']-_0x2e32c0+_0x451d9c;
break;

}
}
}
},'_checkTileDef':function(_0x269de8,_0x29d260,_0x260271,_0x1667d0,_0x26db6c,_0x391696,_0x9043df,_0x1f1766,_0x5bfb5c,_0x39f613){
var _0x505803=this['tiledef'][_0x29d260];
if(!_0x505803)return!0x1;
_0x29d260=(_0x505803[0x2]-_0x505803[0x0])*this['tilesize'];
var _0x43f06e=(_0x505803[0x3]-_0x505803[0x1])*this['tilesize'],_0x43ecd8=_0x505803[0x4];
_0x9043df=_0x260271+_0x26db6c+(0x0>_0x43f06e?_0x9043df:0x0)-(_0x5bfb5c+_0x505803[0x0])*this['tilesize'],_0x1f1766=_0x1667d0+_0x391696+(0x0<_0x29d260?_0x1f1766:0x0)-(_0x39f613+_0x505803[0x1])*this['tilesize'];
if(0x0<_0x29d260*_0x1f1766-_0x43f06e*_0x9043df){
if(0x0>_0x26db6c*-_0x43f06e+_0x391696*_0x29d260)return _0x43ecd8;
_0x5bfb5c=Math['sqrt'](_0x29d260*_0x29d260+_0x43f06e*_0x43f06e),_0x39f613=_0x43f06e/_0x5bfb5c,_0x5bfb5c=-_0x29d260/_0x5bfb5c;
var _0x3fe913=_0x9043df*_0x39f613+_0x1f1766*_0x5bfb5c,_0x505803=_0x39f613*_0x3fe913,_0x3fe913=_0x5bfb5c*_0x3fe913;
if(_0x505803*_0x505803+_0x3fe913*_0x3fe913>=_0x26db6c*_0x26db6c+_0x391696*_0x391696)return _0x43ecd8||0.5>_0x29d260*(_0x1f1766-_0x391696)-_0x43f06e*(_0x9043df-_0x26db6c);
return _0x269de8['pos']['x']=_0x260271+_0x26db6c-_0x505803,_0x269de8['pos']['y']=_0x1667d0+_0x391696-_0x3fe913,_0x269de8['collision']['slope']={
'x':_0x29d260,'y':_0x43f06e,'nx':_0x39f613,'ny':_0x5bfb5c
},!0x0;

}return!0x1;

}
});
var _0x497b16=0x1/0x3,_0x44715d=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x44715d,!0x0],0x6:[0x0,_0x44715d,0x1,_0x497b16,!0x0],0x7:[0x0,_0x497b16,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x44715d,0x1,0x1,0x0,!0x0],0x2b:[_0x497b16,0x1,_0x44715d,0x0,!0x0],0x36:[0x0,0x1,_0x497b16,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x497b16,!0x0],0x1c:[0x0,_0x497b16,0x1,_0x44715d,!0x0],0x1d:[0x0,_0x44715d,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x497b16,0x1,!0x0],0x2c:[_0x497b16,0x0,_0x44715d,0x1,!0x0],0x37:[_0x44715d,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x497b16,0x0,0x0,!0x0],0x11:[0x1,_0x44715d,0x0,_0x497b16,!0x0],0x12:[0x1,0x1,0x0,_0x44715d,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x497b16,0x1,0x0,0x0,!0x0],0x29:[_0x44715d,0x1,_0x497b16,0x0,!0x0],0x34:[0x1,0x1,_0x44715d,0x0,!0x0],0x26:[0x1,_0x44715d,0x0,0x1,!0x0],0x27:[0x1,_0x497b16,0x0,_0x44715d,!0x0],0x28:[0x1,0x0,0x0,_0x497b16,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x44715d,0x1,!0x0],0x2a:[_0x44715d,0x0,_0x497b16,0x1,!0x0],0x35:[_0x497b16,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x45736a,_0x353336,_0x50b99b,_0xb80670){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x45736a+_0x50b99b,'y':_0x353336+_0xb80670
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

},'init':function(_0x1e35c5,_0x16b959,_0x2c805c){
this['parent'](_0x1e35c5,_0x16b959),this['setTileset'](_0x2c805c);

},'setTileset':function(_0x2f3d2d){
this['tilesetName']=_0x2f3d2d instanceof ig['Image']?_0x2f3d2d['path']:_0x2f3d2d,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4e8d4a,_0x3e1296){
this['scroll']['x']=_0x4e8d4a/this['distance'],this['scroll']['y']=_0x3e1296/this['distance'];

},'preRenderMapToChunks':function(){
var _0xd70992=this['width']*this['tilesize']*ig['system']['scale'],_0x2e0d3a=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xd70992,_0x2e0d3a),this['chunkSize']);
var _0x1d9154=Math['ceil'](_0xd70992/this['chunkSize']),_0x2e2c4d=Math['ceil'](_0x2e0d3a/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x92d683=0x0;
_0x92d683<_0x2e2c4d;
_0x92d683++){
this['preRenderedChunks'][_0x92d683]=[];
for(var _0x49b6bc=0x0;
_0x49b6bc<_0x1d9154;
_0x49b6bc++)this['preRenderedChunks'][_0x92d683][_0x49b6bc]=this['preRenderChunk'](_0x49b6bc,_0x92d683,_0x49b6bc==_0x1d9154-0x1?_0xd70992-_0x49b6bc*this['chunkSize']:this['chunkSize'],_0x92d683==_0x2e2c4d-0x1?_0x2e0d3a-_0x92d683*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x355669,_0x4396d6,_0x4f6dc7,_0x4a32d1){
var _0x2191ef=_0x4f6dc7/this['tilesize']/ ig['system']['scale']+0x1,_0x422bcb=_0x4a32d1/this['tilesize']/ ig['system']['scale']+0x1,_0x236e3e=_0x355669*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x450ed2=_0x4396d6*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x355669=Math['floor'](_0x355669*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x4396d6=Math['floor'](_0x4396d6*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0xa1ed96=ig['$new']('canvas');
_0xa1ed96['width']=_0x4f6dc7,_0xa1ed96['height']=_0x4a32d1,_0xa1ed96['retinaResolutionEnabled']=!0x1,_0x4a32d1=_0xa1ed96['getContext']('2d'),ig['System']['scaleMode'](_0xa1ed96,_0x4a32d1),_0x4f6dc7=ig['system']['context'],ig['system']['context']=_0x4a32d1;
for(_0x4a32d1=0x0;
_0x4a32d1<_0x2191ef;
_0x4a32d1++)for(var _0x40e2f2=0x0;
_0x40e2f2<_0x422bcb;
_0x40e2f2++)if(_0x4a32d1+_0x355669<this['width']&&_0x40e2f2+_0x4396d6<this['height']){
var _0x2587b7=this['data'][_0x40e2f2+_0x4396d6][_0x4a32d1+_0x355669];
_0x2587b7&&this['tiles']['drawTile'](_0x4a32d1*this['tilesize']-_0x236e3e,_0x40e2f2*this['tilesize']-_0x450ed2,_0x2587b7-0x1,this['tilesize']);

}return ig['system']['context']=_0x4f6dc7,_0xa1ed96;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x25af08=ig['system']['getDrawPos'](this['scroll']['x']),_0x39c489=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x62460d=this['width']*this['tilesize']*ig['system']['scale'],_0x25af08=(_0x25af08%_0x62460d+_0x62460d)%_0x62460d,_0x62460d=this['height']*this['tilesize']*ig['system']['scale'],_0x39c489=(_0x39c489%_0x62460d+_0x62460d)%_0x62460d;
var _0x62460d=Math['max'](Math['floor'](_0x25af08/this['chunkSize']),0x0),_0x66b305=Math['max'](Math['floor'](_0x39c489/this['chunkSize']),0x0),_0x2d87e3=Math['ceil']((_0x25af08+ig['system']['realWidth'])/this['chunkSize']),_0x4c9f89=Math['ceil']((_0x39c489+ig['system']['realHeight'])/this['chunkSize']),_0x511e6f=this['preRenderedChunks'][0x0]['length'],_0x391f87=this['preRenderedChunks']['length'];
this['repeat']||(_0x2d87e3=Math['min'](_0x2d87e3,_0x511e6f),_0x4c9f89=Math['min'](_0x4c9f89,_0x391f87));
for(var _0x3d1cba=0x0;
_0x66b305<_0x4c9f89;
_0x66b305++){
for(var _0xade12=0x0,_0x5189c6=_0x62460d;
_0x5189c6<_0x2d87e3;
_0x5189c6++){
var _0x4a3503=this['preRenderedChunks'][_0x66b305%_0x391f87][_0x5189c6%_0x511e6f],_0x2a793a=-_0x25af08+_0x5189c6*this['chunkSize']-_0xade12,_0x4af30a=-_0x39c489+_0x66b305*this['chunkSize']-_0x3d1cba;
ig['system']['context']['drawImage'](_0x4a3503,_0x2a793a,_0x4af30a),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2a793a,_0x4af30a,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x4a3503['width']<this['chunkSize']&&_0x2a793a+_0x4a3503['width']<ig['system']['realWidth']&&(_0xade12+=this['chunkSize']-_0x4a3503['width'],_0x2d87e3++);

}this['repeat']&&_0x4a3503['height']<this['chunkSize']&&_0x4af30a+_0x4a3503['height']<ig['system']['realHeight']&&(_0x3d1cba+=this['chunkSize']-_0x4a3503['height'],_0x4c9f89++);

}
},'drawTiled':function(){
for(var _0x588c37=0x0,_0x68ae2=null,_0x1b7884=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x188942=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5ea7aa=this['scroll']['x']%this['tilesize'],_0x2cb42f=this['scroll']['y']%this['tilesize'],_0x1dd309=-_0x5ea7aa-this['tilesize'],_0x5ea7aa=ig['system']['width']+this['tilesize']-_0x5ea7aa,_0x325126=ig['system']['height']+this['tilesize']-_0x2cb42f,_0x5ad5f9=-0x1,_0x2cb42f=-_0x2cb42f-this['tilesize'];
_0x2cb42f<_0x325126;
_0x5ad5f9++,_0x2cb42f+=this['tilesize']){
var _0x4251fa=_0x5ad5f9+_0x188942;
if(_0x4251fa>=this['height']||0x0>_0x4251fa){
if(!this['repeat'])continue;
_0x4251fa=(_0x4251fa%this['height']+this['height'])%this['height'];

}for(var _0x6335b8=-0x1,_0x48fd90=_0x1dd309;
_0x48fd90<_0x5ea7aa;
_0x6335b8++,_0x48fd90+=this['tilesize']){
_0x588c37=_0x6335b8+_0x1b7884;
if(_0x588c37>=this['width']||0x0>_0x588c37){
if(!this['repeat'])continue;
_0x588c37=(_0x588c37%this['width']+this['width'])%this['width'];

}if(_0x588c37=this['data'][_0x4251fa][_0x588c37])(_0x68ae2=this['anims'][_0x588c37-0x1])?_0x68ae2['draw'](_0x48fd90,_0x2cb42f):this['tiles']['drawTile'](_0x48fd90,_0x2cb42f,_0x588c37-0x1,this['tilesize']);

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

},'loadLevel':function(_0x1ac06c){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x1d81eb=0x0;
_0x1d81eb<_0x1ac06c['entities']['length'];
_0x1d81eb++){
var _0x446b53=_0x1ac06c['entities'][_0x1d81eb];
this['spawnEntity'](_0x446b53['type'],_0x446b53['x'],_0x446b53['y'],_0x446b53['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x1d81eb=0x0;
_0x1d81eb<_0x1ac06c['layer']['length'];
_0x1d81eb++)if(_0x446b53=_0x1ac06c['layer'][_0x1d81eb],'collision'==_0x446b53['name'])this['collisionMap']=new ig['CollisionMap'](_0x446b53['tilesize'],_0x446b53['data']);
else{
var _0x33e2e5=new ig['BackgroundMap'](_0x446b53['tilesize'],_0x446b53['data'],_0x446b53['tilesetName']);
_0x33e2e5['anims']=this['backgroundAnims'][_0x446b53['tilesetName']]||{

},_0x33e2e5['repeat']=_0x446b53['repeat'],_0x33e2e5['distance']=_0x446b53['distance'],_0x33e2e5['foreground']=!!_0x446b53['foreground'],_0x33e2e5['preRender']=!!_0x446b53['preRender'],_0x33e2e5['name']=_0x446b53['name'],this['backgroundMaps']['push'](_0x33e2e5);

}for(_0x1d81eb=0x0;
_0x1d81eb<this['entities']['length'];
_0x1d81eb++)this['entities'][_0x1d81eb]['ready']();

},'loadLevelDeferred':function(_0x77bed8){
this['_levelToLoad']=_0x77bed8;

},'getMapByName':function(_0xe40f6b){
if('collision'==_0xe40f6b)return this['collisionMap'];
for(var _0x1262d3=0x0;
_0x1262d3<this['backgroundMaps']['length'];
_0x1262d3++)if(this['backgroundMaps'][_0x1262d3]['name']==_0xe40f6b)return this['backgroundMaps'][_0x1262d3];
return null;

},'getEntityByName':function(_0x5853e1){
return this['namedEntities'][_0x5853e1];

},'getEntitiesByType':function(_0x71cd00){
_0x71cd00='string'===typeof _0x71cd00?ig['global'][_0x71cd00]:_0x71cd00;
for(var _0xfd78f7=[],_0x340c93=0x0;
_0x340c93<this['entities']['length'];
_0x340c93++){
var _0x1a61df=this['entities'][_0x340c93];
_0x1a61df instanceof _0x71cd00&&!_0x1a61df['_killed']&&_0xfd78f7['push'](_0x1a61df);

}return _0xfd78f7;

},'spawnEntity':function(_0x33e327,_0x34934f,_0xc49ecd,_0x400cc9){
var _0x1a6369='string'===typeof _0x33e327?ig['global'][_0x33e327]:_0x33e327;
if(!_0x1a6369)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x33e327;
return _0x33e327=new _0x1a6369(_0x34934f,_0xc49ecd,_0x400cc9||{

}),this['entities']['push'](_0x33e327),_0x33e327['name']&&(this['namedEntities'][_0x33e327['name']]=_0x33e327),_0x33e327;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x12000a){
_0x12000a['name']&&delete this['namedEntities'][_0x12000a['name']],_0x12000a['_killed']=!0x0,_0x12000a['type']=ig['Entity']['TYPE']['NONE'],_0x12000a['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x12000a['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x12000a);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x3f5e90=0x0;
_0x3f5e90<this['_deferredKill']['length'];
_0x3f5e90++)this['_deferredKill'][_0x3f5e90]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3f5e90]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0xbc7cbd in this['backgroundAnims']){
var _0x3f5e90=this['backgroundAnims'][_0xbc7cbd],_0x3d05e5;
for(_0x3d05e5 in _0x3f5e90)_0x3f5e90[_0x3d05e5]['update']();

}
},'updateEntities':function(){
for(var _0x3c295b=0x0;
_0x3c295b<this['entities']['length'];
_0x3c295b++){
var _0x5dea0d=this['entities'][_0x3c295b];
_0x5dea0d['_killed']||_0x5dea0d['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x146fd8;
for(_0x146fd8=0x0;
_0x146fd8<this['backgroundMaps']['length'];
_0x146fd8++){
var _0x4fc270=this['backgroundMaps'][_0x146fd8];
if(_0x4fc270['foreground'])break;
_0x4fc270['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4fc270['draw']();

}this['drawEntities']();
for(_0x146fd8;
_0x146fd8<this['backgroundMaps']['length'];
_0x146fd8++)_0x4fc270=this['backgroundMaps'][_0x146fd8],_0x4fc270['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4fc270['draw']();

},'drawEntities':function(){
for(var _0xda2c55=0x0;
_0xda2c55<this['entities']['length'];
_0xda2c55++)this['entities'][_0xda2c55]['draw']();

},'checkEntities':function(){
for(var _0x575767={

},_0x534d19=0x0;
_0x534d19<this['entities']['length'];
_0x534d19++){
var _0x215bf9=this['entities'][_0x534d19];
if(!(_0x215bf9['type']==ig['Entity']['TYPE']['NONE']&&_0x215bf9['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x215bf9['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x554337={

},_0x3a6d61=Math['floor'](_0x215bf9['pos']['y']/this['cellSize']),_0x37b914=Math['floor']((_0x215bf9['pos']['x']+_0x215bf9['size']['x'])/this['cellSize'])+0x1,_0x335765=Math['floor']((_0x215bf9['pos']['y']+_0x215bf9['size']['y'])/this['cellSize'])+0x1,_0x17f3ac=Math['floor'](_0x215bf9['pos']['x']/this['cellSize']);
_0x17f3ac<_0x37b914;
_0x17f3ac++)for(var _0x2d724e=_0x3a6d61;
_0x2d724e<_0x335765;
_0x2d724e++)if(_0x575767[_0x17f3ac]){
if(_0x575767[_0x17f3ac][_0x2d724e]){
for(var _0x49b5ac=_0x575767[_0x17f3ac][_0x2d724e],_0x1c83fa=0x0;
_0x1c83fa<_0x49b5ac['length'];
_0x1c83fa++)_0x215bf9['touches'](_0x49b5ac[_0x1c83fa])&&!_0x554337[_0x49b5ac[_0x1c83fa]['id']]&&(_0x554337[_0x49b5ac[_0x1c83fa]['id']]=!0x0,ig['Entity']['checkPair'](_0x215bf9,_0x49b5ac[_0x1c83fa]));
_0x49b5ac['push'](_0x215bf9);

}else _0x575767[_0x17f3ac][_0x2d724e]=[_0x215bf9];

}else _0x575767[_0x17f3ac]={

},_0x575767[_0x17f3ac][_0x2d724e]=[_0x215bf9];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x5de258,_0x591091){
return _0x5de258['zIndex']-_0x591091['zIndex'];

},'POS_X':function(_0x3b3bbc,_0x383e76){
return _0x3b3bbc['pos']['x']+_0x3b3bbc['size']['x']-(_0x383e76['pos']['x']+_0x383e76['size']['x']);

},'POS_Y':function(_0x469098,_0x2629a7){
return _0x469098['pos']['y']+_0x469098['size']['y']-(_0x2629a7['pos']['y']+_0x2629a7['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x2fe979=0x1,_0x17fad7={

};
window['ig']['setAnimation']=function(_0x30a4ad){
var _0x5c684f=_0x2fe979++;
_0x17fad7[_0x5c684f]=!0x0;
var _0x1a153d=ig['system']['fps']||0x3c;
performance['now']();
var _0x431bbe=function(_0x3ec847){
if(_0x17fad7[_0x5c684f]){
window['requestAnimationFrame'](_0x431bbe);
for(_0x30a4ad();
performance['now']()-_0x3ec847<0x3e8/_0x1a153d;
);

}
};
return window['requestAnimationFrame'](_0x431bbe),_0x5c684f;

},window['ig']['clearAnimation']=function(_0x1ca4df){
delete _0x17fad7[_0x1ca4df];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x20e8c3=Date['now'](),_0x30cb33=(_0x20e8c3-ig['Timer']['_last'])/0x3e8;
0x0>_0x30cb33&&(_0x30cb33=0x0),ig['Timer']['time']+=Math['min'](_0x30cb33,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x20e8c3;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x32a53e,_0xac7a7b){
_0xac7a7b['imageSmoothingEnabled']=_0xac7a7b['msImageSmoothingEnabled']=_0xac7a7b['mozImageSmoothingEnabled']=_0xac7a7b['oImageSmoothingEnabled']=!0x1,_0x32a53e['style']['imageRendering']='-moz-crisp-edges',_0x32a53e['style']['imageRendering']='-o-crisp-edges',_0x32a53e['style']['imageRendering']='-webkit-optimize-contrast',_0x32a53e['style']['imageRendering']='crisp-edges',_0x32a53e['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x51d36c,_0x5afe76){
_0x5afe76['imageSmoothingEnabled']=_0x5afe76['msImageSmoothingEnabled']=_0x5afe76['mozImageSmoothingEnabled']=_0x5afe76['oImageSmoothingEnabled']=!0x0,_0x51d36c['style']['imageRendering']='',_0x51d36c['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x50052d=!0x1;
try{
_0x50052d=window['self']!==window['top'],!0x1===_0x50052d&&(_0x50052d=0x0<window['frames']['length']);

}catch(_0x2a786a){
_0x50052d=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2da6ed){
var _0x202898=_0x2da6ed['target']['tagName'];
if(!('INPUT'==_0x202898||'TEXTAREA'==_0x202898)){
if(_0x202898='keydown'==_0x2da6ed['type']?_0x2da6ed['keyCode']:0x2==_0x2da6ed['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x50052d&&0x0>_0x202898&&window['focus'](),('touchstart'==_0x2da6ed['type']||'mousedown'==_0x2da6ed['type'])&&this['mousemove'](_0x2da6ed),_0x202898=this['bindings'][_0x202898])this['actions'][_0x202898]=!0x0,this['locks'][_0x202898]||(this['presses'][_0x202898]=!0x0,this['locks'][_0x202898]=!0x0),_0x2da6ed['stopPropagation'](),_0x2da6ed['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x36df58){
this['parent'](_0x36df58);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5c4f9b){

}
},'keyup':function(_0x316fee){
this['parent'](_0x316fee);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x598257){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x348616,_0x34f778){
this['x']=_0x348616||0x0,this['y']=_0x34f778||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x2be73c){
return typeof _0x2be73c===this['valType']&&(this['y']=_0x2be73c),this['y'];

},'col':function(_0x38396b){
return typeof _0x38396b===this['valType']&&(this['x']=_0x38396b),this['x'];

},'add':function(_0x366ab1){
return _0x366ab1 instanceof Vector2?(this['x']+=_0x366ab1['x'],this['y']+=_0x366ab1['y']):(this['x']+=_0x366ab1,this['y']+=_0x366ab1),this;

},'sub':function(_0x47ff44){
return _0x47ff44 instanceof Vector2?(this['x']-=_0x47ff44['x'],this['y']-=_0x47ff44['y']):(this['x']-=_0x47ff44,this['y']-=_0x47ff44),this;

},'mul':function(_0x3f3899){
return _0x3f3899 instanceof Vector2?(this['x']*=_0x3f3899['x'],this['y']*=_0x3f3899['y']):(this['x']*=_0x3f3899,this['y']*=_0x3f3899),this;

},'div':function(_0x3352ad){
return _0x3352ad instanceof Vector2?(0x0!=_0x3352ad['x']&&(this['x']/=_0x3352ad['x']),0x0!=_0x3352ad['y']&&(this['y']/=_0x3352ad['y'])):0x0!=_0x3352ad&&(this['x']/=_0x3352ad,this['y']/=_0x3352ad),this;

},'equals':function(_0x3e8b3e){
return this['x']==_0x3e8b3e['x']&&this['y']==_0x3e8b3e['y'];

},'dot':function(_0x26410f){
return this['x']*_0x26410f['x']+this['y']*_0x26410f['y'];

},'cross':function(_0x11b996){
return this['x']*_0x11b996['y']-this['y']*_0x11b996['x'];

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

},'angleTo':function(_0x1eaddb){
return Math['acos'](this['dot'](_0x1eaddb)/(this['length']()*_0x1eaddb['length']()));

},'toArray':function(_0x31d22a){
return[this['x'],this['y']]['slice'](0x0,_0x31d22a||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x9cbe62,_0x25f211){
return this['x']=_0x9cbe62,this['y']=_0x25f211,this;

},'unit':function(){
var _0x3f1a98=this['length']();
if(0x0<_0x3f1a98)return new Vector2(this['x']/_0x3f1a98,this['y']/_0x3f1a98);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x339bed=this['x'];
return this['x']=-this['y'],this['y']=_0x339bed,this;

},'turnLeft':function(){
var _0xae804=this['x'];
return this['x']=this['y'],this['y']=-_0xae804,this;

},'rotate':function(_0x3ea3c3){
var _0x596b8f=this['clone']();
return this['x']=_0x596b8f['x']*Math['cos'](_0x3ea3c3)-_0x596b8f['y']*Math['sin'](_0x3ea3c3),this['y']=_0x596b8f['x']*Math['sin'](_0x3ea3c3)+_0x596b8f['y']*Math['cos'](_0x3ea3c3),this;

}
},Vector2['negative']=function(_0x24f433){
return new Vector2(-_0x24f433['x'],-_0x24f433['y']);

},Vector2['add']=function(_0x174529,_0x3bff12){
return _0x3bff12 instanceof Vector2?new Vector2(_0x174529['x']+_0x3bff12['x'],_0x174529['y']+_0x3bff12['y']):new Vector2(_0x174529['x']+v,_0x174529['y']+v);

},Vector2['subtract']=function(_0x387b7e,_0x4505db){
return _0x4505db instanceof Vector2?new Vector2(_0x387b7e['x']-_0x4505db['x'],_0x387b7e['y']-_0x4505db['y']):new Vector2(_0x387b7e['x']-v,_0x387b7e['y']-v);

},Vector2['multiply']=function(_0x34e39c,_0x27e60b){
return _0x27e60b instanceof Vector2?new Vector2(_0x34e39c['x']*_0x27e60b['x'],_0x34e39c['y']*_0x27e60b['y']):new Vector2(_0x34e39c['x']*v,_0x34e39c['y']*v);

},Vector2['divide']=function(_0x136584,_0x2cce87){
return _0x2cce87 instanceof Vector2?new Vector2(_0x136584['x']/_0x2cce87['x'],_0x136584['y']/_0x2cce87['y']):new Vector2(_0x136584['x']/v,_0x136584['y']/v);

},Vector2['equals']=function(_0x545ce2,_0x2697fa){
return _0x545ce2['x']==_0x2697fa['x']&&_0x545ce2['y']==_0x2697fa['y'];

},Vector2['dot']=function(_0x3a6afb,_0x17da30){
return _0x3a6afb['x']*_0x17da30['x']+_0x3a6afb['y']*_0x17da30['y'];

},Vector2['cross']=function(_0x52b62d,_0x5acc66){
return _0x52b62d['x']*_0x5acc66['y']-_0x52b62d['y']*_0x5acc66['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x420aa8,_0x5f7f3a,_0x2fcd07,_0x5a4fc6){
this['r']=_0x420aa8||0x0,this['g']=_0x5f7f3a||0x0,this['b']=_0x2fcd07||0x0,this['a']=_0x5a4fc6||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x411244=this['r']['toString'](0x10),_0x114fa4=this['g']['toString'](0x10),_0x1321c0=this['b']['toString'](0x10);
0x2>_0x411244['length'];
)_0x411244='0'+_0x411244;
for(;
0x2>_0x114fa4['length'];
)_0x114fa4='0'+_0x114fa4;
for(;
0x2>_0x1321c0['length'];
)_0x1321c0='0'+_0x1321c0;
return'#'+_0x411244+_0x114fa4+_0x1321c0;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'blacklives','source':'media/fonts/blacklives'
},{
'name':'lemonmilk','source':'media/fonts/lemonmilk'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0xb6ac40=document['createElement']('style');
_0xb6ac40['type']='text/css';
for(var _0x5277b7='',_0x538004=0x0;
_0x538004<this['fonts']['length'];
_0x538004++)var _0x242386=this['fonts'][_0x538004],_0x5277b7=_0x5277b7+('@font-face\x20{
font-family:\x20\x27'+_0x242386['name']+'\x27;
src:\x20url(\x27'+_0x242386['source']+'.eot\x27);
src:\x20url(\x27'+_0x242386['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x242386['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x242386['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x242386['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x242386['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0xb6ac40['appendChild'](document['createTextNode'](_0x5277b7)),document['head']['appendChild'](_0xb6ac40);

}
},'isValid':function(){
for(var _0x35f9ce=0x0;
_0x35f9ce<this['fonts']['length'];
_0x35f9ce++)if(!this['_isValidName'](this['fonts'][_0x35f9ce]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x827fa5){
return-0x1==_0x827fa5['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4eba61,_0x9ed42e){
this['onload']=_0x4eba61,this['onerror']=_0x9ed42e;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x3d738a=[],_0x55bad5=0x0;
_0x55bad5<this['fontInfo']['fonts']['length'];
_0x55bad5++){
var _0x386ad5=new FontFaceObserver(this['fontInfo']['fonts'][_0x55bad5]['name']);
_0x3d738a['push'](_0x386ad5['load']());

}Promise['all'](_0x3d738a)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2a231e,_0x4b695d,_0x5e970d,_0x12ca6e){
if(this['JQUERYAVAILABLE'])_0x2a231e['on'](_0x4b695d,_0x5e970d);
else _0x2a231e['addEventListener'](_0x4b695d,_0x5e970d,_0x12ca6e);

},'create':function(_0x2f21bd){
return this['JQUERYAVAILABLE']?$('<'+_0x2f21bd+'>'):ig['$new'](_0x2f21bd);

},'getElementByClass':function(_0xc9e424){
return this['JQUERYAVAILABLE']?$('.'+_0xc9e424):document['getElementsByClassName'](_0xc9e424);

},'getElementById':function(_0x146567){
return this['JQUERYAVAILABLE']?0x0<$(_0x146567)['length']?$(_0x146567):null:ig['$'](_0x146567);

},'appendChild':function(_0x16489b,_0x828b12){
this['JQUERYAVAILABLE']?_0x16489b['append'](_0x828b12):_0x16489b['appendChild'](_0x828b12);

},'appendToBody':function(_0x47578a){
this['JQUERYAVAILABLE']?$('body')['append'](_0x47578a):document['body']['appendChild'](_0x47578a);

},'removeChild':function(_0x400b41,_0x5816b2){
this['JQUERYAVAILABLE']?_0x400b41['remove'](_0x5816b2):_0x400b41['removeChild'](_0x5816b2);

},'removeFromBody':function(_0x1f3e01){
this['JQUERYAVAILABLE']?$(_0x1f3e01)['remove']():document['body']['removeChild'](_0x1f3e01);

},'text':function(_0x152ecd,_0x739c47){
this['JQUERYAVAILABLE']?_0x152ecd['text'](_0x739c47):_0x152ecd['innerText']=_0x739c47;

},'val':function(_0x1d104a,_0x2ef0e5){
this['JQUERYAVAILABLE']?_0x1d104a['val'](_0x2ef0e5):_0x1d104a['value']=_0x2ef0e5;

},'getVal':function(_0x44cb6c){
return this['JQUERYAVAILABLE']?_0x44cb6c['val']():_0x44cb6c['value'];

},'html':function(_0x2eab8c,_0x563eb7){
this['JQUERYAVAILABLE']?_0x2eab8c['html'](_0x563eb7):_0x2eab8c['innerHTML']=_0x563eb7;

},'resize':function(_0x5b14cc,_0xf59c7b,_0x1b46b8){
if(this['JQUERYAVAILABLE'])_0x5b14cc['width'](_0xf59c7b['toFixed'](0x2)),_0x5b14cc['height'](_0x1b46b8['toFixed'](0x2));
else{
var _0x17a775=_0x5b14cc['style']['visibility'];
_0xf59c7b='width:'+_0xf59c7b['toFixed'](0x2)+'px;
\x20height:'+_0x1b46b8['toFixed'](0x2)+'px;
',this['attr'](_0x5b14cc,'style',_0xf59c7b),_0x5b14cc['style']['visibility']=_0x17a775;

}
},'resizeOffsetLeft':function(_0x279132,_0x38e3d7,_0x6c663,_0x1612e1){
if(this['JQUERYAVAILABLE'])_0x279132['width'](_0x38e3d7['toFixed'](0x2)),_0x279132['height'](_0x6c663['toFixed'](0x2)),_0x279132['css']('left',_0x1612e1);
else{
var _0xe41da4=_0x279132['style']['visibility'];
_0x38e3d7='width:'+_0x38e3d7['toFixed'](0x2)+'px;
\x20height:'+_0x6c663['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1612e1['toFixed'](0x2)+'px;
',this['attr'](_0x279132,'style',_0x38e3d7),_0x279132['style']['visibility']=_0xe41da4;

}
},'resizeOffset':function(_0x2c362b,_0x21485d,_0x11060c,_0x26ca19,_0x172bbd){
if(this['JQUERYAVAILABLE'])_0x2c362b['width'](_0x21485d['toFixed'](0x2)),_0x2c362b['height'](_0x11060c['toFixed'](0x2)),_0x2c362b['css']('left',_0x26ca19),_0x2c362b['css']('top',_0x172bbd);
else{
var _0x4c80f0=_0x2c362b['style']['visibility'];
_0x21485d='width:'+_0x21485d['toFixed'](0x2)+'px;
\x20height:'+_0x11060c['toFixed'](0x2)+'px;
\x20left:\x20'+_0x26ca19['toFixed'](0x2)+'px;
\x20top:\x20'+_0x172bbd['toFixed'](0x2)+'px;
',this['attr'](_0x2c362b,'style',_0x21485d),_0x2c362b['style']['visibility']=_0x4c80f0;

}
},'css':function(_0x227753,_0x27da65){
if(this['JQUERYAVAILABLE'])_0x227753['css'](_0x27da65);
else{
var _0x213b58='',_0x28545f;
for(_0x28545f in _0x27da65)_0x213b58+=_0x28545f+':'+_0x27da65[_0x28545f]+';
';
this['attr'](_0x227753,'style',_0x213b58);

}
},'getOffsets':function(_0x6d558e){
return this['JQUERYAVAILABLE']?(_0x6d558e=_0x6d558e['offset'](),{
'left':_0x6d558e['left'],'top':_0x6d558e['top']
}):{
'left':_0x6d558e['offsetLeft'],'top':_0x6d558e['offsetTop']
};

},'attr':function(_0x88c465,_0x9e3fb1,_0x519e5b){
if('undefined'===typeof _0x519e5b)return this['JQUERYAVAILABLE']?_0x88c465['attr'](_0x9e3fb1):_0x88c465['getAttribute'](_0x9e3fb1);
this['JQUERYAVAILABLE']?_0x88c465['attr'](_0x9e3fb1,_0x519e5b):_0x88c465['setAttribute'](_0x9e3fb1,_0x519e5b);

},'show':function(_0x33fc87){
_0x33fc87&&'undefined'!==typeof _0x33fc87&&(this['JQUERYAVAILABLE']?(_0x33fc87['show'](),_0x33fc87['css']('visibility','visible')):_0x33fc87&&(_0x33fc87['style']?_0x33fc87['style']['visibility']='visible':_0x33fc87[0x0]&&(_0x33fc87[0x0]['style']['visibility']='visible')));

},'hide':function(_0x180344){
_0x180344&&'undefined'!==typeof _0x180344&&(this['JQUERYAVAILABLE']?(_0x180344['hide'](),_0x180344['css']('visibility','hidden')):_0x180344&&(_0x180344['style']?_0x180344['style']['visibility']='hidden':_0x180344[0x0]&&(_0x180344[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x4b3b60){
for(var _0xfb375f=window['location']['search']['substring'](0x1)['split']('&'),_0x12241d=0x0;
_0x12241d<_0xfb375f['length'];
_0x12241d++){
var _0x54b8a9=_0xfb375f[_0x12241d]['match'](/([^=]+?)=(.+)/);
if(_0x54b8a9&&decodeURIComponent(_0x54b8a9[0x1])==_0x4b3b60)return decodeURIComponent(_0x54b8a9[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x527f96=this['getQueryVariable']('device');
if(_0x527f96)switch(_0x527f96){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x51a6d5=this['getQueryVariable']('force-rotate');
if(_0x51a6d5)switch(_0x51a6d5){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x4f1394,_0x2b7569){
this['JQUERYAVAILABLE']?_0x4f1394['css']('zIndex',_0x2b7569):_0x4f1394&&(_0x4f1394['style']?_0x4f1394['style']['zIndex']=_0x2b7569:_0x4f1394[0x0]&&(_0x4f1394[0x0]['style']['zIndex']=_0x2b7569));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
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
},'init':function(_0x2bc506){
this['domHandler']=_0x2bc506;
if('undefined'===typeof _0x2bc506)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x2d4fb3=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x2d4fb3['x'],this['mobile']['actualSize']['y']/_0x2d4fb3['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5e3d2d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5e3d2d=_0x5e3d2d['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x2d4fb3['x']*_0x5e3d2d,this['mobile']['actualSize']['y']=_0x2d4fb3['y']*_0x5e3d2d,this['scaleRatioMultiplier']['x']=_0x5e3d2d,this['scaleRatioMultiplier']['y']=_0x5e3d2d;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x2d4fb3=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x2d4fb3['x'],this['desktop']['actualSize']['y']/_0x2d4fb3['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5e3d2d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5e3d2d=_0x5e3d2d['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x2d4fb3['x']*_0x5e3d2d,this['desktop']['actualSize']['y']=_0x2d4fb3['y']*_0x5e3d2d,this['scaleRatioMultiplier']['x']=_0x5e3d2d,this['scaleRatioMultiplier']['y']=_0x5e3d2d);

},'resizeLayers':function(){
for(var _0x45f5ce=0x0;
_0x45f5ce<this['coreDivsToResize']['length'];
_0x45f5ce++){
var _0x3b9c3e=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x45f5ce]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x31c149=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0xea335a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x31c149&&(_0x31c149=0x0),0x0>_0xea335a&&(_0xea335a=0x0),ig['domHandler']['resizeOffset'](_0x3b9c3e,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x31c149,_0xea335a);
var _0x3deefd=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x3b9c3e,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3deefd=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x31c149=Math['min'](_0x3deefd['x'],_0x3deefd['y']),_0x3deefd=this['mobile']['actualResolution']['y']*_0x31c149,_0x1d71a7=this['mobile']['actualResolution']['x']*_0x31c149,_0x31c149=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3deefd/0x2),_0xea335a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x1d71a7/0x2);
0x0>_0x31c149&&(_0x31c149=0x0),0x0>_0xea335a&&(_0xea335a=0x0),ig['domHandler']['resizeOffset'](_0x3b9c3e,Math['floor'](_0x3deefd),Math['floor'](_0x1d71a7),_0x31c149,_0xea335a);

}
}
}else ig['domHandler']['resize'](_0x3b9c3e,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x3b9c3e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x31c149=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xea335a=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x31c149&&(_0x31c149=0x0),0x0>_0xea335a&&(_0xea335a=0x0),ig['domHandler']['resizeOffset'](_0x3b9c3e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x31c149,_0xea335a));

}for(var _0x45fd7b in this['adsToResize'])_0x45f5ce=ig['domHandler']['getElementById']('#'+_0x45fd7b),_0x3b9c3e=ig['domHandler']['getElementById']('#'+_0x45fd7b+'-Box'),_0x3deefd=(window['innerWidth']-this['adsToResize'][_0x45fd7b]['box-width'])/0x2+'px',_0x31c149=(window['innerHeight']-this['adsToResize'][_0x45fd7b]['box-height'])/0x2+'px',_0x45f5ce&&ig['domHandler']['css'](_0x45f5ce,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3b9c3e&&ig['domHandler']['css'](_0x3b9c3e,{
'left':_0x3deefd,'top':_0x31c149
});
_0x45f5ce=ig['domHandler']['getElementById']('#canvas'),_0x3b9c3e=ig['domHandler']['getOffsets'](_0x45f5ce),_0x45f5ce=_0x3b9c3e['left'],_0x3b9c3e=_0x3b9c3e['top'],_0x3deefd=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x45fd7b in this['dynamicClickableEntityDivs']){
_0x31c149=ig['domHandler']['getElementById']('#'+_0x45fd7b);
if(ig['ua']['mobile']){
var _0x1d71a7=this['dynamicClickableEntityDivs'][_0x45fd7b]['entity_pos_x'],_0x5a9fab=this['dynamicClickableEntityDivs'][_0x45fd7b]['entity_pos_y'],_0x48b9eb=this['dynamicClickableEntityDivs'][_0x45fd7b]['width'],_0xea335a=this['dynamicClickableEntityDivs'][_0x45fd7b]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x1d71a7=Math['floor'](_0x45f5ce+_0x1d71a7*this['scaleRatioMultiplier']['x'])+'px',_0x5a9fab=Math['floor'](_0x3b9c3e+_0x5a9fab*this['scaleRatioMultiplier']['y'])+'px',_0x48b9eb=Math['floor'](_0x48b9eb*this['scaleRatioMultiplier']['x'])+'px',_0xea335a=Math['floor'](_0xea335a*this['scaleRatioMultiplier']['y'])+'px'):(_0x1d71a7=Math['floor'](_0x1d71a7*this['sizeRatio']['x'])+'px',_0x5a9fab=Math['floor'](_0x5a9fab*this['sizeRatio']['y'])+'px',_0x48b9eb=Math['floor'](_0x48b9eb*this['sizeRatio']['x'])+'px',_0xea335a=Math['floor'](_0xea335a*this['sizeRatio']['y'])+'px');

}else _0x1d71a7=this['dynamicClickableEntityDivs'][_0x45fd7b]['entity_pos_x'],_0x5a9fab=this['dynamicClickableEntityDivs'][_0x45fd7b]['entity_pos_y'],_0x48b9eb=this['dynamicClickableEntityDivs'][_0x45fd7b]['width'],_0xea335a=this['dynamicClickableEntityDivs'][_0x45fd7b]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x1d71a7=Math['floor'](_0x1d71a7*this['sizeRatio']['x'])+'px',_0x5a9fab=Math['floor'](_0x5a9fab*this['sizeRatio']['y'])+'px',_0x48b9eb=Math['floor'](_0x48b9eb*this['sizeRatio']['x'])+'px',_0xea335a=Math['floor'](_0xea335a*this['sizeRatio']['y'])+'px'):(_0x1d71a7=Math['floor'](_0x45f5ce+_0x1d71a7*this['scaleRatioMultiplier']['x'])+'px',_0x5a9fab=Math['floor'](_0x3b9c3e+_0x5a9fab*this['scaleRatioMultiplier']['y'])+'px',_0x48b9eb=Math['floor'](_0x48b9eb*this['scaleRatioMultiplier']['x'])+'px',_0xea335a=Math['floor'](_0xea335a*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x31c149,{
'float':'left','position':'absolute','left':_0x1d71a7,'top':_0x5a9fab,'width':_0x48b9eb,'height':_0xea335a,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x45fd7b]['font-size']&&ig['domHandler']['css'](_0x31c149,{
'font-size':this['dynamicClickableEntityDivs'][_0x45fd7b]['font-size']*_0x3deefd+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x1cea56=!0x1,_0x1cea56=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x23b3cb=this['domHandler']['getElementById']('#orientate'),_0x14d2d1=this['domHandler']['getElementById']('#game');
_0x1cea56?(this['domHandler']['show'](_0x23b3cb),this['domHandler']['hide'](_0x14d2d1)):(this['domHandler']['show'](_0x14d2d1),this['domHandler']['hide'](_0x23b3cb));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1f3165 in this['adsToResize']){
var _0x2c00b1=ig['domHandler']['getElementById']('#'+_0x1f3165),_0x5c60ab=ig['domHandler']['getElementById']('#'+_0x1f3165+'-Box'),_0x28f8b4=(window['innerWidth']-this['adsToResize'][_0x1f3165]['box-width'])/0x2+'px',_0x283544=(window['innerHeight']-this['adsToResize'][_0x1f3165]['box-height'])/0x2+'px';
_0x2c00b1&&ig['domHandler']['css'](_0x2c00b1,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5c60ab&&ig['domHandler']['css'](_0x5c60ab,{
'left':_0x28f8b4,'top':_0x283544
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x30efb4){
return _0x30efb4['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x4d91e5){
return _0x4d91e5['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x370163){
return _0x370163['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x2825fd){
window['scrollTo'](0x0,0x1),_0x2825fd['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x96dec2=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x2f47c5='ontouchstart'in document['documentElement'];
if(_0x96dec2&&_0x2f47c5){
var _0x410c81=_0x96dec2=!0x1,_0x3703ae=0x0,_0x49c84d=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x96dec2=!0x0);

}catch(_0xe01023){

}try{
if(_0x96dec2)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x4040b7){

}_0x96dec2=document['head']||document['body'],_0x2f47c5=document['createElement']('style'),_0x2f47c5['type']='text/css',_0x2f47c5['styleSheet']?_0x2f47c5['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x2f47c5['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x96dec2['appendChild'](_0x2f47c5);
try{
addEventListener('test',null,{
get 'passive'(){
_0x410c81=!0x0;

}
});

}catch(_0x3fd366){

}document['addEventListener']('touchstart',function(_0x1daf16){
0x1===_0x1daf16['touches']['length']&&(_0x3703ae=_0x1daf16['touches'][0x0]['clientY'],_0x49c84d=0x0===window['pageYOffset']);

},!!_0x410c81&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x73d718){
var _0x430f71;
if(_0x430f71=_0x49c84d){
_0x49c84d=!0x1,_0x430f71=_0x73d718['touches'][0x0]['clientY'];
var _0x4b6dd0=_0x430f71-_0x3703ae;
_0x430f71=(_0x3703ae=_0x430f71,0x0<_0x4b6dd0);

}if(_0x430f71)return _0x73d718['preventDefault']();

},!!_0x410c81&&{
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
},'run':function(_0xc9d071,_0x19d23c){
if(this['apiAvailable'][_0xc9d071])this['apiAvailable'][_0xc9d071](_0x19d23c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1d5c8d){
this['debug']&&console['log']('play\x20sound\x20',_0x1d5c8d);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0xc25e68){
this['debug']&&console['log']('mute'),'undefined'===typeof _0xc25e68?this['stayMuteFlag']=!0x0:_0xc25e68&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x422363){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x422363?this['stayMuteFlag']=!0x1:_0x422363&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1c78f8,_0x4e32ae){
this['parent'](_0x1c78f8,_0x4e32ae);
for(var _0x5b9052 in _0x1c78f8)this['soundList'][_0x5b9052]=_0x5b9052,ig['music']['add'](_0x1c78f8[_0x5b9052]['path']+'.*',_0x5b9052);
_0x4e32ae&&_0x4e32ae['loop']&&(ig['music']['loop']=_0x4e32ae['loop']);

},'play':function(_0x454936){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x454936?ig['music']['play'](_0x454936):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0xaf5b25){
console['log']('impactmusic:',_0xaf5b25),ig['music']['volume']=0x0>_0xaf5b25?0x0:isNaN(_0xaf5b25)?0x1:0x1<_0xaf5b25?0x1:_0xaf5b25;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4db300){
this['parent'](_0x4db300),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x4d830d){
this['parent'](_0x4d830d),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x11ae9e,_0x20c53e){
this['parent'](_0x11ae9e,_0x20c53e);
for(var _0x146bdb in _0x11ae9e){
var _0x49252e=new ig['Sound'](_0x11ae9e[_0x146bdb]['path']+'.*');
this['soundList'][_0x146bdb]=_0x49252e;

}
},'play':function(_0x1d4cfa){
this['stayMuteFlag']||('object'===typeof _0x1d4cfa?(console['log'](_0x1d4cfa+'\x20exists'),_0x1d4cfa['play']()):'string'===typeof _0x1d4cfa&&this['soundList'][_0x1d4cfa]['play']());

},'stop':function(_0x186b7e){
this['parent'](_0x186b7e),_0x186b7e['stop']();

},'volume':function(_0x1c2ede){
ig['soundManager']['volume']=0x0>_0x1c2ede?0x0:isNaN(_0x1c2ede)?0x1:0x1<_0x1c2ede?0x1:_0x1c2ede;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2a5692){
this['parent'](_0x2a5692),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x2ab0fe){
this['parent'](_0x2ab0fe),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3c4b1a,_0x5c82cf){
this['parent'](_0x3c4b1a,_0x5c82cf);
for(var _0x4f4461 in _0x3c4b1a){
var _0x339a4b=_0x3c4b1a[_0x4f4461]['path'],_0x339a4b=new Howl({
'src':[_0x339a4b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x339a4b+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x4f4461]=_0x339a4b;

}
},'play':function(_0x304a89){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x304a89?_0x304a89['play']():'string'===typeof _0x304a89&&this['soundList'][_0x304a89]['play']());

},'stop':function(_0x4e58f0){
this['parent'](_0x4e58f0),'object'===typeof _0x4e58f0?_0x4e58f0['stop']():'string'===typeof _0x4e58f0&&this['soundList'][_0x4e58f0]['stop']();

},'volume':function(_0x5c28ca){
for(var _0x4d3cfd in this['soundList']){
if(0x0>_0x5c28ca){
this['soundList'][_0x4d3cfd]['volume'](0x0);
break;

}isNaN(_0x5c28ca)?this['soundList'][_0x4d3cfd]['volume'](0x1):0x1<_0x5c28ca?this['soundList'][_0x4d3cfd]['volume'](0x1):this['soundList'][_0x4d3cfd]['volume'](_0x5c28ca);

}
},'getVolume':function(){
for(var _0x2942b9 in this['soundList'])return this['soundList'][_0x2942b9]['volume']();

},'mute':function(_0x2db05e){
this['parent'](_0x2db05e),Howler['mute'](!0x0);

},'unmute':function(_0x11c15){
this['parent'](_0x11c15),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4f275c,_0x2d5484){
this['parent'](_0x4f275c,_0x2d5484);
for(var _0x2abd81 in _0x4f275c){
var _0x2380a1=_0x4f275c[_0x2abd81]['path'],_0x2380a1=new Howl({
'src':[_0x2380a1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2380a1+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2abd81]=_0x2380a1;

}
},'play':function(_0x50485b){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x50485b)this['bgmPlaying']=!0x0,_0x50485b['play']();
else{
if('string'===typeof _0x50485b)this['bgmPlaying']=!0x0,this['soundList'][_0x50485b]['play']();
else for(var _0x4e86a8 in this['soundList']){
this['soundList'][_0x4e86a8]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x48b275){
this['parent'](_0x48b275);
if(this['bgmPlaying']){
for(var _0x5f4123 in this['soundList'])this['soundList'][_0x5f4123]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x17efbb){
console['log']('howler',_0x17efbb);
for(var _0x34da7e in this['soundList']){
if(0x0>_0x17efbb){
this['soundList'][_0x34da7e]['volume'](0x0);
break;

}isNaN(_0x17efbb)?this['soundList'][_0x34da7e]['volume'](0x1):0x1<_0x17efbb?this['soundList'][_0x34da7e]['volume'](0x1):this['soundList'][_0x34da7e]['volume'](_0x17efbb);

}
},'getVolume':function(){
for(var _0x54af22 in this['soundList'])return this['soundList'][_0x54af22]['volume']();

},'mute':function(_0x5e5143){
this['parent'](_0x5e5143),Howler['mute'](!0x0);

},'unmute':function(_0x4f20a6){
this['parent'](_0x4f20a6),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1b83c7,_0x1d2afa){
this['parent'](_0x1b83c7,_0x1d2afa);
for(var _0x5a194a in _0x1b83c7){
this['soundList'][_0x5a194a]=_0x5a194a;
var _0x482a9d=_0x1b83c7[_0x5a194a]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x482a9d+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x482a9d+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1b83c7[_0x5a194a]['startMp3'],'end':_0x1b83c7[_0x5a194a]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x468382){
console['log']('jukebox:',_0x468382),0x0>=_0x468382?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x468382)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x468382?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x468382);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x181d0a){
this['parent'](_0x181d0a),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x2606d4){
this['parent'](_0x2606d4),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5d2345){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4f8d93){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2d8761){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5d2345));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5d2345,this['initWebAudio'](_0x5d2345));

},'initWebAudio':function(_0x5ddd37){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x337273='start',_0x43508b='stop',_0x5da366=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5da366['start']&&(_0x337273='noteOn'),this['webaudio']['compatibility']['start']=_0x337273,'function'!==typeof _0x5da366['stop']&&(_0x43508b='noteOff'),this['webaudio']['compatibility']['stop']=_0x43508b;
for(var _0x5b7f67 in _0x5ddd37){
this['soundList'][_0x5b7f67]=_0x5b7f67;
var _0x43508b=_0x5ddd37[_0x5b7f67]['path'],_0x337273=_0x43508b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xfe30a9=_0x43508b+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xfe30a9=_0x337273):(_0x43508b=navigator['userAgent']['toLowerCase'](),-0x1!=_0x43508b['indexOf']('safari')&&-0x1>=_0x43508b['indexOf']('chrome')&&(_0xfe30a9=_0x337273),_0x43508b['indexOf']('win64')&&(_0xfe30a9=_0x337273));
var _0x408df4=new XMLHttpRequest();
_0x408df4['open']('GET',_0xfe30a9,!0x0),_0x408df4['responseType']='arraybuffer',_0x408df4['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x408df4['response'],function(_0x212af6){
this['webaudio']['buffer']=_0x212af6,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0xfe30a9+'\x22.');

});

}['bind'](this),_0x408df4['send']();
if(0x4==_0x408df4['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x44cb8e){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5ddd37));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x22ff07=function(){
var _0x22ac0a=webaudio['context'],_0x1ab8a2=_0x22ac0a['createBuffer'](0x1,0x1,0x5622),_0x4af100=_0x22ac0a['createBufferSource']();
_0x4af100['buffer']=_0x1ab8a2,_0x4af100['connect'](_0x22ac0a['destination']),'undefined'===typeof _0x4af100['start']?_0x4af100['noteOn'](0x0):_0x4af100['start'](0x0),setTimeout(function(){
(_0x4af100['playbackState']===_0x4af100['PLAYING_STATE']||_0x4af100['playbackState']===_0x4af100['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x22ff07,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x22ff07,!0x1);

}
},'initHTML5Audio':function(_0x1a9134){
if(this['useHTML5Audio']&&this['audio']){
var _0x5864ca=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x5864ca['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x5864ca['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5864ca['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5864ca['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5864ca['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x5864ca['canPlayType']('audio/x-m4a;
')||_0x5864ca['canPlayType']('audio/m4a;
')||_0x5864ca['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5864ca['canPlayType']('audio/x-mp4;
')||_0x5864ca['canPlayType']('audio/mp4;
')||_0x5864ca['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5864ca['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x281dc9 in _0x1a9134){
this['soundList'][_0x281dc9]=_0x281dc9;
var _0x3293a7=_0x1a9134[_0x281dc9]['path'],_0x5864ca=_0x3293a7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3293a7=_0x3293a7+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x963fae=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x963fae=_0x5864ca:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x963fae=_0x3293a7);
if(_0x963fae){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x963fae=_0x3293a7):(_0x1a9134=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1a9134['indexOf']('safari')&&-0x1>=_0x1a9134['indexOf']('chrome')&&(_0x963fae=_0x3293a7)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x963fae,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x963fae,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x5dce93=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x5dce93,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5dce93,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x436a59,_0x3e3f6d){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3e3f6d&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x15e416='start',_0x570b6b='stop',_0x48e393=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x48e393['start']&&(_0x15e416='noteOn'),this['webaudio']['compatibility']['start']=_0x15e416,'function'!==typeof _0x48e393['stop']&&(_0x570b6b='noteOff'),this['webaudio']['compatibility']['stop']=_0x570b6b,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x12b650){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x436a59||isNaN(_0x436a59))_0x436a59=0x0,this['pausedTime']&&(_0x436a59=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x436a59,this['webaudio']['buffer']['duration']-_0x436a59),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x436a59));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x436a59);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x2a787a=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x436a59)&&(_0x436a59=0x0,this['pausedTime']&&(_0x436a59=this['pausedTime'])),_0x15e416=this['_duration']-_0x436a59,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0xdefa0e=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0xdefa0e;

}this['play']();

}['bind'](this),0x3e8*_0x15e416+this['playDelay']),0x4===_0x2a787a['readyState']||!_0x2a787a['readyState']&&navigator['isCocoonJS'])_0x2a787a['readyState']=0x4,_0x2a787a['currentTime']=_0x436a59,_0x2a787a['muted']=this['muteFlag']||_0x2a787a['muted'],_0x2a787a['volume']=this['_volume'],setTimeout(function(){
_0x2a787a['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x212b79=function(){
typeof('function'==this['play'])&&(this['play'](),_0x2a787a['removeEventListener']('canplaythrough',_0x212b79,!0x1));

}['bind'](this);
_0x2a787a['addEventListener']('canplaythrough',_0x212b79,!0x1);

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
var _0x47ba8f=this['audio'];
0x4==_0x47ba8f['readyState']&&(this['pausedTime']=_0x47ba8f['currentTime'],_0x47ba8f['currentTime']=0x0,_0x47ba8f['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0xb6062c){
if(isNaN(_0xb6062c)||null==_0xb6062c)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xb6062c,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x55853a){
this['parent'](_0x55853a),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x581acc){
this['parent'](_0x581acc),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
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
},'laser':{
'path':'media/audio/play/laser'
},'click':{
'path':'media/audio/button-click'
},'cutPanel':{
'path':'media/audio/sfx/wood_hit_brick_1'
},'perfect':{
'path':'media/audio/sfx/magic-low'
},'excellent':{
'path':'media/audio/sfx/magic-mid'
},'good':{
'path':'media/audio/sfx/magic-high'
}
},'bgm':{
'background':{
'path':'media/audio/city1','startOgg':0x0,'endOgg':67.764,'startMp3':0x0,'endMp3':67.764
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

},'muteSFX':function(_0x2d19a4){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2d19a4);

},'muteBGM':function(_0x3cbe0e){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3cbe0e);

},'unmuteSFX':function(_0x1b59cd){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1b59cd);

},'unmuteBGM':function(_0x3c1246){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x3c1246);

},'muteAll':function(_0x429eba){
this['muteSFX'](_0x429eba),this['muteBGM'](_0x429eba);

},'unmuteAll':function(_0x5c3ea6){
this['unlockWebAudio'](),this['unmuteSFX'](_0x5c3ea6),this['unmuteBGM'](_0x5c3ea6);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1911e9;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x55216a=this['bgmPlayer']['jukeboxPlayer'];
if(_0x55216a){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1911e9=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x18f176=0.1;
ig['ua']['mobile']&&(_0x18f176=0.115,ig['ua']['android']&&(_0x18f176=0.45,_0x1911e9&&(_0x18f176=0.3))),_0x55216a['settings']['spritemap']['music']&&(_0x1911e9=_0x55216a['settings']['spritemap']['music']['end']-_0x18f176,_0x55216a['getCurrentTime']()>=_0x1911e9&&(_0x1911e9=_0x55216a['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x55216a['play'](_0x1911e9,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x18f176)):_0x55216a['setCurrentTime'](_0x1911e9)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1911e9=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x18f176=0.1,ig['ua']['mobile']&&(_0x18f176=0.115,ig['ua']['android']&&(_0x18f176=0.45,_0x1911e9&&(_0x18f176=0.3))),_0x55216a=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x55216a=0.05),ig['music']['currentTrack']&&(_0x1911e9=ig['music']['currentTrack']['duration']-_0x18f176,ig['music']['currentTrack']['currentTime']>=_0x1911e9&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x55216a,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x18f176)):ig['music']['currentTrack']['currentTime']=_0x55216a)));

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
var _0x4fb770=null;
return this['browserPrefixes']['forEach'](function(_0x113a1d){
if(this['getHiddenPropertyName'](_0x113a1d)in document)return _0x4fb770=_0x113a1d;

}['bind'](this)),_0x4fb770;

},'getHiddenPropertyName':function(_0x539173){
return _0x539173?_0x539173+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x7c34ad){
return(_0x7c34ad?_0x7c34ad:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x454226){
return _0x454226?_0x454226+'VisibilityState':'visibilityState';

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

},'focus':function(_0x14df3a){
window['focus']&&_0x14df3a&&window['focus']();

},'handleDelayedEvent':function(_0x54ed7e){
if(!this['hasView']()||'pause'===_0x54ed7e['type']||'pageHide'===_0x54ed7e['type']||'blur'===_0x54ed7e['type']||'focusout'===_0x54ed7e['type']){
if('blur'===_0x54ed7e['type']||'focusout'===_0x54ed7e['type']){
if(_0x54ed7e['srcElement']&&'text'===_0x54ed7e['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x54ed7e);

}if('focus'===_0x54ed7e['type']||'focusin'===_0x54ed7e['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x54ed7e);

},'startDelayedEventHandler':function(_0x305005){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x1d0b8f){
this['handleDelayedEvent'](_0x1d0b8f);

}['bind'](this,_0x305005),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x305005):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4a753a){
this['handleDelayedEvent'](_0x4a753a);

}['bind'](this,_0x305005),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x305005):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1bc099){
this['handleDelayedEvent'](_0x1bc099);

}['bind'](this,_0x305005),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x305005);

},'onChange':function(_0x1f180a){
this['startDelayedEventHandler'](_0x1f180a);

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

},'isSet':function(_0x28e7db){
return null!==this['get'](_0x28e7db);

},'initUnset':function(_0x20c9f8,_0xa24f3){
null===this['get'](_0x20c9f8)&&this['set'](_0x20c9f8,_0xa24f3);

},'get':function(_0x235866){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x235866));

}catch(_0x261800){
return window['localStorage']['getItem'](_0x235866);

}
},'getInt':function(_0x1ea97b){
return~~this['get'](_0x1ea97b);

},'getFloat':function(_0x61aeba){
return parseFloat(this['get'](_0x61aeba));

},'getBool':function(_0x39c3bf){
return!!this['get'](_0x39c3bf);

},'key':function(_0x156951){
return this['isCapable']()?window['localStorage']['key'](_0x156951):null;

},'set':function(_0x37c637,_0x3cd1e4){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x37c637,JSON['stringify'](_0x3cd1e4));

}catch(_0x14ec26){
console['log'](_0x14ec26);

}
},'setHighest':function(_0x5071c0,_0x21a419){
_0x21a419>this['getFloat'](_0x5071c0)&&this['set'](_0x5071c0,_0x21a419);

},'remove':function(_0x210e88){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x210e88);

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
for(var _0x491ab5 in this['bindings']){
this[_0x491ab5]=_0x491ab5;
for(var _0x2fdc71=0x0;
_0x2fdc71<this['bindings'][_0x491ab5]['length'];
_0x2fdc71++)ig['input']['bind'](this['bindings'][_0x491ab5][_0x2fdc71],_0x491ab5);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0xe3380d=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0xe3380d/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0xe3380d/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x4518d0 in this['bindings']){
this[_0x4518d0]=_0x4518d0;
for(var _0x1054dc=0x0;
_0x1054dc<this['bindings'][_0x4518d0]['length'];
_0x1054dc++)ig['input']['bind'](this['bindings'][_0x4518d0][_0x1054dc],_0x4518d0);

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
var _0x3d5946=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3d5946&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x3d5946;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x47863c){
return'object'==typeof _0x47863c?_0x47863c['pressed']:0x1==_0x47863c;

},'buttonDown':function(_0x186138){
if(_0x186138=this['bindings'][_0x186138])this['states'][_0x186138]=!0x0,this['downLocks'][_0x186138]||(this['presses'][_0x186138]=!0x0,this['downLocks'][_0x186138]=!0x0);

},'buttonUp':function(_0x4d6fed){
if((_0x4d6fed=this['bindings'][_0x4d6fed])&&this['downLocks'][_0x4d6fed]&&!this['upLocks'][_0x4d6fed])this['states'][_0x4d6fed]=!0x1,this['releases'][_0x4d6fed]=!0x0,this['upLocks'][_0x4d6fed]=!0x0;

},'clearPressed':function(){
for(var _0x41b938 in this['releases'])this['states'][_0x41b938]=!0x1,this['downLocks'][_0x41b938]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x2d15a2,_0x2f6af6){
this['bindings'][_0x2d15a2]=_0x2f6af6;

},'unbind':function(_0x252520){
this['releases'][this['bindings'][_0x252520]]=!0x0,this['bindings'][_0x252520]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x14a3b3){
return this['states'][_0x14a3b3];

},'pressed':function(_0x22c961){
return this['presses'][_0x22c961];

},'released':function(_0x4e38ab){
return this['releases'][_0x4e38ab];

},'clamp':function(_0x51e97f,_0x1186f7,_0x1e28aa){
return _0x51e97f<_0x1186f7?_0x1186f7:_0x51e97f>_0x1e28aa?_0x1e28aa:_0x51e97f;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x1a3cb5 in this['bindings']){
for(var _0x3ac3eb=!0x1,_0x1ce680=0x0;
_0x1ce680<this['list']['length'];
_0x1ce680++){
var _0x2047bc=this['list'][_0x1ce680];
if(_0x2047bc&&_0x2047bc['buttons']&&this['buttonPressed'](_0x2047bc['buttons'][_0x1a3cb5])){
_0x3ac3eb=!0x0;
break;

}
}_0x3ac3eb?this['buttonDown'](_0x1a3cb5):this['buttonUp'](_0x1a3cb5);

}for(_0x1ce680=0x0;
_0x1ce680<this['list']['length'];
_0x1ce680++)if((_0x2047bc=this['list'][_0x1ce680])&&_0x2047bc['axes']){
_0x1a3cb5=_0x2047bc['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3ac3eb=_0x2047bc['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x426db0=_0x2047bc['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2047bc=_0x2047bc['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1a3cb5)?0x0:_0x1a3cb5,this['leftStick']['y']+=isNaN(_0x3ac3eb)?0x0:_0x3ac3eb,this['rightStick']['x']+=isNaN(_0x426db0)?0x0:_0x426db0,this['rightStick']['y']+=isNaN(_0x2047bc)?0x0:_0x2047bc;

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
for(var _0xf78dd3 in this['bindings'])for(var _0x130a05=0x0;
_0x130a05<this['bindings'][_0xf78dd3]['length'];
_0x130a05++)ig['gamepadInput']['bind'](this['bindings'][_0xf78dd3][_0x130a05],_0xf78dd3);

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
for(var _0x59ee1f=[],_0x4a3cfd=0x0;
_0x4a3cfd<ig['multitouchInput']['touches']['length'];
_0x4a3cfd++){
var _0x4bd3c5=ig['multitouchInput']['touches'][_0x4a3cfd];
_0x59ee1f['push']({
'x':_0x4bd3c5['x'],'y':_0x4bd3c5['y']
});

}return _0x59ee1f;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x12d3ba){
if(ig['ua']['touchDevice']){
var _0x15d35f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x298af4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x15d35f=ig['system']['scale']*(_0x15d35f/ ig['system']['realWidth']),_0x298af4=ig['system']['scale']*(_0x298af4/ ig['system']['realHeight']);
if(_0x12d3ba['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x12d3ba['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x836831={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x836831=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4e8ccd=0x0;
_0x4e8ccd<_0x12d3ba['touches']['length'];
_0x4e8ccd++){
var _0x1cc540=_0x12d3ba['touches'][_0x4e8ccd];
_0x1cc540&&this['touches']['push']({
'x':(_0x1cc540['clientX']-_0x836831['left'])/_0x15d35f,'y':(_0x1cc540['clientY']-_0x836831['top'])/_0x298af4
});

}
}else this['windowMove'](_0x12d3ba);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1c1c68){

}
},'touchdown':function(_0x99852){
var _0x1d8840=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4a3935=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1d8840=ig['system']['scale']*(_0x1d8840/ ig['system']['realWidth']),_0x4a3935=ig['system']['scale']*(_0x4a3935/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x99852);
else{
if(ig['ua']['touchDevice']&&_0x99852['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x99852['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x37c875={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x37c875=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xdd118a=0x0;
_0xdd118a<_0x99852['touches']['length'];
_0xdd118a++){
var _0x132ce8=_0x99852['touches'][_0xdd118a];
_0x132ce8&&this['touches']['push']({
'x':(_0x132ce8['clientX']-_0x37c875['left'])/_0x1d8840,'y':(_0x132ce8['clientY']-_0x37c875['top'])/_0x4a3935
});

}
}
}
},'touchup':function(_0x18b06c){
var _0x3f2077=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x3f2077=ig['system']['scale']*(_0x3f2077/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x18b06c);
else{
this['lastEventUp']=_0x18b06c;
var _0x298cbf={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x298cbf=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x18b06c=(_0x18b06c['changedTouches'][0x0]['clientX']-_0x298cbf['left'])/_0x3f2077;
for(_0x3f2077=0x0;
_0x3f2077<this['touches']['length'];
_0x3f2077++)this['touches'][_0x3f2077]['x']>=_0x18b06c-0x28&&this['touches'][_0x3f2077]['x']<=_0x18b06c+0x28&&this['touches']['splice'](_0x3f2077,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5462ac){

}
},'windowKeyDown':function(_0x3b2789){
var _0xe5a8c5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2840ac=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xe5a8c5=ig['system']['scale']*(_0xe5a8c5/ ig['system']['realWidth']),_0x2840ac=ig['system']['scale']*(_0x2840ac/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xe6f49b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xe6f49b=ig['system']['canvas']['getBoundingClientRect']()),_0x3b2789=_0x3b2789['changedTouches']?_0x3b2789['changedTouches']:[_0x3b2789];
for(var _0x56b866=0x0;
_0x56b866<_0x3b2789['length'];
++_0x56b866){
for(var _0x39a3d4=_0x3b2789[_0x56b866],_0x50713c='undefined'!=typeof _0x39a3d4['identifier']?_0x39a3d4['identifier']:'undefined'!=typeof _0x39a3d4['pointerId']?_0x39a3d4['pointerId']:0x1,_0x99e8fb=(_0x39a3d4['clientX']-_0xe6f49b['left'])/_0xe5a8c5,_0x39a3d4=(_0x39a3d4['clientY']-_0xe6f49b['top'])/_0x2840ac,_0x51c2eb=0x0;
_0x51c2eb<this['touches']['length'];
++_0x51c2eb)this['touches'][_0x51c2eb]['identifier']==_0x50713c&&this['touches']['splice'](_0x51c2eb,0x1);
this['touches']['push']({
'x':_0x99e8fb,'y':_0x39a3d4,'identifier':_0x50713c
});

}for(_0xe5a8c5=0x0;
_0xe5a8c5<this['touches']['length'];
_0xe5a8c5++);

}
},'windowKeyUp':function(_0x29e351){
_0x29e351='undefined'!=typeof _0x29e351['identifier']?_0x29e351['identifier']:'undefined'!=typeof _0x29e351['pointerId']?_0x29e351['pointerId']:0x1;
for(var _0x2d2119=0x0;
_0x2d2119<this['touches']['length'];
++_0x2d2119)this['touches'][_0x2d2119]['identifier']==_0x29e351&&this['touches']['splice'](_0x2d2119,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4ae3d4){

}
},'windowMove':function(_0x472be3){
var _0x16226a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x28e611=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x16226a=ig['system']['scale']*(_0x16226a/ ig['system']['realWidth']),_0x28e611=ig['system']['scale']*(_0x28e611/ ig['system']['realHeight']),_0x3056af={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3056af=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x15a9fe='undefined'!=typeof _0x472be3['identifier']?_0x472be3['identifier']:'undefined'!=typeof _0x472be3['pointerId']?_0x472be3['pointerId']:0x1,_0x54ac18=0x0;
_0x54ac18<this['touches']['length'];
++_0x54ac18)if(this['touches'][_0x54ac18]['identifier']==_0x15a9fe){
var _0x1a621d=(_0x472be3['clientY']-_0x3056af['top'])/_0x28e611;
this['touches'][_0x54ac18]['x']=(_0x472be3['clientX']-_0x3056af['left'])/_0x16226a,this['touches'][_0x54ac18]['y']=_0x1a621d;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x24c88b){

}
},'clear':function(){
for(var _0x1a6140=0x0;
_0x1a6140<this['released']['length'];
++_0x1a6140)this['released'][_0x1a6140]&&(this['released']['splice'](_0x1a6140,0x1),_0x1a6140--);

},'pollMultitouch':function(_0x22b295){
!this['multitouchCapable']&&0x1<_0x22b295&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x421318,_0x17b685){
for(var _0x45b56a=0x0;
_0x45b56a<_0x17b685['length'];
_0x45b56a++)for(var _0x10936c=0x0;
_0x10936c<_0x421318['length'];
_0x10936c++)_0x421318[_0x10936c]['identifier']===_0x17b685[_0x45b56a]['identifier']&&(_0x421318['splice'](_0x10936c,0x1),_0x10936c--);

},'updateSizeProperties':function(){
var _0x19580f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x354a72=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x19580f/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x354a72/ ig['system']['realHeight']);

},'upgrade':function(_0xc76e9b,_0x820f05,_0x2682b8){
var _0x165e8d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x165e8d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x10b418=(_0x2682b8['clientX']-_0x165e8d['left'])/this['scaleX'],_0x165e8d=(_0x2682b8['clientY']-_0x165e8d['top'])/this['scaleY'],_0x4e8bef=0x0;
_0x4e8bef<_0xc76e9b['length'];
_0x4e8bef++)if(void 0x0!==typeof _0xc76e9b[_0x4e8bef]['identifier']&&void 0x0!==typeof _0x2682b8['identifier']&&_0x2682b8['identifier']===_0xc76e9b[_0x4e8bef]['identifier']){
_0xc76e9b['splice'](_0x4e8bef,0x1),_0x820f05['push']({
'identifier':_0x2682b8['identifier'],'x':_0x10b418,'y':_0x165e8d
});
break;

}
},'updateArray':function(_0x5523ad,_0x3b9ffb){
var _0x3218de={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3218de=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x35382b=(_0x3b9ffb['clientX']-_0x3218de['left'])/this['scaleX'],_0x3218de=(_0x3b9ffb['clientY']-_0x3218de['top'])/this['scaleY'],_0x55d421=0x0;
_0x55d421<_0x5523ad['length'];
_0x55d421++)if(void 0x0!==typeof _0x5523ad[_0x55d421]['identifier']&&void 0x0!==typeof _0x3b9ffb['identifier']&&_0x3b9ffb['identifier']===_0x5523ad[_0x55d421]['identifier']){
_0x5523ad[_0x55d421]['x']=_0x35382b,_0x5523ad[_0x55d421]['y']=_0x3218de;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x390638,_0x507a16){
null===this['get'](_0x390638)&&this['set'](_0x390638,_0x507a16);

},'set':function(_0x5f551a,_0x18131c){
this['tempData'][_0x5f551a]=JSON['stringify'](_0x18131c);

},'setHighest':function(_0x1810b9,_0x169251){
_0x169251>this['getFloat'](_0x1810b9)&&this['set'](_0x1810b9,_0x169251);

},'get':function(_0x413890){
return'undefined'==typeof this['tempData'][_0x413890]?null:JSON['parse'](this['tempData'][_0x413890]);

},'getInt':function(_0x2c4dd1){
return~~this['get'](_0x2c4dd1);

},'getFloat':function(_0x3df6aa){
return parseFloat(this['get'](_0x3df6aa));

},'getBool':function(_0x225eab){
return!!this['get'](_0x225eab);

},'isSet':function(_0x4dcd8f){
return null!==this['get'](_0x4dcd8f);

},'remove':function(_0x4f8b3e){
delete this['tempData'][_0x4f8b3e];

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

}catch(_0x34aa5d){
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

},'press':function(_0x2d5b89){
return ig['input']['pressed'](_0x2d5b89)||this['gamepad']&&this['gamepad']['press'](_0x2d5b89)?!0x0:!0x1;

},'held':function(_0x2efbd2){
return ig['input']['state'](_0x2efbd2)||this['gamepad']&&this['gamepad']['state'](_0x2efbd2)?!0x0:!0x1;

},'release':function(_0x1c13f5){
return ig['input']['released'](_0x1c13f5)||this['gamepad']&&this['gamepad']['released'](_0x1c13f5)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x2d6543,_0x17e775,_0x442e0d,_0x24a700,_0x377965){
return _0x2d6543['x']>_0x17e775+_0x24a700||_0x2d6543['x']<_0x17e775||_0x2d6543['y']>_0x442e0d+_0x377965||_0x2d6543['y']<_0x442e0d?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x5898b6){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x572644){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x572644):null;

},'storageGet':function(_0x38e573){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x38e573):null;

},'storageSet':function(_0x171f3,_0x527c1b){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x171f3,_0x527c1b):null;

},'assert':function(_0x8ebd3d,_0x30dbe9,_0x79fc7f){
if(_0x30dbe9!==_0x79fc7f)throw'actualValue:'+_0x30dbe9+'\x20not\x20equal\x20to\x20testValue:'+_0x79fc7f+'\x20at\x20'+_0x8ebd3d;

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
var _0x281df3=this['storage']['get'](this['storageName']);
if(null===_0x281df3||'undefined'===typeof _0x281df3)_0x281df3=this['initData']();
for(var _0x32377e in _0x281df3)this['sessionData'][_0x32377e]=_0x281df3[_0x32377e];
this['storage']['set'](this['storageName'],_0x281df3);

},ig['Game']['prototype']['saveAll']=function(){
var _0x23e68b=this['storage']['get'](this['storageName']),_0x5bf8fd;
for(_0x5bf8fd in _0x23e68b)_0x23e68b[_0x5bf8fd]=this['sessionData'][_0x5bf8fd];
this['storage']['set'](this['storageName'],_0x23e68b);

},ig['Game']['prototype']['load']=function(_0x3145ab){
return this['storage']['get'](this['storageName'])[_0x3145ab];

},ig['Game']['prototype']['save']=function(_0x1cbfcb,_0x5bcbfe){
var _0x310e27=this['storage']['get'](this['storageName']);
_0x310e27[_0x1cbfcb]=_0x5bcbfe,this['storage']['set'](this['storageName'],_0x310e27);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','title':new ig['Image']('media/graphics/stack/menu/game-title.png'),'splashDesktop':new ig['Image']('media/graphics/stack/menu/menu-bg.png'),'splashDesktopRepeat':new ig['Image']('media/graphics/stack/menu/menu-bg.png'),'frameBar':new ig['Image']('media/graphics/stack/GUI/shop-bar.png'),'frameFill':new ig['Image']('media/graphics/stack/GUI/shop-fill.png'),'init':function(_0x4c7635,_0x54b0dc){
this['parent'](_0x4c7635,_0x54b0dc),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x417086){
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
\x20font-family:\x20noir-pro-medium;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&console['log']('sizeHandler'));

}catch(_0xe610d0){
console['log'](_0xe610d0);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x417086&&_0x417086();

}['bind'](this));

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x2832d0=ig['system']['context'];
_0x2832d0['save'](),_0x2832d0['fillStyle']='#4EABE9',_0x2832d0['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x2832d0['restore'](),_0x2832d0['save'](),this['splashDesktop']['draw'](0x0*this['splashDesktop']['width'],ig['system']['height']-this['splashDesktop']['height']),_0x2832d0['restore']();
for(var _0x425d49=0x1;
0xa>=_0x425d49;
_0x425d49++)_0x2832d0['save'](),0x0==_0x425d49%0x2?(_0x2832d0['translate'](this['splashDesktopRepeat']['width']*_0x425d49,ig['system']['height']),_0x2832d0['scale'](-0x1,0x1),this['splashDesktopRepeat']['draw'](-0x1*this['splashDesktopRepeat']['width'],-this['splashDesktopRepeat']['height'])):this['splashDesktopRepeat']['draw'](this['splashDesktopRepeat']['width']*_0x425d49,ig['system']['height']-this['splashDesktopRepeat']['height']),_0x2832d0['restore']();
_0x2832d0['save'](),_0x2832d0['drawImage'](this['frameBar']['data'],0.5*(ig['system']['width']-this['frameBar']['width']),ig['system']['height']-0x32-0x12c,this['frameBar']['width'],this['frameBar']['height']),0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x425d49=this['_drawStatus']*this['frameFill']['width'],_0x348fcb=this['frameFill']['height'];
!(0x0>=_0x425d49)&&!(0x0>=_0x348fcb)&&(_0x2832d0['drawImage'](this['frameFill']['data'],0x0,0x0,_0x425d49,_0x348fcb,0.5*(ig['system']['width']-this['frameFill']['width'])+0x1,ig['system']['height']-0x32+0xa-0x12c,_0x425d49,_0x348fcb),_0x2832d0['restore'](),_0x2832d0['save'](),this['title']['draw'](0.5*(ig['system']['width']-this['title']['width']),0x0),_0x2832d0['stroke']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xa2cfda){
for(var _0x4f149b=0x0;
_0x4f149b<this['length'];
++_0x4f149b)if(this[_0x4f149b]===_0xa2cfda)return _0x4f149b;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x28ae50=[],_0x344d87=0x0;
_0x344d87<this['tweens']['length'];
_0x344d87++)this['tweens'][_0x344d87]['update'](),this['tweens'][_0x344d87]['complete']||_0x28ae50['push'](this['tweens'][_0x344d87]);
this['tweens']=_0x28ae50;

}
},ig['Entity']['prototype']['tween']=function(_0x4fb386,_0x5a4025,_0x3552ce){
return _0x4fb386=new ig['Tween'](this,_0x4fb386,_0x5a4025,_0x3552ce),this['tweens']['push'](_0x4fb386),_0x4fb386;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x451082=0x0;
_0x451082<this['tweens']['length'];
_0x451082++)this['tweens'][_0x451082]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x477c0a=0x0;
_0x477c0a<this['tweens']['length'];
_0x477c0a++)this['tweens'][_0x477c0a]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x4fcaaa){
for(var _0x33fc28=0x0;
_0x33fc28<this['tweens']['length'];
_0x33fc28++)this['tweens'][_0x33fc28]['stop'](_0x4fcaaa);

},ig['Tween']=function(_0x38671f,_0x4b5840,_0xe30ec9,_0x463f7c){
var _0x16f5b6={

},_0x5e132c={

},_0x317227={

},_0x2dc1c4=0x0,_0x308bf9=!0x1,_0x345ad1=!0x1,_0xbd01fa=!0x1;
this['duration']=_0xe30ec9,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x463f7c),this['loopNum']=this['loopCount'],this['chain']=function(_0x1f6816){
_0xbd01fa=_0x1f6816;

},this['initEnd']=function(_0x57a5a7,_0x4f89e1,_0x56dd5b){
if('object'!==typeof _0x4f89e1[_0x57a5a7])_0x56dd5b[_0x57a5a7]=_0x4f89e1[_0x57a5a7];
else{
for(subprop in _0x4f89e1[_0x57a5a7])_0x56dd5b[_0x57a5a7]||(_0x56dd5b[_0x57a5a7]={

}),this['initEnd'](subprop,_0x4f89e1[_0x57a5a7],_0x56dd5b[_0x57a5a7]);

}
},this['initStart']=function(_0x3ddfe8,_0x4fc0fa,_0x8c17bd,_0xaa25c){
if('object'!==typeof _0x8c17bd[_0x3ddfe8])'undefined'!==typeof _0x4fc0fa[_0x3ddfe8]&&(_0xaa25c[_0x3ddfe8]=_0x8c17bd[_0x3ddfe8]);
else{
for(subprop in _0x8c17bd[_0x3ddfe8])_0xaa25c[_0x3ddfe8]||(_0xaa25c[_0x3ddfe8]={

}),'undefined'!==typeof _0x4fc0fa[_0x3ddfe8]&&this['initStart'](subprop,_0x4fc0fa[_0x3ddfe8],_0x8c17bd[_0x3ddfe8],_0xaa25c[_0x3ddfe8]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2dc1c4=0x0,-0x1==_0x38671f['tweens']['indexOf'](this)&&_0x38671f['tweens']['push'](this),_0x345ad1=!0x0,_0x308bf9=new ig['Timer']();
for(var _0x7ecd07 in _0x4b5840)this['initEnd'](_0x7ecd07,_0x4b5840,_0x5e132c);
for(_0x7ecd07 in _0x5e132c)this['initStart'](_0x7ecd07,_0x5e132c,_0x38671f,_0x16f5b6),this['initDelta'](_0x7ecd07,_0x317227,_0x38671f,_0x5e132c);

},this['initDelta']=function(_0x1c604d,_0x577b6f,_0x45d6bb,_0x2e94a0){
if('object'!==typeof _0x2e94a0[_0x1c604d])_0x577b6f[_0x1c604d]=_0x2e94a0[_0x1c604d]-_0x45d6bb[_0x1c604d];
else{
for(subprop in _0x2e94a0[_0x1c604d])_0x577b6f[_0x1c604d]||(_0x577b6f[_0x1c604d]={

}),this['initDelta'](subprop,_0x577b6f[_0x1c604d],_0x45d6bb[_0x1c604d],_0x2e94a0[_0x1c604d]);

}
},this['propUpdate']=function(_0x2baff9,_0x1158c4,_0x47c441,_0x39d5e4,_0x1a6406){
if('object'!==typeof _0x47c441[_0x2baff9])_0x1158c4[_0x2baff9]='undefined'!=typeof _0x47c441[_0x2baff9]?_0x47c441[_0x2baff9]+_0x39d5e4[_0x2baff9]*_0x1a6406:_0x1158c4[_0x2baff9];
else{
for(subprop in _0x47c441[_0x2baff9])this['propUpdate'](subprop,_0x1158c4[_0x2baff9],_0x47c441[_0x2baff9],_0x39d5e4[_0x2baff9],_0x1a6406);

}
},this['propSet']=function(_0xc3cae8,_0x4167a1,_0x37bcba){
if('object'!==typeof _0x4167a1[_0xc3cae8])_0x37bcba[_0xc3cae8]=_0x4167a1[_0xc3cae8];
else{
for(subprop in _0x4167a1[_0xc3cae8])_0x37bcba[_0xc3cae8]||(_0x37bcba[_0xc3cae8]={

}),this['propSet'](subprop,_0x4167a1[_0xc3cae8],_0x37bcba[_0xc3cae8]);

}
},this['update']=function(){
if(!_0x345ad1)return!0x1;
if(this['delay']){
if(_0x308bf9['delta']()<this['delay'])return;
this['delay']=0x0,_0x308bf9['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x38b5a0=(_0x308bf9['delta']()+_0x2dc1c4)/this['duration'],_0x38b5a0=0x1<_0x38b5a0?0x1:_0x38b5a0,_0x471f06=this['easing'](_0x38b5a0);
for(property in _0x317227)this['propUpdate'](property,_0x38671f,_0x16f5b6,_0x317227,_0x471f06);
if(0x1<=_0x38b5a0){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0xbd01fa&&_0xbd01fa['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x16f5b6)this['propSet'](property,_0x16f5b6,_0x38671f);
_0x2dc1c4=0x0,_0x308bf9['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x38b5a0={

},_0x471f06={

},ig['merge'](_0x38b5a0,_0x5e132c),ig['merge'](_0x471f06,_0x16f5b6),ig['merge'](_0x16f5b6,_0x38b5a0),ig['merge'](_0x5e132c,_0x471f06);
for(property in _0x5e132c)this['initDelta'](property,_0x317227,_0x38671f,_0x5e132c);
_0x2dc1c4=0x0,_0x308bf9['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x308bf9&&_0x308bf9['delta']&&(_0x2dc1c4+=_0x308bf9['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x308bf9&&_0x308bf9['reset']&&_0x308bf9['reset']();

},this['stop']=function(_0x4617f8){
_0x4617f8&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2dc1c4+=_0xe30ec9,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x57c2e4){
return _0x57c2e4;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0xbf4b3e){
return _0xbf4b3e*_0xbf4b3e;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x27bcd2){
return-_0x27bcd2*(_0x27bcd2-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x31d4b4){
return 0x1>(_0x31d4b4*=0x2)?0.5*_0x31d4b4*_0x31d4b4:-0.5*(--_0x31d4b4*(_0x31d4b4-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x528e1d){
return _0x528e1d*_0x528e1d*_0x528e1d;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x20af83){
return--_0x20af83*_0x20af83*_0x20af83+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x9e06ae){
return 0x1>(_0x9e06ae*=0x2)?0.5*_0x9e06ae*_0x9e06ae*_0x9e06ae:0.5*((_0x9e06ae-=0x2)*_0x9e06ae*_0x9e06ae+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x551755){
return _0x551755*_0x551755*_0x551755*_0x551755;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1535b6){
return-(--_0x1535b6*_0x1535b6*_0x1535b6*_0x1535b6-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x380bdc){
return 0x1>(_0x380bdc*=0x2)?0.5*_0x380bdc*_0x380bdc*_0x380bdc*_0x380bdc:-0.5*((_0x380bdc-=0x2)*_0x380bdc*_0x380bdc*_0x380bdc-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x8f8a87){
return _0x8f8a87*_0x8f8a87*_0x8f8a87*_0x8f8a87*_0x8f8a87;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x20aa1d){
return(_0x20aa1d-=0x1)*_0x20aa1d*_0x20aa1d*_0x20aa1d*_0x20aa1d+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x5ee76e){
return 0x1>(_0x5ee76e*=0x2)?0.5*_0x5ee76e*_0x5ee76e*_0x5ee76e*_0x5ee76e*_0x5ee76e:0.5*((_0x5ee76e-=0x2)*_0x5ee76e*_0x5ee76e*_0x5ee76e*_0x5ee76e+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x3d6e81){
return-Math['cos'](_0x3d6e81*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x621690){
return Math['sin'](_0x621690*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x12d4a3){
return-0.5*(Math['cos'](Math['PI']*_0x12d4a3)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3531ae){
return 0x0==_0x3531ae?0x0:Math['pow'](0x2,0xa*(_0x3531ae-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1070a1){
return 0x1==_0x1070a1?0x1:-Math['pow'](0x2,-0xa*_0x1070a1)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x321de0){
return 0x0==_0x321de0?0x0:0x1==_0x321de0?0x1:0x1>(_0x321de0*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x321de0-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x321de0-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x56a7e1){
return-(Math['sqrt'](0x1-_0x56a7e1*_0x56a7e1)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x560539){
return Math['sqrt'](0x1- --_0x560539*_0x560539);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4769e8){
return 0x1>(_0x4769e8/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4769e8*_0x4769e8)-0x1):0.5*(Math['sqrt'](0x1-(_0x4769e8-=0x2)*_0x4769e8)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1ff39f){
var _0x4e1326,_0x53dc75=0.1,_0x22ce38=0.4;
if(0x0==_0x1ff39f)return 0x0;
if(0x1==_0x1ff39f)return 0x1;
return _0x22ce38||(_0x22ce38=0.3),!_0x53dc75||0x1>_0x53dc75?(_0x53dc75=0x1,_0x4e1326=_0x22ce38/0x4):_0x4e1326=_0x22ce38/(0x2*Math['PI'])*Math['asin'](0x1/_0x53dc75),-(_0x53dc75*Math['pow'](0x2,0xa*(_0x1ff39f-=0x1))*Math['sin'](0x2*(_0x1ff39f-_0x4e1326)*Math['PI']/_0x22ce38));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x1f2a16){
var _0xcba177,_0x3ed5af=0.1,_0x39bba8=0.4;
if(0x0==_0x1f2a16)return 0x0;
if(0x1==_0x1f2a16)return 0x1;
return _0x39bba8||(_0x39bba8=0.3),!_0x3ed5af||0x1>_0x3ed5af?(_0x3ed5af=0x1,_0xcba177=_0x39bba8/0x4):_0xcba177=_0x39bba8/(0x2*Math['PI'])*Math['asin'](0x1/_0x3ed5af),_0x3ed5af*Math['pow'](0x2,-0xa*_0x1f2a16)*Math['sin'](0x2*(_0x1f2a16-_0xcba177)*Math['PI']/_0x39bba8)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x38d3bd){
var _0x1027dc,_0x54e356=0.1,_0x173b73=0.4;
if(0x0==_0x38d3bd)return 0x0;
if(0x1==_0x38d3bd)return 0x1;
return _0x173b73||(_0x173b73=0.3),!_0x54e356||0x1>_0x54e356?(_0x54e356=0x1,_0x1027dc=_0x173b73/0x4):_0x1027dc=_0x173b73/(0x2*Math['PI'])*Math['asin'](0x1/_0x54e356),0x1>(_0x38d3bd*=0x2)?-0.5*_0x54e356*Math['pow'](0x2,0xa*(_0x38d3bd-=0x1))*Math['sin'](0x2*(_0x38d3bd-_0x1027dc)*Math['PI']/_0x173b73):0.5*_0x54e356*Math['pow'](0x2,-0xa*(_0x38d3bd-=0x1))*Math['sin'](0x2*(_0x38d3bd-_0x1027dc)*Math['PI']/_0x173b73)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x17c494){
return _0x17c494*_0x17c494*(2.70158*_0x17c494-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x135efd){
return(_0x135efd-=0x1)*_0x135efd*(2.70158*_0x135efd+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4fe00e){
return 0x1>(_0x4fe00e*=0x2)?0.5*_0x4fe00e*_0x4fe00e*(3.5949095*_0x4fe00e-2.5949095):0.5*((_0x4fe00e-=0x2)*_0x4fe00e*(3.5949095*_0x4fe00e+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x1b447c){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x1b447c);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x36d59b){
return(_0x36d59b/=0x1)<0x1/2.75?7.5625*_0x36d59b*_0x36d59b:_0x36d59b<0x2/2.75?7.5625*(_0x36d59b-=1.5/2.75)*_0x36d59b+0.75:_0x36d59b<2.5/2.75?7.5625*(_0x36d59b-=2.25/2.75)*_0x36d59b+0.9375:7.5625*(_0x36d59b-=2.625/2.75)*_0x36d59b+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x14ebe1){
return 0.5>_0x14ebe1?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x14ebe1):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x14ebe1-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5d78e2,_0x487194){
var _0x5f0c10=_0x5d78e2['length']-0x1,_0x1ca21d=_0x5f0c10*_0x487194,_0x4f977d=Math['floor'](_0x1ca21d),_0x3f7f70=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x487194?_0x3f7f70(_0x5d78e2[0x0],_0x5d78e2[0x1],_0x1ca21d):0x1<_0x487194?_0x3f7f70(_0x5d78e2[_0x5f0c10],_0x5d78e2[_0x5f0c10-0x1],_0x5f0c10-_0x1ca21d):_0x3f7f70(_0x5d78e2[_0x4f977d],_0x5d78e2[_0x4f977d+0x1>_0x5f0c10?_0x5f0c10:_0x4f977d+0x1],_0x1ca21d-_0x4f977d);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x16f2d4){
this['standing']=!0x1,_0x16f2d4['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x16f2d4['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x16f2d4['collision']['slope']){
var _0x1ef587=_0x16f2d4['collision']['slope'];
if(0x0<this['bounciness']){
var _0x345658=this['vel']['x']*_0x1ef587['nx']+this['vel']['y']*_0x1ef587['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1ef587['nx']*_0x345658)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x1ef587['ny']*_0x345658)*this['bounciness'];

}else _0x345658=(this['vel']['x']*_0x1ef587['x']+this['vel']['y']*_0x1ef587['y'])/(_0x1ef587['x']*_0x1ef587['x']+_0x1ef587['y']*_0x1ef587['y']),this['vel']['x']=_0x1ef587['x']*_0x345658,this['vel']['y']=_0x1ef587['y']*_0x345658,_0x1ef587=Math['atan2'](_0x1ef587['x'],_0x1ef587['y']),_0x1ef587>this['slopeStanding']['min']&&_0x1ef587<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x16f2d4['pos']['x'],this['pos']['y']=_0x16f2d4['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x18b869){
for(var _0x22973e=0x0;
_0x22973e<this['length'];
++_0x22973e)if(this[_0x22973e]===_0x18b869)return _0x22973e;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x58438d){
this['_tweens']['push'](_0x58438d);

},'remove':function(_0x279083){
_0x279083=this['_tweens']['indexOf'](_0x279083),-0x1!==_0x279083&&this['_tweens']['splice'](_0x279083,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x263a7a=0x0,_0x445039=null;
_0x263a7a<this['_tweens']['length'];
)_0x445039=this['_tweens'][_0x263a7a],_0x445039['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x445039),_0x445039['pause']()),_0x263a7a++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x2e4301=0x0;
_0x2e4301<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x2e4301]['resume'](),_0x2e4301++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x4a61b2,_0x14b6bb){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x24db45=0x0;
for(_0x4a61b2=void 0x0!==_0x4a61b2?_0x4a61b2:ig['game']['tweens']['now']();
_0x24db45<this['_tweens']['length'];
)this['_tweens'][_0x24db45]['update'](_0x4a61b2)||_0x14b6bb?_0x24db45++:this['_tweens']['splice'](_0x24db45,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x11a8c2){
this['_object']=_0x11a8c2;

},'to':function(_0x4fc750,_0x31ff87){
return this['_valuesEnd']=_0x4fc750,void 0x0!==_0x31ff87&&(this['_duration']=_0x31ff87),this;

},'start':function(_0x570c0c){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x570c0c?_0x570c0c:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x2de168 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2de168]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2de168]['length'])continue;
this['_valuesEnd'][_0x2de168]=[this['_object'][_0x2de168]]['concat'](this['_valuesEnd'][_0x2de168]);

}void 0x0!==this['_object'][_0x2de168]&&(this['_valuesStart'][_0x2de168]=this['_object'][_0x2de168],!0x1===this['_valuesStart'][_0x2de168]instanceof Array&&(this['_valuesStart'][_0x2de168]*=0x1),this['_valuesStartRepeat'][_0x2de168]=this['_valuesStart'][_0x2de168]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x76c300=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x76c300,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x6737d3=0x0,_0x1c9373=this['_chainedTweens']['length'];
_0x6737d3<_0x1c9373;
_0x6737d3++)this['_chainedTweens'][_0x6737d3]['stop']();

},'delay':function(_0x4d5c2f){
return this['_delayTime']=_0x4d5c2f,this;

},'repeat':function(_0x3616f8){
return this['_repeat']=_0x3616f8,this;

},'repeatDelay':function(_0x568b0e){
return this['_repeatDelayTime']=_0x568b0e,this;

},'yoyo':function(_0x5d9ab7){
return this['_yoyo']=_0x5d9ab7,this;

},'easing':function(_0x4a6ddc){
return this['_easingFunction']=_0x4a6ddc,this;

},'interpolation':function(_0x5b9d0f){
return this['_interpolationFunction']=_0x5b9d0f,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0xc3d79b){
return this['_onStartCallback']=_0xc3d79b,this;

},'onUpdate':function(_0x58ebf0){
return this['_onUpdateCallback']=_0x58ebf0,this;

},'onComplete':function(_0xd1d272){
return this['_onCompleteCallback']=_0xd1d272,this;

},'onStop':function(_0x229f86){
return this['_onStopCallback']=_0x229f86,this;

},'onPause':function(_0x5ac4ed){
return this['_onPauseCallback']=_0x5ac4ed,this;

},'onResume':function(_0x1bc6e2){
return this['_onResumeCallback']=_0x1bc6e2,this;

},'update':function(_0xcc4f58){
var _0x4ee750,_0x34515e,_0x2c451d;
if(_0xcc4f58<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x34515e=(_0xcc4f58-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x34515e=0x1<_0x34515e?0x1:_0x34515e,_0x2c451d=this['_easingFunction'](_0x34515e);
for(_0x4ee750 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x4ee750]){
var _0x4db8a0=this['_valuesStart'][_0x4ee750]||0x0,_0x564d3e=this['_valuesEnd'][_0x4ee750];
_0x564d3e instanceof Array?this['_object'][_0x4ee750]=this['_interpolationFunction'](_0x564d3e,_0x2c451d):('string'===typeof _0x564d3e&&(_0x564d3e='+'===_0x564d3e['charAt'](0x0)||'-'===_0x564d3e['charAt'](0x0)?_0x4db8a0+parseFloat(_0x564d3e):parseFloat(_0x564d3e)),'number'===typeof _0x564d3e&&(this['_object'][_0x4ee750]=_0x4db8a0+(_0x564d3e-_0x4db8a0)*_0x2c451d));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2c451d);
if(0x1===_0x34515e){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x4ee750 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x4ee750]&&(this['_valuesStartRepeat'][_0x4ee750]=_valuesStartRepeat[_0x4ee750]+parseFloat(_valuesEnd[_0x4ee750])),this['_yoyo']&&(_0x34515e=this['_valuesStartRepeat'][_0x4ee750],this['_valuesStartRepeat'][_0x4ee750]=this['_valuesEnd'][_0x4ee750],this['_valuesEnd'][_0x4ee750]=_0x34515e),this['_valuesStart'][_0x4ee750]=this['_valuesStartRepeat'][_0x4ee750];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xcc4f58+this['_repeatDelayTime']:_0xcc4f58+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0xcc4f58=0x0;
for(_0x4ee750=this['_chainedTweens']['length'];
_0xcc4f58<_0x4ee750;
_0xcc4f58++)this['_chainedTweens'][_0xcc4f58]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x4143ff=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x28433d,_0x239f2a){
var _0x41df56=_0x28433d['length']-0x1,_0x428f9a=_0x41df56*_0x239f2a,_0x2501e2=Math['floor'](_0x428f9a),_0x30355b=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x239f2a?_0x30355b(_0x28433d[0x0],_0x28433d[0x1],_0x428f9a):0x1<_0x239f2a?_0x30355b(_0x28433d[_0x41df56],_0x28433d[_0x41df56-0x1],_0x41df56-_0x428f9a):_0x30355b(_0x28433d[_0x2501e2],_0x28433d[_0x2501e2+0x1>_0x41df56?_0x41df56:_0x2501e2+0x1],_0x428f9a-_0x2501e2);

},'Bezier':function(_0x22dc24,_0x28f723){
for(var _0x3ed12f=0x0,_0xc060c2=_0x22dc24['length']-0x1,_0x2c4308=Math['pow'],_0x37135f=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x47adfa=0x0;
_0x47adfa<=_0xc060c2;
_0x47adfa++)_0x3ed12f+=_0x2c4308(0x1-_0x28f723,_0xc060c2-_0x47adfa)*_0x2c4308(_0x28f723,_0x47adfa)*_0x22dc24[_0x47adfa]*_0x37135f(_0xc060c2,_0x47adfa);
return _0x3ed12f;

},'CatmullRom':function(_0xce28d9,_0xbe2452){
var _0x743655=_0xce28d9['length']-0x1,_0x1b436c=_0x743655*_0xbe2452,_0x4463f2=Math['floor'](_0x1b436c),_0x57b788=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xce28d9[0x0]===_0xce28d9[_0x743655]?(0x0>_0xbe2452&&(_0x4463f2=Math['floor'](_0x1b436c=_0x743655*(0x1+_0xbe2452))),_0x57b788(_0xce28d9[(_0x4463f2-0x1+_0x743655)%_0x743655],_0xce28d9[_0x4463f2],_0xce28d9[(_0x4463f2+0x1)%_0x743655],_0xce28d9[(_0x4463f2+0x2)%_0x743655],_0x1b436c-_0x4463f2)):0x0>_0xbe2452?_0xce28d9[0x0]-(_0x57b788(_0xce28d9[0x0],_0xce28d9[0x0],_0xce28d9[0x1],_0xce28d9[0x1],-_0x1b436c)-_0xce28d9[0x0]):0x1<_0xbe2452?_0xce28d9[_0x743655]-(_0x57b788(_0xce28d9[_0x743655],_0xce28d9[_0x743655],_0xce28d9[_0x743655-0x1],_0xce28d9[_0x743655-0x1],_0x1b436c-_0x743655)-_0xce28d9[_0x743655]):_0x57b788(_0xce28d9[_0x4463f2?_0x4463f2-0x1:0x0],_0xce28d9[_0x4463f2],_0xce28d9[_0x743655<_0x4463f2+0x1?_0x743655:_0x4463f2+0x1],_0xce28d9[_0x743655<_0x4463f2+0x2?_0x743655:_0x4463f2+0x2],_0x1b436c-_0x4463f2);

},'Utils':{
'Linear':function(_0x183e23,_0x2734cb,_0xc82af1){
return(_0x2734cb-_0x183e23)*_0xc82af1+_0x183e23;

},'Bernstein':function(_0x4c1846,_0x3a9783){
var _0x180018=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x180018(_0x4c1846)/_0x180018(_0x3a9783)/_0x180018(_0x4c1846-_0x3a9783);

},'Factorial':function(_0x336542){
var _0x5a1449=0x1;
if(_0x4143ff[_0x336542])return _0x4143ff[_0x336542];
for(var _0x380e46=_0x336542;
0x1<_0x380e46;
_0x380e46--)_0x5a1449*=_0x380e46;
return _0x4143ff[_0x336542]=_0x5a1449;

},'CatmullRom':function(_0x3b5c1e,_0x282f3e,_0x233aef,_0x5067d1,_0x10a912){
_0x3b5c1e=0.5*(_0x233aef-_0x3b5c1e),_0x5067d1=0.5*(_0x5067d1-_0x282f3e);
var _0x25f183=_0x10a912*_0x10a912;
return(0x2*_0x282f3e-0x2*_0x233aef+_0x3b5c1e+_0x5067d1)*_0x10a912*_0x25f183+(-0x3*_0x282f3e+0x3*_0x233aef-0x2*_0x3b5c1e-_0x5067d1)*_0x25f183+_0x3b5c1e*_0x10a912+_0x282f3e;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x491c88=getQueryVariable('webview');
if(_0x491c88)switch(_0x491c88){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x491c88=getQueryVariable('debug'))switch(_0x491c88){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x24111b,_0x274700){
this['game']=_0x24111b,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x274700);

},'loadLevel':function(_0x4406ca){
for(var _0x3b3d17 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x28b75f=ig['domHandler']['getElementById']('#'+_0x3b3d17);
ig['domHandler']['hide'](_0x28b75f);

}return this['currentLevel']=_0x4406ca,this['game']['loadLevel'](this['levels'][_0x4406ca]),!0x0;

},'loadLevelWithoutEntities':function(_0x1388a7){
return this['currentLevel']=_0x1388a7,this['game']['loadLevelWithoutEntities'](this['levels'][_0x1388a7]),!0x0;

},'append':function(_0x5876e8){
return newLevels=[],'object'===typeof _0x5876e8?(_0x5876e8['constructor']===[]['constructor']?newLevels=_0x5876e8:newLevels[0x0]=_0x5876e8,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x3dbf57){
var _0x1e7c57=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x3dbf57&&(_0x1e7c57=i);
return 0x0<=_0x1e7c57?this['loadLevel'](_0x1e7c57):!0x1;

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

},'isSet':function(_0x26c240){
return null!==this['get'](_0x26c240);

},'initUnset':function(_0xc5299e,_0x352d5d){
null===this['get'](_0xc5299e)&&this['set'](_0xc5299e,_0x352d5d);

},'get':function(_0x1572cd){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1572cd));

}catch(_0x10dbe7){
return window['localStorage']['getItem'](_0x1572cd);

}
},'getInt':function(_0x1aca56){
return~~this['get'](_0x1aca56);

},'getFloat':function(_0x4b90ce){
return parseFloat(this['get'](_0x4b90ce));

},'getBool':function(_0x31241d){
return!!this['get'](_0x31241d);

},'key':function(_0x128cbc){
return this['isCapable']()?window['localStorage']['key'](_0x128cbc):null;

},'set':function(_0x2e192a,_0x3db211){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2e192a,JSON['stringify'](_0x3db211));

}catch(_0x34dbe5){
console['log'](_0x34dbe5);

}
},'setHighest':function(_0x1d1ebe,_0x30a011){
_0x30a011>this['getFloat'](_0x1d1ebe)&&this['set'](_0x1d1ebe,_0x30a011);

},'remove':function(_0x2583c8){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2583c8);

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

}catch(_0x18c174){

}
},'requestFullscreen':function(){
var _0x20b84e=document['documentElement'];
_0x20b84e['requestFullscreen']?_0x20b84e['requestFullscreen']():_0x20b84e['webkitRequestFullscreen']?_0x20b84e['webkitRequestFullscreen']():_0x20b84e['mozRequestFullScreen']?_0x20b84e['mozRequestFullScreen']():_0x20b84e['msRequestFullscreen']?_0x20b84e['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x179494){
var _0x4bc6f3=ig['Fullscreen']['divs'],_0x210a8b;
for(_0x210a8b in _0x4bc6f3)_0x4bc6f3=ig['domHandler']['getElementById']('#'+_0x210a8b),ig['domHandler']['hide'](_0x4bc6f3);
return this['parent'](_0x179494);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x253574=ig['Fullscreen']['divs'],_0x471ef6;
for(_0x471ef6 in _0x253574){
var _0x32e0d8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x485d8e=ig['domHandler']['getElementById']('#'+_0x471ef6),_0x2b9b51=_0x253574[_0x471ef6]['entity_pos_x'],_0x5cf018=_0x253574[_0x471ef6]['entity_pos_y'],_0x24c8bc=_0x253574[_0x471ef6]['width'],_0x2f9c58=_0x253574[_0x471ef6]['height'],_0x3b252a=ig['domHandler']['getElementById']('#canvas'),_0x2425c1=ig['domHandler']['getOffsets'](_0x3b252a);
ig['ua']['mobile']?(_0x3b252a=_0x2425c1['left'],_0x2425c1=_0x2425c1['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2b9b51=Math['floor'](_0x3b252a+_0x2b9b51*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5cf018=Math['floor'](_0x2425c1+_0x5cf018*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x24c8bc=Math['floor'](_0x24c8bc*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2f9c58=Math['floor'](_0x2f9c58*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2b9b51=Math['floor'](_0x2b9b51*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5cf018=Math['floor'](_0x5cf018*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x24c8bc=Math['floor'](_0x24c8bc*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f9c58=Math['floor'](_0x2f9c58*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x3b252a=_0x2425c1['left'],_0x2425c1=_0x2425c1['top'],_0x2b9b51=Math['floor'](_0x3b252a+_0x2b9b51*_0x32e0d8)+'px',_0x5cf018=Math['floor'](_0x2425c1+_0x5cf018*_0x32e0d8)+'px',_0x24c8bc=Math['floor'](_0x24c8bc*_0x32e0d8)+'px',_0x2f9c58=Math['floor'](_0x2f9c58*_0x32e0d8)+'px'),ig['domHandler']['css'](_0x485d8e,{
'float':'left','position':'absolute','left':_0x2b9b51,'top':_0x5cf018,'width':_0x24c8bc,'height':_0x2f9c58,'z-index':0x3
}),_0x253574[_0x471ef6]['font-size']&&ig['domHandler']['css'](_0x485d8e,{
'font-size':_0x253574[_0x471ef6]['font-size']*_0x32e0d8+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x37f00e,_0x36dd65,_0x44a140){
this['parent'](_0x37f00e,_0x36dd65,_0x44a140),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0xf138cf=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xf138cf?(ig['domHandler']['show'](_0xf138cf),ig['domHandler']['attr'](_0xf138cf,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x189408,_0x109e76){
_0x189408=this['pos']['x'],_0x109e76=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x189408&&this['prevPos']['y']===_0x109e76)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x189408,this['prevPos']['y']=_0x109e76);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x11a1cf=this['identifier'],_0x2f912e=this['invisImagePath'],_0x2d96d4=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2d96d4,'id',_0x11a1cf),ig['domHandler']['attr'](_0x2d96d4,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x230246=ig['domHandler']['create']('a'),_0x2014e4=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2014e4,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2014e4,'src',_0x2f912e),_0x2f912e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x2d014a=ig['domHandler']['getElementById']('#canvas'),_0x2d014a=ig['domHandler']['getOffsets'](_0x2d014a),_0x2716c6=_0x2d014a['left'],_0xc950e7=_0x2d014a['top'];
console['log'](_0x2d014a['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2d014a=Math['floor'](_0x2716c6+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xc950e7=Math['floor'](_0xc950e7+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2716c6=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2f912e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2d014a=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc950e7=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2716c6=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f912e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x2d014a=ig['domHandler']['getElementById']('#canvas'),_0x2d014a=ig['domHandler']['getOffsets'](_0x2d014a),_0x2716c6=_0x2d014a['left'],_0xc950e7=_0x2d014a['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2d014a=Math['floor'](_0x2716c6+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc950e7=Math['floor'](_0xc950e7+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2716c6=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f912e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2d014a=Math['floor'](_0x2716c6+this['pos']['x']*_0x2f912e)+'px',_0xc950e7=Math['floor'](_0xc950e7+this['pos']['y']*_0x2f912e)+'px',_0x2716c6=Math['floor'](this['size']['x']*_0x2f912e)+'px',_0x2f912e=Math['floor'](this['size']['y']*_0x2f912e)+'px');
ig['domHandler']['css'](_0x2d96d4,{
'float':'left','position':'absolute','left':_0x2d014a,'top':_0xc950e7,'width':_0x2716c6,'height':_0x2f912e,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2d96d4,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x230246,_0x2014e4),ig['domHandler']['appendChild'](_0x2d96d4,_0x230246),ig['domHandler']['appendToBody'](_0x2d96d4),ig['Fullscreen']['divs'][_0x11a1cf]={

},ig['Fullscreen']['divs'][_0x11a1cf]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x11a1cf]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x11a1cf]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x11a1cf]['entity_pos_y']=this['pos']['y'];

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x34a861,_0x209633,_0x20b3cd){
this['parent'](_0x34a861,_0x209633,_0x20b3cd),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x34a861=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x209633=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x34a861['chain'](_0x209633),_0x34a861['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x61ff4b){
for(k in dynamicClickableEntityDivs)if(k==_0x61ff4b)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x20d7fd,_0x2e5463,_0x40f061){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x20d7fd)?(ig['game']['showOverlay']([_0x20d7fd]),$('#'+_0x20d7fd)['find']('[href]')['attr']('href',_0x2e5463)):this['createClickableOutboundLayer'](_0x20d7fd,_0x2e5463,'media/graphics/misc/invisible.png',_0x40f061));

},'createClickableOutboundLayer':function(_0x1b51e4,_0xc98b2,_0x36255b,_0x317c90){
var _0x33ff73=ig['$new']('div');
_0x33ff73['id']=_0x1b51e4,document['body']['appendChild'](_0x33ff73),_0x33ff73=$('#'+_0x33ff73['id']),_0x33ff73['css']('float','left'),_0x33ff73['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x16adc3=window['innerHeight']/mobileHeight,_0x24dc9c=window['innerWidth']/mobileWidth;
_0x33ff73['css']('left',this['pos']['x']*_0x24dc9c),_0x33ff73['css']('top',this['pos']['y']*_0x16adc3),_0x33ff73['css']('width',this['size']['x']*_0x24dc9c),_0x33ff73['css']('height',this['size']['y']*_0x16adc3);

}else _0x16adc3=w/0x2-destW/0x2,_0x24dc9c=h/0x2-destH/0x2,console['log'](_0x16adc3,_0x24dc9c),_0x33ff73['css']('left',_0x16adc3+this['pos']['x']*multiplier),_0x33ff73['css']('top',_0x24dc9c+this['pos']['y']*multiplier),_0x33ff73['css']('width',this['size']['x']*multiplier),_0x33ff73['css']('height',this['size']['y']*multiplier);
_0x317c90?_0x33ff73['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xc98b2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x36255b+'\x27></a>'):_0x33ff73['html']('<a\x20href=\x27'+_0xc98b2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x36255b+'\x27></a>'),dynamicClickableEntityDivs[_0x1b51e4]={

},dynamicClickableEntityDivs[_0x1b51e4]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x1b51e4]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x1b51e4]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1b51e4]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20blacklives',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0xc8,0xc8),'fillColor':null,'zIndex':0x1869f,'image':null,'disableImage':null,'subImage':null,'cbClicked':null,'cbClicking':null,'cbReleased':null,'isBlinking':!0x1,'target':null,'title':'','titleX':0x0,'titleY':0x0,'titleSize':0x28,'titleColor':'#FFFFFF','titleFont':'blacklives','visible':!0x0,'subImagePos':{
'x':0x0,'y':0x0
},'imageRotation':0x0,'enabled':!0x0,'enableBuy':!0x0,'isPauseButton':!0x1,'isSingleClick':!0x1,'stateGameOver':!0x1,'init':function(_0x327bf5,_0x3e13f1,_0x37e69e){
this['parent'](_0x327bf5,_0x3e13f1,_0x37e69e),_0x37e69e['title']&&(this['title']=_0x37e69e['title']),_0x37e69e['image']&&(this['target']=this['image']=_0x37e69e['image'],this['size']=new Vector2(this['image']['width'],this['image']['height'])),this['cbClicked']=_0x37e69e['cbClicked'],this['cbClicking']=_0x37e69e['cbClicking'],this['cbReleased']=_0x37e69e['cbReleased'],this['isBlinking']=_0x37e69e['isBlinking'],this['isSingleClick']=_0x37e69e['isSingleClick'],!ig['global']['wm']&&!isNaN(_0x37e69e['zIndex'])&&(this['zIndex']=_0x37e69e['zIndex']),this['animateIn']&&(this['scaleCounter']=0x0,this['tween']({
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
var _0x57917=ig['system']['context'];
_0x57917['save'](),_0x57917['globalAlpha']=this['alphaCounter'],_0x57917['translate'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),_0x57917['rotate'](this['imageRotation']*Math['PI']/0xb4),_0x57917['scale'](this['scaleCounter']*this['scaleTotal'],this['scaleCounter']*this['scaleTotal']),this['disableImage']&&(_0x57917['globalAlpha']=0x1,this['disableImage']['draw'](-0.5*this['size']['x'],-0.5*this['size']['y'])),this['target']&&(_0x57917['globalAlpha']=this['targetAlpha'],this['target']['draw'](-0.5*this['size']['x'],-0.5*this['size']['y'])),this['subImage']&&(_0x57917['globalAlpha']=0x1,this['subImage']['draw'](-0.5*this['subImage']['width']+this['subImagePos']['x'],-0.5*this['subImage']['height']+this['subImagePos']['y'])),_0x57917['fillStyle']=this['titleColor'],_0x57917['font']=this['titleSize']+'px\x20'+this['titleFont'],_0x57917['textAlign']='center',_0x57917['fillText'](this['title'],this['titleX'],this['titleY']),_0x57917['restore'](),_0x57917['save'](),_0x57917['globalAlpha']=0x0,_0x57917['fillStyle']='#ff0000',_0x57917['beginPath'](),_0x57917['arc'](this['pos']['x'],this['pos']['y'],0x32,0x0,0x2*Math['PI'],!0x0),_0x57917['closePath'](),_0x57917['fill'](),_0x57917['restore']();

},'clicked':function(){
if(this['enabled']&&this['visible']&&(!ig['game']['isPaused']||this['isPauseButton']))this['isSingleClick']&&(this['enabled']=!0x1),this['scaleCounter']=0.9,this['cbClicked']&&(this['enableBuy']?(ig['soundHandler']['sfxPlayer']['play']('click'),this['cbClicked'](this)):(this['targetAlpha']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickfail')));

},'clicking':function(){
this['enabled']&&this['visible']&&this['cbClicking']&&this['cbClicking']();

},'released':function(){
this['enabled']&&this['visible']&&this['cbReleased']&&this['cbReleased']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x184acd){
this['pos']=new Vector2(_0x184acd['pos']['x'],_0x184acd['pos']['y']),this['size']=new Vector2(_0x184acd['size']['x'],_0x184acd['size']['y']);
var _0xf9bfdf='more-games',_0x117953='www.google.com',_0x4ce31f=!0x1;
_0x184acd['div_layer_name']&&(_0xf9bfdf=_0x184acd['div_layer_name']),_0x184acd['link']&&(_0x117953=_0x184acd['link']),_0x184acd['newWindow']&&(_0x4ce31f=_0x184acd['newWindow']),this['createClickableLayer'](_0xf9bfdf,_0x117953,_0x4ce31f);

},'createClickableLayer':function(_0x535e9c,_0x1df6a7,_0x215a3){
this['identifier']=_0x535e9c;
var _0x12a409=ig['domHandler']['getElementById']('#'+_0x535e9c);
_0x12a409?(ig['domHandler']['show'](_0x12a409),ig['domHandler']['attr'](_0x12a409,'href',_0x1df6a7)):this['createClickableOutboundLayer'](_0x535e9c,_0x1df6a7,this['invisImagePath'],_0x215a3);

},'update':function(_0x214418,_0x480f37){
this['pos']['x']===_0x214418&&this['pos']['y']===_0x480f37||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x1be075,_0x49de18,_0x1b09b2,_0xa177b4){
var _0x3f2653=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3f2653,'id',_0x1be075);
var _0x5e6a7f=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x3f2653,'mousedown',function(_0x3e8e0f){
_0x3e8e0f['preventDefault']();

}),_0xa177b4?(ig['domHandler']['attr'](_0x5e6a7f,'href',_0x49de18),ig['domHandler']['attr'](_0x5e6a7f,'target','_blank')):ig['domHandler']['attr'](_0x5e6a7f,'href',_0x49de18),_0x49de18=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x49de18,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x49de18,'src',_0x1b09b2),_0x1b09b2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0xa177b4=ig['domHandler']['getElementById']('#canvas'),_0xa177b4=ig['domHandler']['getOffsets'](_0xa177b4);
var _0x1c7922=_0xa177b4['left'],_0x35e698=_0xa177b4['top'];
console['log'](_0xa177b4['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xa177b4=Math['floor'](_0x1c7922+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x35e698=Math['floor'](_0x35e698+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1c7922=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1b09b2=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xa177b4=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35e698=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1c7922=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1b09b2=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xa177b4=ig['domHandler']['getElementById']('#canvas'),_0xa177b4=ig['domHandler']['getOffsets'](_0xa177b4),_0x1c7922=_0xa177b4['left'],_0x35e698=_0xa177b4['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xa177b4=Math['floor'](_0x1c7922+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35e698=Math['floor'](_0x35e698+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1c7922=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1b09b2=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xa177b4=Math['floor'](_0x1c7922+this['pos']['x']*_0x1b09b2)+'px',_0x35e698=Math['floor'](_0x35e698+this['pos']['y']*_0x1b09b2)+'px',_0x1c7922=Math['floor'](this['size']['x']*_0x1b09b2)+'px',_0x1b09b2=Math['floor'](this['size']['y']*_0x1b09b2)+'px');
ig['domHandler']['css'](_0x3f2653,{
'float':'left','position':'absolute','left':_0xa177b4,'top':_0x35e698,'width':_0x1c7922,'height':_0x1b09b2,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x3f2653,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5e6a7f,_0x49de18),ig['domHandler']['appendChild'](_0x3f2653,_0x5e6a7f),ig['domHandler']['appendToBody'](_0x3f2653),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1be075]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1be075]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1be075]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1be075]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1be075]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0xf4d22c,_0x42e4c0,_0x1f428d){
this['parent'](_0xf4d22c,_0x42e4c0,_0x1f428d);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x1f428d&&_0x1f428d['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x1f428d['div_layer_name']?_0x1f428d['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x570b2f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x570b2f);

},'hide':function(){
var _0x52dd41=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x52dd41);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x500be0,_0x371206,_0x171b86){
this['parent'](_0x500be0,_0x371206,_0x171b86);
if(_0x171b86)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x500be0=_0x171b86['div_layer_name'],console['log']('settings.centralize:',_0x171b86['centralize']),_0x171b86['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x500be0='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x500be0,'centralize':centralize
});

}catch(_0x109242){
console['log'](_0x109242);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3b5edc,_0xca2b16,_0x156584){
this['parent'](_0x3b5edc,_0xca2b16,_0x156584),ig['global']['wm']||(this['div_layer_name']=_0x156584['div_layer_name']?_0x156584['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x4948cd=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4948cd&&ig['domHandler']['show'](_0x4948cd);

},'hide':function(){
var _0x564e2f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x564e2f&&ig['domHandler']['hide'](_0x564e2f);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x457eda,_0x628ee2,_0x5c3588){
this['parent'](_0x457eda,_0x628ee2,_0x5c3588);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent'](),this['updateKittyOpening'](),this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x22702e){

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

}catch(_0x3b6148){
console['log'](_0x3b6148);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

}
},'drawKittyOpening':function(){
var _0x35c728=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x35c728['addColorStop'](0x0,'#ffed94'),_0x35c728['addColorStop'](0x1,'#ffcd85'),ig['system']['context']['fillStyle']=_0x35c728,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25)),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x417c6b){
this['objectArray']['push'](_0x417c6b);

},'clickObject':function(_0x112a29){
this['isFirstPressed']&&'function'==typeof _0x112a29['clicked']&&(_0x112a29['clicked'](),this['addToClickedObjectList'](_0x112a29)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x112a29['clicking']&&_0x112a29['clicking'](),this['isReleased']&&'function'==typeof _0x112a29['released']&&(_0x112a29['released'](),this['removeFromClickedObjectList'](_0x112a29));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'draw':function(){
this['parent']();
var _0x1a744c=ig['system']['context'];
_0x1a744c['save'](),_0x1a744c['globalAlpha']=0x0,_0x1a744c['fillStyle']='#ff0000',_0x1a744c['beginPath'](),_0x1a744c['arc'](this['pos']['x'],this['pos']['y'],0x32,0x0,0x2*Math['PI'],!0x0),_0x1a744c['closePath'](),_0x1a744c['fill'](),_0x1a744c['restore']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x1677cf=null,_0xfe05b3=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0xfe05b3&&(_0xfe05b3=this['objectArray'][a]['zIndex'],_0x1677cf=this['objectArray'][a]);
if(null!=_0x1677cf)null!=this['hoveringItem']?this['hoveringItem']!=_0x1677cf&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x1677cf['over']&&_0x1677cf['over']()):'function'==typeof _0x1677cf['over']&&_0x1677cf['over'](),this['hoveringItem']=_0x1677cf,this['clickObject'](_0x1677cf),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x1677cf=0x0;
_0x1677cf<this['clickedObjectList']['length'];
_0x1677cf++)_0xfe05b3=this['clickedObjectList'][_0x1677cf],'function'==typeof _0xfe05b3['releasedOutside']&&_0xfe05b3['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x447c4b){
this['clickedObjectList']['push'](_0x447c4b);

},'removeFromClickedObjectList':function(_0x538c17){
for(var _0x5e173a=[],_0x2716fe=0x0;
_0x2716fe<this['clickedObjectList']['length'];
_0x2716fe++){
var _0x405fa1=this['clickedObjectList'][_0x2716fe];
_0x405fa1!=_0x538c17&&_0x5e173a['push'](_0x405fa1);

}this['clickedObjectList']=_0x5e173a;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3f17e5,_0x5af924,_0x38521b){
this['parent'](_0x3f17e5,_0x5af924,_0x38521b);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4be648,_0x62e345,_0xe72156){
this['parent'](_0x4be648,_0x62e345,_0xe72156),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x122784){
for(k in dynamicClickableEntityDivs)if(k==_0x122784)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5ee751,_0x487389,_0x1fba2b){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5ee751)?(ig['game']['showOverlay']([_0x5ee751]),$('#'+_0x5ee751)['find']('[href]')['attr']('href',_0x487389)):this['createClickableOutboundLayer'](_0x5ee751,_0x487389,'media/graphics/misc/invisible.png',_0x1fba2b));

},'createClickableOutboundLayer':function(_0x78ae23,_0x4b9e9d,_0x3de6fd,_0xdf95cc){
var _0x23ea7a=ig['$new']('div');
_0x23ea7a['id']=_0x78ae23,document['body']['appendChild'](_0x23ea7a),$('#'+_0x23ea7a['id'])['css']('float','left'),$('#'+_0x23ea7a['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x23ea7a['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x23ea7a['id'])['css']('position','absolute');
var _0x12c5cf=w/0x2-destW/0x2,_0x109383=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x23ea7a['id'])['css']('left',this['pos']['x']),$('#'+_0x23ea7a['id'])['css']('top',this['pos']['y'])):($('#'+_0x23ea7a['id'])['css']('left',_0x12c5cf+this['pos']['x']*multiplier),$('#'+_0x23ea7a['id'])['css']('top',_0x109383+this['pos']['y']*multiplier)),_0xdf95cc?$('#'+_0x23ea7a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4b9e9d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3de6fd+'\x27></a>'):$('#'+_0x23ea7a['id'])['html']('<a\x20href=\x27'+_0x4b9e9d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3de6fd+'\x27></a>'),dynamicClickableEntityDivs[_0x78ae23]={

},dynamicClickableEntityDivs[_0x78ae23]['width']=$('#'+_0x23ea7a['id'])['width'](),dynamicClickableEntityDivs[_0x78ae23]['height']=$('#'+_0x23ea7a['id'])['height'](),dynamicClickableEntityDivs[_0x78ae23]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x78ae23]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x5877f6=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5877f6['length'];
i++)_0x5877f6[i]!=this&&(_0x5877f6[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0xe176f=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xe176f['length'];
i++)_0xe176f[i]!=this&&(_0xe176f[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.screens.background')['requires']('impact.entity')['defines'](function(){
Background=ig['Entity']['extend']({
'zIndex':0x0,'image':new ig['Image']('media/graphics/stack/menu/menu-bg.png'),'imageRepeat':new ig['Image']('media/graphics/stack/menu/menu-bg.png'),'name':'gameBackground','hitRadius':0x19,'factor':{
'x':0x0,'y':0x0
},'morning':new ig['Image']('media/graphics/stack/bg-day.png'),'afternoon':new ig['Image']('media/graphics/stack/bg-day-to-night-transition.png'),'night':new ig['Image']('media/graphics/stack/bg-night.png'),'init':function(_0x2139c3,_0x2c8103,_0x6863ef){
this['parent'](_0x2139c3,_0x2c8103,_0x6863ef),this['initXYWindow']();

},'currentWidthWindow':0x0,'currentHeightWindow':0x0,'initXYWindow':function(){
this['currentWidthWindow']=Math['floor'](ig['system']['width']),this['currentHeightWindow']=Math['floor'](ig['system']['height']);

},'draw':function(){
this['parent']();
var _0x1513d8=ig['system']['context'];
_0x1513d8['save'](),_0x1513d8['fillStyle']='#00B0EE',_0x1513d8['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x1513d8['restore'](),this['isDrawTransDay']&&this['drawTransDay']();
var _0x48a35f=0.5*(Math['floor'](ig['system']['width'])-this['image']['width']);
_0x1513d8['save'](),_0x1513d8['translate'](_0x48a35f,ig['system']['height']-this['image']['height']),this['image']['draw'](this['pos']['x'],this['pos']['y']),_0x1513d8['restore']();
if(!(0x0>=this['widthLR'])){
for(var _0x2aab53=0x0;
_0x2aab53<this['nRepeat'];
_0x2aab53++)0x0==_0x2aab53?(_0x1513d8['save'](),_0x1513d8['translate'](-this['image']['width']+this['startXLeft'],ig['system']['height']-this['image']['height'])):(_0x1513d8['save'](),_0x1513d8['translate'](this['startXLeft']+this['image']['width']*(_0x2aab53-0x1),ig['system']['height']-this['image']['height'])),this['image']['draw'](0x0,this['pos']['y']),_0x1513d8['restore']();
for(_0x2aab53=0x0;
_0x2aab53<this['nRepeat'];
_0x2aab53++)_0x1513d8['save'](),_0x1513d8['translate'](_0x48a35f+this['image']['width']*(_0x2aab53+0x1),ig['system']['height']-this['image']['height']),this['image']['draw'](0x0,this['pos']['y']),_0x1513d8['restore']();

}
},'isDrawTransDay':!0x1,'posYmorning':0x0,'posYafternoon':0x0,'posYnight':0x0,'visibleNight':0x0,'visibleAfternoon':0x0,'visibleMorning':0x0,'drawTransDay':function(){
var _0x281fd1=ig['system']['context'];
_0x281fd1['save'](),_0x281fd1['globalAlpha']=this['visibleNight'],_0x281fd1['translate'](0x0,this['posYnight']),this['night']['draw'](0x0,this['pos']['y']),_0x281fd1['restore']();
for(var _0x1d936c=0x1;
_0x1d936c<=this['nRepeat'];
_0x1d936c++)_0x281fd1['save'](),_0x281fd1['globalAlpha']=this['visibleNight'],_0x281fd1['translate'](this['night']['width']*_0x1d936c,this['posYnight']),this['night']['draw'](0x0,this['pos']['y']),_0x281fd1['restore']();
_0x281fd1['save'](),_0x281fd1['globalAlpha']=this['visibleAfternoon'],_0x281fd1['translate'](0x0,this['posYafternoon']),this['afternoon']['draw'](0x0,this['pos']['y']),_0x281fd1['restore']();
for(_0x1d936c=0x1;
_0x1d936c<=this['nRepeat'];
_0x1d936c++)_0x281fd1['save'](),_0x281fd1['globalAlpha']=this['visibleAfternoon'],_0x281fd1['translate'](this['afternoon']['width']*_0x1d936c,this['posYafternoon']),this['afternoon']['draw'](0x0,this['pos']['y']),_0x281fd1['restore']();
_0x281fd1['save'](),_0x281fd1['globalAlpha']=this['visibleMorning'],_0x281fd1['translate'](0x0,this['posYmorning']),this['morning']['draw'](0x0,this['pos']['y']),_0x281fd1['restore']();
for(_0x1d936c=0x1;
_0x1d936c<=this['nRepeat'];
_0x1d936c++)_0x281fd1['save'](),_0x281fd1['globalAlpha']=this['visibleMorning'],_0x281fd1['translate'](this['morning']['width']*_0x1d936c,this['posYmorning']),this['morning']['draw'](0x0,this['pos']['y']),_0x281fd1['restore']();

},'targetCamY':0x0,'isMoveY':!0x1,'setTarget':!0x0,'isScrollUp':!0x1,'directY':0x5,'moveY':function(){
this['setTarget']&&(this['targetCamY']+=0x91,ig['game']['gameoverHeight']=this['targetCamY'],this['setTarget']=!0x1),this['isScrollUp']&&(this['directY']=ig['game']['speedUp']),this['pos']['y']+=this['directY'],this['isScrollUp']?0x0>this['pos']['y']&&(this['pos']['y']=0x0,this['isMoveY']=!0x1,ig['game']['showResult']=!0x0):this['pos']['y']>=this['targetCamY']&&(this['pos']['y']=this['targetCamY'],this['isMoveY']=!0x1);

},'nRepeat':0x1,'startXLeft':0x0,'update':function(){
this['parent'](),this['checkWidth'](),0.5*this['widthLR']>this['image']['width']*this['nRepeat']&&(this['nRepeat']+=0x1),this['startXLeft']=0.5*this['widthLR']%this['image']['width'],this['isMoveY']&&this['moveY']();

},'widthLR':0x0,'checkWidth':function(){
this['currentWidthWindow']=Math['floor'](ig['system']['width']),this['widthLR']=this['currentWidthWindow']-this['image']['width'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.screens.settings')['requires']('impact.entity')['defines'](function(){
WindowSettings=ig['Entity']['extend']({
'zIndex':0x270f,'startX':0x0,'startY':0x0,'alphaTitle':0x1,'factorY':-0x1f4,'coinFactor':0x1,'enemyCounter':0x0,'bestCoinFactor':0x1,'image':new ig['Image']('media/graphics/game/ui/icons-window/panel.png'),'arrayImage':{
'buttonHome':new ig['Image']('media/graphics/game/ui/icons-window/btn-home.png'),'buttonReplay':new ig['Image']('media/graphics/game/ui/icons-window/btn-replay.png'),'buttonStart':new ig['Image']('media/graphics/game/ui/icons-window/button-start.png'),'buttonClose':new ig['Image']('media/graphics/game/ui/button-close.png'),'volumeOn':new ig['Image']('media/graphics/game/ui/icons-window/volume-on.png'),'volumeOff':new ig['Image']('media/graphics/game/ui/icons-window/volume-off.png'),'musicOn':new ig['Image']('media/graphics/game/ui/icons-window/music-on.png'),'musicOff':new ig['Image']('media/graphics/game/ui/icons-window/music-off.png')
},'title':_STRINGS['Game']['Settings'],'startX':0x0,'startY':0x0,'control':null,'isSimple':!0x1,'init':function(_0xccbd9e,_0x2852d5,_0x139d35){
this['parent'](_0xccbd9e,_0x2852d5,_0x139d35),this['tween']({
'alphaTitle':0x0
},0x1,{
'loop':ig['Tween']['Loop']['Reverse']
})['start'](),this['tween']({
'factorY':0x0
},0x1,{
'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['control']=_0x139d35['control'],this['startX']=0.5*(ig['system']['width']-this['image']['width']),this['startY']=0.5*(ig['system']['height']-this['image']['height'])+0x1e,this['buttonBGM']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'cbClicked':this['bgmClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#FFFFFF','isPauseButton':!0x0
}),this['buttonBGM']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['musicOn']['width'])+0xc8,this['buttonSFX']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'cbClicked':this['sfxClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#FFFFFF','isPauseButton':!0x0
}),this['buttonSFX']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['volumeOn']['width'])-0xc8,this['isSimple']?(this['buttonHome']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonHome'],'isPauseButton':!0x0,'cbClicked':this['homeClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#041738'
}),this['buttonHome']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonHome']['width'])):(this['buttonHome']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonHome'],'isPauseButton':!0x0,'cbClicked':this['homeClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#041738'
}),this['buttonHome']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonHome']['width'])-0xfa,this['buttonReplay']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonReplay'],'isPauseButton':!0x0,'cbClicked':this['replayClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#041738'
}),this['buttonReplay']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonReplay']['width']),this['buttonStart']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonStart'],'isPauseButton':!0x0,'cbClicked':this['playClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#041738'
}),this['buttonStart']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonStart']['width'])+0xfa),ig['game']['sortEntitiesDeferred'](),'muted'==ig['game']['load']('bgmVolume')?(this['titleBGM']=_STRINGS['Game']['BGMOFF'],this['buttonBGM']['target']=this['arrayImage']['musicOff'],ig['game']['save']('bgmVolume','muted')):(this['titleBGM']=_STRINGS['Game']['BGMON'],this['buttonBGM']['target']=this['arrayImage']['musicOn'],ig['game']['save']('bgmVolume','unmuted')),'muted'==ig['game']['load']('sfxVolume')?(this['titleSFX']=_STRINGS['Game']['SFXOFF'],this['buttonSFX']['target']=this['arrayImage']['volumeOff'],ig['game']['save']('sfxVolume','muted')):(this['titleSFX']=_STRINGS['Game']['SFXON'],this['buttonSFX']['target']=this['arrayImage']['volumeOn'],ig['game']['save']('sfxVolume','unmuted'));

},'clickedRed':function(){

},'clickedBlue':function(){

},'clickedPink':function(){

},'clickedGreen':function(){

},'clickedYellow':function(){

},'titleBGM':null,'bgmClicked':function(){
console['log']('bgm\x20clicked'),'BGM\x20ON'==this['titleBGM']?(this['titleBGM']=_STRINGS['Game']['BGMOFF'],this['buttonBGM']['target']=this['arrayImage']['musicOff'],ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('bgmVolume','muted')):(this['titleBGM']=_STRINGS['Game']['BGMON'],this['buttonBGM']['target']=this['arrayImage']['musicOn'],ig['soundHandler']['bgmPlayer']['volume'](0.25),ig['game']['save']('bgmVolume','unmuted'));

},'titleSFX':null,'sfxClicked':function(){
console['log']('sfx\x20clicked'),'SFX\x20ON'==this['titleSFX']?(this['titleSFX']=_STRINGS['Game']['SFXOFF'],this['buttonSFX']['target']=this['arrayImage']['volumeOff'],ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('sfxVolume','muted')):(this['titleSFX']=_STRINGS['Game']['SFXON'],this['buttonSFX']['target']=this['arrayImage']['volumeOn'],ig['soundHandler']['sfxPlayer']['volume'](0.15),ig['game']['save']('sfxVolume','unmuted'));

},'closeClicked':function(){
window['setTimeout'](function(){
this['killAll'](),this['kill']();

}['bind'](this),0xc8);

},'homeClicked':function(){
window['setTimeout'](function(){
this['killAll'](),ig['game']['isPaused']=!0x1,this['isSimple']||ig['game']['director']['loadLevel'](0x1);

}['bind'](this),0xc8);

},'playClicked':function(){
window['setTimeout'](function(){
this['killAll'](),ig['game']['state']='run',ig['game']['isPaused']=!0x1;

}['bind'](this),0xc8);

},'replayClicked':function(){
window['setTimeout'](function(){
ig['game']['isPaused']=!0x1,this['killAll'](),ig['game']['director']['reloadLevel'](0x2);

}['bind'](this),0xc8);

},'killAll':function(){
this['buttonStart']&&this['buttonStart']['kill'](),this['buttonReplay']&&this['buttonReplay']['kill'](),this['buttonHome']&&this['buttonHome']['kill'](),this['buttonBGM']&&this['buttonBGM']['kill'](),this['buttonSFX']&&this['buttonSFX']['kill'](),this['kill']();

},'draw':function(){
this['parent'](),this['buttonHome']&&(this['buttonHome']['pos']['y']=this['startY']+0x366+this['factorY']),this['buttonHome']&&(this['buttonHome']['pos']['x']=this['isSimple']?0.5*(ig['system']['width']-this['arrayImage']['buttonHome']['width']):0.5*(ig['system']['width']-this['arrayImage']['buttonHome']['width'])-0xfa),this['buttonReplay']&&(this['buttonReplay']['pos']['y']=this['startY']+0x366+this['factorY']),this['buttonReplay']&&(this['buttonReplay']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonReplay']['width'])),this['buttonStart']&&(this['buttonStart']['pos']['y']=this['startY']+0x366+this['factorY']),this['buttonStart']&&(this['buttonStart']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonStart']['width'])+0xfa),this['buttonBGM']['pos']['y']=this['startY']+0x190+this['factorY'],this['buttonBGM']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['musicOn']['width'])+0xc8,this['buttonSFX']['pos']['y']=this['startY']+0x190+this['factorY'],this['buttonSFX']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['volumeOn']['width'])-0xc8,this['drawCover'](),this['drawBG'](),this['drawText'](),this['drawNote']();

},'drawCover':function(){
var _0x5bfcbe=ig['system']['context'];
_0x5bfcbe['save'](),_0x5bfcbe['fillStyle']='#000000',_0x5bfcbe['globalAlpha']=0.7,_0x5bfcbe['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x5bfcbe['restore']();

},'drawBG':function(){
var _0x52d608=ig['system']['context'];
_0x52d608['save'](),_0x52d608['translate'](this['startX'],this['startY']+this['factorY']),this['image']['draw'](0x0,0x0),_0x52d608['restore']();

},'drawText':function(){
var _0x26ee42=ig['system']['context'];
_0x26ee42['save'](),_0x26ee42['translate'](0.5*ig['system']['width'],this['startY']+0x8c+this['factorY']),_0x26ee42['fillStyle']='#FFFFFF',_0x26ee42['font']='110px\x20blacklives',_0x26ee42['textAlign']='center',_0x26ee42['fillText'](this['title'],0x0,0x0),_0x26ee42['restore']();

},'update':function(){
this['parent'](),this['startX']=0.5*(ig['system']['width']-this['image']['width']),this['startY']=0.5*(ig['system']['height']-this['image']['height'])+0x1e;

},'drawNote':function(){
var _0x52b5db=ig['system']['context'];
_0x52b5db['save'](),_0x52b5db['translate'](this['startX'],this['startY']+this['factorY']),_0x52b5db['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.home-control')['requires']('impact.entity','game.entities.screens.background','game.entities.screens.settings','game.entities.buttons.button','game.entities.pointer','game.entities.pointer-selector')['defines'](function(){
HomeControl=ig['Entity']['extend']({
'arrayImage':{
'title':new ig['Image']('media/graphics/stack/menu/game-title.png'),'imageMoreGames':new ig['Image']('media/graphics/stack/menu/menu-more-games.png'),'imageStart':new ig['Image']('media/graphics/stack/menu/menu-play.png')
},'titlePosY':-0x5dc,'buttonPosY':0x5dc,'currentWidthWindow':0x0,'currentHeightWindow':0x0,'init':function(_0x55fe85,_0x3bddc0,_0x1e4456){
this['parent'](_0x55fe85,_0x3bddc0,_0x1e4456),this['tween']({
'titlePosY':-0xc8,'buttonPosY':0xfa
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseInOut']
})['start'](),this['initXYWindow'](),this['loadButton'](),this['bg']=ig['game']['spawnEntity'](Background,0x0,0x0),ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32);

},'initXYWindow':function(){
this['currentWidthWindow']=Math['floor'](ig['system']['width']),this['currentHeightWindow']=Math['floor'](ig['system']['height']);

},'loadButton':function(){
var _0x1e2291=0.5*(ig['system']['width']-this['arrayImage']['imageStart']['width']),_0x28687d=ig['system']['height']-0x29e;
this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButton,0x32,ig['system']['height']-0x64,{
'image':this['arrayImage']['imageMoreGames'],'title':'','cbClicked':this['moreClicked']['bind'](this),'zIndex':this['zIndex']+0xc8,'isPauseButton':!0x1,'scaleTotal':0x1
}),this['buttonStart']=ig['game']['spawnEntity'](EntityButton,_0x1e2291,_0x28687d,{
'image':this['arrayImage']['imageStart'],'title':'','titleY':0x14,'cbClicked':this['startClicked']['bind'](this),'zIndex':this['zIndex']+0xc8,'isPauseButton':!0x1,'scaleTotal':0x1
});

},'startClicked':function(){
window['setTimeout'](function(){
ig['game']['director']['loadLevel'](0x2);

}['bind'](this),0xc8);

},'moreClicked':function(){
window['setTimeout'](function(){
window['open'](_SETTINGS['MoreGames']['Link'],'_blank')['focus']();

}['bind'](this),0xc8);

},'draw':function(){
this['parent']();
var _0xe98e39=ig['system']['context'];
_0xe98e39['save'](),_0xe98e39['translate'](0.5*ig['system']['width']-0x64,this['titlePosY']),this['arrayImage']['title']['draw'](0.5*-this['arrayImage']['title']['width']+0x64,0x0),_0xe98e39['restore']();

},'update':function(){
this['parent'](),this['checkResize'](),this['responsiveButton']();

},'checkResize':function(){
var _0x34a1e0=0.5*(ig['system']['width']-this['arrayImage']['imageStart']['width']),_0x2e5db8=ig['system']['height']-0x29e;
ig['system']['width']>ig['system']['height']?(this['buttonStart']['pos']['x']=_0x34a1e0,this['buttonStart']['pos']['y']=_0x2e5db8):(this['buttonStart']['pos']['x']=_0x34a1e0,this['buttonStart']['pos']['y']=0.5*ig['system']['height']);

},'responsiveButton':function(){
var _0x1b2893=ig['system']['height']-0x64;
this['buttonMoreGames']['pos']['x']=0x32,this['buttonMoreGames']['pos']['y']=_0x1b2893;

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.home')['requires']('impact.image','game.entities.controls.home-control')['defines'](function(){
Home={
'entities':[{
'type':'HomeControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.screens.result')['requires']('impact.entity')['defines'](function(){
WindowResult=ig['Entity']['extend']({
'zIndex':0x2540be3ff,'startX':0x0,'startY':0x0,'alphaTitle':0x1,'factorY':-0x1f4,'coinCurrent':0x0,'bestCurrent':0x0,'bestTarget':0x0,'image':new ig['Image']('media/graphics/stack/popup-gameover.png'),'arrayImage':{
'buttonReplay':new ig['Image']('media/graphics/stack/GUI/button-redo.png'),'buttonHome':new ig['Image']('media/graphics/stack/GUI/button-home.png')
},'title':_STRINGS['Game']['GameOver'],'startX':0x0,'startY':0x0,'control':null,'init':function(_0x343ff,_0x217c07,_0x409ae7){
this['parent'](_0x343ff,_0x217c07,_0x409ae7),this['tween']({
'alphaTitle':0x0
},0x1,{
'loop':ig['Tween']['Loop']['Reverse']
})['start'](),this['tween']({
'factorY':0x0
},0.25,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start'](),ig['game']['load']('bt')?this['bestTarget']=this['coinTarget']>ig['game']['load']('bt')?this['coinTarget']:ig['game']['load']('bt'):(this['bestTarget']=this['coinTarget'],ig['game']['save']('bt',this['coinTarget'])),ig['game']['load']('bt')<this['coinTarget']&&ig['game']['save']('bt',this['coinTarget']),this['coinFactor']=this['coinTarget']/0x3c,this['bestFactor']=this['bestTarget']/0x3c,this['control']=_0x409ae7['control'],this['startX']=0.5*(ig['system']['width']-this['image']['width']),this['startY']=0.5*(ig['system']['height']-this['image']['height'])+0x1e,this['buttonHome']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonHome'],'cbClicked':this['homeClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#041738','isPauseButton':!0x0,'isSingleClick':!0x0
}),this['buttonHome']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonHome']['width'])-0x96,this['buttonReplay']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonReplay'],'cbClicked':this['replayClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'titleColor':'#041738','isPauseButton':!0x0,'isSingleClick':!0x0
}),this['buttonReplay']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonReplay']['width'])+0x96,ig['game']['sortEntitiesDeferred']();

},'clickedRed':function(){

},'clickedBlue':function(){

},'clickedPink':function(){

},'clickedGreen':function(){

},'clickedYellow':function(){

},'closeClicked':function(){
window['setTimeout'](function(){
this['killAll'](),this['kill']();

}['bind'](this),0xc8);

},'homeClicked':function(){
window['setTimeout'](function(){
this['killAll'](),ig['game']['currentHeart']=0x3,ig['game']['currentHeartEmpty']=0x0,ig['game']['state']='',ig['game']['showResult']=!0x1,ig['game']['isPaused']=!0x1,ig['game']['durationGamePlay']=0x3c,ig['game']['director']['loadLevel'](0x1);

}['bind'](this),0xc8);

},'killAll':function(){
this['buttonHome']&&this['buttonHome']['kill'](),this['buttonReplay']&&this['buttonReplay']['kill']();

},'replayClicked':function(){
window['setTimeout'](function(){
this['killAll'](),ig['game']['coinCounter']=0x0,ig['game']['currentHeart']=0x3,ig['game']['currentHeartEmpty']=0x0,ig['game']['state']='',ig['game']['showResult']=!0x1,ig['game']['isPaused']=!0x1,ig['game']['durationGamePlay']=0x3c,ig['game']['director']['reloadLevel']();

}['bind'](this),0xc8);

},'draw':function(){
this['parent'](),this['buttonHome']['pos']['y']=0.5*(ig['system']['height']-this['image']['height'])+0x30c+this['factorY'],this['buttonReplay']['pos']['y']=0.5*(ig['system']['height']-this['image']['height'])+0x30c+this['factorY'],this['drawCover'](),this['drawBG'](),this['drawText'](),this['drawNote']();

},'drawCover':function(){
var _0x9e5f13=ig['system']['context'];
_0x9e5f13['save'](),_0x9e5f13['fillStyle']='#000000',_0x9e5f13['globalAlpha']=0.7,_0x9e5f13['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x9e5f13['restore']();

},'drawBG':function(){
var _0x299a04=ig['system']['context'];
_0x299a04['save'](),_0x299a04['translate'](0.5*(ig['system']['width']-this['image']['width']),0.5*(ig['system']['height']-this['image']['height'])+0x1e+this['factorY']),this['image']['draw'](0x0,0x0),_0x299a04['restore']();

},'drawText':function(){
var _0x216f85=ig['system']['context'];
_0x216f85['save'](),_0x216f85['translate'](0.5*ig['system']['width'],0.5*(ig['system']['height']-this['image']['height'])+0xc8+this['factorY']),_0x216f85['fillStyle']='#F47820',_0x216f85['font']='110px\x20blacklives',_0x216f85['textAlign']='center',_0x216f85['fillText'](this['title'],0x0,0x0),_0x216f85['restore']();

},'update':function(){
this['parent'](),this['buttonReplay']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonReplay']['width'])+0x96,this['buttonHome']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonHome']['width'])-0x96,this['coinCurrent']<this['coinTarget']&&(this['coinCurrent']+=this['coinFactor'],this['coinCurrent']>this['coinTarget']&&(this['coinCurrent']=this['coinTarget'])),this['bestCurrent']<this['bestTarget']&&(this['bestCurrent']+=this['bestFactor'],this['bestCurrent']>this['bestTarget']&&(this['bestCurrent']=this['bestTarget']));

},'drawNote':function(){
var _0x112686=ig['system']['context'];
_0x112686['save'](),_0x112686['translate'](0.5*ig['system']['width'],0.5*(ig['system']['height']-this['image']['height'])+0x1e+this['factorY']),_0x112686['font']='900\x2070px\x20Arial',_0x112686['textAlign']='center',_0x112686['fillStyle']='#fff',_0x112686['fillText'](_STRINGS['Game']['Score'],0x0,0x140),_0x112686['textAlign']='center',_0x112686['fillStyle']='#FFF200',_0x112686['fillText'](Math['ceil'](this['coinCurrent']),0x0,0x195),_0x112686['textAlign']='center',_0x112686['fillStyle']='#FFF',_0x112686['fillText'](_STRINGS['Game']['Best'],0x0,0x212),_0x112686['textAlign']='center',_0x112686['fillStyle']='#FFF200',_0x112686['fillText'](Math['ceil'](this['bestCurrent']),0x0,0x267),_0x112686['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.item-stack')['requires']('impact.entity')['defines'](function(){
ItemStack=ig['Entity']['extend']({
'zIndex':0x9,'InitImage':[{
'image':new ig['Image']('media/graphics/stack/floors/panel1-603.png')
}],'arrayImageNextSlider':[{
's603':new ig['Image']('media/graphics/stack/floors/panel1-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel1-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel1-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel1-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel1-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel1-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel1-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel2-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel2-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel2-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel2-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel2-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel2-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel2-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel3-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel3-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel3-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel3-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel3-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel3-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel3-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel4-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel4-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel4-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel4-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel4-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel4-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel4-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel5-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel5-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel5-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel5-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel5-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel5-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel5-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel6-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel6-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel6-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel6-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel6-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel6-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel6-53.png')
}],'init':function(_0x1bf4ad,_0x2cf33b,_0x1323ea){
this['parent'](_0x1bf4ad,_0x2cf33b,_0x1323ea),this['initValue']();

},'gameover':!0x1,'initValue':function(){
this['initPosY']=this['pos']['y'],this['originX']=this['pos']['x'],0x258<this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s603']:0x1f4<this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s503']:0x190<this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s403']:0x12c<this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s303']:0xc8<this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s203']:0x64<this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s103']:0x32<this['widthSlider']||0xf<=this['widthSlider']?this['item']=this['arrayImageNextSlider'][this['numberItem']]['s53']:this['gameover']=!0x0,this['startClipX']=this['widthCutter'];

},'isCutting':!0x1,'draw':function(){
this['parent']();
if(!this['gameover']){
var _0x103355=this['widthSlider']/this['item']['width'];
this['isCutting']?0x1==_0x103355?this['drawCutImage']():(this['drawCutScaling'](this['item']),this['isScale']=!0x0):this['drawNormalItem'](),_0x103355=ig['system']['context'],_0x103355['save'](),_0x103355['globalAlpha']=ig['game']['hidden'],_0x103355['fillStyle']='#ff0000',_0x103355['beginPath'](),_0x103355['arc'](this['pos']['x'],this['pos']['y'],0x32,0x0,0x2*Math['PI'],!0x0),_0x103355['closePath'](),_0x103355['fill'](),_0x103355['restore']();

}
},'isLeftCut':!0x1,'resize':!0x1,'isScale':!0x1,'isVisible':0x0,'drawCutScaling':function(_0x1af621){
var _0x2fbcff=ig['system']['context'],_0x1a022d=(this['widthSlider']-Math['abs'](this['startClipX']))/_0x1af621['width'];
_0x2fbcff['save'](),_0x2fbcff['globalAlpha']=this['isVisible'],_0x2fbcff['translate'](this['pos']['x']-0.5*_0x1af621['width'],this['pos']['y']-0.5*_0x1af621['height']),_0x2fbcff['scale'](_0x1a022d,0x1),_0x1af621['draw'](0x0,0x0),_0x2fbcff['restore'](),this['isLeftCut']&&!this['resize']&&(this['pos']['x']=this['target']+0.5*_0x1af621['width']);

},'drawNormalItem':function(){
var _0x435df3=ig['system']['context'],_0x2c1eba=this['widthSlider']/this['item']['width'];
_0x435df3['save'](),_0x435df3['globalAlpha']=this['isVisible'],_0x435df3['translate'](this['pos']['x']-0.5*this['item']['width'],this['pos']['y']-0.5*this['item']['height']),_0x435df3['scale'](_0x2c1eba,0x1),this['item']['draw'](0x0,0x0),_0x435df3['restore']();

},'drawCutImage':function(){
var _0x22979a=ig['system']['context'];
_0x22979a['save'](),_0x22979a['globalAlpha']=this['isVisible'],_0x22979a['translate'](this['pos']['x']-0.5*this['item']['width'],this['pos']['y']-0.5*this['item']['height']);
var _0xc689e3=this['item']['width'],_0x2811d2=this['item']['height'];
_0x22979a['drawImage'](this['item']['data'],this['startClipX'],0x0,_0xc689e3,_0x2811d2,0x0,0x0,_0xc689e3,_0x2811d2),_0x22979a['restore']();

},'startClipX':0x0,'targetResponsive':0x0,'widthAfterCutting':0x0,'cutPanel':function(_0x270bd6,_0x51ead5){
this['target']=_0x51ead5,this['start']=_0x270bd6,this['startClipX']=_0x270bd6-_0x51ead5,this['widthAfterCutting']=this['widthSlider']-Math['abs'](this['startClipX']),this['deltaS']=this['target']+0.5*this['item']['width']-this['targetResponsive'],this['isCutting']=!0x0;

},'directX':0x5,'posBaseMain':0x0,'distance':0x0,'basePosX':0x0,'move':function(){
this['distance']+=this['directX'],this['pos']['x']=this['originX']+this['distance'],this['pos']['x']>this['posBaseMain']+0x258?this['directX']*=-0x1:this['pos']['x']<this['posBaseMain']-0x258&&(this['directX']*=-0x1);

},'isMoveActive':!0x0,'targetCamY':0x0,'isMoveY':!0x1,'setTarget':!0x0,'initPosY':0x0,'isScrollUp':!0x1,'directY':0x5,'moveY':function(){
this['setTarget']&&(this['targetCamY']+=0x91,this['setTarget']=!0x1),this['isScrollUp']&&(this['directY']=ig['game']['speedUp']),this['pos']['y']+=this['directY'],this['isScrollUp']?this['pos']['y']<this['initPosY']-0x91*this['counter']&&(this['pos']['y']=this['initPosY']-0x91*this['counter'],this['isMoveY']=!0x1):this['pos']['y']>=this['initPosY']+this['targetCamY']&&(this['pos']['y']=this['initPosY']+this['targetCamY'],this['isMoveY']=!0x1);

},'deltaS':0x0,'targetResponsive':0x0,'update':function(){
this['parent'](),this['delayShow'](),this['gameover']||(this['isMoveActive']&&''==ig['game']['state']&&this['move'](),this['isMoveY']&&this['moveY']());

},'delay':0.5,'delayShow':function(){
this['delay']-=ig['system']['tick'],0x0>=this['delay']&&(this['isVisible']=0x1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.cloud')['requires']('impact.entity')['defines'](function(){
Cloud=ig['Entity']['extend']({
'zIndex':0x7,'arrayImageCloud':[new ig['Image']('media/graphics/stack/cloud1.png'),new ig['Image']('media/graphics/stack/cloud2.png'),new ig['Image']('media/graphics/stack/cloud3.png')],'init':function(_0x2b2d21,_0x1c1a4f,_0x2dc942){
this['parent'](_0x2b2d21,_0x1c1a4f,_0x2dc942),this['initValue'](),this['loadImageCloud']();

},'initValue':function(){
this['initPosY']=this['pos']['y'];

},'loadImageCloud':function(){
this['cloud']=this['arrayImageCloud'][this['numberCloud']];

},'draw':function(){
this['parent'](),this['drawCloud']();

},'drawCloud':function(){
var _0x2afeb7=ig['system']['context'];
_0x2afeb7['save'](),_0x2afeb7['translate'](this['pos']['x'],this['pos']['y']),this['cloud']['draw'](0x0,0x0),_0x2afeb7['restore']();

},'targetCamY':0x0,'isMoveY':!0x1,'setTarget':!0x0,'initPosY':0x0,'directY':0x5,'moveY':function(){
this['setTarget']&&(this['targetCamY']+=0x91,this['setTarget']=!0x1),this['pos']['y']+=this['directY'],this['pos']['y']>=this['initPosY']+this['targetCamY']&&(this['pos']['y']=this['initPosY']+this['targetCamY'],this['isMoveY']=!0x1);

},'moveX':function(){
this['pos']['x']--,this['pos']['x']<-this['arrayImageCloud'][0x0]['width']&&this['kill']();

},'update':function(){
this['parent'](),this['moveX'](),this['isMoveY']&&this['moveY']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.base-building')['requires']('impact.entity')['defines'](function(){
Base=ig['Entity']['extend']({
'zIndex':0xa,'base':new ig['Image']('media/graphics/stack/base-building-size.png'),'init':function(_0x534d88,_0x1a4492,_0x4367eb){
this['parent'](_0x534d88,_0x1a4492,_0x4367eb),this['initValue']();

},'initValue':function(){
this['initPosY']=this['pos']['y'];

},'factor':{
'x':0x0,'y':0x0
},'draw':function(){
this['parent']();
var _0x3336cb=ig['system']['context'];
_0x3336cb['save'](),_0x3336cb['translate'](this['pos']['x']-0.5*this['base']['width'],this['pos']['y']-0.5*this['base']['height']),this['base']['draw'](0x0,0x0),_0x3336cb['restore'](),_0x3336cb['save'](),_0x3336cb['beginPath'](),_0x3336cb['globalAlpha']=ig['game']['hidden'],_0x3336cb['fillStyle']='#ff0000',_0x3336cb['arc'](this['pos']['x'],this['pos']['y'],0x32,0x0,0x2*Math['PI']),_0x3336cb['fill'](),_0x3336cb['restore']();

},'targetCamY':0x0,'isMoveY':!0x1,'setTarget':!0x0,'initPosY':0x0,'isScrollUp':!0x1,'directY':0x5,'moveY':function(){
this['setTarget']&&(this['targetCamY']+=0x91,this['setTarget']=!0x1),this['isScrollUp']&&(this['directY']=ig['game']['speedUp']),this['pos']['y']+=this['directY'],this['isScrollUp']?this['pos']['y']<this['initPosY']&&(this['pos']['y']=this['initPosY'],this['isMoveY']=!0x1):this['pos']['y']>=this['initPosY']+this['targetCamY']&&(this['pos']['y']=this['initPosY']+this['targetCamY'],this['isMoveY']=!0x1);

},'update':function(){
this['parent'](),this['isMoveY']&&this['moveY']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.effects.falling-piece')['requires']('impact.entity')['defines'](function(){
FallingPiece=ig['Entity']['extend']({
'zIndex':0x1869f,'arrayImageItemStack':[{
's603':new ig['Image']('media/graphics/stack/floors/panel1-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel1-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel1-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel1-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel1-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel1-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel1-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel2-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel2-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel2-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel2-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel2-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel2-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel2-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel3-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel3-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel3-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel3-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel3-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel3-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel3-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel4-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel4-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel4-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel4-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel4-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel4-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel4-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel5-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel5-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel5-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel5-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel5-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel5-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel5-53.png')
},{
's603':new ig['Image']('media/graphics/stack/floors/panel6-603.png'),'s503':new ig['Image']('media/graphics/stack/floors/panel6-503.png'),'s403':new ig['Image']('media/graphics/stack/floors/panel6-403.png'),'s303':new ig['Image']('media/graphics/stack/floors/panel6-303.png'),'s203':new ig['Image']('media/graphics/stack/floors/panel6-202.png'),'s103':new ig['Image']('media/graphics/stack/floors/panel6-103.png'),'s53':new ig['Image']('media/graphics/stack/floors/panel6-53.png')
}],'init':function(_0x21c75c,_0x5b1b39,_0x4ed3f2){
this['parent'](_0x21c75c,_0x5b1b39,_0x4ed3f2),this['loadImageProperly']();

},'loadImageProperly':function(){
this['piece']=0x258<this['widthCutter']?this['arrayImageItemStack'][this['numberItem']]['s603']:0x1f4<this['widthCutter']?this['arrayImageItemStack'][this['numberItem']]['s503']:0x190<this['widthCutter']?this['arrayImageItemStack'][this['numberItem']]['s403']:0x12c<this['widthCutter']?this['arrayImageItemStack'][this['numberItem']]['s303']:0xc8<this['widthCutter']?this['arrayImageItemStack'][this['numberItem']]['s203']:0x64<this['widthCutter']?this['arrayImageItemStack'][this['numberItem']]['s103']:this['arrayImageItemStack'][this['numberItem']]['s53'];

},'draw':function(){
this['parent']();
var _0x2cc2d3=ig['system']['context'],_0x492812=this['widthCutter']/this['piece']['width'];
_0x2cc2d3['save'](),_0x2cc2d3['translate'](this['pos']['x']-0.5*this['piece']['width'],this['pos']['y']-0.5*this['piece']['height']),_0x2cc2d3['scale'](_0x492812,0x1),this['piece']['draw'](0x0,0x0),_0x2cc2d3['restore'](),_0x2cc2d3['save'](),_0x2cc2d3['globalAlpha']=ig['game']['hidden'],_0x2cc2d3['fillStyle']='#ff0000',_0x2cc2d3['beginPath'](),_0x2cc2d3['arc'](this['pos']['x'],this['pos']['y'],0x32,0x0,0x2*Math['PI'],!0x0),_0x2cc2d3['closePath'](),_0x2cc2d3['fill'](),_0x2cc2d3['restore']();

},'limitHeightKill':0x0,'setHeight':!0x0,'speed':0xa,'move':function(){
this['limitHeightKill']=ig['system']['height'],'gameover'==ig['game']['state']&&(this['setHeight']&&(this['limitHeightKill']+=ig['game']['gameoverHeight']),this['setHeight']=!0x1,this['speed']=0xf),this['pos']['y']+=this['speed'],this['pos']['y']>this['limitHeightKill']&&this['kill']();

},'update':function(){
this['parent'](),this['move']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.effects.text-spirit')['requires']('impact.entity')['defines'](function(){
TextSpirit=ig['Entity']['extend']({
'zIndex':0xf423f,'scalaEffect':0x0,'init':function(_0x43372b,_0x2d9ac0,_0x51cb34){
this['parent'](_0x43372b,_0x2d9ac0,_0x51cb34),this['tween']({
'scalaEffect':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseOut'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start'](),this['initPosY']=this['pos']['y'];

},'draw':function(){
this['parent']();
var _0x983ee4=ig['system']['context'];
_0x983ee4['save'](),_0x983ee4['beginPath'](),_0x983ee4['globalAlpha']=0.5,_0x983ee4['fillStyle']='#000',_0x983ee4['font']=0x64*this['scalaEffect']+'px\x20blacklives',_0x983ee4['textAlign']='center',_0x983ee4['lineWidth']=0x7,_0x983ee4['fillText'](this['greeting'],this['pos']['x']+0x5,this['pos']['y']+0x5),_0x983ee4['globalAlpha']=0x1,_0x983ee4['fillStyle']='#fff',_0x983ee4['fillText'](this['greeting'],this['pos']['x'],this['pos']['y']),_0x983ee4['fill'](),_0x983ee4['restore']();

},'targetCamY':0x0,'isMoveY':!0x1,'setTarget':!0x0,'initPosY':0x0,'moveY':function(){
this['setTarget']&&(this['targetCamY']=0x91,this['setTarget']=!0x1),this['pos']['y']+=0x5,this['pos']['y']>=this['initPosY']+this['targetCamY']&&(this['pos']['y']=this['initPosY']+this['targetCamY'],this['isMoveY']=!0x1);

},'update':function(){
this['parent'](),this['isMoveY']&&this['moveY']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.effects.checkpoint')['requires']('impact.entity')['defines'](function(){
CheckPoint=ig['Entity']['extend']({
'zIndex':0xf423f,'scalaEffect':0x0,'arrayImage':{
'checkpoint':new ig['Image']('media/graphics/stack/checkpoint-edit.png'),'checkpointFire':new ig['Image']('media/graphics/stack/checkpoint-fire.png'),'checkpointBrazier':new ig['Image']('media/graphics/stack/checkpoint-brazier-edit.png')
},'init':function(_0x19cf99,_0x43f53d,_0x32d086){
this['parent'](_0x19cf99,_0x43f53d,_0x32d086),this['tween']({
'scalaEffect':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['initPosY']=this['pos']['y'],this['initPosX']=this['pos']['x'];

},'draw':function(){
this['parent']();
var _0x24eb58=ig['system']['context'];
_0x24eb58['save'](),_0x24eb58['translate'](this['pos']['x']-0.5*this['arrayImage']['checkpointFire']['width'],this['pos']['y']-0.5*this['arrayImage']['checkpointFire']['height']),this['arrayImage']['checkpointFire']['draw'](0x0,0x0),_0x24eb58['restore'](),_0x24eb58['save'](),_0x24eb58['translate'](this['pos']['x'],this['pos']['y']),this['arrayImage']['checkpointBrazier']['draw'](0.5*-this['arrayImage']['checkpointBrazier']['width']+0.5*this['widthSlider']+0.5*this['arrayImage']['checkpointBrazier']['width']-0xf,0.5*-this['arrayImage']['checkpointBrazier']['height']+49.5),_0x24eb58['restore'](),_0x24eb58['save'](),_0x24eb58['translate'](this['pos']['x']-0.5*this['arrayImage']['checkpoint']['width'],this['pos']['y']-0.5*this['arrayImage']['checkpoint']['height']),this['arrayImage']['checkpoint']['draw'](-0.5*this['widthSlider']-0.5*this['arrayImage']['checkpoint']['width']+0x19,49.5),_0x24eb58['restore'](),_0x24eb58['save'](),_0x24eb58['beginPath'](),_0x24eb58['globalAlpha']=ig['game']['hidden'],_0x24eb58['fillStyle']='#ff0000',_0x24eb58['arc'](this['pos']['x'],this['pos']['y'],0x32,0x0,0x2*Math['PI']),_0x24eb58['fill'](),_0x24eb58['restore']();

},'targetCamY':0x0,'isMoveY':!0x1,'setTarget':!0x0,'initPosY':0x0,'isScrollUp':!0x1,'directY':0x5,'moveY':function(){
this['setTarget']&&(this['targetCamY']+=0x91,this['setTarget']=!0x1),this['isScrollUp']&&(this['directY']=ig['game']['speedUp']),this['pos']['y']+=this['directY'],this['isScrollUp']?this['pos']['y']<this['initPosY']-0x91*this['counter']&&(this['pos']['y']=this['initPosY']-0x91*this['counter'],this['isMoveY']=!0x1):this['pos']['y']>=this['initPosY']+this['targetCamY']&&(this['pos']['y']=this['initPosY']+this['targetCamY'],this['isMoveY']=!0x1);

},'isScale':!0x1,'isLeftCut':!0x1,'targetResponsive':0x0,'basePosX':0x0,'deltaS':0x0,'update':function(){
this['parent'](),this['isMoveY']&&this['moveY']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.stack-control')['requires']('impact.entity','game.entities.screens.background','game.entities.screens.settings','game.entities.screens.result','game.entities.buttons.button','game.entities.pointer','game.entities.pointer-selector','game.entities.objects.item-stack','game.entities.objects.cloud','game.entities.objects.base-building','game.entities.effects.falling-piece','game.entities.effects.text-spirit','game.entities.effects.checkpoint')['defines'](function(){
StackControl=ig['Entity']['extend']({
'arrayImage':{
'title':new ig['Image']('media/graphics/stack/menu/game-title.png'),'timerBG':new ig['Image']('media/graphics/stack/GUI/timerbg.png'),'buttonPause':new ig['Image']('media/graphics/stack/GUI/button-pause.png'),'buttonSoundOn':new ig['Image']('media/graphics/stack/GUI/sound-on.png'),'buttonSoundOff':new ig['Image']('media/graphics/stack/GUI/sound-off.png')
},'zIndex':0x3e8,'sizeHeightItem':new ig['Image']('media/graphics/stack/floors/panel1-53.png'),'currentWidthWindow':0x0,'currentHeightWindow':0x0,'init':function(_0x48a2dc,_0x18de2f,_0x30001f){
this['parent'](_0x48a2dc,_0x18de2f,_0x30001f),this['initXYWindow'](),this['loadInitBase'](),this['loadButtonPS'](),this['manageSound'](),this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['game']['sortEntitiesDeferred']();

},'isSoundOn':!0x1,'manageSound':function(){
'muted'==ig['game']['load']('bgmVolume')?(this['isSoundOn']=!0x1,this['buttonSound']['target']=this['arrayImage']['buttonSoundOff'],ig['game']['save']('bgmVolume','muted')):(this['isSoundOn']=!0x0,this['buttonSound']['target']=this['arrayImage']['buttonSoundOn'],ig['game']['save']('bgmVolume','unmuted'));

},'loadButtonPS':function(){
this['buttonPause']=ig['game']['spawnEntity'](EntityButton,0x32,0x32,{
'cbClicked':this['pauseClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'isPauseButton':!0x0,'image':this['arrayImage']['buttonPause']
}),this['buttonSound']=ig['game']['spawnEntity'](EntityButton,0x44,0xc8,{
'cbClicked':this['soundClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'isPauseButton':!0x1,'stateGameOver':!0x1
});

},'pauseClicked':function(){
''==ig['game']['state']?(this['buttonSound']['zIndex']=0x0,ig['game']['showRect']=0.7,ig['game']['state']='paused',ig['game']['isPaused']=!0x0):(this['buttonSound']['zIndex']=this['zIndex']+0xa,ig['game']['showRect']=0x0,ig['game']['state']='',ig['game']['isPaused']=!0x1),ig['game']['sortEntitiesDeferred']();

},'soundClicked':function(){
this['isSoundOn']?(this['isSoundOn']=!0x1,this['buttonSound']['target']=this['arrayImage']['buttonSoundOff'],ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('bgmVolume','muted')):(this['isSoundOn']=!0x0,this['buttonSound']['target']=this['arrayImage']['buttonSoundOn'],ig['soundHandler']['bgmPlayer']['volume'](0.25),ig['soundHandler']['sfxPlayer']['volume'](0.5),ig['game']['save']('bgmVolume','unmuted'));

},'initXYWindow':function(){
this['currentWidthWindow']=Math['floor'](ig['system']['width']),this['currentHeightWindow']=Math['floor'](ig['system']['height']);

},'loadInitBase':function(){
var _0x378f79=0.5*ig['system']['width'],_0x41acda=ig['system']['height']-0x276;
this['bg']=ig['game']['spawnEntity'](Background,0x0,0x0),this['baseBuilding']=ig['game']['spawnEntity'](Base,_0x378f79,_0x41acda),this['baseY']=this['baseBuilding']['pos']['y']-0.5*this['baseBuilding']['base']['height']-0.5*this['sizeHeightItem']['height'],this['posBaseX1']=Math['floor'](this['baseBuilding']['pos']['x']-0.5*this['baseBuilding']['base']['width']),this['posBaseX2']=Math['floor'](this['baseBuilding']['pos']['x']+0.5*this['baseBuilding']['base']['width']),this['posBaseY']=this['baseBuilding']['pos']['y']-0.5*this['baseBuilding']['base']['height'],this['posY']=this['baseY'];

},'draw':function(){
this['parent'](),this['drawUIGamePlay'](),this['drawPoint']();

},'drawUIGamePlay':function(){
var _0x3cd030=ig['system']['context'],_0x810c6f=ig['system']['width']-0xfa,_0x3c8119=0.5*ig['system']['width'];
_0x3cd030['save'](),_0x3cd030['beginPath'](),_0x3cd030['fillStyle']='#000000',_0x3cd030['font']='900\x20100px\x20Arial',_0x3cd030['textAlign']='center',_0x3cd030['globalAlpha']=0.5,_0x3cd030['fillText'](ig['game']['coinCounter'],_0x3c8119+0x5,0x9b),_0x3cd030['globalAlpha']=0x1,_0x3cd030['fillStyle']='#fff',_0x3cd030['textAlign']='center',_0x3cd030['fillText'](ig['game']['coinCounter'],_0x3c8119,0x96),_0x3cd030['fill'](),_0x3cd030['closePath'](),_0x3cd030['restore'](),this['disableTimer']||(_0x3cd030['save'](),_0x3cd030['translate'](_0x810c6f,0x32),this['arrayImage']['timerBG']['draw'](0x0,0x0),_0x3cd030['restore'](),_0x3cd030['save'](),_0x3cd030['beginPath'](),_0x3cd030['fillStyle']='#fff',_0x3cd030['font']='900\x2040px\x20Arial',_0x3cd030['textAlign']='center',_0x3cd030['fillText']('Timer',_0x810c6f+0x64,0x64),_0x3cd030['fill'](),_0x3cd030['closePath'](),_0x3cd030['restore'](),_0x3cd030['save'](),_0x3cd030['beginPath'](),_0x3cd030['fillStyle']='#fff',_0x3cd030['font']='900\x2045px\x20Arial',_0x3cd030['textAlign']='center',_0x3cd030['fillText'](ig['game']['durationGamePlay'],_0x810c6f+0x64,0xa0),_0x3cd030['fill'](),_0x3cd030['closePath'](),_0x3cd030['restore']());

},'isGameOver':!0x0,'drawPoint':function(){
for(var _0x47120b=this['arrayItemStack'],_0x17f050=0x0;
_0x17f050<_0x47120b['length'];
_0x17f050++){
var _0x5a9a47=_0x47120b[_0x17f050];
if(_0x5a9a47['gameover']){
ig['game']['state']='gameover',ig['game']['isPaused']=!0x0,this['buttonPause']['isPauseButton']=!0x1,this['isGameOver']&&(this['isScrollUp']=!0x0,this['scrollCameraY'](this['arrayStackOff'],this['arrayCheckPoint'],this['arrayCloud'])),this['isGameOver']=!0x1;
return;

}var _0x1e5a53=_0x5a9a47['pos']['x']-0.5*_0x5a9a47['item']['width'],_0x33bc40=_0x5a9a47['pos']['y']-0.5*_0x5a9a47['item']['height'],_0x5a9a47=_0x5a9a47['pos']['x']+0.5*_0x5a9a47['item']['width']+(_0x5a9a47['widthSlider']-_0x5a9a47['item']['width']);

}_0x47120b=ig['system']['context'],_0x47120b['save'](),_0x47120b['globalAlpha']=ig['game']['hidden'],_0x47120b['fillStyle']='#3370d4',_0x47120b['beginPath'](),_0x47120b['arc'](_0x1e5a53,_0x33bc40,0x32,0x0,0x2*Math['PI'],!0x0),_0x47120b['closePath'](),_0x47120b['fill'](),_0x47120b['restore'](),_0x47120b['save'](),_0x47120b['globalAlpha']=ig['game']['hidden'],_0x47120b['fillStyle']='#3370d4',_0x47120b['beginPath'](),_0x47120b['arc'](_0x5a9a47,_0x33bc40,0x32,0x0,0x2*Math['PI'],!0x0),_0x47120b['closePath'](),_0x47120b['fill'](),_0x47120b['restore'](),_0x47120b['save'](),_0x47120b['globalAlpha']=ig['game']['hidden'],_0x47120b['fillStyle']='#3370d4',_0x47120b['beginPath'](),_0x47120b['arc'](this['posBaseX1'],this['posBaseY'],0x32,0x0,0x2*Math['PI'],!0x0),_0x47120b['closePath'](),_0x47120b['fill'](),_0x47120b['restore'](),_0x47120b['save'](),_0x47120b['globalAlpha']=ig['game']['hidden'],_0x47120b['fillStyle']='#3370d4',_0x47120b['beginPath'](),_0x47120b['arc'](this['posBaseX2'],this['posBaseY'],0x32,0x0,0x2*Math['PI'],!0x0),_0x47120b['closePath'](),_0x47120b['fill'](),_0x47120b['restore'](),_0x47120b['save'](),_0x47120b['globalAlpha']=ig['game']['showRect'],_0x47120b['fillStyle']='#000',_0x47120b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x47120b['restore']();

},'isAreaButton':!0x1,'isResult':!0x0,'delayResult':0x1,'update':function(){
this['parent']();
if(ig['game']['showResult']){
this['delayResult']-=ig['system']['tick'];
if(0x0<this['delayResult'])return;
this['isResult']&&this['showResult'](),this['isResult']=!0x1;

}this['countTimer'](),this['checkTimer']();
if(this['currentWidthWindow']!=Math['floor'](ig['system']['width'])||this['currentHeightWindow']!=Math['floor'](ig['system']['height']))this['responsiveBase'](),this['responsiveItemStack'](),this['currentWidthWindow']=Math['floor'](ig['system']['width']),this['currentHeightWindow']=Math['floor'](ig['system']['height']);
'gameover'==ig['game']['state']||'paused'==ig['game']['state']||(this['isAreaButton']=this['pointer']['pos']['x']>=this['buttonPause']['pos']['x']&&this['pointer']['pos']['x']<=this['buttonPause']['pos']['x']+this['arrayImage']['buttonPause']['width']&&this['pointer']['pos']['y']>=this['buttonPause']['pos']['y']&&this['pointer']['pos']['y']<=this['buttonPause']['pos']['y']+this['arrayImage']['buttonPause']['height']||this['pointer']['pos']['x']>=this['buttonSound']['pos']['x']&&this['pointer']['pos']['x']<=this['buttonSound']['pos']['x']+this['arrayImage']['buttonSoundOn']['width']&&this['pointer']['pos']['y']>=this['buttonSound']['pos']['y']&&this['pointer']['pos']['y']<=this['buttonSound']['pos']['y']+this['arrayImage']['buttonSoundOn']['height']?!0x0:!0x1,this['pointer']&&this['pointer']['isFirstPressed']&&!this['isAreaButton']&&(this['isSpawnItem']=!0x0,this['detectCollison']()),this['isSpawnItem']&&this['spawnItemStack'](),this['showCloud'](ig['game']['element']));

},'initTime':0x0,'deltaTime':0x1,'disableTimer':!0x0,'countTimer':function(){
this['disableTimer']||(ig['game']['isPaused']||(this['initTime']-=ig['system']['tick']),0x0>=this['initTime']&&(ig['game']['durationGamePlay']--,this['initTime']=this['deltaTime']),0x0>ig['game']['durationGamePlay']&&(ig['game']['durationGamePlay']=0x0));

},'isRun':!0x0,'checkTimer':function(){
if(0x0==ig['game']['durationGamePlay']){
if(this['isRun']){
this['gameover']=!0x0,ig['game']['state']='gameover',ig['game']['isPaused']=!0x0,this['buttonPause']['isPauseButton']=!0x1,this['isScrollUp']=!0x0;
for(var _0x626bda=this['arrayItemStack'],_0x4998ef=0x0;
_0x4998ef<_0x626bda['length'];
_0x4998ef++){
var _0x2650cd=_0x626bda[_0x4998ef];
this['widthCutter']=_0x2650cd['widthSlider'],this['spawnFallingPiece'](_0x2650cd),_0x2650cd['kill']();

}this['scrollCameraY'](this['arrayStackOff'],this['arrayCheckPoint'],this['arrayCloud']);

}this['isRun']=!0x1;

}
},'arrayCloud':[],'spawnTimer':0x0,'spawnMax':0x3,'showCloud':function(_0x44c06b){
this['spawnTimer']-=ig['system']['tick'];
if(0x0>=this['spawnTimer']){
var _0x301f5e=ig['system']['width'],_0xd8dc61=0x2d5*Math['random'](),_0x311f6f=Math['floor'](0x3*Math['random']());
_0x44c06b=ig['game']['spawnEntity'](Cloud,_0x301f5e,_0x44c06b-_0xd8dc61,{
'numberCloud':_0x311f6f,'initHeightCloud':_0xd8dc61,'counter':this['counter']
}),this['arrayCloud']['push'](_0x44c06b),this['spawnTimer']=this['spawnMax'];

}ig['game']['sortEntitiesDeferred']();

},'responsiveItemStack':function(){
for(var _0x254bfa=this['arrayItemStack'],_0x3a2020=this['arrayStackOff'],_0x2f9eda=_0x3a2020['length'],_0x397773=0x0;
_0x397773<_0x254bfa['length'];
_0x397773++){
var _0x262d89=_0x254bfa[_0x397773];
_0x262d89['initPosY']=this['baseY']-0x91*_0x2f9eda,_0x262d89['pos']['y']=_0x262d89['initPosY']+_0x262d89['targetCamY'],ig['game']['element']=_0x262d89['pos']['y'],_0x262d89['posBaseMain']=this['baseBuilding']['pos']['x'],_0x262d89['originX']=this['baseBuilding']['pos']['x']+this['directX'],this['posY']=_0x262d89['pos']['y'];

}for(_0x397773=0x0;
_0x397773<_0x3a2020['length'];
_0x397773++)_0x262d89=_0x3a2020[_0x397773],_0x262d89['isLeftCut']?_0x262d89['isScale']?(_0x262d89['resize']=!0x0,_0x262d89['pos']['x']=this['baseBuilding']['pos']['x']+(_0x262d89['targetResponsive']-_0x262d89['basePosX'])+_0x262d89['deltaS']):_0x262d89['pos']['x']=this['baseBuilding']['pos']['x']-Math['abs'](_0x262d89['targetResponsive']-_0x262d89['basePosX']):(_0x262d89['isScale']&&(_0x262d89['resize']=!0x0),_0x262d89['pos']['x']=this['baseBuilding']['pos']['x']+(_0x262d89['targetResponsive']-_0x262d89['basePosX'])),_0x262d89['initPosY']=this['baseY']-0x91*_0x3a2020['length'],_0x262d89['pos']['y']=_0x262d89['initPosY']+_0x262d89['targetCamY'],_0x397773==_0x3a2020['length']-0x1&&(_0x262d89['isLeftCut']?_0x262d89['isScale']?(this['posBaseX1']=_0x262d89['pos']['x']-0.5*_0x262d89['item']['width'],this['posBaseX2']=_0x262d89['pos']['x']+(_0x262d89['widthAfterCutting']-0.5*_0x262d89['item']['width'])):(this['posBaseX1']=_0x262d89['pos']['x']-(0.5*_0x262d89['item']['width']-Math['abs'](_0x262d89['startClipX'])),this['posBaseX2']=_0x262d89['pos']['x']+0.5*_0x262d89['item']['width']):_0x262d89['isScale']?(this['posBaseX1']=_0x262d89['pos']['x']-0.5*_0x262d89['item']['width'],this['posBaseX2']=_0x262d89['pos']['x']+(_0x262d89['widthAfterCutting']-0.5*_0x262d89['item']['width'])):(this['posBaseX1']=_0x262d89['pos']['x']-0.5*_0x262d89['item']['width'],this['posBaseX2']=_0x262d89['pos']['x']+0.5*_0x262d89['item']['width']-Math['abs'](_0x262d89['startClipX'])),this['posBaseY']=_0x262d89['pos']['y']-0.5*_0x262d89['item']['height']);
_0x254bfa=this['arrayCheckPoint'];
for(_0x397773=0x0;
_0x397773<_0x254bfa['length'];
_0x397773++)_0x262d89=_0x254bfa[_0x397773],_0x262d89['pos']['x']=this['baseBuilding']['pos']['x']-(-_0x262d89['initPosX']+_0x262d89['basePosX']),_0x262d89['initPosY']=this['baseY']-0x91*_0x3a2020['length'],_0x262d89['pos']['y']=_0x262d89['initPosY']+_0x262d89['targetCamY'];
_0x254bfa=this['arrayCloud'];
for(_0x397773=0x0;
_0x397773<_0x254bfa['length'];
_0x397773++)_0x262d89=_0x254bfa[_0x397773],_0x262d89['initPosY']=this['baseY']-0x91*_0x3a2020['length']-_0x262d89['initHeightCloud'],_0x262d89['pos']['y']=_0x262d89['initPosY']+_0x262d89['targetCamY'];

},'responsiveBase':function(){
var _0x3539f4=ig['system']['height']-0x276;
this['baseBuilding']['pos']['x']=0.5*ig['system']['width'],this['baseBuilding']['initPosY']=_0x3539f4,this['baseBuilding']['pos']['y']=this['baseBuilding']['initPosY']+this['baseBuilding']['targetCamY'],this['baseY']=this['baseBuilding']['pos']['y']-0.5*this['baseBuilding']['base']['height']-0.5*this['sizeHeightItem']['height'],0x0==this['arrayStackOff']['length']&&(this['posBaseX1']=Math['floor'](this['baseBuilding']['pos']['x']-0.5*this['baseBuilding']['base']['width']),this['posBaseX2']=Math['floor'](this['baseBuilding']['pos']['x']+0.5*this['baseBuilding']['base']['width']),this['posBaseY']=this['baseBuilding']['pos']['y']-0.5*this['baseBuilding']['base']['height']);

},'arrayItemStack':[],'i':0x0,'isSpawnItem':!0x0,'widthCutter':0x0,'widthSlider':0x25b,'gameover':!0x1,'counter':0x0,'directX':0x0,'spawnItemStack':function(){
this['directX']=0x0==(this['counter']+0x1)%0x2?-0x226:0x226;
var _0x39c1c1=ig['game']['spawnEntity'](ItemStack,this['baseBuilding']['pos']['x']+this['directX'],this['posY'],{
'numberItem':this['i'],'widthCutter':this['widthCutter'],'widthSlider':this['widthSlider'],'gameover':this['gameover'],'counter':this['counter']
});
_0x39c1c1['posBaseMain']=this['baseBuilding']['pos']['x'],this['i']++;
if(0x5<this['i']){
for(var _0x173b32=Math['floor'](0x6*Math['random']());
0x5==_0x173b32;
)_0x173b32=Math['floor'](0x6*Math['random']());
this['i']=_0x173b32;

}this['arrayItemStack']['push'](_0x39c1c1),this['isSpawnItem']=!0x1,ig['game']['element']=this['posY'],this['counter']++,ig['game']['sortEntitiesDeferred']();

},'detectCollison':function(){
for(var _0x34a9e2=this['arrayItemStack'],_0x12db36=0x0;
_0x12db36<_0x34a9e2['length'];
_0x12db36++){
var _0x195d07=_0x34a9e2[_0x12db36],_0x510fb3=Math['floor'](_0x195d07['pos']['x']-0.5*_0x195d07['item']['width']),_0x23f076=Math['floor'](_0x195d07['pos']['x']+0.5*_0x195d07['item']['width']+(_0x195d07['widthSlider']-_0x195d07['item']['width']));
_0x510fb3==this['posBaseX1']+0x2&&_0x23f076+0x2==this['posBaseX2']||_0x510fb3==this['posBaseX1']&&_0x23f076==this['posBaseX2']?(_0x195d07['targetResponsive']=_0x195d07['pos']['x'],_0x195d07['basePosX']=this['baseBuilding']['pos']['x'],_0x195d07['cutPanel'](0x0,0x0),this['posBaseX1']=_0x510fb3,this['posBaseX2']=_0x23f076,this['posBaseY']=_0x195d07['pos']['y']-0.5*_0x195d07['item']['height'],this['widthCutter']=0x0,this['widthSlider']=_0x195d07['widthSlider'],_0x34a9e2['splice'](_0x12db36,0x1),ig['game']['coinCounter']++):this['posBaseX1']>_0x510fb3&&this['posBaseX1']<_0x23f076||_0x23f076>this['posBaseX1']&&_0x23f076<this['posBaseX2']?(_0x195d07['targetResponsive']=_0x195d07['pos']['x'],_0x195d07['basePosX']=this['baseBuilding']['pos']['x'],_0x195d07['cutPanel'](_0x510fb3,this['posBaseX1']),_0x195d07['isLeftCut']=!0x0,this['widthCutter']=_0x510fb3-this['posBaseX1'],this['widthSlider']=_0x195d07['widthSlider']-Math['abs'](this['widthCutter']),this['posBaseX2']=_0x23f076,this['posBaseY']=_0x195d07['pos']['y']+0.5*_0x195d07['item']['height'],_0x34a9e2['splice'](_0x12db36,0x1),ig['game']['coinCounter']++):_0x510fb3>this['posBaseX1']&&_0x510fb3<this['posBaseX2']||this['posBaseX2']>_0x510fb3&&this['posBaseX2']<_0x23f076?(_0x195d07['targetResponsive']=_0x195d07['pos']['x'],_0x195d07['basePosX']=this['baseBuilding']['pos']['x'],_0x195d07['cutPanel'](_0x23f076,this['posBaseX2']),this['widthCutter']=_0x23f076-this['posBaseX2'],this['widthSlider']=_0x195d07['widthSlider']-Math['abs'](this['widthCutter']),this['posBaseX1']=_0x510fb3,this['posBaseY']=_0x195d07['pos']['y']+0.5*_0x195d07['item']['height'],_0x34a9e2['splice'](_0x12db36,0x1),ig['game']['coinCounter']++):(this['gameover']=!0x0,ig['game']['state']='gameover',ig['game']['isPaused']=!0x0,this['buttonPause']['isPauseButton']=!0x1,this['isScrollUp']=!0x0,this['widthCutter']=_0x195d07['widthSlider']),_0x195d07['isMoveActive']=!0x1,this['arrayStackOff']['push'](_0x195d07);

}this['gameover']&&_0x195d07['kill'](),0x0!=ig['game']['coinCounter']&&(0x0==ig['game']['coinCounter']%0xa&&this['spawnCheckPoint'](_0x195d07),this['spawnFallingPiece'](_0x195d07),this['spawnTextSpirit'](_0x195d07),this['scrollCameraY'](this['arrayStackOff'],this['arrayCheckPoint'],this['arrayCloud']));

},'arrayCheckPoint':[],'counterCP':0xa,'spawnCheckPoint':function(_0x5d9ed3){
var _0x4a7076=0x0,_0x4a7076=_0x5d9ed3['isLeftCut']?_0x5d9ed3['target']+0.5*_0x5d9ed3['widthAfterCutting']:_0x5d9ed3['pos']['x']-0.5*_0x5d9ed3['item']['width']+0.5*_0x5d9ed3['widthAfterCutting'];
_0x5d9ed3=ig['game']['spawnEntity'](CheckPoint,_0x4a7076,_0x5d9ed3['pos']['y'],{
'widthSlider':_0x5d9ed3['widthAfterCutting'],'isScale':_0x5d9ed3['isScale'],'isLeftCut':_0x5d9ed3['isLeftCut'],'targetResponsive':_0x5d9ed3['targetResponsive'],'basePosX':_0x5d9ed3['basePosX'],'deltaS':_0x5d9ed3['deltaS'],'counter':this['counterCP']-0x1
}),this['arrayCheckPoint']['push'](_0x5d9ed3),this['counterCP']+=0xa;

},'isGreeting':!0x1,'spawnTextSpirit':function(_0x2cc30a){
var _0x418320=['GOOD!','EXCELLENT!!!','PERFECT'],_0x1c8a20=0x0,_0x1c8a20=_0x2cc30a['isLeftCut']?_0x2cc30a['target']+0.5*_0x2cc30a['widthAfterCutting']:_0x2cc30a['pos']['x']-0.5*_0x2cc30a['item']['width']+0.5*_0x2cc30a['widthAfterCutting'];
0x5>Math['abs'](this['widthCutter'])?(this['spirit']=ig['game']['spawnEntity'](TextSpirit,_0x1c8a20,_0x2cc30a['pos']['y']+0.5*_0x2cc30a['item']['height']+0x19,{
'greeting':_0x418320[0x2]
}),this['isGreeting']=!0x0,this['playSfxSpirit'](0x2)):0xa>Math['abs'](this['widthCutter'])?(this['spirit']=ig['game']['spawnEntity'](TextSpirit,_0x1c8a20,_0x2cc30a['pos']['y']+0.5*_0x2cc30a['item']['height']+0x19,{
'greeting':_0x418320[0x1]
}),this['isGreeting']=!0x0,this['playSfxSpirit'](0x1)):0xf>Math['abs'](this['widthCutter'])&&(this['spirit']=ig['game']['spawnEntity'](TextSpirit,_0x1c8a20,_0x2cc30a['pos']['y']+0.5*_0x2cc30a['item']['height']+0x19,{
'greeting':_0x418320[0x0]
}),this['isGreeting']=!0x0,this['playSfxSpirit'](0x0));

},'playSfxSpirit':function(_0x4418fb){
switch(_0x4418fb){
case 0x0:ig['soundHandler']['sfxPlayer']['play']('good');
break;
case 0x1:ig['soundHandler']['sfxPlayer']['play']('excellent');
break;
case 0x2:ig['soundHandler']['sfxPlayer']['play']('perfect');

}
},'spawnFallingPiece':function(_0xbd621d){
var _0x123c53=0x0,_0x123c53=0x258<Math['abs'](this['widthCutter'])?301.5:0x1f4<Math['abs'](this['widthCutter'])?251.5:0x190<Math['abs'](this['widthCutter'])?201.5:0x12c<Math['abs'](this['widthCutter'])?151.5:0xc8<Math['abs'](this['widthCutter'])?0x65:0x64<Math['abs'](this['widthCutter'])?51.5:26.5,_0xa129ed=!0x1;
0x1!=_0xbd621d['widthSlider']/_0xbd621d['item']['width']&&(_0xa129ed=!0x0);
var _0x8c1451=0x0,_0x8c1451=_0xbd621d['isLeftCut']?_0xbd621d['pos']['x']-(0.5*_0xbd621d['item']['width']-0.5*Math['abs'](this['widthCutter']))-(0.5*Math['abs'](this['widthCutter'])-_0x123c53):_0xa129ed?_0xbd621d['pos']['x']+(_0xbd621d['target']-_0xbd621d['pos']['x'])+_0x123c53:_0xbd621d['pos']['x']+0.5*(_0xbd621d['item']['width']-Math['abs'](this['widthCutter']))-(0.5*Math['abs'](this['widthCutter'])-_0x123c53);
this['gameover']&&(_0x8c1451=_0xbd621d['pos']['x']),this['pieceItem']=ig['game']['spawnEntity'](FallingPiece,_0x8c1451,_0xbd621d['pos']['y']+0.5*_0xbd621d['item']['height'],{
'widthCutter':Math['abs'](this['widthCutter']),'numberItem':_0xbd621d['numberItem'],'gameover':this['gameover']
}),this['playSfxCutting']();

},'playSfxCutting':function(){
ig['soundHandler']['sfxPlayer']['play']('cutPanel');

},'arrayStackOff':[],'currentCamY':0x0,'targetCamY':0x0,'camFactor':0x0,'spirit':null,'isScrollUp':!0x1,'scrollCameraY':function(_0x4d20ab,_0x333317,_0x2b4bf6){
for(var _0x41aade=0x0;
_0x41aade<_0x4d20ab['length'];
_0x41aade++){
var _0x20532c=_0x4d20ab[_0x41aade];
_0x20532c['isMoveY']=!0x0,this['isScrollUp']?_0x20532c['isScrollUp']=!0x0:_0x20532c['setTarget']=!0x0;

}this['bg']['isMoveY']=!0x0,this['isScrollUp']?this['bg']['isScrollUp']=!0x0:this['bg']['setTarget']=!0x0,this['baseBuilding']['isMoveY']=!0x0,this['isScrollUp']?this['baseBuilding']['isScrollUp']=!0x0:this['baseBuilding']['setTarget']=!0x0;
for(_0x41aade=0x0;
_0x41aade<_0x333317['length'];
_0x41aade++)_0x20532c=_0x333317[_0x41aade],_0x20532c['isMoveY']=!0x0,this['isScrollUp']?_0x20532c['isScrollUp']=!0x0:_0x20532c['setTarget']=!0x0;
for(_0x41aade=0x0;
_0x41aade<_0x2b4bf6['length'];
_0x41aade++)_0x20532c=_0x2b4bf6[_0x41aade],_0x20532c['isMoveY']=!0x0,this['isScrollUp']?_0x20532c['kill']():_0x20532c['setTarget']=!0x0;
this['isGreeting']&&(this['spirit']['isMoveY']=!0x0,this['spirit']['setTarget']=!0x0,this['isGreeting']=!0x1);

},'showResult':function(){
this['result']=ig['game']['spawnEntity'](WindowResult,0x0,0x0,{
'coinTarget':ig['game']['coinCounter']
}),ig['game']['sortEntitiesDeferred']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.stack')['requires']('impact.image','game.entities.controls.stack-control')['defines'](function(){
Stack={
'entities':[{
'type':'StackControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x35d5b3,_0x274aab,_0x1064c6){
switch(_0x1064c6){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x35d5b3,_0x274aab);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x35d5b3,_0x274aab);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x35d5b3,_0x274aab);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x35d5b3,_0x274aab);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x35d5b3,_0x274aab);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x35d5b3,_0x274aab);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x35d5b3,_0x274aab);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x35d5b3,_0x274aab);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x35d5b3,_0x274aab);
default:return this['toAnchorDefault'](_0x35d5b3,_0x274aab);

}
},'toAnchorDefault':function(_0x2b2511,_0x2f7af2){
return{
'x':_0x2b2511+(this['width']-this['originalWidth'])/0x2,'y':_0x2f7af2+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x2d277e,_0x3448d4){
return{
'x':_0x2d277e+this['halfWidth'],'y':_0x3448d4+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x2f0c2f,_0x20d7d2){
return{
'x':_0x2f0c2f,'y':_0x20d7d2+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2ed489,_0x587977){
return{
'x':_0x2ed489+this['halfWidth'],'y':_0x587977
};

},'toAnchorRightMiddle':function(_0x1212aa,_0x4c4355){
return{
'x':_0x1212aa+this['width'],'y':_0x4c4355+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x538ff4,_0x393db1){
return{
'x':_0x538ff4+this['halfWidth'],'y':_0x393db1+this['height']
};

},'toAnchorTopLeft':function(_0x37c9e8,_0x548768){
return{
'x':_0x37c9e8,'y':_0x548768
};

},'toAnchorBottomLeft':function(_0x731512,_0x2822a6){
return{
'x':_0x731512,'y':_0x2822a6+this['height']
};

},'toAnchorTopRight':function(_0x59c7eb,_0x3253d6){
return{
'x':_0x59c7eb+this['width'],'y':_0x3253d6
};

},'toAnchorBottomRight':function(_0x56ad9f,_0x1469ba){
return{
'x':_0x56ad9f+this['width'],'y':_0x1469ba+this['height']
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

},'drawScaledImage':function(_0x3bca5a,_0x57c9ec,_0x233828,_0x365302,_0x2e520c,_0x48c83c,_0x421162){
_0x48c83c||(_0x48c83c=0x0),_0x421162||(_0x421162=0x0);
var _0x54151f=ig['system']['context'];
_0x54151f['save'](),_0x54151f['translate'](_0x57c9ec,_0x233828),(0x1!=_0x365302||0x1!=_0x2e520c)&&_0x54151f['scale'](_0x365302,_0x2e520c),_0x3bca5a['draw'](-_0x3bca5a['width']*_0x48c83c,-_0x3bca5a['height']*_0x421162),_0x54151f['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x1a5d19=window['innerWidth'],_0x5496c8=window['innerHeight'],_0x4e9d4b=_0x1a5d19/_0x5496c8,_0x30e131=this['originalResolution']['x']/this['originalResolution']['y'],_0x57a4d2=0x0,_0x29b296=0x0;
this['windowSize']=new Vector2(_0x1a5d19,_0x5496c8),_0x4e9d4b<_0x30e131?(_0x57a4d2=this['originalResolution']['x'],_0x29b296=_0x57a4d2/_0x4e9d4b,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x29b296/this['originalResolution']['y']):(_0x29b296=this['originalResolution']['y'],_0x57a4d2=_0x29b296*_0x4e9d4b,ig['responsive']['scaleX']=_0x57a4d2/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x1a5d19/_0x57a4d2,_0x5496c8/_0x29b296),this['desktop']['actualResolution']=new Vector2(_0x57a4d2,_0x29b296),this['mobile']['actualResolution']=new Vector2(_0x57a4d2,_0x29b296),this['desktop']['actualSize']=new Vector2(_0x1a5d19,_0x5496c8),this['mobile']['actualSize']=new Vector2(_0x1a5d19,_0x5496c8),ig['responsive']['width']=_0x57a4d2,ig['responsive']['height']=_0x29b296,ig['responsive']['halfWidth']=_0x57a4d2/0x2,ig['responsive']['halfHeight']=_0x29b296/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x17ff82=0x0;
_0x17ff82<this['coreDivsToResize']['length'];
_0x17ff82++){
var _0x1d428c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x17ff82]),_0x246265=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4f1397=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x246265&&(_0x246265=0x0),0x0>_0x4f1397&&(_0x4f1397=0x0),ig['domHandler']['resizeOffset'](_0x1d428c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x246265,_0x4f1397);

}for(var _0x119729 in this['adsToResize'])_0x17ff82=ig['domHandler']['getElementById']('#'+_0x119729),_0x1d428c=ig['domHandler']['getElementById']('#'+_0x119729+'-Box'),_0x246265=(window['innerWidth']-this['adsToResize'][_0x119729]['box-width'])/0x2+'px',_0x4f1397=(window['innerHeight']-this['adsToResize'][_0x119729]['box-height'])/0x2+'px',_0x17ff82&&ig['domHandler']['css'](_0x17ff82,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1d428c&&ig['domHandler']['css'](_0x1d428c,{
'left':_0x246265,'top':_0x4f1397
});
_0x17ff82=ig['domHandler']['getElementById']('#canvas'),_0x1d428c=ig['domHandler']['getOffsets'](_0x17ff82),_0x17ff82=_0x1d428c['left'],_0x1d428c=_0x1d428c['top'],_0x246265=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x119729 in this['dynamicClickableEntityDivs'])_0x4f1397=ig['domHandler']['getElementById']('#'+_0x119729),ig['domHandler']['css'](_0x4f1397,{
'float':'left','position':'absolute','left':Math['floor'](_0x17ff82+this['dynamicClickableEntityDivs'][_0x119729]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x1d428c+this['dynamicClickableEntityDivs'][_0x119729]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x119729]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x119729]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x119729]['font-size']&&ig['domHandler']['css'](_0x4f1397,{
'font-size':this['dynamicClickableEntityDivs'][_0x119729]['font-size']*_0x246265+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x561960=window['innerWidth'],_0x145f11=window['innerHeight'],_0x18d841=_0x561960/_0x145f11,_0x29ada1=ig['responsive']['originalWidth'],_0x5f5185=ig['responsive']['originalHeight'],_0xe568e3=_0x29ada1/_0x5f5185,_0x1db2c2=Math['max'](_0x29ada1,_0x5f5185);
ig['ua']['mobile']&&(_0x1db2c2=0x280),minSize=Math['min'](_0x29ada1,_0x5f5185),_0x18d841>_0xe568e3?(_0x145f11>_0x5f5185&&(_0x145f11=_0x5f5185),_0x561960=Math['floor'](window['innerWidth']/window['innerHeight']*_0x145f11),_0x561960>_0x1db2c2&&(_0x561960=_0x1db2c2),_0x145f11=Math['floor'](window['innerHeight']/window['innerWidth']*_0x561960)):(_0x561960>_0x29ada1&&(_0x561960=_0x29ada1),_0x145f11=Math['floor'](window['innerHeight']/window['innerWidth']*_0x561960),_0x145f11>_0x1db2c2&&(_0x145f11=_0x1db2c2),_0x561960=Math['floor'](window['innerWidth']/window['innerHeight']*_0x145f11)),_0x29ada1=_0x18d841=0x1,window['innerWidth']>_0x1db2c2&&(_0x18d841=window['innerWidth']/_0x1db2c2),window['innerHeight']>_0x1db2c2&&(_0x29ada1=window['innerHeight']/_0x1db2c2),wgl['system']['engine']['setSize'](_0x561960,_0x145f11),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x18d841,_0x29ada1)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x1db2c2&&(ig['gameScene']['zoomFactor']=_0x1db2c2/minSize),ig['wglW']=_0x561960,ig['wglH']=_0x145f11,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x3147e0,_0x21f0a5,_0x49ddef){
this['parent'](_0x3147e0,_0x21f0a5,_0x49ddef),!this['anchorType']&&!_0x49ddef['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x3147e0,this['anchoredPositionY']=_0x21f0a5;

},'setAnchoredPosition':function(_0x478525,_0x54ddee,_0x49e3f5){
_0x49e3f5||(_0x49e3f5='default'),this['anchorType']=_0x49e3f5,this['anchoredPositionX']=_0x478525,this['anchoredPositionY']=_0x54ddee;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x4c82b6=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x4c82b6['x'],this['pos']['y']=_0x4c82b6['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.stack','plugins.responsive.responsive-plugin')['defines'](function(){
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
'name':'stack-the-container','version':'1.0.0','frameworkVersion':'1.1.0','sessionData':{

},'io':null,'paused':![],'isPaused':![],'tweens':null,'margin':0xa,'state':'','hidden':0x0,'showRect':0x0,'coinCounter':0x0,'element':0x245,'gameoverHeight':0x0,'showResult':![],'speedUp':-0xa,'durationGamePlay':0x3c,'currentHeart':0x3,'currentHeartEmpty':0x0,'shieldCounter':0x0,'shieldMax':0xa,'doubleCounter':0x0,'doubleMax':0xa,'magnetCounter':0x0,'magnetMax':0xa,'machinegunCounter':0x0,'machinegunMax':0xa,'laserCounter':0x0,'laserMax':0xa,'hitBoxAlpha':0x0,'arrayUpgrade':[{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x3,0x6,0x9,0xc,0xf,0x12],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x3,0x6,0x9,0xc,0xf,0x12],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x3,0x6,0x9,0xc,0xf,0x12],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x3,0x6,0x9,0xc,0xf,0x12],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x3,0x6,0x9,0xc,0xf,0x12],'title':''
}],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right'),ig['input']['bind'](ig['KEY']['SPACE'],'space');

},'initData':function(){
return this['sessionData']={
'sound':0.25,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x5bb69a=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x5bb69a,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x5bb69a);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x5c6164){
console['log'](_0x5c6164);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,Home,Stack]):this['director']=new ig['Director'](this,[LevelOpening,Home,Stack]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1a3d88){
console['log'](_0x1a3d88),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
ig['game']['load']('bgmVolume')=='muted'?(ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0)):(ig['soundHandler']['bgmPlayer']['volume'](0.25),ig['soundHandler']['sfxPlayer']['volume'](0.5)),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x3fe2d3){
for(i=0x0;
i<_0x3fe2d3['length'];
i++){
if($('#'+_0x3fe2d3[i]))$('#'+_0x3fe2d3[i])['show']();
if(document['getElementById'](_0x3fe2d3[i]))document['getElementById'](_0x3fe2d3[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x237636){
for(i=0x0;
i<_0x237636['length'];
i++){
if($('#'+_0x237636[i]))$('#'+_0x237636[i])['hide']();
if(document['getElementById'](_0x237636[i]))document['getElementById'](_0x237636[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x0,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x215694=0x0;
_0x215694<this['entities']['length'];
_0x215694++){
this['entities'][_0x215694]['ignorePause']&&this['entities'][_0x215694]['update']();

}
},'checkWhilePaused':function(){
var _0x30850d={

};
for(var _0x4582ef=0x0;
_0x4582ef<this['entities']['length'];
_0x4582ef++){
var _0x42332f=this['entities'][_0x4582ef];
if(_0x42332f['ignorePause']){
if(_0x42332f['type']==ig['Entity']['TYPE']['NONE']&&_0x42332f['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x42332f['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0xdadc4={

},_0x20bf6f=Math['floor'](_0x42332f['pos']['x']/this['cellSize']),_0x3e03fd=Math['floor'](_0x42332f['pos']['y']/this['cellSize']),_0x25aec5=Math['floor']((_0x42332f['pos']['x']+_0x42332f['size']['x'])/this['cellSize'])+0x1,_0x374ac5=Math['floor']((_0x42332f['pos']['y']+_0x42332f['size']['y'])/this['cellSize'])+0x1;
for(var _0x571cb2=_0x20bf6f;
_0x571cb2<_0x25aec5;
_0x571cb2++){
for(var _0x1a13b6=_0x3e03fd;
_0x1a13b6<_0x374ac5;
_0x1a13b6++){
if(!_0x30850d[_0x571cb2])_0x30850d[_0x571cb2]={

},_0x30850d[_0x571cb2][_0x1a13b6]=[_0x42332f];
else{
if(!_0x30850d[_0x571cb2][_0x1a13b6])_0x30850d[_0x571cb2][_0x1a13b6]=[_0x42332f];
else{
var _0x581770=_0x30850d[_0x571cb2][_0x1a13b6];
for(var _0x11dbe2=0x0;
_0x11dbe2<_0x581770['length'];
_0x11dbe2++){
_0x42332f['touches'](_0x581770[_0x11dbe2])&&!_0xdadc4[_0x581770[_0x11dbe2]['id']]&&(_0xdadc4[_0x581770[_0x11dbe2]['id']]=!![],ig['Entity']['checkPair'](_0x42332f,_0x581770[_0x11dbe2]));

}_0x581770['push'](_0x42332f);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3fac00,_0x54d76c,_0x1ed0e5){
var _0x26ab3c=_0x3fac00['canvas'];
_0x3fac00['clearRect'](0x0,0x0,_0x54d76c,_0x1ed0e5),_0x26ab3c['style']['display']='none',_0x26ab3c['offsetHeight'],_0x26ab3c['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000',ig['system']['context']['globalAlpha']=0.35,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']),ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0)for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20blacklives',ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
},'debugCL':function(_0x450563){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x450563)):(this['debug']['length']<0x32?this['debug']['push'](_0x450563):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x450563)),this['debugLine']++),console['log'](_0x450563);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0xedc872=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0xedc872['save'](),_0xedc872['textBaseline']='bottom',_0xedc872['textAlign']='left',_0xedc872['font']=fontSize+'\x20'+fontFamily||'10px\x20blacklives',_0xedc872['fillStyle']=fillStyle||'#ffffff',_0xedc872['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0xedc872['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x217688=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x217688,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x217688,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
var ZINDEX_MODAL=0xf423f,ZINDEX_UI=0x7d0,UPGRADE_MAGNET=0x0,UPGRADE_INVINCIBILITY=0x1,UPGRADE_DOUBLE=0x2,UPGRADE_MACHINEGUN=0x3,UPGRADE_HEARTS=0x4,STATUS_POWER_UP_MAGNET=0x0,STATUS_POWER_UP_SHIELD=0x1,STATUS_POWER_UP_DOUBLE=0x2,STATUS_POWER_UP_MACHINEGUN=0x3,STATUS_POWER_UP_LASER=0x4;
