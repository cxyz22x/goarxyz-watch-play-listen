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
'Over':'GAME\x20OVER','Tutorial':'TUTORIAL','DragControl':'Drag\x20your\x20**\x20\x0ato\x20move\x20the\x20snake.','CollectPoint':'Collect\x20points\x0ato\x20grow\x20your\x20snake.','CollectStar':'Collect\x20stars\x20to\x20unlock\x0anew\x20skins.','Avoid':'Avoid\x20blocks\x20with\x20big\x20numbers.','Lifetime':'Lifetime:\x20','MaxLength':'Max\x20Length:\x20','Score':'Score:\x20','Best':'Best:\x20','NewBest':'New\x20best!','Select':'Select','Selected':'Selected','SaveMe':'Save\x20Me'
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
},'RewardedVideo':{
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
var _0x508c12=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x256bed=_0x508c12['MobileAdInGamePreroll'],_0x504d23=_0x256bed+_0x508c12['MobileAdInGamePreroll2'],_0x508c12=_0x504d23+_0x508c12['MobileAdInGamePreroll3'],_0x2ae461=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2ae461),_0x2ae461<=_0x256bed?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2ae461<=_0x504d23?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2ae461<=_0x508c12&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5c803c){
var _0xd0eff2=_0x5c803c,_0xa69b8=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0xd0eff2+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0xd0eff2--,0x0>_0xd0eff2&&(clearInterval(_0xa69b8),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x5976ed=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x176526=_0x5976ed['MobileAdInGameHeader'],_0x192d3f=_0x176526+_0x5976ed['MobileAdInGameHeader2'],_0x5976ed=_0x192d3f+_0x5976ed['MobileAdInGameHeader3'],_0x2ad75d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2ad75d),_0x2ad75d<=_0x176526?this['selectedOverlayName']='MobileAdInGameHeader':_0x2ad75d<=_0x192d3f?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2ad75d<=_0x5976ed&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5757cc){
var _0x4235e7=setInterval(function(){
_0x5757cc--,0x0>_0x5757cc&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4235e7));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x921cff=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x28c423=_0x921cff['MobileAdInGameFooter'],_0x5e1f19=_0x28c423+_0x921cff['MobileAdInGameFooter2'],_0x921cff=_0x5e1f19+_0x921cff['MobileAdInGameFooter3'],_0x5754af=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5754af),_0x5754af<=_0x28c423?this['selectedOverlayName']='MobileAdInGameFooter':_0x5754af<=_0x5e1f19?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5754af<=_0x921cff&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x291814){
var _0x2fa808=setInterval(function(){
_0x291814--,0x0>_0x291814&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2fa808));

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
var _0x58ce0a=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0xb932b0=_0x58ce0a['MobileAdInGameEnd'],_0xd6ff6c=_0xb932b0+_0x58ce0a['MobileAdInGameEnd2'],_0x58ce0a=_0xd6ff6c+_0x58ce0a['MobileAdInGameEnd3'],_0x341e9b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x341e9b),_0x341e9b<=_0xb932b0?this['selectedOverlayName']='MobileAdInGameEnd':_0x341e9b<=_0xd6ff6c?this['selectedOverlayName']='MobileAdInGameEnd2':_0x341e9b<=_0x58ce0a&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x568335){
var _0x55560c=_0x568335,_0x2b7791=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x55560c+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x55560c--,0x0>_0x55560c&&(clearInterval(_0x2b7791),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x305174,_0x2055dd){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x305174['document']?_0x2055dd(_0x305174,!0x0):function(_0x9f5b09){
if(!_0x9f5b09['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2055dd(_0x9f5b09);

}:_0x2055dd(_0x305174);

}('undefined'!=typeof window?window:this,function(_0x4bc946,_0x3249ae){
function _0x4ba0ed(_0x3e9383,_0x53383e){
_0x53383e=_0x53383e||_0x268e76;
var _0x2e1125=_0x53383e['createElement']('script');
_0x2e1125['text']=_0x3e9383,_0x53383e['head']['appendChild'](_0x2e1125)['parentNode']['removeChild'](_0x2e1125);

}function _0x5d4d6f(_0x50abbd){
var _0x232cbc=!!_0x50abbd&&'length'in _0x50abbd&&_0x50abbd['length'],_0x4c229e=_0x50e19a['type'](_0x50abbd);
return'function'!==_0x4c229e&&!_0x50e19a['isWindow'](_0x50abbd)&&('array'===_0x4c229e||0x0===_0x232cbc||'number'==typeof _0x232cbc&&0x0<_0x232cbc&&_0x232cbc-0x1 in _0x50abbd);

}function _0x321314(_0x4e3539,_0x190f00){
return _0x4e3539['nodeName']&&_0x4e3539['nodeName']['toLowerCase']()===_0x190f00['toLowerCase']();

}function _0x2d22ba(_0x5a6d18,_0x350b41,_0x21526c){
return _0x50e19a['isFunction'](_0x350b41)?_0x50e19a['grep'](_0x5a6d18,function(_0x1ab06c,_0x47699d){
return!!_0x350b41['call'](_0x1ab06c,_0x47699d,_0x1ab06c)!==_0x21526c;

}):_0x350b41['nodeType']?_0x50e19a['grep'](_0x5a6d18,function(_0x3f22dc){
return _0x3f22dc===_0x350b41!==_0x21526c;

}):'string'!=typeof _0x350b41?_0x50e19a['grep'](_0x5a6d18,function(_0x1c502){
return-0x1<_0x44d517['call'](_0x350b41,_0x1c502)!==_0x21526c;

}):_0x5e15f7['test'](_0x350b41)?_0x50e19a['filter'](_0x350b41,_0x5a6d18,_0x21526c):(_0x350b41=_0x50e19a['filter'](_0x350b41,_0x5a6d18),_0x50e19a['grep'](_0x5a6d18,function(_0x388a7b){
return-0x1<_0x44d517['call'](_0x350b41,_0x388a7b)!==_0x21526c&&0x1===_0x388a7b['nodeType'];

}));

}function _0x3b56ea(_0x4e96f1,_0x22aab7){
for(;
(_0x4e96f1=_0x4e96f1[_0x22aab7])&&0x1!==_0x4e96f1['nodeType'];
);
return _0x4e96f1;

}function _0x2572bd(_0x15aa9c){
return _0x15aa9c;

}function _0x3e47fe(_0x114679){
throw _0x114679;

}function _0x4ead8b(_0x483081,_0x2c4231,_0xe4215a,_0x1c354b){
var _0x5ee9d6;
try{
_0x483081&&_0x50e19a['isFunction'](_0x5ee9d6=_0x483081['promise'])?_0x5ee9d6['call'](_0x483081)['done'](_0x2c4231)['fail'](_0xe4215a):_0x483081&&_0x50e19a['isFunction'](_0x5ee9d6=_0x483081['then'])?_0x5ee9d6['call'](_0x483081,_0x2c4231,_0xe4215a):_0x2c4231['apply'](void 0x0,[_0x483081]['slice'](_0x1c354b));

}catch(_0x4a9373){
_0xe4215a['apply'](void 0x0,[_0x4a9373]);

}
}function _0x1f5ad0(){
_0x268e76['removeEventListener']('DOMContentLoaded',_0x1f5ad0),_0x4bc946['removeEventListener']('load',_0x1f5ad0),_0x50e19a['ready']();

}function _0x259dc2(){
this['expando']=_0x50e19a['expando']+_0x259dc2['uid']++;

}function _0x10f3b3(_0x4151cb,_0x353a56,_0x1a7c7c){
var _0x21349e;
if(void 0x0===_0x1a7c7c&&0x1===_0x4151cb['nodeType']){
if(_0x21349e='data-'+_0x353a56['replace'](_0x5202de,'-$&')['toLowerCase'](),_0x1a7c7c=_0x4151cb['getAttribute'](_0x21349e),'string'==typeof _0x1a7c7c){
try{
_0x1a7c7c='true'===_0x1a7c7c||'false'!==_0x1a7c7c&&('null'===_0x1a7c7c?null:_0x1a7c7c===+_0x1a7c7c+''?+_0x1a7c7c:_0x300628['test'](_0x1a7c7c)?JSON['parse'](_0x1a7c7c):_0x1a7c7c);

}catch(_0x598f5a){

}_0x3f77a0['set'](_0x4151cb,_0x353a56,_0x1a7c7c);

}else _0x1a7c7c=void 0x0;

}return _0x1a7c7c;

}function _0x57527f(_0x5c5d34,_0x502ba6,_0x321f11,_0x220212){
var _0x1ce528,_0x372122=0x1,_0x241f9b=0x14,_0x5c19fd=_0x220212?function(){
return _0x220212['cur']();

}:function(){
return _0x50e19a['css'](_0x5c5d34,_0x502ba6,'');

},_0x352633=_0x5c19fd(),_0x4261f=_0x321f11&&_0x321f11[0x3]||(_0x50e19a['cssNumber'][_0x502ba6]?'':'px'),_0x4762cc=(_0x50e19a['cssNumber'][_0x502ba6]||'px'!==_0x4261f&&+_0x352633)&&_0x16c9ce['exec'](_0x50e19a['css'](_0x5c5d34,_0x502ba6));
if(_0x4762cc&&_0x4762cc[0x3]!==_0x4261f){
_0x4261f=_0x4261f||_0x4762cc[0x3],_0x321f11=_0x321f11||[],_0x4762cc=+_0x352633||0x1;
do _0x372122=_0x372122||'.5',_0x4762cc/=_0x372122,_0x50e19a['style'](_0x5c5d34,_0x502ba6,_0x4762cc+_0x4261f);
while(_0x372122!==(_0x372122=_0x5c19fd()/_0x352633)&&0x1!==_0x372122&&--_0x241f9b);

}return _0x321f11&&(_0x4762cc=+_0x4762cc||+_0x352633||0x0,_0x1ce528=_0x321f11[0x1]?_0x4762cc+(_0x321f11[0x1]+0x1)*_0x321f11[0x2]:+_0x321f11[0x2],_0x220212&&(_0x220212['unit']=_0x4261f,_0x220212['start']=_0x4762cc,_0x220212['end']=_0x1ce528)),_0x1ce528;

}function _0x1a8ca0(_0x37391b,_0x1a812a){
for(var _0x53830f,_0x28603d,_0x3f604b=[],_0x4125f1=0x0,_0x5ea4e2=_0x37391b['length'];
_0x4125f1<_0x5ea4e2;
_0x4125f1++)if(_0x28603d=_0x37391b[_0x4125f1],_0x28603d['style']){
if(_0x53830f=_0x28603d['style']['display'],_0x1a812a){
if('none'===_0x53830f&&(_0x3f604b[_0x4125f1]=_0x11dc0e['get'](_0x28603d,'display')||null,_0x3f604b[_0x4125f1]||(_0x28603d['style']['display']='')),''===_0x28603d['style']['display']&&_0x3a1e5f(_0x28603d)){
_0x53830f=_0x3f604b;
var _0x44b7e8=_0x4125f1,_0x516b79,_0x3e88de=void 0x0;
_0x516b79=_0x28603d['ownerDocument'];
var _0x3f00e4=_0x28603d['nodeName'];
_0x516b79=(_0x28603d=_0x3128fe[_0x3f00e4])?_0x28603d:(_0x3e88de=_0x516b79['body']['appendChild'](_0x516b79['createElement'](_0x3f00e4)),_0x28603d=_0x50e19a['css'](_0x3e88de,'display'),_0x3e88de['parentNode']['removeChild'](_0x3e88de),'none'===_0x28603d&&(_0x28603d='block'),_0x3128fe[_0x3f00e4]=_0x28603d,_0x28603d),_0x53830f[_0x44b7e8]=_0x516b79;

}
}else'none'!==_0x53830f&&(_0x3f604b[_0x4125f1]='none',_0x11dc0e['set'](_0x28603d,'display',_0x53830f));

}for(_0x4125f1=0x0;
_0x4125f1<_0x5ea4e2;
_0x4125f1++)null!=_0x3f604b[_0x4125f1]&&(_0x37391b[_0x4125f1]['style']['display']=_0x3f604b[_0x4125f1]);
return _0x37391b;

}function _0x43f285(_0x47643c,_0x4a8899){
var _0x3d9824;
return _0x3d9824='undefined'!=typeof _0x47643c['getElementsByTagName']?_0x47643c['getElementsByTagName'](_0x4a8899||'*'):'undefined'!=typeof _0x47643c['querySelectorAll']?_0x47643c['querySelectorAll'](_0x4a8899||'*'):[],void 0x0===_0x4a8899||_0x4a8899&&_0x321314(_0x47643c,_0x4a8899)?_0x50e19a['merge']([_0x47643c],_0x3d9824):_0x3d9824;

}function _0x347809(_0x16258d,_0x529842){
for(var _0x334da3=0x0,_0xaae887=_0x16258d['length'];
_0x334da3<_0xaae887;
_0x334da3++)_0x11dc0e['set'](_0x16258d[_0x334da3],'globalEval',!_0x529842||_0x11dc0e['get'](_0x529842[_0x334da3],'globalEval'));

}function _0x3b134e(_0x309749,_0x40c553,_0x2a4bf6,_0x55f0ce,_0x4f5df0){
for(var _0x426537,_0x16ba3d,_0x2a5649,_0x31a626,_0x5c6f66=_0x40c553['createDocumentFragment'](),_0x56d9d2=[],_0x51e870=0x0,_0x7a2135=_0x309749['length'];
_0x51e870<_0x7a2135;
_0x51e870++)if(_0x426537=_0x309749[_0x51e870],_0x426537||0x0===_0x426537){
if('object'===_0x50e19a['type'](_0x426537))_0x50e19a['merge'](_0x56d9d2,_0x426537['nodeType']?[_0x426537]:_0x426537);
else{
if(_0x37dd8c['test'](_0x426537)){
_0x16ba3d=_0x16ba3d||_0x5c6f66['appendChild'](_0x40c553['createElement']('div')),_0x2a5649=(_0x10d643['exec'](_0x426537)||['',''])[0x1]['toLowerCase'](),_0x2a5649=_0x5685cb[_0x2a5649]||_0x5685cb['_default'],_0x16ba3d['innerHTML']=_0x2a5649[0x1]+_0x50e19a['htmlPrefilter'](_0x426537)+_0x2a5649[0x2];
for(_0x2a5649=_0x2a5649[0x0];
_0x2a5649--;
)_0x16ba3d=_0x16ba3d['lastChild'];
_0x50e19a['merge'](_0x56d9d2,_0x16ba3d['childNodes']),_0x16ba3d=_0x5c6f66['firstChild'],_0x16ba3d['textContent']='';

}else _0x56d9d2['push'](_0x40c553['createTextNode'](_0x426537));

}
}_0x5c6f66['textContent']='';
for(_0x51e870=0x0;
_0x426537=_0x56d9d2[_0x51e870++];
)if(_0x55f0ce&&-0x1<_0x50e19a['inArray'](_0x426537,_0x55f0ce))_0x4f5df0&&_0x4f5df0['push'](_0x426537);
else{
if(_0x31a626=_0x50e19a['contains'](_0x426537['ownerDocument'],_0x426537),_0x16ba3d=_0x43f285(_0x5c6f66['appendChild'](_0x426537),'script'),_0x31a626&&_0x347809(_0x16ba3d),_0x2a4bf6){
for(_0x2a5649=0x0;
_0x426537=_0x16ba3d[_0x2a5649++];
)_0x27ca1c['test'](_0x426537['type']||'')&&_0x2a4bf6['push'](_0x426537);

}
}return _0x5c6f66;

}function _0x31f3c0(){
return!0x0;

}function _0x4dcc8f(){
return!0x1;

}function _0x3775f3(){
try{
return _0x268e76['activeElement'];

}catch(_0x388adb){

}
}function _0x581533(_0x26f035,_0x74a2ac,_0x170ec0,_0xdc79e9,_0x22a21f,_0xd9024d){
var _0x686dce,_0x4ca954;
if('object'==typeof _0x74a2ac){
'string'!=typeof _0x170ec0&&(_0xdc79e9=_0xdc79e9||_0x170ec0,_0x170ec0=void 0x0);
for(_0x4ca954 in _0x74a2ac)_0x581533(_0x26f035,_0x4ca954,_0x170ec0,_0xdc79e9,_0x74a2ac[_0x4ca954],_0xd9024d);
return _0x26f035;

}if(null==_0xdc79e9&&null==_0x22a21f?(_0x22a21f=_0x170ec0,_0xdc79e9=_0x170ec0=void 0x0):null==_0x22a21f&&('string'==typeof _0x170ec0?(_0x22a21f=_0xdc79e9,_0xdc79e9=void 0x0):(_0x22a21f=_0xdc79e9,_0xdc79e9=_0x170ec0,_0x170ec0=void 0x0)),!0x1===_0x22a21f)_0x22a21f=_0x4dcc8f;
else{
if(!_0x22a21f)return _0x26f035;

}return 0x1===_0xd9024d&&(_0x686dce=_0x22a21f,_0x22a21f=function(_0x2f53bb){
return _0x50e19a()['off'](_0x2f53bb),_0x686dce['apply'](this,arguments);

},_0x22a21f['guid']=_0x686dce['guid']||(_0x686dce['guid']=_0x50e19a['guid']++)),_0x26f035['each'](function(){
_0x50e19a['event']['add'](this,_0x74a2ac,_0x22a21f,_0xdc79e9,_0x170ec0);

});

}function _0xb499f6(_0x501552,_0x3fe6aa){
return _0x321314(_0x501552,'table')&&_0x321314(0xb!==_0x3fe6aa['nodeType']?_0x3fe6aa:_0x3fe6aa['firstChild'],'tr')?_0x50e19a('>tbody',_0x501552)[0x0]||_0x501552:_0x501552;

}function _0x382068(_0xc8af1a){
return _0xc8af1a['type']=(null!==_0xc8af1a['getAttribute']('type'))+'/'+_0xc8af1a['type'],_0xc8af1a;

}function _0x2a05aa(_0x523043){
var _0xd7ae3a=_0x3dd79c['exec'](_0x523043['type']);
return _0xd7ae3a?_0x523043['type']=_0xd7ae3a[0x1]:_0x523043['removeAttribute']('type'),_0x523043;

}function _0x761613(_0x61b8ad,_0x56933a){
var _0x3aabb0,_0x14180d,_0x171a26,_0x529b16,_0x5185fb,_0x22c72b;
if(0x1===_0x56933a['nodeType']){
if(_0x11dc0e['hasData'](_0x61b8ad)&&(_0x3aabb0=_0x11dc0e['access'](_0x61b8ad),_0x14180d=_0x11dc0e['set'](_0x56933a,_0x3aabb0),_0x22c72b=_0x3aabb0['events']))for(_0x171a26 in(delete _0x14180d['handle'],_0x14180d['events']={

},_0x22c72b)){
_0x3aabb0=0x0;
for(_0x14180d=_0x22c72b[_0x171a26]['length'];
_0x3aabb0<_0x14180d;
_0x3aabb0++)_0x50e19a['event']['add'](_0x56933a,_0x171a26,_0x22c72b[_0x171a26][_0x3aabb0]);

}_0x3f77a0['hasData'](_0x61b8ad)&&(_0x529b16=_0x3f77a0['access'](_0x61b8ad),_0x5185fb=_0x50e19a['extend']({

},_0x529b16),_0x3f77a0['set'](_0x56933a,_0x5185fb));

}
}function _0x59e87b(_0x169cdc,_0x28e94b,_0x4a1af8,_0x5b25b1){
_0x28e94b=_0x19a890['apply']([],_0x28e94b);
var _0x24cab8,_0x542173,_0x519b06,_0x2ef4ae,_0x25ce26=0x0,_0x4bc228=_0x169cdc['length'],_0x13c066=_0x4bc228-0x1,_0x5b7bc8=_0x28e94b[0x0],_0x11a935=_0x50e19a['isFunction'](_0x5b7bc8);
if(_0x11a935||0x1<_0x4bc228&&'string'==typeof _0x5b7bc8&&!_0x1c0b34['checkClone']&&_0x412d59['test'](_0x5b7bc8))return _0x169cdc['each'](function(_0x2f5eda){
var _0x2005da=_0x169cdc['eq'](_0x2f5eda);
_0x11a935&&(_0x28e94b[0x0]=_0x5b7bc8['call'](this,_0x2f5eda,_0x2005da['html']())),_0x59e87b(_0x2005da,_0x28e94b,_0x4a1af8,_0x5b25b1);

});
if(_0x4bc228&&(_0x24cab8=_0x3b134e(_0x28e94b,_0x169cdc[0x0]['ownerDocument'],!0x1,_0x169cdc,_0x5b25b1),_0x542173=_0x24cab8['firstChild'],0x1===_0x24cab8['childNodes']['length']&&(_0x24cab8=_0x542173),_0x542173||_0x5b25b1)){
_0x542173=_0x50e19a['map'](_0x43f285(_0x24cab8,'script'),_0x382068);
for(_0x519b06=_0x542173['length'];
_0x25ce26<_0x4bc228;
_0x25ce26++)_0x2ef4ae=_0x24cab8,_0x25ce26!==_0x13c066&&(_0x2ef4ae=_0x50e19a['clone'](_0x2ef4ae,!0x0,!0x0),_0x519b06&&_0x50e19a['merge'](_0x542173,_0x43f285(_0x2ef4ae,'script'))),_0x4a1af8['call'](_0x169cdc[_0x25ce26],_0x2ef4ae,_0x25ce26);
if(_0x519b06){
_0x24cab8=_0x542173[_0x542173['length']-0x1]['ownerDocument'],_0x50e19a['map'](_0x542173,_0x2a05aa);
for(_0x25ce26=0x0;
_0x25ce26<_0x519b06;
_0x25ce26++)_0x2ef4ae=_0x542173[_0x25ce26],_0x27ca1c['test'](_0x2ef4ae['type']||'')&&!_0x11dc0e['access'](_0x2ef4ae,'globalEval')&&_0x50e19a['contains'](_0x24cab8,_0x2ef4ae)&&(_0x2ef4ae['src']?_0x50e19a['_evalUrl']&&_0x50e19a['_evalUrl'](_0x2ef4ae['src']):_0x4ba0ed(_0x2ef4ae['textContent']['replace'](_0x36dfdf,''),_0x24cab8));

}
}return _0x169cdc;

}function _0x2ce59a(_0x10f9bb,_0x15d860,_0x48478b){
for(var _0x115680=_0x15d860?_0x50e19a['filter'](_0x15d860,_0x10f9bb):_0x10f9bb,_0x1d4b70=0x0;
null!=(_0x15d860=_0x115680[_0x1d4b70]);
_0x1d4b70++)_0x48478b||0x1!==_0x15d860['nodeType']||_0x50e19a['cleanData'](_0x43f285(_0x15d860)),_0x15d860['parentNode']&&(_0x48478b&&_0x50e19a['contains'](_0x15d860['ownerDocument'],_0x15d860)&&_0x347809(_0x43f285(_0x15d860,'script')),_0x15d860['parentNode']['removeChild'](_0x15d860));
return _0x10f9bb;

}function _0xc520e5(_0x5a7477,_0x2347c9,_0x456c1b){
var _0x229fce,_0x49eede,_0x4e48c7,_0x1b11d7,_0x1de8c0=_0x5a7477['style'];
return _0x456c1b=_0x456c1b||_0x40d5bf(_0x5a7477),_0x456c1b&&(_0x1b11d7=_0x456c1b['getPropertyValue'](_0x2347c9)||_0x456c1b[_0x2347c9],''!==_0x1b11d7||_0x50e19a['contains'](_0x5a7477['ownerDocument'],_0x5a7477)||(_0x1b11d7=_0x50e19a['style'](_0x5a7477,_0x2347c9)),!_0x1c0b34['pixelMarginRight']()&&_0x41a31a['test'](_0x1b11d7)&&_0x34215e['test'](_0x2347c9)&&(_0x229fce=_0x1de8c0['width'],_0x49eede=_0x1de8c0['minWidth'],_0x4e48c7=_0x1de8c0['maxWidth'],_0x1de8c0['minWidth']=_0x1de8c0['maxWidth']=_0x1de8c0['width']=_0x1b11d7,_0x1b11d7=_0x456c1b['width'],_0x1de8c0['width']=_0x229fce,_0x1de8c0['minWidth']=_0x49eede,_0x1de8c0['maxWidth']=_0x4e48c7)),void 0x0!==_0x1b11d7?_0x1b11d7+'':_0x1b11d7;

}function _0x19a1be(_0x5ea6e6,_0x7e6f2d){
return{
'get':function(){
return _0x5ea6e6()?void delete this['get']:(this['get']=_0x7e6f2d)['apply'](this,arguments);

}
};

}function _0x1f441f(_0x1cfc5a){
var _0x163c88=_0x50e19a['cssProps'][_0x1cfc5a];
if(!_0x163c88){
var _0x163c88=_0x50e19a['cssProps'],_0x2df722;
_0x4dead7:if(_0x2df722=_0x1cfc5a,!(_0x2df722 in _0x4dfda0)){
for(var _0x4768a4=_0x2df722[0x0]['toUpperCase']()+_0x2df722['slice'](0x1),_0x153bbd=_0x2021a9['length'];
_0x153bbd--;
)if(_0x2df722=_0x2021a9[_0x153bbd]+_0x4768a4,_0x2df722 in _0x4dfda0)break _0x4dead7;
_0x2df722=void 0x0;

}_0x163c88=_0x163c88[_0x1cfc5a]=_0x2df722||_0x1cfc5a;

}return _0x163c88;

}function _0x10041b(_0x5d15ba,_0x1bb7db,_0x37efbf){
return(_0x5d15ba=_0x16c9ce['exec'](_0x1bb7db))?Math['max'](0x0,_0x5d15ba[0x2]-(_0x37efbf||0x0))+(_0x5d15ba[0x3]||'px'):_0x1bb7db;

}function _0x3f8146(_0x51de6e,_0x30d4fd,_0x15dfa9,_0x53549a,_0x59adf4){
var _0x2e1fc8=0x0;
for(_0x30d4fd=_0x15dfa9===(_0x53549a?'border':'content')?0x4:'width'===_0x30d4fd?0x1:0x0;
0x4>_0x30d4fd;
_0x30d4fd+=0x2)'margin'===_0x15dfa9&&(_0x2e1fc8+=_0x50e19a['css'](_0x51de6e,_0x15dfa9+_0x24b2bd[_0x30d4fd],!0x0,_0x59adf4)),_0x53549a?('content'===_0x15dfa9&&(_0x2e1fc8-=_0x50e19a['css'](_0x51de6e,'padding'+_0x24b2bd[_0x30d4fd],!0x0,_0x59adf4)),'margin'!==_0x15dfa9&&(_0x2e1fc8-=_0x50e19a['css'](_0x51de6e,'border'+_0x24b2bd[_0x30d4fd]+'Width',!0x0,_0x59adf4))):(_0x2e1fc8+=_0x50e19a['css'](_0x51de6e,'padding'+_0x24b2bd[_0x30d4fd],!0x0,_0x59adf4),'padding'!==_0x15dfa9&&(_0x2e1fc8+=_0x50e19a['css'](_0x51de6e,'border'+_0x24b2bd[_0x30d4fd]+'Width',!0x0,_0x59adf4)));
return _0x2e1fc8;

}function _0x4c7c71(_0x4106ee,_0x3f8f59,_0x593f9e){
var _0x219afc,_0x3d1ec7=_0x40d5bf(_0x4106ee),_0x1d369b=_0xc520e5(_0x4106ee,_0x3f8f59,_0x3d1ec7),_0x5f2b55='border-box'===_0x50e19a['css'](_0x4106ee,'boxSizing',!0x1,_0x3d1ec7);
return _0x41a31a['test'](_0x1d369b)?_0x1d369b:(_0x219afc=_0x5f2b55&&(_0x1c0b34['boxSizingReliable']()||_0x1d369b===_0x4106ee['style'][_0x3f8f59]),'auto'===_0x1d369b&&(_0x1d369b=_0x4106ee['offset'+_0x3f8f59[0x0]['toUpperCase']()+_0x3f8f59['slice'](0x1)]),_0x1d369b=parseFloat(_0x1d369b)||0x0,_0x1d369b+_0x3f8146(_0x4106ee,_0x3f8f59,_0x593f9e||(_0x5f2b55?'border':'content'),_0x219afc,_0x3d1ec7)+'px');

}function _0x28e8f5(_0x31ebc5,_0x440b07,_0x53b490,_0x50aad3,_0x58c1ed){
return new _0x28e8f5['prototype']['init'](_0x31ebc5,_0x440b07,_0x53b490,_0x50aad3,_0x58c1ed);

}function _0x163357(){
_0x100dbc&&(!0x1===_0x268e76['hidden']&&_0x4bc946['requestAnimationFrame']?_0x4bc946['requestAnimationFrame'](_0x163357):_0x4bc946['setTimeout'](_0x163357,_0x50e19a['fx']['interval']),_0x50e19a['fx']['tick']());

}function _0x93136c(){
return _0x4bc946['setTimeout'](function(){
_0x2da225=void 0x0;

}),_0x2da225=_0x50e19a['now']();

}function _0x6de746(_0x212781,_0x498137){
var _0x16df1b,_0x111d33=0x0,_0xae68f8={
'height':_0x212781
};
for(_0x498137=_0x498137?0x1:0x0;
0x4>_0x111d33;
_0x111d33+=0x2-_0x498137)_0x16df1b=_0x24b2bd[_0x111d33],_0xae68f8['margin'+_0x16df1b]=_0xae68f8['padding'+_0x16df1b]=_0x212781;
return _0x498137&&(_0xae68f8['opacity']=_0xae68f8['width']=_0x212781),_0xae68f8;

}function _0x4eed80(_0x4b655e,_0x557684,_0x44f911){
for(var _0x104f7d,_0x127772=(_0x212cb9['tweeners'][_0x557684]||[])['concat'](_0x212cb9['tweeners']['*']),_0x248706=0x0,_0xf9dee9=_0x127772['length'];
_0x248706<_0xf9dee9;
_0x248706++)if(_0x104f7d=_0x127772[_0x248706]['call'](_0x44f911,_0x557684,_0x4b655e))return _0x104f7d;

}function _0x212cb9(_0x2ae86d,_0x3235e6,_0xbe95d4){
var _0x4d14d2,_0x42ef51,_0x1a4793=0x0,_0x4c7704=_0x212cb9['prefilters']['length'],_0x3d2af5=_0x50e19a['Deferred']()['always'](function(){
delete _0x370a9e['elem'];

}),_0x370a9e=function(){
if(_0x42ef51)return!0x1;
for(var _0x1d3b0f=_0x2da225||_0x93136c(),_0x1d3b0f=Math['max'](0x0,_0x56cb27['startTime']+_0x56cb27['duration']-_0x1d3b0f),_0x269e71=0x1-(_0x1d3b0f/_0x56cb27['duration']||0x0),_0x37158b=0x0,_0x5457a2=_0x56cb27['tweens']['length'];
_0x37158b<_0x5457a2;
_0x37158b++)_0x56cb27['tweens'][_0x37158b]['run'](_0x269e71);
return _0x3d2af5['notifyWith'](_0x2ae86d,[_0x56cb27,_0x269e71,_0x1d3b0f]),0x1>_0x269e71&&_0x5457a2?_0x1d3b0f:(_0x5457a2||_0x3d2af5['notifyWith'](_0x2ae86d,[_0x56cb27,0x1,0x0]),_0x3d2af5['resolveWith'](_0x2ae86d,[_0x56cb27]),!0x1);

},_0x56cb27=_0x3d2af5['promise']({
'elem':_0x2ae86d,'props':_0x50e19a['extend']({

},_0x3235e6),'opts':_0x50e19a['extend'](!0x0,{
'specialEasing':{

},'easing':_0x50e19a['easing']['_default']
},_0xbe95d4),'originalProperties':_0x3235e6,'originalOptions':_0xbe95d4,'startTime':_0x2da225||_0x93136c(),'duration':_0xbe95d4['duration'],'tweens':[],'createTween':function(_0xa08b69,_0x239bb1){
var _0x1ad6e8=_0x50e19a['Tween'](_0x2ae86d,_0x56cb27['opts'],_0xa08b69,_0x239bb1,_0x56cb27['opts']['specialEasing'][_0xa08b69]||_0x56cb27['opts']['easing']);
return _0x56cb27['tweens']['push'](_0x1ad6e8),_0x1ad6e8;

},'stop':function(_0x48d576){
var _0x1272c6=0x0,_0x385b52=_0x48d576?_0x56cb27['tweens']['length']:0x0;
if(_0x42ef51)return this;
for(_0x42ef51=!0x0;
_0x1272c6<_0x385b52;
_0x1272c6++)_0x56cb27['tweens'][_0x1272c6]['run'](0x1);
return _0x48d576?(_0x3d2af5['notifyWith'](_0x2ae86d,[_0x56cb27,0x1,0x0]),_0x3d2af5['resolveWith'](_0x2ae86d,[_0x56cb27,_0x48d576])):_0x3d2af5['rejectWith'](_0x2ae86d,[_0x56cb27,_0x48d576]),this;

}
});
_0x3235e6=_0x56cb27['props'],_0xbe95d4=_0x56cb27['opts']['specialEasing'];
var _0x544f0c,_0x2aa47e,_0x57cdaa,_0x4320e8;
for(_0x4d14d2 in _0x3235e6)if(_0x544f0c=_0x50e19a['camelCase'](_0x4d14d2),_0x2aa47e=_0xbe95d4[_0x544f0c],_0x57cdaa=_0x3235e6[_0x4d14d2],Array['isArray'](_0x57cdaa)&&(_0x2aa47e=_0x57cdaa[0x1],_0x57cdaa=_0x3235e6[_0x4d14d2]=_0x57cdaa[0x0]),_0x4d14d2!==_0x544f0c&&(_0x3235e6[_0x544f0c]=_0x57cdaa,delete _0x3235e6[_0x4d14d2]),_0x4320e8=_0x50e19a['cssHooks'][_0x544f0c],_0x4320e8&&'expand'in _0x4320e8){
for(_0x4d14d2 in(_0x57cdaa=_0x4320e8['expand'](_0x57cdaa),delete _0x3235e6[_0x544f0c],_0x57cdaa))_0x4d14d2 in _0x3235e6||(_0x3235e6[_0x4d14d2]=_0x57cdaa[_0x4d14d2],_0xbe95d4[_0x4d14d2]=_0x2aa47e);

}else _0xbe95d4[_0x544f0c]=_0x2aa47e;
for(;
_0x1a4793<_0x4c7704;
_0x1a4793++)if(_0x4d14d2=_0x212cb9['prefilters'][_0x1a4793]['call'](_0x56cb27,_0x2ae86d,_0x3235e6,_0x56cb27['opts']))return _0x50e19a['isFunction'](_0x4d14d2['stop'])&&(_0x50e19a['_queueHooks'](_0x56cb27['elem'],_0x56cb27['opts']['queue'])['stop']=_0x50e19a['proxy'](_0x4d14d2['stop'],_0x4d14d2)),_0x4d14d2;
return _0x50e19a['map'](_0x3235e6,_0x4eed80,_0x56cb27),_0x50e19a['isFunction'](_0x56cb27['opts']['start'])&&_0x56cb27['opts']['start']['call'](_0x2ae86d,_0x56cb27),_0x56cb27['progress'](_0x56cb27['opts']['progress'])['done'](_0x56cb27['opts']['done'],_0x56cb27['opts']['complete'])['fail'](_0x56cb27['opts']['fail'])['always'](_0x56cb27['opts']['always']),_0x50e19a['fx']['timer'](_0x50e19a['extend'](_0x370a9e,{
'elem':_0x2ae86d,'anim':_0x56cb27,'queue':_0x56cb27['opts']['queue']
})),_0x56cb27;

}function _0x2be455(_0x5d1e62){
return(_0x5d1e62['match'](_0x4920ba)||[])['join']('\x20');

}function _0x55665c(_0x1c9389){
return _0x1c9389['getAttribute']&&_0x1c9389['getAttribute']('class')||'';

}function _0xd5394f(_0x5c2837,_0x3f352d,_0x1b9fc0,_0x1992da){
var _0x13fb84;
if(Array['isArray'](_0x3f352d))_0x50e19a['each'](_0x3f352d,function(_0x3af064,_0x193fa7){
_0x1b9fc0||_0x1dc6f1['test'](_0x5c2837)?_0x1992da(_0x5c2837,_0x193fa7):_0xd5394f(_0x5c2837+'['+('object'==typeof _0x193fa7&&null!=_0x193fa7?_0x3af064:'')+']',_0x193fa7,_0x1b9fc0,_0x1992da);

});
else{
if(_0x1b9fc0||'object'!==_0x50e19a['type'](_0x3f352d))_0x1992da(_0x5c2837,_0x3f352d);
else{
for(_0x13fb84 in _0x3f352d)_0xd5394f(_0x5c2837+'['+_0x13fb84+']',_0x3f352d[_0x13fb84],_0x1b9fc0,_0x1992da);

}
}
}function _0x4a73e9(_0x5c9e6d){
return function(_0x1f63b2,_0x254ba7){
'string'!=typeof _0x1f63b2&&(_0x254ba7=_0x1f63b2,_0x1f63b2='*');
var _0x57cc4b,_0x34db13=0x0,_0x5e95bd=_0x1f63b2['toLowerCase']()['match'](_0x4920ba)||[];
if(_0x50e19a['isFunction'](_0x254ba7)){
for(;
_0x57cc4b=_0x5e95bd[_0x34db13++];
)'+'===_0x57cc4b[0x0]?(_0x57cc4b=_0x57cc4b['slice'](0x1)||'*',(_0x5c9e6d[_0x57cc4b]=_0x5c9e6d[_0x57cc4b]||[])['unshift'](_0x254ba7)):(_0x5c9e6d[_0x57cc4b]=_0x5c9e6d[_0x57cc4b]||[])['push'](_0x254ba7);

}
};

}function _0x340cd5(_0x5638f4,_0x5a8b57,_0x2bfcb6,_0x577cbf){
function _0x23a0f7(_0xecf477){
var _0xb95420;
return _0x15c78c[_0xecf477]=!0x0,_0x50e19a['each'](_0x5638f4[_0xecf477]||[],function(_0x426884,_0x5f581c){
var _0x296a7c=_0x5f581c(_0x5a8b57,_0x2bfcb6,_0x577cbf);
return'string'!=typeof _0x296a7c||_0x532961||_0x15c78c[_0x296a7c]?_0x532961?!(_0xb95420=_0x296a7c):void 0x0:(_0x5a8b57['dataTypes']['unshift'](_0x296a7c),_0x23a0f7(_0x296a7c),!0x1);

}),_0xb95420;

}var _0x15c78c={

},_0x532961=_0x5638f4===_0x275b9f;
return _0x23a0f7(_0x5a8b57['dataTypes'][0x0])||!_0x15c78c['*']&&_0x23a0f7('*');

}function _0xdc85e9(_0x5b8015,_0x392878){
var _0x5a75ee,_0x48ba10,_0x523168=_0x50e19a['ajaxSettings']['flatOptions']||{

};
for(_0x5a75ee in _0x392878)void 0x0!==_0x392878[_0x5a75ee]&&((_0x523168[_0x5a75ee]?_0x5b8015:_0x48ba10||(_0x48ba10={

}))[_0x5a75ee]=_0x392878[_0x5a75ee]);
return _0x48ba10&&_0x50e19a['extend'](!0x0,_0x5b8015,_0x48ba10),_0x5b8015;

}var _0x511abc=[],_0x268e76=_0x4bc946['document'],_0x248fb6=Object['getPrototypeOf'],_0x4f7435=_0x511abc['slice'],_0x19a890=_0x511abc['concat'],_0x1d1295=_0x511abc['push'],_0x44d517=_0x511abc['indexOf'],_0x519a74={

},_0x265356=_0x519a74['toString'],_0x4a8247=_0x519a74['hasOwnProperty'],_0x29ec4d=_0x4a8247['toString'],_0x2c8acb=_0x29ec4d['call'](Object),_0x1c0b34={

},_0x50e19a=function(_0x355e4e,_0x54d9da){
return new _0x50e19a['fn']['init'](_0x355e4e,_0x54d9da);

},_0x5a787c=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x25def9=/^-ms-/,_0x4d26e5=/-([a-z])/g,_0x69ef91=function(_0x38666f,_0x570393){
return _0x570393['toUpperCase']();

};
_0x50e19a['fn']=_0x50e19a['prototype']={
'jquery':'3.2.1','constructor':_0x50e19a,'length':0x0,'toArray':function(){
return _0x4f7435['call'](this);

},'get':function(_0x56fb40){
return null==_0x56fb40?_0x4f7435['call'](this):0x0>_0x56fb40?this[_0x56fb40+this['length']]:this[_0x56fb40];

},'pushStack':function(_0x4ed492){
return _0x4ed492=_0x50e19a['merge'](this['constructor'](),_0x4ed492),(_0x4ed492['prevObject']=this,_0x4ed492);

},'each':function(_0x46c7e8){
return _0x50e19a['each'](this,_0x46c7e8);

},'map':function(_0xbcd426){
return this['pushStack'](_0x50e19a['map'](this,function(_0x249f62,_0x132953){
return _0xbcd426['call'](_0x249f62,_0x132953,_0x249f62);

}));

},'slice':function(){
return this['pushStack'](_0x4f7435['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4092b8){
var _0x3ebee2=this['length'];
return _0x4092b8=+_0x4092b8+(0x0>_0x4092b8?_0x3ebee2:0x0),this['pushStack'](0x0<=_0x4092b8&&_0x4092b8<_0x3ebee2?[this[_0x4092b8]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1d1295,'sort':_0x511abc['sort'],'splice':_0x511abc['splice']
},_0x50e19a['extend']=_0x50e19a['fn']['extend']=function(){
var _0x1169a3,_0x5680ad,_0x212944,_0x2ed5a,_0x2df30f,_0x3941b3,_0x28384d=arguments[0x0]||{

},_0x20dd39=0x1,_0x4c4f5d=arguments['length'],_0x57dbaa=!0x1;
'boolean'==typeof _0x28384d&&(_0x57dbaa=_0x28384d,_0x28384d=arguments[_0x20dd39]||{

},_0x20dd39++),'object'==typeof _0x28384d||_0x50e19a['isFunction'](_0x28384d)||(_0x28384d={

});
for(_0x20dd39===_0x4c4f5d&&(_0x28384d=this,_0x20dd39--);
_0x20dd39<_0x4c4f5d;
_0x20dd39++)if(null!=(_0x1169a3=arguments[_0x20dd39])){
for(_0x5680ad in _0x1169a3)_0x212944=_0x28384d[_0x5680ad],_0x2ed5a=_0x1169a3[_0x5680ad],_0x28384d!==_0x2ed5a&&(_0x57dbaa&&_0x2ed5a&&(_0x50e19a['isPlainObject'](_0x2ed5a)||(_0x2df30f=Array['isArray'](_0x2ed5a)))?(_0x2df30f?(_0x2df30f=!0x1,_0x3941b3=_0x212944&&Array['isArray'](_0x212944)?_0x212944:[]):_0x3941b3=_0x212944&&_0x50e19a['isPlainObject'](_0x212944)?_0x212944:{

},_0x28384d[_0x5680ad]=_0x50e19a['extend'](_0x57dbaa,_0x3941b3,_0x2ed5a)):void 0x0!==_0x2ed5a&&(_0x28384d[_0x5680ad]=_0x2ed5a));

}return _0x28384d;

},_0x50e19a['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3e289d){
throw Error(_0x3e289d);

},'noop':function(){

},'isFunction':function(_0x58feb1){
return'function'===_0x50e19a['type'](_0x58feb1);

},'isWindow':function(_0x383391){
return null!=_0x383391&&_0x383391===_0x383391['window'];

},'isNumeric':function(_0x4054b6){
var _0x34c901=_0x50e19a['type'](_0x4054b6);
return('number'===_0x34c901||'string'===_0x34c901)&&!isNaN(_0x4054b6-parseFloat(_0x4054b6));

},'isPlainObject':function(_0x228e9c){
var _0x44703a,_0x2ab467;
return!(!_0x228e9c||'[object\x20Object]'!==_0x265356['call'](_0x228e9c))&&(!(_0x44703a=_0x248fb6(_0x228e9c))||(_0x2ab467=_0x4a8247['call'](_0x44703a,'constructor')&&_0x44703a['constructor'],'function'==typeof _0x2ab467&&_0x29ec4d['call'](_0x2ab467)===_0x2c8acb));

},'isEmptyObject':function(_0x187364){
for(var _0x6d386f in _0x187364)return!0x1;
return!0x0;

},'type':function(_0x37fbdb){
return null==_0x37fbdb?_0x37fbdb+'':'object'==typeof _0x37fbdb||'function'==typeof _0x37fbdb?_0x519a74[_0x265356['call'](_0x37fbdb)]||'object':typeof _0x37fbdb;

},'globalEval':function(_0x371c3c){
_0x4ba0ed(_0x371c3c);

},'camelCase':function(_0x363f8c){
return _0x363f8c['replace'](_0x25def9,'ms-')['replace'](_0x4d26e5,_0x69ef91);

},'each':function(_0x515aab,_0x4d79bf){
var _0x1246f7,_0x56d64f=0x0;
if(_0x5d4d6f(_0x515aab)){
for(_0x1246f7=_0x515aab['length'];
_0x56d64f<_0x1246f7&&!0x1!==_0x4d79bf['call'](_0x515aab[_0x56d64f],_0x56d64f,_0x515aab[_0x56d64f]);
_0x56d64f++);

}else{
for(_0x56d64f in _0x515aab)if(!0x1===_0x4d79bf['call'](_0x515aab[_0x56d64f],_0x56d64f,_0x515aab[_0x56d64f]))break;

}return _0x515aab;

},'trim':function(_0x3d3149){
return null==_0x3d3149?'':(_0x3d3149+'')['replace'](_0x5a787c,'');

},'makeArray':function(_0x475b0d,_0x3524b4){
var _0x2a8d0a=_0x3524b4||[];
return null!=_0x475b0d&&(_0x5d4d6f(Object(_0x475b0d))?_0x50e19a['merge'](_0x2a8d0a,'string'==typeof _0x475b0d?[_0x475b0d]:_0x475b0d):_0x1d1295['call'](_0x2a8d0a,_0x475b0d)),_0x2a8d0a;

},'inArray':function(_0x524a05,_0x10f235,_0x2e8888){
return null==_0x10f235?-0x1:_0x44d517['call'](_0x10f235,_0x524a05,_0x2e8888);

},'merge':function(_0xa75e80,_0x248645){
for(var _0x5445fd=+_0x248645['length'],_0x360cba=0x0,_0xe0d113=_0xa75e80['length'];
_0x360cba<_0x5445fd;
_0x360cba++)_0xa75e80[_0xe0d113++]=_0x248645[_0x360cba];
return _0xa75e80['length']=_0xe0d113,_0xa75e80;

},'grep':function(_0xec976f,_0x44f82b,_0x5d0017){
for(var _0xb20ba3=[],_0x142f77=0x0,_0x69d1ad=_0xec976f['length'],_0x2caad3=!_0x5d0017;
_0x142f77<_0x69d1ad;
_0x142f77++)_0x5d0017=!_0x44f82b(_0xec976f[_0x142f77],_0x142f77),_0x5d0017!==_0x2caad3&&_0xb20ba3['push'](_0xec976f[_0x142f77]);
return _0xb20ba3;

},'map':function(_0x2f402c,_0x5401da,_0x1be687){
var _0x3e6f40,_0x37b059,_0x474cac=0x0,_0x573490=[];
if(_0x5d4d6f(_0x2f402c)){
for(_0x3e6f40=_0x2f402c['length'];
_0x474cac<_0x3e6f40;
_0x474cac++)_0x37b059=_0x5401da(_0x2f402c[_0x474cac],_0x474cac,_0x1be687),null!=_0x37b059&&_0x573490['push'](_0x37b059);

}else{
for(_0x474cac in _0x2f402c)_0x37b059=_0x5401da(_0x2f402c[_0x474cac],_0x474cac,_0x1be687),null!=_0x37b059&&_0x573490['push'](_0x37b059);

}return _0x19a890['apply']([],_0x573490);

},'guid':0x1,'proxy':function(_0x3e1445,_0x5b33ee){
var _0x9b1b04,_0x1abd5f,_0x4e6ef8;
if('string'==typeof _0x5b33ee&&(_0x9b1b04=_0x3e1445[_0x5b33ee],_0x5b33ee=_0x3e1445,_0x3e1445=_0x9b1b04),_0x50e19a['isFunction'](_0x3e1445))return _0x1abd5f=_0x4f7435['call'](arguments,0x2),_0x4e6ef8=function(){
return _0x3e1445['apply'](_0x5b33ee||this,_0x1abd5f['concat'](_0x4f7435['call'](arguments)));

},_0x4e6ef8['guid']=_0x3e1445['guid']=_0x3e1445['guid']||_0x50e19a['guid']++,_0x4e6ef8;

},'now':Date['now'],'support':_0x1c0b34
}),'function'==typeof Symbol&&(_0x50e19a['fn'][Symbol['iterator']]=_0x511abc[Symbol['iterator']]),_0x50e19a['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x783b58,_0x54b7e9){
_0x519a74['[object\x20'+_0x54b7e9+']']=_0x54b7e9['toLowerCase']();

});
var _0x2ab944,_0x45f7a7=_0x4bc946,_0x5263b1=function(_0x5c90fa,_0x43ee24,_0x672020,_0x519b70){
var _0x1e6d11,_0x3c9b7c,_0x31ab1a,_0x129847,_0x115fbb,_0x1ce9d2=_0x43ee24&&_0x43ee24['ownerDocument'],_0x26b3aa=_0x43ee24?_0x43ee24['nodeType']:0x9;
if(_0x672020=_0x672020||[],'string'!=typeof _0x5c90fa||!_0x5c90fa||0x1!==_0x26b3aa&&0x9!==_0x26b3aa&&0xb!==_0x26b3aa)return _0x672020;
if(!_0x519b70&&((_0x43ee24?_0x43ee24['ownerDocument']||_0x43ee24:_0x382804)!==_0x46de8d&&_0xef17fd(_0x43ee24),_0x43ee24=_0x43ee24||_0x46de8d,_0x1d3cde)){
if(0xb!==_0x26b3aa&&(_0x129847=_0x2acf5d['exec'](_0x5c90fa))){
if(_0x1e6d11=_0x129847[0x1]){
if(0x9===_0x26b3aa){
if(!(_0x3c9b7c=_0x43ee24['getElementById'](_0x1e6d11)))return _0x672020;
if(_0x3c9b7c['id']===_0x1e6d11)return _0x672020['push'](_0x3c9b7c),_0x672020;

}else{
if(_0x1ce9d2&&(_0x3c9b7c=_0x1ce9d2['getElementById'](_0x1e6d11))&&_0x5511b(_0x43ee24,_0x3c9b7c)&&_0x3c9b7c['id']===_0x1e6d11)return _0x672020['push'](_0x3c9b7c),_0x672020;

}
}else{
if(_0x129847[0x2])return _0x5635c9['apply'](_0x672020,_0x43ee24['getElementsByTagName'](_0x5c90fa)),_0x672020;
if((_0x1e6d11=_0x129847[0x3])&&_0x109b58['getElementsByClassName']&&_0x43ee24['getElementsByClassName'])return _0x5635c9['apply'](_0x672020,_0x43ee24['getElementsByClassName'](_0x1e6d11)),_0x672020;

}
}if(_0x109b58['qsa']&&!_0x27700a[_0x5c90fa+'\x20']&&(!_0x3938ea||!_0x3938ea['test'](_0x5c90fa))){
if(0x1!==_0x26b3aa)_0x1ce9d2=_0x43ee24,_0x115fbb=_0x5c90fa;
else{
if('object'!==_0x43ee24['nodeName']['toLowerCase']()){
(_0x31ab1a=_0x43ee24['getAttribute']('id'))?_0x31ab1a=_0x31ab1a['replace'](_0x4ee4b8,_0x518127):_0x43ee24['setAttribute']('id',_0x31ab1a=_0x5b445e),_0x3c9b7c=_0xba0a6d(_0x5c90fa);
for(_0x1e6d11=_0x3c9b7c['length'];
_0x1e6d11--;
)_0x3c9b7c[_0x1e6d11]='#'+_0x31ab1a+'\x20'+_0x5adfff(_0x3c9b7c[_0x1e6d11]);
_0x115fbb=_0x3c9b7c['join'](','),_0x1ce9d2=_0x140223['test'](_0x5c90fa)&&_0x5ce186(_0x43ee24['parentNode'])||_0x43ee24;

}
}if(_0x115fbb)try{
return _0x5635c9['apply'](_0x672020,_0x1ce9d2['querySelectorAll'](_0x115fbb)),_0x672020;

}catch(_0x3c79d3){

}finally{
_0x31ab1a===_0x5b445e&&_0x43ee24['removeAttribute']('id');

}
}
}return _0x3e4ec5(_0x5c90fa['replace'](_0x8c79e4,'$1'),_0x43ee24,_0x672020,_0x519b70);

},_0x1c25bf=function(){
function _0x12558c(_0xc73601,_0x19460f){
return _0x2359ec['push'](_0xc73601+'\x20')>_0xcf8362['cacheLength']&&delete _0x12558c[_0x2359ec['shift']()],_0x12558c[_0xc73601+'\x20']=_0x19460f;

}var _0x2359ec=[];
return _0x12558c;

},_0x23b1db=function(_0x594f90){
return _0x594f90[_0x5b445e]=!0x0,_0x594f90;

},_0x25ec86=function(_0x25377e){
var _0x173e47=_0x46de8d['createElement']('fieldset');
try{
return!!_0x25377e(_0x173e47);

}catch(_0x38dd40){
return!0x1;

}finally{
_0x173e47['parentNode']&&_0x173e47['parentNode']['removeChild'](_0x173e47);

}
},_0xe4db35=function(_0x3fb118,_0x3baf61){
for(var _0x2a4328=_0x3fb118['split']('|'),_0x379524=_0x2a4328['length'];
_0x379524--;
)_0xcf8362['attrHandle'][_0x2a4328[_0x379524]]=_0x3baf61;

},_0x1b5491=function(_0x11bf01,_0x11c627){
var _0x41c4e4=_0x11c627&&_0x11bf01,_0x39087d=_0x41c4e4&&0x1===_0x11bf01['nodeType']&&0x1===_0x11c627['nodeType']&&_0x11bf01['sourceIndex']-_0x11c627['sourceIndex'];
if(_0x39087d)return _0x39087d;
if(_0x41c4e4){
for(;
_0x41c4e4=_0x41c4e4['nextSibling'];
)if(_0x41c4e4===_0x11c627)return-0x1;

}return _0x11bf01?0x1:-0x1;

},_0x55a1da=function(_0x39a5bc){
return function(_0x1ff767){
return'input'===_0x1ff767['nodeName']['toLowerCase']()&&_0x1ff767['type']===_0x39a5bc;

};

},_0x5432fd=function(_0x38a512){
return function(_0x156e01){
var _0x3b522d=_0x156e01['nodeName']['toLowerCase']();
return('input'===_0x3b522d||'button'===_0x3b522d)&&_0x156e01['type']===_0x38a512;

};

},_0x1e30e6=function(_0x30854f){
return function(_0x7bfb79){
return'form'in _0x7bfb79?_0x7bfb79['parentNode']&&!0x1===_0x7bfb79['disabled']?'label'in _0x7bfb79?'label'in _0x7bfb79['parentNode']?_0x7bfb79['parentNode']['disabled']===_0x30854f:_0x7bfb79['disabled']===_0x30854f:_0x7bfb79['isDisabled']===_0x30854f||_0x7bfb79['isDisabled']!==!_0x30854f&&_0x120c59(_0x7bfb79)===_0x30854f:_0x7bfb79['disabled']===_0x30854f:'label'in _0x7bfb79&&_0x7bfb79['disabled']===_0x30854f;

};

},_0x486ee8=function(_0x3f6c46){
return _0x23b1db(function(_0x956e6d){
return _0x956e6d=+_0x956e6d,_0x23b1db(function(_0xb980ae,_0x527b51){
for(var _0x549525,_0x244cae=_0x3f6c46([],_0xb980ae['length'],_0x956e6d),_0x26de2d=_0x244cae['length'];
_0x26de2d--;
)_0xb980ae[_0x549525=_0x244cae[_0x26de2d]]&&(_0xb980ae[_0x549525]=!(_0x527b51[_0x549525]=_0xb980ae[_0x549525]));

});

});

},_0x5ce186=function(_0x1b5938){
return _0x1b5938&&'undefined'!=typeof _0x1b5938['getElementsByTagName']&&_0x1b5938;

},_0x14c9d3=function(){

},_0x5adfff=function(_0x266d10){
for(var _0x437446=0x0,_0xf95173=_0x266d10['length'],_0x8a4d48='';
_0x437446<_0xf95173;
_0x437446++)_0x8a4d48+=_0x266d10[_0x437446]['value'];
return _0x8a4d48;

},_0x326c7c=function(_0x4adf60,_0x3e5e43,_0x3255f9){
var _0x3ea480=_0x3e5e43['dir'],_0x5786ce=_0x3e5e43['next'],_0x2ef1cf=_0x5786ce||_0x3ea480,_0x1cd174=_0x3255f9&&'parentNode'===_0x2ef1cf,_0x4e07c0=_0x296f09++;
return _0x3e5e43['first']?function(_0x12c93d,_0x343a84,_0x247e3c){
for(;
_0x12c93d=_0x12c93d[_0x3ea480];
)if(0x1===_0x12c93d['nodeType']||_0x1cd174)return _0x4adf60(_0x12c93d,_0x343a84,_0x247e3c);
return!0x1;

}:function(_0x1af82e,_0x2d0214,_0x2efaf3){
var _0x233493,_0x4ac617,_0x2bb9bb,_0x2ce20d=[_0x2044e6,_0x4e07c0];
if(_0x2efaf3)for(;
_0x1af82e=_0x1af82e[_0x3ea480];
){
if((0x1===_0x1af82e['nodeType']||_0x1cd174)&&_0x4adf60(_0x1af82e,_0x2d0214,_0x2efaf3))return!0x0;

}else{
for(;
_0x1af82e=_0x1af82e[_0x3ea480];
)if(0x1===_0x1af82e['nodeType']||_0x1cd174){
if(_0x2bb9bb=_0x1af82e[_0x5b445e]||(_0x1af82e[_0x5b445e]={

}),_0x4ac617=_0x2bb9bb[_0x1af82e['uniqueID']]||(_0x2bb9bb[_0x1af82e['uniqueID']]={

}),_0x5786ce&&_0x5786ce===_0x1af82e['nodeName']['toLowerCase']())_0x1af82e=_0x1af82e[_0x3ea480]||_0x1af82e;
else{
if((_0x233493=_0x4ac617[_0x2ef1cf])&&_0x233493[0x0]===_0x2044e6&&_0x233493[0x1]===_0x4e07c0)return _0x2ce20d[0x2]=_0x233493[0x2];
if(_0x4ac617[_0x2ef1cf]=_0x2ce20d,_0x2ce20d[0x2]=_0x4adf60(_0x1af82e,_0x2d0214,_0x2efaf3))return!0x0;

}
}
}return!0x1;

};

},_0x2fa010=function(_0x1f092f){
return 0x1<_0x1f092f['length']?function(_0x4b4bce,_0x4daef9,_0x26aec3){
for(var _0x3046b3=_0x1f092f['length'];
_0x3046b3--;
)if(!_0x1f092f[_0x3046b3](_0x4b4bce,_0x4daef9,_0x26aec3))return!0x1;
return!0x0;

}:_0x1f092f[0x0];

},_0x11d2d8=function(_0x148e6d,_0x551f86,_0x1c4408,_0x3a7023,_0x3a46bc){
for(var _0x2fd3cc,_0x3a364f=[],_0x4a37b9=0x0,_0x54cebe=_0x148e6d['length'],_0x476529=null!=_0x551f86;
_0x4a37b9<_0x54cebe;
_0x4a37b9++)(_0x2fd3cc=_0x148e6d[_0x4a37b9])&&(_0x1c4408&&!_0x1c4408(_0x2fd3cc,_0x3a7023,_0x3a46bc)||(_0x3a364f['push'](_0x2fd3cc),_0x476529&&_0x551f86['push'](_0x4a37b9)));
return _0x3a364f;

},_0x3a896c=function(_0x252bd8,_0x4f30b5,_0x4a47fa,_0x1e41ef,_0x3ac091,_0xfe4abc){
return _0x1e41ef&&!_0x1e41ef[_0x5b445e]&&(_0x1e41ef=_0x3a896c(_0x1e41ef)),_0x3ac091&&!_0x3ac091[_0x5b445e]&&(_0x3ac091=_0x3a896c(_0x3ac091,_0xfe4abc)),_0x23b1db(function(_0x4aa869,_0x5117f5,_0x4c5745,_0x40ccf5){
var _0x42c83b,_0x5616fd,_0x52b4c5=[],_0xbaccea=[],_0x1b08c5=_0x5117f5['length'],_0x3416d4;
if(!(_0x3416d4=_0x4aa869)){
_0x3416d4=_0x4f30b5||'*';
for(var _0x4b82b0=_0x4c5745['nodeType']?[_0x4c5745]:_0x4c5745,_0x37ed26=[],_0x281193=0x0,_0x410ff4=_0x4b82b0['length'];
_0x281193<_0x410ff4;
_0x281193++)_0x5263b1(_0x3416d4,_0x4b82b0[_0x281193],_0x37ed26);
_0x3416d4=_0x37ed26;

}_0x3416d4=!_0x252bd8||!_0x4aa869&&_0x4f30b5?_0x3416d4:_0x11d2d8(_0x3416d4,_0x52b4c5,_0x252bd8,_0x4c5745,_0x40ccf5),_0x4b82b0=_0x4a47fa?_0x3ac091||(_0x4aa869?_0x252bd8:_0x1b08c5||_0x1e41ef)?[]:_0x5117f5:_0x3416d4;
if(_0x4a47fa&&_0x4a47fa(_0x3416d4,_0x4b82b0,_0x4c5745,_0x40ccf5),_0x1e41ef){
_0x42c83b=_0x11d2d8(_0x4b82b0,_0xbaccea),_0x1e41ef(_0x42c83b,[],_0x4c5745,_0x40ccf5);
for(_0x4c5745=_0x42c83b['length'];
_0x4c5745--;
)(_0x5616fd=_0x42c83b[_0x4c5745])&&(_0x4b82b0[_0xbaccea[_0x4c5745]]=!(_0x3416d4[_0xbaccea[_0x4c5745]]=_0x5616fd));

}if(_0x4aa869){
if(_0x3ac091||_0x252bd8){
if(_0x3ac091){
_0x42c83b=[];
for(_0x4c5745=_0x4b82b0['length'];
_0x4c5745--;
)(_0x5616fd=_0x4b82b0[_0x4c5745])&&_0x42c83b['push'](_0x3416d4[_0x4c5745]=_0x5616fd);
_0x3ac091(null,_0x4b82b0=[],_0x42c83b,_0x40ccf5);

}for(_0x4c5745=_0x4b82b0['length'];
_0x4c5745--;
)(_0x5616fd=_0x4b82b0[_0x4c5745])&&-0x1<(_0x42c83b=_0x3ac091?_0x301c23(_0x4aa869,_0x5616fd):_0x52b4c5[_0x4c5745])&&(_0x4aa869[_0x42c83b]=!(_0x5117f5[_0x42c83b]=_0x5616fd));

}
}else _0x4b82b0=_0x11d2d8(_0x4b82b0===_0x5117f5?_0x4b82b0['splice'](_0x1b08c5,_0x4b82b0['length']):_0x4b82b0),_0x3ac091?_0x3ac091(null,_0x5117f5,_0x4b82b0,_0x40ccf5):_0x5635c9['apply'](_0x5117f5,_0x4b82b0);

});

},_0x2e7aaf=function(_0x3657cb){
var _0x103429,_0x6c93be,_0x3ae923,_0x3c0628=_0x3657cb['length'],_0x249724=_0xcf8362['relative'][_0x3657cb[0x0]['type']];
_0x6c93be=_0x249724||_0xcf8362['relative']['\x20'];
for(var _0x27ff6b=_0x249724?0x1:0x0,_0xa0f1bb=_0x326c7c(function(_0x8c5406){
return _0x8c5406===_0x103429;

},_0x6c93be,!0x0),_0x2997af=_0x326c7c(function(_0x1db9ad){
return-0x1<_0x301c23(_0x103429,_0x1db9ad);

},_0x6c93be,!0x0),_0x3f2983=[function(_0x5c6d7a,_0x17126a,_0x4e879d){
return _0x5c6d7a=!_0x249724&&(_0x4e879d||_0x17126a!==_0x24413b)||((_0x103429=_0x17126a)['nodeType']?_0xa0f1bb(_0x5c6d7a,_0x17126a,_0x4e879d):_0x2997af(_0x5c6d7a,_0x17126a,_0x4e879d)),(_0x103429=null,_0x5c6d7a);

}];
_0x27ff6b<_0x3c0628;
_0x27ff6b++)if(_0x6c93be=_0xcf8362['relative'][_0x3657cb[_0x27ff6b]['type']])_0x3f2983=[_0x326c7c(_0x2fa010(_0x3f2983),_0x6c93be)];
else{
if(_0x6c93be=_0xcf8362['filter'][_0x3657cb[_0x27ff6b]['type']]['apply'](null,_0x3657cb[_0x27ff6b]['matches']),_0x6c93be[_0x5b445e]){
for(_0x3ae923=++_0x27ff6b;
_0x3ae923<_0x3c0628&&!_0xcf8362['relative'][_0x3657cb[_0x3ae923]['type']];
_0x3ae923++);
return _0x3a896c(0x1<_0x27ff6b&&_0x2fa010(_0x3f2983),0x1<_0x27ff6b&&_0x5adfff(_0x3657cb['slice'](0x0,_0x27ff6b-0x1)['concat']({
'value':'\x20'===_0x3657cb[_0x27ff6b-0x2]['type']?'*':''
}))['replace'](_0x8c79e4,'$1'),_0x6c93be,_0x27ff6b<_0x3ae923&&_0x2e7aaf(_0x3657cb['slice'](_0x27ff6b,_0x3ae923)),_0x3ae923<_0x3c0628&&_0x2e7aaf(_0x3657cb=_0x3657cb['slice'](_0x3ae923)),_0x3ae923<_0x3c0628&&_0x5adfff(_0x3657cb));

}_0x3f2983['push'](_0x6c93be);

}return _0x2fa010(_0x3f2983);

},_0x48bc80,_0x109b58,_0xcf8362,_0x5df105,_0x3c9217,_0xba0a6d,_0x5325af,_0x3e4ec5,_0x24413b,_0x3b9ef7,_0x5878b8,_0xef17fd,_0x46de8d,_0x40f6d1,_0x1d3cde,_0x3938ea,_0x29c4a8,_0x1d8fa4,_0x5511b,_0x5b445e='sizzle'+0x1*new Date(),_0x382804=_0x45f7a7['document'],_0x2044e6=0x0,_0x296f09=0x0,_0x557eb8=_0x1c25bf(),_0x31e211=_0x1c25bf(),_0x27700a=_0x1c25bf(),_0x256f08=function(_0x126ef5,_0x372fb7){
return _0x126ef5===_0x372fb7&&(_0x5878b8=!0x0),0x0;

},_0x487fe4={

}['hasOwnProperty'],_0x35dcb0=[],_0x4344fa=_0x35dcb0['pop'],_0x1d0cb6=_0x35dcb0['push'],_0x5635c9=_0x35dcb0['push'],_0x157974=_0x35dcb0['slice'],_0x301c23=function(_0x243bc7,_0x11b982){
for(var _0x342070=0x0,_0x3a45c5=_0x243bc7['length'];
_0x342070<_0x3a45c5;
_0x342070++)if(_0x243bc7[_0x342070]===_0x11b982)return _0x342070;
return-0x1;

},_0x2e7469=/[\x20\t\r\n\f]+/g,_0x8c79e4=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x54d3de=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x28affb=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x25e6c5=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5aa90b=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x41ea42=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1b5737={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x19a464=/^(?:input|select|textarea|button)$/i,_0x458c5c=/^h\d$/i,_0x161430=/^[^{
]+\{
\s*\[native \w/,_0x2acf5d=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x140223=/[+~]/,_0x507575=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0xb2f5fe=function(_0x46ed16,_0x1f19bc,_0x11d8a7){
return _0x46ed16='0x'+_0x1f19bc-0x10000,_0x46ed16!==_0x46ed16||_0x11d8a7?_0x1f19bc:0x0>_0x46ed16?String['fromCharCode'](_0x46ed16+0x10000):String['fromCharCode'](_0x46ed16>>0xa|0xd800,0x3ff&_0x46ed16|0xdc00);

},_0x4ee4b8=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x518127=function(_0x4928dc,_0x2deb36){
return _0x2deb36?'\x00'===_0x4928dc?'�':_0x4928dc['slice'](0x0,-0x1)+'\x5c'+_0x4928dc['charCodeAt'](_0x4928dc['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4928dc;

},_0x26f53f=function(){
_0xef17fd();

},_0x120c59=_0x326c7c(function(_0x5d5682){
return!0x0===_0x5d5682['disabled']&&('form'in _0x5d5682||'label'in _0x5d5682);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5635c9['apply'](_0x35dcb0=_0x157974['call'](_0x382804['childNodes']),_0x382804['childNodes']),_0x35dcb0[_0x382804['childNodes']['length']]['nodeType'];

}catch(_0x959526){
_0x5635c9={
'apply':_0x35dcb0['length']?function(_0x4b9585,_0x505e16){
_0x1d0cb6['apply'](_0x4b9585,_0x157974['call'](_0x505e16));

}:function(_0x1d7707,_0x188335){
for(var _0x1d6cb2=_0x1d7707['length'],_0x41b1b8=0x0;
_0x1d7707[_0x1d6cb2++]=_0x188335[_0x41b1b8++];
);
_0x1d7707['length']=_0x1d6cb2-0x1;

}
};

}_0x109b58=_0x5263b1['support']={

},_0x3c9217=_0x5263b1['isXML']=function(_0x5c8d25){
return _0x5c8d25=_0x5c8d25&&(_0x5c8d25['ownerDocument']||_0x5c8d25)['documentElement'],!!_0x5c8d25&&'HTML'!==_0x5c8d25['nodeName'];

},_0xef17fd=_0x5263b1['setDocument']=function(_0x15fad2){
var _0xd6b4a6,_0x45e573;
return _0x15fad2=_0x15fad2?_0x15fad2['ownerDocument']||_0x15fad2:_0x382804,_0x15fad2!==_0x46de8d&&0x9===_0x15fad2['nodeType']&&_0x15fad2['documentElement']?(_0x46de8d=_0x15fad2,_0x40f6d1=_0x46de8d['documentElement'],_0x1d3cde=!_0x3c9217(_0x46de8d),_0x382804!==_0x46de8d&&(_0x45e573=_0x46de8d['defaultView'])&&_0x45e573['top']!==_0x45e573&&(_0x45e573['addEventListener']?_0x45e573['addEventListener']('unload',_0x26f53f,!0x1):_0x45e573['attachEvent']&&_0x45e573['attachEvent']('onunload',_0x26f53f)),_0x109b58['attributes']=_0x25ec86(function(_0x47d4e5){
return _0x47d4e5['className']='i',!_0x47d4e5['getAttribute']('className');

}),_0x109b58['getElementsByTagName']=_0x25ec86(function(_0x1a1ac3){
return _0x1a1ac3['appendChild'](_0x46de8d['createComment']('')),!_0x1a1ac3['getElementsByTagName']('*')['length'];

}),_0x109b58['getElementsByClassName']=_0x161430['test'](_0x46de8d['getElementsByClassName']),_0x109b58['getById']=_0x25ec86(function(_0x1a5524){
return _0x40f6d1['appendChild'](_0x1a5524)['id']=_0x5b445e,!_0x46de8d['getElementsByName']||!_0x46de8d['getElementsByName'](_0x5b445e)['length'];

}),_0x109b58['getById']?(_0xcf8362['filter']['ID']=function(_0x277950){
var _0x27ece1=_0x277950['replace'](_0x507575,_0xb2f5fe);
return function(_0x1db5db){
return _0x1db5db['getAttribute']('id')===_0x27ece1;

};

},_0xcf8362['find']['ID']=function(_0x2e2266,_0x5597d1){
if('undefined'!=typeof _0x5597d1['getElementById']&&_0x1d3cde){
var _0xf890=_0x5597d1['getElementById'](_0x2e2266);
return _0xf890?[_0xf890]:[];

}
}):(_0xcf8362['filter']['ID']=function(_0x4aa18f){
var _0x10d44b=_0x4aa18f['replace'](_0x507575,_0xb2f5fe);
return function(_0x322b94){
return(_0x322b94='undefined'!=typeof _0x322b94['getAttributeNode']&&_0x322b94['getAttributeNode']('id'))&&_0x322b94['value']===_0x10d44b;

};

},_0xcf8362['find']['ID']=function(_0x465452,_0x24e33c){
if('undefined'!=typeof _0x24e33c['getElementById']&&_0x1d3cde){
var _0x3d9c67,_0x5657cd,_0x56120b,_0x312b22=_0x24e33c['getElementById'](_0x465452);
if(_0x312b22){
if(_0x3d9c67=_0x312b22['getAttributeNode']('id'),_0x3d9c67&&_0x3d9c67['value']===_0x465452)return[_0x312b22];
_0x56120b=_0x24e33c['getElementsByName'](_0x465452);
for(_0x5657cd=0x0;
_0x312b22=_0x56120b[_0x5657cd++];
)if(_0x3d9c67=_0x312b22['getAttributeNode']('id'),_0x3d9c67&&_0x3d9c67['value']===_0x465452)return[_0x312b22];

}return[];

}
}),_0xcf8362['find']['TAG']=_0x109b58['getElementsByTagName']?function(_0x4d0c39,_0x287431){
return'undefined'!=typeof _0x287431['getElementsByTagName']?_0x287431['getElementsByTagName'](_0x4d0c39):_0x109b58['qsa']?_0x287431['querySelectorAll'](_0x4d0c39):void 0x0;

}:function(_0x591632,_0x4a0633){
var _0x220253,_0x4b6ac8=[],_0x4b47b8=0x0,_0x57d0ab=_0x4a0633['getElementsByTagName'](_0x591632);
if('*'===_0x591632){
for(;
_0x220253=_0x57d0ab[_0x4b47b8++];
)0x1===_0x220253['nodeType']&&_0x4b6ac8['push'](_0x220253);
return _0x4b6ac8;

}return _0x57d0ab;

},_0xcf8362['find']['CLASS']=_0x109b58['getElementsByClassName']&&function(_0x176871,_0x5b3819){
if('undefined'!=typeof _0x5b3819['getElementsByClassName']&&_0x1d3cde)return _0x5b3819['getElementsByClassName'](_0x176871);

},_0x29c4a8=[],_0x3938ea=[],(_0x109b58['qsa']=_0x161430['test'](_0x46de8d['querySelectorAll']))&&(_0x25ec86(function(_0x97900){
_0x40f6d1['appendChild'](_0x97900)['innerHTML']='<a\x20id=\x27'+_0x5b445e+'\x27></a><select\x20id=\x27'+_0x5b445e+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x97900['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3938ea['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x97900['querySelectorAll']('[selected]')['length']||_0x3938ea['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x97900['querySelectorAll']('[id~='+_0x5b445e+'-]')['length']||_0x3938ea['push']('~='),_0x97900['querySelectorAll'](':checked')['length']||_0x3938ea['push'](':checked'),_0x97900['querySelectorAll']('a#'+_0x5b445e+'+*')['length']||_0x3938ea['push']('.#.+[+~]');

}),_0x25ec86(function(_0x5607b3){
_0x5607b3['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x475c17=_0x46de8d['createElement']('input');
_0x475c17['setAttribute']('type','hidden'),_0x5607b3['appendChild'](_0x475c17)['setAttribute']('name','D'),_0x5607b3['querySelectorAll']('[name=d]')['length']&&_0x3938ea['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x5607b3['querySelectorAll'](':enabled')['length']&&_0x3938ea['push'](':enabled',':disabled'),_0x40f6d1['appendChild'](_0x5607b3)['disabled']=!0x0,0x2!==_0x5607b3['querySelectorAll'](':disabled')['length']&&_0x3938ea['push'](':enabled',':disabled'),_0x5607b3['querySelectorAll']('*,:x'),_0x3938ea['push'](',.*:');

})),(_0x109b58['matchesSelector']=_0x161430['test'](_0x1d8fa4=_0x40f6d1['matches']||_0x40f6d1['webkitMatchesSelector']||_0x40f6d1['mozMatchesSelector']||_0x40f6d1['oMatchesSelector']||_0x40f6d1['msMatchesSelector']))&&_0x25ec86(function(_0x58f644){
_0x109b58['disconnectedMatch']=_0x1d8fa4['call'](_0x58f644,'*'),_0x1d8fa4['call'](_0x58f644,'[s!=\x27\x27]:x'),_0x29c4a8['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3938ea=_0x3938ea['length']&&RegExp(_0x3938ea['join']('|')),_0x29c4a8=_0x29c4a8['length']&&RegExp(_0x29c4a8['join']('|')),_0xd6b4a6=_0x161430['test'](_0x40f6d1['compareDocumentPosition']),_0x5511b=_0xd6b4a6||_0x161430['test'](_0x40f6d1['contains'])?function(_0x58c299,_0x3a642d){
var _0x2e6568=0x9===_0x58c299['nodeType']?_0x58c299['documentElement']:_0x58c299,_0x4751de=_0x3a642d&&_0x3a642d['parentNode'];
return _0x58c299===_0x4751de||!(!_0x4751de||0x1!==_0x4751de['nodeType']||!(_0x2e6568['contains']?_0x2e6568['contains'](_0x4751de):_0x58c299['compareDocumentPosition']&&0x10&_0x58c299['compareDocumentPosition'](_0x4751de)));

}:function(_0x2bb6cb,_0x1c5864){
if(_0x1c5864){
for(;
_0x1c5864=_0x1c5864['parentNode'];
)if(_0x1c5864===_0x2bb6cb)return!0x0;

}return!0x1;

},_0x256f08=_0xd6b4a6?function(_0x33eacb,_0x6ffa97){
if(_0x33eacb===_0x6ffa97)return _0x5878b8=!0x0,0x0;
var _0x35366f=!_0x33eacb['compareDocumentPosition']-!_0x6ffa97['compareDocumentPosition'];
return _0x35366f?_0x35366f:(_0x35366f=(_0x33eacb['ownerDocument']||_0x33eacb)===(_0x6ffa97['ownerDocument']||_0x6ffa97)?_0x33eacb['compareDocumentPosition'](_0x6ffa97):0x1,0x1&_0x35366f||!_0x109b58['sortDetached']&&_0x6ffa97['compareDocumentPosition'](_0x33eacb)===_0x35366f?_0x33eacb===_0x46de8d||_0x33eacb['ownerDocument']===_0x382804&&_0x5511b(_0x382804,_0x33eacb)?-0x1:_0x6ffa97===_0x46de8d||_0x6ffa97['ownerDocument']===_0x382804&&_0x5511b(_0x382804,_0x6ffa97)?0x1:_0x3b9ef7?_0x301c23(_0x3b9ef7,_0x33eacb)-_0x301c23(_0x3b9ef7,_0x6ffa97):0x0:0x4&_0x35366f?-0x1:0x1);

}:function(_0x1fa120,_0xa1825b){
if(_0x1fa120===_0xa1825b)return _0x5878b8=!0x0,0x0;
var _0x357c83,_0x263d9d=0x0;
_0x357c83=_0x1fa120['parentNode'];
var _0x1432d6=_0xa1825b['parentNode'],_0xeaf11d=[_0x1fa120],_0x295b70=[_0xa1825b];
if(!_0x357c83||!_0x1432d6)return _0x1fa120===_0x46de8d?-0x1:_0xa1825b===_0x46de8d?0x1:_0x357c83?-0x1:_0x1432d6?0x1:_0x3b9ef7?_0x301c23(_0x3b9ef7,_0x1fa120)-_0x301c23(_0x3b9ef7,_0xa1825b):0x0;
if(_0x357c83===_0x1432d6)return _0x1b5491(_0x1fa120,_0xa1825b);
for(_0x357c83=_0x1fa120;
_0x357c83=_0x357c83['parentNode'];
)_0xeaf11d['unshift'](_0x357c83);
for(_0x357c83=_0xa1825b;
_0x357c83=_0x357c83['parentNode'];
)_0x295b70['unshift'](_0x357c83);
for(;
_0xeaf11d[_0x263d9d]===_0x295b70[_0x263d9d];
)_0x263d9d++;
return _0x263d9d?_0x1b5491(_0xeaf11d[_0x263d9d],_0x295b70[_0x263d9d]):_0xeaf11d[_0x263d9d]===_0x382804?-0x1:_0x295b70[_0x263d9d]===_0x382804?0x1:0x0;

},_0x46de8d):_0x46de8d;

},_0x5263b1['matches']=function(_0x280919,_0x58331f){
return _0x5263b1(_0x280919,null,null,_0x58331f);

},_0x5263b1['matchesSelector']=function(_0x47b9e1,_0x57a67d){
if((_0x47b9e1['ownerDocument']||_0x47b9e1)!==_0x46de8d&&_0xef17fd(_0x47b9e1),_0x57a67d=_0x57a67d['replace'](_0x25e6c5,'=\x27$1\x27]'),_0x109b58['matchesSelector']&&_0x1d3cde&&!_0x27700a[_0x57a67d+'\x20']&&(!_0x29c4a8||!_0x29c4a8['test'](_0x57a67d))&&(!_0x3938ea||!_0x3938ea['test'](_0x57a67d)))try{
var _0x1d5354=_0x1d8fa4['call'](_0x47b9e1,_0x57a67d);
if(_0x1d5354||_0x109b58['disconnectedMatch']||_0x47b9e1['document']&&0xb!==_0x47b9e1['document']['nodeType'])return _0x1d5354;

}catch(_0x4904d5){

}return 0x0<_0x5263b1(_0x57a67d,_0x46de8d,null,[_0x47b9e1])['length'];

},_0x5263b1['contains']=function(_0x548b93,_0x4a5bef){
return(_0x548b93['ownerDocument']||_0x548b93)!==_0x46de8d&&_0xef17fd(_0x548b93),_0x5511b(_0x548b93,_0x4a5bef);

},_0x5263b1['attr']=function(_0x18a46a,_0x1488d3){
(_0x18a46a['ownerDocument']||_0x18a46a)!==_0x46de8d&&_0xef17fd(_0x18a46a);
var _0x28e9c9=_0xcf8362['attrHandle'][_0x1488d3['toLowerCase']()],_0x28e9c9=_0x28e9c9&&_0x487fe4['call'](_0xcf8362['attrHandle'],_0x1488d3['toLowerCase']())?_0x28e9c9(_0x18a46a,_0x1488d3,!_0x1d3cde):void 0x0;
return void 0x0!==_0x28e9c9?_0x28e9c9:_0x109b58['attributes']||!_0x1d3cde?_0x18a46a['getAttribute'](_0x1488d3):(_0x28e9c9=_0x18a46a['getAttributeNode'](_0x1488d3))&&_0x28e9c9['specified']?_0x28e9c9['value']:null;

},_0x5263b1['escape']=function(_0x2b51d0){
return(_0x2b51d0+'')['replace'](_0x4ee4b8,_0x518127);

},_0x5263b1['error']=function(_0x32d089){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x32d089);

},_0x5263b1['uniqueSort']=function(_0x43e5e2){
var _0x38fc8c,_0x147c4c=[],_0x1649ac=0x0,_0x2d8230=0x0;
if(_0x5878b8=!_0x109b58['detectDuplicates'],_0x3b9ef7=!_0x109b58['sortStable']&&_0x43e5e2['slice'](0x0),_0x43e5e2['sort'](_0x256f08),_0x5878b8){
for(;
_0x38fc8c=_0x43e5e2[_0x2d8230++];
)_0x38fc8c===_0x43e5e2[_0x2d8230]&&(_0x1649ac=_0x147c4c['push'](_0x2d8230));
for(;
_0x1649ac--;
)_0x43e5e2['splice'](_0x147c4c[_0x1649ac],0x1);

}return _0x3b9ef7=null,_0x43e5e2;

},_0x5df105=_0x5263b1['getText']=function(_0x1d4550){
var _0x2fc419,_0x130bd4='',_0x56927e=0x0;
if(_0x2fc419=_0x1d4550['nodeType']){
if(0x1===_0x2fc419||0x9===_0x2fc419||0xb===_0x2fc419){
if('string'==typeof _0x1d4550['textContent'])return _0x1d4550['textContent'];
for(_0x1d4550=_0x1d4550['firstChild'];
_0x1d4550;
_0x1d4550=_0x1d4550['nextSibling'])_0x130bd4+=_0x5df105(_0x1d4550);

}else{
if(0x3===_0x2fc419||0x4===_0x2fc419)return _0x1d4550['nodeValue'];

}
}else{
for(;
_0x2fc419=_0x1d4550[_0x56927e++];
)_0x130bd4+=_0x5df105(_0x2fc419);

}return _0x130bd4;

},_0xcf8362=_0x5263b1['selectors']={
'cacheLength':0x32,'createPseudo':_0x23b1db,'match':_0x1b5737,'attrHandle':{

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
'ATTR':function(_0x22072d){
return _0x22072d[0x1]=_0x22072d[0x1]['replace'](_0x507575,_0xb2f5fe),_0x22072d[0x3]=(_0x22072d[0x3]||_0x22072d[0x4]||_0x22072d[0x5]||'')['replace'](_0x507575,_0xb2f5fe),'~='===_0x22072d[0x2]&&(_0x22072d[0x3]='\x20'+_0x22072d[0x3]+'\x20'),_0x22072d['slice'](0x0,0x4);

},'CHILD':function(_0xbb2b29){
return _0xbb2b29[0x1]=_0xbb2b29[0x1]['toLowerCase'](),'nth'===_0xbb2b29[0x1]['slice'](0x0,0x3)?(_0xbb2b29[0x3]||_0x5263b1['error'](_0xbb2b29[0x0]),_0xbb2b29[0x4]=+(_0xbb2b29[0x4]?_0xbb2b29[0x5]+(_0xbb2b29[0x6]||0x1):0x2*('even'===_0xbb2b29[0x3]||'odd'===_0xbb2b29[0x3])),_0xbb2b29[0x5]=+(_0xbb2b29[0x7]+_0xbb2b29[0x8]||'odd'===_0xbb2b29[0x3])):_0xbb2b29[0x3]&&_0x5263b1['error'](_0xbb2b29[0x0]),_0xbb2b29;

},'PSEUDO':function(_0x158771){
var _0xc64fa5,_0x27f716=!_0x158771[0x6]&&_0x158771[0x2];
return _0x1b5737['CHILD']['test'](_0x158771[0x0])?null:(_0x158771[0x3]?_0x158771[0x2]=_0x158771[0x4]||_0x158771[0x5]||'':_0x27f716&&_0x5aa90b['test'](_0x27f716)&&(_0xc64fa5=_0xba0a6d(_0x27f716,!0x0))&&(_0xc64fa5=_0x27f716['indexOf'](')',_0x27f716['length']-_0xc64fa5)-_0x27f716['length'])&&(_0x158771[0x0]=_0x158771[0x0]['slice'](0x0,_0xc64fa5),_0x158771[0x2]=_0x27f716['slice'](0x0,_0xc64fa5)),_0x158771['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x24c14a){
var _0x46dc0e=_0x24c14a['replace'](_0x507575,_0xb2f5fe)['toLowerCase']();
return'*'===_0x24c14a?function(){
return!0x0;

}:function(_0x491331){
return _0x491331['nodeName']&&_0x491331['nodeName']['toLowerCase']()===_0x46dc0e;

};

},'CLASS':function(_0x520130){
var _0x34b06d=_0x557eb8[_0x520130+'\x20'];
return _0x34b06d||(_0x34b06d=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x520130+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x557eb8(_0x520130,function(_0x26650b){
return _0x34b06d['test']('string'==typeof _0x26650b['className']&&_0x26650b['className']||'undefined'!=typeof _0x26650b['getAttribute']&&_0x26650b['getAttribute']('class')||'');

});

},'ATTR':function(_0x3a2141,_0x4271e9,_0x23df49){
return function(_0x402093){
return _0x402093=_0x5263b1['attr'](_0x402093,_0x3a2141),null==_0x402093?'!='===_0x4271e9:!_0x4271e9||(_0x402093+='','='===_0x4271e9?_0x402093===_0x23df49:'!='===_0x4271e9?_0x402093!==_0x23df49:'^='===_0x4271e9?_0x23df49&&0x0===_0x402093['indexOf'](_0x23df49):'*='===_0x4271e9?_0x23df49&&-0x1<_0x402093['indexOf'](_0x23df49):'$='===_0x4271e9?_0x23df49&&_0x402093['slice'](-_0x23df49['length'])===_0x23df49:'~='===_0x4271e9?-0x1<('\x20'+_0x402093['replace'](_0x2e7469,'\x20')+'\x20')['indexOf'](_0x23df49):'|='===_0x4271e9&&(_0x402093===_0x23df49||_0x402093['slice'](0x0,_0x23df49['length']+0x1)===_0x23df49+'-'));

};

},'CHILD':function(_0x13a485,_0x4f3f8b,_0x5b11d0,_0x3f9db3,_0x5be509){
var _0x3f6c0b='nth'!==_0x13a485['slice'](0x0,0x3),_0x315b16='last'!==_0x13a485['slice'](-0x4),_0x7e4cee='of-type'===_0x4f3f8b;
return 0x1===_0x3f9db3&&0x0===_0x5be509?function(_0x485525){
return!!_0x485525['parentNode'];

}:function(_0x302bd4,_0x1fdb18,_0x44e005){
var _0x192d1b,_0x3aaa22,_0x2740e1,_0x125f58,_0x14f652,_0x4f7a9e;
_0x1fdb18=_0x3f6c0b!==_0x315b16?'nextSibling':'previousSibling';
var _0x2dac05=_0x302bd4['parentNode'],_0x307b8b=_0x7e4cee&&_0x302bd4['nodeName']['toLowerCase']();
_0x44e005=!_0x44e005&&!_0x7e4cee;
var _0x1dee75=!0x1;
if(_0x2dac05){
if(_0x3f6c0b){
for(;
_0x1fdb18;
){
for(_0x125f58=_0x302bd4;
_0x125f58=_0x125f58[_0x1fdb18];
)if(_0x7e4cee?_0x125f58['nodeName']['toLowerCase']()===_0x307b8b:0x1===_0x125f58['nodeType'])return!0x1;
_0x4f7a9e=_0x1fdb18='only'===_0x13a485&&!_0x4f7a9e&&'nextSibling';

}return!0x0;

}if(_0x4f7a9e=[_0x315b16?_0x2dac05['firstChild']:_0x2dac05['lastChild']],_0x315b16&&_0x44e005){
_0x125f58=_0x2dac05,_0x2740e1=_0x125f58[_0x5b445e]||(_0x125f58[_0x5b445e]={

}),_0x3aaa22=_0x2740e1[_0x125f58['uniqueID']]||(_0x2740e1[_0x125f58['uniqueID']]={

}),_0x192d1b=_0x3aaa22[_0x13a485]||[],_0x1dee75=(_0x14f652=_0x192d1b[0x0]===_0x2044e6&&_0x192d1b[0x1])&&_0x192d1b[0x2];
for(_0x125f58=_0x14f652&&_0x2dac05['childNodes'][_0x14f652];
_0x125f58=++_0x14f652&&_0x125f58&&_0x125f58[_0x1fdb18]||(_0x1dee75=_0x14f652=0x0)||_0x4f7a9e['pop']();
)if(0x1===_0x125f58['nodeType']&&++_0x1dee75&&_0x125f58===_0x302bd4){
_0x3aaa22[_0x13a485]=[_0x2044e6,_0x14f652,_0x1dee75];
break;

}
}else{
if(_0x44e005&&(_0x125f58=_0x302bd4,_0x2740e1=_0x125f58[_0x5b445e]||(_0x125f58[_0x5b445e]={

}),_0x3aaa22=_0x2740e1[_0x125f58['uniqueID']]||(_0x2740e1[_0x125f58['uniqueID']]={

}),_0x192d1b=_0x3aaa22[_0x13a485]||[],_0x14f652=_0x192d1b[0x0]===_0x2044e6&&_0x192d1b[0x1],_0x1dee75=_0x14f652),!0x1===_0x1dee75){
for(;
(_0x125f58=++_0x14f652&&_0x125f58&&_0x125f58[_0x1fdb18]||(_0x1dee75=_0x14f652=0x0)||_0x4f7a9e['pop']())&&(!(_0x7e4cee?_0x125f58['nodeName']['toLowerCase']()===_0x307b8b:0x1===_0x125f58['nodeType'])||!++_0x1dee75||!(_0x44e005&&(_0x2740e1=_0x125f58[_0x5b445e]||(_0x125f58[_0x5b445e]={

}),_0x3aaa22=_0x2740e1[_0x125f58['uniqueID']]||(_0x2740e1[_0x125f58['uniqueID']]={

}),_0x3aaa22[_0x13a485]=[_0x2044e6,_0x1dee75]),_0x125f58===_0x302bd4));
);

}
}return _0x1dee75-=_0x5be509,_0x1dee75===_0x3f9db3||0x0===_0x1dee75%_0x3f9db3&&0x0<=_0x1dee75/_0x3f9db3;

}
};

},'PSEUDO':function(_0x3a2e33,_0x1bbbbe){
var _0x3b6d92,_0xcf0169=_0xcf8362['pseudos'][_0x3a2e33]||_0xcf8362['setFilters'][_0x3a2e33['toLowerCase']()]||_0x5263b1['error']('unsupported\x20pseudo:\x20'+_0x3a2e33);
return _0xcf0169[_0x5b445e]?_0xcf0169(_0x1bbbbe):0x1<_0xcf0169['length']?(_0x3b6d92=[_0x3a2e33,_0x3a2e33,'',_0x1bbbbe],_0xcf8362['setFilters']['hasOwnProperty'](_0x3a2e33['toLowerCase']())?_0x23b1db(function(_0x39ca35,_0x45433e){
for(var _0x1f776c,_0x395e52=_0xcf0169(_0x39ca35,_0x1bbbbe),_0x599ea6=_0x395e52['length'];
_0x599ea6--;
)_0x1f776c=_0x301c23(_0x39ca35,_0x395e52[_0x599ea6]),_0x39ca35[_0x1f776c]=!(_0x45433e[_0x1f776c]=_0x395e52[_0x599ea6]);

}):function(_0x48f720){
return _0xcf0169(_0x48f720,0x0,_0x3b6d92);

}):_0xcf0169;

}
},'pseudos':{
'not':_0x23b1db(function(_0x336c1d){
var _0x57508f=[],_0x206281=[],_0x4232c3=_0x5325af(_0x336c1d['replace'](_0x8c79e4,'$1'));
return _0x4232c3[_0x5b445e]?_0x23b1db(function(_0x49407e,_0x5a0c60,_0x14a5b3,_0x39c00f){
var _0x34ca84;
_0x14a5b3=_0x4232c3(_0x49407e,null,_0x39c00f,[]);
for(_0x39c00f=_0x49407e['length'];
_0x39c00f--;
)(_0x34ca84=_0x14a5b3[_0x39c00f])&&(_0x49407e[_0x39c00f]=!(_0x5a0c60[_0x39c00f]=_0x34ca84));

}):function(_0x8922b8,_0x5500b2,_0x1202ed){
return _0x57508f[0x0]=_0x8922b8,_0x4232c3(_0x57508f,null,_0x1202ed,_0x206281),_0x57508f[0x0]=null,!_0x206281['pop']();

};

}),'has':_0x23b1db(function(_0x58405f){
return function(_0x4fe416){
return 0x0<_0x5263b1(_0x58405f,_0x4fe416)['length'];

};

}),'contains':_0x23b1db(function(_0x2248dc){
return _0x2248dc=_0x2248dc['replace'](_0x507575,_0xb2f5fe),function(_0x4a4601){
return-0x1<(_0x4a4601['textContent']||_0x4a4601['innerText']||_0x5df105(_0x4a4601))['indexOf'](_0x2248dc);

};

}),'lang':_0x23b1db(function(_0x938e89){
return _0x41ea42['test'](_0x938e89||'')||_0x5263b1['error']('unsupported\x20lang:\x20'+_0x938e89),_0x938e89=_0x938e89['replace'](_0x507575,_0xb2f5fe)['toLowerCase'](),function(_0x513ea0){
var _0x570e65;
do if(_0x570e65=_0x1d3cde?_0x513ea0['lang']:_0x513ea0['getAttribute']('xml:lang')||_0x513ea0['getAttribute']('lang'))return _0x570e65=_0x570e65['toLowerCase'](),_0x570e65===_0x938e89||0x0===_0x570e65['indexOf'](_0x938e89+'-');
while((_0x513ea0=_0x513ea0['parentNode'])&&0x1===_0x513ea0['nodeType']);
return!0x1;

};

}),'target':function(_0x49ed6e){
var _0x254fb2=_0x45f7a7['location']&&_0x45f7a7['location']['hash'];
return _0x254fb2&&_0x254fb2['slice'](0x1)===_0x49ed6e['id'];

},'root':function(_0x3da07b){
return _0x3da07b===_0x40f6d1;

},'focus':function(_0x2c1a4e){
return _0x2c1a4e===_0x46de8d['activeElement']&&(!_0x46de8d['hasFocus']||_0x46de8d['hasFocus']())&&!(!_0x2c1a4e['type']&&!_0x2c1a4e['href']&&!~_0x2c1a4e['tabIndex']);

},'enabled':_0x1e30e6(!0x1),'disabled':_0x1e30e6(!0x0),'checked':function(_0x341539){
var _0x2cc83e=_0x341539['nodeName']['toLowerCase']();
return'input'===_0x2cc83e&&!!_0x341539['checked']||'option'===_0x2cc83e&&!!_0x341539['selected'];

},'selected':function(_0x100110){
return _0x100110['parentNode']&&_0x100110['parentNode']['selectedIndex'],!0x0===_0x100110['selected'];

},'empty':function(_0x5e2f6d){
for(_0x5e2f6d=_0x5e2f6d['firstChild'];
_0x5e2f6d;
_0x5e2f6d=_0x5e2f6d['nextSibling'])if(0x6>_0x5e2f6d['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x54bf60){
return!_0xcf8362['pseudos']['empty'](_0x54bf60);

},'header':function(_0x2f9bc6){
return _0x458c5c['test'](_0x2f9bc6['nodeName']);

},'input':function(_0x27647d){
return _0x19a464['test'](_0x27647d['nodeName']);

},'button':function(_0xe2a2fd){
var _0x3c32dd=_0xe2a2fd['nodeName']['toLowerCase']();
return'input'===_0x3c32dd&&'button'===_0xe2a2fd['type']||'button'===_0x3c32dd;

},'text':function(_0x3c3261){
var _0x4936d8;
return'input'===_0x3c3261['nodeName']['toLowerCase']()&&'text'===_0x3c3261['type']&&(null==(_0x4936d8=_0x3c3261['getAttribute']('type'))||'text'===_0x4936d8['toLowerCase']());

},'first':_0x486ee8(function(){
return[0x0];

}),'last':_0x486ee8(function(_0x12ae03,_0x4a3371){
return[_0x4a3371-0x1];

}),'eq':_0x486ee8(function(_0x229504,_0x49379b,_0x4b930f){
return[0x0>_0x4b930f?_0x4b930f+_0x49379b:_0x4b930f];

}),'even':_0x486ee8(function(_0xd6ea58,_0x461632){
for(var _0x2e5002=0x0;
_0x2e5002<_0x461632;
_0x2e5002+=0x2)_0xd6ea58['push'](_0x2e5002);
return _0xd6ea58;

}),'odd':_0x486ee8(function(_0x461cbc,_0x2c345a){
for(var _0x197eb5=0x1;
_0x197eb5<_0x2c345a;
_0x197eb5+=0x2)_0x461cbc['push'](_0x197eb5);
return _0x461cbc;

}),'lt':_0x486ee8(function(_0x215c66,_0x4dacce,_0x51309f){
for(_0x4dacce=0x0>_0x51309f?_0x51309f+_0x4dacce:_0x51309f;
0x0<=--_0x4dacce;
)_0x215c66['push'](_0x4dacce);
return _0x215c66;

}),'gt':_0x486ee8(function(_0x55bcf5,_0x23697c,_0x573978){
for(_0x573978=0x0>_0x573978?_0x573978+_0x23697c:_0x573978;
++_0x573978<_0x23697c;
)_0x55bcf5['push'](_0x573978);
return _0x55bcf5;

})
}
},_0xcf8362['pseudos']['nth']=_0xcf8362['pseudos']['eq'];
for(_0x48bc80 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0xcf8362['pseudos'][_0x48bc80]=_0x55a1da(_0x48bc80);
for(_0x48bc80 in{
'submit':!0x0,'reset':!0x0
})_0xcf8362['pseudos'][_0x48bc80]=_0x5432fd(_0x48bc80);
_0x14c9d3['prototype']=_0xcf8362['filters']=_0xcf8362['pseudos'],_0xcf8362['setFilters']=new _0x14c9d3(),_0xba0a6d=_0x5263b1['tokenize']=function(_0x497180,_0x5e7a40){
var _0x4b37ec,_0x40f413,_0x30742e,_0x2223cc,_0x9ccebb,_0x427022,_0x1bf085;
if(_0x9ccebb=_0x31e211[_0x497180+'\x20'])return _0x5e7a40?0x0:_0x9ccebb['slice'](0x0);
_0x9ccebb=_0x497180,_0x427022=[];
for(_0x1bf085=_0xcf8362['preFilter'];
_0x9ccebb;
){
_0x4b37ec&&!(_0x40f413=_0x54d3de['exec'](_0x9ccebb))||(_0x40f413&&(_0x9ccebb=_0x9ccebb['slice'](_0x40f413[0x0]['length'])||_0x9ccebb),_0x427022['push'](_0x30742e=[])),_0x4b37ec=!0x1,(_0x40f413=_0x28affb['exec'](_0x9ccebb))&&(_0x4b37ec=_0x40f413['shift'](),_0x30742e['push']({
'value':_0x4b37ec,'type':_0x40f413[0x0]['replace'](_0x8c79e4,'\x20')
}),_0x9ccebb=_0x9ccebb['slice'](_0x4b37ec['length']));
for(_0x2223cc in _0xcf8362['filter'])!(_0x40f413=_0x1b5737[_0x2223cc]['exec'](_0x9ccebb))||_0x1bf085[_0x2223cc]&&!(_0x40f413=_0x1bf085[_0x2223cc](_0x40f413))||(_0x4b37ec=_0x40f413['shift'](),_0x30742e['push']({
'value':_0x4b37ec,'type':_0x2223cc,'matches':_0x40f413
}),_0x9ccebb=_0x9ccebb['slice'](_0x4b37ec['length']));
if(!_0x4b37ec)break;

}return _0x5e7a40?_0x9ccebb['length']:_0x9ccebb?_0x5263b1['error'](_0x497180):_0x31e211(_0x497180,_0x427022)['slice'](0x0);

},_0x2ab944=(_0x5325af=_0x5263b1['compile']=function(_0xb5cafc,_0x373a30){
var _0x4aafeb,_0x2c78c6=[],_0x2bec1f=[],_0x4f179c=_0x27700a[_0xb5cafc+'\x20'];
if(!_0x4f179c){
_0x373a30||(_0x373a30=_0xba0a6d(_0xb5cafc));
for(_0x4aafeb=_0x373a30['length'];
_0x4aafeb--;
)_0x4f179c=_0x2e7aaf(_0x373a30[_0x4aafeb]),_0x4f179c[_0x5b445e]?_0x2c78c6['push'](_0x4f179c):_0x2bec1f['push'](_0x4f179c);
_0x4aafeb=_0x27700a;
var _0xbddbad=0x0<_0x2c78c6['length'],_0x2f3e1a=0x0<_0x2bec1f['length'],_0x4f179c=function(_0x2bcf29,_0x4db4b4,_0x433c9c,_0x4fc0bc,_0x5ad547){
var _0x2f9462,_0x109b9f,_0x222933,_0x20aaf5=0x0,_0x749de9='0',_0x5482d1=_0x2bcf29&&[],_0x41b071=[],_0x17d8bc=_0x24413b,_0x12c5c7=_0x2bcf29||_0x2f3e1a&&_0xcf8362['find']['TAG']('*',_0x5ad547),_0x3cdcb3=_0x2044e6+=null==_0x17d8bc?0x1:Math['random']()||0.1,_0x65a932=_0x12c5c7['length'];
for(_0x5ad547&&(_0x24413b=_0x4db4b4===_0x46de8d||_0x4db4b4||_0x5ad547);
_0x749de9!==_0x65a932&&null!=(_0x2f9462=_0x12c5c7[_0x749de9]);
_0x749de9++){
if(_0x2f3e1a&&_0x2f9462){
_0x109b9f=0x0;
for(_0x4db4b4||_0x2f9462['ownerDocument']===_0x46de8d||(_0xef17fd(_0x2f9462),_0x433c9c=!_0x1d3cde);
_0x222933=_0x2bec1f[_0x109b9f++];
)if(_0x222933(_0x2f9462,_0x4db4b4||_0x46de8d,_0x433c9c)){
_0x4fc0bc['push'](_0x2f9462);
break;

}_0x5ad547&&(_0x2044e6=_0x3cdcb3);

}_0xbddbad&&((_0x2f9462=!_0x222933&&_0x2f9462)&&_0x20aaf5--,_0x2bcf29&&_0x5482d1['push'](_0x2f9462));

}if(_0x20aaf5+=_0x749de9,_0xbddbad&&_0x749de9!==_0x20aaf5){
for(_0x109b9f=0x0;
_0x222933=_0x2c78c6[_0x109b9f++];
)_0x222933(_0x5482d1,_0x41b071,_0x4db4b4,_0x433c9c);
if(_0x2bcf29){
if(0x0<_0x20aaf5){
for(;
_0x749de9--;
)_0x5482d1[_0x749de9]||_0x41b071[_0x749de9]||(_0x41b071[_0x749de9]=_0x4344fa['call'](_0x4fc0bc));

}_0x41b071=_0x11d2d8(_0x41b071);

}_0x5635c9['apply'](_0x4fc0bc,_0x41b071),_0x5ad547&&!_0x2bcf29&&0x0<_0x41b071['length']&&0x1<_0x20aaf5+_0x2c78c6['length']&&_0x5263b1['uniqueSort'](_0x4fc0bc);

}return _0x5ad547&&(_0x2044e6=_0x3cdcb3,_0x24413b=_0x17d8bc),_0x5482d1;

},_0x4f179c=_0xbddbad?_0x23b1db(_0x4f179c):_0x4f179c,_0x4f179c=_0x4aafeb(_0xb5cafc,_0x4f179c);
_0x4f179c['selector']=_0xb5cafc;

}return _0x4f179c;

},_0x3e4ec5=_0x5263b1['select']=function(_0x32a1da,_0xfacc4a,_0x1d97ef,_0x328dce){
var _0x9c757,_0x3e990c,_0x342991,_0x5ed535,_0x56af15,_0x17e7e8='function'==typeof _0x32a1da&&_0x32a1da,_0x3be951=!_0x328dce&&_0xba0a6d(_0x32a1da=_0x17e7e8['selector']||_0x32a1da);
if(_0x1d97ef=_0x1d97ef||[],0x1===_0x3be951['length']){
if(_0x3e990c=_0x3be951[0x0]=_0x3be951[0x0]['slice'](0x0),0x2<_0x3e990c['length']&&'ID'===(_0x342991=_0x3e990c[0x0])['type']&&0x9===_0xfacc4a['nodeType']&&_0x1d3cde&&_0xcf8362['relative'][_0x3e990c[0x1]['type']]){
if(_0xfacc4a=(_0xcf8362['find']['ID'](_0x342991['matches'][0x0]['replace'](_0x507575,_0xb2f5fe),_0xfacc4a)||[])[0x0],!_0xfacc4a)return _0x1d97ef;
_0x17e7e8&&(_0xfacc4a=_0xfacc4a['parentNode']),_0x32a1da=_0x32a1da['slice'](_0x3e990c['shift']()['value']['length']);

}for(_0x9c757=_0x1b5737['needsContext']['test'](_0x32a1da)?0x0:_0x3e990c['length'];
_0x9c757--&&!(_0x342991=_0x3e990c[_0x9c757],_0xcf8362['relative'][_0x5ed535=_0x342991['type']]);
)if((_0x56af15=_0xcf8362['find'][_0x5ed535])&&(_0x328dce=_0x56af15(_0x342991['matches'][0x0]['replace'](_0x507575,_0xb2f5fe),_0x140223['test'](_0x3e990c[0x0]['type'])&&_0x5ce186(_0xfacc4a['parentNode'])||_0xfacc4a))){
if(_0x3e990c['splice'](_0x9c757,0x1),_0x32a1da=_0x328dce['length']&&_0x5adfff(_0x3e990c),!_0x32a1da)return _0x5635c9['apply'](_0x1d97ef,_0x328dce),_0x1d97ef;
break;

}
}return(_0x17e7e8||_0x5325af(_0x32a1da,_0x3be951))(_0x328dce,_0xfacc4a,!_0x1d3cde,_0x1d97ef,!_0xfacc4a||_0x140223['test'](_0x32a1da)&&_0x5ce186(_0xfacc4a['parentNode'])||_0xfacc4a),_0x1d97ef;

},_0x109b58['sortStable']=_0x5b445e['split']('')['sort'](_0x256f08)['join']('')===_0x5b445e,_0x109b58['detectDuplicates']=!!_0x5878b8,_0xef17fd(),_0x109b58['sortDetached']=_0x25ec86(function(_0x4e6688){
return 0x1&_0x4e6688['compareDocumentPosition'](_0x46de8d['createElement']('fieldset'));

}),_0x25ec86(function(_0x3c9c8e){
return _0x3c9c8e['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x3c9c8e['firstChild']['getAttribute']('href');

})||_0xe4db35('type|href|height|width',function(_0x42b305,_0x41c735,_0x37dcca){
if(!_0x37dcca)return _0x42b305['getAttribute'](_0x41c735,'type'===_0x41c735['toLowerCase']()?0x1:0x2);

}),_0x109b58['attributes']&&_0x25ec86(function(_0x3df1a6){
return _0x3df1a6['innerHTML']='<input/>',_0x3df1a6['firstChild']['setAttribute']('value',''),''===_0x3df1a6['firstChild']['getAttribute']('value');

})||_0xe4db35('value',function(_0x4e4ba8,_0x42bfce,_0x5df86a){
if(!_0x5df86a&&'input'===_0x4e4ba8['nodeName']['toLowerCase']())return _0x4e4ba8['defaultValue'];

}),_0x25ec86(function(_0x578a32){
return null==_0x578a32['getAttribute']('disabled');

})||_0xe4db35('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x2233a4,_0x3f05f7,_0x39e370){
var _0x5440f1;
if(!_0x39e370)return!0x0===_0x2233a4[_0x3f05f7]?_0x3f05f7['toLowerCase']():(_0x5440f1=_0x2233a4['getAttributeNode'](_0x3f05f7))&&_0x5440f1['specified']?_0x5440f1['value']:null;

}),_0x5263b1),_0x50e19a['find']=_0x2ab944,_0x50e19a['expr']=_0x2ab944['selectors'],_0x50e19a['expr'][':']=_0x50e19a['expr']['pseudos'],_0x50e19a['uniqueSort']=_0x50e19a['unique']=_0x2ab944['uniqueSort'],_0x50e19a['text']=_0x2ab944['getText'],_0x50e19a['isXMLDoc']=_0x2ab944['isXML'],_0x50e19a['contains']=_0x2ab944['contains'],_0x50e19a['escapeSelector']=_0x2ab944['escape'];
var _0x2d9622=function(_0x32a166,_0x51cafa,_0x40833d){
for(var _0x126e44=[],_0x2c082a=void 0x0!==_0x40833d;
(_0x32a166=_0x32a166[_0x51cafa])&&0x9!==_0x32a166['nodeType'];
)if(0x1===_0x32a166['nodeType']){
if(_0x2c082a&&_0x50e19a(_0x32a166)['is'](_0x40833d))break;
_0x126e44['push'](_0x32a166);

}return _0x126e44;

},_0x4c7c92=function(_0x509652,_0x3eec69){
for(var _0x3d39f7=[];
_0x509652;
_0x509652=_0x509652['nextSibling'])0x1===_0x509652['nodeType']&&_0x509652!==_0x3eec69&&_0x3d39f7['push'](_0x509652);
return _0x3d39f7;

},_0x4e71c2=_0x50e19a['expr']['match']['needsContext'],_0xc87b26=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x5e15f7=/^.[^:#\[\.,]*$/;
_0x50e19a['filter']=function(_0x148271,_0x3ee254,_0xdf6772){
var _0xee40fb=_0x3ee254[0x0];
return _0xdf6772&&(_0x148271=':not('+_0x148271+')'),0x1===_0x3ee254['length']&&0x1===_0xee40fb['nodeType']?_0x50e19a['find']['matchesSelector'](_0xee40fb,_0x148271)?[_0xee40fb]:[]:_0x50e19a['find']['matches'](_0x148271,_0x50e19a['grep'](_0x3ee254,function(_0x2b5247){
return 0x1===_0x2b5247['nodeType'];

}));

},_0x50e19a['fn']['extend']({
'find':function(_0x27dfa0){
var _0x36a2e8,_0x3e03c8,_0x26243f=this['length'],_0x191964=this;
if('string'!=typeof _0x27dfa0)return this['pushStack'](_0x50e19a(_0x27dfa0)['filter'](function(){
for(_0x36a2e8=0x0;
_0x36a2e8<_0x26243f;
_0x36a2e8++)if(_0x50e19a['contains'](_0x191964[_0x36a2e8],this))return!0x0;

}));
_0x3e03c8=this['pushStack']([]);
for(_0x36a2e8=0x0;
_0x36a2e8<_0x26243f;
_0x36a2e8++)_0x50e19a['find'](_0x27dfa0,_0x191964[_0x36a2e8],_0x3e03c8);
return 0x1<_0x26243f?_0x50e19a['uniqueSort'](_0x3e03c8):_0x3e03c8;

},'filter':function(_0x4d4ee5){
return this['pushStack'](_0x2d22ba(this,_0x4d4ee5||[],!0x1));

},'not':function(_0x1a7451){
return this['pushStack'](_0x2d22ba(this,_0x1a7451||[],!0x0));

},'is':function(_0x41b62b){
return!!_0x2d22ba(this,'string'==typeof _0x41b62b&&_0x4e71c2['test'](_0x41b62b)?_0x50e19a(_0x41b62b):_0x41b62b||[],!0x1)['length'];

}
});
var _0x3987b6,_0x279147=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x50e19a['fn']['init']=function(_0x2f2c84,_0x25a2ed,_0xd0ca50){
var _0x241d15,_0x2538d9;
if(!_0x2f2c84)return this;
if(_0xd0ca50=_0xd0ca50||_0x3987b6,'string'==typeof _0x2f2c84){
if(_0x241d15='<'===_0x2f2c84[0x0]&&'>'===_0x2f2c84[_0x2f2c84['length']-0x1]&&0x3<=_0x2f2c84['length']?[null,_0x2f2c84,null]:_0x279147['exec'](_0x2f2c84),!_0x241d15||!_0x241d15[0x1]&&_0x25a2ed)return!_0x25a2ed||_0x25a2ed['jquery']?(_0x25a2ed||_0xd0ca50)['find'](_0x2f2c84):this['constructor'](_0x25a2ed)['find'](_0x2f2c84);
if(_0x241d15[0x1]){
if(_0x25a2ed=_0x25a2ed instanceof _0x50e19a?_0x25a2ed[0x0]:_0x25a2ed,_0x50e19a['merge'](this,_0x50e19a['parseHTML'](_0x241d15[0x1],_0x25a2ed&&_0x25a2ed['nodeType']?_0x25a2ed['ownerDocument']||_0x25a2ed:_0x268e76,!0x0)),_0xc87b26['test'](_0x241d15[0x1])&&_0x50e19a['isPlainObject'](_0x25a2ed)){
for(_0x241d15 in _0x25a2ed)_0x50e19a['isFunction'](this[_0x241d15])?this[_0x241d15](_0x25a2ed[_0x241d15]):this['attr'](_0x241d15,_0x25a2ed[_0x241d15]);

}return this;

}return _0x2538d9=_0x268e76['getElementById'](_0x241d15[0x2]),_0x2538d9&&(this[0x0]=_0x2538d9,this['length']=0x1),this;

}return _0x2f2c84['nodeType']?(this[0x0]=_0x2f2c84,this['length']=0x1,this):_0x50e19a['isFunction'](_0x2f2c84)?void 0x0!==_0xd0ca50['ready']?_0xd0ca50['ready'](_0x2f2c84):_0x2f2c84(_0x50e19a):_0x50e19a['makeArray'](_0x2f2c84,this);

})['prototype']=_0x50e19a['fn'],_0x3987b6=_0x50e19a(_0x268e76);
var _0x48b86b=/^(?:parents|prev(?:Until|All))/,_0x3419a7={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x50e19a['fn']['extend']({
'has':function(_0x4d8cc1){
var _0x3ba176=_0x50e19a(_0x4d8cc1,this),_0x4da305=_0x3ba176['length'];
return this['filter'](function(){
for(var _0x206682=0x0;
_0x206682<_0x4da305;
_0x206682++)if(_0x50e19a['contains'](this,_0x3ba176[_0x206682]))return!0x0;

});

},'closest':function(_0x1fd99a,_0x6bf8d0){
var _0x3fa2a1,_0x1d3649=0x0,_0x156507=this['length'],_0x551dd9=[],_0x54ba5f='string'!=typeof _0x1fd99a&&_0x50e19a(_0x1fd99a);
if(!_0x4e71c2['test'](_0x1fd99a)){
for(;
_0x1d3649<_0x156507;
_0x1d3649++)for(_0x3fa2a1=this[_0x1d3649];
_0x3fa2a1&&_0x3fa2a1!==_0x6bf8d0;
_0x3fa2a1=_0x3fa2a1['parentNode'])if(0xb>_0x3fa2a1['nodeType']&&(_0x54ba5f?-0x1<_0x54ba5f['index'](_0x3fa2a1):0x1===_0x3fa2a1['nodeType']&&_0x50e19a['find']['matchesSelector'](_0x3fa2a1,_0x1fd99a))){
_0x551dd9['push'](_0x3fa2a1);
break;

}
}return this['pushStack'](0x1<_0x551dd9['length']?_0x50e19a['uniqueSort'](_0x551dd9):_0x551dd9);

},'index':function(_0x541d43){
return _0x541d43?'string'==typeof _0x541d43?_0x44d517['call'](_0x50e19a(_0x541d43),this[0x0]):_0x44d517['call'](this,_0x541d43['jquery']?_0x541d43[0x0]:_0x541d43):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x50f378,_0x1216f7){
return this['pushStack'](_0x50e19a['uniqueSort'](_0x50e19a['merge'](this['get'](),_0x50e19a(_0x50f378,_0x1216f7))));

},'addBack':function(_0x5742cf){
return this['add'](null==_0x5742cf?this['prevObject']:this['prevObject']['filter'](_0x5742cf));

}
}),_0x50e19a['each']({
'parent':function(_0x4f944c){
return(_0x4f944c=_0x4f944c['parentNode'])&&0xb!==_0x4f944c['nodeType']?_0x4f944c:null;

},'parents':function(_0x4be5fd){
return _0x2d9622(_0x4be5fd,'parentNode');

},'parentsUntil':function(_0x1d4be0,_0x3580af,_0x3ddc1a){
return _0x2d9622(_0x1d4be0,'parentNode',_0x3ddc1a);

},'next':function(_0x5f4cbd){
return _0x3b56ea(_0x5f4cbd,'nextSibling');

},'prev':function(_0x57753b){
return _0x3b56ea(_0x57753b,'previousSibling');

},'nextAll':function(_0x2106ea){
return _0x2d9622(_0x2106ea,'nextSibling');

},'prevAll':function(_0x2d94de){
return _0x2d9622(_0x2d94de,'previousSibling');

},'nextUntil':function(_0x19c155,_0x4b9379,_0x29aca2){
return _0x2d9622(_0x19c155,'nextSibling',_0x29aca2);

},'prevUntil':function(_0x56c27c,_0x37dbca,_0x3e6f51){
return _0x2d9622(_0x56c27c,'previousSibling',_0x3e6f51);

},'siblings':function(_0x44ca3b){
return _0x4c7c92((_0x44ca3b['parentNode']||{

})['firstChild'],_0x44ca3b);

},'children':function(_0x523d8d){
return _0x4c7c92(_0x523d8d['firstChild']);

},'contents':function(_0x33d92d){
return _0x321314(_0x33d92d,'iframe')?_0x33d92d['contentDocument']:(_0x321314(_0x33d92d,'template')&&(_0x33d92d=_0x33d92d['content']||_0x33d92d),_0x50e19a['merge']([],_0x33d92d['childNodes']));

}
},function(_0x5ec03a,_0x571558){
_0x50e19a['fn'][_0x5ec03a]=function(_0x346c63,_0x4c4960){
var _0x283caa=_0x50e19a['map'](this,_0x571558,_0x346c63);
return'Until'!==_0x5ec03a['slice'](-0x5)&&(_0x4c4960=_0x346c63),_0x4c4960&&'string'==typeof _0x4c4960&&(_0x283caa=_0x50e19a['filter'](_0x4c4960,_0x283caa)),0x1<this['length']&&(_0x3419a7[_0x5ec03a]||_0x50e19a['uniqueSort'](_0x283caa),_0x48b86b['test'](_0x5ec03a)&&_0x283caa['reverse']()),this['pushStack'](_0x283caa);

};

});
var _0x4920ba=/[^\x20\t\r\n\f]+/g;
_0x50e19a['Callbacks']=function(_0x42d937){
var _0x34c7a8;
if('string'==typeof _0x42d937){
var _0x597ebb={

};
_0x34c7a8=(_0x50e19a['each'](_0x42d937['match'](_0x4920ba)||[],function(_0x589333,_0x558445){
_0x597ebb[_0x558445]=!0x0;

}),_0x597ebb);

}else _0x34c7a8=_0x50e19a['extend']({

},_0x42d937);
_0x42d937=_0x34c7a8;
var _0x41f870,_0x14b212,_0x7652ef,_0x22ad41,_0x54db30=[],_0x1ea8f6=[],_0x28e1f7=-0x1,_0x1ff3aa=function(){
_0x22ad41=_0x22ad41||_0x42d937['once'];
for(_0x7652ef=_0x41f870=!0x0;
_0x1ea8f6['length'];
_0x28e1f7=-0x1)for(_0x14b212=_0x1ea8f6['shift']();
++_0x28e1f7<_0x54db30['length'];
)!0x1===_0x54db30[_0x28e1f7]['apply'](_0x14b212[0x0],_0x14b212[0x1])&&_0x42d937['stopOnFalse']&&(_0x28e1f7=_0x54db30['length'],_0x14b212=!0x1);
_0x42d937['memory']||(_0x14b212=!0x1),_0x41f870=!0x1,_0x22ad41&&(_0x54db30=_0x14b212?[]:'');

},_0x121e60={
'add':function(){
return _0x54db30&&(_0x14b212&&!_0x41f870&&(_0x28e1f7=_0x54db30['length']-0x1,_0x1ea8f6['push'](_0x14b212)),function _0x4d887c(_0x4c7346){
_0x50e19a['each'](_0x4c7346,function(_0x14c093,_0x2043cd){
_0x50e19a['isFunction'](_0x2043cd)?_0x42d937['unique']&&_0x121e60['has'](_0x2043cd)||_0x54db30['push'](_0x2043cd):_0x2043cd&&_0x2043cd['length']&&'string'!==_0x50e19a['type'](_0x2043cd)&&_0x4d887c(_0x2043cd);

});

}(arguments),_0x14b212&&!_0x41f870&&_0x1ff3aa()),this;

},'remove':function(){
return _0x50e19a['each'](arguments,function(_0x22a335,_0x104141){
for(var _0x447940;
-0x1<(_0x447940=_0x50e19a['inArray'](_0x104141,_0x54db30,_0x447940));
)_0x54db30['splice'](_0x447940,0x1),_0x447940<=_0x28e1f7&&_0x28e1f7--;

}),this;

},'has':function(_0x4db8af){
return _0x4db8af?-0x1<_0x50e19a['inArray'](_0x4db8af,_0x54db30):0x0<_0x54db30['length'];

},'empty':function(){
return _0x54db30&&(_0x54db30=[]),this;

},'disable':function(){
return _0x22ad41=_0x1ea8f6=[],_0x54db30=_0x14b212='',this;

},'disabled':function(){
return!_0x54db30;

},'lock':function(){
return _0x22ad41=_0x1ea8f6=[],_0x14b212||_0x41f870||(_0x54db30=_0x14b212=''),this;

},'locked':function(){
return!!_0x22ad41;

},'fireWith':function(_0x259858,_0x3a8274){
return _0x22ad41||(_0x3a8274=_0x3a8274||[],_0x3a8274=[_0x259858,_0x3a8274['slice']?_0x3a8274['slice']():_0x3a8274],_0x1ea8f6['push'](_0x3a8274),_0x41f870||_0x1ff3aa()),this;

},'fire':function(){
return _0x121e60['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x7652ef;

}
};
return _0x121e60;

},_0x50e19a['extend']({
'Deferred':function(_0x4354d2){
var _0x202947=[['notify','progress',_0x50e19a['Callbacks']('memory'),_0x50e19a['Callbacks']('memory'),0x2],['resolve','done',_0x50e19a['Callbacks']('once\x20memory'),_0x50e19a['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x50e19a['Callbacks']('once\x20memory'),_0x50e19a['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2ff834='pending',_0xfdc129={
'state':function(){
return _0x2ff834;

},'always':function(){
return _0x1a60e1['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x5888fc){
return _0xfdc129['then'](null,_0x5888fc);

},'pipe':function(){
var _0x122aaa=arguments;
return _0x50e19a['Deferred'](function(_0x1e05ea){
_0x50e19a['each'](_0x202947,function(_0x96e417,_0x59e16b){
var _0x486ed5=_0x50e19a['isFunction'](_0x122aaa[_0x59e16b[0x4]])&&_0x122aaa[_0x59e16b[0x4]];
_0x1a60e1[_0x59e16b[0x1]](function(){
var _0x4d03f1=_0x486ed5&&_0x486ed5['apply'](this,arguments);
_0x4d03f1&&_0x50e19a['isFunction'](_0x4d03f1['promise'])?_0x4d03f1['promise']()['progress'](_0x1e05ea['notify'])['done'](_0x1e05ea['resolve'])['fail'](_0x1e05ea['reject']):_0x1e05ea[_0x59e16b[0x0]+'With'](this,_0x486ed5?[_0x4d03f1]:arguments);

});

}),_0x122aaa=null;

})['promise']();

},'then':function(_0x3240f5,_0x556c0d,_0x5403f4){
function _0x2606bf(_0x2cdda0,_0x146662,_0x3c550f,_0x5b18e8){
return function(){
var _0x4553dd=this,_0x318525=arguments,_0x5f0e38=function(){
var _0x49c0ac,_0x4e57ee;
if(!(_0x2cdda0<_0x5afa2d)){
if(_0x49c0ac=_0x3c550f['apply'](_0x4553dd,_0x318525),_0x49c0ac===_0x146662['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4e57ee=_0x49c0ac&&('object'==typeof _0x49c0ac||'function'==typeof _0x49c0ac)&&_0x49c0ac['then'],_0x50e19a['isFunction'](_0x4e57ee)?_0x5b18e8?_0x4e57ee['call'](_0x49c0ac,_0x2606bf(_0x5afa2d,_0x146662,_0x2572bd,_0x5b18e8),_0x2606bf(_0x5afa2d,_0x146662,_0x3e47fe,_0x5b18e8)):(_0x5afa2d++,_0x4e57ee['call'](_0x49c0ac,_0x2606bf(_0x5afa2d,_0x146662,_0x2572bd,_0x5b18e8),_0x2606bf(_0x5afa2d,_0x146662,_0x3e47fe,_0x5b18e8),_0x2606bf(_0x5afa2d,_0x146662,_0x2572bd,_0x146662['notifyWith']))):(_0x3c550f!==_0x2572bd&&(_0x4553dd=void 0x0,_0x318525=[_0x49c0ac]),(_0x5b18e8||_0x146662['resolveWith'])(_0x4553dd,_0x318525));

}
},_0x148910=_0x5b18e8?_0x5f0e38:function(){
try{
_0x5f0e38();

}catch(_0x59057d){
_0x50e19a['Deferred']['exceptionHook']&&_0x50e19a['Deferred']['exceptionHook'](_0x59057d,_0x148910['stackTrace']),_0x2cdda0+0x1>=_0x5afa2d&&(_0x3c550f!==_0x3e47fe&&(_0x4553dd=void 0x0,_0x318525=[_0x59057d]),_0x146662['rejectWith'](_0x4553dd,_0x318525));

}
};
_0x2cdda0?_0x148910():(_0x50e19a['Deferred']['getStackHook']&&(_0x148910['stackTrace']=_0x50e19a['Deferred']['getStackHook']()),_0x4bc946['setTimeout'](_0x148910));

};

}var _0x5afa2d=0x0;
return _0x50e19a['Deferred'](function(_0x4f163e){
_0x202947[0x0][0x3]['add'](_0x2606bf(0x0,_0x4f163e,_0x50e19a['isFunction'](_0x5403f4)?_0x5403f4:_0x2572bd,_0x4f163e['notifyWith'])),_0x202947[0x1][0x3]['add'](_0x2606bf(0x0,_0x4f163e,_0x50e19a['isFunction'](_0x3240f5)?_0x3240f5:_0x2572bd)),_0x202947[0x2][0x3]['add'](_0x2606bf(0x0,_0x4f163e,_0x50e19a['isFunction'](_0x556c0d)?_0x556c0d:_0x3e47fe));

})['promise']();

},'promise':function(_0x51ecb3){
return null!=_0x51ecb3?_0x50e19a['extend'](_0x51ecb3,_0xfdc129):_0xfdc129;

}
},_0x1a60e1={

};
return _0x50e19a['each'](_0x202947,function(_0x418e22,_0x1fce28){
var _0x25a08c=_0x1fce28[0x2],_0x4ccb4f=_0x1fce28[0x5];
_0xfdc129[_0x1fce28[0x1]]=_0x25a08c['add'],_0x4ccb4f&&_0x25a08c['add'](function(){
_0x2ff834=_0x4ccb4f;

},_0x202947[0x3-_0x418e22][0x2]['disable'],_0x202947[0x0][0x2]['lock']),_0x25a08c['add'](_0x1fce28[0x3]['fire']),_0x1a60e1[_0x1fce28[0x0]]=function(){
return _0x1a60e1[_0x1fce28[0x0]+'With'](this===_0x1a60e1?void 0x0:this,arguments),this;

},_0x1a60e1[_0x1fce28[0x0]+'With']=_0x25a08c['fireWith'];

}),_0xfdc129['promise'](_0x1a60e1),_0x4354d2&&_0x4354d2['call'](_0x1a60e1,_0x1a60e1),_0x1a60e1;

},'when':function(_0x3e2c19){
var _0xd8c7e=arguments['length'],_0x29c014=_0xd8c7e,_0x3336f9=Array(_0x29c014),_0x213e19=_0x4f7435['call'](arguments),_0x5b17bd=_0x50e19a['Deferred'](),_0x311fc2=function(_0x3a20e0){
return function(_0xca0de0){
_0x3336f9[_0x3a20e0]=this,_0x213e19[_0x3a20e0]=0x1<arguments['length']?_0x4f7435['call'](arguments):_0xca0de0,--_0xd8c7e||_0x5b17bd['resolveWith'](_0x3336f9,_0x213e19);

};

};
if(0x1>=_0xd8c7e&&(_0x4ead8b(_0x3e2c19,_0x5b17bd['done'](_0x311fc2(_0x29c014))['resolve'],_0x5b17bd['reject'],!_0xd8c7e),'pending'===_0x5b17bd['state']()||_0x50e19a['isFunction'](_0x213e19[_0x29c014]&&_0x213e19[_0x29c014]['then'])))return _0x5b17bd['then']();
for(;
_0x29c014--;
)_0x4ead8b(_0x213e19[_0x29c014],_0x311fc2(_0x29c014),_0x5b17bd['reject']);
return _0x5b17bd['promise']();

}
});
var _0x444825=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x50e19a['Deferred']['exceptionHook']=function(_0x1530da,_0x79f24f){
_0x4bc946['console']&&_0x4bc946['console']['warn']&&_0x1530da&&_0x444825['test'](_0x1530da['name'])&&_0x4bc946['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x1530da['message'],_0x1530da['stack'],_0x79f24f);

},_0x50e19a['readyException']=function(_0x39a4ad){
_0x4bc946['setTimeout'](function(){
throw _0x39a4ad;

});

};
var _0x3a9f1e=_0x50e19a['Deferred']();
_0x50e19a['fn']['ready']=function(_0x59bbb5){
return _0x3a9f1e['then'](_0x59bbb5)['catch'](function(_0x417ba5){
_0x50e19a['readyException'](_0x417ba5);

}),this;

},_0x50e19a['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1b3451){
(!0x0===_0x1b3451?--_0x50e19a['readyWait']:_0x50e19a['isReady'])||(_0x50e19a['isReady']=!0x0,!0x0!==_0x1b3451&&0x0<--_0x50e19a['readyWait']||_0x3a9f1e['resolveWith'](_0x268e76,[_0x50e19a]));

}
}),_0x50e19a['ready']['then']=_0x3a9f1e['then'],'complete'===_0x268e76['readyState']||'loading'!==_0x268e76['readyState']&&!_0x268e76['documentElement']['doScroll']?_0x4bc946['setTimeout'](_0x50e19a['ready']):(_0x268e76['addEventListener']('DOMContentLoaded',_0x1f5ad0),_0x4bc946['addEventListener']('load',_0x1f5ad0));
var _0x43923d=function(_0x30ae59,_0x1f65e4,_0x3ecb70,_0x3d0ff4,_0x1356cc,_0x395ee5,_0x3d685f){
var _0x30e713=0x0,_0x4e42e3=_0x30ae59['length'],_0x3a8506=null==_0x3ecb70;
if('object'===_0x50e19a['type'](_0x3ecb70)){
for(_0x30e713 in(_0x1356cc=!0x0,_0x3ecb70))_0x43923d(_0x30ae59,_0x1f65e4,_0x30e713,_0x3ecb70[_0x30e713],!0x0,_0x395ee5,_0x3d685f);

}else{
if(void 0x0!==_0x3d0ff4&&(_0x1356cc=!0x0,_0x50e19a['isFunction'](_0x3d0ff4)||(_0x3d685f=!0x0),_0x3a8506&&(_0x3d685f?(_0x1f65e4['call'](_0x30ae59,_0x3d0ff4),_0x1f65e4=null):(_0x3a8506=_0x1f65e4,_0x1f65e4=function(_0x47ec7f,_0x1006a3,_0x3f73bf){
return _0x3a8506['call'](_0x50e19a(_0x47ec7f),_0x3f73bf);

})),_0x1f65e4)){
for(;
_0x30e713<_0x4e42e3;
_0x30e713++)_0x1f65e4(_0x30ae59[_0x30e713],_0x3ecb70,_0x3d685f?_0x3d0ff4:_0x3d0ff4['call'](_0x30ae59[_0x30e713],_0x30e713,_0x1f65e4(_0x30ae59[_0x30e713],_0x3ecb70)));

}
}return _0x1356cc?_0x30ae59:_0x3a8506?_0x1f65e4['call'](_0x30ae59):_0x4e42e3?_0x1f65e4(_0x30ae59[0x0],_0x3ecb70):_0x395ee5;

},_0x2588e9=function(_0x6be838){
return 0x1===_0x6be838['nodeType']||0x9===_0x6be838['nodeType']||!+_0x6be838['nodeType'];

};
_0x259dc2['uid']=0x1,_0x259dc2['prototype']={
'cache':function(_0x5162d1){
var _0x4c39ec=_0x5162d1[this['expando']];
return _0x4c39ec||(_0x4c39ec={

},_0x2588e9(_0x5162d1)&&(_0x5162d1['nodeType']?_0x5162d1[this['expando']]=_0x4c39ec:Object['defineProperty'](_0x5162d1,this['expando'],{
'value':_0x4c39ec,'configurable':!0x0
}))),_0x4c39ec;

},'set':function(_0x275d60,_0x19b9d0,_0x1dd7c9){
var _0x3c10f3;
_0x275d60=this['cache'](_0x275d60);
if('string'==typeof _0x19b9d0)_0x275d60[_0x50e19a['camelCase'](_0x19b9d0)]=_0x1dd7c9;
else{
for(_0x3c10f3 in _0x19b9d0)_0x275d60[_0x50e19a['camelCase'](_0x3c10f3)]=_0x19b9d0[_0x3c10f3];

}return _0x275d60;

},'get':function(_0x2ace43,_0x453a85){
return void 0x0===_0x453a85?this['cache'](_0x2ace43):_0x2ace43[this['expando']]&&_0x2ace43[this['expando']][_0x50e19a['camelCase'](_0x453a85)];

},'access':function(_0x20616d,_0x1e4f08,_0x29fbfe){
return void 0x0===_0x1e4f08||_0x1e4f08&&'string'==typeof _0x1e4f08&&void 0x0===_0x29fbfe?this['get'](_0x20616d,_0x1e4f08):(this['set'](_0x20616d,_0x1e4f08,_0x29fbfe),void 0x0!==_0x29fbfe?_0x29fbfe:_0x1e4f08);

},'remove':function(_0x1bcc80,_0x1143d6){
var _0xf06a4a,_0x27f078=_0x1bcc80[this['expando']];
if(void 0x0!==_0x27f078){
if(void 0x0!==_0x1143d6){
Array['isArray'](_0x1143d6)?_0x1143d6=_0x1143d6['map'](_0x50e19a['camelCase']):(_0x1143d6=_0x50e19a['camelCase'](_0x1143d6),_0x1143d6=_0x1143d6 in _0x27f078?[_0x1143d6]:_0x1143d6['match'](_0x4920ba)||[]);
for(_0xf06a4a=_0x1143d6['length'];
_0xf06a4a--;
)delete _0x27f078[_0x1143d6[_0xf06a4a]];

}(void 0x0===_0x1143d6||_0x50e19a['isEmptyObject'](_0x27f078))&&(_0x1bcc80['nodeType']?_0x1bcc80[this['expando']]=void 0x0:delete _0x1bcc80[this['expando']]);

}
},'hasData':function(_0xa99632){
return _0xa99632=_0xa99632[this['expando']],void 0x0!==_0xa99632&&!_0x50e19a['isEmptyObject'](_0xa99632);

}
};
var _0x11dc0e=new _0x259dc2(),_0x3f77a0=new _0x259dc2(),_0x300628=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x5202de=/[A-Z]/g;
_0x50e19a['extend']({
'hasData':function(_0x51566f){
return _0x3f77a0['hasData'](_0x51566f)||_0x11dc0e['hasData'](_0x51566f);

},'data':function(_0x112eae,_0x482993,_0x2f9970){
return _0x3f77a0['access'](_0x112eae,_0x482993,_0x2f9970);

},'removeData':function(_0x1d8b85,_0x3c442b){
_0x3f77a0['remove'](_0x1d8b85,_0x3c442b);

},'_data':function(_0x391662,_0x5c2132,_0x4608ef){
return _0x11dc0e['access'](_0x391662,_0x5c2132,_0x4608ef);

},'_removeData':function(_0x5e63a1,_0x3c743c){
_0x11dc0e['remove'](_0x5e63a1,_0x3c743c);

}
}),_0x50e19a['fn']['extend']({
'data':function(_0x5145c9,_0x550e8c){
var _0x509397,_0x6e409a,_0x21693e,_0x479024=this[0x0],_0x5864d7=_0x479024&&_0x479024['attributes'];
if(void 0x0===_0x5145c9){
if(this['length']&&(_0x21693e=_0x3f77a0['get'](_0x479024),0x1===_0x479024['nodeType']&&!_0x11dc0e['get'](_0x479024,'hasDataAttrs'))){
for(_0x509397=_0x5864d7['length'];
_0x509397--;
)_0x5864d7[_0x509397]&&(_0x6e409a=_0x5864d7[_0x509397]['name'],0x0===_0x6e409a['indexOf']('data-')&&(_0x6e409a=_0x50e19a['camelCase'](_0x6e409a['slice'](0x5)),_0x10f3b3(_0x479024,_0x6e409a,_0x21693e[_0x6e409a])));
_0x11dc0e['set'](_0x479024,'hasDataAttrs',!0x0);

}return _0x21693e;

}return'object'==typeof _0x5145c9?this['each'](function(){
_0x3f77a0['set'](this,_0x5145c9);

}):_0x43923d(this,function(_0x28c014){
var _0x35c0ad;
if(_0x479024&&void 0x0===_0x28c014){
if((_0x35c0ad=_0x3f77a0['get'](_0x479024,_0x5145c9),void 0x0!==_0x35c0ad)||(_0x35c0ad=_0x10f3b3(_0x479024,_0x5145c9),void 0x0!==_0x35c0ad))return _0x35c0ad;

}else this['each'](function(){
_0x3f77a0['set'](this,_0x5145c9,_0x28c014);

});

},null,_0x550e8c,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0xd8f5e9){
return this['each'](function(){
_0x3f77a0['remove'](this,_0xd8f5e9);

});

}
}),_0x50e19a['extend']({
'queue':function(_0x21258e,_0x2b9442,_0x506985){
var _0x15b153;
if(_0x21258e)return _0x2b9442=(_0x2b9442||'fx')+'queue',_0x15b153=_0x11dc0e['get'](_0x21258e,_0x2b9442),_0x506985&&(!_0x15b153||Array['isArray'](_0x506985)?_0x15b153=_0x11dc0e['access'](_0x21258e,_0x2b9442,_0x50e19a['makeArray'](_0x506985)):_0x15b153['push'](_0x506985)),_0x15b153||[];

},'dequeue':function(_0x299e59,_0x24f977){
_0x24f977=_0x24f977||'fx';
var _0x58da81=_0x50e19a['queue'](_0x299e59,_0x24f977),_0x5ff89=_0x58da81['length'],_0x6f8a50=_0x58da81['shift'](),_0x21ce60=_0x50e19a['_queueHooks'](_0x299e59,_0x24f977),_0x5a154e=function(){
_0x50e19a['dequeue'](_0x299e59,_0x24f977);

};
'inprogress'===_0x6f8a50&&(_0x6f8a50=_0x58da81['shift'](),_0x5ff89--),_0x6f8a50&&('fx'===_0x24f977&&_0x58da81['unshift']('inprogress'),delete _0x21ce60['stop'],_0x6f8a50['call'](_0x299e59,_0x5a154e,_0x21ce60)),!_0x5ff89&&_0x21ce60&&_0x21ce60['empty']['fire']();

},'_queueHooks':function(_0x8f963c,_0x19eaba){
var _0x25f54f=_0x19eaba+'queueHooks';
return _0x11dc0e['get'](_0x8f963c,_0x25f54f)||_0x11dc0e['access'](_0x8f963c,_0x25f54f,{
'empty':_0x50e19a['Callbacks']('once\x20memory')['add'](function(){
_0x11dc0e['remove'](_0x8f963c,[_0x19eaba+'queue',_0x25f54f]);

})
});

}
}),_0x50e19a['fn']['extend']({
'queue':function(_0x234c89,_0x23e336){
var _0x583d8f=0x2;
return'string'!=typeof _0x234c89&&(_0x23e336=_0x234c89,_0x234c89='fx',_0x583d8f--),arguments['length']<_0x583d8f?_0x50e19a['queue'](this[0x0],_0x234c89):void 0x0===_0x23e336?this:this['each'](function(){
var _0x21e868=_0x50e19a['queue'](this,_0x234c89,_0x23e336);
_0x50e19a['_queueHooks'](this,_0x234c89),'fx'===_0x234c89&&'inprogress'!==_0x21e868[0x0]&&_0x50e19a['dequeue'](this,_0x234c89);

});

},'dequeue':function(_0x5d71a5){
return this['each'](function(){
_0x50e19a['dequeue'](this,_0x5d71a5);

});

},'clearQueue':function(_0x4a2828){
return this['queue'](_0x4a2828||'fx',[]);

},'promise':function(_0x4a4755,_0x5776ad){
var _0x3043ac,_0x46f142=0x1,_0x2492cc=_0x50e19a['Deferred'](),_0x11bf11=this,_0x186f9b=this['length'],_0x297075=function(){
--_0x46f142||_0x2492cc['resolveWith'](_0x11bf11,[_0x11bf11]);

};
'string'!=typeof _0x4a4755&&(_0x5776ad=_0x4a4755,_0x4a4755=void 0x0);
for(_0x4a4755=_0x4a4755||'fx';
_0x186f9b--;
)(_0x3043ac=_0x11dc0e['get'](_0x11bf11[_0x186f9b],_0x4a4755+'queueHooks'))&&_0x3043ac['empty']&&(_0x46f142++,_0x3043ac['empty']['add'](_0x297075));
return _0x297075(),_0x2492cc['promise'](_0x5776ad);

}
});
var _0x4bc3aa=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x16c9ce=RegExp('^(?:([+-])=|)('+_0x4bc3aa+')([a-z%]*)$','i'),_0x24b2bd=['Top','Right','Bottom','Left'],_0x3a1e5f=function(_0x1122fc,_0x546518){
return _0x1122fc=_0x546518||_0x1122fc,'none'===_0x1122fc['style']['display']||''===_0x1122fc['style']['display']&&_0x50e19a['contains'](_0x1122fc['ownerDocument'],_0x1122fc)&&'none'===_0x50e19a['css'](_0x1122fc,'display');

},_0x3b93dc=function(_0x1a761c,_0x5e3079,_0x52e240,_0x5b7587){
var _0x433e42,_0x518b98={

};
for(_0x433e42 in _0x5e3079)_0x518b98[_0x433e42]=_0x1a761c['style'][_0x433e42],_0x1a761c['style'][_0x433e42]=_0x5e3079[_0x433e42];
_0x52e240=_0x52e240['apply'](_0x1a761c,_0x5b7587||[]);
for(_0x433e42 in _0x5e3079)_0x1a761c['style'][_0x433e42]=_0x518b98[_0x433e42];
return _0x52e240;

},_0x3128fe={

};
_0x50e19a['fn']['extend']({
'show':function(){
return _0x1a8ca0(this,!0x0);

},'hide':function(){
return _0x1a8ca0(this);

},'toggle':function(_0x2c9d80){
return'boolean'==typeof _0x2c9d80?_0x2c9d80?this['show']():this['hide']():this['each'](function(){
_0x3a1e5f(this)?_0x50e19a(this)['show']():_0x50e19a(this)['hide']();

});

}
});
var _0x5824d3=/^(?:checkbox|radio)$/i,_0x10d643=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x27ca1c=/^$|\/(?:java|ecma)script/i,_0x5685cb={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x5685cb['optgroup']=_0x5685cb['option'],_0x5685cb['tbody']=_0x5685cb['tfoot']=_0x5685cb['colgroup']=_0x5685cb['caption']=_0x5685cb['thead'],_0x5685cb['th']=_0x5685cb['td'];
var _0x37dd8c=/<|&#?\w+;
/,_0x3f5bd9=_0x268e76['createDocumentFragment']()['appendChild'](_0x268e76['createElement']('div')),_0x1962a9=_0x268e76['createElement']('input');
_0x1962a9['setAttribute']('type','radio'),_0x1962a9['setAttribute']('checked','checked'),_0x1962a9['setAttribute']('name','t'),_0x3f5bd9['appendChild'](_0x1962a9),_0x1c0b34['checkClone']=_0x3f5bd9['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x3f5bd9['innerHTML']='<textarea>x</textarea>',_0x1c0b34['noCloneChecked']=!!_0x3f5bd9['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0xc776f0=_0x268e76['documentElement'],_0x42b4e4=/^key/,_0x4af1ea=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x40d0c=/^([^.]*)(?:\.(.+)|)/;
_0x50e19a['event']={
'global':{

},'add':function(_0x48cb5e,_0x2f1f9d,_0x541f5c,_0x99eb65,_0x349268){
var _0x520fc7,_0x3afa34,_0x4146c7,_0x1ee067,_0x4232ae,_0xec6225,_0x5c6c91,_0x29cd6d,_0x1f6dd7,_0x1f23fb;
if(_0x4232ae=_0x11dc0e['get'](_0x48cb5e)){
_0x541f5c['handler']&&(_0x520fc7=_0x541f5c,_0x541f5c=_0x520fc7['handler'],_0x349268=_0x520fc7['selector']),_0x349268&&_0x50e19a['find']['matchesSelector'](_0xc776f0,_0x349268),_0x541f5c['guid']||(_0x541f5c['guid']=_0x50e19a['guid']++),(_0x1ee067=_0x4232ae['events'])||(_0x1ee067=_0x4232ae['events']={

}),(_0x3afa34=_0x4232ae['handle'])||(_0x3afa34=_0x4232ae['handle']=function(_0x12169d){
return'undefined'!=typeof _0x50e19a&&_0x50e19a['event']['triggered']!==_0x12169d['type']?_0x50e19a['event']['dispatch']['apply'](_0x48cb5e,arguments):void 0x0;

}),_0x2f1f9d=(_0x2f1f9d||'')['match'](_0x4920ba)||[''];
for(_0x4232ae=_0x2f1f9d['length'];
_0x4232ae--;
)_0x4146c7=_0x40d0c['exec'](_0x2f1f9d[_0x4232ae])||[],_0x1f6dd7=_0x1f23fb=_0x4146c7[0x1],_0x4146c7=(_0x4146c7[0x2]||'')['split']('.')['sort'](),_0x1f6dd7&&(_0x5c6c91=_0x50e19a['event']['special'][_0x1f6dd7]||{

},_0x1f6dd7=(_0x349268?_0x5c6c91['delegateType']:_0x5c6c91['bindType'])||_0x1f6dd7,_0x5c6c91=_0x50e19a['event']['special'][_0x1f6dd7]||{

},_0xec6225=_0x50e19a['extend']({
'type':_0x1f6dd7,'origType':_0x1f23fb,'data':_0x99eb65,'handler':_0x541f5c,'guid':_0x541f5c['guid'],'selector':_0x349268,'needsContext':_0x349268&&_0x50e19a['expr']['match']['needsContext']['test'](_0x349268),'namespace':_0x4146c7['join']('.')
},_0x520fc7),(_0x29cd6d=_0x1ee067[_0x1f6dd7])||(_0x29cd6d=_0x1ee067[_0x1f6dd7]=[],_0x29cd6d['delegateCount']=0x0,_0x5c6c91['setup']&&!0x1!==_0x5c6c91['setup']['call'](_0x48cb5e,_0x99eb65,_0x4146c7,_0x3afa34)||_0x48cb5e['addEventListener']&&_0x48cb5e['addEventListener'](_0x1f6dd7,_0x3afa34)),_0x5c6c91['add']&&(_0x5c6c91['add']['call'](_0x48cb5e,_0xec6225),_0xec6225['handler']['guid']||(_0xec6225['handler']['guid']=_0x541f5c['guid'])),_0x349268?_0x29cd6d['splice'](_0x29cd6d['delegateCount']++,0x0,_0xec6225):_0x29cd6d['push'](_0xec6225),_0x50e19a['event']['global'][_0x1f6dd7]=!0x0);

}
},'remove':function(_0x528d92,_0x456dd6,_0xdc1706,_0x259800,_0xd8039d){
var _0x38848a,_0x257ab9,_0x279e08,_0x4d0b16,_0x4f54f6,_0x1fb47f,_0xe0726a,_0x17258b,_0x394c5d,_0x5d0938,_0x103111,_0x1692fe=_0x11dc0e['hasData'](_0x528d92)&&_0x11dc0e['get'](_0x528d92);
if(_0x1692fe&&(_0x4d0b16=_0x1692fe['events'])){
_0x456dd6=(_0x456dd6||'')['match'](_0x4920ba)||[''];
for(_0x4f54f6=_0x456dd6['length'];
_0x4f54f6--;
)if(_0x279e08=_0x40d0c['exec'](_0x456dd6[_0x4f54f6])||[],_0x394c5d=_0x103111=_0x279e08[0x1],_0x5d0938=(_0x279e08[0x2]||'')['split']('.')['sort'](),_0x394c5d){
_0xe0726a=_0x50e19a['event']['special'][_0x394c5d]||{

},_0x394c5d=(_0x259800?_0xe0726a['delegateType']:_0xe0726a['bindType'])||_0x394c5d,_0x17258b=_0x4d0b16[_0x394c5d]||[],_0x279e08=_0x279e08[0x2]&&RegExp('(^|\x5c.)'+_0x5d0938['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x257ab9=_0x38848a=_0x17258b['length'];
_0x38848a--;
)_0x1fb47f=_0x17258b[_0x38848a],!_0xd8039d&&_0x103111!==_0x1fb47f['origType']||_0xdc1706&&_0xdc1706['guid']!==_0x1fb47f['guid']||_0x279e08&&!_0x279e08['test'](_0x1fb47f['namespace'])||_0x259800&&_0x259800!==_0x1fb47f['selector']&&('**'!==_0x259800||!_0x1fb47f['selector'])||(_0x17258b['splice'](_0x38848a,0x1),_0x1fb47f['selector']&&_0x17258b['delegateCount']--,_0xe0726a['remove']&&_0xe0726a['remove']['call'](_0x528d92,_0x1fb47f));
_0x257ab9&&!_0x17258b['length']&&(_0xe0726a['teardown']&&!0x1!==_0xe0726a['teardown']['call'](_0x528d92,_0x5d0938,_0x1692fe['handle'])||_0x50e19a['removeEvent'](_0x528d92,_0x394c5d,_0x1692fe['handle']),delete _0x4d0b16[_0x394c5d]);

}else{
for(_0x394c5d in _0x4d0b16)_0x50e19a['event']['remove'](_0x528d92,_0x394c5d+_0x456dd6[_0x4f54f6],_0xdc1706,_0x259800,!0x0);

}_0x50e19a['isEmptyObject'](_0x4d0b16)&&_0x11dc0e['remove'](_0x528d92,'handle\x20events');

}
},'dispatch':function(_0x7ab78d){
var _0x4951dd=_0x50e19a['event']['fix'](_0x7ab78d),_0x374ad2,_0xbf2a4a,_0x57d432,_0x4f9903,_0xdc7b12,_0x5973c6,_0x4d81dc=Array(arguments['length']);
_0xbf2a4a=(_0x11dc0e['get'](this,'events')||{

})[_0x4951dd['type']]||[];
var _0x49b9c3=_0x50e19a['event']['special'][_0x4951dd['type']]||{

};
_0x4d81dc[0x0]=_0x4951dd;
for(_0x374ad2=0x1;
_0x374ad2<arguments['length'];
_0x374ad2++)_0x4d81dc[_0x374ad2]=arguments[_0x374ad2];
if(_0x4951dd['delegateTarget']=this,!_0x49b9c3['preDispatch']||!0x1!==_0x49b9c3['preDispatch']['call'](this,_0x4951dd)){
_0x5973c6=_0x50e19a['event']['handlers']['call'](this,_0x4951dd,_0xbf2a4a);
for(_0x374ad2=0x0;
(_0x4f9903=_0x5973c6[_0x374ad2++])&&!_0x4951dd['isPropagationStopped']();
){
_0x4951dd['currentTarget']=_0x4f9903['elem'];
for(_0xbf2a4a=0x0;
(_0xdc7b12=_0x4f9903['handlers'][_0xbf2a4a++])&&!_0x4951dd['isImmediatePropagationStopped']();
)_0x4951dd['rnamespace']&&!_0x4951dd['rnamespace']['test'](_0xdc7b12['namespace'])||(_0x4951dd['handleObj']=_0xdc7b12,_0x4951dd['data']=_0xdc7b12['data'],_0x57d432=((_0x50e19a['event']['special'][_0xdc7b12['origType']]||{

})['handle']||_0xdc7b12['handler'])['apply'](_0x4f9903['elem'],_0x4d81dc),void 0x0!==_0x57d432&&!0x1===(_0x4951dd['result']=_0x57d432)&&(_0x4951dd['preventDefault'](),_0x4951dd['stopPropagation']()));

}return _0x49b9c3['postDispatch']&&_0x49b9c3['postDispatch']['call'](this,_0x4951dd),_0x4951dd['result'];

}
},'handlers':function(_0x11880b,_0x141ebf){
var _0x18c78c,_0x5956cb,_0x26a064,_0x486140,_0x5d2512,_0x299720=[],_0x439aa3=_0x141ebf['delegateCount'],_0x22b8e9=_0x11880b['target'];
if(_0x439aa3&&_0x22b8e9['nodeType']&&!('click'===_0x11880b['type']&&0x1<=_0x11880b['button'])){
for(;
_0x22b8e9!==this;
_0x22b8e9=_0x22b8e9['parentNode']||this)if(0x1===_0x22b8e9['nodeType']&&('click'!==_0x11880b['type']||!0x0!==_0x22b8e9['disabled'])){
_0x486140=[],_0x5d2512={

};
for(_0x18c78c=0x0;
_0x18c78c<_0x439aa3;
_0x18c78c++)_0x5956cb=_0x141ebf[_0x18c78c],_0x26a064=_0x5956cb['selector']+'\x20',void 0x0===_0x5d2512[_0x26a064]&&(_0x5d2512[_0x26a064]=_0x5956cb['needsContext']?-0x1<_0x50e19a(_0x26a064,this)['index'](_0x22b8e9):_0x50e19a['find'](_0x26a064,this,null,[_0x22b8e9])['length']),_0x5d2512[_0x26a064]&&_0x486140['push'](_0x5956cb);
_0x486140['length']&&_0x299720['push']({
'elem':_0x22b8e9,'handlers':_0x486140
});

}
}return _0x22b8e9=this,_0x439aa3<_0x141ebf['length']&&_0x299720['push']({
'elem':_0x22b8e9,'handlers':_0x141ebf['slice'](_0x439aa3)
}),_0x299720;

},'addProp':function(_0x9c7019,_0x4676af){
Object['defineProperty'](_0x50e19a['Event']['prototype'],_0x9c7019,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x50e19a['isFunction'](_0x4676af)?function(){
if(this['originalEvent'])return _0x4676af(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x9c7019];

},'set':function(_0x4f6096){
Object['defineProperty'](this,_0x9c7019,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x4f6096
});

}
});

},'fix':function(_0x2237a2){
return _0x2237a2[_0x50e19a['expando']]?_0x2237a2:new _0x50e19a['Event'](_0x2237a2);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3775f3()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3775f3()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x321314(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4de605){
return _0x321314(_0x4de605['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x24c57e){
void 0x0!==_0x24c57e['result']&&_0x24c57e['originalEvent']&&(_0x24c57e['originalEvent']['returnValue']=_0x24c57e['result']);

}
}
}
},_0x50e19a['removeEvent']=function(_0x277e4a,_0x4fc163,_0x4a6051){
_0x277e4a['removeEventListener']&&_0x277e4a['removeEventListener'](_0x4fc163,_0x4a6051);

},_0x50e19a['Event']=function(_0x2278e6,_0x41ff47){
return this instanceof _0x50e19a['Event']?(_0x2278e6&&_0x2278e6['type']?(this['originalEvent']=_0x2278e6,this['type']=_0x2278e6['type'],this['isDefaultPrevented']=_0x2278e6['defaultPrevented']||void 0x0===_0x2278e6['defaultPrevented']&&!0x1===_0x2278e6['returnValue']?_0x31f3c0:_0x4dcc8f,this['target']=_0x2278e6['target']&&0x3===_0x2278e6['target']['nodeType']?_0x2278e6['target']['parentNode']:_0x2278e6['target'],this['currentTarget']=_0x2278e6['currentTarget'],this['relatedTarget']=_0x2278e6['relatedTarget']):this['type']=_0x2278e6,_0x41ff47&&_0x50e19a['extend'](this,_0x41ff47),this['timeStamp']=_0x2278e6&&_0x2278e6['timeStamp']||_0x50e19a['now'](),void(this[_0x50e19a['expando']]=!0x0)):new _0x50e19a['Event'](_0x2278e6,_0x41ff47);

},_0x50e19a['Event']['prototype']={
'constructor':_0x50e19a['Event'],'isDefaultPrevented':_0x4dcc8f,'isPropagationStopped':_0x4dcc8f,'isImmediatePropagationStopped':_0x4dcc8f,'isSimulated':!0x1,'preventDefault':function(){
var _0x1de8b5=this['originalEvent'];
this['isDefaultPrevented']=_0x31f3c0,_0x1de8b5&&!this['isSimulated']&&_0x1de8b5['preventDefault']();

},'stopPropagation':function(){
var _0x84cf58=this['originalEvent'];
this['isPropagationStopped']=_0x31f3c0,_0x84cf58&&!this['isSimulated']&&_0x84cf58['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x5f29dd=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x31f3c0,_0x5f29dd&&!this['isSimulated']&&_0x5f29dd['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x50e19a['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4c9552){
var _0x24937c=_0x4c9552['button'];
return null==_0x4c9552['which']&&_0x42b4e4['test'](_0x4c9552['type'])?null!=_0x4c9552['charCode']?_0x4c9552['charCode']:_0x4c9552['keyCode']:!_0x4c9552['which']&&void 0x0!==_0x24937c&&_0x4af1ea['test'](_0x4c9552['type'])?0x1&_0x24937c?0x1:0x2&_0x24937c?0x3:0x4&_0x24937c?0x2:0x0:_0x4c9552['which'];

}
},_0x50e19a['event']['addProp']),_0x50e19a['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x82d0f1,_0x325fb7){
_0x50e19a['event']['special'][_0x82d0f1]={
'delegateType':_0x325fb7,'bindType':_0x325fb7,'handle':function(_0x6cb164){
var _0x13185f,_0x506aab=_0x6cb164['relatedTarget'],_0x48faa8=_0x6cb164['handleObj'];
return _0x506aab&&(_0x506aab===this||_0x50e19a['contains'](this,_0x506aab))||(_0x6cb164['type']=_0x48faa8['origType'],_0x13185f=_0x48faa8['handler']['apply'](this,arguments),_0x6cb164['type']=_0x325fb7),_0x13185f;

}
};

}),_0x50e19a['fn']['extend']({
'on':function(_0x539e02,_0x2dd63e,_0x413418,_0x19b9c0){
return _0x581533(this,_0x539e02,_0x2dd63e,_0x413418,_0x19b9c0);

},'one':function(_0x1cc12a,_0x2aa5f8,_0x4c5274,_0x483343){
return _0x581533(this,_0x1cc12a,_0x2aa5f8,_0x4c5274,_0x483343,0x1);

},'off':function(_0x3a3ea5,_0x12e3a1,_0x392e24){
var _0x126c1d,_0xa5858c;
if(_0x3a3ea5&&_0x3a3ea5['preventDefault']&&_0x3a3ea5['handleObj'])return _0x126c1d=_0x3a3ea5['handleObj'],_0x50e19a(_0x3a3ea5['delegateTarget'])['off'](_0x126c1d['namespace']?_0x126c1d['origType']+'.'+_0x126c1d['namespace']:_0x126c1d['origType'],_0x126c1d['selector'],_0x126c1d['handler']),this;
if('object'==typeof _0x3a3ea5){
for(_0xa5858c in _0x3a3ea5)this['off'](_0xa5858c,_0x12e3a1,_0x3a3ea5[_0xa5858c]);
return this;

}return!0x1!==_0x12e3a1&&'function'!=typeof _0x12e3a1||(_0x392e24=_0x12e3a1,_0x12e3a1=void 0x0),!0x1===_0x392e24&&(_0x392e24=_0x4dcc8f),this['each'](function(){
_0x50e19a['event']['remove'](this,_0x3a3ea5,_0x392e24,_0x12e3a1);

});

}
});
var _0x16da9a=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x481ac4=/<script|<style|<link/i,_0x412d59=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3dd79c=/^true\/(.*)/,_0x36dfdf=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x50e19a['extend']({
'htmlPrefilter':function(_0x26f3e3){
return _0x26f3e3['replace'](_0x16da9a,'<$1></$2>');

},'clone':function(_0x405d12,_0x56010d,_0x2c612f){
var _0x2c7f50,_0x42e743,_0x593a73,_0x885edf,_0x3a4023=_0x405d12['cloneNode'](!0x0),_0x437208=_0x50e19a['contains'](_0x405d12['ownerDocument'],_0x405d12);
if(!_0x1c0b34['noCloneChecked']&&!(0x1!==_0x405d12['nodeType']&&0xb!==_0x405d12['nodeType']||_0x50e19a['isXMLDoc'](_0x405d12))){
_0x885edf=_0x43f285(_0x3a4023),_0x593a73=_0x43f285(_0x405d12),_0x2c7f50=0x0;
for(_0x42e743=_0x593a73['length'];
_0x2c7f50<_0x42e743;
_0x2c7f50++){
var _0x31a171=_0x593a73[_0x2c7f50],_0x59748c=_0x885edf[_0x2c7f50],_0x3d6ea0=_0x59748c['nodeName']['toLowerCase']();
'input'===_0x3d6ea0&&_0x5824d3['test'](_0x31a171['type'])?_0x59748c['checked']=_0x31a171['checked']:'input'!==_0x3d6ea0&&'textarea'!==_0x3d6ea0||(_0x59748c['defaultValue']=_0x31a171['defaultValue']);

}
}if(_0x56010d){
if(_0x2c612f){
_0x593a73=_0x593a73||_0x43f285(_0x405d12),_0x885edf=_0x885edf||_0x43f285(_0x3a4023),_0x2c7f50=0x0;
for(_0x42e743=_0x593a73['length'];
_0x2c7f50<_0x42e743;
_0x2c7f50++)_0x761613(_0x593a73[_0x2c7f50],_0x885edf[_0x2c7f50]);

}else _0x761613(_0x405d12,_0x3a4023);

}return _0x885edf=_0x43f285(_0x3a4023,'script'),0x0<_0x885edf['length']&&_0x347809(_0x885edf,!_0x437208&&_0x43f285(_0x405d12,'script')),_0x3a4023;

},'cleanData':function(_0x18f507){
for(var _0x8ec374,_0x4f855a,_0x291de4,_0x47fc55=_0x50e19a['event']['special'],_0x20ea83=0x0;
void 0x0!==(_0x4f855a=_0x18f507[_0x20ea83]);
_0x20ea83++)if(_0x2588e9(_0x4f855a)){
if(_0x8ec374=_0x4f855a[_0x11dc0e['expando']]){
if(_0x8ec374['events']){
for(_0x291de4 in _0x8ec374['events'])_0x47fc55[_0x291de4]?_0x50e19a['event']['remove'](_0x4f855a,_0x291de4):_0x50e19a['removeEvent'](_0x4f855a,_0x291de4,_0x8ec374['handle']);

}_0x4f855a[_0x11dc0e['expando']]=void 0x0;

}_0x4f855a[_0x3f77a0['expando']]&&(_0x4f855a[_0x3f77a0['expando']]=void 0x0);

}
}
}),_0x50e19a['fn']['extend']({
'detach':function(_0x319a1e){
return _0x2ce59a(this,_0x319a1e,!0x0);

},'remove':function(_0x48c37c){
return _0x2ce59a(this,_0x48c37c);

},'text':function(_0x2522d0){
return _0x43923d(this,function(_0x21f08d){
return void 0x0===_0x21f08d?_0x50e19a['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x21f08d);

});

},null,_0x2522d0,arguments['length']);

},'append':function(){
return _0x59e87b(this,arguments,function(_0x3ccc87){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xb499f6(this,_0x3ccc87)['appendChild'](_0x3ccc87);

});

},'prepend':function(){
return _0x59e87b(this,arguments,function(_0x168963){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x136c07=_0xb499f6(this,_0x168963);
_0x136c07['insertBefore'](_0x168963,_0x136c07['firstChild']);

}
});

},'before':function(){
return _0x59e87b(this,arguments,function(_0x5a336d){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5a336d,this);

});

},'after':function(){
return _0x59e87b(this,arguments,function(_0x510e9a){
this['parentNode']&&this['parentNode']['insertBefore'](_0x510e9a,this['nextSibling']);

});

},'empty':function(){
for(var _0x4d4b0a,_0x52dd23=0x0;
null!=(_0x4d4b0a=this[_0x52dd23]);
_0x52dd23++)0x1===_0x4d4b0a['nodeType']&&(_0x50e19a['cleanData'](_0x43f285(_0x4d4b0a,!0x1)),_0x4d4b0a['textContent']='');
return this;

},'clone':function(_0xd1626c,_0x4fd11f){
return _0xd1626c=null!=_0xd1626c&&_0xd1626c,_0x4fd11f=null==_0x4fd11f?_0xd1626c:_0x4fd11f,this['map'](function(){
return _0x50e19a['clone'](this,_0xd1626c,_0x4fd11f);

});

},'html':function(_0x2d7ee2){
return _0x43923d(this,function(_0x3c5b5a){
var _0x378785=this[0x0]||{

},_0x42fae4=0x0,_0x1fdb73=this['length'];
if(void 0x0===_0x3c5b5a&&0x1===_0x378785['nodeType'])return _0x378785['innerHTML'];
if('string'==typeof _0x3c5b5a&&!_0x481ac4['test'](_0x3c5b5a)&&!_0x5685cb[(_0x10d643['exec'](_0x3c5b5a)||['',''])[0x1]['toLowerCase']()]){
_0x3c5b5a=_0x50e19a['htmlPrefilter'](_0x3c5b5a);
try{
for(;
_0x42fae4<_0x1fdb73;
_0x42fae4++)_0x378785=this[_0x42fae4]||{

},0x1===_0x378785['nodeType']&&(_0x50e19a['cleanData'](_0x43f285(_0x378785,!0x1)),_0x378785['innerHTML']=_0x3c5b5a);
_0x378785=0x0;

}catch(_0xbbdd25){

}
}_0x378785&&this['empty']()['append'](_0x3c5b5a);

},null,_0x2d7ee2,arguments['length']);

},'replaceWith':function(){
var _0x250a64=[];
return _0x59e87b(this,arguments,function(_0x20df55){
var _0x463030=this['parentNode'];
0x0>_0x50e19a['inArray'](this,_0x250a64)&&(_0x50e19a['cleanData'](_0x43f285(this)),_0x463030&&_0x463030['replaceChild'](_0x20df55,this));

},_0x250a64);

}
}),_0x50e19a['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x17cbc3,_0x739fab){
_0x50e19a['fn'][_0x17cbc3]=function(_0x4f85a2){
for(var _0x5aa69f=[],_0x4537a8=_0x50e19a(_0x4f85a2),_0x54ede6=_0x4537a8['length']-0x1,_0x353c8d=0x0;
_0x353c8d<=_0x54ede6;
_0x353c8d++)_0x4f85a2=_0x353c8d===_0x54ede6?this:this['clone'](!0x0),_0x50e19a(_0x4537a8[_0x353c8d])[_0x739fab](_0x4f85a2),_0x1d1295['apply'](_0x5aa69f,_0x4f85a2['get']());
return this['pushStack'](_0x5aa69f);

};

});
var _0x34215e=/^margin/,_0x41a31a=RegExp('^('+_0x4bc3aa+')(?!px)[a-z%]+$','i'),_0x40d5bf=function(_0x4b7c0b){
var _0x4cd606=_0x4b7c0b['ownerDocument']['defaultView'];
return _0x4cd606&&_0x4cd606['opener']||(_0x4cd606=_0x4bc946),_0x4cd606['getComputedStyle'](_0x4b7c0b);

},_0x4f0902=function(){
if(_0x49b513){
_0x49b513['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x49b513['innerHTML']='',_0xc776f0['appendChild'](_0x6005ea);
var _0x3b097d=_0x4bc946['getComputedStyle'](_0x49b513);
_0x391fa2='1%'!==_0x3b097d['top'],_0x75c57='2px'===_0x3b097d['marginLeft'],_0x15bf43='4px'===_0x3b097d['width'],_0x49b513['style']['marginRight']='50%',_0x4029ce='4px'===_0x3b097d['marginRight'],_0xc776f0['removeChild'](_0x6005ea),_0x49b513=null;

}
},_0x391fa2,_0x15bf43,_0x4029ce,_0x75c57,_0x6005ea=_0x268e76['createElement']('div'),_0x49b513=_0x268e76['createElement']('div');
_0x49b513['style']&&(_0x49b513['style']['backgroundClip']='content-box',_0x49b513['cloneNode'](!0x0)['style']['backgroundClip']='',_0x1c0b34['clearCloneStyle']='content-box'===_0x49b513['style']['backgroundClip'],_0x6005ea['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x6005ea['appendChild'](_0x49b513),_0x50e19a['extend'](_0x1c0b34,{
'pixelPosition':function(){
return _0x4f0902(),_0x391fa2;

},'boxSizingReliable':function(){
return _0x4f0902(),_0x15bf43;

},'pixelMarginRight':function(){
return _0x4f0902(),_0x4029ce;

},'reliableMarginLeft':function(){
return _0x4f0902(),_0x75c57;

}
})),!0x0;
var _0x1ad8ba=/^(none|table(?!-c[ea]).+)/,_0x3f521f=/^--/,_0x478d09={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1bb31f={
'letterSpacing':'0','fontWeight':'400'
},_0x2021a9=['Webkit','Moz','ms'],_0x4dfda0=_0x268e76['createElement']('div')['style'];
_0x50e19a['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x2a1220,_0x230612){
if(_0x230612){
var _0x10d215=_0xc520e5(_0x2a1220,'opacity');
return''===_0x10d215?'1':_0x10d215;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x62120d,_0x41b345,_0xca42b9,_0x5e211c){
if(_0x62120d&&0x3!==_0x62120d['nodeType']&&0x8!==_0x62120d['nodeType']&&_0x62120d['style']){
var _0x2f4a62,_0x51d78d,_0x5e7cd3,_0x529181=_0x50e19a['camelCase'](_0x41b345),_0x38cbb1=_0x3f521f['test'](_0x41b345),_0x5c16e5=_0x62120d['style'];
return _0x38cbb1||(_0x41b345=_0x1f441f(_0x529181)),_0x5e7cd3=_0x50e19a['cssHooks'][_0x41b345]||_0x50e19a['cssHooks'][_0x529181],void 0x0===_0xca42b9?_0x5e7cd3&&'get'in _0x5e7cd3&&void 0x0!==(_0x2f4a62=_0x5e7cd3['get'](_0x62120d,!0x1,_0x5e211c))?_0x2f4a62:_0x5c16e5[_0x41b345]:(_0x51d78d=typeof _0xca42b9,'string'===_0x51d78d&&(_0x2f4a62=_0x16c9ce['exec'](_0xca42b9))&&_0x2f4a62[0x1]&&(_0xca42b9=_0x57527f(_0x62120d,_0x41b345,_0x2f4a62),_0x51d78d='number'),null!=_0xca42b9&&_0xca42b9===_0xca42b9&&('number'===_0x51d78d&&(_0xca42b9+=_0x2f4a62&&_0x2f4a62[0x3]||(_0x50e19a['cssNumber'][_0x529181]?'':'px')),_0x1c0b34['clearCloneStyle']||''!==_0xca42b9||0x0!==_0x41b345['indexOf']('background')||(_0x5c16e5[_0x41b345]='inherit'),_0x5e7cd3&&'set'in _0x5e7cd3&&void 0x0===(_0xca42b9=_0x5e7cd3['set'](_0x62120d,_0xca42b9,_0x5e211c))||(_0x38cbb1?_0x5c16e5['setProperty'](_0x41b345,_0xca42b9):_0x5c16e5[_0x41b345]=_0xca42b9)),void 0x0);

}
},'css':function(_0x20075f,_0x5c2c2d,_0x21d050,_0x113446){
var _0x25ee26,_0x2d7fc9,_0x5dd18e,_0x211917=_0x50e19a['camelCase'](_0x5c2c2d);
return _0x3f521f['test'](_0x5c2c2d)||(_0x5c2c2d=_0x1f441f(_0x211917)),_0x5dd18e=_0x50e19a['cssHooks'][_0x5c2c2d]||_0x50e19a['cssHooks'][_0x211917],_0x5dd18e&&'get'in _0x5dd18e&&(_0x25ee26=_0x5dd18e['get'](_0x20075f,!0x0,_0x21d050)),void 0x0===_0x25ee26&&(_0x25ee26=_0xc520e5(_0x20075f,_0x5c2c2d,_0x113446)),'normal'===_0x25ee26&&_0x5c2c2d in _0x1bb31f&&(_0x25ee26=_0x1bb31f[_0x5c2c2d]),''===_0x21d050||_0x21d050?(_0x2d7fc9=parseFloat(_0x25ee26),!0x0===_0x21d050||isFinite(_0x2d7fc9)?_0x2d7fc9||0x0:_0x25ee26):_0x25ee26;

}
}),_0x50e19a['each'](['height','width'],function(_0x790a24,_0x417526){
_0x50e19a['cssHooks'][_0x417526]={
'get':function(_0x4540bb,_0x20702c,_0x16287a){
if(_0x20702c)return!_0x1ad8ba['test'](_0x50e19a['css'](_0x4540bb,'display'))||_0x4540bb['getClientRects']()['length']&&_0x4540bb['getBoundingClientRect']()['width']?_0x4c7c71(_0x4540bb,_0x417526,_0x16287a):_0x3b93dc(_0x4540bb,_0x478d09,function(){
return _0x4c7c71(_0x4540bb,_0x417526,_0x16287a);

});

},'set':function(_0x4cca99,_0x45e546,_0x24177b){
var _0x249f4a,_0x567ca8=_0x24177b&&_0x40d5bf(_0x4cca99);
return _0x24177b=_0x24177b&&_0x3f8146(_0x4cca99,_0x417526,_0x24177b,'border-box'===_0x50e19a['css'](_0x4cca99,'boxSizing',!0x1,_0x567ca8),_0x567ca8),(_0x24177b&&(_0x249f4a=_0x16c9ce['exec'](_0x45e546))&&'px'!==(_0x249f4a[0x3]||'px')&&(_0x4cca99['style'][_0x417526]=_0x45e546,_0x45e546=_0x50e19a['css'](_0x4cca99,_0x417526)),_0x10041b(_0x4cca99,_0x45e546,_0x24177b));

}
};

}),_0x50e19a['cssHooks']['marginLeft']=_0x19a1be(_0x1c0b34['reliableMarginLeft'],function(_0x14f121,_0x5d64df){
if(_0x5d64df)return(parseFloat(_0xc520e5(_0x14f121,'marginLeft'))||_0x14f121['getBoundingClientRect']()['left']-_0x3b93dc(_0x14f121,{
'marginLeft':0x0
},function(){
return _0x14f121['getBoundingClientRect']()['left'];

}))+'px';

}),_0x50e19a['each']({
'margin':'','padding':'','border':'Width'
},function(_0x406e28,_0x4498c1){
_0x50e19a['cssHooks'][_0x406e28+_0x4498c1]={
'expand':function(_0x42a163){
var _0x5eb63e=0x0,_0x4cef18={

};
for(_0x42a163='string'==typeof _0x42a163?_0x42a163['split']('\x20'):[_0x42a163];
0x4>_0x5eb63e;
_0x5eb63e++)_0x4cef18[_0x406e28+_0x24b2bd[_0x5eb63e]+_0x4498c1]=_0x42a163[_0x5eb63e]||_0x42a163[_0x5eb63e-0x2]||_0x42a163[0x0];
return _0x4cef18;

}
},_0x34215e['test'](_0x406e28)||(_0x50e19a['cssHooks'][_0x406e28+_0x4498c1]['set']=_0x10041b);

}),_0x50e19a['fn']['extend']({
'css':function(_0x17a5fb,_0x5eab4a){
return _0x43923d(this,function(_0x4d0d61,_0x2758eb,_0x40a3b7){
var _0x208b49,_0x2949f7={

},_0x3808b3=0x0;
if(Array['isArray'](_0x2758eb)){
_0x40a3b7=_0x40d5bf(_0x4d0d61);
for(_0x208b49=_0x2758eb['length'];
_0x3808b3<_0x208b49;
_0x3808b3++)_0x2949f7[_0x2758eb[_0x3808b3]]=_0x50e19a['css'](_0x4d0d61,_0x2758eb[_0x3808b3],!0x1,_0x40a3b7);
return _0x2949f7;

}return void 0x0!==_0x40a3b7?_0x50e19a['style'](_0x4d0d61,_0x2758eb,_0x40a3b7):_0x50e19a['css'](_0x4d0d61,_0x2758eb);

},_0x17a5fb,_0x5eab4a,0x1<arguments['length']);

}
}),_0x50e19a['Tween']=_0x28e8f5,_0x28e8f5['prototype']={
'constructor':_0x28e8f5,'init':function(_0x148564,_0x3b7049,_0x16814a,_0x187fe2,_0x5f1257,_0x41abfe){
this['elem']=_0x148564,this['prop']=_0x16814a,this['easing']=_0x5f1257||_0x50e19a['easing']['_default'],this['options']=_0x3b7049,this['start']=this['now']=this['cur'](),this['end']=_0x187fe2,this['unit']=_0x41abfe||(_0x50e19a['cssNumber'][_0x16814a]?'':'px');

},'cur':function(){
var _0x37dc8b=_0x28e8f5['propHooks'][this['prop']];
return _0x37dc8b&&_0x37dc8b['get']?_0x37dc8b['get'](this):_0x28e8f5['propHooks']['_default']['get'](this);

},'run':function(_0x36163c){
var _0x29be31,_0x13da62=_0x28e8f5['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x29be31=_0x50e19a['easing'][this['easing']](_0x36163c,this['options']['duration']*_0x36163c,0x0,0x1,this['options']['duration']):this['pos']=_0x29be31=_0x36163c,this['now']=(this['end']-this['start'])*_0x29be31+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x13da62&&_0x13da62['set']?_0x13da62['set'](this):_0x28e8f5['propHooks']['_default']['set'](this),this;

}
},_0x28e8f5['prototype']['init']['prototype']=_0x28e8f5['prototype'],_0x28e8f5['propHooks']={
'_default':{
'get':function(_0x23c2de){
var _0x396792;
return 0x1!==_0x23c2de['elem']['nodeType']||null!=_0x23c2de['elem'][_0x23c2de['prop']]&&null==_0x23c2de['elem']['style'][_0x23c2de['prop']]?_0x23c2de['elem'][_0x23c2de['prop']]:(_0x396792=_0x50e19a['css'](_0x23c2de['elem'],_0x23c2de['prop'],''),_0x396792&&'auto'!==_0x396792?_0x396792:0x0);

},'set':function(_0x2a4280){
_0x50e19a['fx']['step'][_0x2a4280['prop']]?_0x50e19a['fx']['step'][_0x2a4280['prop']](_0x2a4280):0x1!==_0x2a4280['elem']['nodeType']||null==_0x2a4280['elem']['style'][_0x50e19a['cssProps'][_0x2a4280['prop']]]&&!_0x50e19a['cssHooks'][_0x2a4280['prop']]?_0x2a4280['elem'][_0x2a4280['prop']]=_0x2a4280['now']:_0x50e19a['style'](_0x2a4280['elem'],_0x2a4280['prop'],_0x2a4280['now']+_0x2a4280['unit']);

}
}
},_0x28e8f5['propHooks']['scrollTop']=_0x28e8f5['propHooks']['scrollLeft']={
'set':function(_0x5f4d28){
_0x5f4d28['elem']['nodeType']&&_0x5f4d28['elem']['parentNode']&&(_0x5f4d28['elem'][_0x5f4d28['prop']]=_0x5f4d28['now']);

}
},_0x50e19a['easing']={
'linear':function(_0xcedc36){
return _0xcedc36;

},'swing':function(_0x5d2591){
return 0.5-Math['cos'](_0x5d2591*Math['PI'])/0x2;

},'_default':'swing'
},_0x50e19a['fx']=_0x28e8f5['prototype']['init'],_0x50e19a['fx']['step']={

};
var _0x2da225,_0x100dbc,_0x636f0b=/^(?:toggle|show|hide)$/,_0x7cee61=/queueHooks$/;
_0x50e19a['Animation']=_0x50e19a['extend'](_0x212cb9,{
'tweeners':{
'*':[function(_0x20f11e,_0x31df67){
var _0x2e8be9=this['createTween'](_0x20f11e,_0x31df67);
return _0x57527f(_0x2e8be9['elem'],_0x20f11e,_0x16c9ce['exec'](_0x31df67),_0x2e8be9),_0x2e8be9;

}]
},'tweener':function(_0x29f286,_0x2af2bb){
_0x50e19a['isFunction'](_0x29f286)?(_0x2af2bb=_0x29f286,_0x29f286=['*']):_0x29f286=_0x29f286['match'](_0x4920ba);
for(var _0x49b0d1,_0xda2ae9=0x0,_0x890e9a=_0x29f286['length'];
_0xda2ae9<_0x890e9a;
_0xda2ae9++)_0x49b0d1=_0x29f286[_0xda2ae9],_0x212cb9['tweeners'][_0x49b0d1]=_0x212cb9['tweeners'][_0x49b0d1]||[],_0x212cb9['tweeners'][_0x49b0d1]['unshift'](_0x2af2bb);

},'prefilters':[function(_0x3b7e41,_0x2ef55c,_0xe79114){
var _0x507e56,_0xcd19a4,_0x3237,_0x4d5993,_0x47724c,_0x5d689f,_0x3e1868,_0x5b6460,_0x593bfe='width'in _0x2ef55c||'height'in _0x2ef55c,_0x52c395=this,_0x3fa4b2={

},_0x128047=_0x3b7e41['style'],_0x406ffd=_0x3b7e41['nodeType']&&_0x3a1e5f(_0x3b7e41),_0xcc576c=_0x11dc0e['get'](_0x3b7e41,'fxshow');
_0xe79114['queue']||(_0x4d5993=_0x50e19a['_queueHooks'](_0x3b7e41,'fx'),null==_0x4d5993['unqueued']&&(_0x4d5993['unqueued']=0x0,_0x47724c=_0x4d5993['empty']['fire'],_0x4d5993['empty']['fire']=function(){
_0x4d5993['unqueued']||_0x47724c();

}),_0x4d5993['unqueued']++,_0x52c395['always'](function(){
_0x52c395['always'](function(){
_0x4d5993['unqueued']--,_0x50e19a['queue'](_0x3b7e41,'fx')['length']||_0x4d5993['empty']['fire']();

});

}));
for(_0x507e56 in _0x2ef55c)if(_0xcd19a4=_0x2ef55c[_0x507e56],_0x636f0b['test'](_0xcd19a4)){
if(delete _0x2ef55c[_0x507e56],_0x3237=_0x3237||'toggle'===_0xcd19a4,_0xcd19a4===(_0x406ffd?'hide':'show')){
if('show'!==_0xcd19a4||!_0xcc576c||void 0x0===_0xcc576c[_0x507e56])continue;
_0x406ffd=!0x0;

}_0x3fa4b2[_0x507e56]=_0xcc576c&&_0xcc576c[_0x507e56]||_0x50e19a['style'](_0x3b7e41,_0x507e56);

}if(_0x5d689f=!_0x50e19a['isEmptyObject'](_0x2ef55c),_0x5d689f||!_0x50e19a['isEmptyObject'](_0x3fa4b2)){
for(_0x507e56 in(_0x593bfe&&0x1===_0x3b7e41['nodeType']&&(_0xe79114['overflow']=[_0x128047['overflow'],_0x128047['overflowX'],_0x128047['overflowY']],_0x3e1868=_0xcc576c&&_0xcc576c['display'],null==_0x3e1868&&(_0x3e1868=_0x11dc0e['get'](_0x3b7e41,'display')),_0x5b6460=_0x50e19a['css'](_0x3b7e41,'display'),'none'===_0x5b6460&&(_0x3e1868?_0x5b6460=_0x3e1868:(_0x1a8ca0([_0x3b7e41],!0x0),_0x3e1868=_0x3b7e41['style']['display']||_0x3e1868,_0x5b6460=_0x50e19a['css'](_0x3b7e41,'display'),_0x1a8ca0([_0x3b7e41]))),('inline'===_0x5b6460||'inline-block'===_0x5b6460&&null!=_0x3e1868)&&'none'===_0x50e19a['css'](_0x3b7e41,'float')&&(_0x5d689f||(_0x52c395['done'](function(){
_0x128047['display']=_0x3e1868;

}),null==_0x3e1868&&(_0x5b6460=_0x128047['display'],_0x3e1868='none'===_0x5b6460?'':_0x5b6460)),_0x128047['display']='inline-block')),_0xe79114['overflow']&&(_0x128047['overflow']='hidden',_0x52c395['always'](function(){
_0x128047['overflow']=_0xe79114['overflow'][0x0],_0x128047['overflowX']=_0xe79114['overflow'][0x1],_0x128047['overflowY']=_0xe79114['overflow'][0x2];

})),_0x5d689f=!0x1,_0x3fa4b2))_0x5d689f||(_0xcc576c?'hidden'in _0xcc576c&&(_0x406ffd=_0xcc576c['hidden']):_0xcc576c=_0x11dc0e['access'](_0x3b7e41,'fxshow',{
'display':_0x3e1868
}),_0x3237&&(_0xcc576c['hidden']=!_0x406ffd),_0x406ffd&&_0x1a8ca0([_0x3b7e41],!0x0),_0x52c395['done'](function(){
_0x406ffd||_0x1a8ca0([_0x3b7e41]),_0x11dc0e['remove'](_0x3b7e41,'fxshow');
for(_0x507e56 in _0x3fa4b2)_0x50e19a['style'](_0x3b7e41,_0x507e56,_0x3fa4b2[_0x507e56]);

})),_0x5d689f=_0x4eed80(_0x406ffd?_0xcc576c[_0x507e56]:0x0,_0x507e56,_0x52c395),_0x507e56 in _0xcc576c||(_0xcc576c[_0x507e56]=_0x5d689f['start'],_0x406ffd&&(_0x5d689f['end']=_0x5d689f['start'],_0x5d689f['start']=0x0));

}
}],'prefilter':function(_0x4b638e,_0x3be328){
_0x3be328?_0x212cb9['prefilters']['unshift'](_0x4b638e):_0x212cb9['prefilters']['push'](_0x4b638e);

}
}),_0x50e19a['speed']=function(_0x41359b,_0x164ca8,_0x10ac44){
var _0x3857f9=_0x41359b&&'object'==typeof _0x41359b?_0x50e19a['extend']({

},_0x41359b):{
'complete':_0x10ac44||!_0x10ac44&&_0x164ca8||_0x50e19a['isFunction'](_0x41359b)&&_0x41359b,'duration':_0x41359b,'easing':_0x10ac44&&_0x164ca8||_0x164ca8&&!_0x50e19a['isFunction'](_0x164ca8)&&_0x164ca8
};
return _0x50e19a['fx']['off']?_0x3857f9['duration']=0x0:'number'!=typeof _0x3857f9['duration']&&(_0x3857f9['duration']in _0x50e19a['fx']['speeds']?_0x3857f9['duration']=_0x50e19a['fx']['speeds'][_0x3857f9['duration']]:_0x3857f9['duration']=_0x50e19a['fx']['speeds']['_default']),null!=_0x3857f9['queue']&&!0x0!==_0x3857f9['queue']||(_0x3857f9['queue']='fx'),_0x3857f9['old']=_0x3857f9['complete'],_0x3857f9['complete']=function(){
_0x50e19a['isFunction'](_0x3857f9['old'])&&_0x3857f9['old']['call'](this),_0x3857f9['queue']&&_0x50e19a['dequeue'](this,_0x3857f9['queue']);

},_0x3857f9;

},_0x50e19a['fn']['extend']({
'fadeTo':function(_0x5ec1d6,_0x14ad08,_0x1ad874,_0x480a18){
return this['filter'](_0x3a1e5f)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x14ad08
},_0x5ec1d6,_0x1ad874,_0x480a18);

},'animate':function(_0x5b8c25,_0x393168,_0x5d248a,_0xe6a307){
var _0x3d5282=_0x50e19a['isEmptyObject'](_0x5b8c25),_0x61b768=_0x50e19a['speed'](_0x393168,_0x5d248a,_0xe6a307);
return _0x393168=function(){
var _0x131ff9=_0x212cb9(this,_0x50e19a['extend']({

},_0x5b8c25),_0x61b768);
(_0x3d5282||_0x11dc0e['get'](this,'finish'))&&_0x131ff9['stop'](!0x0);

},(_0x393168['finish']=_0x393168,_0x3d5282||!0x1===_0x61b768['queue']?this['each'](_0x393168):this['queue'](_0x61b768['queue'],_0x393168));

},'stop':function(_0x2e488b,_0x3be3b,_0x4b7dc6){
var _0x247108=function(_0x53ad46){
var _0xdb38fc=_0x53ad46['stop'];
delete _0x53ad46['stop'],_0xdb38fc(_0x4b7dc6);

};
return'string'!=typeof _0x2e488b&&(_0x4b7dc6=_0x3be3b,_0x3be3b=_0x2e488b,_0x2e488b=void 0x0),_0x3be3b&&!0x1!==_0x2e488b&&this['queue'](_0x2e488b||'fx',[]),this['each'](function(){
var _0x224b0b=!0x0,_0x430604=null!=_0x2e488b&&_0x2e488b+'queueHooks',_0x7e915a=_0x50e19a['timers'],_0x5707c6=_0x11dc0e['get'](this);
if(_0x430604)_0x5707c6[_0x430604]&&_0x5707c6[_0x430604]['stop']&&_0x247108(_0x5707c6[_0x430604]);
else{
for(_0x430604 in _0x5707c6)_0x5707c6[_0x430604]&&_0x5707c6[_0x430604]['stop']&&_0x7cee61['test'](_0x430604)&&_0x247108(_0x5707c6[_0x430604]);

}for(_0x430604=_0x7e915a['length'];
_0x430604--;
)_0x7e915a[_0x430604]['elem']!==this||null!=_0x2e488b&&_0x7e915a[_0x430604]['queue']!==_0x2e488b||(_0x7e915a[_0x430604]['anim']['stop'](_0x4b7dc6),_0x224b0b=!0x1,_0x7e915a['splice'](_0x430604,0x1));
!_0x224b0b&&_0x4b7dc6||_0x50e19a['dequeue'](this,_0x2e488b);

});

},'finish':function(_0x45ddf1){
return!0x1!==_0x45ddf1&&(_0x45ddf1=_0x45ddf1||'fx'),this['each'](function(){
var _0x5498ba,_0x17f886=_0x11dc0e['get'](this),_0x474bd9=_0x17f886[_0x45ddf1+'queue'];
_0x5498ba=_0x17f886[_0x45ddf1+'queueHooks'];
var _0x3a4b9d=_0x50e19a['timers'],_0x467669=_0x474bd9?_0x474bd9['length']:0x0;
_0x17f886['finish']=!0x0,_0x50e19a['queue'](this,_0x45ddf1,[]),_0x5498ba&&_0x5498ba['stop']&&_0x5498ba['stop']['call'](this,!0x0);
for(_0x5498ba=_0x3a4b9d['length'];
_0x5498ba--;
)_0x3a4b9d[_0x5498ba]['elem']===this&&_0x3a4b9d[_0x5498ba]['queue']===_0x45ddf1&&(_0x3a4b9d[_0x5498ba]['anim']['stop'](!0x0),_0x3a4b9d['splice'](_0x5498ba,0x1));
for(_0x5498ba=0x0;
_0x5498ba<_0x467669;
_0x5498ba++)_0x474bd9[_0x5498ba]&&_0x474bd9[_0x5498ba]['finish']&&_0x474bd9[_0x5498ba]['finish']['call'](this);
delete _0x17f886['finish'];

});

}
}),_0x50e19a['each'](['toggle','show','hide'],function(_0x1a330f,_0x24fd59){
var _0x30136a=_0x50e19a['fn'][_0x24fd59];
_0x50e19a['fn'][_0x24fd59]=function(_0x4c8c63,_0x51b708,_0x275504){
return null==_0x4c8c63||'boolean'==typeof _0x4c8c63?_0x30136a['apply'](this,arguments):this['animate'](_0x6de746(_0x24fd59,!0x0),_0x4c8c63,_0x51b708,_0x275504);

};

}),_0x50e19a['each']({
'slideDown':_0x6de746('show'),'slideUp':_0x6de746('hide'),'slideToggle':_0x6de746('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4827cd,_0x36e2a9){
_0x50e19a['fn'][_0x4827cd]=function(_0x51c2ec,_0x65252d,_0x48567f){
return this['animate'](_0x36e2a9,_0x51c2ec,_0x65252d,_0x48567f);

};

}),_0x50e19a['timers']=[],_0x50e19a['fx']['tick']=function(){
var _0x2fbbdf,_0x1ff778=0x0,_0x566b5f=_0x50e19a['timers'];
for(_0x2da225=_0x50e19a['now']();
_0x1ff778<_0x566b5f['length'];
_0x1ff778++)_0x2fbbdf=_0x566b5f[_0x1ff778],_0x2fbbdf()||_0x566b5f[_0x1ff778]!==_0x2fbbdf||_0x566b5f['splice'](_0x1ff778--,0x1);
_0x566b5f['length']||_0x50e19a['fx']['stop'](),_0x2da225=void 0x0;

},_0x50e19a['fx']['timer']=function(_0x212e7c){
_0x50e19a['timers']['push'](_0x212e7c),_0x50e19a['fx']['start']();

},_0x50e19a['fx']['interval']=0xd,_0x50e19a['fx']['start']=function(){
_0x100dbc||(_0x100dbc=!0x0,_0x163357());

},_0x50e19a['fx']['stop']=function(){
_0x100dbc=null;

},_0x50e19a['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x50e19a['fn']['delay']=function(_0x4a9c3f,_0xfd9695){
return _0x4a9c3f=_0x50e19a['fx']?_0x50e19a['fx']['speeds'][_0x4a9c3f]||_0x4a9c3f:_0x4a9c3f,_0xfd9695=_0xfd9695||'fx',this['queue'](_0xfd9695,function(_0x269d66,_0x34b4b1){
var _0xd1f12a=_0x4bc946['setTimeout'](_0x269d66,_0x4a9c3f);
_0x34b4b1['stop']=function(){
_0x4bc946['clearTimeout'](_0xd1f12a);

};

});

};
var _0x3efb52=_0x268e76['createElement']('input'),_0x54e379=_0x268e76['createElement']('select')['appendChild'](_0x268e76['createElement']('option'));
_0x3efb52['type']='checkbox',_0x1c0b34['checkOn']=''!==_0x3efb52['value'],_0x1c0b34['optSelected']=_0x54e379['selected'],_0x3efb52=_0x268e76['createElement']('input'),_0x3efb52['value']='t',_0x3efb52['type']='radio',_0x1c0b34['radioValue']='t'===_0x3efb52['value'];
var _0xb4db6c,_0x100174=_0x50e19a['expr']['attrHandle'];
_0x50e19a['fn']['extend']({
'attr':function(_0x27599d,_0x41fa7b){
return _0x43923d(this,_0x50e19a['attr'],_0x27599d,_0x41fa7b,0x1<arguments['length']);

},'removeAttr':function(_0x4dcf06){
return this['each'](function(){
_0x50e19a['removeAttr'](this,_0x4dcf06);

});

}
}),_0x50e19a['extend']({
'attr':function(_0x32e6f2,_0x2424ce,_0x5edcf4){
var _0x57136c,_0x506718,_0x411824=_0x32e6f2['nodeType'];
if(0x3!==_0x411824&&0x8!==_0x411824&&0x2!==_0x411824)return'undefined'==typeof _0x32e6f2['getAttribute']?_0x50e19a['prop'](_0x32e6f2,_0x2424ce,_0x5edcf4):(0x1===_0x411824&&_0x50e19a['isXMLDoc'](_0x32e6f2)||(_0x506718=_0x50e19a['attrHooks'][_0x2424ce['toLowerCase']()]||(_0x50e19a['expr']['match']['bool']['test'](_0x2424ce)?_0xb4db6c:void 0x0)),void 0x0!==_0x5edcf4?null===_0x5edcf4?void _0x50e19a['removeAttr'](_0x32e6f2,_0x2424ce):_0x506718&&'set'in _0x506718&&void 0x0!==(_0x57136c=_0x506718['set'](_0x32e6f2,_0x5edcf4,_0x2424ce))?_0x57136c:(_0x32e6f2['setAttribute'](_0x2424ce,_0x5edcf4+''),_0x5edcf4):_0x506718&&'get'in _0x506718&&null!==(_0x57136c=_0x506718['get'](_0x32e6f2,_0x2424ce))?_0x57136c:(_0x57136c=_0x50e19a['find']['attr'](_0x32e6f2,_0x2424ce),null==_0x57136c?void 0x0:_0x57136c));

},'attrHooks':{
'type':{
'set':function(_0x27b16f,_0x1e4235){
if(!_0x1c0b34['radioValue']&&'radio'===_0x1e4235&&_0x321314(_0x27b16f,'input')){
var _0x10d855=_0x27b16f['value'];
return _0x27b16f['setAttribute']('type',_0x1e4235),_0x10d855&&(_0x27b16f['value']=_0x10d855),_0x1e4235;

}
}
}
},'removeAttr':function(_0x5d64e5,_0x38efd3){
var _0x1af9c4,_0x2e9d23=0x0,_0x59c0c7=_0x38efd3&&_0x38efd3['match'](_0x4920ba);
if(_0x59c0c7&&0x1===_0x5d64e5['nodeType']){
for(;
_0x1af9c4=_0x59c0c7[_0x2e9d23++];
)_0x5d64e5['removeAttribute'](_0x1af9c4);

}
}
}),_0xb4db6c={
'set':function(_0x243699,_0x229b3d,_0x237c5a){
return!0x1===_0x229b3d?_0x50e19a['removeAttr'](_0x243699,_0x237c5a):_0x243699['setAttribute'](_0x237c5a,_0x237c5a),_0x237c5a;

}
},_0x50e19a['each'](_0x50e19a['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x18493a,_0x3b847f){
var _0x1c16b2=_0x100174[_0x3b847f]||_0x50e19a['find']['attr'];
_0x100174[_0x3b847f]=function(_0x33b5cc,_0x10961a,_0x45b85a){
var _0x38e111,_0x32b4af,_0x1242b9=_0x10961a['toLowerCase']();
return _0x45b85a||(_0x32b4af=_0x100174[_0x1242b9],_0x100174[_0x1242b9]=_0x38e111,_0x38e111=null!=_0x1c16b2(_0x33b5cc,_0x10961a,_0x45b85a)?_0x1242b9:null,_0x100174[_0x1242b9]=_0x32b4af),_0x38e111;

};

});
var _0x554590=/^(?:input|select|textarea|button)$/i,_0x8ffc21=/^(?:a|area)$/i;
_0x50e19a['fn']['extend']({
'prop':function(_0x1e61f3,_0x4ff157){
return _0x43923d(this,_0x50e19a['prop'],_0x1e61f3,_0x4ff157,0x1<arguments['length']);

},'removeProp':function(_0x59123e){
return this['each'](function(){
delete this[_0x50e19a['propFix'][_0x59123e]||_0x59123e];

});

}
}),_0x50e19a['extend']({
'prop':function(_0x3413df,_0x4dfc2b,_0x5a42e6){
var _0x2e0236,_0xa3ebcc,_0xa93987=_0x3413df['nodeType'];
if(0x3!==_0xa93987&&0x8!==_0xa93987&&0x2!==_0xa93987)return 0x1===_0xa93987&&_0x50e19a['isXMLDoc'](_0x3413df)||(_0x4dfc2b=_0x50e19a['propFix'][_0x4dfc2b]||_0x4dfc2b,_0xa3ebcc=_0x50e19a['propHooks'][_0x4dfc2b]),void 0x0!==_0x5a42e6?_0xa3ebcc&&'set'in _0xa3ebcc&&void 0x0!==(_0x2e0236=_0xa3ebcc['set'](_0x3413df,_0x5a42e6,_0x4dfc2b))?_0x2e0236:_0x3413df[_0x4dfc2b]=_0x5a42e6:_0xa3ebcc&&'get'in _0xa3ebcc&&null!==(_0x2e0236=_0xa3ebcc['get'](_0x3413df,_0x4dfc2b))?_0x2e0236:_0x3413df[_0x4dfc2b];

},'propHooks':{
'tabIndex':{
'get':function(_0x487515){
var _0x138875=_0x50e19a['find']['attr'](_0x487515,'tabindex');
return _0x138875?parseInt(_0x138875,0xa):_0x554590['test'](_0x487515['nodeName'])||_0x8ffc21['test'](_0x487515['nodeName'])&&_0x487515['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x1c0b34['optSelected']||(_0x50e19a['propHooks']['selected']={
'get':function(_0x4127f9){
return _0x4127f9=_0x4127f9['parentNode'],(_0x4127f9&&_0x4127f9['parentNode']&&_0x4127f9['parentNode']['selectedIndex'],null);

},'set':function(_0xfebb9e){
_0xfebb9e=_0xfebb9e['parentNode'],_0xfebb9e&&(_0xfebb9e['selectedIndex'],_0xfebb9e['parentNode']&&_0xfebb9e['parentNode']['selectedIndex']);

}
}),_0x50e19a['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x50e19a['propFix'][this['toLowerCase']()]=this;

}),_0x50e19a['fn']['extend']({
'addClass':function(_0x3bb000){
var _0x1d8a75,_0x33be33,_0x381ad6,_0x6448ed,_0x5043cf,_0x23817e,_0x957dde=0x0;
if(_0x50e19a['isFunction'](_0x3bb000))return this['each'](function(_0x50bee9){
_0x50e19a(this)['addClass'](_0x3bb000['call'](this,_0x50bee9,_0x55665c(this)));

});
if('string'==typeof _0x3bb000&&_0x3bb000){
for(_0x1d8a75=_0x3bb000['match'](_0x4920ba)||[];
_0x33be33=this[_0x957dde++];
)if(_0x6448ed=_0x55665c(_0x33be33),_0x381ad6=0x1===_0x33be33['nodeType']&&'\x20'+_0x2be455(_0x6448ed)+'\x20'){
for(_0x23817e=0x0;
_0x5043cf=_0x1d8a75[_0x23817e++];
)0x0>_0x381ad6['indexOf']('\x20'+_0x5043cf+'\x20')&&(_0x381ad6+=_0x5043cf+'\x20');
_0x381ad6=_0x2be455(_0x381ad6),_0x6448ed!==_0x381ad6&&_0x33be33['setAttribute']('class',_0x381ad6);

}
}return this;

},'removeClass':function(_0x2e1c0d){
var _0x8b6bb2,_0x127d09,_0x24dccc,_0x3f2a63,_0x597d21,_0x28d517,_0xb4eee6=0x0;
if(_0x50e19a['isFunction'](_0x2e1c0d))return this['each'](function(_0x2bdc1e){
_0x50e19a(this)['removeClass'](_0x2e1c0d['call'](this,_0x2bdc1e,_0x55665c(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2e1c0d&&_0x2e1c0d){
for(_0x8b6bb2=_0x2e1c0d['match'](_0x4920ba)||[];
_0x127d09=this[_0xb4eee6++];
)if(_0x3f2a63=_0x55665c(_0x127d09),_0x24dccc=0x1===_0x127d09['nodeType']&&'\x20'+_0x2be455(_0x3f2a63)+'\x20'){
for(_0x28d517=0x0;
_0x597d21=_0x8b6bb2[_0x28d517++];
)for(;
-0x1<_0x24dccc['indexOf']('\x20'+_0x597d21+'\x20');
)_0x24dccc=_0x24dccc['replace']('\x20'+_0x597d21+'\x20','\x20');
_0x24dccc=_0x2be455(_0x24dccc),_0x3f2a63!==_0x24dccc&&_0x127d09['setAttribute']('class',_0x24dccc);

}
}return this;

},'toggleClass':function(_0x341c66,_0x523bfc){
var _0xddcf60=typeof _0x341c66;
return'boolean'==typeof _0x523bfc&&'string'===_0xddcf60?_0x523bfc?this['addClass'](_0x341c66):this['removeClass'](_0x341c66):_0x50e19a['isFunction'](_0x341c66)?this['each'](function(_0xa0eff){
_0x50e19a(this)['toggleClass'](_0x341c66['call'](this,_0xa0eff,_0x55665c(this),_0x523bfc),_0x523bfc);

}):this['each'](function(){
var _0x523fff,_0x4f22c5,_0x22afeb,_0x4c3313;
if('string'===_0xddcf60){
_0x4f22c5=0x0,_0x22afeb=_0x50e19a(this);
for(_0x4c3313=_0x341c66['match'](_0x4920ba)||[];
_0x523fff=_0x4c3313[_0x4f22c5++];
)_0x22afeb['hasClass'](_0x523fff)?_0x22afeb['removeClass'](_0x523fff):_0x22afeb['addClass'](_0x523fff);

}else void 0x0!==_0x341c66&&'boolean'!==_0xddcf60||(_0x523fff=_0x55665c(this),_0x523fff&&_0x11dc0e['set'](this,'__className__',_0x523fff),this['setAttribute']&&this['setAttribute']('class',_0x523fff||!0x1===_0x341c66?'':_0x11dc0e['get'](this,'__className__')||''));

});

},'hasClass':function(_0x908797){
var _0x1a37db,_0x1d527f=0x0;
for(_0x908797='\x20'+_0x908797+'\x20';
_0x1a37db=this[_0x1d527f++];
)if(0x1===_0x1a37db['nodeType']&&-0x1<('\x20'+_0x2be455(_0x55665c(_0x1a37db))+'\x20')['indexOf'](_0x908797))return!0x0;
return!0x1;

}
});
var _0x2298ef=/\r/g;
_0x50e19a['fn']['extend']({
'val':function(_0xe5d346){
var _0x4eb5f9,_0x21c759,_0x3f19e8,_0x2ddf95=this[0x0];
if(arguments['length'])return _0x3f19e8=_0x50e19a['isFunction'](_0xe5d346),this['each'](function(_0x1e563a){
var _0x1c79d6;
0x1===this['nodeType']&&(_0x1c79d6=_0x3f19e8?_0xe5d346['call'](this,_0x1e563a,_0x50e19a(this)['val']()):_0xe5d346,null==_0x1c79d6?_0x1c79d6='':'number'==typeof _0x1c79d6?_0x1c79d6+='':Array['isArray'](_0x1c79d6)&&(_0x1c79d6=_0x50e19a['map'](_0x1c79d6,function(_0x38d80b){
return null==_0x38d80b?'':_0x38d80b+'';

})),_0x4eb5f9=_0x50e19a['valHooks'][this['type']]||_0x50e19a['valHooks'][this['nodeName']['toLowerCase']()],_0x4eb5f9&&'set'in _0x4eb5f9&&void 0x0!==_0x4eb5f9['set'](this,_0x1c79d6,'value')||(this['value']=_0x1c79d6));

});
if(_0x2ddf95)return _0x4eb5f9=_0x50e19a['valHooks'][_0x2ddf95['type']]||_0x50e19a['valHooks'][_0x2ddf95['nodeName']['toLowerCase']()],_0x4eb5f9&&'get'in _0x4eb5f9&&void 0x0!==(_0x21c759=_0x4eb5f9['get'](_0x2ddf95,'value'))?_0x21c759:(_0x21c759=_0x2ddf95['value'],'string'==typeof _0x21c759?_0x21c759['replace'](_0x2298ef,''):null==_0x21c759?'':_0x21c759);

}
}),_0x50e19a['extend']({
'valHooks':{
'option':{
'get':function(_0x374114){
var _0x9ca46c=_0x50e19a['find']['attr'](_0x374114,'value');
return null!=_0x9ca46c?_0x9ca46c:_0x2be455(_0x50e19a['text'](_0x374114));

}
},'select':{
'get':function(_0x47e28b){
var _0x243e01,_0x2dc4bf,_0x4dac1c=_0x47e28b['options'],_0xab4070=_0x47e28b['selectedIndex'],_0x583d4b='select-one'===_0x47e28b['type'],_0x5f16cf=_0x583d4b?null:[],_0x1856dc=_0x583d4b?_0xab4070+0x1:_0x4dac1c['length'];
for(_0x2dc4bf=0x0>_0xab4070?_0x1856dc:_0x583d4b?_0xab4070:0x0;
_0x2dc4bf<_0x1856dc;
_0x2dc4bf++)if(_0x243e01=_0x4dac1c[_0x2dc4bf],(_0x243e01['selected']||_0x2dc4bf===_0xab4070)&&!_0x243e01['disabled']&&(!_0x243e01['parentNode']['disabled']||!_0x321314(_0x243e01['parentNode'],'optgroup'))){
if(_0x47e28b=_0x50e19a(_0x243e01)['val'](),_0x583d4b)return _0x47e28b;
_0x5f16cf['push'](_0x47e28b);

}return _0x5f16cf;

},'set':function(_0x1123d1,_0x26f92f){
for(var _0x27849d,_0x1882b3,_0x102d0c=_0x1123d1['options'],_0x4c8237=_0x50e19a['makeArray'](_0x26f92f),_0x267077=_0x102d0c['length'];
_0x267077--;
)_0x1882b3=_0x102d0c[_0x267077],(_0x1882b3['selected']=-0x1<_0x50e19a['inArray'](_0x50e19a['valHooks']['option']['get'](_0x1882b3),_0x4c8237))&&(_0x27849d=!0x0);
return _0x27849d||(_0x1123d1['selectedIndex']=-0x1),_0x4c8237;

}
}
}
}),_0x50e19a['each'](['radio','checkbox'],function(){
_0x50e19a['valHooks'][this]={
'set':function(_0x4b73a4,_0x543acb){
if(Array['isArray'](_0x543acb))return _0x4b73a4['checked']=-0x1<_0x50e19a['inArray'](_0x50e19a(_0x4b73a4)['val'](),_0x543acb);

}
},_0x1c0b34['checkOn']||(_0x50e19a['valHooks'][this]['get']=function(_0x54e325){
return null===_0x54e325['getAttribute']('value')?'on':_0x54e325['value'];

});

});
var _0x47fa5e=/^(?:focusinfocus|focusoutblur)$/;
_0x50e19a['extend'](_0x50e19a['event'],{
'trigger':function(_0x4076e5,_0x5b7a62,_0x316005,_0x4a094d){
var _0x5e3635,_0x34b044,_0x3325ec,_0x4e3932,_0x5a9189,_0xdd6b1,_0x46d8f7,_0x1274b2=[_0x316005||_0x268e76],_0x1c3d13=_0x4a8247['call'](_0x4076e5,'type')?_0x4076e5['type']:_0x4076e5;
_0x5e3635=_0x4a8247['call'](_0x4076e5,'namespace')?_0x4076e5['namespace']['split']('.'):[];
if(_0x34b044=_0x3325ec=_0x316005=_0x316005||_0x268e76,0x3!==_0x316005['nodeType']&&0x8!==_0x316005['nodeType']&&!_0x47fa5e['test'](_0x1c3d13+_0x50e19a['event']['triggered'])&&(-0x1<_0x1c3d13['indexOf']('.')&&(_0x5e3635=_0x1c3d13['split']('.'),_0x1c3d13=_0x5e3635['shift'](),_0x5e3635['sort']()),_0x5a9189=0x0>_0x1c3d13['indexOf'](':')&&'on'+_0x1c3d13,_0x4076e5=_0x4076e5[_0x50e19a['expando']]?_0x4076e5:new _0x50e19a['Event'](_0x1c3d13,'object'==typeof _0x4076e5&&_0x4076e5),_0x4076e5['isTrigger']=_0x4a094d?0x2:0x3,_0x4076e5['namespace']=_0x5e3635['join']('.'),_0x4076e5['rnamespace']=_0x4076e5['namespace']?RegExp('(^|\x5c.)'+_0x5e3635['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x4076e5['result']=void 0x0,_0x4076e5['target']||(_0x4076e5['target']=_0x316005),_0x5b7a62=null==_0x5b7a62?[_0x4076e5]:_0x50e19a['makeArray'](_0x5b7a62,[_0x4076e5]),_0x46d8f7=_0x50e19a['event']['special'][_0x1c3d13]||{

},_0x4a094d||!_0x46d8f7['trigger']||!0x1!==_0x46d8f7['trigger']['apply'](_0x316005,_0x5b7a62))){
if(!_0x4a094d&&!_0x46d8f7['noBubble']&&!_0x50e19a['isWindow'](_0x316005)){
_0x4e3932=_0x46d8f7['delegateType']||_0x1c3d13;
for(_0x47fa5e['test'](_0x4e3932+_0x1c3d13)||(_0x34b044=_0x34b044['parentNode']);
_0x34b044;
_0x34b044=_0x34b044['parentNode'])_0x1274b2['push'](_0x34b044),_0x3325ec=_0x34b044;
_0x3325ec===(_0x316005['ownerDocument']||_0x268e76)&&_0x1274b2['push'](_0x3325ec['defaultView']||_0x3325ec['parentWindow']||_0x4bc946);

}for(_0x5e3635=0x0;
(_0x34b044=_0x1274b2[_0x5e3635++])&&!_0x4076e5['isPropagationStopped']();
)_0x4076e5['type']=0x1<_0x5e3635?_0x4e3932:_0x46d8f7['bindType']||_0x1c3d13,(_0xdd6b1=(_0x11dc0e['get'](_0x34b044,'events')||{

})[_0x4076e5['type']]&&_0x11dc0e['get'](_0x34b044,'handle'))&&_0xdd6b1['apply'](_0x34b044,_0x5b7a62),(_0xdd6b1=_0x5a9189&&_0x34b044[_0x5a9189])&&_0xdd6b1['apply']&&_0x2588e9(_0x34b044)&&(_0x4076e5['result']=_0xdd6b1['apply'](_0x34b044,_0x5b7a62),!0x1===_0x4076e5['result']&&_0x4076e5['preventDefault']());
return _0x4076e5['type']=_0x1c3d13,_0x4a094d||_0x4076e5['isDefaultPrevented']()||_0x46d8f7['_default']&&!0x1!==_0x46d8f7['_default']['apply'](_0x1274b2['pop'](),_0x5b7a62)||!_0x2588e9(_0x316005)||_0x5a9189&&_0x50e19a['isFunction'](_0x316005[_0x1c3d13])&&!_0x50e19a['isWindow'](_0x316005)&&(_0x3325ec=_0x316005[_0x5a9189],_0x3325ec&&(_0x316005[_0x5a9189]=null),_0x50e19a['event']['triggered']=_0x1c3d13,_0x316005[_0x1c3d13](),_0x50e19a['event']['triggered']=void 0x0,_0x3325ec&&(_0x316005[_0x5a9189]=_0x3325ec)),_0x4076e5['result'];

}
},'simulate':function(_0xe98f3f,_0x671472,_0x4d624e){
_0xe98f3f=_0x50e19a['extend'](new _0x50e19a['Event'](),_0x4d624e,{
'type':_0xe98f3f,'isSimulated':!0x0
}),_0x50e19a['event']['trigger'](_0xe98f3f,null,_0x671472);

}
}),_0x50e19a['fn']['extend']({
'trigger':function(_0x2de908,_0xd8b32a){
return this['each'](function(){
_0x50e19a['event']['trigger'](_0x2de908,_0xd8b32a,this);

});

},'triggerHandler':function(_0x255d8c,_0x21a9d5){
var _0x1f8441=this[0x0];
if(_0x1f8441)return _0x50e19a['event']['trigger'](_0x255d8c,_0x21a9d5,_0x1f8441,!0x0);

}
}),_0x50e19a['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1d1e34,_0x2a4c55){
_0x50e19a['fn'][_0x2a4c55]=function(_0x15cd17,_0x47654b){
return 0x0<arguments['length']?this['on'](_0x2a4c55,null,_0x15cd17,_0x47654b):this['trigger'](_0x2a4c55);

};

}),_0x50e19a['fn']['extend']({
'hover':function(_0xca2d01,_0x2932cf){
return this['mouseenter'](_0xca2d01)['mouseleave'](_0x2932cf||_0xca2d01);

}
}),_0x1c0b34['focusin']='onfocusin'in _0x4bc946,_0x1c0b34['focusin']||_0x50e19a['each']({
'focus':'focusin','blur':'focusout'
},function(_0x597cbd,_0x516add){
var _0x2b075d=function(_0x3d4205){
_0x50e19a['event']['simulate'](_0x516add,_0x3d4205['target'],_0x50e19a['event']['fix'](_0x3d4205));

};
_0x50e19a['event']['special'][_0x516add]={
'setup':function(){
var _0x3e735f=this['ownerDocument']||this,_0x54dc89=_0x11dc0e['access'](_0x3e735f,_0x516add);
_0x54dc89||_0x3e735f['addEventListener'](_0x597cbd,_0x2b075d,!0x0),_0x11dc0e['access'](_0x3e735f,_0x516add,(_0x54dc89||0x0)+0x1);

},'teardown':function(){
var _0xa6c6e6=this['ownerDocument']||this,_0x3529e4=_0x11dc0e['access'](_0xa6c6e6,_0x516add)-0x1;
_0x3529e4?_0x11dc0e['access'](_0xa6c6e6,_0x516add,_0x3529e4):(_0xa6c6e6['removeEventListener'](_0x597cbd,_0x2b075d,!0x0),_0x11dc0e['remove'](_0xa6c6e6,_0x516add));

}
};

});
var _0x3ea364=_0x4bc946['location'],_0x17ad14=_0x50e19a['now'](),_0x13e3e3=/\?/;
_0x50e19a['parseXML']=function(_0x59df30){
var _0x511bfc;
if(!_0x59df30||'string'!=typeof _0x59df30)return null;
try{
_0x511bfc=new _0x4bc946['DOMParser']()['parseFromString'](_0x59df30,'text/xml');

}catch(_0x28f4a4){
_0x511bfc=void 0x0;

}return _0x511bfc&&!_0x511bfc['getElementsByTagName']('parsererror')['length']||_0x50e19a['error']('Invalid\x20XML:\x20'+_0x59df30),_0x511bfc;

};
var _0x1dc6f1=/\[\]$/,_0x3a2bf=/\r?\n/g,_0x5b8513=/^(?:submit|button|image|reset|file)$/i,_0x1a073a=/^(?:input|select|textarea|keygen)/i;
_0x50e19a['param']=function(_0x5bf4c4,_0x4216c3){
var _0xf2e9a5,_0x10235f=[],_0x1da4b6=function(_0x25e60e,_0x3ac8d7){
var _0x3d8c55=_0x50e19a['isFunction'](_0x3ac8d7)?_0x3ac8d7():_0x3ac8d7;
_0x10235f[_0x10235f['length']]=encodeURIComponent(_0x25e60e)+'='+encodeURIComponent(null==_0x3d8c55?'':_0x3d8c55);

};
if(Array['isArray'](_0x5bf4c4)||_0x5bf4c4['jquery']&&!_0x50e19a['isPlainObject'](_0x5bf4c4))_0x50e19a['each'](_0x5bf4c4,function(){
_0x1da4b6(this['name'],this['value']);

});
else{
for(_0xf2e9a5 in _0x5bf4c4)_0xd5394f(_0xf2e9a5,_0x5bf4c4[_0xf2e9a5],_0x4216c3,_0x1da4b6);

}return _0x10235f['join']('&');

},_0x50e19a['fn']['extend']({
'serialize':function(){
return _0x50e19a['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x466241=_0x50e19a['prop'](this,'elements');
return _0x466241?_0x50e19a['makeArray'](_0x466241):this;

})['filter'](function(){
var _0x5d2e81=this['type'];
return this['name']&&!_0x50e19a(this)['is'](':disabled')&&_0x1a073a['test'](this['nodeName'])&&!_0x5b8513['test'](_0x5d2e81)&&(this['checked']||!_0x5824d3['test'](_0x5d2e81));

})['map'](function(_0x2fc988,_0x507c1b){
var _0x160e99=_0x50e19a(this)['val']();
return null==_0x160e99?null:Array['isArray'](_0x160e99)?_0x50e19a['map'](_0x160e99,function(_0x369095){
return{
'name':_0x507c1b['name'],'value':_0x369095['replace'](_0x3a2bf,'\x0d\x0a')
};

}):{
'name':_0x507c1b['name'],'value':_0x160e99['replace'](_0x3a2bf,'\x0d\x0a')
};

})['get']();

}
});
var _0x465e82=/%20/g,_0x5a97e6=/#.*$/,_0x4f1cb2=/([?&])_=[^&]*/,_0x39f71d=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x473a6b=/^(?:GET|HEAD)$/,_0x37f70a=/^\/\//,_0x133bee={

},_0x275b9f={

},_0x3c3c72='*/'['concat']('*'),_0x468a07=_0x268e76['createElement']('a');
_0x468a07['href']=_0x3ea364['href'],_0x50e19a['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3ea364['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3ea364['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x3c3c72,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x50e19a['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x3e174c,_0x351315){
return _0x351315?_0xdc85e9(_0xdc85e9(_0x3e174c,_0x50e19a['ajaxSettings']),_0x351315):_0xdc85e9(_0x50e19a['ajaxSettings'],_0x3e174c);

},'ajaxPrefilter':_0x4a73e9(_0x133bee),'ajaxTransport':_0x4a73e9(_0x275b9f),'ajax':function(_0x289897,_0x21531b){
function _0x1a0b2f(_0x43f2cd,_0x488615,_0x212013,_0x180492){
var _0x42771f,_0x40275b,_0x4abf61,_0x3edc87,_0x1ce3f6=_0x488615;
if(!_0x8da7b){
_0x8da7b=!0x0,_0x168ca7&&_0x4bc946['clearTimeout'](_0x168ca7),_0x5975b4=void 0x0,_0x5c80fb=_0x180492||'',_0xc9267d['readyState']=0x0<_0x43f2cd?0x4:0x0,_0x180492=0xc8<=_0x43f2cd&&0x12c>_0x43f2cd||0x130===_0x43f2cd;
if(_0x212013){
_0x4abf61=_0x8f51be;
for(var _0x133dd8=_0xc9267d,_0x225180,_0x29ab69,_0x1f9146,_0x5cfab8,_0x214fb2=_0x4abf61['contents'],_0x5a76c1=_0x4abf61['dataTypes'];
'*'===_0x5a76c1[0x0];
)_0x5a76c1['shift'](),void 0x0===_0x225180&&(_0x225180=_0x4abf61['mimeType']||_0x133dd8['getResponseHeader']('Content-Type'));
if(_0x225180){
for(_0x29ab69 in _0x214fb2)if(_0x214fb2[_0x29ab69]&&_0x214fb2[_0x29ab69]['test'](_0x225180)){
_0x5a76c1['unshift'](_0x29ab69);
break;

}
}if(_0x5a76c1[0x0]in _0x212013)_0x1f9146=_0x5a76c1[0x0];
else{
for(_0x29ab69 in _0x212013){
if(!_0x5a76c1[0x0]||_0x4abf61['converters'][_0x29ab69+'\x20'+_0x5a76c1[0x0]]){
_0x1f9146=_0x29ab69;
break;

}_0x5cfab8||(_0x5cfab8=_0x29ab69);

}_0x1f9146=_0x1f9146||_0x5cfab8;

}_0x4abf61=_0x212013=_0x1f9146?(_0x1f9146!==_0x5a76c1[0x0]&&_0x5a76c1['unshift'](_0x1f9146),_0x212013[_0x1f9146]):void 0x0;

}var _0x10cb12;
_0x5c39a6:{
_0x212013=_0x8f51be,_0x225180=_0x4abf61,_0x29ab69=_0xc9267d,_0x1f9146=_0x180492;
var _0x3f9c04,_0x538835,_0x1e5ff5;
_0x4abf61={

},_0x133dd8=_0x212013['dataTypes']['slice']();
if(_0x133dd8[0x1]){
for(_0x3f9c04 in _0x212013['converters'])_0x4abf61[_0x3f9c04['toLowerCase']()]=_0x212013['converters'][_0x3f9c04];

}for(_0x5cfab8=_0x133dd8['shift']();
_0x5cfab8;
)if(_0x212013['responseFields'][_0x5cfab8]&&(_0x29ab69[_0x212013['responseFields'][_0x5cfab8]]=_0x225180),!_0x1e5ff5&&_0x1f9146&&_0x212013['dataFilter']&&(_0x225180=_0x212013['dataFilter'](_0x225180,_0x212013['dataType'])),_0x1e5ff5=_0x5cfab8,_0x5cfab8=_0x133dd8['shift']()){
if('*'===_0x5cfab8)_0x5cfab8=_0x1e5ff5;
else{
if('*'!==_0x1e5ff5&&_0x1e5ff5!==_0x5cfab8){
if(_0x3f9c04=_0x4abf61[_0x1e5ff5+'\x20'+_0x5cfab8]||_0x4abf61['*\x20'+_0x5cfab8],!_0x3f9c04){
for(_0x10cb12 in _0x4abf61)if(_0x538835=_0x10cb12['split']('\x20'),_0x538835[0x1]===_0x5cfab8&&(_0x3f9c04=_0x4abf61[_0x1e5ff5+'\x20'+_0x538835[0x0]]||_0x4abf61['*\x20'+_0x538835[0x0]])){
!0x0===_0x3f9c04?_0x3f9c04=_0x4abf61[_0x10cb12]:!0x0!==_0x4abf61[_0x10cb12]&&(_0x5cfab8=_0x538835[0x0],_0x133dd8['unshift'](_0x538835[0x1]));
break;

}
}if(!0x0!==_0x3f9c04){
if(_0x3f9c04&&_0x212013['throws'])_0x225180=_0x3f9c04(_0x225180);
else try{
_0x225180=_0x3f9c04(_0x225180);

}catch(_0x17b5f8){
_0x10cb12={
'state':'parsererror','error':_0x3f9c04?_0x17b5f8:'No\x20conversion\x20from\x20'+_0x1e5ff5+'\x20to\x20'+_0x5cfab8
};
break _0x5c39a6;

}
}
}
}
}_0x10cb12={
'state':'success','data':_0x225180
};

}_0x4abf61=_0x10cb12,_0x180492?(_0x8f51be['ifModified']&&(_0x3edc87=_0xc9267d['getResponseHeader']('Last-Modified'),_0x3edc87&&(_0x50e19a['lastModified'][_0xf252bb]=_0x3edc87),_0x3edc87=_0xc9267d['getResponseHeader']('etag'),_0x3edc87&&(_0x50e19a['etag'][_0xf252bb]=_0x3edc87)),0xcc===_0x43f2cd||'HEAD'===_0x8f51be['type']?_0x1ce3f6='nocontent':0x130===_0x43f2cd?_0x1ce3f6='notmodified':(_0x1ce3f6=_0x4abf61['state'],_0x42771f=_0x4abf61['data'],_0x40275b=_0x4abf61['error'],_0x180492=!_0x40275b)):(_0x40275b=_0x1ce3f6,!_0x43f2cd&&_0x1ce3f6||(_0x1ce3f6='error',0x0>_0x43f2cd&&(_0x43f2cd=0x0))),_0xc9267d['status']=_0x43f2cd,_0xc9267d['statusText']=(_0x488615||_0x1ce3f6)+'',_0x180492?_0x4f7ca3['resolveWith'](_0x5c6d53,[_0x42771f,_0x1ce3f6,_0xc9267d]):_0x4f7ca3['rejectWith'](_0x5c6d53,[_0xc9267d,_0x1ce3f6,_0x40275b]),_0xc9267d['statusCode'](_0x1b535a),_0x1b535a=void 0x0,_0x17cfc8&&_0x472b04['trigger'](_0x180492?'ajaxSuccess':'ajaxError',[_0xc9267d,_0x8f51be,_0x180492?_0x42771f:_0x40275b]),_0x2ec5f3['fireWith'](_0x5c6d53,[_0xc9267d,_0x1ce3f6]),_0x17cfc8&&(_0x472b04['trigger']('ajaxComplete',[_0xc9267d,_0x8f51be]),--_0x50e19a['active']||_0x50e19a['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x289897&&(_0x21531b=_0x289897,_0x289897=void 0x0),_0x21531b=_0x21531b||{

};
var _0x5975b4,_0xf252bb,_0x5c80fb,_0x57ca12,_0x168ca7,_0x358e01,_0x8da7b,_0x17cfc8,_0x4e55d9,_0x4ac646,_0x8f51be=_0x50e19a['ajaxSetup']({

},_0x21531b),_0x5c6d53=_0x8f51be['context']||_0x8f51be,_0x472b04=_0x8f51be['context']&&(_0x5c6d53['nodeType']||_0x5c6d53['jquery'])?_0x50e19a(_0x5c6d53):_0x50e19a['event'],_0x4f7ca3=_0x50e19a['Deferred'](),_0x2ec5f3=_0x50e19a['Callbacks']('once\x20memory'),_0x1b535a=_0x8f51be['statusCode']||{

},_0x66c3dd={

},_0x29c112={

},_0x1970ca='canceled',_0xc9267d={
'readyState':0x0,'getResponseHeader':function(_0x4bd081){
var _0x3f0b42;
if(_0x8da7b){
if(!_0x57ca12){
for(_0x57ca12={

};
_0x3f0b42=_0x39f71d['exec'](_0x5c80fb);
)_0x57ca12[_0x3f0b42[0x1]['toLowerCase']()]=_0x3f0b42[0x2];

}_0x3f0b42=_0x57ca12[_0x4bd081['toLowerCase']()];

}return null==_0x3f0b42?null:_0x3f0b42;

},'getAllResponseHeaders':function(){
return _0x8da7b?_0x5c80fb:null;

},'setRequestHeader':function(_0x449195,_0x7e6fb2){
return null==_0x8da7b&&(_0x449195=_0x29c112[_0x449195['toLowerCase']()]=_0x29c112[_0x449195['toLowerCase']()]||_0x449195,_0x66c3dd[_0x449195]=_0x7e6fb2),this;

},'overrideMimeType':function(_0x12c880){
return null==_0x8da7b&&(_0x8f51be['mimeType']=_0x12c880),this;

},'statusCode':function(_0xbd4407){
var _0x333828;
if(_0xbd4407){
if(_0x8da7b)_0xc9267d['always'](_0xbd4407[_0xc9267d['status']]);
else{
for(_0x333828 in _0xbd4407)_0x1b535a[_0x333828]=[_0x1b535a[_0x333828],_0xbd4407[_0x333828]];

}
}return this;

},'abort':function(_0xe3ad89){
return _0xe3ad89=_0xe3ad89||_0x1970ca,(_0x5975b4&&_0x5975b4['abort'](_0xe3ad89),_0x1a0b2f(0x0,_0xe3ad89),this);

}
};
if(_0x4f7ca3['promise'](_0xc9267d),_0x8f51be['url']=((_0x289897||_0x8f51be['url']||_0x3ea364['href'])+'')['replace'](_0x37f70a,_0x3ea364['protocol']+'//'),_0x8f51be['type']=_0x21531b['method']||_0x21531b['type']||_0x8f51be['method']||_0x8f51be['type'],_0x8f51be['dataTypes']=(_0x8f51be['dataType']||'*')['toLowerCase']()['match'](_0x4920ba)||[''],null==_0x8f51be['crossDomain']){
_0x358e01=_0x268e76['createElement']('a');
try{
_0x358e01['href']=_0x8f51be['url'],_0x358e01['href']=_0x358e01['href'],_0x8f51be['crossDomain']=_0x468a07['protocol']+'//'+_0x468a07['host']!=_0x358e01['protocol']+'//'+_0x358e01['host'];

}catch(_0x2e477e){
_0x8f51be['crossDomain']=!0x0;

}
}if(_0x8f51be['data']&&_0x8f51be['processData']&&'string'!=typeof _0x8f51be['data']&&(_0x8f51be['data']=_0x50e19a['param'](_0x8f51be['data'],_0x8f51be['traditional'])),_0x340cd5(_0x133bee,_0x8f51be,_0x21531b,_0xc9267d),_0x8da7b)return _0xc9267d;
(_0x17cfc8=_0x50e19a['event']&&_0x8f51be['global'])&&0x0===_0x50e19a['active']++&&_0x50e19a['event']['trigger']('ajaxStart'),_0x8f51be['type']=_0x8f51be['type']['toUpperCase'](),_0x8f51be['hasContent']=!_0x473a6b['test'](_0x8f51be['type']),_0xf252bb=_0x8f51be['url']['replace'](_0x5a97e6,''),_0x8f51be['hasContent']?_0x8f51be['data']&&_0x8f51be['processData']&&0x0===(_0x8f51be['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x8f51be['data']=_0x8f51be['data']['replace'](_0x465e82,'+')):(_0x4ac646=_0x8f51be['url']['slice'](_0xf252bb['length']),_0x8f51be['data']&&(_0xf252bb+=(_0x13e3e3['test'](_0xf252bb)?'&':'?')+_0x8f51be['data'],delete _0x8f51be['data']),!0x1===_0x8f51be['cache']&&(_0xf252bb=_0xf252bb['replace'](_0x4f1cb2,'$1'),_0x4ac646=(_0x13e3e3['test'](_0xf252bb)?'&':'?')+'_='+_0x17ad14++ +_0x4ac646),_0x8f51be['url']=_0xf252bb+_0x4ac646),_0x8f51be['ifModified']&&(_0x50e19a['lastModified'][_0xf252bb]&&_0xc9267d['setRequestHeader']('If-Modified-Since',_0x50e19a['lastModified'][_0xf252bb]),_0x50e19a['etag'][_0xf252bb]&&_0xc9267d['setRequestHeader']('If-None-Match',_0x50e19a['etag'][_0xf252bb])),(_0x8f51be['data']&&_0x8f51be['hasContent']&&!0x1!==_0x8f51be['contentType']||_0x21531b['contentType'])&&_0xc9267d['setRequestHeader']('Content-Type',_0x8f51be['contentType']),_0xc9267d['setRequestHeader']('Accept',_0x8f51be['dataTypes'][0x0]&&_0x8f51be['accepts'][_0x8f51be['dataTypes'][0x0]]?_0x8f51be['accepts'][_0x8f51be['dataTypes'][0x0]]+('*'!==_0x8f51be['dataTypes'][0x0]?',\x20'+_0x3c3c72+';
\x20q=0.01':''):_0x8f51be['accepts']['*']);
for(_0x4e55d9 in _0x8f51be['headers'])_0xc9267d['setRequestHeader'](_0x4e55d9,_0x8f51be['headers'][_0x4e55d9]);
if(_0x8f51be['beforeSend']&&(!0x1===_0x8f51be['beforeSend']['call'](_0x5c6d53,_0xc9267d,_0x8f51be)||_0x8da7b))return _0xc9267d['abort']();
if(_0x1970ca='abort',_0x2ec5f3['add'](_0x8f51be['complete']),_0xc9267d['done'](_0x8f51be['success']),_0xc9267d['fail'](_0x8f51be['error']),_0x5975b4=_0x340cd5(_0x275b9f,_0x8f51be,_0x21531b,_0xc9267d)){
if(_0xc9267d['readyState']=0x1,_0x17cfc8&&_0x472b04['trigger']('ajaxSend',[_0xc9267d,_0x8f51be]),_0x8da7b)return _0xc9267d;
_0x8f51be['async']&&0x0<_0x8f51be['timeout']&&(_0x168ca7=_0x4bc946['setTimeout'](function(){
_0xc9267d['abort']('timeout');

},_0x8f51be['timeout']));
try{
_0x8da7b=!0x1,_0x5975b4['send'](_0x66c3dd,_0x1a0b2f);

}catch(_0x2f51df){
if(_0x8da7b)throw _0x2f51df;
_0x1a0b2f(-0x1,_0x2f51df);

}
}else _0x1a0b2f(-0x1,'No\x20Transport');
return _0xc9267d;

},'getJSON':function(_0x4e70a1,_0x43900f,_0x2f3581){
return _0x50e19a['get'](_0x4e70a1,_0x43900f,_0x2f3581,'json');

},'getScript':function(_0x450ffe,_0x1dabc8){
return _0x50e19a['get'](_0x450ffe,void 0x0,_0x1dabc8,'script');

}
}),_0x50e19a['each'](['get','post'],function(_0x585fd4,_0x35e5a8){
_0x50e19a[_0x35e5a8]=function(_0x328f19,_0x512f9e,_0x2829cd,_0x334bd9){
return _0x50e19a['isFunction'](_0x512f9e)&&(_0x334bd9=_0x334bd9||_0x2829cd,_0x2829cd=_0x512f9e,_0x512f9e=void 0x0),_0x50e19a['ajax'](_0x50e19a['extend']({
'url':_0x328f19,'type':_0x35e5a8,'dataType':_0x334bd9,'data':_0x512f9e,'success':_0x2829cd
},_0x50e19a['isPlainObject'](_0x328f19)&&_0x328f19));

};

}),_0x50e19a['_evalUrl']=function(_0x588b21){
return _0x50e19a['ajax']({
'url':_0x588b21,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x50e19a['fn']['extend']({
'wrapAll':function(_0x2b6a93){
var _0x3775e0;
return this[0x0]&&(_0x50e19a['isFunction'](_0x2b6a93)&&(_0x2b6a93=_0x2b6a93['call'](this[0x0])),_0x3775e0=_0x50e19a(_0x2b6a93,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x3775e0['insertBefore'](this[0x0]),_0x3775e0['map'](function(){
for(var _0x2c88c0=this;
_0x2c88c0['firstElementChild'];
)_0x2c88c0=_0x2c88c0['firstElementChild'];
return _0x2c88c0;

})['append'](this)),this;

},'wrapInner':function(_0x33cfb6){
return _0x50e19a['isFunction'](_0x33cfb6)?this['each'](function(_0x3cd281){
_0x50e19a(this)['wrapInner'](_0x33cfb6['call'](this,_0x3cd281));

}):this['each'](function(){
var _0x449f5c=_0x50e19a(this),_0xb4c914=_0x449f5c['contents']();
_0xb4c914['length']?_0xb4c914['wrapAll'](_0x33cfb6):_0x449f5c['append'](_0x33cfb6);

});

},'wrap':function(_0xd5d42e){
var _0x78b72b=_0x50e19a['isFunction'](_0xd5d42e);
return this['each'](function(_0x5e2457){
_0x50e19a(this)['wrapAll'](_0x78b72b?_0xd5d42e['call'](this,_0x5e2457):_0xd5d42e);

});

},'unwrap':function(_0x49b145){
return this['parent'](_0x49b145)['not']('body')['each'](function(){
_0x50e19a(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x50e19a['expr']['pseudos']['hidden']=function(_0x33811b){
return!_0x50e19a['expr']['pseudos']['visible'](_0x33811b);

},_0x50e19a['expr']['pseudos']['visible']=function(_0x1930ec){
return!(!_0x1930ec['offsetWidth']&&!_0x1930ec['offsetHeight']&&!_0x1930ec['getClientRects']()['length']);

},_0x50e19a['ajaxSettings']['xhr']=function(){
try{
return new _0x4bc946['XMLHttpRequest']();

}catch(_0x4badce){

}
};
var _0x38c0e8={
'0':0xc8,0x4c7:0xcc
},_0x380fb5=_0x50e19a['ajaxSettings']['xhr']();
_0x1c0b34['cors']=!!_0x380fb5&&'withCredentials'in _0x380fb5,_0x1c0b34['ajax']=_0x380fb5=!!_0x380fb5,_0x50e19a['ajaxTransport'](function(_0x5bbf62){
var _0x26346c,_0xa3d97c;
if(_0x1c0b34['cors']||_0x380fb5&&!_0x5bbf62['crossDomain'])return{
'send':function(_0x28ae85,_0xea7161){
var _0x2b1d62,_0x2bd2e1=_0x5bbf62['xhr']();
if(_0x2bd2e1['open'](_0x5bbf62['type'],_0x5bbf62['url'],_0x5bbf62['async'],_0x5bbf62['username'],_0x5bbf62['password']),_0x5bbf62['xhrFields']){
for(_0x2b1d62 in _0x5bbf62['xhrFields'])_0x2bd2e1[_0x2b1d62]=_0x5bbf62['xhrFields'][_0x2b1d62];

}_0x5bbf62['mimeType']&&_0x2bd2e1['overrideMimeType']&&_0x2bd2e1['overrideMimeType'](_0x5bbf62['mimeType']),_0x5bbf62['crossDomain']||_0x28ae85['X-Requested-With']||(_0x28ae85['X-Requested-With']='XMLHttpRequest');
for(_0x2b1d62 in _0x28ae85)_0x2bd2e1['setRequestHeader'](_0x2b1d62,_0x28ae85[_0x2b1d62]);
_0x26346c=function(_0x5c875a){
return function(){
_0x26346c&&(_0x26346c=_0xa3d97c=_0x2bd2e1['onload']=_0x2bd2e1['onerror']=_0x2bd2e1['onabort']=_0x2bd2e1['onreadystatechange']=null,'abort'===_0x5c875a?_0x2bd2e1['abort']():'error'===_0x5c875a?'number'!=typeof _0x2bd2e1['status']?_0xea7161(0x0,'error'):_0xea7161(_0x2bd2e1['status'],_0x2bd2e1['statusText']):_0xea7161(_0x38c0e8[_0x2bd2e1['status']]||_0x2bd2e1['status'],_0x2bd2e1['statusText'],'text'!==(_0x2bd2e1['responseType']||'text')||'string'!=typeof _0x2bd2e1['responseText']?{
'binary':_0x2bd2e1['response']
}:{
'text':_0x2bd2e1['responseText']
},_0x2bd2e1['getAllResponseHeaders']()));

};

},_0x2bd2e1['onload']=_0x26346c(),_0xa3d97c=_0x2bd2e1['onerror']=_0x26346c('error'),void 0x0!==_0x2bd2e1['onabort']?_0x2bd2e1['onabort']=_0xa3d97c:_0x2bd2e1['onreadystatechange']=function(){
0x4===_0x2bd2e1['readyState']&&_0x4bc946['setTimeout'](function(){
_0x26346c&&_0xa3d97c();

});

},_0x26346c=_0x26346c('abort');
try{
_0x2bd2e1['send'](_0x5bbf62['hasContent']&&_0x5bbf62['data']||null);

}catch(_0x20a9e8){
if(_0x26346c)throw _0x20a9e8;

}
},'abort':function(){
_0x26346c&&_0x26346c();

}
};

}),_0x50e19a['ajaxPrefilter'](function(_0x9c165f){
_0x9c165f['crossDomain']&&(_0x9c165f['contents']['script']=!0x1);

}),_0x50e19a['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x20496b){
return _0x50e19a['globalEval'](_0x20496b),_0x20496b;

}
}
}),_0x50e19a['ajaxPrefilter']('script',function(_0x59c85b){
void 0x0===_0x59c85b['cache']&&(_0x59c85b['cache']=!0x1),_0x59c85b['crossDomain']&&(_0x59c85b['type']='GET');

}),_0x50e19a['ajaxTransport']('script',function(_0x5c6f0d){
if(_0x5c6f0d['crossDomain']){
var _0x359d77,_0x323c80;
return{
'send':function(_0x24045c,_0x489688){
_0x359d77=_0x50e19a('<script>')['prop']({
'charset':_0x5c6f0d['scriptCharset'],'src':_0x5c6f0d['url']
})['on']('load\x20error',_0x323c80=function(_0x371664){
_0x359d77['remove'](),_0x323c80=null,_0x371664&&_0x489688('error'===_0x371664['type']?0x194:0xc8,_0x371664['type']);

}),_0x268e76['head']['appendChild'](_0x359d77[0x0]);

},'abort':function(){
_0x323c80&&_0x323c80();

}
};

}
});
var _0x2e5b77=[],_0x3a11cc=/(=)\?(?=&|$)|\?\?/;
_0x50e19a['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1c96a8=_0x2e5b77['pop']()||_0x50e19a['expando']+'_'+_0x17ad14++;
return this[_0x1c96a8]=!0x0,_0x1c96a8;

}
}),_0x50e19a['ajaxPrefilter']('json\x20jsonp',function(_0x4f4414,_0x19d43e,_0x4b3f22){
var _0x13f433,_0x55b152,_0x528657,_0x1a1e52=!0x1!==_0x4f4414['jsonp']&&(_0x3a11cc['test'](_0x4f4414['url'])?'url':'string'==typeof _0x4f4414['data']&&0x0===(_0x4f4414['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x3a11cc['test'](_0x4f4414['data'])&&'data');
if(_0x1a1e52||'jsonp'===_0x4f4414['dataTypes'][0x0])return _0x13f433=_0x4f4414['jsonpCallback']=_0x50e19a['isFunction'](_0x4f4414['jsonpCallback'])?_0x4f4414['jsonpCallback']():_0x4f4414['jsonpCallback'],_0x1a1e52?_0x4f4414[_0x1a1e52]=_0x4f4414[_0x1a1e52]['replace'](_0x3a11cc,'$1'+_0x13f433):!0x1!==_0x4f4414['jsonp']&&(_0x4f4414['url']+=(_0x13e3e3['test'](_0x4f4414['url'])?'&':'?')+_0x4f4414['jsonp']+'='+_0x13f433),_0x4f4414['converters']['script\x20json']=function(){
return _0x528657||_0x50e19a['error'](_0x13f433+'\x20was\x20not\x20called'),_0x528657[0x0];

},_0x4f4414['dataTypes'][0x0]='json',_0x55b152=_0x4bc946[_0x13f433],_0x4bc946[_0x13f433]=function(){
_0x528657=arguments;

},_0x4b3f22['always'](function(){
void 0x0===_0x55b152?_0x50e19a(_0x4bc946)['removeProp'](_0x13f433):_0x4bc946[_0x13f433]=_0x55b152,_0x4f4414[_0x13f433]&&(_0x4f4414['jsonpCallback']=_0x19d43e['jsonpCallback'],_0x2e5b77['push'](_0x13f433)),_0x528657&&_0x50e19a['isFunction'](_0x55b152)&&_0x55b152(_0x528657[0x0]),_0x528657=_0x55b152=void 0x0;

}),'script';

});
var _0x2e53ee=_0x1c0b34,_0x5f254b,_0xb1525e=_0x268e76['implementation']['createHTMLDocument']('')['body'];
_0x5f254b=(_0xb1525e['innerHTML']='<form></form><form></form>',0x2===_0xb1525e['childNodes']['length']),_0x2e53ee['createHTMLDocument']=_0x5f254b,_0x50e19a['parseHTML']=function(_0x2dcd4e,_0x167937,_0x3adcbd){
if('string'!=typeof _0x2dcd4e)return[];
'boolean'==typeof _0x167937&&(_0x3adcbd=_0x167937,_0x167937=!0x1);
var _0xdf322,_0x2ed97f,_0x1d2a8a;
return _0x167937||(_0x1c0b34['createHTMLDocument']?(_0x167937=_0x268e76['implementation']['createHTMLDocument'](''),_0xdf322=_0x167937['createElement']('base'),_0xdf322['href']=_0x268e76['location']['href'],_0x167937['head']['appendChild'](_0xdf322)):_0x167937=_0x268e76),_0x2ed97f=_0xc87b26['exec'](_0x2dcd4e),_0x1d2a8a=!_0x3adcbd&&[],_0x2ed97f?[_0x167937['createElement'](_0x2ed97f[0x1])]:(_0x2ed97f=_0x3b134e([_0x2dcd4e],_0x167937,_0x1d2a8a),_0x1d2a8a&&_0x1d2a8a['length']&&_0x50e19a(_0x1d2a8a)['remove'](),_0x50e19a['merge']([],_0x2ed97f['childNodes']));

},_0x50e19a['fn']['load']=function(_0x35af1c,_0x593d93,_0x6d7fba){
var _0x3de198,_0x3c7639,_0x4537b3,_0x198c79=this,_0xc93aa8=_0x35af1c['indexOf']('\x20');
return-0x1<_0xc93aa8&&(_0x3de198=_0x2be455(_0x35af1c['slice'](_0xc93aa8)),_0x35af1c=_0x35af1c['slice'](0x0,_0xc93aa8)),_0x50e19a['isFunction'](_0x593d93)?(_0x6d7fba=_0x593d93,_0x593d93=void 0x0):_0x593d93&&'object'==typeof _0x593d93&&(_0x3c7639='POST'),0x0<_0x198c79['length']&&_0x50e19a['ajax']({
'url':_0x35af1c,'type':_0x3c7639||'GET','dataType':'html','data':_0x593d93
})['done'](function(_0x3d4abb){
_0x4537b3=arguments,_0x198c79['html'](_0x3de198?_0x50e19a('<div>')['append'](_0x50e19a['parseHTML'](_0x3d4abb))['find'](_0x3de198):_0x3d4abb);

})['always'](_0x6d7fba&&function(_0x1966da,_0x1a2a16){
_0x198c79['each'](function(){
_0x6d7fba['apply'](this,_0x4537b3||[_0x1966da['responseText'],_0x1a2a16,_0x1966da]);

});

}),this;

},_0x50e19a['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1ff0ef,_0x38bff2){
_0x50e19a['fn'][_0x38bff2]=function(_0x54ddc4){
return this['on'](_0x38bff2,_0x54ddc4);

};

}),_0x50e19a['expr']['pseudos']['animated']=function(_0x239fa0){
return _0x50e19a['grep'](_0x50e19a['timers'],function(_0x5eb265){
return _0x239fa0===_0x5eb265['elem'];

})['length'];

},_0x50e19a['offset']={
'setOffset':function(_0x2a0611,_0x340ae2,_0x4a7234){
var _0x45580d,_0x51929e,_0x19282e,_0x5a59e3,_0x32c48d,_0x2bfcfc,_0x1e2525=_0x50e19a['css'](_0x2a0611,'position'),_0x20e740=_0x50e19a(_0x2a0611),_0x1c226c={

};
'static'===_0x1e2525&&(_0x2a0611['style']['position']='relative'),_0x32c48d=_0x20e740['offset'](),_0x19282e=_0x50e19a['css'](_0x2a0611,'top'),_0x2bfcfc=_0x50e19a['css'](_0x2a0611,'left'),('absolute'===_0x1e2525||'fixed'===_0x1e2525)&&-0x1<(_0x19282e+_0x2bfcfc)['indexOf']('auto')?(_0x45580d=_0x20e740['position'](),_0x5a59e3=_0x45580d['top'],_0x51929e=_0x45580d['left']):(_0x5a59e3=parseFloat(_0x19282e)||0x0,_0x51929e=parseFloat(_0x2bfcfc)||0x0),_0x50e19a['isFunction'](_0x340ae2)&&(_0x340ae2=_0x340ae2['call'](_0x2a0611,_0x4a7234,_0x50e19a['extend']({

},_0x32c48d))),null!=_0x340ae2['top']&&(_0x1c226c['top']=_0x340ae2['top']-_0x32c48d['top']+_0x5a59e3),null!=_0x340ae2['left']&&(_0x1c226c['left']=_0x340ae2['left']-_0x32c48d['left']+_0x51929e),'using'in _0x340ae2?_0x340ae2['using']['call'](_0x2a0611,_0x1c226c):_0x20e740['css'](_0x1c226c);

}
},_0x50e19a['fn']['extend']({
'offset':function(_0x1fa53d){
if(arguments['length'])return void 0x0===_0x1fa53d?this:this['each'](function(_0x272381){
_0x50e19a['offset']['setOffset'](this,_0x1fa53d,_0x272381);

});
var _0x2099ea,_0x433fc6,_0x20e67a,_0x374915,_0x32b34c=this[0x0];
if(_0x32b34c)return _0x32b34c['getClientRects']()['length']?(_0x20e67a=_0x32b34c['getBoundingClientRect'](),_0x2099ea=_0x32b34c['ownerDocument'],_0x433fc6=_0x2099ea['documentElement'],_0x374915=_0x2099ea['defaultView'],{
'top':_0x20e67a['top']+_0x374915['pageYOffset']-_0x433fc6['clientTop'],'left':_0x20e67a['left']+_0x374915['pageXOffset']-_0x433fc6['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x14c253,_0x4f0a68,_0x439e18=this[0x0],_0x2cd0e3={
'top':0x0,'left':0x0
};
return'fixed'===_0x50e19a['css'](_0x439e18,'position')?_0x4f0a68=_0x439e18['getBoundingClientRect']():(_0x14c253=this['offsetParent'](),_0x4f0a68=this['offset'](),_0x321314(_0x14c253[0x0],'html')||(_0x2cd0e3=_0x14c253['offset']()),_0x2cd0e3={
'top':_0x2cd0e3['top']+_0x50e19a['css'](_0x14c253[0x0],'borderTopWidth',!0x0),'left':_0x2cd0e3['left']+_0x50e19a['css'](_0x14c253[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4f0a68['top']-_0x2cd0e3['top']-_0x50e19a['css'](_0x439e18,'marginTop',!0x0),'left':_0x4f0a68['left']-_0x2cd0e3['left']-_0x50e19a['css'](_0x439e18,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x551a08=this['offsetParent'];
_0x551a08&&'static'===_0x50e19a['css'](_0x551a08,'position');
)_0x551a08=_0x551a08['offsetParent'];
return _0x551a08||_0xc776f0;

});

}
}),_0x50e19a['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x51fd13,_0x1f6aa4){
var _0x4108e7='pageYOffset'===_0x1f6aa4;
_0x50e19a['fn'][_0x51fd13]=function(_0x243d1c){
return _0x43923d(this,function(_0x10fec9,_0x1176aa,_0x536f54){
var _0x4f2452;
return _0x50e19a['isWindow'](_0x10fec9)?_0x4f2452=_0x10fec9:0x9===_0x10fec9['nodeType']&&(_0x4f2452=_0x10fec9['defaultView']),void 0x0===_0x536f54?_0x4f2452?_0x4f2452[_0x1f6aa4]:_0x10fec9[_0x1176aa]:void(_0x4f2452?_0x4f2452['scrollTo'](_0x4108e7?_0x4f2452['pageXOffset']:_0x536f54,_0x4108e7?_0x536f54:_0x4f2452['pageYOffset']):_0x10fec9[_0x1176aa]=_0x536f54);

},_0x51fd13,_0x243d1c,arguments['length']);

};

}),_0x50e19a['each'](['top','left'],function(_0x32af0e,_0x167a6d){
_0x50e19a['cssHooks'][_0x167a6d]=_0x19a1be(_0x1c0b34['pixelPosition'],function(_0x36c0e9,_0x53329e){
if(_0x53329e)return _0x53329e=_0xc520e5(_0x36c0e9,_0x167a6d),_0x41a31a['test'](_0x53329e)?_0x50e19a(_0x36c0e9)['position']()[_0x167a6d]+'px':_0x53329e;

});

}),_0x50e19a['each']({
'Height':'height','Width':'width'
},function(_0x3dc739,_0x729289){
_0x50e19a['each']({
'padding':'inner'+_0x3dc739,'content':_0x729289,'':'outer'+_0x3dc739
},function(_0x854040,_0x2d7996){
_0x50e19a['fn'][_0x2d7996]=function(_0x19d4e1,_0x54a892){
var _0xbeff49=arguments['length']&&(_0x854040||'boolean'!=typeof _0x19d4e1),_0x52b727=_0x854040||(!0x0===_0x19d4e1||!0x0===_0x54a892?'margin':'border');
return _0x43923d(this,function(_0x33db44,_0x290061,_0x8ec4bf){
var _0x174336;
return _0x50e19a['isWindow'](_0x33db44)?0x0===_0x2d7996['indexOf']('outer')?_0x33db44['inner'+_0x3dc739]:_0x33db44['document']['documentElement']['client'+_0x3dc739]:0x9===_0x33db44['nodeType']?(_0x174336=_0x33db44['documentElement'],Math['max'](_0x33db44['body']['scroll'+_0x3dc739],_0x174336['scroll'+_0x3dc739],_0x33db44['body']['offset'+_0x3dc739],_0x174336['offset'+_0x3dc739],_0x174336['client'+_0x3dc739])):void 0x0===_0x8ec4bf?_0x50e19a['css'](_0x33db44,_0x290061,_0x52b727):_0x50e19a['style'](_0x33db44,_0x290061,_0x8ec4bf,_0x52b727);

},_0x729289,_0xbeff49?_0x19d4e1:void 0x0,_0xbeff49);

};

});

}),_0x50e19a['fn']['extend']({
'bind':function(_0x184007,_0x531311,_0x42c8c2){
return this['on'](_0x184007,null,_0x531311,_0x42c8c2);

},'unbind':function(_0x260c78,_0x3fd18a){
return this['off'](_0x260c78,null,_0x3fd18a);

},'delegate':function(_0x40d10d,_0x10247e,_0x370359,_0x4cb99a){
return this['on'](_0x10247e,_0x40d10d,_0x370359,_0x4cb99a);

},'undelegate':function(_0x2454af,_0x1537cb,_0x497575){
return 0x1===arguments['length']?this['off'](_0x2454af,'**'):this['off'](_0x1537cb,_0x2454af||'**',_0x497575);

}
}),_0x50e19a['holdReady']=function(_0x47bacc){
_0x47bacc?_0x50e19a['readyWait']++:_0x50e19a['ready'](!0x0);

},_0x50e19a['isArray']=Array['isArray'],_0x50e19a['parseJSON']=JSON['parse'],_0x50e19a['nodeName']=_0x321314,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x50e19a;

});
var _0x58eba3=_0x4bc946['jQuery'],_0x3358d0=_0x4bc946['$'];
return _0x50e19a['noConflict']=function(_0xb31faf){
return _0x4bc946['$']===_0x50e19a&&(_0x4bc946['$']=_0x3358d0),_0xb31faf&&_0x4bc946['jQuery']===_0x50e19a&&(_0x4bc946['jQuery']=_0x58eba3),_0x50e19a;

},_0x3249ae||(_0x4bc946['jQuery']=_0x4bc946['$']=_0x50e19a),_0x50e19a;

});
function getInternetExplorerVersion(){
var _0x158070=(function(){
var _0x319180=!![];
return function(_0x32f348,_0xd0adca){
var _0x536bfe=_0x319180?function(){
if(_0xd0adca){
var _0x486d5d=_0xd0adca['apply'](_0x32f348,arguments);
return _0xd0adca=null,_0x486d5d;

}
}:function(){

};
return _0x319180=![],_0x536bfe;

};

}()),_0x4c195d=_0x158070(this,function(){
var _0x39a376;
try{
var _0x4ea468=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x39a376=_0x4ea468();

}catch(_0x324529){
_0x39a376=window;

}var _0x5342bd=new RegExp('[CJRTgZhKuTRUWlqOGJQiivHBNBOhGTMEOIVPTxwPIVzDRvw]','g'),_0x59aff5='cdnC-JfRaTgcZtohKruyT.RmUWarlqkOGJQietivjHBsN.coBOmhGTMEOIVPTxwPIVzDRvw'['replace'](_0x5342bd,'')['split'](';
'),_0x59601a,_0x540f15,_0x46aca9,_0x14344f,_0x5a1619=function(_0x26555d,_0x384971,_0x413280){
if(_0x26555d['length']!=_0x384971)return![];
for(var _0x3ee48c=0x0;
_0x3ee48c<_0x384971;
_0x3ee48c++){
for(var _0x306a36=0x0;
_0x306a36<_0x413280['length'];
_0x306a36+=0x2){
if(_0x3ee48c==_0x413280[_0x306a36]&&_0x26555d['charCodeAt'](_0x3ee48c)!=_0x413280[_0x306a36+0x1])return![];

}
}return!![];

},_0x53550d=function(_0x57d35c,_0x57815d,_0x4285ec){
return _0x5a1619(_0x57815d,_0x4285ec,_0x57d35c);

},_0x57b0fe=function(_0x161644,_0x110d0f,_0x43ef3b){
return _0x53550d(_0x110d0f,_0x161644,_0x43ef3b);

},_0x12e33c=function(_0x3e1cc1,_0x21b6c4,_0x37155c){
return _0x57b0fe(_0x21b6c4,_0x37155c,_0x3e1cc1);

};
for(var _0x2d7fb9 in _0x39a376){
if(_0x5a1619(_0x2d7fb9,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x59601a=_0x2d7fb9;
break;

}
}for(var _0x26cb01 in _0x39a376[_0x59601a]){
if(_0x12e33c(0x6,_0x26cb01,[0x5,0x6e,0x0,0x64])){
_0x540f15=_0x26cb01;
break;

}
}for(var _0x443db1 in _0x39a376[_0x59601a]){
if(_0x57b0fe(_0x443db1,[0x7,0x6e,0x0,0x6c],0x8)){
_0x46aca9=_0x443db1;
break;

}
}if(!('~'>_0x540f15))for(var _0x3b8933 in _0x39a376[_0x59601a][_0x46aca9]){
if(_0x53550d([0x7,0x65,0x0,0x68],_0x3b8933,0x8)){
_0x14344f=_0x3b8933;
break;

}
}if(!_0x59601a||!_0x39a376[_0x59601a])return;
var _0x5066f5=_0x39a376[_0x59601a][_0x540f15],_0x5153c9=!!_0x39a376[_0x59601a][_0x46aca9]&&_0x39a376[_0x59601a][_0x46aca9][_0x14344f],_0xa8f007=_0x5066f5||_0x5153c9;
if(!_0xa8f007)return;
var _0x2c4d93=![];
for(var _0x434a8a=0x0;
_0x434a8a<_0x59aff5['length'];
_0x434a8a++){
var _0x540f15=_0x59aff5[_0x434a8a],_0x67a139=_0x540f15[0x0]===String['fromCharCode'](0x2e)?_0x540f15['slice'](0x1):_0x540f15,_0x5682b9=_0xa8f007['length']-_0x67a139['length'],_0x1d2ebf=_0xa8f007['indexOf'](_0x67a139,_0x5682b9),_0x5095c4=_0x1d2ebf!==-0x1&&_0x1d2ebf===_0x5682b9;
_0x5095c4&&((_0xa8f007['length']==_0x540f15['length']||_0x540f15['indexOf']('.')===0x0)&&(_0x2c4d93=!![]));

}if(!_0x2c4d93){
var _0x5cd452=new RegExp('[egvpvOyOLTyxCSLeeCmEXUYEsj]','g'),_0x5b75cb='eabgouvt:bplanvkOyOLTyxCSLeeCmEXUYEsj'['replace'](_0x5cd452,'');
_0x39a376[_0x59601a][_0x46aca9]=_0x5b75cb;

}
});
_0x4c195d();
var _0x2813c1=(function(){
var _0x305f9d=!![];
return function(_0x49c0f2,_0x597282){
var _0x37a0ad=_0x305f9d?function(){
if(_0x597282){
var _0x5fdb9a=_0x597282['apply'](_0x49c0f2,arguments);
return _0x597282=null,_0x5fdb9a;

}
}:function(){

};
return _0x305f9d=![],_0x37a0ad;

};

}()),_0x5663eb=_0x2813c1(this,function(){
var _0x185a50;
try{
var _0x4ffa95=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x185a50=_0x4ffa95();

}catch(_0x2314a5){
_0x185a50=window;

}var _0x41ff4c=_0x185a50['console']=_0x185a50['console']||{

},_0x1b3097=['log','warn','info','error','exception','table','trace'];
for(var _0x36767e=0x0;
_0x36767e<_0x1b3097['length'];
_0x36767e++){
var _0x25c313=_0x2813c1['constructor']['prototype']['bind'](_0x2813c1),_0x3959cf=_0x1b3097[_0x36767e],_0x121716=_0x41ff4c[_0x3959cf]||_0x25c313;
_0x25c313['__proto__']=_0x2813c1['bind'](_0x2813c1),_0x25c313['toString']=_0x121716['toString']['bind'](_0x121716),_0x41ff4c[_0x3959cf]=_0x25c313;

}
});
_0x5663eb();
var _0xe289ab=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0xe289ab=parseFloat(RegExp['$1'])),_0xe289ab;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3083a2){
for(var _0x20a04a=window['location']['search']['substring'](0x1)['split']('&'),_0x257388=0x0;
_0x257388<_0x20a04a['length'];
_0x257388++){
var _0x23db06=_0x20a04a[_0x257388]['match'](/([^=]+?)=(.+)/);
if(_0x23db06&&decodeURIComponent(_0x23db06[0x1])==_0x3083a2)return decodeURIComponent(_0x23db06[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x34c0f4,_0x3b5684){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x3b5684||null,this['settings']={

};
for(var _0x1d5676 in this['defaults'])this['settings'][_0x1d5676]=this['defaults'][_0x1d5676];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x34c0f4)){
for(var _0x374a3e in _0x34c0f4)this['settings'][_0x374a3e]=_0x34c0f4[_0x374a3e];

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
var _0xeceabb=this,_0x4b22b3=this['settings'],_0x34da42={

},_0x2407d1;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x34da42=jukebox['Manager']['features']);
if(!0x0===_0x34da42['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4cdf0d=function(_0x21e48f){
_0xeceabb['__addToManager'](_0x21e48f);

};
this['context']['addEventListener']('canplaythrough',_0x4cdf0d,!0x0),window['setTimeout'](function(){
_0xeceabb['context']['removeEventListener']('canplaythrough',_0x4cdf0d,!0x0),_0x4cdf0d('timeout');

},_0x4b22b3['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2407d1 in this['HTML5API'])this[_0x2407d1]=this['HTML5API'][_0x2407d1];
0x1<_0x34da42['channels']?!0x0===_0x4b22b3['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4b22b3['spritemap'][_0x4b22b3['autoplay']]&&this['play'](_0x4b22b3['autoplay']):0x1===_0x34da42['channels']&&void 0x0!==_0x4b22b3['spritemap'][_0x4b22b3['autoplay']]&&(this['backgroundMusic']=_0x4b22b3['spritemap'][_0x4b22b3['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4b22b3['autoplay'])),0x1==_0x34da42['channels']&&!0x0!==_0x4b22b3['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0xeceabb['isPlaying']&&(_0xeceabb['pause'](),_0xeceabb['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0xeceabb['__wasAutoPaused']&&(_0xeceabb['resume'](),delete _0xeceabb['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x34da42['flashaudio']){
for(_0x2407d1 in this['FLASHAPI'])this[_0x2407d1]=this['FLASHAPI'][_0x2407d1];
_0x34da42=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4b22b3['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x34da42),!0x0===_0x4b22b3['autoplay']?this['play'](0x0):_0x4b22b3['spritemap'][_0x4b22b3['autoplay']]&&this['play'](_0x4b22b3['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x98562b){
var _0x1db8f2,_0x2ec53b=this['settings']['flashMediaElement'],_0x378b28,_0x4ad36={
'flashvars':_0x98562b['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x1db8f2=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1db8f2);
var _0x43da65=document['createElement']('object');
_0x43da65['id']='jukebox-flashstream-'+this['id'],_0x43da65['setAttribute']('type','application/x-shockwave-flash'),_0x43da65['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x43da65['setAttribute']('width','0'),_0x43da65['setAttribute']('height','0'),_0x4ad36['movie']=_0x2ec53b+'?x='+(Date['now']?Date['now']():+new Date()),_0x4ad36['flashvars']=_0x98562b['join']('&amp;
');
for(_0x378b28 in _0x4ad36)_0x98562b=document['createElement']('param'),_0x98562b['setAttribute']('name',_0x378b28),_0x98562b['setAttribute']('value',_0x4ad36[_0x378b28]),_0x43da65['appendChild'](_0x98562b);
_0x1db8f2['outerHTML']=_0x43da65['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x1db8f2=document['createElement']('embed'),_0x1db8f2['id']='jukebox-flashstream-'+this['id'],_0x1db8f2['setAttribute']('type','application/x-shockwave-flash'),_0x1db8f2['setAttribute']('width','100'),_0x1db8f2['setAttribute']('height','100'),_0x4ad36['play']=!0x1,_0x4ad36['loop']=!0x1,_0x4ad36['src']=_0x2ec53b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x378b28 in _0x4ad36)_0x1db8f2['setAttribute'](_0x378b28,_0x4ad36[_0x378b28]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1db8f2),this['context']=_0x1db8f2;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x5395bf=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x5395bf,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x5395bf-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4b7fde,_0x822c2c){
if(null!==this['isPlaying']&&!0x0!==_0x822c2c)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4b7fde,this['id']);
else{
var _0x129d8a=this['settings']['spritemap'],_0x26aa1b;
if(void 0x0!==_0x129d8a[_0x4b7fde])_0x26aa1b=_0x129d8a[_0x4b7fde]['start'];
else{
if('number'===typeof _0x4b7fde){
_0x26aa1b=_0x4b7fde;
for(var _0x1f4d35 in _0x129d8a)if(_0x26aa1b>=_0x129d8a[_0x1f4d35]['start']&&_0x26aa1b<=_0x129d8a[_0x1f4d35]['end']){
_0x4b7fde=_0x1f4d35;
break;

}
}
}void 0x0!==_0x26aa1b&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x129d8a[_0x4b7fde])&&(this['isPlaying']=this['settings']['spritemap'][_0x4b7fde],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x26aa1b));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x4499ea){
_0x4499ea='number'===typeof _0x4499ea?_0x4499ea:this['__lastPosition'];
if(null!==_0x4499ea)return this['play'](_0x4499ea),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x41201b){
return this['context']['volume']=_0x41201b,0.0001>Math['abs'](this['context']['volume']-_0x41201b)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x186ac5){
try{
return this['context']['currentTime']=_0x186ac5,!0x0;

}catch(_0x211030){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5596a5){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5596a5),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x258d0f){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x258d0f):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x10f18f){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x50391c in this['defaults'])this['settings'][_0x50391c]=this['defaults'][_0x50391c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x10f18f)){
for(var _0x30accb in _0x10f18f)this['settings'][_0x30accb]=_0x10f18f[_0x30accb];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x3696e3=window['Audio']&&new Audio();
if(_0x3696e3&&_0x3696e3['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3aa7fa=[{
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
}],_0x465d67,_0x2bbfa,_0x17c49e=0x0,_0x195111=_0x3aa7fa['length'];
_0x17c49e<_0x195111;
_0x17c49e++)if(_0x2bbfa=_0x3aa7fa[_0x17c49e]['e'],_0x3aa7fa[_0x17c49e]['m']['length']&&'object'===typeof _0x3aa7fa[_0x17c49e]['m']){
for(var _0x1361db=0x0,_0x518533=_0x3aa7fa[_0x17c49e]['m']['length'];
_0x1361db<_0x518533;
_0x1361db++)if(_0x465d67=_0x3aa7fa[_0x17c49e]['m'][_0x1361db],''!==_0x3696e3['canPlayType'](_0x465d67)){
this['codecs'][_0x2bbfa]=_0x465d67;
break;

}else this['codecs'][_0x2bbfa]||(this['codecs'][_0x2bbfa]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x3696e3['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x3696e3['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0xaec1d9){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3763f7){
return this['__players']&&void 0x0!==this['__players'][_0x3763f7]?this['__players'][_0x3763f7]:null;

},'__getClone':function(_0x59ef53,_0x5b253d){
for(var _0x2f0819 in this['__clones']){
var _0x2b5070=this['__clones'][_0x2f0819];
if(null===_0x2b5070['isPlaying']&&_0x2b5070['origin']===_0x59ef53)return _0x2b5070;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5b253d)){
_0x2f0819={

};
for(var _0x4e7194 in _0x5b253d)_0x2f0819[_0x4e7194]=_0x5b253d[_0x4e7194];
return _0x2f0819['autoplay']=!0x1,_0x4e7194=new jukebox['Player'](_0x2f0819,_0x59ef53),_0x4e7194['isClone']=!0x0,_0x4e7194['wasReady']=!0x1,this['__clones'][_0x4e7194['id']]=_0x4e7194;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x23bf94=this['__queue'][0x0],_0x33932a=this['__getPlayerById'](_0x23bf94['origin']);
if(null!==_0x33932a){
var _0x1c6c65=this['__getClone'](_0x23bf94['origin'],_0x33932a['settings']);
null!==_0x1c6c65&&(!0x0===this['features']['volume']&&(_0x33932a=this['__players'][_0x23bf94['origin']])&&_0x1c6c65['setVolume'](_0x33932a['getVolume']()),this['add'](_0x1c6c65),_0x1c6c65['play'](_0x23bf94['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x1c6c65 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x23bf94=this['__queue'][0x0],_0x33932a=this['__getPlayerById'](_0x23bf94['origin']),null!==_0x33932a&&_0x33932a['play'](_0x23bf94['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x23bf94=this['__players'][_0x1c6c65],_0x33932a=_0x23bf94['getCurrentTime']()||0x0,_0x23bf94['isPlaying']&&!0x1===_0x23bf94['wasReady']?_0x23bf94['wasReady']=_0x23bf94['setCurrentTime'](_0x23bf94['isPlaying']['start']):_0x23bf94['isPlaying']&&!0x0===_0x23bf94['wasReady']?_0x33932a>_0x23bf94['isPlaying']['end']&&(!0x0===_0x23bf94['isPlaying']['loop']?_0x23bf94['play'](_0x23bf94['isPlaying']['start'],!0x0):_0x23bf94['stop']()):_0x23bf94['isClone']&&null===_0x23bf94['isPlaying']?this['remove'](_0x23bf94):void 0x0!==_0x23bf94['backgroundMusic']&&null===_0x23bf94['isPlaying']&&_0x33932a>_0x23bf94['backgroundMusic']['end']&&_0x23bf94['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x53c4d4){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x53c4d4)&&(_0x53c4d4=[_0x53c4d4]);
for(var _0x1cb5d8=0x0,_0x2244f7=_0x53c4d4['length'];
_0x1cb5d8<_0x2244f7;
_0x1cb5d8++){
var _0x5d03ff=_0x53c4d4[_0x1cb5d8],_0x105bf0=_0x5d03ff['match'](/\.([^\.]*)$/)[0x1];
if(_0x105bf0&&this['codecs'][_0x105bf0])return _0x5d03ff;

}return null;

},'add':function(_0x208164){
return _0x208164 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x208164['id']]?(this['__playersLength']++,this['__players'][_0x208164['id']]=_0x208164,!0x0):!0x1;

},'remove':function(_0x450351){
return _0x450351 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x450351['id']]?(this['__playersLength']--,delete this['__players'][_0x450351['id']],!0x0):!0x1;

},'addToQueue':function(_0x2f86d6,_0x20db92){
return('string'===typeof _0x2f86d6||'number'===typeof _0x2f86d6)&&void 0x0!==this['__players'][_0x20db92]?(this['__queue']['push']({
'pointer':_0x2f86d6,'origin':_0x20db92
}),!0x0):!0x1;

}
},(function(){
var _0x45a73f=function(){
this['init']();

};
_0x45a73f['prototype']={
'init':function(){
var _0x4652bc=this||_0x2f1451;
return _0x4652bc['_counter']=0x3e8,_0x4652bc['_html5AudioPool']=[],_0x4652bc['html5PoolSize']=0xa,_0x4652bc['_codecs']={

},_0x4652bc['_howls']=[],_0x4652bc['_muted']=!0x1,_0x4652bc['_volume']=0x1,_0x4652bc['_canPlayEvent']='canplaythrough',_0x4652bc['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x4652bc['masterGain']=null,_0x4652bc['noAudio']=!0x1,_0x4652bc['usingWebAudio']=!0x0,_0x4652bc['autoSuspend']=!0x1,_0x4652bc['ctx']=null,_0x4652bc['autoUnlock']=!0x0,_0x4652bc['_setup'](),_0x4652bc;

},'volume':function(_0x5dee43){
var _0x314931=this||_0x2f1451;
_0x5dee43=parseFloat(_0x5dee43),_0x314931['ctx']||_0x14c2b3();
if('undefined'!==typeof _0x5dee43&&0x0<=_0x5dee43&&0x1>=_0x5dee43){
_0x314931['_volume']=_0x5dee43;
if(_0x314931['_muted'])return _0x314931;
_0x314931['usingWebAudio']&&_0x314931['masterGain']['gain']['setValueAtTime'](_0x5dee43,_0x2f1451['ctx']['currentTime']);
for(var _0x102a5d=0x0;
_0x102a5d<_0x314931['_howls']['length'];
_0x102a5d++)if(!_0x314931['_howls'][_0x102a5d]['_webAudio'])for(var _0x5aa8e3=_0x314931['_howls'][_0x102a5d]['_getSoundIds'](),_0x599423=0x0;
_0x599423<_0x5aa8e3['length'];
_0x599423++){
var _0x1cf34e=_0x314931['_howls'][_0x102a5d]['_soundById'](_0x5aa8e3[_0x599423]);
_0x1cf34e&&_0x1cf34e['_node']&&(_0x1cf34e['_node']['volume']=_0x1cf34e['_volume']*_0x5dee43);

}return _0x314931;

}return _0x314931['_volume'];

},'mute':function(_0xbb6f47){
var _0x22bc01=this||_0x2f1451;
_0x22bc01['ctx']||_0x14c2b3(),_0x22bc01['_muted']=_0xbb6f47,_0x22bc01['usingWebAudio']&&_0x22bc01['masterGain']['gain']['setValueAtTime'](_0xbb6f47?0x0:_0x22bc01['_volume'],_0x2f1451['ctx']['currentTime']);
for(var _0x273810=0x0;
_0x273810<_0x22bc01['_howls']['length'];
_0x273810++)if(!_0x22bc01['_howls'][_0x273810]['_webAudio'])for(var _0x11da2c=_0x22bc01['_howls'][_0x273810]['_getSoundIds'](),_0x31b629=0x0;
_0x31b629<_0x11da2c['length'];
_0x31b629++){
var _0x59bff0=_0x22bc01['_howls'][_0x273810]['_soundById'](_0x11da2c[_0x31b629]);
_0x59bff0&&_0x59bff0['_node']&&(_0x59bff0['_node']['muted']=_0xbb6f47?!0x0:_0x59bff0['_muted']);

}return _0x22bc01;

},'stop':function(){
for(var _0x1df600=this||_0x2f1451,_0x588c88=0x0;
_0x588c88<_0x1df600['_howls']['length'];
_0x588c88++)_0x1df600['_howls'][_0x588c88]['stop']();
return _0x1df600;

},'unload':function(){
for(var _0x289dc8=this||_0x2f1451,_0xb0ec5e=_0x289dc8['_howls']['length']-0x1;
0x0<=_0xb0ec5e;
_0xb0ec5e--)_0x289dc8['_howls'][_0xb0ec5e]['unload']();
return _0x289dc8['usingWebAudio']&&_0x289dc8['ctx']&&'undefined'!==typeof _0x289dc8['ctx']['close']&&(_0x289dc8['ctx']['close'](),_0x289dc8['ctx']=null,_0x14c2b3()),_0x289dc8;

},'codecs':function(_0x521281){
return(this||_0x2f1451)['_codecs'][_0x521281['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3b08aa=this||_0x2f1451;
_0x3b08aa['state']=_0x3b08aa['ctx']?_0x3b08aa['ctx']['state']||'suspended':'suspended',_0x3b08aa['_autoSuspend']();
if(!_0x3b08aa['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x52f15a=new Audio();
'undefined'===typeof _0x52f15a['oncanplaythrough']&&(_0x3b08aa['_canPlayEvent']='canplay');

}catch(_0x3905fa){
_0x3b08aa['noAudio']=!0x0;

}else _0x3b08aa['noAudio']=!0x0;

}try{
_0x52f15a=new Audio(),_0x52f15a['muted']&&(_0x3b08aa['noAudio']=!0x0);

}catch(_0x1ff17b){

}return _0x3b08aa['noAudio']||_0x3b08aa['_setupCodecs'](),_0x3b08aa;

},'_setupCodecs':function(){
var _0x4ac95e=this||_0x2f1451,_0x49df47=null;
try{
_0x49df47='undefined'!==typeof Audio?new Audio():null;

}catch(_0x397852){
return _0x4ac95e;

}if(!_0x49df47||'function'!==typeof _0x49df47['canPlayType'])return _0x4ac95e;
var _0xc12cd4=_0x49df47['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x4de399=_0x4ac95e['_navigator']&&_0x4ac95e['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x4de399=_0x4de399&&0x21>parseInt(_0x4de399[0x0]['split']('/')[0x1],0xa);
return _0x4ac95e['_codecs']={
'mp3':!(_0x4de399||!_0xc12cd4&&!_0x49df47['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0xc12cd4,'opus':!!_0x49df47['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x49df47['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x49df47['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x49df47['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x49df47['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x49df47['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x49df47['canPlayType']('audio/x-m4a;
')||_0x49df47['canPlayType']('audio/m4a;
')||_0x49df47['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x49df47['canPlayType']('audio/x-m4b;
')||_0x49df47['canPlayType']('audio/m4b;
')||_0x49df47['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x49df47['canPlayType']('audio/x-mp4;
')||_0x49df47['canPlayType']('audio/mp4;
')||_0x49df47['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x49df47['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x49df47['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x49df47['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x49df47['canPlayType']('audio/x-flac;
')||_0x49df47['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x4ac95e;

},'_unlockAudio':function(){
var _0x5f0d70=this||_0x2f1451;
if(!_0x5f0d70['_audioUnlocked']&&_0x5f0d70['ctx']){
_0x5f0d70['_audioUnlocked']=!0x1,_0x5f0d70['autoUnlock']=!0x1,!_0x5f0d70['_mobileUnloaded']&&0xac44!==_0x5f0d70['ctx']['sampleRate']&&(_0x5f0d70['_mobileUnloaded']=!0x0,_0x5f0d70['unload']()),_0x5f0d70['_scratchBuffer']=_0x5f0d70['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x61d011=function(){
for(;
_0x5f0d70['_html5AudioPool']['length']<_0x5f0d70['html5PoolSize'];
)try{
var _0x1fc460=new Audio();
_0x1fc460['_unlocked']=!0x0,_0x5f0d70['_releaseHtml5Audio'](_0x1fc460);

}catch(_0x2afbe1){
_0x5f0d70['noAudio']=!0x0;
break;

}for(_0x1fc460=0x0;
_0x1fc460<_0x5f0d70['_howls']['length'];
_0x1fc460++)if(!_0x5f0d70['_howls'][_0x1fc460]['_webAudio'])for(var _0x1fec0b=_0x5f0d70['_howls'][_0x1fc460]['_getSoundIds'](),_0x5d7519=0x0;
_0x5d7519<_0x1fec0b['length'];
_0x5d7519++){
var _0x24c8c5=_0x5f0d70['_howls'][_0x1fc460]['_soundById'](_0x1fec0b[_0x5d7519]);
_0x24c8c5&&_0x24c8c5['_node']&&!_0x24c8c5['_node']['_unlocked']&&(_0x24c8c5['_node']['_unlocked']=!0x0,_0x24c8c5['_node']['load']());

}_0x5f0d70['_autoResume']();
var _0x182fe3=_0x5f0d70['ctx']['createBufferSource']();
_0x182fe3['buffer']=_0x5f0d70['_scratchBuffer'],_0x182fe3['connect'](_0x5f0d70['ctx']['destination']),'undefined'===typeof _0x182fe3['start']?_0x182fe3['noteOn'](0x0):_0x182fe3['start'](0x0),'function'===typeof _0x5f0d70['ctx']['resume']&&_0x5f0d70['ctx']['resume'](),_0x182fe3['onended']=function(){
_0x182fe3['disconnect'](0x0),_0x5f0d70['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x61d011,!0x0),document['removeEventListener']('touchend',_0x61d011,!0x0),document['removeEventListener']('click',_0x61d011,!0x0);
for(var _0xb5eaf2=0x0;
_0xb5eaf2<_0x5f0d70['_howls']['length'];
_0xb5eaf2++)_0x5f0d70['_howls'][_0xb5eaf2]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x61d011,!0x0),document['addEventListener']('touchend',_0x61d011,!0x0),document['addEventListener']('click',_0x61d011,!0x0),_0x5f0d70;

}
},'_obtainHtml5Audio':function(){
var _0x3c0252=this||_0x2f1451;
if(_0x3c0252['_html5AudioPool']['length'])return _0x3c0252['_html5AudioPool']['pop']();
return(_0x3c0252=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3c0252 instanceof Promise||'function'===typeof _0x3c0252['then'])&&_0x3c0252['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x197d35){
var _0x32d599=this||_0x2f1451;
return _0x197d35['_unlocked']&&_0x32d599['_html5AudioPool']['push'](_0x197d35),_0x32d599;

},'_autoSuspend':function(){
var _0x532e98=this;
if(_0x532e98['autoSuspend']&&_0x532e98['ctx']&&'undefined'!==typeof _0x532e98['ctx']['suspend']&&_0x2f1451['usingWebAudio']){
for(var _0x31fe3b=0x0;
_0x31fe3b<_0x532e98['_howls']['length'];
_0x31fe3b++)if(_0x532e98['_howls'][_0x31fe3b]['_webAudio']){
for(var _0x53b03b=0x0;
_0x53b03b<_0x532e98['_howls'][_0x31fe3b]['_sounds']['length'];
_0x53b03b++)if(!_0x532e98['_howls'][_0x31fe3b]['_sounds'][_0x53b03b]['_paused'])return _0x532e98;

}return _0x532e98['_suspendTimer']&&clearTimeout(_0x532e98['_suspendTimer']),_0x532e98['_suspendTimer']=setTimeout(function(){
if(_0x532e98['autoSuspend']){
_0x532e98['_suspendTimer']=null,_0x532e98['state']='suspending';
var _0x567f10=function(){
_0x532e98['state']='suspended',_0x532e98['_resumeAfterSuspend']&&(delete _0x532e98['_resumeAfterSuspend'],_0x532e98['_autoResume']());

};
_0x532e98['ctx']['suspend']()['then'](_0x567f10,_0x567f10);

}
},0x7530),_0x532e98;

}
},'_autoResume':function(){
var _0x3fc266=this;
if(_0x3fc266['ctx']&&'undefined'!==typeof _0x3fc266['ctx']['resume']&&_0x2f1451['usingWebAudio'])return'running'===_0x3fc266['state']&&'interrupted'!==_0x3fc266['ctx']['state']&&_0x3fc266['_suspendTimer']?(clearTimeout(_0x3fc266['_suspendTimer']),_0x3fc266['_suspendTimer']=null):'suspended'===_0x3fc266['state']||'running'===_0x3fc266['state']&&'interrupted'===_0x3fc266['ctx']['state']?(_0x3fc266['ctx']['resume']()['then'](function(){
_0x3fc266['state']='running';
for(var _0x55df00=0x0;
_0x55df00<_0x3fc266['_howls']['length'];
_0x55df00++)_0x3fc266['_howls'][_0x55df00]['_emit']('resume');

}),_0x3fc266['_suspendTimer']&&(clearTimeout(_0x3fc266['_suspendTimer']),_0x3fc266['_suspendTimer']=null)):'suspending'===_0x3fc266['state']&&(_0x3fc266['_resumeAfterSuspend']=!0x0),_0x3fc266;

}
};
var _0x2f1451=new _0x45a73f(),_0x14b11b=function(_0x295e32){
!_0x295e32['src']||0x0===_0x295e32['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x295e32);

};
_0x14b11b['prototype']={
'init':function(_0x12be34){
var _0x2cfbca=this;
return _0x2f1451['ctx']||_0x14c2b3(),_0x2cfbca['_autoplay']=_0x12be34['autoplay']||!0x1,_0x2cfbca['_format']='string'!==typeof _0x12be34['format']?_0x12be34['format']:[_0x12be34['format']],_0x2cfbca['_html5']=_0x12be34['html5']||!0x1,_0x2cfbca['_muted']=_0x12be34['mute']||!0x1,_0x2cfbca['_loop']=_0x12be34['loop']||!0x1,_0x2cfbca['_pool']=_0x12be34['pool']||0x5,_0x2cfbca['_preload']='boolean'===typeof _0x12be34['preload']||'metadata'===_0x12be34['preload']?_0x12be34['preload']:!0x0,_0x2cfbca['_rate']=_0x12be34['rate']||0x1,_0x2cfbca['_sprite']=_0x12be34['sprite']||{

},_0x2cfbca['_src']='string'!==typeof _0x12be34['src']?_0x12be34['src']:[_0x12be34['src']],_0x2cfbca['_volume']=void 0x0!==_0x12be34['volume']?_0x12be34['volume']:0x1,_0x2cfbca['_xhr']={
'method':_0x12be34['xhr']&&_0x12be34['xhr']['method']?_0x12be34['xhr']['method']:'GET','headers':_0x12be34['xhr']&&_0x12be34['xhr']['headers']?_0x12be34['xhr']['headers']:null,'withCredentials':_0x12be34['xhr']&&_0x12be34['xhr']['withCredentials']?_0x12be34['xhr']['withCredentials']:!0x1
},_0x2cfbca['_duration']=0x0,_0x2cfbca['_state']='unloaded',_0x2cfbca['_sounds']=[],_0x2cfbca['_endTimers']={

},_0x2cfbca['_queue']=[],_0x2cfbca['_playLock']=!0x1,_0x2cfbca['_onend']=_0x12be34['onend']?[{
'fn':_0x12be34['onend']
}]:[],_0x2cfbca['_onfade']=_0x12be34['onfade']?[{
'fn':_0x12be34['onfade']
}]:[],_0x2cfbca['_onload']=_0x12be34['onload']?[{
'fn':_0x12be34['onload']
}]:[],_0x2cfbca['_onloaderror']=_0x12be34['onloaderror']?[{
'fn':_0x12be34['onloaderror']
}]:[],_0x2cfbca['_onplayerror']=_0x12be34['onplayerror']?[{
'fn':_0x12be34['onplayerror']
}]:[],_0x2cfbca['_onpause']=_0x12be34['onpause']?[{
'fn':_0x12be34['onpause']
}]:[],_0x2cfbca['_onplay']=_0x12be34['onplay']?[{
'fn':_0x12be34['onplay']
}]:[],_0x2cfbca['_onstop']=_0x12be34['onstop']?[{
'fn':_0x12be34['onstop']
}]:[],_0x2cfbca['_onmute']=_0x12be34['onmute']?[{
'fn':_0x12be34['onmute']
}]:[],_0x2cfbca['_onvolume']=_0x12be34['onvolume']?[{
'fn':_0x12be34['onvolume']
}]:[],_0x2cfbca['_onrate']=_0x12be34['onrate']?[{
'fn':_0x12be34['onrate']
}]:[],_0x2cfbca['_onseek']=_0x12be34['onseek']?[{
'fn':_0x12be34['onseek']
}]:[],_0x2cfbca['_onunlock']=_0x12be34['onunlock']?[{
'fn':_0x12be34['onunlock']
}]:[],_0x2cfbca['_onresume']=[],_0x2cfbca['_webAudio']=_0x2f1451['usingWebAudio']&&!_0x2cfbca['_html5'],'undefined'!==typeof _0x2f1451['ctx']&&_0x2f1451['ctx']&&_0x2f1451['autoUnlock']&&_0x2f1451['_unlockAudio'](),_0x2f1451['_howls']['push'](_0x2cfbca),_0x2cfbca['_autoplay']&&_0x2cfbca['_queue']['push']({
'event':'play','action':function(){
_0x2cfbca['play']();

}
}),_0x2cfbca['_preload']&&'none'!==_0x2cfbca['_preload']&&_0x2cfbca['load'](),_0x2cfbca;

},'load':function(){
var _0x494e7b=null;
if(_0x2f1451['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x564ba0=0x0;
_0x564ba0<this['_src']['length'];
_0x564ba0++){
var _0xc62002,_0x37e353;
if(this['_format']&&this['_format'][_0x564ba0])_0xc62002=this['_format'][_0x564ba0];
else{
_0x37e353=this['_src'][_0x564ba0];
if('string'!==typeof _0x37e353){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xc62002=/^data:audio\/([^;
,]+);
/i['exec'](_0x37e353))||(_0xc62002=/\.([^.]+)$/['exec'](_0x37e353['split']('?',0x1)[0x0])),_0xc62002&&(_0xc62002=_0xc62002[0x1]['toLowerCase']());

}_0xc62002||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xc62002&&_0x2f1451['codecs'](_0xc62002)){
_0x494e7b=this['_src'][_0x564ba0];
break;

}
}if(_0x494e7b){
this['_src']=_0x494e7b,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x494e7b['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x477721(this);
if(this['_webAudio']){
var _0x537fd3=this,_0x3250c9=_0x537fd3['_src'];
if(_0x3c24a5[_0x3250c9])_0x537fd3['_duration']=_0x3c24a5[_0x3250c9]['duration'],_0x56b38e(_0x537fd3);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x3250c9)){
_0x494e7b=atob(_0x3250c9['split'](',')[0x1]),_0x564ba0=new Uint8Array(_0x494e7b['length']);
for(_0xc62002=0x0;
_0xc62002<_0x494e7b['length'];
++_0xc62002)_0x564ba0[_0xc62002]=_0x494e7b['charCodeAt'](_0xc62002);
_0x442b57(_0x564ba0['buffer'],_0x537fd3);

}else{
var _0x2b00bb=new XMLHttpRequest();
_0x2b00bb['open'](_0x537fd3['_xhr']['method'],_0x3250c9,!0x0),_0x2b00bb['withCredentials']=_0x537fd3['_xhr']['withCredentials'],_0x2b00bb['responseType']='arraybuffer',_0x537fd3['_xhr']['headers']&&Object['keys'](_0x537fd3['_xhr']['headers'])['forEach'](function(_0x1af3c6){
_0x2b00bb['setRequestHeader'](_0x1af3c6,_0x537fd3['_xhr']['headers'][_0x1af3c6]);

}),_0x2b00bb['onload']=function(){
var _0x1b991d=(_0x2b00bb['status']+'')[0x0];
'0'!==_0x1b991d&&'2'!==_0x1b991d&&'3'!==_0x1b991d?_0x537fd3['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2b00bb['status']+'.'):_0x442b57(_0x2b00bb['response'],_0x537fd3);

},_0x2b00bb['onerror']=function(){
_0x537fd3['_webAudio']&&(_0x537fd3['_html5']=!0x0,_0x537fd3['_webAudio']=!0x1,_0x537fd3['_sounds']=[],delete _0x3c24a5[_0x3250c9],_0x537fd3['load']());

};
try{
_0x2b00bb['send']();

}catch(_0x1758a7){
_0x2b00bb['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x9e6dde,_0x42a657){
var _0x195867=this,_0x2426a2=null;
if('number'===typeof _0x9e6dde)_0x2426a2=_0x9e6dde,_0x9e6dde=null;
else{
if('string'===typeof _0x9e6dde&&'loaded'===_0x195867['_state']&&!_0x195867['_sprite'][_0x9e6dde])return null;
if('undefined'===typeof _0x9e6dde&&(_0x9e6dde='__default',!_0x195867['_playLock'])){
for(var _0x4a57f6=0x0,_0x5c6c68=0x0;
_0x5c6c68<_0x195867['_sounds']['length'];
_0x5c6c68++)_0x195867['_sounds'][_0x5c6c68]['_paused']&&!_0x195867['_sounds'][_0x5c6c68]['_ended']&&(_0x4a57f6++,_0x2426a2=_0x195867['_sounds'][_0x5c6c68]['_id']);
0x1===_0x4a57f6?_0x9e6dde=null:_0x2426a2=null;

}
}var _0xf2835c=_0x2426a2?_0x195867['_soundById'](_0x2426a2):_0x195867['_inactiveSound']();
if(!_0xf2835c)return null;
_0x2426a2&&!_0x9e6dde&&(_0x9e6dde=_0xf2835c['_sprite']||'__default');
if('loaded'!==_0x195867['_state']){
_0xf2835c['_sprite']=_0x9e6dde,_0xf2835c['_ended']=!0x1;
var _0x1aa393=_0xf2835c['_id'];
return _0x195867['_queue']['push']({
'event':'play','action':function(){
_0x195867['play'](_0x1aa393);

}
}),_0x1aa393;

}if(_0x2426a2&&!_0xf2835c['_paused'])return _0x42a657||_0x195867['_loadQueue']('play'),_0xf2835c['_id'];
_0x195867['_webAudio']&&_0x2f1451['_autoResume']();
var _0x2df35c=Math['max'](0x0,0x0<_0xf2835c['_seek']?_0xf2835c['_seek']:_0x195867['_sprite'][_0x9e6dde][0x0]/0x3e8),_0x2d93c9=Math['max'](0x0,(_0x195867['_sprite'][_0x9e6dde][0x0]+_0x195867['_sprite'][_0x9e6dde][0x1])/0x3e8-_0x2df35c),_0x221ba9=0x3e8*_0x2d93c9/Math['abs'](_0xf2835c['_rate']),_0x560ba7=_0x195867['_sprite'][_0x9e6dde][0x0]/0x3e8,_0x3ae4d3=(_0x195867['_sprite'][_0x9e6dde][0x0]+_0x195867['_sprite'][_0x9e6dde][0x1])/0x3e8;
_0xf2835c['_sprite']=_0x9e6dde,_0xf2835c['_ended']=!0x1;
var _0x25f9a9=function(){
_0xf2835c['_paused']=!0x1,_0xf2835c['_seek']=_0x2df35c,_0xf2835c['_start']=_0x560ba7,_0xf2835c['_stop']=_0x3ae4d3,_0xf2835c['_loop']=!(!_0xf2835c['_loop']&&!_0x195867['_sprite'][_0x9e6dde][0x2]);

};
if(_0x2df35c>=_0x3ae4d3)_0x195867['_ended'](_0xf2835c);
else{
var _0x11d9f6=_0xf2835c['_node'];
if(_0x195867['_webAudio'])_0x2426a2=function(){
_0x195867['_playLock']=!0x1,_0x25f9a9(),_0x195867['_refreshBuffer'](_0xf2835c),_0x11d9f6['gain']['setValueAtTime'](_0xf2835c['_muted']||_0x195867['_muted']?0x0:_0xf2835c['_volume'],_0x2f1451['ctx']['currentTime']),_0xf2835c['_playStart']=_0x2f1451['ctx']['currentTime'],'undefined'===typeof _0x11d9f6['bufferSource']['start']?_0xf2835c['_loop']?_0x11d9f6['bufferSource']['noteGrainOn'](0x0,_0x2df35c,0x15180):_0x11d9f6['bufferSource']['noteGrainOn'](0x0,_0x2df35c,_0x2d93c9):_0xf2835c['_loop']?_0x11d9f6['bufferSource']['start'](0x0,_0x2df35c,0x15180):_0x11d9f6['bufferSource']['start'](0x0,_0x2df35c,_0x2d93c9),Infinity!==_0x221ba9&&(_0x195867['_endTimers'][_0xf2835c['_id']]=setTimeout(_0x195867['_ended']['bind'](_0x195867,_0xf2835c),_0x221ba9)),_0x42a657||setTimeout(function(){
_0x195867['_emit']('play',_0xf2835c['_id']),_0x195867['_loadQueue']();

},0x0);

},'running'===_0x2f1451['state']&&'interrupted'!==_0x2f1451['ctx']['state']?_0x2426a2():(_0x195867['_playLock']=!0x0,_0x195867['once']('resume',_0x2426a2),_0x195867['_clearTimer'](_0xf2835c['_id']));
else{
var _0x486784=function(){
_0x11d9f6['currentTime']=_0x2df35c,_0x11d9f6['muted']=_0xf2835c['_muted']||_0x195867['_muted']||_0x2f1451['_muted']||_0x11d9f6['muted'],_0x11d9f6['volume']=_0xf2835c['_volume']*_0x2f1451['volume'](),_0x11d9f6['playbackRate']=_0xf2835c['_rate'];
try{
var _0x4fea82=_0x11d9f6['play']();
_0x4fea82&&'undefined'!==typeof Promise&&(_0x4fea82 instanceof Promise||'function'===typeof _0x4fea82['then'])?(_0x195867['_playLock']=!0x0,_0x25f9a9(),_0x4fea82['then'](function(){
_0x195867['_playLock']=!0x1,_0x11d9f6['_unlocked']=!0x0,_0x42a657||(_0x195867['_emit']('play',_0xf2835c['_id']),_0x195867['_loadQueue']());

})['catch'](function(){
_0x195867['_playLock']=!0x1,_0x195867['_emit']('playerror',_0xf2835c['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0xf2835c['_ended']=!0x0,_0xf2835c['_paused']=!0x0;

})):_0x42a657||(_0x195867['_playLock']=!0x1,_0x25f9a9(),_0x195867['_emit']('play',_0xf2835c['_id']),_0x195867['_loadQueue']()),_0x11d9f6['playbackRate']=_0xf2835c['_rate'],_0x11d9f6['paused']?_0x195867['_emit']('playerror',_0xf2835c['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x9e6dde||_0xf2835c['_loop']?_0x195867['_endTimers'][_0xf2835c['_id']]=setTimeout(_0x195867['_ended']['bind'](_0x195867,_0xf2835c),_0x221ba9):(_0x195867['_endTimers'][_0xf2835c['_id']]=function(){
_0x195867['_ended'](_0xf2835c),_0x11d9f6['removeEventListener']('ended',_0x195867['_endTimers'][_0xf2835c['_id']],!0x1);

},_0x11d9f6['addEventListener']('ended',_0x195867['_endTimers'][_0xf2835c['_id']],!0x1));

}catch(_0x458c26){
_0x195867['_emit']('playerror',_0xf2835c['_id'],_0x458c26);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x11d9f6['src']&&(_0x11d9f6['src']=_0x195867['_src'],_0x11d9f6['load']()),_0x2426a2=window&&window['ejecta']||!_0x11d9f6['readyState']&&_0x2f1451['_navigator']['isCocoonJS'];
if(0x3<=_0x11d9f6['readyState']||_0x2426a2)_0x486784();
else{
_0x195867['_playLock']=!0x0;
var _0x47d171=function(){
_0x486784(),_0x11d9f6['removeEventListener'](_0x2f1451['_canPlayEvent'],_0x47d171,!0x1);

};
_0x11d9f6['addEventListener'](_0x2f1451['_canPlayEvent'],_0x47d171,!0x1),_0x195867['_clearTimer'](_0xf2835c['_id']);

}
}return _0xf2835c['_id'];

}
},'pause':function(_0x2f32e3,_0x4e45a6){
var _0x2dc261=this;
if('loaded'!==_0x2dc261['_state']||_0x2dc261['_playLock'])return _0x2dc261['_queue']['push']({
'event':'pause','action':function(){
_0x2dc261['pause'](_0x2f32e3);

}
}),_0x2dc261;
for(var _0x4ca0f1=_0x2dc261['_getSoundIds'](_0x2f32e3),_0x3d7c85=0x0;
_0x3d7c85<_0x4ca0f1['length'];
_0x3d7c85++){
_0x2dc261['_clearTimer'](_0x4ca0f1[_0x3d7c85]);
var _0x2c22de=_0x2dc261['_soundById'](_0x4ca0f1[_0x3d7c85]);
if(_0x2c22de&&!_0x2c22de['_paused']&&(_0x2c22de['_seek']=_0x2dc261['seek'](_0x4ca0f1[_0x3d7c85]),_0x2c22de['_rateSeek']=0x0,_0x2c22de['_paused']=!0x0,_0x2dc261['_stopFade'](_0x4ca0f1[_0x3d7c85]),_0x2c22de['_node'])){
if(_0x2dc261['_webAudio']){
if(!_0x2c22de['_node']['bufferSource'])continue;
'undefined'===typeof _0x2c22de['_node']['bufferSource']['stop']?_0x2c22de['_node']['bufferSource']['noteOff'](0x0):_0x2c22de['_node']['bufferSource']['stop'](0x0),_0x2dc261['_cleanBuffer'](_0x2c22de['_node']);

}else(!isNaN(_0x2c22de['_node']['duration'])||Infinity===_0x2c22de['_node']['duration'])&&_0x2c22de['_node']['pause']();

}_0x4e45a6||_0x2dc261['_emit']('pause',_0x2c22de?_0x2c22de['_id']:null);

}return _0x2dc261;

},'stop':function(_0x54cbc4,_0x331c56){
var _0x23266c=this;
if('loaded'!==_0x23266c['_state']||_0x23266c['_playLock'])return _0x23266c['_queue']['push']({
'event':'stop','action':function(){
_0x23266c['stop'](_0x54cbc4);

}
}),_0x23266c;
for(var _0x394bb1=_0x23266c['_getSoundIds'](_0x54cbc4),_0x18d546=0x0;
_0x18d546<_0x394bb1['length'];
_0x18d546++){
_0x23266c['_clearTimer'](_0x394bb1[_0x18d546]);
var _0x55bf59=_0x23266c['_soundById'](_0x394bb1[_0x18d546]);
if(_0x55bf59){
_0x55bf59['_seek']=_0x55bf59['_start']||0x0,_0x55bf59['_rateSeek']=0x0,_0x55bf59['_paused']=!0x0,_0x55bf59['_ended']=!0x0,_0x23266c['_stopFade'](_0x394bb1[_0x18d546]);
if(_0x55bf59['_node']){
if(_0x23266c['_webAudio'])_0x55bf59['_node']['bufferSource']&&('undefined'===typeof _0x55bf59['_node']['bufferSource']['stop']?_0x55bf59['_node']['bufferSource']['noteOff'](0x0):_0x55bf59['_node']['bufferSource']['stop'](0x0),_0x23266c['_cleanBuffer'](_0x55bf59['_node']));
else{
if(!isNaN(_0x55bf59['_node']['duration'])||Infinity===_0x55bf59['_node']['duration'])_0x55bf59['_node']['currentTime']=_0x55bf59['_start']||0x0,_0x55bf59['_node']['pause'](),Infinity===_0x55bf59['_node']['duration']&&_0x23266c['_clearSound'](_0x55bf59['_node']);

}
}_0x331c56||_0x23266c['_emit']('stop',_0x55bf59['_id']);

}
}return _0x23266c;

},'mute':function(_0x2aa3f0,_0x1eb868){
var _0x37a061=this;
if('loaded'!==_0x37a061['_state']||_0x37a061['_playLock'])return _0x37a061['_queue']['push']({
'event':'mute','action':function(){
_0x37a061['mute'](_0x2aa3f0,_0x1eb868);

}
}),_0x37a061;
if('undefined'===typeof _0x1eb868){
if('boolean'===typeof _0x2aa3f0)_0x37a061['_muted']=_0x2aa3f0;
else return _0x37a061['_muted'];

}for(var _0x3c32bb=_0x37a061['_getSoundIds'](_0x1eb868),_0x2486e0=0x0;
_0x2486e0<_0x3c32bb['length'];
_0x2486e0++){
var _0x360589=_0x37a061['_soundById'](_0x3c32bb[_0x2486e0]);
_0x360589&&(_0x360589['_muted']=_0x2aa3f0,_0x360589['_interval']&&_0x37a061['_stopFade'](_0x360589['_id']),_0x37a061['_webAudio']&&_0x360589['_node']?_0x360589['_node']['gain']['setValueAtTime'](_0x2aa3f0?0x0:_0x360589['_volume'],_0x2f1451['ctx']['currentTime']):_0x360589['_node']&&(_0x360589['_node']['muted']=_0x2f1451['_muted']?!0x0:_0x2aa3f0),_0x37a061['_emit']('mute',_0x360589['_id']));

}return _0x37a061;

},'volume':function(){
var _0x2f9ea4=this,_0xd0ec77=arguments,_0x457dc5,_0x58c21d;
if(0x0===_0xd0ec77['length'])return _0x2f9ea4['_volume'];
0x1===_0xd0ec77['length']||0x2===_0xd0ec77['length']&&'undefined'===typeof _0xd0ec77[0x1]?0x0<=_0x2f9ea4['_getSoundIds']()['indexOf'](_0xd0ec77[0x0])?_0x58c21d=parseInt(_0xd0ec77[0x0],0xa):_0x457dc5=parseFloat(_0xd0ec77[0x0]):0x2<=_0xd0ec77['length']&&(_0x457dc5=parseFloat(_0xd0ec77[0x0]),_0x58c21d=parseInt(_0xd0ec77[0x1],0xa));
var _0xcf2fe9;
if('undefined'!==typeof _0x457dc5&&0x0<=_0x457dc5&&0x1>=_0x457dc5){
if('loaded'!==_0x2f9ea4['_state']||_0x2f9ea4['_playLock'])return _0x2f9ea4['_queue']['push']({
'event':'volume','action':function(){
_0x2f9ea4['volume']['apply'](_0x2f9ea4,_0xd0ec77);

}
}),_0x2f9ea4;
'undefined'===typeof _0x58c21d&&(_0x2f9ea4['_volume']=_0x457dc5),_0x58c21d=_0x2f9ea4['_getSoundIds'](_0x58c21d);
for(var _0x171735=0x0;
_0x171735<_0x58c21d['length'];
_0x171735++)if(_0xcf2fe9=_0x2f9ea4['_soundById'](_0x58c21d[_0x171735]))_0xcf2fe9['_volume']=_0x457dc5,_0xd0ec77[0x2]||_0x2f9ea4['_stopFade'](_0x58c21d[_0x171735]),_0x2f9ea4['_webAudio']&&_0xcf2fe9['_node']&&!_0xcf2fe9['_muted']?_0xcf2fe9['_node']['gain']['setValueAtTime'](_0x457dc5,_0x2f1451['ctx']['currentTime']):_0xcf2fe9['_node']&&!_0xcf2fe9['_muted']&&(_0xcf2fe9['_node']['volume']=_0x457dc5*_0x2f1451['volume']()),_0x2f9ea4['_emit']('volume',_0xcf2fe9['_id']);

}else return(_0xcf2fe9=_0x58c21d?_0x2f9ea4['_soundById'](_0x58c21d):_0x2f9ea4['_sounds'][0x0])?_0xcf2fe9['_volume']:0x0;
return _0x2f9ea4;

},'fade':function(_0x16e449,_0x3a20f0,_0x55dc94,_0x2ca3da){
var _0x1ef8e2=this;
if('loaded'!==_0x1ef8e2['_state']||_0x1ef8e2['_playLock'])return _0x1ef8e2['_queue']['push']({
'event':'fade','action':function(){
_0x1ef8e2['fade'](_0x16e449,_0x3a20f0,_0x55dc94,_0x2ca3da);

}
}),_0x1ef8e2;
_0x16e449=Math['min'](Math['max'](0x0,parseFloat(_0x16e449)),0x1),_0x3a20f0=Math['min'](Math['max'](0x0,parseFloat(_0x3a20f0)),0x1),_0x55dc94=parseFloat(_0x55dc94),_0x1ef8e2['volume'](_0x16e449,_0x2ca3da);
for(var _0x269416=_0x1ef8e2['_getSoundIds'](_0x2ca3da),_0x431b95=0x0;
_0x431b95<_0x269416['length'];
_0x431b95++){
var _0x180dfd=_0x1ef8e2['_soundById'](_0x269416[_0x431b95]);
if(_0x180dfd){
_0x2ca3da||_0x1ef8e2['_stopFade'](_0x269416[_0x431b95]);
if(_0x1ef8e2['_webAudio']&&!_0x180dfd['_muted']){
var _0x51d6a3=_0x2f1451['ctx']['currentTime'],_0x11e7b9=_0x51d6a3+_0x55dc94/0x3e8;
_0x180dfd['_volume']=_0x16e449,_0x180dfd['_node']['gain']['setValueAtTime'](_0x16e449,_0x51d6a3),_0x180dfd['_node']['gain']['linearRampToValueAtTime'](_0x3a20f0,_0x11e7b9);

}_0x1ef8e2['_startFadeInterval'](_0x180dfd,_0x16e449,_0x3a20f0,_0x55dc94,_0x269416[_0x431b95],'undefined'===typeof _0x2ca3da);

}
}return _0x1ef8e2;

},'_startFadeInterval':function(_0x1ff0a9,_0x220f4e,_0x4ad062,_0x4dffdb,_0x4cee9a,_0x3a8be5){
var _0x447f81=this,_0xce8570=_0x220f4e,_0x422df0=_0x4ad062-_0x220f4e;
_0x4cee9a=Math['abs'](_0x422df0/0.01),_0x4cee9a=Math['max'](0x4,0x0<_0x4cee9a?_0x4dffdb/_0x4cee9a:_0x4dffdb);
var _0x3a3f38=Date['now']();
_0x1ff0a9['_fadeTo']=_0x4ad062,_0x1ff0a9['_interval']=setInterval(function(){
var _0x362f6f=(Date['now']()-_0x3a3f38)/_0x4dffdb;
_0x3a3f38=Date['now'](),_0xce8570+=_0x422df0*_0x362f6f,_0xce8570=0x0>_0x422df0?Math['max'](_0x4ad062,_0xce8570):Math['min'](_0x4ad062,_0xce8570),_0xce8570=Math['round'](0x64*_0xce8570)/0x64,_0x447f81['_webAudio']?_0x1ff0a9['_volume']=_0xce8570:_0x447f81['volume'](_0xce8570,_0x1ff0a9['_id'],!0x0),_0x3a8be5&&(_0x447f81['_volume']=_0xce8570);
if(_0x4ad062<_0x220f4e&&_0xce8570<=_0x4ad062||_0x4ad062>_0x220f4e&&_0xce8570>=_0x4ad062)clearInterval(_0x1ff0a9['_interval']),_0x1ff0a9['_interval']=null,_0x1ff0a9['_fadeTo']=null,_0x447f81['volume'](_0x4ad062,_0x1ff0a9['_id']),_0x447f81['_emit']('fade',_0x1ff0a9['_id']);

},_0x4cee9a);

},'_stopFade':function(_0x5769f8){
var _0x59ffa9=this['_soundById'](_0x5769f8);
return _0x59ffa9&&_0x59ffa9['_interval']&&(this['_webAudio']&&_0x59ffa9['_node']['gain']['cancelScheduledValues'](_0x2f1451['ctx']['currentTime']),clearInterval(_0x59ffa9['_interval']),_0x59ffa9['_interval']=null,this['volume'](_0x59ffa9['_fadeTo'],_0x5769f8),_0x59ffa9['_fadeTo']=null,this['_emit']('fade',_0x5769f8)),this;

},'loop':function(){
var _0x153abc=arguments,_0x3573e1,_0x284b3f;
if(0x0===_0x153abc['length'])return this['_loop'];
if(0x1===_0x153abc['length']){
if('boolean'===typeof _0x153abc[0x0])this['_loop']=_0x3573e1=_0x153abc[0x0];
else return(_0x153abc=this['_soundById'](parseInt(_0x153abc[0x0],0xa)))?_0x153abc['_loop']:!0x1;

}else 0x2===_0x153abc['length']&&(_0x3573e1=_0x153abc[0x0],_0x284b3f=parseInt(_0x153abc[0x1],0xa));
_0x284b3f=this['_getSoundIds'](_0x284b3f);
for(var _0x4367ce=0x0;
_0x4367ce<_0x284b3f['length'];
_0x4367ce++)if(_0x153abc=this['_soundById'](_0x284b3f[_0x4367ce])){
if(_0x153abc['_loop']=_0x3573e1,this['_webAudio']&&_0x153abc['_node']&&_0x153abc['_node']['bufferSource']&&(_0x153abc['_node']['bufferSource']['loop']=_0x3573e1))_0x153abc['_node']['bufferSource']['loopStart']=_0x153abc['_start']||0x0,_0x153abc['_node']['bufferSource']['loopEnd']=_0x153abc['_stop'];

}return this;

},'rate':function(){
var _0x13f287=this,_0x2025e9=arguments,_0x273210,_0x53a595;
0x0===_0x2025e9['length']?_0x53a595=_0x13f287['_sounds'][0x0]['_id']:0x1===_0x2025e9['length']?0x0<=_0x13f287['_getSoundIds']()['indexOf'](_0x2025e9[0x0])?_0x53a595=parseInt(_0x2025e9[0x0],0xa):_0x273210=parseFloat(_0x2025e9[0x0]):0x2===_0x2025e9['length']&&(_0x273210=parseFloat(_0x2025e9[0x0]),_0x53a595=parseInt(_0x2025e9[0x1],0xa));
var _0x363546;
if('number'===typeof _0x273210){
if('loaded'!==_0x13f287['_state']||_0x13f287['_playLock'])return _0x13f287['_queue']['push']({
'event':'rate','action':function(){
_0x13f287['rate']['apply'](_0x13f287,_0x2025e9);

}
}),_0x13f287;
'undefined'===typeof _0x53a595&&(_0x13f287['_rate']=_0x273210),_0x53a595=_0x13f287['_getSoundIds'](_0x53a595);
for(var _0x157ce5=0x0;
_0x157ce5<_0x53a595['length'];
_0x157ce5++)if(_0x363546=_0x13f287['_soundById'](_0x53a595[_0x157ce5])){
_0x13f287['playing'](_0x53a595[_0x157ce5])&&(_0x363546['_rateSeek']=_0x13f287['seek'](_0x53a595[_0x157ce5]),_0x363546['_playStart']=_0x13f287['_webAudio']?_0x2f1451['ctx']['currentTime']:_0x363546['_playStart']),_0x363546['_rate']=_0x273210,_0x13f287['_webAudio']&&_0x363546['_node']&&_0x363546['_node']['bufferSource']?_0x363546['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x273210,_0x2f1451['ctx']['currentTime']):_0x363546['_node']&&(_0x363546['_node']['playbackRate']=_0x273210);
var _0x5219b2=_0x13f287['seek'](_0x53a595[_0x157ce5]),_0x5219b2=0x3e8*((_0x13f287['_sprite'][_0x363546['_sprite']][0x0]+_0x13f287['_sprite'][_0x363546['_sprite']][0x1])/0x3e8-_0x5219b2)/Math['abs'](_0x363546['_rate']);
if(_0x13f287['_endTimers'][_0x53a595[_0x157ce5]]||!_0x363546['_paused'])_0x13f287['_clearTimer'](_0x53a595[_0x157ce5]),_0x13f287['_endTimers'][_0x53a595[_0x157ce5]]=setTimeout(_0x13f287['_ended']['bind'](_0x13f287,_0x363546),_0x5219b2);
_0x13f287['_emit']('rate',_0x363546['_id']);

}
}else return(_0x363546=_0x13f287['_soundById'](_0x53a595))?_0x363546['_rate']:_0x13f287['_rate'];
return _0x13f287;

},'seek':function(){
var _0x4b86b4=this,_0x493c6e=arguments,_0x4a2388,_0x1083d6;
0x0===_0x493c6e['length']?_0x1083d6=_0x4b86b4['_sounds'][0x0]['_id']:0x1===_0x493c6e['length']?0x0<=_0x4b86b4['_getSoundIds']()['indexOf'](_0x493c6e[0x0])?_0x1083d6=parseInt(_0x493c6e[0x0],0xa):_0x4b86b4['_sounds']['length']&&(_0x1083d6=_0x4b86b4['_sounds'][0x0]['_id'],_0x4a2388=parseFloat(_0x493c6e[0x0])):0x2===_0x493c6e['length']&&(_0x4a2388=parseFloat(_0x493c6e[0x0]),_0x1083d6=parseInt(_0x493c6e[0x1],0xa));
if('undefined'===typeof _0x1083d6)return _0x4b86b4;
if('loaded'!==_0x4b86b4['_state']||_0x4b86b4['_playLock'])return _0x4b86b4['_queue']['push']({
'event':'seek','action':function(){
_0x4b86b4['seek']['apply'](_0x4b86b4,_0x493c6e);

}
}),_0x4b86b4;
var _0x4001e4=_0x4b86b4['_soundById'](_0x1083d6);
if(_0x4001e4){
if('number'===typeof _0x4a2388&&0x0<=_0x4a2388){
var _0x1011e1=_0x4b86b4['playing'](_0x1083d6);
_0x1011e1&&_0x4b86b4['pause'](_0x1083d6,!0x0),_0x4001e4['_seek']=_0x4a2388,_0x4001e4['_ended']=!0x1,_0x4b86b4['_clearTimer'](_0x1083d6),!_0x4b86b4['_webAudio']&&_0x4001e4['_node']&&!isNaN(_0x4001e4['_node']['duration'])&&(_0x4001e4['_node']['currentTime']=_0x4a2388);
var _0x126355=function(){
_0x4b86b4['_emit']('seek',_0x1083d6),_0x1011e1&&_0x4b86b4['play'](_0x1083d6,!0x0);

};
if(_0x1011e1&&!_0x4b86b4['_webAudio']){
var _0x5e0c39=function(){
_0x4b86b4['_playLock']?setTimeout(_0x5e0c39,0x0):_0x126355();

};
setTimeout(_0x5e0c39,0x0);

}else _0x126355();

}else return _0x4b86b4['_webAudio']?(_0x4a2388=_0x4b86b4['playing'](_0x1083d6)?_0x2f1451['ctx']['currentTime']-_0x4001e4['_playStart']:0x0,_0x4001e4['_seek']+((_0x4001e4['_rateSeek']?_0x4001e4['_rateSeek']-_0x4001e4['_seek']:0x0)+_0x4a2388*Math['abs'](_0x4001e4['_rate']))):_0x4001e4['_node']['currentTime'];

}return _0x4b86b4;

},'playing':function(_0x570cd2){
if('number'===typeof _0x570cd2)return(_0x570cd2=this['_soundById'](_0x570cd2))?!_0x570cd2['_paused']:!0x1;
for(_0x570cd2=0x0;
_0x570cd2<this['_sounds']['length'];
_0x570cd2++)if(!this['_sounds'][_0x570cd2]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4764d5){
var _0x38161e=this['_duration'];
return(_0x4764d5=this['_soundById'](_0x4764d5))&&(_0x38161e=this['_sprite'][_0x4764d5['_sprite']][0x1]/0x3e8),_0x38161e;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x1f2185=this['_sounds'],_0x3ba06a=0x0;
_0x3ba06a<_0x1f2185['length'];
_0x3ba06a++)_0x1f2185[_0x3ba06a]['_paused']||this['stop'](_0x1f2185[_0x3ba06a]['_id']),this['_webAudio']||(this['_clearSound'](_0x1f2185[_0x3ba06a]['_node']),_0x1f2185[_0x3ba06a]['_node']['removeEventListener']('error',_0x1f2185[_0x3ba06a]['_errorFn'],!0x1),_0x1f2185[_0x3ba06a]['_node']['removeEventListener'](_0x2f1451['_canPlayEvent'],_0x1f2185[_0x3ba06a]['_loadFn'],!0x1),_0x2f1451['_releaseHtml5Audio'](_0x1f2185[_0x3ba06a]['_node'])),delete _0x1f2185[_0x3ba06a]['_node'],this['_clearTimer'](_0x1f2185[_0x3ba06a]['_id']);
_0x3ba06a=_0x2f1451['_howls']['indexOf'](this),0x0<=_0x3ba06a&&_0x2f1451['_howls']['splice'](_0x3ba06a,0x1),_0x1f2185=!0x0;
for(_0x3ba06a=0x0;
_0x3ba06a<_0x2f1451['_howls']['length'];
_0x3ba06a++)if(_0x2f1451['_howls'][_0x3ba06a]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x2f1451['_howls'][_0x3ba06a]['_src'])){
_0x1f2185=!0x1;
break;

}return _0x3c24a5&&_0x1f2185&&delete _0x3c24a5[this['_src']],_0x2f1451['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x169071,_0x48a972,_0x56bbed,_0x4e93ba){
return _0x169071=this['_on'+_0x169071],'function'===typeof _0x48a972&&_0x169071['push'](_0x4e93ba?{
'id':_0x56bbed,'fn':_0x48a972,'once':_0x4e93ba
}:{
'id':_0x56bbed,'fn':_0x48a972
}),this;

},'off':function(_0x238818,_0x2ef87e,_0x1712bc){
var _0x4e1e1f=this['_on'+_0x238818],_0x87f0c6=0x0;
'number'===typeof _0x2ef87e&&(_0x1712bc=_0x2ef87e,_0x2ef87e=null);
if(_0x2ef87e||_0x1712bc)for(_0x87f0c6=0x0;
_0x87f0c6<_0x4e1e1f['length'];
_0x87f0c6++){
if(_0x238818=_0x1712bc===_0x4e1e1f[_0x87f0c6]['id'],_0x2ef87e===_0x4e1e1f[_0x87f0c6]['fn']&&_0x238818||!_0x2ef87e&&_0x238818){
_0x4e1e1f['splice'](_0x87f0c6,0x1);
break;

}
}else{
if(_0x238818)this['_on'+_0x238818]=[];
else{
_0x2ef87e=Object['keys'](this);
for(_0x87f0c6=0x0;
_0x87f0c6<_0x2ef87e['length'];
_0x87f0c6++)0x0===_0x2ef87e[_0x87f0c6]['indexOf']('_on')&&Array['isArray'](this[_0x2ef87e[_0x87f0c6]])&&(this[_0x2ef87e[_0x87f0c6]]=[]);

}
}return this;

},'once':function(_0x52cf40,_0x2b15c0,_0x3daf82){
return this['on'](_0x52cf40,_0x2b15c0,_0x3daf82,0x1),this;

},'_emit':function(_0x5f5ab0,_0x3953eb,_0x59d2f5){
for(var _0x24c4e7=this['_on'+_0x5f5ab0],_0x2a2d05=_0x24c4e7['length']-0x1;
0x0<=_0x2a2d05;
_0x2a2d05--)if(!_0x24c4e7[_0x2a2d05]['id']||_0x24c4e7[_0x2a2d05]['id']===_0x3953eb||'load'===_0x5f5ab0)setTimeout(function(_0x5e44f4){
_0x5e44f4['call'](this,_0x3953eb,_0x59d2f5);

}['bind'](this,_0x24c4e7[_0x2a2d05]['fn']),0x0),_0x24c4e7[_0x2a2d05]['once']&&this['off'](_0x5f5ab0,_0x24c4e7[_0x2a2d05]['fn'],_0x24c4e7[_0x2a2d05]['id']);
return this['_loadQueue'](_0x5f5ab0),this;

},'_loadQueue':function(_0x58f44a){
if(0x0<this['_queue']['length']){
var _0x28658f=this['_queue'][0x0];
_0x28658f['event']===_0x58f44a&&(this['_queue']['shift'](),this['_loadQueue']()),_0x58f44a||_0x28658f['action']();

}return this;

},'_ended':function(_0x5968bf){
var _0x2742db=_0x5968bf['_sprite'];
if(!this['_webAudio']&&_0x5968bf['_node']&&!_0x5968bf['_node']['paused']&&!_0x5968bf['_node']['ended']&&_0x5968bf['_node']['currentTime']<_0x5968bf['_stop'])return setTimeout(this['_ended']['bind'](this,_0x5968bf),0x64),this;
_0x2742db=!(!_0x5968bf['_loop']&&!this['_sprite'][_0x2742db][0x2]),this['_emit']('end',_0x5968bf['_id']),!this['_webAudio']&&_0x2742db&&this['stop'](_0x5968bf['_id'],!0x0)['play'](_0x5968bf['_id']);
if(this['_webAudio']&&_0x2742db){
this['_emit']('play',_0x5968bf['_id']),_0x5968bf['_seek']=_0x5968bf['_start']||0x0,_0x5968bf['_rateSeek']=0x0,_0x5968bf['_playStart']=_0x2f1451['ctx']['currentTime'];
var _0x482ac8=0x3e8*(_0x5968bf['_stop']-_0x5968bf['_start'])/Math['abs'](_0x5968bf['_rate']);
this['_endTimers'][_0x5968bf['_id']]=setTimeout(this['_ended']['bind'](this,_0x5968bf),_0x482ac8);

}return this['_webAudio']&&!_0x2742db&&(_0x5968bf['_paused']=!0x0,_0x5968bf['_ended']=!0x0,_0x5968bf['_seek']=_0x5968bf['_start']||0x0,_0x5968bf['_rateSeek']=0x0,this['_clearTimer'](_0x5968bf['_id']),this['_cleanBuffer'](_0x5968bf['_node']),_0x2f1451['_autoSuspend']()),!this['_webAudio']&&!_0x2742db&&this['stop'](_0x5968bf['_id'],!0x0),this;

},'_clearTimer':function(_0x2d8c54){
if(this['_endTimers'][_0x2d8c54]){
if('function'!==typeof this['_endTimers'][_0x2d8c54])clearTimeout(this['_endTimers'][_0x2d8c54]);
else{
var _0x564f8f=this['_soundById'](_0x2d8c54);
_0x564f8f&&_0x564f8f['_node']&&_0x564f8f['_node']['removeEventListener']('ended',this['_endTimers'][_0x2d8c54],!0x1);

}delete this['_endTimers'][_0x2d8c54];

}return this;

},'_soundById':function(_0x286f41){
for(var _0x170e67=0x0;
_0x170e67<this['_sounds']['length'];
_0x170e67++)if(_0x286f41===this['_sounds'][_0x170e67]['_id'])return this['_sounds'][_0x170e67];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x11e9ab=0x0;
_0x11e9ab<this['_sounds']['length'];
_0x11e9ab++)if(this['_sounds'][_0x11e9ab]['_ended'])return this['_sounds'][_0x11e9ab]['reset']();
return new _0x477721(this);

},'_drain':function(){
var _0x4cfe1e=this['_pool'],_0x1ca874=0x0,_0x316609=0x0;
if(!(this['_sounds']['length']<_0x4cfe1e)){
for(_0x316609=0x0;
_0x316609<this['_sounds']['length'];
_0x316609++)this['_sounds'][_0x316609]['_ended']&&_0x1ca874++;
for(_0x316609=this['_sounds']['length']-0x1;
0x0<=_0x316609&&!(_0x1ca874<=_0x4cfe1e);
_0x316609--)this['_sounds'][_0x316609]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x316609]['_node']&&this['_sounds'][_0x316609]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x316609,0x1),_0x1ca874--);

}
},'_getSoundIds':function(_0x35c4f4){
if('undefined'===typeof _0x35c4f4){
_0x35c4f4=[];
for(var _0x1ee83b=0x0;
_0x1ee83b<this['_sounds']['length'];
_0x1ee83b++)_0x35c4f4['push'](this['_sounds'][_0x1ee83b]['_id']);
return _0x35c4f4;

}return[_0x35c4f4];

},'_refreshBuffer':function(_0x2cfa23){
_0x2cfa23['_node']['bufferSource']=_0x2f1451['ctx']['createBufferSource'](),_0x2cfa23['_node']['bufferSource']['buffer']=_0x3c24a5[this['_src']],_0x2cfa23['_panner']?_0x2cfa23['_node']['bufferSource']['connect'](_0x2cfa23['_panner']):_0x2cfa23['_node']['bufferSource']['connect'](_0x2cfa23['_node']);
if(_0x2cfa23['_node']['bufferSource']['loop']=_0x2cfa23['_loop'])_0x2cfa23['_node']['bufferSource']['loopStart']=_0x2cfa23['_start']||0x0,_0x2cfa23['_node']['bufferSource']['loopEnd']=_0x2cfa23['_stop']||0x0;
return _0x2cfa23['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2cfa23['_rate'],_0x2f1451['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x47a9d4){
var _0x7f1d4e=_0x2f1451['_navigator']&&0x0<=_0x2f1451['_navigator']['vendor']['indexOf']('Apple');
if(_0x2f1451['_scratchBuffer']&&_0x47a9d4['bufferSource']&&(_0x47a9d4['bufferSource']['onended']=null,_0x47a9d4['bufferSource']['disconnect'](0x0),_0x7f1d4e))try{
_0x47a9d4['bufferSource']['buffer']=_0x2f1451['_scratchBuffer'];

}catch(_0x552b3d){

}return _0x47a9d4['bufferSource']=null,this;

},'_clearSound':function(_0x4df0b1){
/MSIE |Trident\//['test'](_0x2f1451['_navigator']&&_0x2f1451['_navigator']['userAgent'])||(_0x4df0b1['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x477721=function(_0x125bde){
this['_parent']=_0x125bde,this['init']();

};
_0x477721['prototype']={
'init':function(){
var _0x4bc347=this['_parent'];
return this['_muted']=_0x4bc347['_muted'],this['_loop']=_0x4bc347['_loop'],this['_volume']=_0x4bc347['_volume'],this['_rate']=_0x4bc347['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2f1451['_counter'],_0x4bc347['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x44d1f2=this['_parent'],_0x2e4f54=_0x2f1451['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x44d1f2['_webAudio']?(this['_node']='undefined'===typeof _0x2f1451['ctx']['createGain']?_0x2f1451['ctx']['createGainNode']():_0x2f1451['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2e4f54,_0x2f1451['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x2f1451['masterGain'])):_0x2f1451['noAudio']||(this['_node']=_0x2f1451['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x2f1451['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x44d1f2['_src'],this['_node']['preload']=!0x0===_0x44d1f2['_preload']?'auto':_0x44d1f2['_preload'],this['_node']['volume']=_0x2e4f54*_0x2f1451['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x382468=this['_parent'];
return this['_muted']=_0x382468['_muted'],this['_loop']=_0x382468['_loop'],this['_volume']=_0x382468['_volume'],this['_rate']=_0x382468['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2f1451['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x2eb220=this['_parent'];
_0x2eb220['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x2eb220['_sprite'])['length']&&(_0x2eb220['_sprite']={
'__default':[0x0,0x3e8*_0x2eb220['_duration']]
}),'loaded'!==_0x2eb220['_state']&&(_0x2eb220['_state']='loaded',_0x2eb220['_emit']('load'),_0x2eb220['_loadQueue']()),this['_node']['removeEventListener'](_0x2f1451['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3c24a5={

},_0x442b57=function(_0x19a362,_0x21304d){
var _0x2540a4=function(){
_0x21304d['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x262790=function(_0x169db7){
_0x169db7&&0x0<_0x21304d['_sounds']['length']?(_0x3c24a5[_0x21304d['_src']]=_0x169db7,_0x56b38e(_0x21304d,_0x169db7)):_0x2540a4();

};
'undefined'!==typeof Promise&&0x1===_0x2f1451['ctx']['decodeAudioData']['length']?_0x2f1451['ctx']['decodeAudioData'](_0x19a362)['then'](_0x262790)['catch'](_0x2540a4):_0x2f1451['ctx']['decodeAudioData'](_0x19a362,_0x262790,_0x2540a4);

},_0x56b38e=function(_0x2082db,_0x531ba3){
_0x531ba3&&!_0x2082db['_duration']&&(_0x2082db['_duration']=_0x531ba3['duration']),0x0===Object['keys'](_0x2082db['_sprite'])['length']&&(_0x2082db['_sprite']={
'__default':[0x0,0x3e8*_0x2082db['_duration']]
}),'loaded'!==_0x2082db['_state']&&(_0x2082db['_state']='loaded',_0x2082db['_emit']('load'),_0x2082db['_loadQueue']());

},_0x14c2b3=function(){
if(_0x2f1451['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x2f1451['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x2f1451['ctx']=new webkitAudioContext():_0x2f1451['usingWebAudio']=!0x1;

}catch(_0x2320a1){
_0x2f1451['usingWebAudio']=!0x1;

}_0x2f1451['ctx']||(_0x2f1451['usingWebAudio']=!0x1);
var _0x42d4a8=/iP(hone|od|ad)/['test'](_0x2f1451['_navigator']&&_0x2f1451['_navigator']['platform']),_0x165415=_0x2f1451['_navigator']&&_0x2f1451['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x165415=_0x165415?parseInt(_0x165415[0x1],0xa):null;
_0x42d4a8&&_0x165415&&0x9>_0x165415&&(_0x42d4a8=/safari/['test'](_0x2f1451['_navigator']&&_0x2f1451['_navigator']['userAgent']['toLowerCase']()),_0x2f1451['_navigator']&&!_0x42d4a8&&(_0x2f1451['usingWebAudio']=!0x1)),_0x2f1451['usingWebAudio']&&(_0x2f1451['masterGain']='undefined'===typeof _0x2f1451['ctx']['createGain']?_0x2f1451['ctx']['createGainNode']():_0x2f1451['ctx']['createGain'](),_0x2f1451['masterGain']['gain']['setValueAtTime'](_0x2f1451['_muted']?0x0:_0x2f1451['_volume'],_0x2f1451['ctx']['currentTime']),_0x2f1451['masterGain']['connect'](_0x2f1451['ctx']['destination'])),_0x2f1451['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x2f1451,'Howl':_0x14b11b
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x2f1451,exports['Howl']=_0x14b11b),'undefined'!==typeof global?(global['HowlerGlobal']=_0x45a73f,global['Howler']=_0x2f1451,global['Howl']=_0x14b11b,global['Sound']=_0x477721):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x45a73f,window['Howler']=_0x2f1451,window['Howl']=_0x14b11b,window['Sound']=_0x477721);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x50275b){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x57bc37=this['_howls']['length']-0x1;
0x0<=_0x57bc37;
_0x57bc37--)this['_howls'][_0x57bc37]['stereo'](_0x50275b);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x401107,_0x8ac658,_0x3d89d1){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x8ac658='number'!==typeof _0x8ac658?this['_pos'][0x1]:_0x8ac658,_0x3d89d1='number'!==typeof _0x3d89d1?this['_pos'][0x2]:_0x3d89d1;
if('number'===typeof _0x401107)this['_pos']=[_0x401107,_0x8ac658,_0x3d89d1],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x40fd0d,_0x409489,_0x445b54,_0x1314d9,_0x261832,_0x12fedd){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3ce417=this['_orientation'];
_0x409489='number'!==typeof _0x409489?_0x3ce417[0x1]:_0x409489,_0x445b54='number'!==typeof _0x445b54?_0x3ce417[0x2]:_0x445b54,_0x1314d9='number'!==typeof _0x1314d9?_0x3ce417[0x3]:_0x1314d9,_0x261832='number'!==typeof _0x261832?_0x3ce417[0x4]:_0x261832,_0x12fedd='number'!==typeof _0x12fedd?_0x3ce417[0x5]:_0x12fedd;
if('number'===typeof _0x40fd0d)this['_orientation']=[_0x40fd0d,_0x409489,_0x445b54,_0x1314d9,_0x261832,_0x12fedd],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x40fd0d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x409489,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x445b54,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1314d9,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x261832,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x12fedd,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x40fd0d,_0x409489,_0x445b54,_0x1314d9,_0x261832,_0x12fedd);
else return _0x3ce417;
return this;

};
var _0x31facb=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1d4baf){
return this['_orientation']=_0x1d4baf['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x1d4baf['stereo']||null,this['_pos']=_0x1d4baf['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1d4baf['coneInnerAngle']?_0x1d4baf['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1d4baf['coneOuterAngle']?_0x1d4baf['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1d4baf['coneOuterGain']?_0x1d4baf['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1d4baf['distanceModel']?_0x1d4baf['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1d4baf['maxDistance']?_0x1d4baf['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1d4baf['panningModel']?_0x1d4baf['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1d4baf['refDistance']?_0x1d4baf['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1d4baf['rolloffFactor']?_0x1d4baf['rolloffFactor']:0x1
},this['_onstereo']=_0x1d4baf['onstereo']?[{
'fn':_0x1d4baf['onstereo']
}]:[],this['_onpos']=_0x1d4baf['onpos']?[{
'fn':_0x1d4baf['onpos']
}]:[],this['_onorientation']=_0x1d4baf['onorientation']?[{
'fn':_0x1d4baf['onorientation']
}]:[],_0x31facb['call'](this,_0x1d4baf);

},Howl['prototype']['stereo']=function(_0x5d9e0a,_0x2a50f7){
var _0x2d5cb8=this;
if(!_0x2d5cb8['_webAudio'])return _0x2d5cb8;
if('loaded'!==_0x2d5cb8['_state'])return _0x2d5cb8['_queue']['push']({
'event':'stereo','action':function(){
_0x2d5cb8['stereo'](_0x5d9e0a,_0x2a50f7);

}
}),_0x2d5cb8;
var _0x4416da='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x2a50f7){
if('number'===typeof _0x5d9e0a)_0x2d5cb8['_stereo']=_0x5d9e0a,_0x2d5cb8['_pos']=[_0x5d9e0a,0x0,0x0];
else return _0x2d5cb8['_stereo'];

}for(var _0xdc092f=_0x2d5cb8['_getSoundIds'](_0x2a50f7),_0x4ad245=0x0;
_0x4ad245<_0xdc092f['length'];
_0x4ad245++){
var _0x43ea8f=_0x2d5cb8['_soundById'](_0xdc092f[_0x4ad245]);
if(_0x43ea8f){
if('number'===typeof _0x5d9e0a)_0x43ea8f['_stereo']=_0x5d9e0a,_0x43ea8f['_pos']=[_0x5d9e0a,0x0,0x0],_0x43ea8f['_node']&&(_0x43ea8f['_pannerAttr']['panningModel']='equalpower',(!_0x43ea8f['_panner']||!_0x43ea8f['_panner']['pan'])&&_0x3dc24f(_0x43ea8f,_0x4416da),'spatial'===_0x4416da?'undefined'!==typeof _0x43ea8f['_panner']['positionX']?(_0x43ea8f['_panner']['positionX']['setValueAtTime'](_0x5d9e0a,Howler['ctx']['currentTime']),_0x43ea8f['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x43ea8f['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x43ea8f['_panner']['setPosition'](_0x5d9e0a,0x0,0x0):_0x43ea8f['_panner']['pan']['setValueAtTime'](_0x5d9e0a,Howler['ctx']['currentTime'])),_0x2d5cb8['_emit']('stereo',_0x43ea8f['_id']);
else return _0x43ea8f['_stereo'];

}
}return _0x2d5cb8;

},Howl['prototype']['pos']=function(_0x739916,_0x1e0bc6,_0x570010,_0x2078d4){
var _0x4530b1=this;
if(!_0x4530b1['_webAudio'])return _0x4530b1;
if('loaded'!==_0x4530b1['_state'])return _0x4530b1['_queue']['push']({
'event':'pos','action':function(){
_0x4530b1['pos'](_0x739916,_0x1e0bc6,_0x570010,_0x2078d4);

}
}),_0x4530b1;
_0x1e0bc6='number'!==typeof _0x1e0bc6?0x0:_0x1e0bc6,_0x570010='number'!==typeof _0x570010?-0.5:_0x570010;
if('undefined'===typeof _0x2078d4){
if('number'===typeof _0x739916)_0x4530b1['_pos']=[_0x739916,_0x1e0bc6,_0x570010];
else return _0x4530b1['_pos'];

}for(var _0x3d399d=_0x4530b1['_getSoundIds'](_0x2078d4),_0x3d92cf=0x0;
_0x3d92cf<_0x3d399d['length'];
_0x3d92cf++){
var _0x82a8f1=_0x4530b1['_soundById'](_0x3d399d[_0x3d92cf]);
if(_0x82a8f1){
if('number'===typeof _0x739916)_0x82a8f1['_pos']=[_0x739916,_0x1e0bc6,_0x570010],_0x82a8f1['_node']&&((!_0x82a8f1['_panner']||_0x82a8f1['_panner']['pan'])&&_0x3dc24f(_0x82a8f1,'spatial'),'undefined'!==typeof _0x82a8f1['_panner']['positionX']?(_0x82a8f1['_panner']['positionX']['setValueAtTime'](_0x739916,Howler['ctx']['currentTime']),_0x82a8f1['_panner']['positionY']['setValueAtTime'](_0x1e0bc6,Howler['ctx']['currentTime']),_0x82a8f1['_panner']['positionZ']['setValueAtTime'](_0x570010,Howler['ctx']['currentTime'])):_0x82a8f1['_panner']['setPosition'](_0x739916,_0x1e0bc6,_0x570010)),_0x4530b1['_emit']('pos',_0x82a8f1['_id']);
else return _0x82a8f1['_pos'];

}
}return _0x4530b1;

},Howl['prototype']['orientation']=function(_0x31aa00,_0x45d348,_0x546e52,_0x1d4aba){
var _0x1b61f6=this;
if(!_0x1b61f6['_webAudio'])return _0x1b61f6;
if('loaded'!==_0x1b61f6['_state'])return _0x1b61f6['_queue']['push']({
'event':'orientation','action':function(){
_0x1b61f6['orientation'](_0x31aa00,_0x45d348,_0x546e52,_0x1d4aba);

}
}),_0x1b61f6;
_0x45d348='number'!==typeof _0x45d348?_0x1b61f6['_orientation'][0x1]:_0x45d348,_0x546e52='number'!==typeof _0x546e52?_0x1b61f6['_orientation'][0x2]:_0x546e52;
if('undefined'===typeof _0x1d4aba){
if('number'===typeof _0x31aa00)_0x1b61f6['_orientation']=[_0x31aa00,_0x45d348,_0x546e52];
else return _0x1b61f6['_orientation'];

}for(var _0x25c230=_0x1b61f6['_getSoundIds'](_0x1d4aba),_0x13ea37=0x0;
_0x13ea37<_0x25c230['length'];
_0x13ea37++){
var _0x5fa2ed=_0x1b61f6['_soundById'](_0x25c230[_0x13ea37]);
if(_0x5fa2ed){
if('number'===typeof _0x31aa00)_0x5fa2ed['_orientation']=[_0x31aa00,_0x45d348,_0x546e52],_0x5fa2ed['_node']&&(_0x5fa2ed['_panner']||(_0x5fa2ed['_pos']||(_0x5fa2ed['_pos']=_0x1b61f6['_pos']||[0x0,0x0,-0.5]),_0x3dc24f(_0x5fa2ed,'spatial')),'undefined'!==typeof _0x5fa2ed['_panner']['orientationX']?(_0x5fa2ed['_panner']['orientationX']['setValueAtTime'](_0x31aa00,Howler['ctx']['currentTime']),_0x5fa2ed['_panner']['orientationY']['setValueAtTime'](_0x45d348,Howler['ctx']['currentTime']),_0x5fa2ed['_panner']['orientationZ']['setValueAtTime'](_0x546e52,Howler['ctx']['currentTime'])):_0x5fa2ed['_panner']['setOrientation'](_0x31aa00,_0x45d348,_0x546e52)),_0x1b61f6['_emit']('orientation',_0x5fa2ed['_id']);
else return _0x5fa2ed['_orientation'];

}
}return _0x1b61f6;

},Howl['prototype']['pannerAttr']=function(){
var _0x5c61d2=arguments,_0x221e73,_0x17ae3b;
if(!this['_webAudio'])return this;
if(0x0===_0x5c61d2['length'])return this['_pannerAttr'];
if(0x1===_0x5c61d2['length']){
if('object'===typeof _0x5c61d2[0x0])_0x221e73=_0x5c61d2[0x0],'undefined'===typeof _0x17ae3b&&(_0x221e73['pannerAttr']||(_0x221e73['pannerAttr']={
'coneInnerAngle':_0x221e73['coneInnerAngle'],'coneOuterAngle':_0x221e73['coneOuterAngle'],'coneOuterGain':_0x221e73['coneOuterGain'],'distanceModel':_0x221e73['distanceModel'],'maxDistance':_0x221e73['maxDistance'],'refDistance':_0x221e73['refDistance'],'rolloffFactor':_0x221e73['rolloffFactor'],'panningModel':_0x221e73['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x221e73['pannerAttr']['coneInnerAngle']?_0x221e73['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x221e73['pannerAttr']['coneOuterAngle']?_0x221e73['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x221e73['pannerAttr']['coneOuterGain']?_0x221e73['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x221e73['pannerAttr']['distanceModel']?_0x221e73['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x221e73['pannerAttr']['maxDistance']?_0x221e73['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x221e73['pannerAttr']['refDistance']?_0x221e73['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x221e73['pannerAttr']['rolloffFactor']?_0x221e73['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x221e73['pannerAttr']['panningModel']?_0x221e73['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x5c61d2=this['_soundById'](parseInt(_0x5c61d2[0x0],0xa)))?_0x5c61d2['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x5c61d2['length']&&(_0x221e73=_0x5c61d2[0x0],_0x17ae3b=parseInt(_0x5c61d2[0x1],0xa));
_0x17ae3b=this['_getSoundIds'](_0x17ae3b);
for(var _0x332fde=0x0;
_0x332fde<_0x17ae3b['length'];
_0x332fde++)if(_0x5c61d2=this['_soundById'](_0x17ae3b[_0x332fde])){
var _0x4e47ea=_0x5c61d2['_pannerAttr'],_0x4e47ea={
'coneInnerAngle':'undefined'!==typeof _0x221e73['coneInnerAngle']?_0x221e73['coneInnerAngle']:_0x4e47ea['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x221e73['coneOuterAngle']?_0x221e73['coneOuterAngle']:_0x4e47ea['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x221e73['coneOuterGain']?_0x221e73['coneOuterGain']:_0x4e47ea['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x221e73['distanceModel']?_0x221e73['distanceModel']:_0x4e47ea['distanceModel'],'maxDistance':'undefined'!==typeof _0x221e73['maxDistance']?_0x221e73['maxDistance']:_0x4e47ea['maxDistance'],'refDistance':'undefined'!==typeof _0x221e73['refDistance']?_0x221e73['refDistance']:_0x4e47ea['refDistance'],'rolloffFactor':'undefined'!==typeof _0x221e73['rolloffFactor']?_0x221e73['rolloffFactor']:_0x4e47ea['rolloffFactor'],'panningModel':'undefined'!==typeof _0x221e73['panningModel']?_0x221e73['panningModel']:_0x4e47ea['panningModel']
},_0x2827d0=_0x5c61d2['_panner'];
_0x2827d0?(_0x2827d0['coneInnerAngle']=_0x4e47ea['coneInnerAngle'],_0x2827d0['coneOuterAngle']=_0x4e47ea['coneOuterAngle'],_0x2827d0['coneOuterGain']=_0x4e47ea['coneOuterGain'],_0x2827d0['distanceModel']=_0x4e47ea['distanceModel'],_0x2827d0['maxDistance']=_0x4e47ea['maxDistance'],_0x2827d0['refDistance']=_0x4e47ea['refDistance'],_0x2827d0['rolloffFactor']=_0x4e47ea['rolloffFactor'],_0x2827d0['panningModel']=_0x4e47ea['panningModel']):(_0x5c61d2['_pos']||(_0x5c61d2['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x3dc24f(_0x5c61d2,'spatial'));

}return this;

};
var _0x73fad2=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x98fba5=this['_parent'];
this['_orientation']=_0x98fba5['_orientation'],this['_stereo']=_0x98fba5['_stereo'],this['_pos']=_0x98fba5['_pos'],this['_pannerAttr']=_0x98fba5['_pannerAttr'],_0x73fad2['call'](this),this['_stereo']?_0x98fba5['stereo'](this['_stereo']):this['_pos']&&_0x98fba5['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x5c02ab=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x336a39=this['_parent'];
return this['_orientation']=_0x336a39['_orientation'],this['_stereo']=_0x336a39['_stereo'],this['_pos']=_0x336a39['_pos'],this['_pannerAttr']=_0x336a39['_pannerAttr'],this['_stereo']?_0x336a39['stereo'](this['_stereo']):this['_pos']?_0x336a39['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x336a39['_refreshBuffer'](this)),_0x5c02ab['call'](this);

};
var _0x3dc24f=function(_0x572994,_0x1f197e){
'spatial'===(_0x1f197e||'spatial')?(_0x572994['_panner']=Howler['ctx']['createPanner'](),_0x572994['_panner']['coneInnerAngle']=_0x572994['_pannerAttr']['coneInnerAngle'],_0x572994['_panner']['coneOuterAngle']=_0x572994['_pannerAttr']['coneOuterAngle'],_0x572994['_panner']['coneOuterGain']=_0x572994['_pannerAttr']['coneOuterGain'],_0x572994['_panner']['distanceModel']=_0x572994['_pannerAttr']['distanceModel'],_0x572994['_panner']['maxDistance']=_0x572994['_pannerAttr']['maxDistance'],_0x572994['_panner']['refDistance']=_0x572994['_pannerAttr']['refDistance'],_0x572994['_panner']['rolloffFactor']=_0x572994['_pannerAttr']['rolloffFactor'],_0x572994['_panner']['panningModel']=_0x572994['_pannerAttr']['panningModel'],'undefined'!==typeof _0x572994['_panner']['positionX']?(_0x572994['_panner']['positionX']['setValueAtTime'](_0x572994['_pos'][0x0],Howler['ctx']['currentTime']),_0x572994['_panner']['positionY']['setValueAtTime'](_0x572994['_pos'][0x1],Howler['ctx']['currentTime']),_0x572994['_panner']['positionZ']['setValueAtTime'](_0x572994['_pos'][0x2],Howler['ctx']['currentTime'])):_0x572994['_panner']['setPosition'](_0x572994['_pos'][0x0],_0x572994['_pos'][0x1],_0x572994['_pos'][0x2]),'undefined'!==typeof _0x572994['_panner']['orientationX']?(_0x572994['_panner']['orientationX']['setValueAtTime'](_0x572994['_orientation'][0x0],Howler['ctx']['currentTime']),_0x572994['_panner']['orientationY']['setValueAtTime'](_0x572994['_orientation'][0x1],Howler['ctx']['currentTime']),_0x572994['_panner']['orientationZ']['setValueAtTime'](_0x572994['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x572994['_panner']['setOrientation'](_0x572994['_orientation'][0x0],_0x572994['_orientation'][0x1],_0x572994['_orientation'][0x2])):(_0x572994['_panner']=Howler['ctx']['createStereoPanner'](),_0x572994['_panner']['pan']['setValueAtTime'](_0x572994['_stereo'],Howler['ctx']['currentTime'])),_0x572994['_panner']['connect'](_0x572994['_node']),_0x572994['_paused']||_0x572994['_parent']['pause'](_0x572994['_id'],!0x0)['play'](_0x572994['_id'],!0x0);

};

}()),!function(_0x4ee8f1,_0x45beeb){
'object'==typeof exports&&'undefined'!=typeof module?_0x45beeb():'function'==typeof define&&define['amd']?define(_0x45beeb):_0x45beeb();

}(0x0,function(){
function _0x3e6e95(_0x5958b6){
var _0x3532cf=this['constructor'];
return this['then'](function(_0x18c36c){
return _0x3532cf['resolve'](_0x5958b6())['then'](function(){
return _0x18c36c;

});

},function(_0x50b301){
return _0x3532cf['resolve'](_0x5958b6())['then'](function(){
return _0x3532cf['reject'](_0x50b301);

});

});

}function _0x2390f6(){

}function _0xd8dcce(_0x16f825){
if(!(this instanceof _0xd8dcce))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x16f825)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0xcbdde3(_0x16f825,this);

}function _0x2e2f5a(_0x2850b7,_0x3d821e){
for(;
0x3===_0x2850b7['_state'];
)_0x2850b7=_0x2850b7['_value'];
0x0!==_0x2850b7['_state']?(_0x2850b7['_handled']=!0x0,_0xd8dcce['_immediateFn'](function(){
var _0x27d829=0x1===_0x2850b7['_state']?_0x3d821e['onFulfilled']:_0x3d821e['onRejected'];
if(null!==_0x27d829){
var _0x4c1075;
try{
_0x4c1075=_0x27d829(_0x2850b7['_value']);

}catch(_0x15c1e8){
return void _0x107072(_0x3d821e['promise'],_0x15c1e8);

}_0x11ca75(_0x3d821e['promise'],_0x4c1075);

}else(0x1===_0x2850b7['_state']?_0x11ca75:_0x107072)(_0x3d821e['promise'],_0x2850b7['_value']);

})):_0x2850b7['_deferreds']['push'](_0x3d821e);

}function _0x11ca75(_0x34daf8,_0x193aa6){
try{
if(_0x193aa6===_0x34daf8)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x193aa6&&('object'==typeof _0x193aa6||'function'==typeof _0x193aa6)){
var _0x4d297c=_0x193aa6['then'];
if(_0x193aa6 instanceof _0xd8dcce)return _0x34daf8['_state']=0x3,_0x34daf8['_value']=_0x193aa6,void _0x3cff5d(_0x34daf8);
if('function'==typeof _0x4d297c)return void _0xcbdde3(function(){
_0x4d297c['apply'](_0x193aa6,arguments);

},_0x34daf8);

}_0x34daf8['_state']=0x1,_0x34daf8['_value']=_0x193aa6,_0x3cff5d(_0x34daf8);

}catch(_0x3138eb){
_0x107072(_0x34daf8,_0x3138eb);

}
}function _0x107072(_0xf7cc45,_0x463b67){
_0xf7cc45['_state']=0x2,_0xf7cc45['_value']=_0x463b67,_0x3cff5d(_0xf7cc45);

}function _0x3cff5d(_0x3d6247){
0x2===_0x3d6247['_state']&&0x0===_0x3d6247['_deferreds']['length']&&_0xd8dcce['_immediateFn'](function(){
_0x3d6247['_handled']||_0xd8dcce['_unhandledRejectionFn'](_0x3d6247['_value']);

});
for(var _0x58aa50=0x0,_0x20509d=_0x3d6247['_deferreds']['length'];
_0x20509d>_0x58aa50;
_0x58aa50++)_0x2e2f5a(_0x3d6247,_0x3d6247['_deferreds'][_0x58aa50]);
_0x3d6247['_deferreds']=null;

}function _0xcbdde3(_0x7156ec,_0x12ab92){
var _0x41586f=!0x1;
try{
_0x7156ec(function(_0x4ec674){
_0x41586f||(_0x41586f=!0x0,_0x11ca75(_0x12ab92,_0x4ec674));

},function(_0x39e619){
_0x41586f||(_0x41586f=!0x0,_0x107072(_0x12ab92,_0x39e619));

});

}catch(_0x19f49a){
_0x41586f||(_0x41586f=!0x0,_0x107072(_0x12ab92,_0x19f49a));

}
}var _0x2fd523=setTimeout;
_0xd8dcce['prototype']['catch']=function(_0x5978d6){
return this['then'](null,_0x5978d6);

},_0xd8dcce['prototype']['then']=function(_0x4c40ae,_0x13f044){
var _0x16ed9b=new this['constructor'](_0x2390f6);
return _0x2e2f5a(this,new function(_0xd2bf5,_0x39f19d,_0x4aadcb){
this['onFulfilled']='function'==typeof _0xd2bf5?_0xd2bf5:null,this['onRejected']='function'==typeof _0x39f19d?_0x39f19d:null,this['promise']=_0x4aadcb;

}(_0x4c40ae,_0x13f044,_0x16ed9b)),_0x16ed9b;

},_0xd8dcce['prototype']['finally']=_0x3e6e95,_0xd8dcce['all']=function(_0x16ffaf){
return new _0xd8dcce(function(_0x291fed,_0x36019a){
function _0x4e6742(_0x1727f8,_0x19e535){
try{
if(_0x19e535&&('object'==typeof _0x19e535||'function'==typeof _0x19e535)){
var _0x666d10=_0x19e535['then'];
if('function'==typeof _0x666d10)return void _0x666d10['call'](_0x19e535,function(_0x5ec89f){
_0x4e6742(_0x1727f8,_0x5ec89f);

},_0x36019a);

}_0x33858b[_0x1727f8]=_0x19e535,0x0==--_0xb2f558&&_0x291fed(_0x33858b);

}catch(_0xa9fd65){
_0x36019a(_0xa9fd65);

}
}if(!_0x16ffaf||'undefined'==typeof _0x16ffaf['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x33858b=Array['prototype']['slice']['call'](_0x16ffaf);
if(0x0===_0x33858b['length'])return _0x291fed([]);
for(var _0xb2f558=_0x33858b['length'],_0x5dcfb5=0x0;
_0x33858b['length']>_0x5dcfb5;
_0x5dcfb5++)_0x4e6742(_0x5dcfb5,_0x33858b[_0x5dcfb5]);

});

},_0xd8dcce['resolve']=function(_0x3efd62){
return _0x3efd62&&'object'==typeof _0x3efd62&&_0x3efd62['constructor']===_0xd8dcce?_0x3efd62:new _0xd8dcce(function(_0x171a5d){
_0x171a5d(_0x3efd62);

});

},_0xd8dcce['reject']=function(_0x52dea1){
return new _0xd8dcce(function(_0x519cca,_0x7c1109){
_0x7c1109(_0x52dea1);

});

},_0xd8dcce['race']=function(_0x912c6){
return new _0xd8dcce(function(_0x59388b,_0x3c0931){
for(var _0x3bd202=0x0,_0x319059=_0x912c6['length'];
_0x319059>_0x3bd202;
_0x3bd202++)_0x912c6[_0x3bd202]['then'](_0x59388b,_0x3c0931);

});

},_0xd8dcce['_immediateFn']='function'==typeof setImmediate&&function(_0x5ba931){
setImmediate(_0x5ba931);

}||function(_0x363fa0){
_0x2fd523(_0x363fa0,0x0);

},_0xd8dcce['_unhandledRejectionFn']=function(_0x53b7e0){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x53b7e0);

};
var _0x170d3d=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x170d3d?_0x170d3d['Promise']['prototype']['finally']||(_0x170d3d['Promise']['prototype']['finally']=_0x3e6e95):_0x170d3d['Promise']=_0xd8dcce;

}),(function(){
function _0x590d52(_0x4ff089,_0x5d529c){
document['addEventListener']?_0x4ff089['addEventListener']('scroll',_0x5d529c,!0x1):_0x4ff089['attachEvent']('scroll',_0x5d529c);

}function _0x336c1a(_0x3c3c43){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x3c3c43)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x46dfe8(_0x1f8596,_0x3a545b){
_0x1f8596['a']['style']['cssText']='max-width:none;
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
font:'+_0x3a545b+';
';

}function _0x2537c2(_0x4b9394){
var _0x359857=_0x4b9394['a']['offsetWidth'],_0x3fcdcc=_0x359857+0x64;
return _0x4b9394['f']['style']['width']=_0x3fcdcc+'px',_0x4b9394['c']['scrollLeft']=_0x3fcdcc,_0x4b9394['b']['scrollLeft']=_0x4b9394['b']['scrollWidth']+0x64,_0x4b9394['g']!==_0x359857?(_0x4b9394['g']=_0x359857,!0x0):!0x1;

}function _0x283e12(_0x187f85,_0x4fdbb8){
function _0x2903e5(){
var _0x37fa25=_0x265c18;
_0x2537c2(_0x37fa25)&&_0x37fa25['a']['parentNode']&&_0x4fdbb8(_0x37fa25['g']);

}var _0x265c18=_0x187f85;
_0x590d52(_0x187f85['b'],_0x2903e5),_0x590d52(_0x187f85['c'],_0x2903e5),_0x2537c2(_0x187f85);

}function _0x1e8c7d(_0x5e2f91,_0x1fc633){
var _0x4a0ec3=_0x1fc633||{

};
this['family']=_0x5e2f91,this['style']=_0x4a0ec3['style']||'normal',this['weight']=_0x4a0ec3['weight']||'normal',this['stretch']=_0x4a0ec3['stretch']||'normal';

}function _0x4ab613(){
return null===_0x142c4c&&(_0x142c4c=!!document['fonts']),_0x142c4c;

}function _0x1a9ee4(){
if(null===_0xe0be3e){
var _0x241a3b=document['createElement']('div');
try{
_0x241a3b['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3b207e){

}_0xe0be3e=''!==_0x241a3b['style']['font'];

}return _0xe0be3e;

}function _0x55086e(_0x133082,_0x227b6e){
return[_0x133082['style'],_0x133082['weight'],_0x1a9ee4()?_0x133082['stretch']:'','100px',_0x227b6e]['join']('\x20');

}var _0x5d733f=null,_0x4694e8=null,_0xe0be3e=null,_0x142c4c=null;
_0x1e8c7d['prototype']['load']=function(_0x4a807f,_0xf88dc9){
var _0x5f5b96=this,_0x1233d7=_0x4a807f||'BESbswy',_0x228253=0x0,_0x599bbd=_0xf88dc9||0xbb8,_0x502cc1=new Date()['getTime']();
return new Promise(function(_0x598954,_0x4af7c3){
var _0x7bb3b1;
if(_0x7bb3b1=_0x4ab613())null===_0x4694e8&&(_0x4ab613()&&/Apple/['test'](window['navigator']['vendor'])?(_0x7bb3b1=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4694e8=!!_0x7bb3b1&&0x25b>parseInt(_0x7bb3b1[0x1],0xa)):_0x4694e8=!0x1),_0x7bb3b1=!_0x4694e8;
if(_0x7bb3b1){
_0x7bb3b1=new Promise(function(_0x321e13,_0x3cf8c1){
function _0xebf913(){
new Date()['getTime']()-_0x502cc1>=_0x599bbd?_0x3cf8c1(Error(''+_0x599bbd+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x55086e(_0x5f5b96,'\x22'+_0x5f5b96['family']+'\x22'),_0x1233d7)['then'](function(_0x4ab9ed){
0x1<=_0x4ab9ed['length']?_0x321e13():setTimeout(_0xebf913,0x19);

},_0x3cf8c1);

}_0xebf913();

});
var _0x5b5ea5=new Promise(function(_0x470b78,_0x3da803){
_0x228253=setTimeout(function(){
_0x3da803(Error(''+_0x599bbd+'ms\x20timeout\x20exceeded'));

},_0x599bbd);

});
Promise['race']([_0x5b5ea5,_0x7bb3b1])['then'](function(){
clearTimeout(_0x228253),_0x598954(_0x5f5b96);

},_0x4af7c3);

}else{
var _0x358336=function(){
function _0x4b57b1(){
var _0x29a3ed;
if(_0x29a3ed=-0x1!=_0x3d0e45&&-0x1!=_0x44f47a||-0x1!=_0x3d0e45&&-0x1!=_0x262212||-0x1!=_0x44f47a&&-0x1!=_0x262212)(_0x29a3ed=_0x3d0e45!=_0x44f47a&&_0x3d0e45!=_0x262212&&_0x44f47a!=_0x262212)||(null===_0x5d733f&&(_0x29a3ed=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5d733f=!!_0x29a3ed&&(0x218>parseInt(_0x29a3ed[0x1],0xa)||0x218===parseInt(_0x29a3ed[0x1],0xa)&&0xb>=parseInt(_0x29a3ed[0x2],0xa))),_0x29a3ed=_0x5d733f&&(_0x3d0e45==_0x88215f&&_0x44f47a==_0x88215f&&_0x262212==_0x88215f||_0x3d0e45==_0x6040fb&&_0x44f47a==_0x6040fb&&_0x262212==_0x6040fb||_0x3d0e45==_0x5657b9&&_0x44f47a==_0x5657b9&&_0x262212==_0x5657b9)),_0x29a3ed=!_0x29a3ed;
_0x29a3ed&&(_0xb2a57a['parentNode']&&_0xb2a57a['parentNode']['removeChild'](_0xb2a57a),clearTimeout(_0x228253),_0x598954(_0x5f5b96));

}function _0xa79fd6(){
if(new Date()['getTime']()-_0x502cc1>=_0x599bbd)_0xb2a57a['parentNode']&&_0xb2a57a['parentNode']['removeChild'](_0xb2a57a),_0x4af7c3(Error(''+_0x599bbd+'ms\x20timeout\x20exceeded'));
else{
var _0x51b916=document['hidden'];
if(!0x0===_0x51b916||void 0x0===_0x51b916)_0x3d0e45=_0x1107b2['a']['offsetWidth'],_0x44f47a=_0x3105dc['a']['offsetWidth'],_0x262212=_0x2edcff['a']['offsetWidth'],_0x4b57b1();
_0x228253=setTimeout(_0xa79fd6,0x32);

}
}var _0x1107b2=new _0x336c1a(_0x1233d7),_0x3105dc=new _0x336c1a(_0x1233d7),_0x2edcff=new _0x336c1a(_0x1233d7),_0x3d0e45=-0x1,_0x44f47a=-0x1,_0x262212=-0x1,_0x88215f=-0x1,_0x6040fb=-0x1,_0x5657b9=-0x1,_0xb2a57a=document['createElement']('div');
_0xb2a57a['dir']='ltr',_0x46dfe8(_0x1107b2,_0x55086e(_0x5f5b96,'sans-serif')),_0x46dfe8(_0x3105dc,_0x55086e(_0x5f5b96,'serif')),_0x46dfe8(_0x2edcff,_0x55086e(_0x5f5b96,'monospace')),_0xb2a57a['appendChild'](_0x1107b2['a']),_0xb2a57a['appendChild'](_0x3105dc['a']),_0xb2a57a['appendChild'](_0x2edcff['a']),document['body']['appendChild'](_0xb2a57a),_0x88215f=_0x1107b2['a']['offsetWidth'],_0x6040fb=_0x3105dc['a']['offsetWidth'],_0x5657b9=_0x2edcff['a']['offsetWidth'],_0xa79fd6(),_0x283e12(_0x1107b2,function(_0xdcef9f){
_0x3d0e45=_0xdcef9f,_0x4b57b1();

}),_0x46dfe8(_0x1107b2,_0x55086e(_0x5f5b96,'\x22'+_0x5f5b96['family']+'\x22,sans-serif')),_0x283e12(_0x3105dc,function(_0x50da9c){
_0x44f47a=_0x50da9c,_0x4b57b1();

}),_0x46dfe8(_0x3105dc,_0x55086e(_0x5f5b96,'\x22'+_0x5f5b96['family']+'\x22,serif')),_0x283e12(_0x2edcff,function(_0x45e63b){
_0x262212=_0x45e63b,_0x4b57b1();

}),_0x46dfe8(_0x2edcff,_0x55086e(_0x5f5b96,'\x22'+_0x5f5b96['family']+'\x22,monospace'));

};
document['body']?_0x358336():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x42351a(){
document['removeEventListener']('DOMContentLoaded',_0x42351a),_0x358336();

}):document['attachEvent']('onreadystatechange',function _0x35fe3c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x35fe3c),_0x358336();

});

}
});

},'object'===typeof module?module['exports']=_0x1e8c7d:(window['FontFaceObserver']=_0x1e8c7d,window['FontFaceObserver']['prototype']['load']=_0x1e8c7d['prototype']['load']);

}()),function(_0x5646a8){
Number['prototype']['map']=function(_0x35ee2c,_0xa0a405,_0x48cb89,_0x33c5a0){
return _0x48cb89+(_0x33c5a0-_0x48cb89)*((this-_0x35ee2c)/(_0xa0a405-_0x35ee2c));

},Number['prototype']['limit']=function(_0x24afd8,_0x449b2c){
return Math['min'](_0x449b2c,Math['max'](_0x24afd8,this));

},Number['prototype']['round']=function(_0x50d1db){
return _0x50d1db=Math['pow'](0xa,_0x50d1db||0x0),Math['round'](this*_0x50d1db)/_0x50d1db;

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
'value':function(_0x279a5a){
for(var _0x4f5d72=this['length'];
_0x4f5d72--;
)this[_0x4f5d72]===_0x279a5a&&this['splice'](_0x4f5d72,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2dccd9){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x549fde=Array['prototype']['slice']['call'](arguments,0x1),_0x557afe=this,_0x2329c1=function(){

},_0x163ce3=function(){
return _0x557afe['apply'](this instanceof _0x2329c1&&_0x2dccd9?this:_0x2dccd9,_0x549fde['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x2329c1['prototype']=this['prototype'],_0x163ce3['prototype']=new _0x2329c1(),_0x163ce3;

},_0x5646a8['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x5646a8,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x5646a8['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4848c8){
return'#'==_0x4848c8['charAt'](0x0)?document['getElementById'](_0x4848c8['substr'](0x1)):document['getElementsByTagName'](_0x4848c8);

},'$new':function(_0x25ba9a){
return document['createElement'](_0x25ba9a);

},'copy':function(_0x24d887){
if(!_0x24d887||'object'!=typeof _0x24d887||_0x24d887 instanceof HTMLElement||_0x24d887 instanceof ig['Class'])return _0x24d887;
if(_0x24d887 instanceof Array){
for(var _0x366890=[],_0x468bf3=0x0,_0x368b0a=_0x24d887['length'];
_0x468bf3<_0x368b0a;
_0x468bf3++)_0x366890[_0x468bf3]=ig['copy'](_0x24d887[_0x468bf3]);

}else{
for(_0x468bf3 in(_0x366890={

},_0x24d887))_0x366890[_0x468bf3]=ig['copy'](_0x24d887[_0x468bf3]);

}return _0x366890;

},'merge':function(_0x10a1d0,_0x3aa00){
for(var _0x54dbb2 in _0x3aa00){
var _0x5cafe1=_0x3aa00[_0x54dbb2];
if('object'!=typeof _0x5cafe1||_0x5cafe1 instanceof HTMLElement||_0x5cafe1 instanceof ig['Class']||null===_0x5cafe1)_0x10a1d0[_0x54dbb2]=_0x5cafe1;
else{
if(!_0x10a1d0[_0x54dbb2]||'object'!=typeof _0x10a1d0[_0x54dbb2])_0x10a1d0[_0x54dbb2]=_0x5cafe1 instanceof Array?[]:{

};
ig['merge'](_0x10a1d0[_0x54dbb2],_0x5cafe1);

}
}return _0x10a1d0;

},'ksort':function(_0x2a4788){
if(!_0x2a4788||'object'!=typeof _0x2a4788)return[];
var _0x5c19bf=[],_0x4df730=[],_0x2c39ac;
for(_0x2c39ac in _0x2a4788)_0x5c19bf['push'](_0x2c39ac);
_0x5c19bf['sort']();
for(_0x2c39ac=0x0;
_0x2c39ac<_0x5c19bf['length'];
_0x2c39ac++)_0x4df730['push'](_0x2a4788[_0x5c19bf[_0x2c39ac]]);
return _0x4df730;

},'setVendorAttribute':function(_0x1353dc,_0x4ab4e9,_0x22745a){
var _0x2745b2=_0x4ab4e9['charAt'](0x0)['toUpperCase']()+_0x4ab4e9['substr'](0x1);
_0x1353dc[_0x4ab4e9]=_0x1353dc['ms'+_0x2745b2]=_0x1353dc['moz'+_0x2745b2]=_0x1353dc['webkit'+_0x2745b2]=_0x1353dc['o'+_0x2745b2]=_0x22745a;

},'getVendorAttribute':function(_0x559df8,_0x3af8a9){
var _0x58684e=_0x3af8a9['charAt'](0x0)['toUpperCase']()+_0x3af8a9['substr'](0x1);
return _0x559df8[_0x3af8a9]||_0x559df8['ms'+_0x58684e]||_0x559df8['moz'+_0x58684e]||_0x559df8['webkit'+_0x58684e]||_0x559df8['o'+_0x58684e];

},'normalizeVendorAttribute':function(_0x8356ee,_0x2a66e9){
var _0x36997f=ig['getVendorAttribute'](_0x8356ee,_0x2a66e9);
!_0x8356ee[_0x2a66e9]&&_0x36997f&&(_0x8356ee[_0x2a66e9]=_0x36997f);

},'getImagePixels':function(_0x5111d1,_0x15760f,_0x470d55,_0x25143e,_0xf73eee){
var _0x7438a3=ig['$new']('canvas');
_0x7438a3['width']=_0x5111d1['width'],_0x7438a3['height']=_0x5111d1['height'];
var _0x1213aa=_0x7438a3['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x7438a3,_0x1213aa);
var _0x3a190b=ig['getVendorAttribute'](_0x1213aa,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1213aa,'getImageDataHD');
var _0x34cdee=_0x5111d1['width']/_0x3a190b,_0x24e3eb=_0x5111d1['height']/_0x3a190b;
return _0x7438a3['width']=Math['ceil'](_0x34cdee),_0x7438a3['height']=Math['ceil'](_0x24e3eb),_0x1213aa['drawImage'](_0x5111d1,0x0,0x0,_0x34cdee,_0x24e3eb),0x1===_0x3a190b?_0x1213aa['getImageData'](_0x15760f,_0x470d55,_0x25143e,_0xf73eee):_0x1213aa['getImageDataHD'](_0x15760f,_0x470d55,_0x25143e,_0xf73eee);

},'module':function(_0x244be3){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x244be3]&&ig['modules'][_0x244be3]['body'])throw'Module\x20\x27'+_0x244be3+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x244be3,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x244be3]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x4d9610){
ig['_current']['body']=_0x4d9610,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x57c915){
ig['resources']['push'](_0x57c915);

},'setNocache':function(_0x4ebef1){
ig['nocache']=_0x4ebef1?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x3d1730,_0xf58e0f){
ig['modules'][_0x3d1730]={
'name':_0x3d1730,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x5f1dcf=ig['prefix']+ig['lib']+_0x3d1730['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x15b0e5=ig['$new']('script');
_0x15b0e5['type']='text/javascript',_0x15b0e5['src']=_0x5f1dcf,_0x15b0e5['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x15b0e5['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x3d1730+'\x20at\x20'+_0x5f1dcf+'\x20required\x20from\x20'+_0xf58e0f;

},ig['$']('head')[0x0]['appendChild'](_0x15b0e5);

},'_execModules':function(){
for(var _0x87d257=!0x1,_0x5c05fc=0x0;
_0x5c05fc<ig['_loadQueue']['length'];
_0x5c05fc++){
for(var _0x3f6c21=ig['_loadQueue'][_0x5c05fc],_0x4beea8=!0x0,_0xf7397=0x0;
_0xf7397<_0x3f6c21['requires']['length'];
_0xf7397++){
var _0x599b1b=_0x3f6c21['requires'][_0xf7397];
ig['modules'][_0x599b1b]?ig['modules'][_0x599b1b]['loaded']||(_0x4beea8=!0x1):(_0x4beea8=!0x1,ig['_loadScript'](_0x599b1b,_0x3f6c21['name']));

}_0x4beea8&&_0x3f6c21['body']&&(ig['_loadQueue']['splice'](_0x5c05fc,0x1),_0x3f6c21['loaded']=!0x0,_0x3f6c21['body'](),_0x87d257=!0x0,_0x5c05fc--);

}if(_0x87d257)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x87d257=[];
for(_0x5c05fc=0x0;
_0x5c05fc<ig['_loadQueue']['length'];
_0x5c05fc++){
_0x4beea8=[],_0x599b1b=ig['_loadQueue'][_0x5c05fc]['requires'];
for(_0xf7397=0x0;
_0xf7397<_0x599b1b['length'];
_0xf7397++)_0x3f6c21=ig['modules'][_0x599b1b[_0xf7397]],(!_0x3f6c21||!_0x3f6c21['loaded'])&&_0x4beea8['push'](_0x599b1b[_0xf7397]);
_0x87d257['push'](ig['_loadQueue'][_0x5c05fc]['name']+'\x20(requires:\x20'+_0x4beea8['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x87d257['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x5646a8['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x5646a8['innerWidth'],'height':_0x5646a8['innerHeight']
},ig['ua']['screen']={
'width':_0x5646a8['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x5646a8['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x5646a8||_0x5646a8['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x5646a8['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x5646a8,'requestAnimationFrame');
if(_0x5646a8['requestAnimationFrame']){
var _0x255be3=0x1,_0x3b8981={

};
_0x5646a8['ig']['setAnimation']=function(_0x4bf4ae){
var _0x356062=_0x255be3++;
_0x3b8981[_0x356062]=!0x0;
var _0x55a938=function(){
_0x3b8981[_0x356062]&&(_0x5646a8['requestAnimationFrame'](_0x55a938),_0x4bf4ae());

};
return _0x5646a8['requestAnimationFrame'](_0x55a938),_0x356062;

},_0x5646a8['ig']['clearAnimation']=function(_0xa431b7){
delete _0x3b8981[_0xa431b7];

};

}else _0x5646a8['ig']['setAnimation']=function(_0x5cfa35){
return _0x5646a8['setInterval'](_0x5cfa35,0x3e8/0x3c);

},_0x5646a8['ig']['clearAnimation']=function(_0x4a649f){
_0x5646a8['clearInterval'](_0x4a649f);

};
var _0x6695a7=!0x1,_0x4e4947=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1e67d2=0x0;
_0x5646a8['ig']['Class']=function(){

};
var _0x5e040b=function(_0x92bd76){
var _0x32aa13=this['prototype'],_0x33af06={

},_0x29c2b9;
for(_0x29c2b9 in _0x92bd76)'function'==typeof _0x92bd76[_0x29c2b9]&&'function'==typeof _0x32aa13[_0x29c2b9]&&_0x4e4947['test'](_0x92bd76[_0x29c2b9])?(_0x33af06[_0x29c2b9]=_0x32aa13[_0x29c2b9],_0x32aa13[_0x29c2b9]=function(_0x3b77b0,_0x2e4de4){
return function(){
var _0x39997a=this['parent'];
this['parent']=_0x33af06[_0x3b77b0];
var _0x4b30ba=_0x2e4de4['apply'](this,arguments);
return this['parent']=_0x39997a,_0x4b30ba;

};

}(_0x29c2b9,_0x92bd76[_0x29c2b9])):_0x32aa13[_0x29c2b9]=_0x92bd76[_0x29c2b9];

};
_0x5646a8['ig']['Class']['extend']=function(_0x1cfc72){
function _0x32eb50(){
if(!_0x6695a7){
if(this['staticInstantiate']){
var _0x37f944=this['staticInstantiate']['apply'](this,arguments);
if(_0x37f944)return _0x37f944;

}for(var _0x35fe24 in this)'object'==typeof this[_0x35fe24]&&(this[_0x35fe24]=ig['copy'](this[_0x35fe24]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x356977=this['prototype'];
_0x6695a7=!0x0;
var _0xcc1df8=new this();
_0x6695a7=!0x1;
for(var _0x4a4180 in _0x1cfc72)_0xcc1df8[_0x4a4180]='function'==typeof _0x1cfc72[_0x4a4180]&&'function'==typeof _0x356977[_0x4a4180]&&_0x4e4947['test'](_0x1cfc72[_0x4a4180])?function(_0x3f0fdb,_0x30ecd5){
return function(){
var _0x191aa3=this['parent'];
this['parent']=_0x356977[_0x3f0fdb];
var _0x2a0ff8=_0x30ecd5['apply'](this,arguments);
return this['parent']=_0x191aa3,_0x2a0ff8;

};

}(_0x4a4180,_0x1cfc72[_0x4a4180]):_0x1cfc72[_0x4a4180];
return _0x32eb50['prototype']=_0xcc1df8,_0x32eb50['prototype']['constructor']=_0x32eb50,_0x32eb50['extend']=_0x5646a8['ig']['Class']['extend'],_0x32eb50['inject']=_0x5e040b,_0x32eb50['classId']=_0xcc1df8['classId']=++_0x1e67d2,_0x32eb50;

},_0x5646a8['ImpactMixin']&&ig['merge'](ig,_0x5646a8['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5b3754){
return ig['Image']['cache'][_0x5b3754]||null;

},'init':function(_0x862001){
this['path']=_0x862001,this['load']();

},'load':function(_0x55c280){
this['loaded']?_0x55c280&&_0x55c280(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x55c280||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x3f3bbc){
var _0x279408=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x281f0f=this['width']*_0x3f3bbc,_0x497299=this['height']*_0x3f3bbc,_0x198b64=ig['$new']('canvas');
_0x198b64['width']=_0x281f0f,_0x198b64['height']=_0x497299;
for(var _0x34904a=_0x198b64['getContext']('2d'),_0x395da8=_0x34904a['getImageData'](0x0,0x0,_0x281f0f,_0x497299),_0x1e73e5=0x0;
_0x1e73e5<_0x497299;
_0x1e73e5++)for(var _0x5d7315=0x0;
_0x5d7315<_0x281f0f;
_0x5d7315++){
var _0x29c7b0=0x4*(Math['floor'](_0x1e73e5/_0x3f3bbc)*this['width']+Math['floor'](_0x5d7315/_0x3f3bbc)),_0x3fe93c=0x4*(_0x1e73e5*_0x281f0f+_0x5d7315);
_0x395da8['data'][_0x3fe93c]=_0x279408['data'][_0x29c7b0],_0x395da8['data'][_0x3fe93c+0x1]=_0x279408['data'][_0x29c7b0+0x1],_0x395da8['data'][_0x3fe93c+0x2]=_0x279408['data'][_0x29c7b0+0x2],_0x395da8['data'][_0x3fe93c+0x3]=_0x279408['data'][_0x29c7b0+0x3];

}_0x34904a['putImageData'](_0x395da8,0x0,0x0),this['data']=_0x198b64;

},'draw':function(_0x154a33,_0x85c5da,_0x1e3966,_0x279c4b,_0x301416,_0x346e67){
if(this['loaded']){
var _0x229fc5=ig['system']['scale'];
_0x301416=(_0x301416?_0x301416:this['width'])*_0x229fc5,_0x346e67=(_0x346e67?_0x346e67:this['height'])*_0x229fc5,ig['system']['context']['drawImage'](this['data'],_0x1e3966?_0x1e3966*_0x229fc5:0x0,_0x279c4b?_0x279c4b*_0x229fc5:0x0,_0x301416,_0x346e67,ig['system']['getDrawPos'](_0x154a33),ig['system']['getDrawPos'](_0x85c5da),_0x301416,_0x346e67),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x481c63,_0xcea0e0,_0x576b69,_0x5f55a4,_0x4843e9,_0xcf62f4,_0x3b4bda){
_0x4843e9=_0x4843e9?_0x4843e9:_0x5f55a4;
if(this['loaded']&&!(_0x5f55a4>this['width']||_0x4843e9>this['height'])){
var _0x4bbdde=ig['system']['scale'],_0x1df84a=Math['floor'](_0x5f55a4*_0x4bbdde),_0x4d3c63=Math['floor'](_0x4843e9*_0x4bbdde),_0x48a090=_0xcf62f4?-0x1:0x1,_0x3458b0=_0x3b4bda?-0x1:0x1;
if(_0xcf62f4||_0x3b4bda)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x48a090,_0x3458b0);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x576b69*_0x5f55a4)%this['width']*_0x4bbdde,Math['floor'](_0x576b69*_0x5f55a4/this['width'])*_0x4843e9*_0x4bbdde,_0x1df84a,_0x4d3c63,ig['system']['getDrawPos'](_0x481c63)*_0x48a090-(_0xcf62f4?_0x1df84a:0x0),ig['system']['getDrawPos'](_0xcea0e0)*_0x3458b0-(_0x3b4bda?_0x4d3c63:0x0),_0x1df84a,_0x4d3c63),(_0xcf62f4||_0x3b4bda)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0xe92a5 in ig['Image']['cache'])ig['Image']['cache'][_0xe92a5]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2d514e){
this['_loadMetrics'](this['data']),this['parent'](_0x2d514e),this['height']-=0x2;

},'widthForString':function(_0x4d48f4){
if(-0x1!==_0x4d48f4['indexOf']('\x0a')){
_0x4d48f4=_0x4d48f4['split']('\x0a');
for(var _0x3e8177=0x0,_0x5da0bb=0x0;
_0x5da0bb<_0x4d48f4['length'];
_0x5da0bb++)_0x3e8177=Math['max'](_0x3e8177,this['_widthForLine'](_0x4d48f4[_0x5da0bb]));
return _0x3e8177;

}return this['_widthForLine'](_0x4d48f4);

},'_widthForLine':function(_0x33f375){
for(var _0x53e216=0x0,_0x568acb=0x0;
_0x568acb<_0x33f375['length'];
_0x568acb++)_0x53e216+=this['widthMap'][_0x33f375['charCodeAt'](_0x568acb)-this['firstChar']];
return 0x0<_0x33f375['length']&&(_0x53e216+=this['letterSpacing']*(_0x33f375['length']-0x1)),_0x53e216;

},'heightForString':function(_0x112d9f){
return _0x112d9f['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5bd080,_0x168ea3,_0x11d941,_0x1ab45c){
'string'!=typeof _0x5bd080&&(_0x5bd080=_0x5bd080['toString']());
if(-0x1!==_0x5bd080['indexOf']('\x0a')){
_0x5bd080=_0x5bd080['split']('\x0a');
for(var _0x196c19=this['height']+this['lineSpacing'],_0x52c62d=0x0;
_0x52c62d<_0x5bd080['length'];
_0x52c62d++)this['draw'](_0x5bd080[_0x52c62d],_0x168ea3,_0x11d941+_0x52c62d*_0x196c19,_0x1ab45c);

}else{
if(_0x1ab45c==ig['Font']['ALIGN']['RIGHT']||_0x1ab45c==ig['Font']['ALIGN']['CENTER'])_0x52c62d=this['_widthForLine'](_0x5bd080),_0x168ea3-=_0x1ab45c==ig['Font']['ALIGN']['CENTER']?_0x52c62d/0x2:_0x52c62d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x52c62d=0x0;
_0x52c62d<_0x5bd080['length'];
_0x52c62d++)_0x1ab45c=_0x5bd080['charCodeAt'](_0x52c62d),_0x168ea3+=this['_drawChar'](_0x1ab45c-this['firstChar'],_0x168ea3,_0x11d941);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x5bd080['length'];

}
},'_drawChar':function(_0x57757d,_0x33973a,_0x499e2c){
if(!this['loaded']||0x0>_0x57757d||_0x57757d>=this['indices']['length'])return 0x0;
var _0x58cb09=ig['system']['scale'],_0x1269fa=this['widthMap'][_0x57757d]*_0x58cb09,_0x2f0127=this['height']*_0x58cb09;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x57757d]*_0x58cb09,0x0,_0x1269fa,_0x2f0127,ig['system']['getDrawPos'](_0x33973a),ig['system']['getDrawPos'](_0x499e2c),_0x1269fa,_0x2f0127),this['widthMap'][_0x57757d]+this['letterSpacing'];

},'_loadMetrics':function(_0x302f71){
this['widthMap']=[],this['indices']=[];
for(var _0x564117=ig['getImagePixels'](_0x302f71,0x0,_0x302f71['height']-0x1,_0x302f71['width'],0x1),_0x3efe6f=0x0,_0x2f5870=0x0;
_0x2f5870<_0x302f71['width'];
_0x2f5870++){
var _0x30f0e8=0x4*_0x2f5870+0x3;
0x7f<_0x564117['data'][_0x30f0e8]?_0x3efe6f++:0x80>_0x564117['data'][_0x30f0e8]&&_0x3efe6f&&(this['widthMap']['push'](_0x3efe6f),this['indices']['push'](_0x2f5870-_0x3efe6f),_0x3efe6f=0x0);

}this['widthMap']['push'](_0x3efe6f),this['indices']['push'](_0x2f5870-_0x3efe6f);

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
for(var _0x18d894=new Audio(),_0x2a8e01=0x0;
_0x2a8e01<ig['Sound']['use']['length'];
_0x2a8e01++){
var _0x22ff06=ig['Sound']['use'][_0x2a8e01];
if(_0x18d894['canPlayType'](_0x22ff06['mime'])){
this['format']=_0x22ff06;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x17afe8=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x577c72=this['audioContext']['createBufferSource']();
_0x577c72['buffer']=_0x17afe8,_0x577c72['connect'](this['audioContext']['destination']),_0x577c72['start'](0x0);

},'load':function(_0xe6be38,_0x57720f,_0x154b3d){
return _0x57720f&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0xe6be38,_0x57720f,_0x154b3d):this['loadHTML5Audio'](_0xe6be38,_0x57720f,_0x154b3d);

},'loadWebAudio':function(_0x41d14d,_0x452b43,_0x231303){
_0x452b43=ig['prefix']+_0x41d14d['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x41d14d])return this['clips'][_0x41d14d];
var _0x337b8f=new ig['Sound']['WebAudioSource']();
this['clips'][_0x41d14d]=_0x337b8f;
var _0x268ccf=new XMLHttpRequest();
_0x268ccf['open']('GET',_0x452b43,!0x0),_0x268ccf['responseType']='arraybuffer';
var _0x229d80=this;
return _0x268ccf['onload']=function(_0x115111){
_0x229d80['audioContext']['decodeAudioData'](_0x268ccf['response'],function(_0x457921){
_0x337b8f['buffer']=_0x457921,_0x231303&&_0x231303(_0x41d14d,!0x0,_0x115111);

},function(_0x41245a){
_0x231303&&_0x231303(_0x41d14d,!0x1,_0x41245a);

});

},_0x268ccf['onerror']=function(_0x22b836){
_0x231303&&_0x231303(_0x41d14d,!0x1,_0x22b836);

},_0x268ccf['send'](),_0x337b8f;

},'loadHTML5Audio':function(_0x383e38,_0x5ee622,_0xb211da){
var _0x360fb2=ig['prefix']+_0x383e38['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x383e38]){
if(this['clips'][_0x383e38]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x383e38];
if(_0x5ee622&&this['clips'][_0x383e38]['length']<ig['Sound']['channels'])for(_0x5ee622=this['clips'][_0x383e38]['length'];
_0x5ee622<ig['Sound']['channels'];
_0x5ee622++){
var _0x1090ad=new Audio(_0x360fb2);
_0x1090ad['load'](),this['clips'][_0x383e38]['push'](_0x1090ad);

}return this['clips'][_0x383e38][0x0];

}var _0x10aab8=new Audio(_0x360fb2);
_0xb211da&&(ig['ua']['mobile']?setTimeout(function(){
_0xb211da(_0x383e38,!0x0,null);

},0x0):(_0x10aab8['addEventListener']('canplaythrough',function _0x476fa4(_0x31947c){
_0x10aab8['removeEventListener']('canplaythrough',_0x476fa4,!0x1),_0xb211da(_0x383e38,!0x0,_0x31947c);

},!0x1),_0x10aab8['addEventListener']('error',function(_0x45f38c){
_0xb211da(_0x383e38,!0x1,_0x45f38c);

},!0x1))),_0x10aab8['preload']='auto',_0x10aab8['load'](),this['clips'][_0x383e38]=[_0x10aab8];
if(_0x5ee622){
for(_0x5ee622=0x1;
_0x5ee622<ig['Sound']['channels'];
_0x5ee622++)_0x1090ad=new Audio(_0x360fb2),_0x1090ad['load'](),this['clips'][_0x383e38]['push'](_0x1090ad);

}return _0x10aab8;

},'get':function(_0x43260a){
if((_0x43260a=this['clips'][_0x43260a])&&_0x43260a instanceof ig['Sound']['WebAudioSource'])return _0x43260a;
for(var _0x4d11b2=0x0,_0x4c6aa2;
_0x4c6aa2=_0x43260a[_0x4d11b2++];
)if(_0x4c6aa2['paused']||_0x4c6aa2['ended'])return _0x4c6aa2['ended']&&(_0x4c6aa2['currentTime']=0x0),_0x4c6aa2;
return _0x43260a[0x0]['pause'](),_0x43260a[0x0]['currentTime']=0x0,_0x43260a[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x4b1193,_0x2d2be9){
if(ig['Sound']['enabled']){
var _0x16d128=_0x4b1193 instanceof ig['Sound']?_0x4b1193['path']:_0x4b1193,_0x3238e9=ig['soundManager']['load'](_0x16d128,!0x1);
if(_0x3238e9 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x16d128+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x3238e9['loop']=this['_loop'],_0x3238e9['volume']=this['_volume'],_0x3238e9['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x3238e9),_0x2d2be9&&(this['namedTracks'][_0x2d2be9]=_0x3238e9),this['currentTrack']||(this['currentTrack']=_0x3238e9);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x22c430){
if(_0x22c430&&this['namedTracks'][_0x22c430])_0x22c430=this['namedTracks'][_0x22c430],_0x22c430!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x22c430);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1f6013){
this['_loop']=_0x1f6013;
for(var _0x3350c4 in this['tracks'])this['tracks'][_0x3350c4]['loop']=_0x1f6013;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x472e3a){
this['_volume']=_0x472e3a['limit'](0x0,0x1);
for(var _0x323484 in this['tracks'])this['tracks'][_0x323484]['volume']=this['_volume'];

},'fadeOut':function(_0x4164ed){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x4164ed),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x5afeb1=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x5afeb1?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x5afeb1;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x596faf,_0x26c1e4){
this['path']=_0x596faf,this['multiChannel']=!0x1!==_0x26c1e4,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1e2c42){
this['_loop']=_0x1e2c42,this['currentClip']&&(this['currentClip']['loop']=_0x1e2c42);

},'load':function(_0x10be01){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x10be01):ig['addResource'](this):_0x10be01&&_0x10be01(this['path'],!0x0);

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
var _0x30a429=ig['soundManager']['audioContext']['createBufferSource']();
_0x30a429['buffer']=this['buffer'],_0x30a429['connect'](this['gain']),_0x30a429['loop']=this['_loop'];
var _0x420b68=this;
this['sources']['push'](_0x30a429),_0x30a429['onended']=function(){
_0x420b68['sources']['erase'](_0x30a429);

},_0x30a429['start'](0x0);

}
},'pause':function(){
for(var _0x9c5206=0x0;
_0x9c5206<this['sources']['length'];
_0x9c5206++)try{
this['sources'][_0x9c5206]['stop']();

}catch(_0x50920f){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x42ae47){
this['_loop']=_0x42ae47;
for(var _0xd25b9e=0x0;
_0xd25b9e<this['sources']['length'];
_0xd25b9e++)this['sources'][_0xd25b9e]['loop']=_0x42ae47;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x507f80){
this['gain']['gain']['value']=_0x507f80;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3b5ec9,_0xb66bd3){
this['gameClass']=_0x3b5ec9,this['resources']=_0xb66bd3,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1cebe9=0x0;
_0x1cebe9<this['resources']['length'];
_0x1cebe9++)this['_unloaded']['push'](this['resources'][_0x1cebe9]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x450fc9=0x0;
_0x450fc9<this['resources']['length'];
_0x450fc9++)this['loadResource'](this['resources'][_0x450fc9]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x14d9c6){
_0x14d9c6['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x5bb1c5=ig['system']['scale'],_0x5c0c08=(0.6*ig['system']['width'])['floor'](),_0x3a4854=(0.1*ig['system']['height'])['floor'](),_0x5137f2=(0.5*ig['system']['width']-_0x5c0c08/0x2)['floor'](),_0x57e1cb=(0.5*ig['system']['height']-_0x3a4854/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x5137f2*_0x5bb1c5,_0x57e1cb*_0x5bb1c5,_0x5c0c08*_0x5bb1c5,_0x3a4854*_0x5bb1c5),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x5137f2*_0x5bb1c5+_0x5bb1c5,_0x57e1cb*_0x5bb1c5+_0x5bb1c5,_0x5c0c08*_0x5bb1c5-_0x5bb1c5-_0x5bb1c5,_0x3a4854*_0x5bb1c5-_0x5bb1c5-_0x5bb1c5),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x5137f2*_0x5bb1c5,_0x57e1cb*_0x5bb1c5,_0x5c0c08*_0x5bb1c5*this['_drawStatus'],_0x3a4854*_0x5bb1c5);

},'_loadCallback':function(_0x3a4e57,_0x268de0){
if(_0x268de0)this['_unloaded']['erase'](_0x3a4e57);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x3a4e57;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x38de6a){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x38de6a||0x0;

},'set':function(_0x5a0bdd){
this['target']=_0x5a0bdd||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x17f130=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x17f130;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x1a4cc6=Date['now']();
ig['Timer']['time']+=Math['min']((_0x1a4cc6-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x1a4cc6;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x163d9b,_0x5f47fb,_0x198e78,_0x3d56f4,_0x444cff){
this['fps']=_0x5f47fb,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x163d9b),this['resize'](_0x198e78,_0x3d56f4,_0x444cff),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x1a5227,_0x3cd0b2,_0x5ef274){
this['width']=_0x1a5227,this['height']=_0x3cd0b2,this['scale']=_0x5ef274||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x3888c2){
this['running']?this['newGameClass']=_0x3888c2:this['setGameNow'](_0x3888c2);

},'setGameNow':function(_0xbca257){
ig['game']=new _0xbca257(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x53a49f){
if('function'==typeof _0x53a49f['run'])this['delegate']=_0x53a49f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4932f8){
this['context']['fillStyle']=_0x4932f8,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x585929){
return Math['round'](_0x585929)*this['scale'];

},'SMOOTH':function(_0x59a147){
return Math['round'](_0x59a147*this['scale']);

},'SUBPIXEL':function(_0xb712f9){
return _0xb712f9*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x1c5074,_0x4aa417){
ig['setVendorAttribute'](_0x4aa417,'imageSmoothingEnabled',!0x1),_0x1c5074['style']['imageRendering']='-moz-crisp-edges',_0x1c5074['style']['imageRendering']='-o-crisp-edges',_0x1c5074['style']['imageRendering']='-webkit-optimize-contrast',_0x1c5074['style']['imageRendering']='crisp-edges',_0x1c5074['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x59e4e5,_0x50ddb3){
ig['setVendorAttribute'](_0x50ddb3,'imageSmoothingEnabled',!0x0),_0x59e4e5['style']['imageRendering']='',_0x59e4e5['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x2a27c3){
var _0x3a0501=this['bindings'][0x0>_0x2a27c3['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x3a0501&&(this['actions'][_0x3a0501]=!0x0,this['presses'][_0x3a0501]=!0x0,this['delayedKeyup'][_0x3a0501]=!0x0,_0x2a27c3['stopPropagation'](),_0x2a27c3['preventDefault']());

},'mousemove':function(_0x193c2e){
var _0x3baf0e=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x313d9e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x313d9e=ig['system']['canvas']['getBoundingClientRect']()),_0x193c2e=_0x193c2e['touches']?_0x193c2e['touches'][0x0]:_0x193c2e,this['mouse']['x']=(_0x193c2e['clientX']-_0x313d9e['left'])/_0x3baf0e,this['mouse']['y']=(_0x193c2e['clientY']-_0x313d9e['top'])/_0x3baf0e;

},'contextmenu':function(_0x24e148){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x24e148['stopPropagation'](),_0x24e148['preventDefault']());

},'keydown':function(_0x5c0d0d){
var _0x3c9556=_0x5c0d0d['target']['tagName'];
if(!('INPUT'==_0x3c9556||'TEXTAREA'==_0x3c9556)){
if(_0x3c9556='keydown'==_0x5c0d0d['type']?_0x5c0d0d['keyCode']:0x2==_0x5c0d0d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x3c9556&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x5c0d0d['type']||'mousedown'==_0x5c0d0d['type'])&&this['mousemove'](_0x5c0d0d),_0x3c9556=this['bindings'][_0x3c9556])this['actions'][_0x3c9556]=!0x0,this['locks'][_0x3c9556]||(this['presses'][_0x3c9556]=!0x0,this['locks'][_0x3c9556]=!0x0),_0x5c0d0d['preventDefault']();

}
},'keyup':function(_0x154760){
var _0x368aa6=_0x154760['target']['tagName'];
if(!('INPUT'==_0x368aa6||'TEXTAREA'==_0x368aa6)){
if(_0x368aa6=this['bindings']['keyup'==_0x154760['type']?_0x154760['keyCode']:0x2==_0x154760['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x368aa6]=!0x0,_0x154760['preventDefault']();

}
},'devicemotion':function(_0x207224){
this['accel']=_0x207224['accelerationIncludingGravity'];

},'bind':function(_0x49838f,_0x11211c){
0x0>_0x49838f?this['initMouse']():0x0<_0x49838f&&this['initKeyboard'](),this['bindings'][_0x49838f]=_0x11211c;

},'bindTouch':function(_0x41fda4,_0x17f308){
var _0x4bbdfb=ig['$'](_0x41fda4),_0x1b49c2=this;
_0x4bbdfb['addEventListener']('touchstart',function(_0x5c3699){
_0x1b49c2['touchStart'](_0x5c3699,_0x17f308);

},!0x1),_0x4bbdfb['addEventListener']('touchend',function(_0x25a3d9){
_0x1b49c2['touchEnd'](_0x25a3d9,_0x17f308);

},!0x1),_0x4bbdfb['addEventListener']('MSPointerDown',function(_0x1d4ceb){
_0x1b49c2['touchStart'](_0x1d4ceb,_0x17f308);

},!0x1),_0x4bbdfb['addEventListener']('MSPointerUp',function(_0x3df9be){
_0x1b49c2['touchEnd'](_0x3df9be,_0x17f308);

},!0x1);

},'unbind':function(_0x3e2dcf){
this['delayedKeyup'][this['bindings'][_0x3e2dcf]]=!0x0,this['bindings'][_0x3e2dcf]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x1bf6f0){
return this['actions'][_0x1bf6f0];

},'pressed':function(_0x4da059){
return this['presses'][_0x4da059];

},'released':function(_0x507fad){
return!!this['delayedKeyup'][_0x507fad];

},'clearPressed':function(){
for(var _0x1bac28 in this['delayedKeyup'])this['actions'][_0x1bac28]=!0x1,this['locks'][_0x1bac28]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x1e1cd2,_0x11981f){
return this['actions'][_0x11981f]=!0x0,this['presses'][_0x11981f]=!0x0,_0x1e1cd2['stopPropagation'](),_0x1e1cd2['preventDefault'](),!0x1;

},'touchEnd':function(_0x3d78e0,_0xc49b96){
return this['delayedKeyup'][_0xc49b96]=!0x0,_0x3d78e0['stopPropagation'](),_0x3d78e0['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x4d4901,_0x264454,_0x5c58a5,_0x31f4e9,_0x4bc7bb,_0x5e494b,_0x5a1cd3){
ig['system']=new ig['System'](_0x4d4901,_0x5c58a5,_0x31f4e9,_0x4bc7bb,_0x5e494b||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x5a1cd3||ig['Loader'])(_0x264454,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x1a77ed,_0x496b61,_0x1bfe0f){
this['width']=_0x496b61,this['height']=_0x1bfe0f,this['image']=new ig['Image'](_0x1a77ed);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x203529,_0x406892,_0x377554,_0xb93a83){
this['sheet']=_0x203529,this['pivot']={
'x':_0x203529['width']/0x2,'y':_0x203529['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x406892,this['sequence']=_0x377554,this['stop']=!!_0xb93a83,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x4ce284){
this['timer']['set'](this['frameTime']*-_0x4ce284-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1cf1f5=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1cf1f5/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1cf1f5%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0xc334fa,_0x1208e4){
var _0x570293=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0xc334fa>ig['system']['width']||_0x1208e4>ig['system']['height']||(0x0>_0xc334fa+_0x570293||0x0>_0x1208e4+_0x570293)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0xc334fa,_0x1208e4,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0xc334fa+this['pivot']['x']),ig['system']['getDrawPos'](_0x1208e4+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x19f495,_0x45fc1,_0x595f8e){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x19f495,this['pos']['y']=this['last']['y']=_0x45fc1,ig['merge'](this,_0x595f8e);

},'reset':function(_0x25003f,_0x1c3ae4,_0x23d601){
var _0x3aadb4=this['constructor']['prototype'];
this['pos']['x']=_0x25003f,this['pos']['y']=_0x1c3ae4,this['last']['x']=_0x25003f,this['last']['y']=_0x1c3ae4,this['vel']['x']=_0x3aadb4['vel']['x'],this['vel']['y']=_0x3aadb4['vel']['y'],this['accel']['x']=_0x3aadb4['accel']['x'],this['accel']['y']=_0x3aadb4['accel']['y'],this['health']=_0x3aadb4['health'],this['_killed']=_0x3aadb4['_killed'],this['standing']=_0x3aadb4['standing'],this['type']=_0x3aadb4['type'],this['checkAgainst']=_0x3aadb4['checkAgainst'],this['collides']=_0x3aadb4['collides'],ig['merge'](this,_0x23d601);

},'addAnim':function(_0x4dfa6f,_0x4bfd95,_0x3be9ef,_0x18acb4){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4dfa6f+'\x20to.';
return _0x4bfd95=new ig['Animation'](this['animSheet'],_0x4bfd95,_0x3be9ef,_0x18acb4),this['anims'][_0x4dfa6f]=_0x4bfd95,this['currentAnim']||(this['currentAnim']=_0x4bfd95),_0x4bfd95;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x2e117a=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x2e117a),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5dcfbb,_0x3987ad,_0x2933e6,_0x4e9d57){
return _0x3987ad?(_0x5dcfbb+_0x3987ad*ig['system']['tick'])['limit'](-_0x4e9d57,_0x4e9d57):_0x2933e6?(_0x3987ad=_0x2933e6*ig['system']['tick'],0x0<_0x5dcfbb-_0x3987ad?_0x5dcfbb-_0x3987ad:0x0>_0x5dcfbb+_0x3987ad?_0x5dcfbb+_0x3987ad:0x0):_0x5dcfbb['limit'](-_0x4e9d57,_0x4e9d57);

},'handleMovementTrace':function(_0xe63e77){
this['standing']=!0x1,_0xe63e77['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0xe63e77['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0xe63e77['collision']['slope']){
var _0x4773ec=_0xe63e77['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4ab150=this['vel']['x']*_0x4773ec['nx']+this['vel']['y']*_0x4773ec['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4773ec['nx']*_0x4ab150)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4773ec['ny']*_0x4ab150)*this['bounciness'];

}else _0x4ab150=(this['vel']['x']*_0x4773ec['x']+this['vel']['y']*_0x4773ec['y'])/(_0x4773ec['x']*_0x4773ec['x']+_0x4773ec['y']*_0x4773ec['y']),this['vel']['x']=_0x4773ec['x']*_0x4ab150,this['vel']['y']=_0x4773ec['y']*_0x4ab150,_0x4773ec=Math['atan2'](_0x4773ec['x'],_0x4773ec['y']),_0x4773ec>this['slopeStanding']['min']&&_0x4773ec<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0xe63e77['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x23aad2){
this['health']-=_0x23aad2,0x0>=this['health']&&this['kill']();

},'touches':function(_0x2d20f1){
return!(this['pos']['x']>=_0x2d20f1['pos']['x']+_0x2d20f1['size']['x']||this['pos']['x']+this['size']['x']<=_0x2d20f1['pos']['x']||this['pos']['y']>=_0x2d20f1['pos']['y']+_0x2d20f1['size']['y']||this['pos']['y']+this['size']['y']<=_0x2d20f1['pos']['y']);

},'distanceTo':function(_0x3f9396){
var _0x53a418=this['pos']['x']+this['size']['x']/0x2-(_0x3f9396['pos']['x']+_0x3f9396['size']['x']/0x2);
return _0x3f9396=this['pos']['y']+this['size']['y']/0x2-(_0x3f9396['pos']['y']+_0x3f9396['size']['y']/0x2),Math['sqrt'](_0x53a418*_0x53a418+_0x3f9396*_0x3f9396);

},'angleTo':function(_0x4ae7ed){
return Math['atan2'](_0x4ae7ed['pos']['y']+_0x4ae7ed['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4ae7ed['pos']['x']+_0x4ae7ed['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x14a312,_0x313a23){
_0x14a312['checkAgainst']&_0x313a23['type']&&_0x14a312['check'](_0x313a23),_0x313a23['checkAgainst']&_0x14a312['type']&&_0x313a23['check'](_0x14a312),_0x14a312['collides']&&_0x313a23['collides']&&_0x14a312['collides']+_0x313a23['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x14a312,_0x313a23);

},ig['Entity']['solveCollision']=function(_0x1147ac,_0x2e8a0d){
var _0x485cc4=null;
if(_0x1147ac['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2e8a0d['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x485cc4=_0x1147ac;
else{
if(_0x2e8a0d['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1147ac['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x485cc4=_0x2e8a0d;

}_0x1147ac['last']['x']+_0x1147ac['size']['x']>_0x2e8a0d['last']['x']&&_0x1147ac['last']['x']<_0x2e8a0d['last']['x']+_0x2e8a0d['size']['x']?(_0x1147ac['last']['y']<_0x2e8a0d['last']['y']?ig['Entity']['seperateOnYAxis'](_0x1147ac,_0x2e8a0d,_0x485cc4):ig['Entity']['seperateOnYAxis'](_0x2e8a0d,_0x1147ac,_0x485cc4),_0x1147ac['collideWith'](_0x2e8a0d,'y'),_0x2e8a0d['collideWith'](_0x1147ac,'y')):_0x1147ac['last']['y']+_0x1147ac['size']['y']>_0x2e8a0d['last']['y']&&_0x1147ac['last']['y']<_0x2e8a0d['last']['y']+_0x2e8a0d['size']['y']&&(_0x1147ac['last']['x']<_0x2e8a0d['last']['x']?ig['Entity']['seperateOnXAxis'](_0x1147ac,_0x2e8a0d,_0x485cc4):ig['Entity']['seperateOnXAxis'](_0x2e8a0d,_0x1147ac,_0x485cc4),_0x1147ac['collideWith'](_0x2e8a0d,'x'),_0x2e8a0d['collideWith'](_0x1147ac,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x276fa5,_0xb4ecea,_0x3bafd0){
var _0x44ed7d=_0x276fa5['pos']['x']+_0x276fa5['size']['x']-_0xb4ecea['pos']['x'];
_0x3bafd0?(_0x3bafd0['vel']['x']=-_0x3bafd0['vel']['x']*_0x3bafd0['bounciness']+(_0x276fa5===_0x3bafd0?_0xb4ecea:_0x276fa5)['vel']['x'],_0xb4ecea=ig['game']['collisionMap']['trace'](_0x3bafd0['pos']['x'],_0x3bafd0['pos']['y'],_0x3bafd0==_0x276fa5?-_0x44ed7d:_0x44ed7d,0x0,_0x3bafd0['size']['x'],_0x3bafd0['size']['y']),_0x3bafd0['pos']['x']=_0xb4ecea['pos']['x']):(_0x3bafd0=(_0x276fa5['vel']['x']-_0xb4ecea['vel']['x'])/0x2,_0x276fa5['vel']['x']=-_0x3bafd0,_0xb4ecea['vel']['x']=_0x3bafd0,_0x3bafd0=ig['game']['collisionMap']['trace'](_0x276fa5['pos']['x'],_0x276fa5['pos']['y'],-_0x44ed7d/0x2,0x0,_0x276fa5['size']['x'],_0x276fa5['size']['y']),_0x276fa5['pos']['x']=Math['floor'](_0x3bafd0['pos']['x']),_0x276fa5=ig['game']['collisionMap']['trace'](_0xb4ecea['pos']['x'],_0xb4ecea['pos']['y'],_0x44ed7d/0x2,0x0,_0xb4ecea['size']['x'],_0xb4ecea['size']['y']),_0xb4ecea['pos']['x']=Math['ceil'](_0x276fa5['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x39b0b7,_0x3cd23a,_0x1a4384){
var _0x4b8a94=_0x39b0b7['pos']['y']+_0x39b0b7['size']['y']-_0x3cd23a['pos']['y'];
if(_0x1a4384){
_0x3cd23a=_0x39b0b7===_0x1a4384?_0x3cd23a:_0x39b0b7,_0x1a4384['vel']['y']=-_0x1a4384['vel']['y']*_0x1a4384['bounciness']+_0x3cd23a['vel']['y'];
var _0x709ddc=0x0;
_0x1a4384==_0x39b0b7&&Math['abs'](_0x1a4384['vel']['y']-_0x3cd23a['vel']['y'])<_0x1a4384['minBounceVelocity']&&(_0x1a4384['standing']=!0x0,_0x709ddc=_0x3cd23a['vel']['x']*ig['system']['tick']),_0x39b0b7=ig['game']['collisionMap']['trace'](_0x1a4384['pos']['x'],_0x1a4384['pos']['y'],_0x709ddc,_0x1a4384==_0x39b0b7?-_0x4b8a94:_0x4b8a94,_0x1a4384['size']['x'],_0x1a4384['size']['y']),_0x1a4384['pos']['y']=_0x39b0b7['pos']['y'],_0x1a4384['pos']['x']=_0x39b0b7['pos']['x'];

}else ig['game']['gravity']&&(_0x3cd23a['standing']||0x0<_0x39b0b7['vel']['y'])?(_0x1a4384=ig['game']['collisionMap']['trace'](_0x39b0b7['pos']['x'],_0x39b0b7['pos']['y'],0x0,-(_0x39b0b7['pos']['y']+_0x39b0b7['size']['y']-_0x3cd23a['pos']['y']),_0x39b0b7['size']['x'],_0x39b0b7['size']['y']),_0x39b0b7['pos']['y']=_0x1a4384['pos']['y'],0x0<_0x39b0b7['bounciness']&&_0x39b0b7['vel']['y']>_0x39b0b7['minBounceVelocity']?_0x39b0b7['vel']['y']*=-_0x39b0b7['bounciness']:(_0x39b0b7['standing']=!0x0,_0x39b0b7['vel']['y']=0x0)):(_0x1a4384=(_0x39b0b7['vel']['y']-_0x3cd23a['vel']['y'])/0x2,_0x39b0b7['vel']['y']=-_0x1a4384,_0x3cd23a['vel']['y']=_0x1a4384,_0x709ddc=_0x3cd23a['vel']['x']*ig['system']['tick'],_0x1a4384=ig['game']['collisionMap']['trace'](_0x39b0b7['pos']['x'],_0x39b0b7['pos']['y'],_0x709ddc,-_0x4b8a94/0x2,_0x39b0b7['size']['x'],_0x39b0b7['size']['y']),_0x39b0b7['pos']['y']=_0x1a4384['pos']['y'],_0x39b0b7=ig['game']['collisionMap']['trace'](_0x3cd23a['pos']['x'],_0x3cd23a['pos']['y'],0x0,_0x4b8a94/0x2,_0x3cd23a['size']['x'],_0x3cd23a['size']['y']),_0x3cd23a['pos']['y']=_0x39b0b7['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x4b4763,_0x438799){
this['tilesize']=_0x4b4763,this['data']=_0x438799,this['height']=_0x438799['length'],this['width']=_0x438799[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x44bb2b,_0x5bd85b){
var _0x580372=Math['floor'](_0x44bb2b/this['tilesize']),_0x13e3d2=Math['floor'](_0x5bd85b/this['tilesize']);
return 0x0<=_0x580372&&_0x580372<this['width']&&0x0<=_0x13e3d2&&_0x13e3d2<this['height']?this['data'][_0x13e3d2][_0x580372]:0x0;

},'setTile':function(_0x3a95d8,_0x7ec0a4,_0x51ac40){
_0x3a95d8=Math['floor'](_0x3a95d8/this['tilesize']),_0x7ec0a4=Math['floor'](_0x7ec0a4/this['tilesize']),0x0<=_0x3a95d8&&_0x3a95d8<this['width']&&0x0<=_0x7ec0a4&&_0x7ec0a4<this['height']&&(this['data'][_0x7ec0a4][_0x3a95d8]=_0x51ac40);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x13620c,_0x152d97,_0x44e22f){
this['parent'](_0x13620c,_0x152d97),this['tiledef']=_0x44e22f||ig['CollisionMap']['defaultTileDef'];
for(var _0x1dd6c8 in this['tiledef'])_0x1dd6c8|0x0>this['lastSlope']&&(this['lastSlope']=_0x1dd6c8|0x0);

},'trace':function(_0x256a44,_0xd8dec7,_0x35f0ba,_0x3f41c3,_0x416071,_0x383303){
var _0x5a65f8={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x256a44,'y':_0xd8dec7
},'tile':{
'x':0x0,'y':0x0
}
},_0x3ad766=Math['ceil']((Math['max'](Math['abs'](_0x35f0ba),Math['abs'](_0x3f41c3))+0.1)/this['tilesize']);
if(0x1<_0x3ad766){
for(var _0x4341a4=_0x35f0ba/_0x3ad766,_0xcc5321=_0x3f41c3/_0x3ad766,_0x25d7fb=0x0;
_0x25d7fb<_0x3ad766&&(_0x4341a4||_0xcc5321)&&!(this['_traceStep'](_0x5a65f8,_0x256a44,_0xd8dec7,_0x4341a4,_0xcc5321,_0x416071,_0x383303,_0x35f0ba,_0x3f41c3,_0x25d7fb),_0x256a44=_0x5a65f8['pos']['x'],_0xd8dec7=_0x5a65f8['pos']['y'],_0x5a65f8['collision']['x']&&(_0x35f0ba=_0x4341a4=0x0),_0x5a65f8['collision']['y']&&(_0x3f41c3=_0xcc5321=0x0),_0x5a65f8['collision']['slope']);
_0x25d7fb++);

}else this['_traceStep'](_0x5a65f8,_0x256a44,_0xd8dec7,_0x35f0ba,_0x3f41c3,_0x416071,_0x383303,_0x35f0ba,_0x3f41c3,0x0);
return _0x5a65f8;

},'_traceStep':function(_0x295021,_0x3bdd2f,_0x3a17d8,_0x3120be,_0x569d2e,_0x1c5d16,_0x536e8d,_0xe5da43,_0x5bcf94,_0x2c5f8a){
_0x295021['pos']['x']+=_0x3120be,_0x295021['pos']['y']+=_0x569d2e;
var _0x57d353=0x0;
if(_0x3120be){
var _0x4accb6=0x0<_0x3120be?_0x1c5d16:0x0,_0x1b234a=0x0>_0x3120be?this['tilesize']:0x0,_0x57d353=Math['max'](Math['floor'](_0x3a17d8/this['tilesize']),0x0),_0x319f41=Math['min'](Math['ceil']((_0x3a17d8+_0x536e8d)/this['tilesize']),this['height']);
_0x3120be=Math['floor']((_0x295021['pos']['x']+_0x4accb6)/this['tilesize']);
var _0x24a6fc=Math['floor']((_0x3bdd2f+_0x4accb6)/this['tilesize']);
if(0x0<_0x2c5f8a||_0x3120be==_0x24a6fc||0x0>_0x24a6fc||_0x24a6fc>=this['width'])_0x24a6fc=-0x1;
if(0x0<=_0x3120be&&_0x3120be<this['width']){
for(var _0x2ce0f5=_0x57d353;
_0x2ce0f5<_0x319f41&&!(-0x1!=_0x24a6fc&&(_0x57d353=this['data'][_0x2ce0f5][_0x24a6fc],0x1<_0x57d353&&_0x57d353<=this['lastSlope']&&this['_checkTileDef'](_0x295021,_0x57d353,_0x3bdd2f,_0x3a17d8,_0xe5da43,_0x5bcf94,_0x1c5d16,_0x536e8d,_0x24a6fc,_0x2ce0f5)));
_0x2ce0f5++)if(_0x57d353=this['data'][_0x2ce0f5][_0x3120be],0x1==_0x57d353||_0x57d353>this['lastSlope']||0x1<_0x57d353&&this['_checkTileDef'](_0x295021,_0x57d353,_0x3bdd2f,_0x3a17d8,_0xe5da43,_0x5bcf94,_0x1c5d16,_0x536e8d,_0x3120be,_0x2ce0f5)){
if(0x1<_0x57d353&&_0x57d353<=this['lastSlope']&&_0x295021['collision']['slope'])break;
_0x295021['collision']['x']=!0x0,_0x295021['tile']['x']=_0x57d353,_0x3bdd2f=_0x295021['pos']['x']=_0x3120be*this['tilesize']-_0x4accb6+_0x1b234a,_0xe5da43=0x0;
break;

}
}
}if(_0x569d2e){
_0x4accb6=0x0<_0x569d2e?_0x536e8d:0x0,_0x569d2e=0x0>_0x569d2e?this['tilesize']:0x0,_0x57d353=Math['max'](Math['floor'](_0x295021['pos']['x']/this['tilesize']),0x0),_0x1b234a=Math['min'](Math['ceil']((_0x295021['pos']['x']+_0x1c5d16)/this['tilesize']),this['width']),_0x2ce0f5=Math['floor']((_0x295021['pos']['y']+_0x4accb6)/this['tilesize']),_0x319f41=Math['floor']((_0x3a17d8+_0x4accb6)/this['tilesize']);
if(0x0<_0x2c5f8a||_0x2ce0f5==_0x319f41||0x0>_0x319f41||_0x319f41>=this['height'])_0x319f41=-0x1;
if(0x0<=_0x2ce0f5&&_0x2ce0f5<this['height']){
for(_0x3120be=_0x57d353;
_0x3120be<_0x1b234a&&!(-0x1!=_0x319f41&&(_0x57d353=this['data'][_0x319f41][_0x3120be],0x1<_0x57d353&&_0x57d353<=this['lastSlope']&&this['_checkTileDef'](_0x295021,_0x57d353,_0x3bdd2f,_0x3a17d8,_0xe5da43,_0x5bcf94,_0x1c5d16,_0x536e8d,_0x3120be,_0x319f41)));
_0x3120be++)if(_0x57d353=this['data'][_0x2ce0f5][_0x3120be],0x1==_0x57d353||_0x57d353>this['lastSlope']||0x1<_0x57d353&&this['_checkTileDef'](_0x295021,_0x57d353,_0x3bdd2f,_0x3a17d8,_0xe5da43,_0x5bcf94,_0x1c5d16,_0x536e8d,_0x3120be,_0x2ce0f5)){
if(0x1<_0x57d353&&_0x57d353<=this['lastSlope']&&_0x295021['collision']['slope'])break;
_0x295021['collision']['y']=!0x0,_0x295021['tile']['y']=_0x57d353,_0x295021['pos']['y']=_0x2ce0f5*this['tilesize']-_0x4accb6+_0x569d2e;
break;

}
}
}
},'_checkTileDef':function(_0x3d6c4a,_0x1ed61d,_0x108b25,_0x430b51,_0xed57c9,_0x55e85c,_0x3bebdf,_0xbeee93,_0x459c97,_0x13a14c){
var _0x138522=this['tiledef'][_0x1ed61d];
if(!_0x138522)return!0x1;
_0x1ed61d=(_0x138522[0x2]-_0x138522[0x0])*this['tilesize'];
var _0x483738=(_0x138522[0x3]-_0x138522[0x1])*this['tilesize'],_0x472109=_0x138522[0x4];
_0x3bebdf=_0x108b25+_0xed57c9+(0x0>_0x483738?_0x3bebdf:0x0)-(_0x459c97+_0x138522[0x0])*this['tilesize'],_0xbeee93=_0x430b51+_0x55e85c+(0x0<_0x1ed61d?_0xbeee93:0x0)-(_0x13a14c+_0x138522[0x1])*this['tilesize'];
if(0x0<_0x1ed61d*_0xbeee93-_0x483738*_0x3bebdf){
if(0x0>_0xed57c9*-_0x483738+_0x55e85c*_0x1ed61d)return _0x472109;
_0x459c97=Math['sqrt'](_0x1ed61d*_0x1ed61d+_0x483738*_0x483738),_0x13a14c=_0x483738/_0x459c97,_0x459c97=-_0x1ed61d/_0x459c97;
var _0x162489=_0x3bebdf*_0x13a14c+_0xbeee93*_0x459c97,_0x138522=_0x13a14c*_0x162489,_0x162489=_0x459c97*_0x162489;
if(_0x138522*_0x138522+_0x162489*_0x162489>=_0xed57c9*_0xed57c9+_0x55e85c*_0x55e85c)return _0x472109||0.5>_0x1ed61d*(_0xbeee93-_0x55e85c)-_0x483738*(_0x3bebdf-_0xed57c9);
return _0x3d6c4a['pos']['x']=_0x108b25+_0xed57c9-_0x138522,_0x3d6c4a['pos']['y']=_0x430b51+_0x55e85c-_0x162489,_0x3d6c4a['collision']['slope']={
'x':_0x1ed61d,'y':_0x483738,'nx':_0x13a14c,'ny':_0x459c97
},!0x0;

}return!0x1;

}
});
var _0x43577f=0x1/0x3,_0x153aa8=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x153aa8,!0x0],0x6:[0x0,_0x153aa8,0x1,_0x43577f,!0x0],0x7:[0x0,_0x43577f,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x153aa8,0x1,0x1,0x0,!0x0],0x2b:[_0x43577f,0x1,_0x153aa8,0x0,!0x0],0x36:[0x0,0x1,_0x43577f,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x43577f,!0x0],0x1c:[0x0,_0x43577f,0x1,_0x153aa8,!0x0],0x1d:[0x0,_0x153aa8,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x43577f,0x1,!0x0],0x2c:[_0x43577f,0x0,_0x153aa8,0x1,!0x0],0x37:[_0x153aa8,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x43577f,0x0,0x0,!0x0],0x11:[0x1,_0x153aa8,0x0,_0x43577f,!0x0],0x12:[0x1,0x1,0x0,_0x153aa8,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x43577f,0x1,0x0,0x0,!0x0],0x29:[_0x153aa8,0x1,_0x43577f,0x0,!0x0],0x34:[0x1,0x1,_0x153aa8,0x0,!0x0],0x26:[0x1,_0x153aa8,0x0,0x1,!0x0],0x27:[0x1,_0x43577f,0x0,_0x153aa8,!0x0],0x28:[0x1,0x0,0x0,_0x43577f,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x153aa8,0x1,!0x0],0x2a:[_0x153aa8,0x0,_0x43577f,0x1,!0x0],0x35:[_0x43577f,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x2adc58,_0x449f90,_0xfaf98,_0x238d28){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2adc58+_0xfaf98,'y':_0x449f90+_0x238d28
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

},'init':function(_0x403c51,_0x3dd303,_0x2115b1){
this['parent'](_0x403c51,_0x3dd303),this['setTileset'](_0x2115b1);

},'setTileset':function(_0x277d23){
this['tilesetName']=_0x277d23 instanceof ig['Image']?_0x277d23['path']:_0x277d23,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5f0518,_0x2616bc){
this['scroll']['x']=_0x5f0518/this['distance'],this['scroll']['y']=_0x2616bc/this['distance'];

},'preRenderMapToChunks':function(){
var _0x17caa8=this['width']*this['tilesize']*ig['system']['scale'],_0x2f8a70=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x17caa8,_0x2f8a70),this['chunkSize']);
var _0x2fc1a4=Math['ceil'](_0x17caa8/this['chunkSize']),_0x251638=Math['ceil'](_0x2f8a70/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x532d31=0x0;
_0x532d31<_0x251638;
_0x532d31++){
this['preRenderedChunks'][_0x532d31]=[];
for(var _0x44e19a=0x0;
_0x44e19a<_0x2fc1a4;
_0x44e19a++)this['preRenderedChunks'][_0x532d31][_0x44e19a]=this['preRenderChunk'](_0x44e19a,_0x532d31,_0x44e19a==_0x2fc1a4-0x1?_0x17caa8-_0x44e19a*this['chunkSize']:this['chunkSize'],_0x532d31==_0x251638-0x1?_0x2f8a70-_0x532d31*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3e0750,_0x3f820a,_0x36c7d3,_0x72744d){
var _0xb6bfd6=_0x36c7d3/this['tilesize']/ ig['system']['scale']+0x1,_0x39334f=_0x72744d/this['tilesize']/ ig['system']['scale']+0x1,_0x3cf00d=_0x3e0750*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1ef271=_0x3f820a*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3e0750=Math['floor'](_0x3e0750*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x5897ee=Math['floor'](_0x3f820a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x3f820a=ig['$new']('canvas'),_0x3f820a['width']=_0x36c7d3,_0x3f820a['height']=_0x72744d,_0x3f820a['retinaResolutionEnabled']=!0x1,_0x72744d=_0x3f820a['getContext']('2d'),ig['System']['scaleMode'](_0x3f820a,_0x72744d),_0x36c7d3=ig['system']['context'],ig['system']['context']=_0x72744d;
for(_0x72744d=0x0;
_0x72744d<_0xb6bfd6;
_0x72744d++)for(var _0x4aa4ed=0x0;
_0x4aa4ed<_0x39334f;
_0x4aa4ed++)if(_0x72744d+_0x3e0750<this['width']&&_0x4aa4ed+_0x5897ee<this['height']){
var _0xacdb=this['data'][_0x4aa4ed+_0x5897ee][_0x72744d+_0x3e0750];
_0xacdb&&this['tiles']['drawTile'](_0x72744d*this['tilesize']-_0x3cf00d,_0x4aa4ed*this['tilesize']-_0x1ef271,_0xacdb-0x1,this['tilesize']);

}return ig['system']['context']=_0x36c7d3,_0xb6bfd6=new Image(),_0xb6bfd6['src']=_0x3f820a['toDataURL'](),_0xb6bfd6['width']=_0x3f820a['width'],_0xb6bfd6['height']=_0x3f820a['height'],_0xb6bfd6;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x1159e0=ig['system']['getDrawPos'](this['scroll']['x']),_0x2e533c=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1520c5=this['width']*this['tilesize']*ig['system']['scale'],_0x1159e0=(_0x1159e0%_0x1520c5+_0x1520c5)%_0x1520c5,_0x1520c5=this['height']*this['tilesize']*ig['system']['scale'],_0x2e533c=(_0x2e533c%_0x1520c5+_0x1520c5)%_0x1520c5;
var _0x1520c5=Math['max'](Math['floor'](_0x1159e0/this['chunkSize']),0x0),_0x3e2024=Math['max'](Math['floor'](_0x2e533c/this['chunkSize']),0x0),_0x65f589=Math['ceil']((_0x1159e0+ig['system']['realWidth'])/this['chunkSize']),_0x840843=Math['ceil']((_0x2e533c+ig['system']['realHeight'])/this['chunkSize']),_0x41d97a=this['preRenderedChunks'][0x0]['length'],_0x4af772=this['preRenderedChunks']['length'];
this['repeat']||(_0x65f589=Math['min'](_0x65f589,_0x41d97a),_0x840843=Math['min'](_0x840843,_0x4af772));
for(var _0x25c2d3=0x0,_0x131116=_0x3e2024;
_0x131116<_0x840843;
_0x131116++){
for(var _0x40f80d=0x0,_0x245971=_0x1520c5;
_0x245971<_0x65f589;
_0x245971++){
var _0x24d854=this['preRenderedChunks'][_0x131116%_0x4af772][_0x245971%_0x41d97a],_0x5e45e7=-_0x1159e0+_0x245971*this['chunkSize']-_0x40f80d,_0x5952e9=-_0x2e533c+_0x131116*this['chunkSize']-_0x25c2d3;
ig['system']['context']['drawImage'](_0x24d854,_0x5e45e7,_0x5952e9),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x5e45e7,_0x5952e9,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x24d854['width']<this['chunkSize']&&_0x5e45e7+_0x24d854['width']<ig['system']['realWidth']&&(_0x40f80d+=this['chunkSize']-_0x24d854['width'],_0x131116==_0x3e2024&&_0x65f589++);

}this['repeat']&&_0x24d854['height']<this['chunkSize']&&_0x5952e9+_0x24d854['height']<ig['system']['realHeight']&&(_0x25c2d3+=this['chunkSize']-_0x24d854['height'],_0x840843++);

}
},'drawTiled':function(){
for(var _0x4ab3e=0x0,_0x6f3fed=null,_0x230123=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x286ee=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x439c31=this['scroll']['x']%this['tilesize'],_0x29fb27=this['scroll']['y']%this['tilesize'],_0x2730ff=-_0x439c31-this['tilesize'],_0x439c31=ig['system']['width']+this['tilesize']-_0x439c31,_0x32e7a5=ig['system']['height']+this['tilesize']-_0x29fb27,_0x2d4be0=-0x1,_0x29fb27=-_0x29fb27-this['tilesize'];
_0x29fb27<_0x32e7a5;
_0x2d4be0++,_0x29fb27+=this['tilesize']){
var _0x5466d9=_0x2d4be0+_0x286ee;
if(_0x5466d9>=this['height']||0x0>_0x5466d9){
if(!this['repeat'])continue;
_0x5466d9=(_0x5466d9%this['height']+this['height'])%this['height'];

}for(var _0x52ebee=-0x1,_0x440062=_0x2730ff;
_0x440062<_0x439c31;
_0x52ebee++,_0x440062+=this['tilesize']){
_0x4ab3e=_0x52ebee+_0x230123;
if(_0x4ab3e>=this['width']||0x0>_0x4ab3e){
if(!this['repeat'])continue;
_0x4ab3e=(_0x4ab3e%this['width']+this['width'])%this['width'];

}if(_0x4ab3e=this['data'][_0x5466d9][_0x4ab3e])(_0x6f3fed=this['anims'][_0x4ab3e-0x1])?_0x6f3fed['draw'](_0x440062,_0x29fb27):this['tiles']['drawTile'](_0x440062,_0x29fb27,_0x4ab3e-0x1,this['tilesize']);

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

},'loadLevel':function(_0x564909){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x308fea=0x0;
_0x308fea<_0x564909['entities']['length'];
_0x308fea++){
var _0x1fbe07=_0x564909['entities'][_0x308fea];
this['spawnEntity'](_0x1fbe07['type'],_0x1fbe07['x'],_0x1fbe07['y'],_0x1fbe07['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x308fea=0x0;
_0x308fea<_0x564909['layer']['length'];
_0x308fea++)if(_0x1fbe07=_0x564909['layer'][_0x308fea],'collision'==_0x1fbe07['name'])this['collisionMap']=new ig['CollisionMap'](_0x1fbe07['tilesize'],_0x1fbe07['data']);
else{
var _0x15f9c4=new ig['BackgroundMap'](_0x1fbe07['tilesize'],_0x1fbe07['data'],_0x1fbe07['tilesetName']);
_0x15f9c4['anims']=this['backgroundAnims'][_0x1fbe07['tilesetName']]||{

},_0x15f9c4['repeat']=_0x1fbe07['repeat'],_0x15f9c4['distance']=_0x1fbe07['distance'],_0x15f9c4['foreground']=!!_0x1fbe07['foreground'],_0x15f9c4['preRender']=!!_0x1fbe07['preRender'],_0x15f9c4['name']=_0x1fbe07['name'],this['backgroundMaps']['push'](_0x15f9c4);

}for(_0x308fea=0x0;
_0x308fea<this['entities']['length'];
_0x308fea++)this['entities'][_0x308fea]['ready']();

},'loadLevelDeferred':function(_0x2bfbb8){
this['_levelToLoad']=_0x2bfbb8;

},'getMapByName':function(_0x176523){
if('collision'==_0x176523)return this['collisionMap'];
for(var _0x6d9200=0x0;
_0x6d9200<this['backgroundMaps']['length'];
_0x6d9200++)if(this['backgroundMaps'][_0x6d9200]['name']==_0x176523)return this['backgroundMaps'][_0x6d9200];
return null;

},'getEntityByName':function(_0x15a18b){
return this['namedEntities'][_0x15a18b];

},'getEntitiesByType':function(_0x219c68){
_0x219c68='string'===typeof _0x219c68?ig['global'][_0x219c68]:_0x219c68;
for(var _0x58e915=[],_0x4e8c43=0x0;
_0x4e8c43<this['entities']['length'];
_0x4e8c43++){
var _0x50e20d=this['entities'][_0x4e8c43];
_0x50e20d instanceof _0x219c68&&!_0x50e20d['_killed']&&_0x58e915['push'](_0x50e20d);

}return _0x58e915;

},'spawnEntity':function(_0x540ae3,_0x56329e,_0x53948d,_0x4322cf){
var _0x163754='string'===typeof _0x540ae3?ig['global'][_0x540ae3]:_0x540ae3;
if(!_0x163754)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x540ae3;
return _0x540ae3=new _0x163754(_0x56329e,_0x53948d,_0x4322cf||{

}),this['entities']['push'](_0x540ae3),_0x540ae3['name']&&(this['namedEntities'][_0x540ae3['name']]=_0x540ae3),_0x540ae3;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x37c6a7){
_0x37c6a7['name']&&delete this['namedEntities'][_0x37c6a7['name']],_0x37c6a7['_killed']=!0x0,_0x37c6a7['type']=ig['Entity']['TYPE']['NONE'],_0x37c6a7['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x37c6a7['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x37c6a7);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x4448dd=0x0;
_0x4448dd<this['_deferredKill']['length'];
_0x4448dd++)this['_deferredKill'][_0x4448dd]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4448dd]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x19a56b in this['backgroundAnims']){
var _0x4448dd=this['backgroundAnims'][_0x19a56b],_0x3ff43b;
for(_0x3ff43b in _0x4448dd)_0x4448dd[_0x3ff43b]['update']();

}
},'updateEntities':function(){
for(var _0x526f55=0x0;
_0x526f55<this['entities']['length'];
_0x526f55++){
var _0x2a80d2=this['entities'][_0x526f55];
_0x2a80d2['_killed']||_0x2a80d2['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x1e0278;
for(_0x1e0278=0x0;
_0x1e0278<this['backgroundMaps']['length'];
_0x1e0278++){
var _0x5458c1=this['backgroundMaps'][_0x1e0278];
if(_0x5458c1['foreground'])break;
_0x5458c1['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x5458c1['draw']();

}this['drawEntities']();
for(_0x1e0278;
_0x1e0278<this['backgroundMaps']['length'];
_0x1e0278++)_0x5458c1=this['backgroundMaps'][_0x1e0278],_0x5458c1['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x5458c1['draw']();

},'drawEntities':function(){
for(var _0x5d5d44=0x0;
_0x5d5d44<this['entities']['length'];
_0x5d5d44++)this['entities'][_0x5d5d44]['draw']();

},'checkEntities':function(){
for(var _0x4f97c1={

},_0x29e577=0x0;
_0x29e577<this['entities']['length'];
_0x29e577++){
var _0x137055=this['entities'][_0x29e577];
if(!(_0x137055['type']==ig['Entity']['TYPE']['NONE']&&_0x137055['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x137055['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x71dacd={

},_0x3d3227=Math['floor'](_0x137055['pos']['y']/this['cellSize']),_0xd9e288=Math['floor']((_0x137055['pos']['x']+_0x137055['size']['x'])/this['cellSize'])+0x1,_0x43ca93=Math['floor']((_0x137055['pos']['y']+_0x137055['size']['y'])/this['cellSize'])+0x1,_0x367583=Math['floor'](_0x137055['pos']['x']/this['cellSize']);
_0x367583<_0xd9e288;
_0x367583++)for(var _0x5a0867=_0x3d3227;
_0x5a0867<_0x43ca93;
_0x5a0867++)if(_0x4f97c1[_0x367583]){
if(_0x4f97c1[_0x367583][_0x5a0867]){
for(var _0xa04353=_0x4f97c1[_0x367583][_0x5a0867],_0xca371=0x0;
_0xca371<_0xa04353['length'];
_0xca371++)_0x137055['touches'](_0xa04353[_0xca371])&&!_0x71dacd[_0xa04353[_0xca371]['id']]&&(_0x71dacd[_0xa04353[_0xca371]['id']]=!0x0,ig['Entity']['checkPair'](_0x137055,_0xa04353[_0xca371]));
_0xa04353['push'](_0x137055);

}else _0x4f97c1[_0x367583][_0x5a0867]=[_0x137055];

}else _0x4f97c1[_0x367583]={

},_0x4f97c1[_0x367583][_0x5a0867]=[_0x137055];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x2546d1,_0x29c243){
return _0x2546d1['zIndex']-_0x29c243['zIndex'];

},'POS_X':function(_0x2566cb,_0x55e3b3){
return _0x2566cb['pos']['x']+_0x2566cb['size']['x']-(_0x55e3b3['pos']['x']+_0x55e3b3['size']['x']);

},'POS_Y':function(_0x232d49,_0x11b2f8){
return _0x232d49['pos']['y']+_0x232d49['size']['y']-(_0x11b2f8['pos']['y']+_0x11b2f8['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x49c4d0=0x1,_0x435e69={

};
window['ig']['setAnimation']=function(_0x437d0f,_0x3dc391){
var _0x125749=_0x49c4d0++;
_0x435e69[_0x125749]=!0x0;
var _0x232908=0x3e8/0x3c,_0x40dee0=0x3c,_0x23b94b=0x0,_0x385496=0x0,_0x30554a=0x0,_0x5583f0=0x0,_0x42ff22=function(){
_0x435e69[_0x125749]&&(timestamp=Date['now'](),_0x385496=_0x23b94b,_0x23b94b=timestamp,_0x5583f0=_0x23b94b-_0x385496,_0x40dee0=0.8*_0x40dee0+0.2*(0x3e8/_0x5583f0),0x3c<_0x40dee0&&0x3f<=_0x40dee0?(_0x30554a=Math['min'](Math['max'](0x2*_0x232908+_0x385496-timestamp,0x0),_0x232908),setTimeout(function(){
window['requestAnimationFrame'](_0x42ff22,_0x3dc391);

},_0x30554a),_0x437d0f(timestamp)):(window['requestAnimationFrame'](_0x42ff22,_0x3dc391),_0x437d0f()));

};
return window['requestAnimationFrame'](_0x42ff22,_0x3dc391),_0x125749;

},window['ig']['clearAnimation']=function(_0x3d2a88){
delete _0x435e69[_0x3d2a88];

};

}else window['ig']['setAnimation']=function(_0x3d040b){
return window['setInterval'](_0x3d040b,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x139019){
window['clearInterval'](_0x139019);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x45e3c9=Date['now'](),_0x224c96=(_0x45e3c9-ig['Timer']['_last'])/0x3e8;
0x0>_0x224c96&&(_0x224c96=0x0),ig['Timer']['time']+=Math['min'](_0x224c96,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x45e3c9;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x5b7174,_0x372eb5){
_0x372eb5['imageSmoothingEnabled']=_0x372eb5['msImageSmoothingEnabled']=_0x372eb5['mozImageSmoothingEnabled']=_0x372eb5['oImageSmoothingEnabled']=!0x1,_0x5b7174['style']['imageRendering']='-moz-crisp-edges',_0x5b7174['style']['imageRendering']='-o-crisp-edges',_0x5b7174['style']['imageRendering']='-webkit-optimize-contrast',_0x5b7174['style']['imageRendering']='crisp-edges',_0x5b7174['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x297617,_0x5a9a9d){
_0x5a9a9d['imageSmoothingEnabled']=_0x5a9a9d['msImageSmoothingEnabled']=_0x5a9a9d['oImageSmoothingEnabled']=!0x0,_0x297617['style']['imageRendering']='',_0x297617['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x2653e8=!0x1;
try{
_0x2653e8=window['self']!==window['top'],!0x1===_0x2653e8&&(_0x2653e8=0x0<window['frames']['length']);

}catch(_0xbafa6c){
_0x2653e8=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x4fdbb9){
var _0x39a5af=_0x4fdbb9['target']['tagName'];
if(!('INPUT'==_0x39a5af||'TEXTAREA'==_0x39a5af)){
if(_0x39a5af='keydown'==_0x4fdbb9['type']?_0x4fdbb9['keyCode']:0x2==_0x4fdbb9['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2653e8&&0x0>_0x39a5af&&window['focus'](),('touchstart'==_0x4fdbb9['type']||'mousedown'==_0x4fdbb9['type'])&&this['mousemove'](_0x4fdbb9),_0x39a5af=this['bindings'][_0x39a5af])this['actions'][_0x39a5af]=!0x0,this['locks'][_0x39a5af]||(this['presses'][_0x39a5af]=!0x0,this['locks'][_0x39a5af]=!0x0),_0x4fdbb9['stopPropagation'](),_0x4fdbb9['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x1f0fcb){
this['parent'](_0x1f0fcb);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x20f1c7){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0xe1fceb){
this['parent'](_0xe1fceb);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3c4521){

}
},'clearState':function(_0x4f9a4a){
this['actions'][_0x4f9a4a]=!0x1;

},'clearAllState':function(){
for(var _0x10c3cd in this['actions'])this['clearState'](_0x10c3cd);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x29968f,_0x2314e5){
this['x']=_0x29968f||0x0,this['y']=_0x2314e5||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x59c9b5){
return typeof _0x59c9b5===this['valType']&&(this['y']=_0x59c9b5),this['y'];

},'col':function(_0x45c106){
return typeof _0x45c106===this['valType']&&(this['x']=_0x45c106),this['x'];

},'add':function(_0x2a72c7){
return _0x2a72c7 instanceof Vector2?(this['x']+=_0x2a72c7['x'],this['y']+=_0x2a72c7['y']):(this['x']+=_0x2a72c7,this['y']+=_0x2a72c7),this;

},'sub':function(_0x2f6ec0){
return _0x2f6ec0 instanceof Vector2?(this['x']-=_0x2f6ec0['x'],this['y']-=_0x2f6ec0['y']):(this['x']-=_0x2f6ec0,this['y']-=_0x2f6ec0),this;

},'mul':function(_0x212b6c){
return _0x212b6c instanceof Vector2?(this['x']*=_0x212b6c['x'],this['y']*=_0x212b6c['y']):(this['x']*=_0x212b6c,this['y']*=_0x212b6c),this;

},'div':function(_0x28b22e){
return _0x28b22e instanceof Vector2?(0x0!=_0x28b22e['x']&&(this['x']/=_0x28b22e['x']),0x0!=_0x28b22e['y']&&(this['y']/=_0x28b22e['y'])):0x0!=_0x28b22e&&(this['x']/=_0x28b22e,this['y']/=_0x28b22e),this;

},'equals':function(_0x44bdd6){
return this['x']==_0x44bdd6['x']&&this['y']==_0x44bdd6['y'];

},'dot':function(_0x54156d){
return this['x']*_0x54156d['x']+this['y']*_0x54156d['y'];

},'cross':function(_0x54571b){
return this['x']*_0x54571b['y']-this['y']*_0x54571b['x'];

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

},'angleTo':function(_0x4df471){
return Math['acos'](this['dot'](_0x4df471)/(this['length']()*_0x4df471['length']()));

},'toArray':function(_0x1fbc24){
return[this['x'],this['y']]['slice'](0x0,_0x1fbc24||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x3d8686,_0x566ae9){
return this['x']=_0x3d8686,this['y']=_0x566ae9,this;

},'unit':function(){
var _0x6e6a94=this['length']();
if(0x0<_0x6e6a94)return new Vector2(this['x']/_0x6e6a94,this['y']/_0x6e6a94);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x406b22=this['x'];
return this['x']=-this['y'],this['y']=_0x406b22,this;

},'turnLeft':function(){
var _0x5f31e9=this['x'];
return this['x']=this['y'],this['y']=-_0x5f31e9,this;

},'rotate':function(_0x456387){
var _0x1a9f29=this['clone']();
return this['x']=_0x1a9f29['x']*Math['cos'](_0x456387)-_0x1a9f29['y']*Math['sin'](_0x456387),this['y']=_0x1a9f29['x']*Math['sin'](_0x456387)+_0x1a9f29['y']*Math['cos'](_0x456387),this;

}
},Vector2['negative']=function(_0x4ddfcd){
return new Vector2(-_0x4ddfcd['x'],-_0x4ddfcd['y']);

},Vector2['add']=function(_0x33a422,_0x5d7aaf){
return _0x5d7aaf instanceof Vector2?new Vector2(_0x33a422['x']+_0x5d7aaf['x'],_0x33a422['y']+_0x5d7aaf['y']):new Vector2(_0x33a422['x']+v,_0x33a422['y']+v);

},Vector2['subtract']=function(_0x575a9c,_0x4581e6){
return _0x4581e6 instanceof Vector2?new Vector2(_0x575a9c['x']-_0x4581e6['x'],_0x575a9c['y']-_0x4581e6['y']):new Vector2(_0x575a9c['x']-v,_0x575a9c['y']-v);

},Vector2['multiply']=function(_0x5d2544,_0x52272e){
return _0x52272e instanceof Vector2?new Vector2(_0x5d2544['x']*_0x52272e['x'],_0x5d2544['y']*_0x52272e['y']):new Vector2(_0x5d2544['x']*v,_0x5d2544['y']*v);

},Vector2['divide']=function(_0x2444e1,_0x534f39){
return _0x534f39 instanceof Vector2?new Vector2(_0x2444e1['x']/_0x534f39['x'],_0x2444e1['y']/_0x534f39['y']):new Vector2(_0x2444e1['x']/v,_0x2444e1['y']/v);

},Vector2['equals']=function(_0x1f2328,_0x1f2f3c){
return _0x1f2328['x']==_0x1f2f3c['x']&&_0x1f2328['y']==_0x1f2f3c['y'];

},Vector2['dot']=function(_0x53243c,_0x5ead07){
return _0x53243c['x']*_0x5ead07['x']+_0x53243c['y']*_0x5ead07['y'];

},Vector2['cross']=function(_0x3fa820,_0x57787b){
return _0x3fa820['x']*_0x57787b['y']-_0x3fa820['y']*_0x57787b['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3037fa,_0x492e37,_0x20386e,_0x12f824){
this['r']=_0x3037fa||0x0,this['g']=_0x492e37||0x0,this['b']=_0x20386e||0x0,this['a']=_0x12f824||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1e7d21=this['r']['toString'](0x10),_0x35ac4f=this['g']['toString'](0x10),_0x130bda=this['b']['toString'](0x10);
0x2>_0x1e7d21['length'];
)_0x1e7d21='0'+_0x1e7d21;
for(;
0x2>_0x35ac4f['length'];
)_0x35ac4f='0'+_0x35ac4f;
for(;
0x2>_0x130bda['length'];
)_0x130bda='0'+_0x130bda;
return'#'+_0x1e7d21+_0x35ac4f+_0x130bda;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'title','source':'media/fonts/goldin-regular'
},{
'name':'text','source':'media/fonts/helvetica-rounded-bold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x1f9cb6=document['createElement']('style');
_0x1f9cb6['type']='text/css';
for(var _0x544279='',_0x59bcfc=0x0;
_0x59bcfc<this['fonts']['length'];
_0x59bcfc++)var _0x34c239=this['fonts'][_0x59bcfc],_0x544279=_0x544279+('@font-face\x20{
font-family:\x20\x27'+_0x34c239['name']+'\x27;
src:\x20url(\x27'+_0x34c239['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x34c239['source']+'.ttf\x27)\x20format(\x27truetype\x27);

}');
_0x1f9cb6['appendChild'](document['createTextNode'](_0x544279)),document['head']['appendChild'](_0x1f9cb6);

}
},'isValid':function(){
for(var _0x4e994a=0x0;
_0x4e994a<this['fonts']['length'];
_0x4e994a++)if(!this['_isValidName'](this['fonts'][_0x4e994a]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x41370f){
return-0x1==_0x41370f['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x56aa0c,_0x480365){
this['onload']=_0x56aa0c,this['onerror']=_0x480365;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x33087c=[],_0x2a5bd6=0x0;
_0x2a5bd6<this['fontInfo']['fonts']['length'];
_0x2a5bd6++){
var _0x85353f=new FontFaceObserver(this['fontInfo']['fonts'][_0x2a5bd6]['name']);
_0x33087c['push'](_0x85353f['load']());

}Promise['all'](_0x33087c)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x15ae74,_0x1b09bd,_0x33b14c,_0x179f45){
if(this['JQUERYAVAILABLE'])_0x15ae74['on'](_0x1b09bd,_0x33b14c);
else _0x15ae74['addEventListener'](_0x1b09bd,_0x33b14c,_0x179f45);

},'create':function(_0x23e208){
return this['JQUERYAVAILABLE']?$('<'+_0x23e208+'>'):ig['$new'](_0x23e208);

},'getElementByClass':function(_0x1761d3){
return this['JQUERYAVAILABLE']?$('.'+_0x1761d3):document['getElementsByClassName'](_0x1761d3);

},'getElementById':function(_0x54eca5){
return this['JQUERYAVAILABLE']?0x0<$(_0x54eca5)['length']?$(_0x54eca5):null:ig['$'](_0x54eca5);

},'appendChild':function(_0x3ff4bc,_0x120912){
this['JQUERYAVAILABLE']?_0x3ff4bc['append'](_0x120912):_0x3ff4bc['appendChild'](_0x120912);

},'appendToBody':function(_0x2b443e){
this['JQUERYAVAILABLE']?$('body')['append'](_0x2b443e):document['body']['appendChild'](_0x2b443e);

},'appendToHead':function(_0x84a968){
this['JQUERYAVAILABLE']?$('head')['append'](_0x84a968):document['head']['appendChild'](_0x84a968);

},'removeChild':function(_0x27aa29,_0x1b0599){
this['JQUERYAVAILABLE']?_0x27aa29['remove'](_0x1b0599):_0x27aa29['removeChild'](_0x1b0599);

},'removeFromBody':function(_0xeeb83d){
this['JQUERYAVAILABLE']?$(_0xeeb83d)['remove']():document['body']['removeChild'](_0xeeb83d);

},'removeFromHead':function(_0x3eab70){
this['JQUERYAVAILABLE']?$(_0x3eab70)['remove']():document['head']['removeChild'](_0x3eab70);

},'text':function(_0xafcc7,_0x388d7c){
this['JQUERYAVAILABLE']?_0xafcc7['text'](_0x388d7c):_0xafcc7['innerText']=_0x388d7c;

},'val':function(_0xb1a6,_0x14ea4e){
this['JQUERYAVAILABLE']?_0xb1a6['val'](_0x14ea4e):_0xb1a6['value']=_0x14ea4e;

},'getVal':function(_0x468981){
return this['JQUERYAVAILABLE']?_0x468981['val']():_0x468981['value'];

},'getAttr':function(_0x172c14,_0x5dd8f8){
return this['JQUERYAVAILABLE']?_0x172c14['attr'](_0x5dd8f8):_0x172c14['getAttribute'](_0x5dd8f8);

},'getText':function(_0x321922){
return this['JQUERYAVAILABLE']?_0x321922['text']():_0x321922['innerText'];

},'html':function(_0x58e464,_0x3d8993){
this['JQUERYAVAILABLE']?_0x58e464['html'](_0x3d8993):_0x58e464['innerHTML']=_0x3d8993;

},'resize':function(_0x3f9c21,_0x254cdd,_0x3eb567){
if(this['JQUERYAVAILABLE'])_0x3f9c21['width'](_0x254cdd['toFixed'](0x2)),_0x3f9c21['height'](_0x3eb567['toFixed'](0x2));
else{
var _0x25d4b2=_0x3f9c21['style']['visibility'];
_0x254cdd='width:'+_0x254cdd['toFixed'](0x2)+'px;
\x20height:'+_0x3eb567['toFixed'](0x2)+'px;
',this['attr'](_0x3f9c21,'style',_0x254cdd),_0x3f9c21['style']['visibility']=_0x25d4b2;

}
},'resizeOffsetLeft':function(_0x58775b,_0x296f40,_0x3a3b20,_0x133c6d){
if(this['JQUERYAVAILABLE'])_0x58775b['width'](_0x296f40['toFixed'](0x2)),_0x58775b['height'](_0x3a3b20['toFixed'](0x2)),_0x58775b['css']('left',_0x133c6d);
else{
var _0x282a20=_0x58775b['style']['visibility'];
_0x296f40='width:'+_0x296f40['toFixed'](0x2)+'px;
\x20height:'+_0x3a3b20['toFixed'](0x2)+'px;
\x20left:\x20'+_0x133c6d['toFixed'](0x2)+'px;
',this['attr'](_0x58775b,'style',_0x296f40),_0x58775b['style']['visibility']=_0x282a20;

}
},'resizeOffset':function(_0x2d5fa2,_0x25d814,_0x260a9b,_0x486746,_0x17e6fd){
if(this['JQUERYAVAILABLE'])_0x2d5fa2['width'](_0x25d814['toFixed'](0x2)),_0x2d5fa2['height'](_0x260a9b['toFixed'](0x2)),_0x2d5fa2['css']('left',_0x486746),_0x2d5fa2['css']('top',_0x17e6fd);
else{
var _0x2e68c5=_0x2d5fa2['style']['visibility'];
_0x25d814='width:'+_0x25d814['toFixed'](0x2)+'px;
\x20height:'+_0x260a9b['toFixed'](0x2)+'px;
\x20left:\x20'+_0x486746['toFixed'](0x2)+'px;
\x20top:\x20'+_0x17e6fd['toFixed'](0x2)+'px;
',this['attr'](_0x2d5fa2,'style',_0x25d814),_0x2d5fa2['style']['visibility']=_0x2e68c5;

}
},'css':function(_0x591a32,_0x55ed8d){
if(this['JQUERYAVAILABLE'])_0x591a32['css'](_0x55ed8d);
else{
var _0x59d370='',_0x3a110f;
for(_0x3a110f in _0x55ed8d)_0x59d370+=_0x3a110f+':'+_0x55ed8d[_0x3a110f]+';
';
this['attr'](_0x591a32,'style',_0x59d370);

}
},'getOffsets':function(_0x1f27dc){
return this['JQUERYAVAILABLE']?(_0x1f27dc=_0x1f27dc['offset'](),{
'left':_0x1f27dc['left'],'top':_0x1f27dc['top']
}):{
'left':_0x1f27dc['offsetLeft'],'top':_0x1f27dc['offsetTop']
};

},'attr':function(_0x329758,_0xdf5da8,_0x45cc89){
if('undefined'===typeof _0x45cc89)return this['JQUERYAVAILABLE']?_0x329758['attr'](_0xdf5da8):_0x329758['getAttribute'](_0xdf5da8);
this['JQUERYAVAILABLE']?_0x329758['attr'](_0xdf5da8,_0x45cc89):_0x329758['setAttribute'](_0xdf5da8,_0x45cc89);

},'show':function(_0x3e5ee1){
_0x3e5ee1&&'undefined'!==typeof _0x3e5ee1&&(this['JQUERYAVAILABLE']?(_0x3e5ee1['show'](),_0x3e5ee1['css']('visibility','visible')):_0x3e5ee1&&(_0x3e5ee1['style']?_0x3e5ee1['style']['visibility']='visible':_0x3e5ee1[0x0]&&(_0x3e5ee1[0x0]['style']['visibility']='visible')));

},'hide':function(_0x5cc585){
_0x5cc585&&'undefined'!==typeof _0x5cc585&&(this['JQUERYAVAILABLE']?(_0x5cc585['hide'](),_0x5cc585['css']('visibility','hidden')):_0x5cc585&&(_0x5cc585['style']?_0x5cc585['style']['visibility']='hidden':_0x5cc585[0x0]&&(_0x5cc585[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x34ed66){
for(var _0x3d23f8=window['location']['search']['substring'](0x1)['split']('&'),_0x239337=0x0;
_0x239337<_0x3d23f8['length'];
_0x239337++){
var _0x3e270a=_0x3d23f8[_0x239337]['match'](/([^=]+?)=(.+)/);
if(_0x3e270a&&decodeURIComponent(_0x3e270a[0x1])==_0x34ed66)return decodeURIComponent(_0x3e270a[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x4af139=this['getQueryVariable']('device');
if(_0x4af139)switch(_0x4af139){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x55ddbd=this['getQueryVariable']('force-rotate');
if(_0x55ddbd)switch(_0x55ddbd){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x582234,_0x4f44a9){
this['JQUERYAVAILABLE']?_0x582234['css']('zIndex',_0x4f44a9):_0x582234&&(_0x582234['style']?_0x582234['style']['zIndex']=_0x4f44a9:_0x582234[0x0]&&(_0x582234[0x0]['style']['zIndex']=_0x4f44a9));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x4b0,0x258)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x4b0,0x258)
},'windowSize':new Vector2(window['innerWidth'],window['innerHeight']),'scaleRatioMultiplier':new Vector2(0x1,0x1),'sizeRatio':new Vector2(0x1,0x1),'scale':0x1,'domHandler':null,'dynamicClickableEntityDivs':{

},'coreDivsToResize':['#canvas','#play'],'adsToResize':{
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
},'init':function(_0x406598){
this['domHandler']=_0x406598;
if('undefined'===typeof _0x406598)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x3da6a6=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x3da6a6['x'],this['mobile']['actualSize']['y']/_0x3da6a6['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0xf44857=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0xf44857=_0xf44857['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x3da6a6['x']*_0xf44857,this['mobile']['actualSize']['y']=_0x3da6a6['y']*_0xf44857,this['scaleRatioMultiplier']['x']=_0xf44857,this['scaleRatioMultiplier']['y']=_0xf44857;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x3da6a6=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x3da6a6['x'],this['desktop']['actualSize']['y']/_0x3da6a6['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0xf44857=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0xf44857=_0xf44857['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x3da6a6['x']*_0xf44857,this['desktop']['actualSize']['y']=_0x3da6a6['y']*_0xf44857,this['scaleRatioMultiplier']['x']=_0xf44857,this['scaleRatioMultiplier']['y']=_0xf44857);

},'resizeLayers':function(){
for(var _0x4e44a9=0x0;
_0x4e44a9<this['coreDivsToResize']['length'];
_0x4e44a9++){
var _0x11011e=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4e44a9]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x1d1b50=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x38e18f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x1d1b50&&(_0x1d1b50=0x0),0x0>_0x38e18f&&(_0x38e18f=0x0),ig['domHandler']['resizeOffset'](_0x11011e,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x1d1b50,_0x38e18f);
var _0x3bfc6b=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x11011e,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3bfc6b=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x1d1b50=Math['min'](_0x3bfc6b['x'],_0x3bfc6b['y']),_0x3bfc6b=this['mobile']['actualResolution']['y']*_0x1d1b50,_0x4b9e4f=this['mobile']['actualResolution']['x']*_0x1d1b50,_0x1d1b50=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3bfc6b/0x2),_0x38e18f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4b9e4f/0x2);
0x0>_0x1d1b50&&(_0x1d1b50=0x0),0x0>_0x38e18f&&(_0x38e18f=0x0),ig['domHandler']['resizeOffset'](_0x11011e,Math['floor'](_0x3bfc6b),Math['floor'](_0x4b9e4f),_0x1d1b50,_0x38e18f);

}
}
}else ig['domHandler']['resize'](_0x11011e,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x11011e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x1d1b50=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x38e18f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x1d1b50&&(_0x1d1b50=0x0),0x0>_0x38e18f&&(_0x38e18f=0x0),ig['domHandler']['resizeOffset'](_0x11011e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x1d1b50,_0x38e18f));

}for(var _0x816d42 in this['adsToResize'])_0x4e44a9=ig['domHandler']['getElementById']('#'+_0x816d42),_0x11011e=ig['domHandler']['getElementById']('#'+_0x816d42+'-Box'),_0x3bfc6b=(window['innerWidth']-this['adsToResize'][_0x816d42]['box-width'])/0x2+'px',_0x1d1b50=(window['innerHeight']-this['adsToResize'][_0x816d42]['box-height'])/0x2+'px',_0x4e44a9&&ig['domHandler']['css'](_0x4e44a9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x11011e&&ig['domHandler']['css'](_0x11011e,{
'left':_0x3bfc6b,'top':_0x1d1b50
});
_0x4e44a9=ig['domHandler']['getElementById']('#canvas'),_0x11011e=ig['domHandler']['getOffsets'](_0x4e44a9),_0x4e44a9=_0x11011e['left'],_0x11011e=_0x11011e['top'],_0x3bfc6b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x816d42 in this['dynamicClickableEntityDivs'])_0x1d1b50=ig['domHandler']['getElementById']('#'+_0x816d42),ig['domHandler']['css'](_0x1d1b50,{
'float':'left','position':'absolute','left':Math['floor'](_0x4e44a9+this['dynamicClickableEntityDivs'][_0x816d42]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x11011e+this['dynamicClickableEntityDivs'][_0x816d42]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x816d42]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x816d42]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x816d42]['font-size']&&ig['domHandler']['css'](_0x1d1b50,{
'font-size':this['dynamicClickableEntityDivs'][_0x816d42]['font-size']*_0x3bfc6b+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...'),this['resize'](),ig['ua']['mobile']&&this['resizeAds']();

},'resizeAds':function(){
for(var _0x2a794a in this['adsToResize']){
var _0x57fddc=ig['domHandler']['getElementById']('#'+_0x2a794a),_0x3fff1f=ig['domHandler']['getElementById']('#'+_0x2a794a+'-Box'),_0x112c17=(window['innerWidth']-this['adsToResize'][_0x2a794a]['box-width'])/0x2+'px',_0x6916ba=(window['innerHeight']-this['adsToResize'][_0x2a794a]['box-height'])/0x2+'px';
_0x57fddc&&ig['domHandler']['css'](_0x57fddc,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3fff1f&&ig['domHandler']['css'](_0x3fff1f,{
'left':_0x112c17,'top':_0x6916ba
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x24aead){
return _0x24aead['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x194bea){
return _0x194bea['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x374ef8){
return _0x374ef8['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x2246ee){
window['scrollTo'](0x0,0x1),_0x2246ee['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x3bca96=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x3be40c='ontouchstart'in document['documentElement'];
if(_0x3bca96&&_0x3be40c){
var _0x313a19=_0x3bca96=!0x1,_0xdd2511=0x0,_0x31075e=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x3bca96=!0x0);

}catch(_0x12baff){

}try{
if(_0x3bca96)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x280a4a){

}_0x3bca96=document['head']||document['body'],_0x3be40c=document['createElement']('style'),_0x3be40c['type']='text/css',_0x3be40c['styleSheet']?_0x3be40c['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x3be40c['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x3bca96['appendChild'](_0x3be40c);
try{
addEventListener('test',null,{
get 'passive'(){
_0x313a19=!0x0;

}
});

}catch(_0x2f87be){

}document['addEventListener']('touchstart',function(_0x15beaf){
0x1===_0x15beaf['touches']['length']&&(_0xdd2511=_0x15beaf['touches'][0x0]['clientY'],_0x31075e=0x0===window['pageYOffset']);

},!!_0x313a19&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x50e80f){
var _0xc8fc72;
if(_0xc8fc72=_0x31075e){
_0x31075e=!0x1,_0xc8fc72=_0x50e80f['touches'][0x0]['clientY'];
var _0x5d5b38=_0xc8fc72-_0xdd2511;
_0xc8fc72=(_0xdd2511=_0xc8fc72,0x0<_0x5d5b38);

}if(_0xc8fc72)return _0x50e80f['preventDefault']();

},!!_0x313a19&&{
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
},'run':function(_0x41b726,_0x538978){
if(this['apiAvailable'][_0x41b726])this['apiAvailable'][_0x41b726](_0x538978);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x145745){
this['debug']&&console['log']('play\x20sound\x20',_0x145745);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x664e08){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x664e08?this['stayMuteFlag']=!0x0:_0x664e08&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x25b799){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x25b799?this['stayMuteFlag']=!0x1:_0x25b799&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x51ad3b,_0x55e3f2){
this['parent'](_0x51ad3b,_0x55e3f2);
for(var _0x12b29f in _0x51ad3b)this['soundList'][_0x12b29f]=_0x12b29f,ig['music']['add'](_0x51ad3b[_0x12b29f]['path']+'.*',_0x12b29f);
_0x55e3f2&&_0x55e3f2['loop']&&(ig['music']['loop']=_0x55e3f2['loop']);

},'play':function(_0x13729b){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x13729b?ig['music']['play'](_0x13729b):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x190bd8){
console['log']('impactmusic:',_0x190bd8),ig['music']['volume']=0x0>_0x190bd8?0x0:isNaN(_0x190bd8)?0x1:0x1<_0x190bd8?0x1:_0x190bd8;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5e8dd2){
this['parent'](_0x5e8dd2),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x51ab38){
this['parent'](_0x51ab38),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1b03ab,_0x976188){
this['parent'](_0x1b03ab,_0x976188);
for(var _0x4c4c94 in _0x1b03ab){
var _0x16c40f=new ig['Sound'](_0x1b03ab[_0x4c4c94]['path']+'.*');
this['soundList'][_0x4c4c94]=_0x16c40f;

}
},'play':function(_0x3d52fb){
this['stayMuteFlag']||('object'===typeof _0x3d52fb?(console['log'](_0x3d52fb+'\x20exists'),_0x3d52fb['play']()):'string'===typeof _0x3d52fb&&this['soundList'][_0x3d52fb]['play']());

},'stop':function(_0x1dc5cd){
this['parent'](_0x1dc5cd),_0x1dc5cd['stop']();

},'volume':function(_0x318644){
ig['soundManager']['volume']=0x0>_0x318644?0x0:isNaN(_0x318644)?0x1:0x1<_0x318644?0x1:_0x318644;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x583272){
this['parent'](_0x583272),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3fd788){
this['parent'](_0x3fd788),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x1ba434,_0x597996){
this['parent'](_0x1ba434,_0x597996);
for(var _0x41920f in _0x1ba434){
var _0x421e52=_0x1ba434[_0x41920f]['path'],_0x421e52=new Howl({
'src':[_0x421e52+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x421e52+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x41920f]=_0x421e52;

}
},'play':function(_0x550329){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x550329?_0x550329['play']():'string'===typeof _0x550329&&this['soundList'][_0x550329]['play']());

},'stop':function(_0x9df1aa){
this['parent'](_0x9df1aa),'object'===typeof _0x9df1aa?_0x9df1aa['stop']():'string'===typeof _0x9df1aa&&this['soundList'][_0x9df1aa]['stop']();

},'volume':function(_0x55b519){
for(var _0x11b9e6 in this['soundList']){
if(0x0>_0x55b519){
this['soundList'][_0x11b9e6]['volume'](0x0);
break;

}isNaN(_0x55b519)?this['soundList'][_0x11b9e6]['volume'](0x1):0x1<_0x55b519?this['soundList'][_0x11b9e6]['volume'](0x1):this['soundList'][_0x11b9e6]['volume'](_0x55b519);

}
},'getVolume':function(){
for(var _0x30049d in this['soundList'])return this['soundList'][_0x30049d]['volume']();

},'mute':function(_0x1a64df){
this['parent'](_0x1a64df),Howler['mute'](!0x0);

},'unmute':function(_0x26b6cd){
this['parent'](_0x26b6cd),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4fe719,_0x3e14d3){
this['parent'](_0x4fe719,_0x3e14d3);
for(var _0x34a2d2 in _0x4fe719){
var _0xc9ebc9=_0x4fe719[_0x34a2d2]['path'],_0xc9ebc9=new Howl({
'src':[_0xc9ebc9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xc9ebc9+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x34a2d2]=_0xc9ebc9;

}
},'play':function(_0x14c726){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x14c726)this['bgmPlaying']=!0x0,_0x14c726['play']();
else{
if('string'===typeof _0x14c726)this['bgmPlaying']=!0x0,this['soundList'][_0x14c726]['play']();
else for(var _0x247fdb in this['soundList']){
this['soundList'][_0x247fdb]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0xea6e03){
this['parent'](_0xea6e03);
if(this['bgmPlaying']){
for(var _0x3dcf87 in this['soundList'])this['soundList'][_0x3dcf87]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xe2a25){
console['log']('howler',_0xe2a25);
for(var _0x5ecd45 in this['soundList']){
if(0x0>_0xe2a25){
this['soundList'][_0x5ecd45]['volume'](0x0);
break;

}isNaN(_0xe2a25)?this['soundList'][_0x5ecd45]['volume'](0x1):0x1<_0xe2a25?this['soundList'][_0x5ecd45]['volume'](0x1):this['soundList'][_0x5ecd45]['volume'](_0xe2a25);

}
},'getVolume':function(){
for(var _0x23c0b6 in this['soundList'])return this['soundList'][_0x23c0b6]['volume']();

},'mute':function(_0x1d6e97){
this['parent'](_0x1d6e97),Howler['mute'](!0x0);

},'unmute':function(_0x5ce2fc){
this['parent'](_0x5ce2fc),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x44f9eb,_0x28b2a6){
this['parent'](_0x44f9eb,_0x28b2a6);
for(var _0x43210b in _0x44f9eb){
this['soundList'][_0x43210b]=_0x43210b;
var _0x4e8dae=_0x44f9eb[_0x43210b]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x4e8dae+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4e8dae+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x44f9eb[_0x43210b]['startMp3'],'end':_0x44f9eb[_0x43210b]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x406ca5){
console['log']('jukebox:',_0x406ca5),0x0>=_0x406ca5?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x406ca5)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x406ca5?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x406ca5);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x3a0425){
this['parent'](_0x3a0425),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1bb5a6){
this['parent'](_0x1bb5a6),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x278452){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1746bd){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x49b6e2){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x278452));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x278452,this['initWebAudio'](_0x278452));

},'initWebAudio':function(_0x4a7eed){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2d0cea='start',_0xd7da27='stop',_0x452ad8=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x452ad8['start']&&(_0x2d0cea='noteOn'),this['webaudio']['compatibility']['start']=_0x2d0cea,'function'!==typeof _0x452ad8['stop']&&(_0xd7da27='noteOff'),this['webaudio']['compatibility']['stop']=_0xd7da27;
for(var _0xce979c in _0x4a7eed){
this['soundList'][_0xce979c]=_0xce979c;
var _0xd7da27=_0x4a7eed[_0xce979c]['path'],_0x2d0cea=_0xd7da27+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x387b42=_0xd7da27+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x387b42=_0x2d0cea):(_0xd7da27=navigator['userAgent']['toLowerCase'](),-0x1!=_0xd7da27['indexOf']('safari')&&-0x1>=_0xd7da27['indexOf']('chrome')&&(_0x387b42=_0x2d0cea),_0xd7da27['indexOf']('win64')&&(_0x387b42=_0x2d0cea));
var _0x248413=new XMLHttpRequest();
_0x248413['open']('GET',_0x387b42,!0x0),_0x248413['responseType']='arraybuffer',_0x248413['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x248413['response'],function(_0x1a03ec){
this['webaudio']['buffer']=_0x1a03ec,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x387b42+'\x22.');

});

}['bind'](this),_0x248413['send']();
if(0x4==_0x248413['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x13fb75){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4a7eed));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x3a7b55=function(){
var _0x28009b=webaudio['context'],_0xe1fed3=_0x28009b['createBuffer'](0x1,0x1,0x5622),_0x218d23=_0x28009b['createBufferSource']();
_0x218d23['buffer']=_0xe1fed3,_0x218d23['connect'](_0x28009b['destination']),'undefined'===typeof _0x218d23['start']?_0x218d23['noteOn'](0x0):_0x218d23['start'](0x0),setTimeout(function(){
(_0x218d23['playbackState']===_0x218d23['PLAYING_STATE']||_0x218d23['playbackState']===_0x218d23['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x3a7b55,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x3a7b55,!0x1);

}
},'initHTML5Audio':function(_0x72c802){
if(this['useHTML5Audio']&&this['audio']){
var _0x4344d1=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x4344d1['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4344d1['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4344d1['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4344d1['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4344d1['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4344d1['canPlayType']('audio/x-m4a;
')||_0x4344d1['canPlayType']('audio/m4a;
')||_0x4344d1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4344d1['canPlayType']('audio/x-mp4;
')||_0x4344d1['canPlayType']('audio/mp4;
')||_0x4344d1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4344d1['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x4a1c21 in _0x72c802){
this['soundList'][_0x4a1c21]=_0x4a1c21;
var _0x4416b4=_0x72c802[_0x4a1c21]['path'],_0x4344d1=_0x4416b4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4416b4=_0x4416b4+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x494900=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x494900=_0x4344d1:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x494900=_0x4416b4);
if(_0x494900){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x494900=_0x4416b4):(_0x72c802=navigator['userAgent']['toLowerCase'](),-0x1!=_0x72c802['indexOf']('safari')&&-0x1>=_0x72c802['indexOf']('chrome')&&(_0x494900=_0x4416b4)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x494900,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x494900,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x132e6a=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x132e6a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x132e6a,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x47080b,_0x325272){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x325272&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4f67b7='start',_0x436418='stop',_0x5a7cd1=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5a7cd1['start']&&(_0x4f67b7='noteOn'),this['webaudio']['compatibility']['start']=_0x4f67b7,'function'!==typeof _0x5a7cd1['stop']&&(_0x436418='noteOff'),this['webaudio']['compatibility']['stop']=_0x436418,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x5abb4a){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x47080b||isNaN(_0x47080b))_0x47080b=0x0,this['pausedTime']&&(_0x47080b=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x47080b,this['webaudio']['buffer']['duration']-_0x47080b),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x47080b));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x47080b);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x409e44=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x47080b)&&(_0x47080b=0x0,this['pausedTime']&&(_0x47080b=this['pausedTime'])),_0x4f67b7=this['_duration']-_0x47080b,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x4fc9ff=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x4fc9ff;

}this['play']();

}['bind'](this),0x3e8*_0x4f67b7+this['playDelay']),0x4===_0x409e44['readyState']||!_0x409e44['readyState']&&navigator['isCocoonJS'])_0x409e44['readyState']=0x4,_0x409e44['currentTime']=_0x47080b,_0x409e44['muted']=this['muteFlag']||_0x409e44['muted'],_0x409e44['volume']=this['_volume'],setTimeout(function(){
_0x409e44['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x2c6961=function(){
typeof('function'==this['play'])&&(this['play'](),_0x409e44['removeEventListener']('canplaythrough',_0x2c6961,!0x1));

}['bind'](this);
_0x409e44['addEventListener']('canplaythrough',_0x2c6961,!0x1);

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
var _0x12e106=this['audio'];
0x4==_0x12e106['readyState']&&(this['pausedTime']=_0x12e106['currentTime'],_0x12e106['currentTime']=0x0,_0x12e106['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x268837){
if(isNaN(_0x268837)||null==_0x268837)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x268837,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2b1f49){
this['parent'](_0x2b1f49),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x214b60){
this['parent'](_0x214b60),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'star':{
'path':'media/audio/play/star'
},'point':{
'path':'media/audio/play/point'
},'rejected':{
'path':'media/audio/play/rejected'
},'touch':{
'path':'media/audio/play/touch'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'staticSound':{
'path':'media/audio/play/static'
}
},'bgm':{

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

},'muteSFX':function(_0x1e2ca0){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x1e2ca0);

},'muteBGM':function(_0xebfcf2){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xebfcf2);

},'unmuteSFX':function(_0x3349d0){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3349d0);

},'unmuteBGM':function(_0x164373){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x164373);

},'muteAll':function(_0x54a50d){
this['muteSFX'](_0x54a50d),this['muteBGM'](_0x54a50d);

},'unmuteAll':function(_0x32d4a6){
this['unlockWebAudio'](),this['unmuteSFX'](_0x32d4a6),this['unmuteBGM'](_0x32d4a6);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1f2cbd;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x1daf84=this['bgmPlayer']['jukeboxPlayer'];
if(_0x1daf84){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1f2cbd=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x512e92=0.1;
ig['ua']['mobile']&&(_0x512e92=0.115,ig['ua']['android']&&(_0x512e92=0.45,_0x1f2cbd&&(_0x512e92=0.3))),_0x1daf84['settings']['spritemap']['music']&&(_0x1f2cbd=_0x1daf84['settings']['spritemap']['music']['end']-_0x512e92,_0x1daf84['getCurrentTime']()>=_0x1f2cbd&&(_0x1f2cbd=_0x1daf84['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x1daf84['play'](_0x1f2cbd,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x512e92)):_0x1daf84['setCurrentTime'](_0x1f2cbd)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1f2cbd=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x512e92=0.1,ig['ua']['mobile']&&(_0x512e92=0.115,ig['ua']['android']&&(_0x512e92=0.45,_0x1f2cbd&&(_0x512e92=0.3))),_0x1daf84=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x1daf84=0.05),ig['music']['currentTrack']&&(_0x1f2cbd=ig['music']['currentTrack']['duration']-_0x512e92,ig['music']['currentTrack']['currentTime']>=_0x1f2cbd&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x1daf84,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x512e92)):ig['music']['currentTrack']['currentTime']=_0x1daf84)));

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
var _0x4c71e6=null;
return this['browserPrefixes']['forEach'](function(_0x4ad763){
if(this['getHiddenPropertyName'](_0x4ad763)in document)return _0x4c71e6=_0x4ad763;

}['bind'](this)),_0x4c71e6;

},'getHiddenPropertyName':function(_0x321c9e){
return _0x321c9e?_0x321c9e+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x205ade){
return(_0x205ade?_0x205ade:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x1dc905){
return _0x1dc905?_0x1dc905+'VisibilityState':'visibilityState';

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

},'focus':function(_0x57671b){
window['focus']&&_0x57671b&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x2372be){
if(!this['hasView']()||'pause'===_0x2372be['type']||'pageHide'===_0x2372be['type']||'blur'===_0x2372be['type']||'focusout'===_0x2372be['type']){
if('blur'===_0x2372be['type']||'focusout'===_0x2372be['type']){
var _0x257b74=_0x2372be['path']||_0x2372be['composedPath']&&_0x2372be['composedPath']();
if(_0x257b74&&0x2<_0x257b74['length']||_0x2372be['srcElement']&&('INPUT'===_0x2372be['srcElement']['tagName']||'TEXTAREA'===_0x2372be['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x2372be);

}if('focus'===_0x2372be['type']||'focusin'===_0x2372be['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2372be);

},'startDelayedEventHandler':function(_0x3f4beb){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x3df126){
this['handleDelayedEvent'](_0x3df126);

}['bind'](this,_0x3f4beb),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3f4beb):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x46e742){
this['handleDelayedEvent'](_0x46e742);

}['bind'](this,_0x3f4beb),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3f4beb):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0xf68dd2){
this['handleDelayedEvent'](_0xf68dd2);

}['bind'](this,_0x3f4beb),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x3f4beb);

},'onChange':function(_0x273446){
this['startDelayedEventHandler'](_0x273446);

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

},'isSet':function(_0x1f0711){
return null!==this['get'](_0x1f0711);

},'initUnset':function(_0xa3f4b4,_0x4cf658){
null===this['get'](_0xa3f4b4)&&this['set'](_0xa3f4b4,_0x4cf658);

},'get':function(_0x612ae0){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x612ae0));

}catch(_0x427336){
return window['localStorage']['getItem'](_0x612ae0);

}
},'getInt':function(_0x4f4b3d){
return~~this['get'](_0x4f4b3d);

},'getFloat':function(_0x245fa3){
return parseFloat(this['get'](_0x245fa3));

},'getBool':function(_0xb1578f){
return!!this['get'](_0xb1578f);

},'key':function(_0x34ac2c){
return this['isCapable']()?window['localStorage']['key'](_0x34ac2c):null;

},'set':function(_0x251c64,_0x232717){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x251c64,JSON['stringify'](_0x232717));

}catch(_0x36f9ec){
console['log'](_0x36f9ec);

}
},'setHighest':function(_0x178a82,_0x8328b7){
_0x8328b7>this['getFloat'](_0x178a82)&&this['set'](_0x178a82,_0x8328b7);

},'remove':function(_0x15fb46){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x15fb46);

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
for(var _0x3700dc in this['bindings']){
this[_0x3700dc]=_0x3700dc;
for(var _0x593a8=0x0;
_0x593a8<this['bindings'][_0x3700dc]['length'];
_0x593a8++)ig['input']['bind'](this['bindings'][_0x3700dc][_0x593a8],_0x3700dc);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x4f870c=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x4f870c/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x4f870c/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x33900c in this['bindings']){
this[_0x33900c]=_0x33900c;
for(var _0x25fde5=0x0;
_0x25fde5<this['bindings'][_0x33900c]['length'];
_0x25fde5++)ig['input']['bind'](this['bindings'][_0x33900c][_0x25fde5],_0x33900c);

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
var _0x30c689=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x30c689&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x30c689;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3c1d2c){
return'object'==typeof _0x3c1d2c?_0x3c1d2c['pressed']:0x1==_0x3c1d2c;

},'buttonDown':function(_0x45396f){
if(_0x45396f=this['bindings'][_0x45396f])this['states'][_0x45396f]=!0x0,this['downLocks'][_0x45396f]||(this['presses'][_0x45396f]=!0x0,this['downLocks'][_0x45396f]=!0x0);

},'buttonUp':function(_0x126602){
if((_0x126602=this['bindings'][_0x126602])&&this['downLocks'][_0x126602]&&!this['upLocks'][_0x126602])this['states'][_0x126602]=!0x1,this['releases'][_0x126602]=!0x0,this['upLocks'][_0x126602]=!0x0;

},'clearPressed':function(){
for(var _0x4f49d3 in this['releases'])this['states'][_0x4f49d3]=!0x1,this['downLocks'][_0x4f49d3]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x5551d7,_0x19f356){
this['bindings'][_0x5551d7]=_0x19f356;

},'unbind':function(_0x1a178c){
this['releases'][this['bindings'][_0x1a178c]]=!0x0,this['bindings'][_0x1a178c]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x134d0a){
return this['states'][_0x134d0a];

},'pressed':function(_0x48fdd0){
return this['presses'][_0x48fdd0];

},'released':function(_0x1b0a7d){
return this['releases'][_0x1b0a7d];

},'clamp':function(_0x429f64,_0x499b6b,_0x7ab68a){
return _0x429f64<_0x499b6b?_0x499b6b:_0x429f64>_0x7ab68a?_0x7ab68a:_0x429f64;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x201713 in this['bindings']){
for(var _0x2b630d=!0x1,_0x4c7fca=0x0;
_0x4c7fca<this['list']['length'];
_0x4c7fca++){
var _0x4d1fa0=this['list'][_0x4c7fca];
if(_0x4d1fa0&&_0x4d1fa0['buttons']&&this['buttonPressed'](_0x4d1fa0['buttons'][_0x201713])){
_0x2b630d=!0x0;
break;

}
}_0x2b630d?this['buttonDown'](_0x201713):this['buttonUp'](_0x201713);

}for(_0x4c7fca=0x0;
_0x4c7fca<this['list']['length'];
_0x4c7fca++)if((_0x4d1fa0=this['list'][_0x4c7fca])&&_0x4d1fa0['axes']){
_0x201713=_0x4d1fa0['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x2b630d=_0x4d1fa0['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x3872f7=_0x4d1fa0['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4d1fa0=_0x4d1fa0['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x201713)?0x0:_0x201713,this['leftStick']['y']+=isNaN(_0x2b630d)?0x0:_0x2b630d,this['rightStick']['x']+=isNaN(_0x3872f7)?0x0:_0x3872f7,this['rightStick']['y']+=isNaN(_0x4d1fa0)?0x0:_0x4d1fa0;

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
for(var _0x2dfec4 in this['bindings'])for(var _0x5c0834=0x0;
_0x5c0834<this['bindings'][_0x2dfec4]['length'];
_0x5c0834++)ig['gamepadInput']['bind'](this['bindings'][_0x2dfec4][_0x5c0834],_0x2dfec4);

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
for(var _0x29944e=[],_0x54b2f4=0x0;
_0x54b2f4<ig['multitouchInput']['touches']['length'];
_0x54b2f4++){
var _0x225519=ig['multitouchInput']['touches'][_0x54b2f4];
_0x29944e['push']({
'x':_0x225519['x'],'y':_0x225519['y']
});

}return _0x29944e;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x5de2d4){
if(ig['ua']['touchDevice']){
var _0x443fc6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3c8038=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x443fc6=ig['system']['scale']*(_0x443fc6/ ig['system']['realWidth']),_0x3c8038=ig['system']['scale']*(_0x3c8038/ ig['system']['realHeight']);
if(_0x5de2d4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x5de2d4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x21c12e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x21c12e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1137c9=0x0;
_0x1137c9<_0x5de2d4['touches']['length'];
_0x1137c9++){
var _0x41e50d=_0x5de2d4['touches'][_0x1137c9];
_0x41e50d&&this['touches']['push']({
'x':(_0x41e50d['clientX']-_0x21c12e['left'])/_0x443fc6,'y':(_0x41e50d['clientY']-_0x21c12e['top'])/_0x3c8038
});

}
}else this['windowMove'](_0x5de2d4);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x132458){

}
},'touchdown':function(_0x2d4ecf){
var _0x342c40=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2f4473=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x342c40=ig['system']['scale']*(_0x342c40/ ig['system']['realWidth']),_0x2f4473=ig['system']['scale']*(_0x2f4473/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2d4ecf);
else{
if(ig['ua']['touchDevice']&&_0x2d4ecf['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2d4ecf['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5e31af={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5e31af=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x16e548=0x0;
_0x16e548<_0x2d4ecf['touches']['length'];
_0x16e548++){
var _0x5c63c1=_0x2d4ecf['touches'][_0x16e548];
_0x5c63c1&&this['touches']['push']({
'x':(_0x5c63c1['clientX']-_0x5e31af['left'])/_0x342c40,'y':(_0x5c63c1['clientY']-_0x5e31af['top'])/_0x2f4473
});

}
}
}
},'touchup':function(_0x422230){
var _0xc9e419=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0xc9e419=ig['system']['scale']*(_0xc9e419/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x422230);
else{
this['lastEventUp']=_0x422230;
var _0x502cad={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x502cad=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x422230=(_0x422230['changedTouches'][0x0]['clientX']-_0x502cad['left'])/_0xc9e419;
for(_0xc9e419=0x0;
_0xc9e419<this['touches']['length'];
_0xc9e419++)this['touches'][_0xc9e419]['x']>=_0x422230-0x28&&this['touches'][_0xc9e419]['x']<=_0x422230+0x28&&this['touches']['splice'](_0xc9e419,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x146517){

}
},'windowKeyDown':function(_0x4745ce){
var _0x3c10ab=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x7c795f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3c10ab=ig['system']['scale']*(_0x3c10ab/ ig['system']['realWidth']),_0x7c795f=ig['system']['scale']*(_0x7c795f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3f2590={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f2590=ig['system']['canvas']['getBoundingClientRect']()),_0x4745ce=_0x4745ce['changedTouches']?_0x4745ce['changedTouches']:[_0x4745ce];
for(var _0x189bfd=0x0;
_0x189bfd<_0x4745ce['length'];
++_0x189bfd){
for(var _0x6e5818=_0x4745ce[_0x189bfd],_0x7721a1='undefined'!=typeof _0x6e5818['identifier']?_0x6e5818['identifier']:'undefined'!=typeof _0x6e5818['pointerId']?_0x6e5818['pointerId']:0x1,_0x162f74=(_0x6e5818['clientX']-_0x3f2590['left'])/_0x3c10ab,_0x6e5818=(_0x6e5818['clientY']-_0x3f2590['top'])/_0x7c795f,_0x48d4a9=0x0;
_0x48d4a9<this['touches']['length'];
++_0x48d4a9)this['touches'][_0x48d4a9]['identifier']==_0x7721a1&&this['touches']['splice'](_0x48d4a9,0x1);
this['touches']['push']({
'x':_0x162f74,'y':_0x6e5818,'identifier':_0x7721a1
});

}for(_0x3c10ab=0x0;
_0x3c10ab<this['touches']['length'];
_0x3c10ab++);

}
},'windowKeyUp':function(_0x367c28){
_0x367c28='undefined'!=typeof _0x367c28['identifier']?_0x367c28['identifier']:'undefined'!=typeof _0x367c28['pointerId']?_0x367c28['pointerId']:0x1;
for(var _0x11dd61=0x0;
_0x11dd61<this['touches']['length'];
++_0x11dd61)this['touches'][_0x11dd61]['identifier']==_0x367c28&&this['touches']['splice'](_0x11dd61,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x47091b){

}
},'windowMove':function(_0x21bbff){
var _0x2ce7ee=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1dcda3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2ce7ee=ig['system']['scale']*(_0x2ce7ee/ ig['system']['realWidth']),_0x1dcda3=ig['system']['scale']*(_0x1dcda3/ ig['system']['realHeight']),_0x220008={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x220008=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x3c858d='undefined'!=typeof _0x21bbff['identifier']?_0x21bbff['identifier']:'undefined'!=typeof _0x21bbff['pointerId']?_0x21bbff['pointerId']:0x1,_0x187800=0x0;
_0x187800<this['touches']['length'];
++_0x187800)if(this['touches'][_0x187800]['identifier']==_0x3c858d){
var _0x2e98e0=(_0x21bbff['clientY']-_0x220008['top'])/_0x1dcda3;
this['touches'][_0x187800]['x']=(_0x21bbff['clientX']-_0x220008['left'])/_0x2ce7ee,this['touches'][_0x187800]['y']=_0x2e98e0;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5ad3cf){

}
},'clear':function(){
for(var _0x31db39=0x0;
_0x31db39<this['released']['length'];
++_0x31db39)this['released'][_0x31db39]&&(this['released']['splice'](_0x31db39,0x1),_0x31db39--);

},'pollMultitouch':function(_0x7bc304){
!this['multitouchCapable']&&0x1<_0x7bc304&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0xc58f7d,_0x24078a){
for(var _0x58ac41=0x0;
_0x58ac41<_0x24078a['length'];
_0x58ac41++)for(var _0x1db83f=0x0;
_0x1db83f<_0xc58f7d['length'];
_0x1db83f++)_0xc58f7d[_0x1db83f]['identifier']===_0x24078a[_0x58ac41]['identifier']&&(_0xc58f7d['splice'](_0x1db83f,0x1),_0x1db83f--);

},'updateSizeProperties':function(){
var _0x2291cd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x655107=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x2291cd/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x655107/ ig['system']['realHeight']);

},'upgrade':function(_0x56ce8a,_0x5a4c77,_0xa876a4){
var _0x130d27={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x130d27=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x299c94=(_0xa876a4['clientX']-_0x130d27['left'])/this['scaleX'],_0x130d27=(_0xa876a4['clientY']-_0x130d27['top'])/this['scaleY'],_0x4f72fc=0x0;
_0x4f72fc<_0x56ce8a['length'];
_0x4f72fc++)if(void 0x0!==typeof _0x56ce8a[_0x4f72fc]['identifier']&&void 0x0!==typeof _0xa876a4['identifier']&&_0xa876a4['identifier']===_0x56ce8a[_0x4f72fc]['identifier']){
_0x56ce8a['splice'](_0x4f72fc,0x1),_0x5a4c77['push']({
'identifier':_0xa876a4['identifier'],'x':_0x299c94,'y':_0x130d27
});
break;

}
},'updateArray':function(_0xb25911,_0x5a1b36){
var _0x2957e7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2957e7=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2650af=(_0x5a1b36['clientX']-_0x2957e7['left'])/this['scaleX'],_0x2957e7=(_0x5a1b36['clientY']-_0x2957e7['top'])/this['scaleY'],_0x589821=0x0;
_0x589821<_0xb25911['length'];
_0x589821++)if(void 0x0!==typeof _0xb25911[_0x589821]['identifier']&&void 0x0!==typeof _0x5a1b36['identifier']&&_0x5a1b36['identifier']===_0xb25911[_0x589821]['identifier']){
_0xb25911[_0x589821]['x']=_0x2650af,_0xb25911[_0x589821]['y']=_0x2957e7;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x5b8901,_0x4419ea){
null===this['get'](_0x5b8901)&&this['set'](_0x5b8901,_0x4419ea);

},'set':function(_0x4b26e4,_0x5cceaa){
this['tempData'][_0x4b26e4]=JSON['stringify'](_0x5cceaa);

},'setHighest':function(_0x2a7c15,_0x19d9c2){
_0x19d9c2>this['getFloat'](_0x2a7c15)&&this['set'](_0x2a7c15,_0x19d9c2);

},'get':function(_0x2dfe78){
return'undefined'==typeof this['tempData'][_0x2dfe78]?null:JSON['parse'](this['tempData'][_0x2dfe78]);

},'getInt':function(_0x1c8df5){
return~~this['get'](_0x1c8df5);

},'getFloat':function(_0x593dea){
return parseFloat(this['get'](_0x593dea));

},'getBool':function(_0x232519){
return!!this['get'](_0x232519);

},'isSet':function(_0x4acaa7){
return null!==this['get'](_0x4acaa7);

},'remove':function(_0xbfd741){
delete this['tempData'][_0xbfd741];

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

}catch(_0x1c5341){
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

},'press':function(_0x292eb6){
return ig['input']['pressed'](_0x292eb6)||this['gamepad']&&this['gamepad']['press'](_0x292eb6)?!0x0:!0x1;

},'held':function(_0x16c234){
return ig['input']['state'](_0x16c234)||this['gamepad']&&this['gamepad']['state'](_0x16c234)?!0x0:!0x1;

},'release':function(_0x2721f7){
return ig['input']['released'](_0x2721f7)||this['gamepad']&&this['gamepad']['released'](_0x2721f7)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x138105,_0x4d0a33,_0x1e3094,_0x24d976,_0x35ea8f){
return _0x138105['x']>_0x4d0a33+_0x24d976||_0x138105['x']<_0x4d0a33||_0x138105['y']>_0x1e3094+_0x35ea8f||_0x138105['y']<_0x1e3094?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x273be1){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x50ba0f){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x50ba0f):null;

},'storageGet':function(_0x37b526){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x37b526):null;

},'storageSet':function(_0x4415b1,_0x10ebb9){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x4415b1,_0x10ebb9):null;

},'assert':function(_0x3cd3ea,_0xe6fc73,_0x329913){
if(_0xe6fc73!==_0x329913)throw'actualValue:'+_0xe6fc73+'\x20not\x20equal\x20to\x20testValue:'+_0x329913+'\x20at\x20'+_0x3cd3ea;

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
var _0x8a1933=this['storage']['get'](this['storageName']);
if(null===_0x8a1933||'undefined'===typeof _0x8a1933)_0x8a1933=this['initData']();
for(var _0x231236 in _0x8a1933)this['sessionData'][_0x231236]=_0x8a1933[_0x231236];
this['storage']['set'](this['storageName'],_0x8a1933);

},ig['Game']['prototype']['saveAll']=function(){
var _0x27529c=this['storage']['get'](this['storageName']),_0x3f76cd;
for(_0x3f76cd in _0x27529c)_0x27529c[_0x3f76cd]=this['sessionData'][_0x3f76cd];
this['storage']['set'](this['storageName'],_0x27529c);

},ig['Game']['prototype']['load']=function(_0x50e266){
return this['storage']['get'](this['storageName'])[_0x50e266];

},ig['Game']['prototype']['save']=function(_0x16ae76,_0x4307d0){
var _0x37ac4e=this['storage']['get'](this['storageName']);
_0x37ac4e[_0x16ae76]=_0x4307d0,this['storage']['set'](this['storageName'],_0x37ac4e);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bgColor':'#191f29','title':new ig['Image']('media/graphics/sprites/ui/title.png'),'bar0':new ig['Image']('media/graphics/sprites/ui/loading-bar-empty.png'),'bar1':new ig['Image']('media/graphics/sprites/ui/loading-bar-fill.png'),'init':function(_0x35615c,_0xc3cd9){
this['parent'](_0x35615c,_0xc3cd9),ig['loader']=this;
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x4ed68e){

}ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,this['draw'](),setTimeout(function(){
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame),ig['loader']=null;

}):(ig['system']['setGame'](MyGame),ig['loader']=null);

}['bind'](this),0x258);

},'tapToStartDiv':function(_0xd20c1f){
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

}catch(_0x4f484b){
console['log'](_0x4f484b);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0xd20c1f&&_0xd20c1f();

});

}
},'drawCheck':0x0,'draw':function(){
var _0x44207b=ig['system']['context'];
_0x44207b['fillStyle']=this['bgColor'],_0x44207b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++;
if(this['bar0']['loaded']&&this['bar1']['loaded']){
var _0x44207b=(ig['system']['width']-this['bar0']['width'])/0x2,_0x293d1d=0.65*ig['system']['height'],_0x353f93=this['_drawStatus']*this['bar1']['width'],_0xcbeb7a=this['bar1']['height'];
this['bar0']['draw'](_0x44207b,_0x293d1d),this['bar1']['draw'](_0x44207b,_0x293d1d,0x0,0x0,_0x353f93,_0xcbeb7a);

}this['title']['loaded']&&(ig['system']['context']['imageSmoothingEnabled']=!0x0,this['title']['draw']((ig['system']['width']-this['title']['width'])/0x2,0.21*ig['system']['height']));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x32c5ad){
for(var _0x2cb696=0x0;
_0x2cb696<this['length'];
++_0x2cb696)if(this[_0x2cb696]===_0x32c5ad)return _0x2cb696;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x14ecfa=[],_0x7d2f5c=0x0;
_0x7d2f5c<this['tweens']['length'];
_0x7d2f5c++)this['tweens'][_0x7d2f5c]['update'](),this['tweens'][_0x7d2f5c]['complete']||_0x14ecfa['push'](this['tweens'][_0x7d2f5c]);
this['tweens']=_0x14ecfa;

}
},ig['Entity']['prototype']['tween']=function(_0x16d691,_0x4d2d88,_0x542287){
return _0x16d691=new ig['Tween'](this,_0x16d691,_0x4d2d88,_0x542287),this['tweens']['push'](_0x16d691),_0x16d691;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0xa8507c=0x0;
_0xa8507c<this['tweens']['length'];
_0xa8507c++)this['tweens'][_0xa8507c]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5b1152=0x0;
_0x5b1152<this['tweens']['length'];
_0x5b1152++)this['tweens'][_0x5b1152]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x35063b){
for(var _0x1e6f96=0x0;
_0x1e6f96<this['tweens']['length'];
_0x1e6f96++)this['tweens'][_0x1e6f96]['stop'](_0x35063b);

},ig['Tween']=function(_0x391ab6,_0xcb6ee6,_0x12f058,_0x27c6b4){
var _0x3692e6={

},_0x1e2afd={

},_0x2c4225={

},_0x1000c0=0x0,_0x3d2964=!0x1,_0x44e742=!0x1,_0x52ce3b=!0x1;
this['duration']=_0x12f058,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x27c6b4),this['loopNum']=this['loopCount'],this['chain']=function(_0x122e81){
_0x52ce3b=_0x122e81;

},this['initEnd']=function(_0x29cd4f,_0x3e77ac,_0x2aebc1){
if('object'!==typeof _0x3e77ac[_0x29cd4f])_0x2aebc1[_0x29cd4f]=_0x3e77ac[_0x29cd4f];
else{
for(subprop in _0x3e77ac[_0x29cd4f])_0x2aebc1[_0x29cd4f]||(_0x2aebc1[_0x29cd4f]={

}),this['initEnd'](subprop,_0x3e77ac[_0x29cd4f],_0x2aebc1[_0x29cd4f]);

}
},this['initStart']=function(_0x289fcd,_0x2c0e47,_0x31d31d,_0x1d4d8c){
if('object'!==typeof _0x31d31d[_0x289fcd])'undefined'!==typeof _0x2c0e47[_0x289fcd]&&(_0x1d4d8c[_0x289fcd]=_0x31d31d[_0x289fcd]);
else{
for(subprop in _0x31d31d[_0x289fcd])_0x1d4d8c[_0x289fcd]||(_0x1d4d8c[_0x289fcd]={

}),'undefined'!==typeof _0x2c0e47[_0x289fcd]&&this['initStart'](subprop,_0x2c0e47[_0x289fcd],_0x31d31d[_0x289fcd],_0x1d4d8c[_0x289fcd]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x1000c0=0x0,-0x1==_0x391ab6['tweens']['indexOf'](this)&&_0x391ab6['tweens']['push'](this),_0x44e742=!0x0,_0x3d2964=new ig['Timer']();
for(var _0x5ae8f2 in _0xcb6ee6)this['initEnd'](_0x5ae8f2,_0xcb6ee6,_0x1e2afd);
for(_0x5ae8f2 in _0x1e2afd)this['initStart'](_0x5ae8f2,_0x1e2afd,_0x391ab6,_0x3692e6),this['initDelta'](_0x5ae8f2,_0x2c4225,_0x391ab6,_0x1e2afd);

},this['initDelta']=function(_0x2b69bf,_0x3d68bd,_0x65292e,_0xb0bab9){
if('object'!==typeof _0xb0bab9[_0x2b69bf])_0x3d68bd[_0x2b69bf]=_0xb0bab9[_0x2b69bf]-_0x65292e[_0x2b69bf];
else{
for(subprop in _0xb0bab9[_0x2b69bf])_0x3d68bd[_0x2b69bf]||(_0x3d68bd[_0x2b69bf]={

}),this['initDelta'](subprop,_0x3d68bd[_0x2b69bf],_0x65292e[_0x2b69bf],_0xb0bab9[_0x2b69bf]);

}
},this['propUpdate']=function(_0x5d89cf,_0x1c6301,_0xed0e27,_0x2c7316,_0x5c46e0){
if('object'!==typeof _0xed0e27[_0x5d89cf])_0x1c6301[_0x5d89cf]='undefined'!=typeof _0xed0e27[_0x5d89cf]?_0xed0e27[_0x5d89cf]+_0x2c7316[_0x5d89cf]*_0x5c46e0:_0x1c6301[_0x5d89cf];
else{
for(subprop in _0xed0e27[_0x5d89cf])this['propUpdate'](subprop,_0x1c6301[_0x5d89cf],_0xed0e27[_0x5d89cf],_0x2c7316[_0x5d89cf],_0x5c46e0);

}
},this['propSet']=function(_0xa92dc6,_0x5abcba,_0x3bb4af){
if('object'!==typeof _0x5abcba[_0xa92dc6])_0x3bb4af[_0xa92dc6]=_0x5abcba[_0xa92dc6];
else{
for(subprop in _0x5abcba[_0xa92dc6])_0x3bb4af[_0xa92dc6]||(_0x3bb4af[_0xa92dc6]={

}),this['propSet'](subprop,_0x5abcba[_0xa92dc6],_0x3bb4af[_0xa92dc6]);

}
},this['update']=function(){
if(!_0x44e742)return!0x1;
if(this['delay']){
if(_0x3d2964['delta']()<this['delay'])return;
this['delay']=0x0,_0x3d2964['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x189016=(_0x3d2964['delta']()+_0x1000c0)/this['duration'],_0x189016=0x1<_0x189016?0x1:_0x189016,_0x42c848=this['easing'](_0x189016);
for(property in _0x2c4225)this['propUpdate'](property,_0x391ab6,_0x3692e6,_0x2c4225,_0x42c848);
if(0x1<=_0x189016){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x52ce3b&&_0x52ce3b['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3692e6)this['propSet'](property,_0x3692e6,_0x391ab6);
_0x1000c0=0x0,_0x3d2964['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x189016={

},_0x42c848={

},ig['merge'](_0x189016,_0x1e2afd),ig['merge'](_0x42c848,_0x3692e6),ig['merge'](_0x3692e6,_0x189016),ig['merge'](_0x1e2afd,_0x42c848);
for(property in _0x1e2afd)this['initDelta'](property,_0x2c4225,_0x391ab6,_0x1e2afd);
_0x1000c0=0x0,_0x3d2964['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x3d2964&&_0x3d2964['delta']&&(_0x1000c0+=_0x3d2964['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x3d2964&&_0x3d2964['reset']&&_0x3d2964['reset']();

},this['stop']=function(_0x26ee06){
_0x26ee06&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1000c0+=_0x12f058,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0xaa000d){
return _0xaa000d;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x26d4e9){
return _0x26d4e9*_0x26d4e9;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x42f5ab){
return-_0x42f5ab*(_0x42f5ab-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x14d088){
return 0x1>(_0x14d088*=0x2)?0.5*_0x14d088*_0x14d088:-0.5*(--_0x14d088*(_0x14d088-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x435e04){
return _0x435e04*_0x435e04*_0x435e04;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x1c7d20){
return--_0x1c7d20*_0x1c7d20*_0x1c7d20+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x87708e){
return 0x1>(_0x87708e*=0x2)?0.5*_0x87708e*_0x87708e*_0x87708e:0.5*((_0x87708e-=0x2)*_0x87708e*_0x87708e+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2d1850){
return _0x2d1850*_0x2d1850*_0x2d1850*_0x2d1850;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x548e95){
return-(--_0x548e95*_0x548e95*_0x548e95*_0x548e95-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x4cc2af){
return 0x1>(_0x4cc2af*=0x2)?0.5*_0x4cc2af*_0x4cc2af*_0x4cc2af*_0x4cc2af:-0.5*((_0x4cc2af-=0x2)*_0x4cc2af*_0x4cc2af*_0x4cc2af-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4a7796){
return _0x4a7796*_0x4a7796*_0x4a7796*_0x4a7796*_0x4a7796;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5ee7d4){
return(_0x5ee7d4-=0x1)*_0x5ee7d4*_0x5ee7d4*_0x5ee7d4*_0x5ee7d4+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x226f90){
return 0x1>(_0x226f90*=0x2)?0.5*_0x226f90*_0x226f90*_0x226f90*_0x226f90*_0x226f90:0.5*((_0x226f90-=0x2)*_0x226f90*_0x226f90*_0x226f90*_0x226f90+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x15b367){
return-Math['cos'](_0x15b367*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5056c9){
return Math['sin'](_0x5056c9*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0xf96a40){
return-0.5*(Math['cos'](Math['PI']*_0xf96a40)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2749a9){
return 0x0==_0x2749a9?0x0:Math['pow'](0x2,0xa*(_0x2749a9-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xd77269){
return 0x1==_0xd77269?0x1:-Math['pow'](0x2,-0xa*_0xd77269)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x3a46bb){
return 0x0==_0x3a46bb?0x0:0x1==_0x3a46bb?0x1:0x1>(_0x3a46bb*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x3a46bb-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x3a46bb-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x257718){
return-(Math['sqrt'](0x1-_0x257718*_0x257718)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1ac966){
return Math['sqrt'](0x1- --_0x1ac966*_0x1ac966);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x2dad0c){
return 0x1>(_0x2dad0c/=0.5)?-0.5*(Math['sqrt'](0x1-_0x2dad0c*_0x2dad0c)-0x1):0.5*(Math['sqrt'](0x1-(_0x2dad0c-=0x2)*_0x2dad0c)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x25bcb6){
var _0x2fd33d,_0x4dca71=0.1,_0x5ecbbc=0.4;
if(0x0==_0x25bcb6)return 0x0;
if(0x1==_0x25bcb6)return 0x1;
return _0x5ecbbc||(_0x5ecbbc=0.3),!_0x4dca71||0x1>_0x4dca71?(_0x4dca71=0x1,_0x2fd33d=_0x5ecbbc/0x4):_0x2fd33d=_0x5ecbbc/(0x2*Math['PI'])*Math['asin'](0x1/_0x4dca71),-(_0x4dca71*Math['pow'](0x2,0xa*(_0x25bcb6-=0x1))*Math['sin'](0x2*(_0x25bcb6-_0x2fd33d)*Math['PI']/_0x5ecbbc));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0xa54c88){
var _0x6739fe,_0x2348ea=0.1,_0x26b440=0.4;
if(0x0==_0xa54c88)return 0x0;
if(0x1==_0xa54c88)return 0x1;
return _0x26b440||(_0x26b440=0.3),!_0x2348ea||0x1>_0x2348ea?(_0x2348ea=0x1,_0x6739fe=_0x26b440/0x4):_0x6739fe=_0x26b440/(0x2*Math['PI'])*Math['asin'](0x1/_0x2348ea),_0x2348ea*Math['pow'](0x2,-0xa*_0xa54c88)*Math['sin'](0x2*(_0xa54c88-_0x6739fe)*Math['PI']/_0x26b440)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x24f9bf){
var _0x14fb20,_0x381b12=0.1,_0x5de39a=0.4;
if(0x0==_0x24f9bf)return 0x0;
if(0x1==_0x24f9bf)return 0x1;
return _0x5de39a||(_0x5de39a=0.3),!_0x381b12||0x1>_0x381b12?(_0x381b12=0x1,_0x14fb20=_0x5de39a/0x4):_0x14fb20=_0x5de39a/(0x2*Math['PI'])*Math['asin'](0x1/_0x381b12),0x1>(_0x24f9bf*=0x2)?-0.5*_0x381b12*Math['pow'](0x2,0xa*(_0x24f9bf-=0x1))*Math['sin'](0x2*(_0x24f9bf-_0x14fb20)*Math['PI']/_0x5de39a):0.5*_0x381b12*Math['pow'](0x2,-0xa*(_0x24f9bf-=0x1))*Math['sin'](0x2*(_0x24f9bf-_0x14fb20)*Math['PI']/_0x5de39a)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x986025){
return _0x986025*_0x986025*(2.70158*_0x986025-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x15df10){
return(_0x15df10-=0x1)*_0x15df10*(2.70158*_0x15df10+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5f30d8){
return 0x1>(_0x5f30d8*=0x2)?0.5*_0x5f30d8*_0x5f30d8*(3.5949095*_0x5f30d8-2.5949095):0.5*((_0x5f30d8-=0x2)*_0x5f30d8*(3.5949095*_0x5f30d8+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x36fdc3){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x36fdc3);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x548106){
return(_0x548106/=0x1)<0x1/2.75?7.5625*_0x548106*_0x548106:_0x548106<0x2/2.75?7.5625*(_0x548106-=1.5/2.75)*_0x548106+0.75:_0x548106<2.5/2.75?7.5625*(_0x548106-=2.25/2.75)*_0x548106+0.9375:7.5625*(_0x548106-=2.625/2.75)*_0x548106+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x5dceee){
return 0.5>_0x5dceee?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x5dceee):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x5dceee-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5f1344,_0x43737e){
var _0x29e23c=_0x5f1344['length']-0x1,_0x4bfc3d=_0x29e23c*_0x43737e,_0x275297=Math['floor'](_0x4bfc3d),_0x3ab874=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x43737e?_0x3ab874(_0x5f1344[0x0],_0x5f1344[0x1],_0x4bfc3d):0x1<_0x43737e?_0x3ab874(_0x5f1344[_0x29e23c],_0x5f1344[_0x29e23c-0x1],_0x29e23c-_0x4bfc3d):_0x3ab874(_0x5f1344[_0x275297],_0x5f1344[_0x275297+0x1>_0x29e23c?_0x29e23c:_0x275297+0x1],_0x4bfc3d-_0x275297);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x4bc813){
this['standing']=!0x1,_0x4bc813['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4bc813['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4bc813['collision']['slope']){
var _0x187955=_0x4bc813['collision']['slope'];
if(0x0<this['bounciness']){
var _0xc09498=this['vel']['x']*_0x187955['nx']+this['vel']['y']*_0x187955['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x187955['nx']*_0xc09498)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x187955['ny']*_0xc09498)*this['bounciness'];

}else _0xc09498=(this['vel']['x']*_0x187955['x']+this['vel']['y']*_0x187955['y'])/(_0x187955['x']*_0x187955['x']+_0x187955['y']*_0x187955['y']),this['vel']['x']=_0x187955['x']*_0xc09498,this['vel']['y']=_0x187955['y']*_0xc09498,_0x187955=Math['atan2'](_0x187955['x'],_0x187955['y']),_0x187955>this['slopeStanding']['min']&&_0x187955<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x4bc813['pos']['x'],this['pos']['y']=_0x4bc813['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x54f8c1){
for(var _0x25e2cf=0x0;
_0x25e2cf<this['length'];
++_0x25e2cf)if(this[_0x25e2cf]===_0x54f8c1)return _0x25e2cf;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5aec08){
this['_tweens']['push'](_0x5aec08);

},'remove':function(_0x24ec64){
_0x24ec64=this['_tweens']['indexOf'](_0x24ec64),-0x1!==_0x24ec64&&this['_tweens']['splice'](_0x24ec64,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x19e571=0x0,_0x298945=null;
_0x19e571<this['_tweens']['length'];
)_0x298945=this['_tweens'][_0x19e571],_0x298945['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x298945),_0x298945['pause']()),_0x19e571++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x1784fd=0x0;
_0x1784fd<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x1784fd]['resume'](),_0x1784fd++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0xb479f1,_0x1e8c22){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x179d72=0x0;
for(_0xb479f1=void 0x0!==_0xb479f1?_0xb479f1:ig['game']['tweens']['now']();
_0x179d72<this['_tweens']['length'];
)this['_tweens'][_0x179d72]['update'](_0xb479f1)||_0x1e8c22?_0x179d72++:this['_tweens']['splice'](_0x179d72,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x31d202){
this['_object']=_0x31d202;

},'to':function(_0x8e8122,_0x32b729){
return this['_valuesEnd']=_0x8e8122,void 0x0!==_0x32b729&&(this['_duration']=_0x32b729),this;

},'start':function(_0x397640){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x397640?_0x397640:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x241dfb in this['_valuesEnd']){
if(this['_valuesEnd'][_0x241dfb]instanceof Array){
if(0x0===this['_valuesEnd'][_0x241dfb]['length'])continue;
this['_valuesEnd'][_0x241dfb]=[this['_object'][_0x241dfb]]['concat'](this['_valuesEnd'][_0x241dfb]);

}void 0x0!==this['_object'][_0x241dfb]&&(this['_valuesStart'][_0x241dfb]=this['_object'][_0x241dfb],!0x1===this['_valuesStart'][_0x241dfb]instanceof Array&&(this['_valuesStart'][_0x241dfb]*=0x1),this['_valuesStartRepeat'][_0x241dfb]=this['_valuesStart'][_0x241dfb]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x28a1a1=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x28a1a1,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x50877f=0x0,_0x1e7aed=this['_chainedTweens']['length'];
_0x50877f<_0x1e7aed;
_0x50877f++)this['_chainedTweens'][_0x50877f]['stop']();

},'delay':function(_0x4ae232){
return this['_delayTime']=_0x4ae232,this;

},'repeat':function(_0x188693){
return this['_repeat']=_0x188693,this;

},'repeatDelay':function(_0x2d62a1){
return this['_repeatDelayTime']=_0x2d62a1,this;

},'yoyo':function(_0x52e94c){
return this['_yoyo']=_0x52e94c,this;

},'easing':function(_0x57a7d9){
return this['_easingFunction']=_0x57a7d9,this;

},'interpolation':function(_0x51761d){
return this['_interpolationFunction']=_0x51761d,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x304528){
return this['_onStartCallback']=_0x304528,this;

},'onUpdate':function(_0x4350fa){
return this['_onUpdateCallback']=_0x4350fa,this;

},'onComplete':function(_0x4760c9){
return this['_onCompleteCallback']=_0x4760c9,this;

},'onStop':function(_0x5bf1b1){
return this['_onStopCallback']=_0x5bf1b1,this;

},'onPause':function(_0x51855f){
return this['_onPauseCallback']=_0x51855f,this;

},'onResume':function(_0x5c4617){
return this['_onResumeCallback']=_0x5c4617,this;

},'update':function(_0x28a78d){
var _0x1f9a28,_0x6e0e33,_0x2dab1e;
if(_0x28a78d<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x6e0e33=(_0x28a78d-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x6e0e33=0x1<_0x6e0e33?0x1:_0x6e0e33,_0x2dab1e=this['_easingFunction'](_0x6e0e33);
for(_0x1f9a28 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1f9a28]){
var _0x589646=this['_valuesStart'][_0x1f9a28]||0x0,_0x3f40d1=this['_valuesEnd'][_0x1f9a28];
_0x3f40d1 instanceof Array?this['_object'][_0x1f9a28]=this['_interpolationFunction'](_0x3f40d1,_0x2dab1e):('string'===typeof _0x3f40d1&&(_0x3f40d1='+'===_0x3f40d1['charAt'](0x0)||'-'===_0x3f40d1['charAt'](0x0)?_0x589646+parseFloat(_0x3f40d1):parseFloat(_0x3f40d1)),'number'===typeof _0x3f40d1&&(this['_object'][_0x1f9a28]=_0x589646+(_0x3f40d1-_0x589646)*_0x2dab1e));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2dab1e);
if(0x1===_0x6e0e33){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1f9a28 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1f9a28]&&(this['_valuesStartRepeat'][_0x1f9a28]=_valuesStartRepeat[_0x1f9a28]+parseFloat(_valuesEnd[_0x1f9a28])),this['_yoyo']&&(_0x6e0e33=this['_valuesStartRepeat'][_0x1f9a28],this['_valuesStartRepeat'][_0x1f9a28]=this['_valuesEnd'][_0x1f9a28],this['_valuesEnd'][_0x1f9a28]=_0x6e0e33),this['_valuesStart'][_0x1f9a28]=this['_valuesStartRepeat'][_0x1f9a28];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x28a78d+this['_repeatDelayTime']:_0x28a78d+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x28a78d=0x0;
for(_0x1f9a28=this['_chainedTweens']['length'];
_0x28a78d<_0x1f9a28;
_0x28a78d++)this['_chainedTweens'][_0x28a78d]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x5562a5=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x1432a3,_0x3b0223){
var _0x49f40b=_0x1432a3['length']-0x1,_0x4e4501=_0x49f40b*_0x3b0223,_0x39c744=Math['floor'](_0x4e4501),_0x5d707d=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x3b0223?_0x5d707d(_0x1432a3[0x0],_0x1432a3[0x1],_0x4e4501):0x1<_0x3b0223?_0x5d707d(_0x1432a3[_0x49f40b],_0x1432a3[_0x49f40b-0x1],_0x49f40b-_0x4e4501):_0x5d707d(_0x1432a3[_0x39c744],_0x1432a3[_0x39c744+0x1>_0x49f40b?_0x49f40b:_0x39c744+0x1],_0x4e4501-_0x39c744);

},'Bezier':function(_0x7582fb,_0x4bb3d0){
for(var _0x428295=0x0,_0x1f0617=_0x7582fb['length']-0x1,_0x3a877f=Math['pow'],_0x228a79=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4536df=0x0;
_0x4536df<=_0x1f0617;
_0x4536df++)_0x428295+=_0x3a877f(0x1-_0x4bb3d0,_0x1f0617-_0x4536df)*_0x3a877f(_0x4bb3d0,_0x4536df)*_0x7582fb[_0x4536df]*_0x228a79(_0x1f0617,_0x4536df);
return _0x428295;

},'CatmullRom':function(_0x256d40,_0x3597cb){
var _0xe678e3=_0x256d40['length']-0x1,_0x252dc8=_0xe678e3*_0x3597cb,_0x3b9842=Math['floor'](_0x252dc8),_0x190cd8=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x256d40[0x0]===_0x256d40[_0xe678e3]?(0x0>_0x3597cb&&(_0x3b9842=Math['floor'](_0x252dc8=_0xe678e3*(0x1+_0x3597cb))),_0x190cd8(_0x256d40[(_0x3b9842-0x1+_0xe678e3)%_0xe678e3],_0x256d40[_0x3b9842],_0x256d40[(_0x3b9842+0x1)%_0xe678e3],_0x256d40[(_0x3b9842+0x2)%_0xe678e3],_0x252dc8-_0x3b9842)):0x0>_0x3597cb?_0x256d40[0x0]-(_0x190cd8(_0x256d40[0x0],_0x256d40[0x0],_0x256d40[0x1],_0x256d40[0x1],-_0x252dc8)-_0x256d40[0x0]):0x1<_0x3597cb?_0x256d40[_0xe678e3]-(_0x190cd8(_0x256d40[_0xe678e3],_0x256d40[_0xe678e3],_0x256d40[_0xe678e3-0x1],_0x256d40[_0xe678e3-0x1],_0x252dc8-_0xe678e3)-_0x256d40[_0xe678e3]):_0x190cd8(_0x256d40[_0x3b9842?_0x3b9842-0x1:0x0],_0x256d40[_0x3b9842],_0x256d40[_0xe678e3<_0x3b9842+0x1?_0xe678e3:_0x3b9842+0x1],_0x256d40[_0xe678e3<_0x3b9842+0x2?_0xe678e3:_0x3b9842+0x2],_0x252dc8-_0x3b9842);

},'Utils':{
'Linear':function(_0x381105,_0x128213,_0x19a18a){
return(_0x128213-_0x381105)*_0x19a18a+_0x381105;

},'Bernstein':function(_0x13d8db,_0x24a40e){
var _0x388fea=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x388fea(_0x13d8db)/_0x388fea(_0x24a40e)/_0x388fea(_0x13d8db-_0x24a40e);

},'Factorial':function(_0xa3aa15){
var _0x58e6c8=0x1;
if(_0x5562a5[_0xa3aa15])return _0x5562a5[_0xa3aa15];
for(var _0x15c058=_0xa3aa15;
0x1<_0x15c058;
_0x15c058--)_0x58e6c8*=_0x15c058;
return _0x5562a5[_0xa3aa15]=_0x58e6c8;

},'CatmullRom':function(_0x2ad87f,_0x5c8137,_0x2354ff,_0x41f18e,_0x4f477d){
_0x2ad87f=0.5*(_0x2354ff-_0x2ad87f),_0x41f18e=0.5*(_0x41f18e-_0x5c8137);
var _0x27ec33=_0x4f477d*_0x4f477d;
return(0x2*_0x5c8137-0x2*_0x2354ff+_0x2ad87f+_0x41f18e)*_0x4f477d*_0x27ec33+(-0x3*_0x5c8137+0x3*_0x2354ff-0x2*_0x2ad87f-_0x41f18e)*_0x27ec33+_0x2ad87f*_0x4f477d+_0x5c8137;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x435d70=getQueryVariable('webview');
if(_0x435d70)switch(_0x435d70){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x435d70=getQueryVariable('debug'))switch(_0x435d70){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x539db3,_0x3c1d70){
this['game']=_0x539db3,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x3c1d70);

},'loadLevel':function(_0x5b5081){
for(var _0x460a07 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x413fe4=ig['domHandler']['getElementById']('#'+_0x460a07);
ig['domHandler']['hide'](_0x413fe4);

}return this['currentLevel']=_0x5b5081,this['game']['loadLevel'](this['levels'][_0x5b5081]),!0x0;

},'loadLevelWithoutEntities':function(_0x4dee38){
return this['currentLevel']=_0x4dee38,this['game']['loadLevelWithoutEntities'](this['levels'][_0x4dee38]),!0x0;

},'append':function(_0x1281e0){
return newLevels=[],'object'===typeof _0x1281e0?(_0x1281e0['constructor']===[]['constructor']?newLevels=_0x1281e0:newLevels[0x0]=_0x1281e0,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x34e114){
var _0x399475=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x34e114&&(_0x399475=i);
return 0x0<=_0x399475?this['loadLevel'](_0x399475):!0x1;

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

},'isSet':function(_0x5c8d0f){
return null!==this['get'](_0x5c8d0f);

},'initUnset':function(_0x3d958b,_0x13d558){
null===this['get'](_0x3d958b)&&this['set'](_0x3d958b,_0x13d558);

},'get':function(_0x25bfb7){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x25bfb7));

}catch(_0xc6f073){
return window['localStorage']['getItem'](_0x25bfb7);

}
},'getInt':function(_0x24dc39){
return~~this['get'](_0x24dc39);

},'getFloat':function(_0x2fae22){
return parseFloat(this['get'](_0x2fae22));

},'getBool':function(_0x476800){
return!!this['get'](_0x476800);

},'key':function(_0x2d7e53){
return this['isCapable']()?window['localStorage']['key'](_0x2d7e53):null;

},'set':function(_0x2ae19f,_0xf92c7f){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2ae19f,JSON['stringify'](_0xf92c7f));

}catch(_0x14e978){
console['log'](_0x14e978);

}
},'setHighest':function(_0xff9a37,_0x53a0b7){
_0x53a0b7>this['getFloat'](_0xff9a37)&&this['set'](_0xff9a37,_0x53a0b7);

},'remove':function(_0x4f3040){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4f3040);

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
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5debc8){

}
},'requestFullscreen':function(){
var _0x15df04=document['documentElement'];
_0x15df04['requestFullscreen']?_0x15df04['requestFullscreen']():_0x15df04['webkitRequestFullscreen']?_0x15df04['webkitRequestFullscreen']():_0x15df04['mozRequestFullScreen']?_0x15df04['mozRequestFullScreen']():_0x15df04['msRequestFullscreen']?_0x15df04['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5df80d=ig['Fullscreen']['divs'],_0x4ca6cd;
for(_0x4ca6cd in _0x5df80d){
var _0x154afe=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x3dd2dd=ig['domHandler']['getElementById']('#'+_0x4ca6cd),_0x5ab888=_0x5df80d[_0x4ca6cd]['entity_pos_x'],_0x5906c7=_0x5df80d[_0x4ca6cd]['entity_pos_y'],_0x124828=_0x5df80d[_0x4ca6cd]['width'],_0x546cf0=_0x5df80d[_0x4ca6cd]['height'],_0x31a5a4=ig['domHandler']['getElementById']('#canvas'),_0x31a5a4=ig['domHandler']['getOffsets'](_0x31a5a4);
ig['domHandler']['css'](_0x3dd2dd,{
'float':'left','position':'absolute','left':Math['floor'](_0x31a5a4['left']+_0x5ab888*_0x154afe)+'px','top':Math['floor'](_0x31a5a4['top']+_0x5906c7*_0x154afe)+'px','width':Math['floor'](_0x124828*_0x154afe)+'px','height':Math['floor'](_0x546cf0*_0x154afe)+'px','z-index':0x3
}),_0x5df80d[_0x4ca6cd]['font-size']&&ig['domHandler']['css'](_0x3dd2dd,{
'font-size':_0x5df80d[_0x4ca6cd]['font-size']*_0x154afe+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x230f23,_0x87f721,_0x449c8e){
this['parent'](_0x230f23,_0x87f721,_0x449c8e),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent']();

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x56892b=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x56892b?(ig['domHandler']['show'](_0x56892b),ig['domHandler']['attr'](_0x56892b,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x5be708,_0x278a99){
_0x5be708=this['pos']['x'],_0x278a99=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x5be708&&this['prevPos']['y']===_0x278a99)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['updateDiv'](),this['prevPos']['x']=_0x5be708,this['prevPos']['y']=_0x278a99);

},'repos':function(){
this['pos']['x']=0xf,this['pos']['y']=ig['control']?ig['system']['height']-0x52:0xf,ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['updateDiv']();

},'updateDiv':function(){
var _0x1ff8e4=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x1ff8e4);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x28ded9=this['identifier'],_0x54c876=this['invisImagePath'],_0x22aa40=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x22aa40,'id',_0x28ded9),ig['domHandler']['attr'](_0x22aa40,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4c667c=ig['domHandler']['create']('a'),_0x2116f0=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2116f0,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2116f0,'src',_0x54c876),ig['domHandler']['addEvent'](_0x22aa40,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4c667c,_0x2116f0),ig['domHandler']['appendChild'](_0x22aa40,_0x4c667c),ig['domHandler']['appendToBody'](_0x22aa40),ig['Fullscreen']['divs'][_0x28ded9]={

},ig['Fullscreen']['divs'][_0x28ded9]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x28ded9]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x28ded9]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x28ded9]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x22aa40);

},'updateCSS':function(_0x2f200a){
var _0x2c347e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x4ec22e=ig['domHandler']['getElementById']('#canvas'),_0x4ec22e=ig['domHandler']['getOffsets'](_0x4ec22e);
ig['domHandler']['css'](_0x2f200a,{
'float':'left','position':'absolute','left':Math['floor'](_0x4ec22e['left']+this['pos']['x']*_0x2c347e)+'px','top':Math['floor'](_0x4ec22e['top']+this['pos']['y']*_0x2c347e)+'px','width':Math['floor'](this['size']['x']*_0x2c347e)+'px','height':Math['floor'](this['size']['y']*_0x2c347e)+'px','z-index':0x3
});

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x4ffad2,_0x59a0e2,_0x12beca){
this['parent'](_0x4ffad2,_0x59a0e2,_0x12beca),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x4ffad2=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x59a0e2=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x4ffad2['chain'](_0x59a0e2),_0x4ffad2['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5c15ae){
for(k in dynamicClickableEntityDivs)if(k==_0x5c15ae)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2bc9ea,_0x8eb653,_0x421100){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2bc9ea)?(ig['game']['showOverlay']([_0x2bc9ea]),$('#'+_0x2bc9ea)['find']('[href]')['attr']('href',_0x8eb653)):this['createClickableOutboundLayer'](_0x2bc9ea,_0x8eb653,'media/graphics/misc/invisible.png',_0x421100));

},'createClickableOutboundLayer':function(_0x55967d,_0x2e3559,_0x2ecd15,_0x3212e1){
var _0x1f6233=ig['$new']('div');
_0x1f6233['id']=_0x55967d,document['body']['appendChild'](_0x1f6233),_0x1f6233=$('#'+_0x1f6233['id']),_0x1f6233['css']('float','left'),_0x1f6233['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xd8aa34=window['innerHeight']/mobileHeight,_0x3da143=window['innerWidth']/mobileWidth;
_0x1f6233['css']('left',this['pos']['x']*_0x3da143),_0x1f6233['css']('top',this['pos']['y']*_0xd8aa34),_0x1f6233['css']('width',this['size']['x']*_0x3da143),_0x1f6233['css']('height',this['size']['y']*_0xd8aa34);

}else _0xd8aa34=w/0x2-destW/0x2,_0x3da143=h/0x2-destH/0x2,console['log'](_0xd8aa34,_0x3da143),_0x1f6233['css']('left',_0xd8aa34+this['pos']['x']*multiplier),_0x1f6233['css']('top',_0x3da143+this['pos']['y']*multiplier),_0x1f6233['css']('width',this['size']['x']*multiplier),_0x1f6233['css']('height',this['size']['y']*multiplier);
_0x3212e1?_0x1f6233['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2e3559+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2ecd15+'\x27></a>'):_0x1f6233['html']('<a\x20href=\x27'+_0x2e3559+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2ecd15+'\x27></a>'),dynamicClickableEntityDivs[_0x55967d]={

},dynamicClickableEntityDivs[_0x55967d]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x55967d]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x55967d]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x55967d]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'image':new ig['Image']('media/graphics/misc/invisible.png'),'enabled':!0x0,'isClickable':!0x0,'alwaysActive':!0x1,'scale':{
'x':0x1,'y':0x1
},'zIndex':0x5,'isClicked':!0x1,'init':function(_0xf21d48,_0x4488f6,_0x10d620){
this['parent'](_0xf21d48,_0x4488f6,_0x10d620),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['halfSize']={
'x':this['size']['x']/0x2,'y':this['size']['y']/0x2
},ig['global']['wm']||(this['extraInit'](),this['repos'](),this['scaleAnim']=this['tween']({
'scale':{
'x':0.9*this['scale']['x'],'y':0.9*this['scale']['y']
}
},0.1,{
'loop':ig['Tween']['Loop']['Reverse'],'loopCount':0x1
}),this['layer']=ig['game']['currentLayer'],this['clickTime']=ig['system']['clock']['delta']());

},'clicked':function(){
if(this['enabled']){
var _0x271f1e=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
if(!(0.35>this['clickTime']-_0x271f1e)&&(ig['game']['currentLayer']==this['layer']||this['alwaysActive']))this['isClicked']=!0x0,this['scaleAnim']['start'](),ig['soundHandler']['sfxPlayer']['play']('logosplash1');

}
},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['callback']());

},'draw':function(){
if(this['enabled']){
var _0x191471=ig['system']['context'];
_0x191471['save'](),_0x191471['translate'](ig['system']['getDrawPos'](this['pos']['x']-ig['game']['screen']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']-ig['game']['screen']['y']+this['halfSize']['y'])),_0x191471['scale'](this['scale']['x'],this['scale']['y']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),this['extraDraw'](_0x191471),_0x191471['restore']();

}
},'extraDraw':function(){

},'extraInit':function(){

},'callback':function(){

},'repos':function(){

}
}),EntityButtonFix=EntityButton['extend']({
'underPointer':function(){
var _0x5bd9c1=ig['game']['io']['getClickPos']();
return this['containPoint'](_0x5bd9c1);

},'draw':function(){
if(this['enabled']){
var _0x4175e8=ig['system']['context'];
_0x4175e8['save'](),_0x4175e8['translate'](ig['system']['getDrawPos'](this['pos']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']+this['halfSize']['y'])),_0x4175e8['scale'](this['scale']['x'],this['scale']['y']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),_0x4175e8['restore']();

}
}
}),EntityButtonPopup=EntityButton['extend']({
'dx':0x0,'dy':0x0,'update':function(){
this['parent'](),this['pos']['x']=this['popup']['midX']()+this['dx'],this['pos']['y']=this['popup']['midY']()+this['dy'];

},'draw':function(){

},'subDraw':function(_0x18b3df){
_0x18b3df['save'](),_0x18b3df['translate'](this['dx']+this['halfSize']['x'],this['dy']+this['halfSize']['y']),_0x18b3df['scale'](this['scale']['x'],this['scale']['y']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),_0x18b3df['restore']();

}
}),EntityButtonText=EntityButton['extend']({
'text':'Button','color':'#222','fontSize':0x20,'fontName':'text','extraInit':function(){
this['font']=this['fontSize']+'px\x20'+this['fontName'],this['dy']=this['fontSize']/0x2;

},'extraDraw':function(_0x545806){
ig['drawUtil']['fontStyle'](this['font'],this['color'],'center'),_0x545806['fillText'](this['text'],0x0,this['dy']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1577a9){
this['pos']=new Vector2(_0x1577a9['pos']['x'],_0x1577a9['pos']['y']),this['size']=new Vector2(_0x1577a9['size']['x'],_0x1577a9['size']['y']);
var _0x3b8e11='more-games',_0x370267='www.google.com',_0x38ed7a=!0x1;
_0x1577a9['div_layer_name']&&(_0x3b8e11=_0x1577a9['div_layer_name']),_0x1577a9['link']&&(_0x370267=_0x1577a9['link']),_0x1577a9['newWindow']&&(_0x38ed7a=_0x1577a9['newWindow']),this['createClickableLayer'](_0x3b8e11,_0x370267,_0x38ed7a);

},'createClickableLayer':function(_0x1aea0c,_0x4f439a,_0x56f0cd){
this['identifier']=_0x1aea0c;
var _0x35bb07=ig['domHandler']['getElementById']('#'+_0x1aea0c);
_0x35bb07?(ig['domHandler']['show'](_0x35bb07),ig['domHandler']['attr'](_0x35bb07,'href',_0x4f439a)):this['createClickableOutboundLayer'](_0x1aea0c,_0x4f439a,this['invisImagePath'],_0x56f0cd);

},'update':function(_0x468e69,_0x4faaaa){
this['pos']['x']===_0x468e69&&this['pos']['y']===_0x4faaaa||(this['pos']['x']=_0x468e69,this['pos']['y']=_0x4faaaa,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x4065d6,_0x442a08,_0x1ee5f1,_0x5a2cc1){
var _0x105125=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x105125,'id',_0x4065d6);
var _0x406535=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x105125,'mousedown',function(_0x1c1507){
_0x1c1507['preventDefault']();

}),_0x5a2cc1?(ig['domHandler']['attr'](_0x406535,'href',_0x442a08),ig['domHandler']['attr'](_0x406535,'target','_blank')):ig['domHandler']['attr'](_0x406535,'href',_0x442a08),_0x442a08=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x442a08,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x442a08,'src',_0x1ee5f1),_0x1ee5f1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x5a2cc1=ig['domHandler']['getElementById']('#canvas');
var _0x35a1c9=ig['domHandler']['getOffsets'](_0x5a2cc1);
_0x5a2cc1=_0x35a1c9['left'],_0x35a1c9=_0x35a1c9['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x5a2cc1=Math['floor'](_0x5a2cc1+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x35a1c9=Math['floor'](_0x35a1c9+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4a9370=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x1ee5f1=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x5a2cc1=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35a1c9=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4a9370=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ee5f1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x5a2cc1=ig['domHandler']['getElementById']('#canvas'),_0x35a1c9=ig['domHandler']['getOffsets'](_0x5a2cc1),_0x5a2cc1=_0x35a1c9['left'],_0x35a1c9=_0x35a1c9['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5a2cc1=Math['floor'](_0x5a2cc1+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35a1c9=Math['floor'](_0x35a1c9+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4a9370=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ee5f1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5a2cc1=Math['floor'](_0x5a2cc1+this['pos']['x']*_0x1ee5f1)+'px',_0x35a1c9=Math['floor'](_0x35a1c9+this['pos']['y']*_0x1ee5f1)+'px',_0x4a9370=Math['floor'](this['size']['x']*_0x1ee5f1)+'px',_0x1ee5f1=Math['floor'](this['size']['y']*_0x1ee5f1)+'px');
ig['domHandler']['css'](_0x105125,{
'float':'left','position':'absolute','left':_0x5a2cc1,'top':_0x35a1c9,'width':_0x4a9370,'height':_0x1ee5f1,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x105125,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x406535,_0x442a08),ig['domHandler']['appendChild'](_0x105125,_0x406535),ig['domHandler']['appendToBody'](_0x105125),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4065d6]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4065d6]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4065d6]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4065d6]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4065d6]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x21732d,_0x55478b,_0x1545d1){
this['parent'](_0x21732d,_0x55478b,_0x1545d1);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x1545d1&&_0x1545d1['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x1545d1['div_layer_name']?_0x1545d1['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1f9ec0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1f9ec0);

},'hide':function(){
var _0x2a6403=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x2a6403);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x256b29,_0x4f8698,_0x6b2121){
this['parent'](_0x256b29,_0x4f8698,_0x6b2121);
if(_0x6b2121)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x256b29=_0x6b2121['div_layer_name'],console['log']('settings.centralize:',_0x6b2121['centralize']),_0x6b2121['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x256b29='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x256b29,'centralize':centralize
});

}catch(_0x171990){
console['log'](_0x171990);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'image':new ig['Image']('media/graphics/sprites/buttons/bt-more-games.png'),'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x52009c,_0x33146a,_0x357763){
this['parent'](_0x52009c,_0x33146a,_0x357763),ig['global']['wm']||(this['div_layer_name']=_0x357763['div_layer_name']?_0x357763['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this),this['repos'](),ig['sizeHandler']['resizeLayers']()):this['kill']());

},'show':function(){
var _0x204bf0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x204bf0&&ig['domHandler']['show'](_0x204bf0);

},'hide':function(){
var _0x26eaa9=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x26eaa9&&ig['domHandler']['hide'](_0x26eaa9);

},'repos':function(){
this['pos']['x']=ig['home']['btSkin']['pos']['x'],this['pos']['y']=ig['home']['btSkin']['pos']['y']+this['size']['y']+0x28,this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1983aa){
this['objectArray']['push'](_0x1983aa);

},'clickObject':function(_0x5da951){
this['isFirstPressed']&&'function'==typeof _0x5da951['clicked']&&(_0x5da951['clicked'](),this['addToClickedObjectList'](_0x5da951)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5da951['clicking']&&_0x5da951['clicking'](),this['isReleased']&&'function'==typeof _0x5da951['released']&&(_0x5da951['released'](),this['removeFromClickedObjectList'](_0x5da951));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0xade0a=null,_0x33e328=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x33e328&&(_0x33e328=this['objectArray'][a]['zIndex'],_0xade0a=this['objectArray'][a]);
if(null!=_0xade0a)null!=this['hoveringItem']?this['hoveringItem']!=_0xade0a&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0xade0a['over']&&_0xade0a['over']()):'function'==typeof _0xade0a['over']&&_0xade0a['over'](),this['hoveringItem']=_0xade0a,this['clickObject'](_0xade0a),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0xade0a=0x0;
_0xade0a<this['clickedObjectList']['length'];
_0xade0a++)_0x33e328=this['clickedObjectList'][_0xade0a],'function'==typeof _0x33e328['releasedOutside']&&_0x33e328['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x52e745){
this['clickedObjectList']['push'](_0x52e745);

},'removeFromClickedObjectList':function(_0x147dc7){
for(var _0x246378=[],_0x96f08e=0x0;
_0x96f08e<this['clickedObjectList']['length'];
_0x96f08e++){
var _0xeae87e=this['clickedObjectList'][_0x96f08e];
_0xeae87e!=_0x147dc7&&_0x246378['push'](_0xeae87e);

}this['clickedObjectList']=_0x246378;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x50d2ca,_0x4b7307,_0x53f2ce){
this['parent'](_0x50d2ca,_0x4b7307,_0x53f2ce);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x41aaa1,_0x4e8a7f,_0x339eb4){
this['parent'](_0x41aaa1,_0x4e8a7f,_0x339eb4),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x127e2d){
for(k in dynamicClickableEntityDivs)if(k==_0x127e2d)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4f23d3,_0x4dab36,_0x35e381){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4f23d3)?(ig['game']['showOverlay']([_0x4f23d3]),$('#'+_0x4f23d3)['find']('[href]')['attr']('href',_0x4dab36)):this['createClickableOutboundLayer'](_0x4f23d3,_0x4dab36,'media/graphics/misc/invisible.png',_0x35e381));

},'createClickableOutboundLayer':function(_0x258016,_0x2cf30b,_0x16713f,_0x1d9cb4){
var _0x578f3f=ig['$new']('div');
_0x578f3f['id']=_0x258016,document['body']['appendChild'](_0x578f3f),$('#'+_0x578f3f['id'])['css']('float','left'),$('#'+_0x578f3f['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x578f3f['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x578f3f['id'])['css']('position','absolute');
var _0x6d79b6=w/0x2-destW/0x2,_0x512b78=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x578f3f['id'])['css']('left',this['pos']['x']),$('#'+_0x578f3f['id'])['css']('top',this['pos']['y'])):($('#'+_0x578f3f['id'])['css']('left',_0x6d79b6+this['pos']['x']*multiplier),$('#'+_0x578f3f['id'])['css']('top',_0x512b78+this['pos']['y']*multiplier)),_0x1d9cb4?$('#'+_0x578f3f['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2cf30b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x16713f+'\x27></a>'):$('#'+_0x578f3f['id'])['html']('<a\x20href=\x27'+_0x2cf30b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x16713f+'\x27></a>'),dynamicClickableEntityDivs[_0x258016]={

},dynamicClickableEntityDivs[_0x258016]['width']=$('#'+_0x578f3f['id'])['width'](),dynamicClickableEntityDivs[_0x258016]['height']=$('#'+_0x578f3f['id'])['height'](),dynamicClickableEntityDivs[_0x258016]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x258016]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x65ae0c=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x65ae0c['length'];
i++)_0x65ae0c[i]!=this&&(_0x65ae0c[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3aa136=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3aa136['length'];
i++)_0x3aa136[i]!=this&&(_0x3aa136[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5f21d4,_0x2167d4,_0x148763){
this['parent'](_0x5f21d4,_0x2167d4,_0x148763),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x53c86f,_0x2521c8,_0x5716d4,_0x150f9e,_0x73c5bc){
return _0x53c86f={
'x':_0x2521c8,'y':_0x5716d4,'width':_0x150f9e,'height':_0x73c5bc,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x53c86f
},this['objects']['push'](_0x53c86f),_0x53c86f;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x2d5757=ig['system']['tick'];
_0x2d5757>0x1/0x3c&&(_0x2d5757=0x1/0x3c),this['updateLocalTween'](_0x2d5757),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3e2f4c){

}
},'addLocalDelayedCall':function(_0x12cd75,_0x586ab9){
this['addLocalTweenTo'](null,{

},_0x12cd75,this['easeNone'],0x0,_0x586ab9);

},'addLocalTweenTo':function(_0x4358f5,_0x5e1f0e,_0x43ae40,_0x407da7,_0x354cfa,_0x49d0db){
'undefined'==typeof _0x354cfa&&(_0x354cfa=0x0),'undefined'==typeof _0x407da7&&(_0x407da7=this['easeNone']),'undefined'==typeof _0x49d0db&&(_0x49d0db=null),_0x43ae40={
'obj':_0x4358f5,'endProperties':_0x5e1f0e,'duration':_0x43ae40,'easing':_0x407da7,'delay':_0x354cfa,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x49d0db
};
for(var _0x243755 in _0x5e1f0e)Object['hasOwnProperty']['call'](_0x5e1f0e,_0x243755)&&(_0x43ae40['startProperties'][_0x243755]=_0x4358f5[_0x243755],_0x43ae40['deltaProperties'][_0x243755]=_0x5e1f0e[_0x243755]-_0x4358f5[_0x243755]);
this['localTweens']['push'](_0x43ae40);

},'updateLocalTween':function(_0x5a8e9a){
for(var _0x409e12=0x0;
_0x409e12<this['localTweens']['length'];
_0x409e12++){
var _0x4bc43f=this['localTweens'][_0x409e12];
if(0x0<_0x4bc43f['delay'])_0x4bc43f['delay']-=_0x5a8e9a;
else{
_0x4bc43f['elapsed']+=_0x5a8e9a;
for(var _0x91bf49 in _0x4bc43f['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x4bc43f['deltaProperties'],_0x91bf49)){
var _0x50ea5b=_0x4bc43f['deltaProperties'][_0x91bf49],_0x33e693=_0x4bc43f['startProperties'][_0x91bf49],_0x3401ef=_0x4bc43f['easing'],_0x3bb20a=_0x4bc43f['elapsed']/_0x4bc43f['duration'];
0x1<_0x3bb20a&&(_0x3bb20a=0x1),_0x3bb20a=_0x3401ef(_0x3bb20a),_0x4bc43f['obj'][_0x91bf49]=_0x33e693+_0x50ea5b*_0x3bb20a;

}if(_0x4bc43f['elapsed']>=_0x4bc43f['duration']&&(this['localTweens']['splice'](_0x409e12,0x1),_0x409e12--,_0x4bc43f['onComplete']))_0x4bc43f['onComplete']();

}
}
},'quadOut':function(_0x259076){
return-_0x259076*(_0x259076-0x2);

},'quartOut':function(_0x5c257f){
return-(--_0x5c257f*_0x5c257f*_0x5c257f*_0x5c257f-0x1);

},'backOut':function(_0x259e3a){
return(_0x259e3a-=0x1)*_0x259e3a*(2.70158*_0x259e3a+1.70158)+0x1;

},'easeNone':function(_0x4fe500){
return _0x4fe500;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x51ed7b=ig['system']['context'];
_0x51ed7b['fillStyle']='#ffffff',_0x51ed7b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x51ed7b=0x0;
_0x51ed7b<this['objects']['length'];
_0x51ed7b++){
var _0x13aa8e=this['objects'][_0x51ed7b];
0x1<_0x13aa8e['alpha']&&(_0x13aa8e['alpha']=0x1);
if(0x0!=_0x13aa8e['scaleX']&&0x0!=_0x13aa8e['scaleY']&&0x0<_0x13aa8e['alpha'])this[_0x13aa8e['drawFunctionName']](_0x13aa8e);

}
}
},'drawLogoShield':function(_0x1b552d){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x4efff4=this['logoCanvas']['getContext']('2d'),_0x5841ef=this['logoCacheSize'],_0x3292a7=this['logoCacheSize'],_0x25ef28=0x0,_0x31798c=0x0;
_0x4efff4['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x4efff4['save'](),_0x4efff4['fillStyle']='#e35026',_0x4efff4['beginPath'](),_0x4efff4['moveTo'](_0x25ef28+0.06*_0x5841ef,_0x31798c),_0x4efff4['lineTo'](_0x25ef28+0.94*_0x5841ef,_0x31798c),_0x4efff4['lineTo'](_0x25ef28+0.86*_0x5841ef,_0x31798c+0.89*_0x3292a7),_0x4efff4['lineTo'](_0x25ef28+0.5*_0x5841ef,_0x31798c+_0x3292a7),_0x4efff4['lineTo'](_0x25ef28+0.14*_0x5841ef,_0x31798c+0.89*_0x3292a7),_0x4efff4['closePath'](),_0x4efff4['fill'](),_0x4efff4['fillStyle']='#ee652b',_0x4efff4['beginPath'](),_0x4efff4['moveTo'](_0x25ef28+0.5*_0x5841ef,_0x31798c+0.07*_0x3292a7),_0x4efff4['lineTo'](_0x25ef28+0.86*_0x5841ef,_0x31798c+0.07*_0x3292a7),_0x4efff4['lineTo'](_0x25ef28+0.79*_0x5841ef,_0x31798c+0.84*_0x3292a7),_0x4efff4['lineTo'](_0x25ef28+0.5*_0x5841ef,_0x31798c+0.92*_0x3292a7),_0x4efff4['closePath'](),_0x4efff4['fill'](),_0x4efff4['restore']();

}_0x5841ef=_0x1b552d['width']*_0x1b552d['scaleX'],_0x3292a7=_0x1b552d['height']*_0x1b552d['scaleY'],_0x25ef28=ig['system']['width']/0x2+_0x1b552d['x']-_0x5841ef/0x2,_0x31798c=ig['system']['height']/0x2+_0x1b552d['y']-_0x3292a7/0x2,_0x4efff4=ig['system']['context'],_0x4efff4['globalAlpha']=_0x1b552d['alpha'],_0x4efff4['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x25ef28,_0x31798c,_0x5841ef,_0x3292a7),_0x4efff4['globalAlpha']=0x1;

},'drawLetterM':function(_0x50a831){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x32acd9=this['mCanvas']['getContext']('2d'),_0x44d8ab=this['logoCacheSize'],_0xc756ce=this['logoCacheSize'],_0x3538c5=0x0,_0x3e9c8c=0x0;
_0x32acd9['save'](),_0x32acd9['fillStyle']='#ffffff',_0x32acd9['beginPath'](),_0x32acd9['moveTo'](_0x3538c5+0.25*_0x44d8ab,_0x3e9c8c+0.2*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.4*_0x44d8ab,_0x3e9c8c+0.2*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.5*_0x44d8ab,_0x3e9c8c+0.37*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.6*_0x44d8ab,_0x3e9c8c+0.2*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.75*_0x44d8ab,_0x3e9c8c+0.2*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.75*_0x44d8ab,_0x3e9c8c+0.7*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.6*_0x44d8ab,_0x3e9c8c+0.7*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.6*_0x44d8ab,_0x3e9c8c+0.45*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.5*_0x44d8ab,_0x3e9c8c+0.63*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.4*_0x44d8ab,_0x3e9c8c+0.45*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.4*_0x44d8ab,_0x3e9c8c+0.7*_0xc756ce),_0x32acd9['lineTo'](_0x3538c5+0.25*_0x44d8ab,_0x3e9c8c+0.7*_0xc756ce),_0x32acd9['closePath'](),_0x32acd9['fill'](),_0x32acd9['restore']();

}_0x32acd9=ig['system']['context'],_0x44d8ab=_0x50a831['width']*_0x50a831['scaleX'],_0xc756ce=_0x50a831['height']*_0x50a831['scaleY'],_0x3538c5=ig['system']['width']/0x2+_0x50a831['x']-_0x44d8ab/0x2,_0x3e9c8c=ig['system']['height']/0x2+_0x50a831['y']-_0xc756ce/0x2,_0x32acd9['globalAlpha']=_0x50a831['alpha'],_0x32acd9['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x3538c5,_0x3e9c8c,_0x44d8ab,_0xc756ce),_0x32acd9['globalAlpha']=0x1;

},'drawText':function(_0x4e9262){
if(ig['splashLogoFontLoaded']){
var _0xba6a67=ig['system']['context'],_0x292f3e=_0x4e9262['height']*_0x4e9262['scaleY'],_0x3f2e8e=ig['system']['width']/0x2+_0x4e9262['x'],_0x3e114f=ig['system']['height']/0x2+_0x4e9262['y'];
_0xba6a67['save'](),_0xba6a67['globalAlpha']=_0x4e9262['alpha'],_0x4e9262=Math['round'](0x73/0x98*_0x292f3e);
var _0x32d286=Math['round'](0x3e/0x98*_0x292f3e);
_0xba6a67['textAlign']='left',_0xba6a67['fillStyle']='#316198',_0xba6a67['font']=_0x4e9262+'px\x20logofont',_0xba6a67_0xba6a67['font']=_0x32d286+'px\x20logofont',_0xba6a67['fillText']('HTML5\x20gaming\x20solutions',_0x3f2e8e-0.02*_0x32d286,_0x3e114f+_0x292f3e-0.1*_0x32d286),_0xba6a67['globalAlpha']=0x1,_0xba6a67['restore']();

}
},'drawCover':function(_0x32ddc7){
var _0x1c78f9=ig['system']['context'],_0xfd4457=ig['system']['width']/0x2+_0x32ddc7['x'],_0x424651=ig['system']['height']/0x2+_0x32ddc7['y'];
_0x1c78f9['save'](),_0x1c78f9['globalAlpha']=_0x32ddc7['alpha'],_0x1c78f9['fillStyle']='#ffffff',_0x1c78f9['fillRect'](_0xfd4457-ig['system']['width']/0x2,_0x424651-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x1c78f9['globalAlpha']=0x1,_0x1c78f9['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x513c65=function(_0x9af8cf,_0x3c53b3){
document['addEventListener']?_0x9af8cf['addEventListener']('scroll',_0x3c53b3,!0x1):_0x9af8cf['attachEvent']('scroll',_0x3c53b3);

},_0x404f89=function(_0x1186af){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1186af)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x15a339=function(_0x1295bc,_0x397d1c){
_0x1295bc['a']['style']['cssText']='max-width:none;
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
font:'+_0x397d1c+';
';

},_0x1c2704=function(_0x49252b){
var _0x4ff265=_0x49252b['a']['offsetWidth'],_0x1f8fe7=_0x4ff265+0x64;
return _0x49252b['f']['style']['width']=_0x1f8fe7+'px',_0x49252b['c']['scrollLeft']=_0x1f8fe7,_0x49252b['b']['scrollLeft']=_0x49252b['b']['scrollWidth']+0x64,_0x49252b['g']!==_0x4ff265?(_0x49252b['g']=_0x4ff265,!0x0):!0x1;

},_0x4e4973=function(_0x5988ab,_0x2f01f3){
function _0x144f3c(){
var _0x345f22=_0x333d14;
_0x1c2704(_0x345f22)&&_0x345f22['a']['parentNode']&&_0x2f01f3(_0x345f22['g']);

}var _0x333d14=_0x5988ab;
_0x513c65(_0x5988ab['b'],_0x144f3c),_0x513c65(_0x5988ab['c'],_0x144f3c),_0x1c2704(_0x5988ab);

},_0x10aea3=function(_0x5013e7,_0x5bd976){
var _0x537233=_0x5bd976||{

};
this['family']=_0x5013e7,this['style']=_0x537233['style']||'normal',this['weight']=_0x537233['weight']||'normal',this['stretch']=_0x537233['stretch']||'normal';

},_0x294326=function(){
return null===_0x52fe38&&(_0x52fe38=!!document['fonts']),_0x52fe38;

},_0xd7d7e=function(){
if(null===_0x1ee104){
var _0x3b8d0e=document['createElement']('div');
try{
_0x3b8d0e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2c6789){

}_0x1ee104=''!==_0x3b8d0e['style']['font'];

}return _0x1ee104;

},_0x248684=function(_0x17d2c3,_0xe20dc1){
return[_0x17d2c3['style'],_0x17d2c3['weight'],_0xd7d7e()?_0x17d2c3['stretch']:'','100px',_0xe20dc1]['join']('\x20');

},_0x1b23ab=null,_0x2bad4c=null,_0x1ee104=null,_0x52fe38=null;
_0x10aea3['prototype']['load']=function(_0x4633bd,_0x1b98c4){
var _0x549bf2=this,_0x7c1985=_0x4633bd||'BESbswy',_0x2e93b2=0x0,_0x3ebb38=_0x1b98c4||0xbb8,_0xd1ab2f=new Date()['getTime']();
return new Promise(function(_0x46edd8,_0x3ca4e1){
var _0x4ad0d9;
if(_0x4ad0d9=_0x294326())null===_0x2bad4c&&(_0x294326()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4ad0d9=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2bad4c=!!_0x4ad0d9&&0x25b>parseInt(_0x4ad0d9[0x1],0xa)):_0x2bad4c=!0x1),_0x4ad0d9=!_0x2bad4c;
if(_0x4ad0d9){
_0x4ad0d9=new Promise(function(_0x2d7951,_0xdd2b2){
function _0x37e5f1(){
new Date()['getTime']()-_0xd1ab2f>=_0x3ebb38?_0xdd2b2(Error(''+_0x3ebb38+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x248684(_0x549bf2,'\x22'+_0x549bf2['family']+'\x22'),_0x7c1985)['then'](function(_0x2493e3){
0x1<=_0x2493e3['length']?_0x2d7951():setTimeout(_0x37e5f1,0x19);

},_0xdd2b2);

}_0x37e5f1();

});
var _0x1bf1be=new Promise(function(_0x3534ed,_0x583c78){
_0x2e93b2=setTimeout(function(){
_0x583c78(Error(''+_0x3ebb38+'ms\x20timeout\x20exceeded'));

},_0x3ebb38);

});
Promise['race']([_0x1bf1be,_0x4ad0d9])['then'](function(){
clearTimeout(_0x2e93b2),_0x46edd8(_0x549bf2);

},_0x3ca4e1);

}else{
var _0x339faf=function(){
function _0x1151f7(){
var _0x410cf4;
if(_0x410cf4=-0x1!=_0x5c4d53&&-0x1!=_0x2283c1||-0x1!=_0x5c4d53&&-0x1!=_0x8548bc||-0x1!=_0x2283c1&&-0x1!=_0x8548bc)(_0x410cf4=_0x5c4d53!=_0x2283c1&&_0x5c4d53!=_0x8548bc&&_0x2283c1!=_0x8548bc)||(null===_0x1b23ab&&(_0x410cf4=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1b23ab=!!_0x410cf4&&(0x218>parseInt(_0x410cf4[0x1],0xa)||0x218===parseInt(_0x410cf4[0x1],0xa)&&0xb>=parseInt(_0x410cf4[0x2],0xa))),_0x410cf4=_0x1b23ab&&(_0x5c4d53==_0x510ac5&&_0x2283c1==_0x510ac5&&_0x8548bc==_0x510ac5||_0x5c4d53==_0x59fbe3&&_0x2283c1==_0x59fbe3&&_0x8548bc==_0x59fbe3||_0x5c4d53==_0x37fc17&&_0x2283c1==_0x37fc17&&_0x8548bc==_0x37fc17)),_0x410cf4=!_0x410cf4;
_0x410cf4&&(_0xbf2fab['parentNode']&&_0xbf2fab['parentNode']['removeChild'](_0xbf2fab),clearTimeout(_0x2e93b2),_0x46edd8(_0x549bf2));

}function _0x2ccca8(){
if(new Date()['getTime']()-_0xd1ab2f>=_0x3ebb38)_0xbf2fab['parentNode']&&_0xbf2fab['parentNode']['removeChild'](_0xbf2fab),_0x3ca4e1(Error(''+_0x3ebb38+'ms\x20timeout\x20exceeded'));
else{
var _0x1f915d=document['hidden'];
if(!0x0===_0x1f915d||void 0x0===_0x1f915d)_0x5c4d53=_0x12d214['a']['offsetWidth'],_0x2283c1=_0x1a2193['a']['offsetWidth'],_0x8548bc=_0x222a33['a']['offsetWidth'],_0x1151f7();
_0x2e93b2=setTimeout(_0x2ccca8,0x32);

}
}var _0x12d214=new _0x404f89(_0x7c1985),_0x1a2193=new _0x404f89(_0x7c1985),_0x222a33=new _0x404f89(_0x7c1985),_0x5c4d53=-0x1,_0x2283c1=-0x1,_0x8548bc=-0x1,_0x510ac5=-0x1,_0x59fbe3=-0x1,_0x37fc17=-0x1,_0xbf2fab=document['createElement']('div');
_0xbf2fab['dir']='ltr',_0x15a339(_0x12d214,_0x248684(_0x549bf2,'sans-serif')),_0x15a339(_0x1a2193,_0x248684(_0x549bf2,'serif')),_0x15a339(_0x222a33,_0x248684(_0x549bf2,'monospace')),_0xbf2fab['appendChild'](_0x12d214['a']),_0xbf2fab['appendChild'](_0x1a2193['a']),_0xbf2fab['appendChild'](_0x222a33['a']),document['body']['appendChild'](_0xbf2fab),_0x510ac5=_0x12d214['a']['offsetWidth'],_0x59fbe3=_0x1a2193['a']['offsetWidth'],_0x37fc17=_0x222a33['a']['offsetWidth'],_0x2ccca8(),_0x4e4973(_0x12d214,function(_0x58466f){
_0x5c4d53=_0x58466f,_0x1151f7();

}),_0x15a339(_0x12d214,_0x248684(_0x549bf2,'\x22'+_0x549bf2['family']+'\x22,sans-serif')),_0x4e4973(_0x1a2193,function(_0x39762c){
_0x2283c1=_0x39762c,_0x1151f7();

}),_0x15a339(_0x1a2193,_0x248684(_0x549bf2,'\x22'+_0x549bf2['family']+'\x22,serif')),_0x4e4973(_0x222a33,function(_0x4a73a4){
_0x8548bc=_0x4a73a4,_0x1151f7();

}),_0x15a339(_0x222a33,_0x248684(_0x549bf2,'\x22'+_0x549bf2['family']+'\x22,monospace'));

};
document['body']?_0x339faf():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0xfe90d2(){
document['removeEventListener']('DOMContentLoaded',_0xfe90d2),_0x339faf();

}):document['attachEvent']('onreadystatechange',function _0x2b1bd6(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x2b1bd6),_0x339faf();

});

}
});

},'object'===typeof module?module['exports']=_0x10aea3:(window['FontFaceObserver']=_0x10aea3,window['FontFaceObserver']['prototype']['load']=_0x10aea3['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x10aea3=document['createElement']('style'),_0x10aea3['type']='text/css',_0x10aea3['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x10aea3),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.mjs-game')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening')['defines'](function(){
MJSGame=ig['Game']['extend']({
'name':'MJS-Game','version':'0.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':!0x1,'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'audio':!0x0,'best':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x4e8402=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x4e8402,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
})),ig['domHandler']['show'](_0x4e8402);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x38fd5f){
console['log'](_0x38fd5f);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!0x0,$('.ig_debug')['show']();

},'fpsCount':function(){
this['fpsTimer']||(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&0x0>this['fpsTimer']['delta']()?null!=this['fpsCounter']?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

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

},'showOverlay':function(_0x2ecc17){
for(i=0x0;
i<_0x2ecc17['length'];
i++)$('#'+_0x2ecc17[i])&&$('#'+_0x2ecc17[i])['show'](),document['getElementById'](_0x2ecc17[i])&&(document['getElementById'](_0x2ecc17[i])['style']['visibility']='visible');

},'hideOverlay':function(_0x1c26e7){
for(i=0x0;
i<_0x1c26e7['length'];
i++)$('#'+_0x1c26e7[i])&&$('#'+_0x1c26e7[i])['hide'](),document['getElementById'](_0x1c26e7[i])&&(document['getElementById'](_0x1c26e7[i])['style']['visibility']='hidden');

},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()));

},'updateWhilePaused':function(){
for(var _0x49964a=0x0;
_0x49964a<this['entities']['length'];
_0x49964a++)this['entities'][_0x49964a]['ignorePause']&&this['entities'][_0x49964a]['update']();

},'checkWhilePaused':function(){
for(var _0x4e732b={

},_0x566913=0x0;
_0x566913<this['entities']['length'];
_0x566913++){
var _0x34dc6e=this['entities'][_0x566913];
if(_0x34dc6e['ignorePause']&&!(_0x34dc6e['type']==ig['Entity']['TYPE']['NONE']&&_0x34dc6e['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x34dc6e['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x18eb0f={

},_0x39fa5a=Math['floor'](_0x34dc6e['pos']['y']/this['cellSize']),_0x4e17c1=Math['floor']((_0x34dc6e['pos']['x']+_0x34dc6e['size']['x'])/this['cellSize'])+0x1,_0x26da3f=Math['floor']((_0x34dc6e['pos']['y']+_0x34dc6e['size']['y'])/this['cellSize'])+0x1,_0x1924b1=Math['floor'](_0x34dc6e['pos']['x']/this['cellSize']);
_0x1924b1<_0x4e17c1;
_0x1924b1++)for(var _0x179fe9=_0x39fa5a;
_0x179fe9<_0x26da3f;
_0x179fe9++)if(_0x4e732b[_0x1924b1]){
if(_0x4e732b[_0x1924b1][_0x179fe9]){
for(var _0x4fa340=_0x4e732b[_0x1924b1][_0x179fe9],_0x49b2d9=0x0;
_0x49b2d9<_0x4fa340['length'];
_0x49b2d9++)_0x34dc6e['touches'](_0x4fa340[_0x49b2d9])&&!_0x18eb0f[_0x4fa340[_0x49b2d9]['id']]&&(_0x18eb0f[_0x4fa340[_0x49b2d9]['id']]=!0x0,ig['Entity']['checkPair'](_0x34dc6e,_0x4fa340[_0x49b2d9]));
_0x4fa340['push'](_0x34dc6e);

}else _0x4e732b[_0x1924b1][_0x179fe9]=[_0x34dc6e];

}else _0x4e732b[_0x1924b1]={

},_0x4e732b[_0x1924b1][_0x179fe9]=[_0x34dc6e];

}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'dctf':function(){
this['COPYRIGHT'];

},'clearCanvas':function(_0x514199,_0x75804f,_0x8f5aeb){
var _0x3ec346=_0x514199['canvas'];
_0x514199['clearRect'](0x0,0x0,_0x75804f,_0x8f5aeb),_0x3ec346['style']['display']='none',_0x3ec346['offsetHeight'],_0x3ec346['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']&&(this['debugEnable'](),this['viewDebug']&&(ig['system']['context']['fillStyle']='#000000',ig['system']['context']['globalAlpha']=0.35,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']),ig['system']['context']['globalAlpha']=0x1,this['debug']&&0x0<this['debug']['length']))){
for(i=0x0;
i<this['debug']['length'];
i++)ig['system']['context']['font']='10px\x20Arial',ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
},'debugCL':function(_0x3ee1db){
this['debug']?(0x32>this['debug']['length']||this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x3ee1db),this['debugLine']++):(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x3ee1db)),console['log'](_0x3ee1db);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2)),this['debugEnableTimer']&&0x0>this['debugEnableTimer']['delta']()?ig['input']['released']('click')&&(this['debugEnableTimer']=null):this['debugEnableTimer']&&0x0<this['debugEnableTimer']['delta']()&&(this['debugEnableTimer']=null,this['viewDebug']=this['viewDebug']?!0x1:!0x0);

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x523812=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x523812['save'](),_0x523812['textBaseline']='bottom',_0x523812['textAlign']='left',_0x523812['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x523812['fillStyle']=fillStyle||'#ffffff',_0x523812['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x523812['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.plugin')['requires']('plugins.handlers.size-handler','impact.game','impact.timer','impact.entity')['defines'](function(){
ig['SizeHandler']['inject']({
'minH':0x438,'minW':0x280,'portraitMode':!0x0,'sizeCalcs':function(){
var _0xda5ed6=window['innerWidth'],_0x113a49=window['innerHeight'],_0x37b067,_0x1bfb4b;
this['r0']=this['minW']/this['minH'],_0xda5ed6/_0x113a49<this['r0']?(_0x37b067=this['minW'],_0x1bfb4b=Math['round'](_0x37b067/_0xda5ed6*_0x113a49)):(_0x1bfb4b=this['minH'],_0x37b067=Math['round'](_0x1bfb4b/_0x113a49*_0xda5ed6)),ig['system']&&(this['dx']=(ig['system']['width']-_0x37b067)/0x2,this['dy']=(ig['system']['height']-_0x1bfb4b)/0x2,ig['system']['resize'](_0x37b067,_0x1bfb4b,this['scale'])),this['windowSize']=new Vector2(_0xda5ed6,_0x113a49),this['scaleRatioMultiplier']=new Vector2(_0xda5ed6/_0x37b067,_0x113a49/_0x1bfb4b),this['desktop']['actualResolution']=new Vector2(_0xda5ed6,_0x113a49),this['mobile']['actualResolution']=new Vector2(_0xda5ed6,_0x113a49),this['desktop']['actualSize']=new Vector2(_0xda5ed6,_0x113a49),this['mobile']['actualSize']=new Vector2(_0xda5ed6,_0x113a49),ig['game']?(ig['game']['midX']=ig['system']['width']/0x2,ig['game']['midY']=ig['system']['height']/0x2,ig['game']['screen']['x']+=this['dx'],ig['game']['screen']['y']+=this['dy'],ig['game']['update'](),ig['game']['draw'](),this['repositionEntities']()):ig['loader']&&ig['loader']['draw']();

},'repositionEntities':function(){
if(ig['game'])for(var _0x12f3c7=0x0,_0xfcf218=ig['game']['entities']['length'];
_0x12f3c7<_0xfcf218;
_0x12f3c7++){
var _0x475286=ig['game']['entities'][_0x12f3c7];
_0x475286&&'function'===typeof _0x475286['repos']&&_0x475286['repos']();

}
}
}),ig['Game']['inject']({
'update':function(){
this['parent']();
if(ig['input']['pressed']('click')){
for(var _0x5a2ad7=null,_0x4386d1=this['entities']['length']-0x1;
-0x1<_0x4386d1;
_0x4386d1--){
var _0x1711fb=this['entities'][_0x4386d1];
if(_0x1711fb['isClickable']){
if(_0x1711fb['underPointer']()){
if(!_0x5a2ad7||_0x5a2ad7['zIndex']<_0x1711fb['zIndex'])_0x5a2ad7=_0x1711fb;

}else _0x1711fb['isClicked']&&(_0x1711fb['isClicked']=!0x1);

}
}_0x5a2ad7&&'function'===typeof _0x5a2ad7['clicked']&&_0x5a2ad7['clicked']();

}if(ig['input']['released']('click')){
_0x5a2ad7=null;
for(_0x4386d1=this['entities']['length']-0x1;
-0x1<_0x4386d1;
_0x4386d1--)if(_0x1711fb=this['entities'][_0x4386d1],_0x1711fb['isClickable']&&_0x1711fb['underPointer']()&&(!_0x5a2ad7||_0x5a2ad7['zIndex']<_0x1711fb['zIndex']))_0x5a2ad7=_0x1711fb;
_0x5a2ad7&&'function'===typeof _0x5a2ad7['released']&&_0x5a2ad7['released']();

}
},'draw':function(){
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['parent']();

}
}),ig['Entity']['inject']({
'isClickable':!0x1,'zIndex':0x1,'underPointer':function(){
var _0x1cae87=ig['game']['io']['getClickPos']();
return this['containPoint']({
'x':_0x1cae87['x']+ig['game']['screen']['x'],'y':_0x1cae87['y']+ig['game']['screen']['y']
});

},'containPoint':function(_0xd22f12){
var _0x1d93b3=this['pos']['x'],_0x48d87f=_0x1d93b3+this['size']['x'],_0x18adbc=this['pos']['y'],_0x1cbc15=_0x18adbc+this['size']['y'];
return _0xd22f12['x']>_0x1d93b3&&_0xd22f12['x']<_0x48d87f&&_0xd22f12['y']>_0x18adbc&&_0xd22f12['y']<_0x1cbc15;

},'midX':function(){
return this['pos']['x']+this['size']['x']/0x2;

},'midY':function(){
return this['pos']['y']+this['size']['y']/0x2;

},'rightX':function(){
return this['pos']['x']+this['size']['x'];

},'bottomY':function(){
return this['pos']['y']+this['size']['y'];

},'center':function(){
return{
'x':this['midX'](),'y':this['midY']()
};

}
}),ig['Timer']['inject']({
'init':function(_0x3f8398,_0x16e4a9){
this['parent'](_0x3f8398),_0x16e4a9&&this['pause']();

},'reset':function(_0x40cd79){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0,_0x40cd79&&this['pause']();

}
}),ig['util']={
'pi2':0x2*Math['PI'],'pio2':Math['PI']/0x2,'lerp':function(_0x3d731f,_0x23df4c,_0x26ad68){
return _0x3d731f+(_0x23df4c-_0x3d731f)*_0x26ad68;

},'drawImageScaled':function(_0x5a68c3){
ig['system']['context']['drawImage'](_0x5a68c3['data'],0x0,0x0,_0x5a68c3['width'],_0x5a68c3['height'],0x0,0x0,ig['system']['width'],ig['system']['height']);

},'distance':function(_0x43751c,_0x4027e6){
return Math['sqrt'](Math['pow'](_0x43751c['x']-_0x4027e6['x'],0x2)+Math['pow'](_0x43751c['y']-_0x4027e6['y'],0x2));

},'distance2':function(_0xf59892,_0xac433c,_0x4aa843,_0x457399){
return Math['sqrt'](Math['pow'](_0x4aa843-_0xf59892,0x2)+Math['pow'](_0x457399-_0xac433c,0x2));

},'angle':function(_0x1945d7,_0x5df7ba){
return Math['atan2'](_0x5df7ba['y']-_0x1945d7['y'],_0x5df7ba['x']-_0x1945d7['x']);

},'angle2':function(_0x50eb7d,_0x5d547e,_0x16b2c6,_0x3eecdb){
return Math['atan2'](_0x3eecdb-_0x5d547e,_0x16b2c6-_0x50eb7d);

},'toRad':function(_0x989033){
return _0x989033/0xb4*Math['PI'];

},'toDeg':function(_0x3d512c){
return 0xb4*(_0x3d512c/Math['PI']);

},'rBetween':function(_0x387034,_0x8a7a2d){
return _0x387034+Math['random']()*(_0x8a7a2d-_0x387034);

},'iBetween':function(_0x540559,_0x292705){
return _0x540559+Math['floor'](Math['random']()*(_0x292705-_0x540559+0x1));

},'rArray':function(_0x345cf1){
var _0x57216e=Math['floor'](Math['random']()*_0x345cf1['length']);
return _0x345cf1[_0x57216e];

},'pick':function(_0x4c311b){
var _0xd5c67d=Math['floor'](Math['random']()*_0x4c311b['length']);
return _0x4c311b['splice'](_0xd5c67d,0x1)[0x0];

},'rget':function(_0x71d457){
var _0x43a6d9=Math['floor'](Math['random']()*_0x71d457['length']);
return _0x71d457[_0x43a6d9];

},'containPoint':function(_0x45c70f,_0x349743){
for(var _0x232f99,_0x2d8da1=0x0;
_0x2d8da1<_0x45c70f['length'];
_0x2d8da1++){
var _0x212d5f=_0x2d8da1+0x1;
_0x212d5f==_0x45c70f['length']&&(_0x212d5f=0x0);
var _0x3a09de=_0x45c70f[_0x2d8da1],_0x212d5f=_0x45c70f[_0x212d5f],_0x3a09de=(_0x349743['y']-_0x3a09de['y'])*(_0x212d5f['x']-_0x3a09de['x'])-(_0x349743['x']-_0x3a09de['x'])*(_0x212d5f['y']-_0x3a09de['y']);
if(0x0==_0x3a09de)break;
if(0x0===_0x2d8da1)_0x232f99=_0x3a09de;
else{
if(0x0>_0x232f99*_0x3a09de)return!0x1;

}
}return!0x0;

},'normalizeAngle':function(_0x197c13){
return _0x197c13-=Math['floor'](_0x197c13/ ig['util']['pi2'])*ig['util']['pi2'],0x0>_0x197c13&&(_0x197c13+=ig['util']['pi2']),_0x197c13;

},'collidingSquareCircle':function(_0x3ebf24,_0x528efd){
var _0x5f1b93=Math['abs'](_0x528efd['pos']['x']-(_0x3ebf24['pos']['x']+_0x3ebf24['half'])),_0x40a6e6=Math['abs'](_0x528efd['pos']['y']-(_0x3ebf24['pos']['y']+_0x3ebf24['half'])),_0x20c3dd=_0x528efd['r']+_0x3ebf24['half'];
if(_0x5f1b93>_0x20c3dd||_0x40a6e6>_0x20c3dd)return!0x1;
_0x20c3dd=_0x3ebf24['half']-_0x3ebf24['r'];
if(_0x5f1b93<=_0x20c3dd||_0x40a6e6<=_0x20c3dd)return!0x0;
return _0x5f1b93=Math['sqrt'](_0x5f1b93*_0x5f1b93+_0x40a6e6*_0x40a6e6),_0x40a6e6=Math['sqrt'](0x2*_0x3ebf24['half']*_0x3ebf24['half'])+_0x528efd['r'],_0x5f1b93<_0x40a6e6;

}
},ig['drawUtil']={
'fontStyle':function(_0x29efff,_0x256f38,_0x3d102c){
var _0x35f91e=ig['system']['context'];
_0x35f91e['font']=_0x29efff,_0x35f91e['fillStyle']=_0x256f38,_0x35f91e['textAlign']=_0x3d102c;

},'strokeStyle':function(_0x263732,_0x2ac717){
var _0x51a9d9=ig['system']['context'];
_0x51a9d9['strokeStyle']=_0x263732,_0x51a9d9['lineWidth']=_0x2ac717;

},'clearScreen':function(_0x2f0a81){
var _0x20749c=ig['system']['context'];
_0x20749c['fillStyle']=_0x2f0a81,_0x20749c['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'fillScreen':function(_0x30f2b8){
var _0x3926e2=ig['system']['context'];
_0x3926e2['fillStyle']=_0x30f2b8,_0x3926e2['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'roundRect':function(_0x1f1cfe,_0x2b2389,_0x58e103,_0x2d3630,_0x3105e8){
var _0x10a9df=ig['system']['context'];
return _0x10a9df['beginPath'](),_0x10a9df['moveTo'](_0x1f1cfe+_0x3105e8,_0x2b2389),_0x10a9df['arcTo'](_0x1f1cfe+_0x58e103,_0x2b2389,_0x1f1cfe+_0x58e103,_0x2b2389+_0x2d3630,_0x3105e8),_0x10a9df['arcTo'](_0x1f1cfe+_0x58e103,_0x2b2389+_0x2d3630,_0x1f1cfe,_0x2b2389+_0x2d3630,_0x3105e8),_0x10a9df['arcTo'](_0x1f1cfe,_0x2b2389+_0x2d3630,_0x1f1cfe,_0x2b2389,_0x3105e8),_0x10a9df['arcTo'](_0x1f1cfe,_0x2b2389,_0x1f1cfe+_0x58e103,_0x2b2389,_0x3105e8),_0x10a9df['closePath'](),_0x10a9df;

}
},EntityOverlay=ig['Entity']['extend']({
'zIndex':0x64,'alpha':0x0,'fadeOut':function(){
this['alpha']=0x1,this['tween']({
'alpha':0x0
},0.2,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'fadeIn':function(_0x173fbc){
this['alpha']=0x0,this['tween']({
'alpha':0x1
},0.2,{
'onComplete':function(){
'function'===typeof _0x173fbc&&_0x173fbc();

}['bind'](this)
})['start']();

},'draw':function(){
ig['drawUtil']['fillScreen']('rgba(0,0,0,'+this['alpha']+')');

}
}),ig['Director']['inject']({
'loadLevel':function(_0xa7aa0c){
var _0x416a65=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0);
return _0x416a65['fadeIn'](function(){
_0x416a65['kill'](),this['loadLevelOri'](_0xa7aa0c),_0x416a65=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0),_0x416a65['fadeOut']();

}['bind'](this)),!0x0;

},'loadLevelOri':function(_0x33dfce){
var _0x5d5dc4=ig['Fullscreen']['divs'],_0x130206;
for(_0x130206 in _0x5d5dc4)_0x5d5dc4=ig['domHandler']['getElementById']('#'+_0x130206),ig['domHandler']['hide'](_0x5d5dc4);
for(_0x130206 in ig['sizeHandler']['dynamicClickableEntityDivs'])_0x5d5dc4=ig['domHandler']['getElementById']('#'+_0x130206),ig['domHandler']['hide'](_0x5d5dc4);
return this['currentLevel']=_0x33dfce,this['game']['loadLevel'](this['levels'][_0x33dfce]),!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-play.png'),'repos':function(){
this['pos']['x']=ig['home']['btSkin']['pos']['x'],this['pos']['y']=ig['home']['btSkin']['pos']['y']-this['size']['y']-0x28;

},'callback':function(){
ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-skin')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSkin=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-skin.png'),'callback':function(){
ig['game']['director']['jumpTo'](LevelSkin);

},'repos':function(){
this['pos']['x']=ig['game']['midX']-this['halfSize']['x']+ig['game']['screen']['x'],this['pos']['y']=ig['system']['height']*(_SETTINGS['MoreGames']['Enabled']?0.61:0.7)-this['halfSize']['y']+ig['game']['screen']['y'],ig['home']['btPlay']&&ig['home']['btPlay']['repos'](),ig['home']['btMoreGames']&&ig['home']['btMoreGames']['repos']();

}
}),EntityButtonSkinSmall=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-skin-small.png'),'callback':function(){
this['popup']['hide']('shop');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.home')['requires']('game.entities.buttons.button-play','game.entities.buttons.button-skin')['defines'](function(){
EntityHomeControl=ig['Entity']['extend']({
'zIndex':0x0,'imageTitle':new ig['Image']('media/graphics/sprites/ui/title.png'),'bgColor':'#191f29','init':function(_0x2b0c07,_0x3d1d5e,_0x1d43cc){
this['parent'](_0x2b0c07,_0x3d1d5e,_0x1d43cc),ig['home']=this,ig['control']=null,ig['game']['currentLayer']=ig['game']['layers']['base'],this['title']={
'image':this['imageTitle'],'x':ig['game']['midX']-this['imageTitle']['width']/0x2,'y':0.18*ig['system']['height']
},ig['game']['spawnEntity'](EntityButtonAudio,0x0,0x0),this['btSkin']=ig['game']['spawnEntity'](EntityButtonSkin,0x0,0x0),this['btPlay']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0),this['btMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x0),ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
ig['drawUtil']['fillScreen'](this['bgColor']),this['title']['image']['draw'](this['title']['x'],this['title']['y']);

},'repos':function(){
this['title']['x']=ig['game']['midX']-this['imageTitle']['width']/0x2,this['title']['y']=0.18*ig['system']['height'];

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.home')['requires']('game.entities.controls.home')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.controls.skin')['requires']('game.entities.buttons.button')['defines'](function(){
EntitySkinControl=ig['Entity']['extend']({
'zIndex':0x0,'stage':{
'color':'#191f29','bgColor':'#606060','borderColor':'#828282','borderWidth':0xc,'shadowColor':'#333','x':0x0,'y':0x0
},'imageStar':new ig['Image']('media/graphics/sprites/ui/star.png'),'items':[new ig['Image']('media/graphics/sprites/shop/1.png'),new ig['Image']('media/graphics/sprites/shop/2.png'),new ig['Image']('media/graphics/sprites/shop/3.png'),new ig['Image']('media/graphics/sprites/shop/4.png'),new ig['Image']('media/graphics/sprites/shop/5.png'),new ig['Image']('media/graphics/sprites/shop/6.png'),new ig['Image']('media/graphics/sprites/shop/7.png'),new ig['Image']('media/graphics/sprites/shop/8.png'),new ig['Image']('media/graphics/sprites/shop/9.png'),new ig['Image']('media/graphics/sprites/shop/10.png'),new ig['Image']('media/graphics/sprites/shop/11.png'),new ig['Image']('media/graphics/sprites/shop/12.png')],'init':function(_0x4d1140,_0xdc607d,_0x2f862c){
this['parent'](_0x4d1140,_0xdc607d,_0x2f862c),ig['game']['currentLayer']=ig['game']['layers']['base'],this['repos'](),this['skins']=ig['game']['load']('skins'),this['currentItemId']=this['skins']['indexOf'](0x1),this['stars']=ig['game']['load']('stars'),_0x4d1140=this['items'][0x0]['width'],_0x4d1140+=0.2*_0x4d1140,_0xdc607d=ig['game']['midX']-0x2*_0x4d1140/0x2,_0x2f862c=ig['game']['midY']-0x3*_0x4d1140/0x2;
for(var _0xf33f2e=0x0;
0x4>_0xf33f2e;
_0xf33f2e++)for(var _0x425211=0x0;
0x3>_0x425211;
_0x425211++)ig['game']['spawnEntity'](EntityItem,_0xdc607d+_0x425211*_0x4d1140,_0x2f862c+_0xf33f2e*_0x4d1140,{
'itemId':0x3*_0xf33f2e+_0x425211,'_parent':this
});
this['alphaTimer']=new ig['Timer'](),this['timeGap']=0.1,this['btBack']=ig['game']['spawnEntity'](EntityButtonBack,0x0,0x0,{
'_parent':this
}),ig['game']['sortEntitiesDeferred']();

},'setCurrentItem':function(_0x219618){
this['currentItemId']=_0x219618['itemId'],this['selectedItem']['unselect'](),this['selectedItem']=_0x219618;

},'draw':function(){
ig['drawUtil']['fillScreen'](this['stage']['bgColor']);
var _0x402850=ig['system']['context'];
ig['drawUtil']['strokeStyle'](this['stage']['shadowColor'],this['stage']['borderWidth']),_0x402850['strokeRect'](this['stage']['borderX'],this['stage']['borderY'],this['stage']['w'],this['stage']['borderHeight']),_0x402850['strokeStyle']=this['stage']['borderColor'],_0x402850['strokeRect'](this['stage']['x'],this['stage']['borderY'],this['stage']['w'],this['stage']['borderHeight']),_0x402850['fillStyle']=this['stage']['color'],_0x402850['fillRect'](this['stage']['x'],this['stage']['y'],this['stage']['w'],this['stage']['h']),this['imageStar']['draw'](this['starX'],this['starY']),ig['drawUtil']['fontStyle']('50px\x20text','#FFF','right'),_0x402850['fillText'](this['stars'],this['textX'],this['textY']);

},'repos':function(){
this['stage']['w']=ig['sizeHandler']['minW'],this['stage']['h']=ig['system']['height'],this['stage']['borderHeight']=ig['system']['height']+0x28,this['stage']['borderY']=-0x14,this['stage']['x']=ig['game']['midX']-this['stage']['w']/0x2,this['stage']['borderX']=this['stage']['x']-0x2,this['stage']['midX']=this['stage']['x']+this['stage']['w']/0x2,this['starX']=this['stage']['x']+this['stage']['w']-this['imageStar']['width']-0xa,this['starY']=0xa,this['textX']=this['starX']-0xa,this['textY']=this['starY']+this['imageStar']['height']-0x5,this['btBack']&&this['btBack']['repos']();

},'getAlpha':function(_0xfa17a6){
return _0xfa17a6=(this['alphaTimer']['delta']()-_0xfa17a6*this['timeGap'])/this['timeGap'],0x0>_0xfa17a6?0x0:0x1<_0xfa17a6?0x1:_0xfa17a6;

}
}),EntityItem=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/shop/blank.png'),'imageStar':new ig['Image']('media/graphics/sprites/ui/star.png'),'zIndex':0x2,'alpha':0x0,'itemId':0x0,'isClickable':!0x1,'selected':!0x1,'init':function(_0x1de6da,_0x9387fa,_0x5be081){
this['parent'](_0x1de6da,_0x9387fa,_0x5be081),this['price']=this['_parent']['skins'][this['itemId']],0x1===this['price']&&(this['price']=0x0),0x0===this['price']&&(this['image']=this['_parent']['items'][this['itemId']]),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2,this['frame']={
'r':0.1*this['size']['x'],'w':this['size']['x']+0xa,'h':this['size']['y']+0xa,'x':this['pos']['x']-0x5,'y':this['pos']['y']-0x5
};
if(!this['_parent']['selectedItem']&&(this['selected']=this['itemId']===this['_parent']['currentItemId']))this['_parent']['selectedItem']=this;
0x0!==this['price']&&(_0x9387fa=this['image']['width']/0x2,_0x1de6da=this['pos']['x']+_0x9387fa,_0x9387fa=this['pos']['y']+_0x9387fa,this['starX']=_0x1de6da-this['imageStar']['width']-0x2,this['starY']=_0x9387fa-this['imageStar']['height']/0x2,this['textX']=_0x1de6da+0xa,this['textY']=_0x9387fa+0x14);

},'clicked':function(){
if(!this['selected']){
var _0x1e959a=!0x1;
0x0===this['price']?(_0x1e959a=!0x0,ig['soundHandler']['sfxPlayer']['play']('point')):this['_parent']['stars']>=this['price']&&(this['_parent']['stars']-=this['price'],ig['game']['save']('stars',this['_parent']['stars']),this['image']=this['_parent']['items'][this['itemId']],this['price']=0x0,_0x1e959a=!0x0,ig['soundHandler']['sfxPlayer']['play']('star')),_0x1e959a?(this['_parent']['setCurrentItem'](this),this['selected']=!0x0,this['_parent']['skins'][this['itemId']]=0x1,ig['game']['save']('skins',this['_parent']['skins'])):ig['soundHandler']['sfxPlayer']['play']('rejected');

}
},'unselect':function(){
this['selected']=!0x1,this['_parent']['skins'][this['itemId']]=0x0;

},'update':function(){
this['isClickable']||(this['alpha']=this['_parent']['getAlpha'](this['itemId']),0x1===this['alpha']&&(this['isClickable']=!0x0));

},'draw':function(){
var _0x75ee68=ig['system']['context'];
_0x75ee68['save'](),_0x75ee68['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x75ee68['globalAlpha']=this['alpha'],this['image']['draw'](this['pos']['x'],this['pos']['y']),this['selected']&&(ig['drawUtil']['strokeStyle']('#FF0',0x4),ig['drawUtil']['roundRect'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h'],this['frame']['r'])['stroke']()),0x0!==this['price']&&(this['imageStar']['draw'](this['starX'],this['starY']),ig['drawUtil']['fontStyle']('50px\x20text','#FFF','left'),_0x75ee68['fillText'](this['price'],this['textX'],this['textY'])),_0x75ee68['restore']();

}
}),EntityButtonBack=EntityButton['extend']({
'image':new ig['Image']('media/graphics/sprites/ui/bt-back.png'),'repos':function(){
this['pos']['x']=this['_parent']['stage']['x']+0xa+ig['game']['screen']['x'],this['pos']['y']=this['_parent']['stage']['y']+0xa+ig['game']['screen']['y'];

},'callback':function(){
ig['control']?ig['game']['director']['jumpTo'](LevelGame):ig['game']['director']['jumpTo'](LevelHome);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.skin')['requires']('game.entities.controls.skin')['defines'](function(){
LevelSkin={
'entities':[{
'type':'EntitySkinControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-audio')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonAudio=EntityButtonFix['extend']({
'images':{
'on':new ig['Image']('media/graphics/sprites/buttons/bt-audio-on.png'),'off':new ig['Image']('media/graphics/sprites/buttons/bt-audio-off.png')
},'zIndex':0x1e,'alwaysActive':!0x0,'isON':!0x0,'init':function(_0x2645fc,_0x1a0837,_0x2d3153){
this['isON']=ig['game']['load']('audio'),this['callback'](0x1),this['parent'](_0x2645fc,_0x1a0837,_0x2d3153);

},'switchImage':function(){
this['image']=this['images'][this['isON']?'on':'off'];

},'callback':function(_0x57567a){
_0x57567a||(this['isON']=!this['isON'],ig['game']['save']('audio',this['isON'])),this['isON']?ig['soundHandler']['unmuteSFX']():ig['soundHandler']['muteSFX'](),this['switchImage']();

},'repos':function(){
ig['home']?(this['pos']['x']=ig['system']['width']-this['size']['x']-0xf,this['pos']['y']=0xf):(this['pos']['x']=ig['system']['width']-this['size']['x']-0xf,this['pos']['y']=ig['system']['height']-this['size']['y']-0xf);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.obstacle')['requires']('impact.entity')['defines'](function(){
EntityObstacle=ig['Entity']['extend']({
'color':'#FFF','oType':'o','init':function(_0x463afe,_0x553d3f,_0x24734d){
this['parent'](_0x463afe,_0x553d3f,_0x24734d),this['initSetup'](),this['resetValues']();

},'initSetup':function(){

},'resetValues':function(){
this['limitY']=this['pos']['y']-ig['system']['height']-0x2*ig['control']['roller']['y0'],this['_killed']=!0x1,'block'==this['oType']?-0x1===ig['control']['blocks']['indexOf'](this['id'])&&ig['control']['blocks']['push'](this):'bar'==this['oType']&&-0x1===ig['control']['bars']['indexOf'](this['id'])&&ig['control']['bars']['push'](this);

},'update':function(){
ig['control']['gameOver']||(this['selfUpdate'](),ig['game']['screen']['y']<this['limitY']&&this['kill']());

},'selfUpdate':function(){

},'draw':function(){

},'reset':function(_0x495f44,_0x359631,_0x4c2b49){
this['parent'](_0x495f44,_0x359631,_0x4c2b49),this['resetValues']();

},'kill':function(){
this['_killed']=!0x0;
var _0x295eb7;
'block'==this['oType']?(_0x295eb7=ig['control']['blocks']['indexOf'](this['id']),-0x1!=_0x295eb7&&ig['control']['blocks']['splice'](_0x295eb7,0x1)):'bar'==this['oType']&&(_0x295eb7=ig['control']['bars']['indexOf'](this['id']),-0x1!=_0x295eb7&&ig['control']['bars']['splice'](_0x295eb7,0x1)),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.block')['requires']('game.entities.objs.obstacle')['defines'](function(){
EntityBlock=EntityObstacle['extend']({
'color':'#FF0','scale':0x1,'oType':'block','initSetup':function(){
this['size']['x']=this['size']['y']=ig['control']['roller']['y0'],this['half']=this['size']['x']/0x2,this['r']=this['size']['x']/0x7;

},'resetValues':function(){
this['color']='rgb('+ig['util']['iBetween'](0x96,0xff)+','+ig['util']['iBetween'](0x96,0xff)+','+ig['util']['iBetween'](0x96,0xff)+')';
var _0x2a1586=Math['ceil'](0.1*ig['control']['maxValue']);
this['value']=ig['util']['iBetween'](_0x2a1586,ig['control']['maxValue']),this['x0']=this['pos']['x']-ig['player']['r'],this['x1']=this['rightX']()+ig['player']['r'],this['centerX']=this['midX'](),this['y0']=this['bottomY']()-ig['player']['r'],this['y1']=this['y0']+ig['player']['size']+0x8,this['scale']=0x1,this['colliding']=!0x1,this['parent']();

},'checkPlayer':function(){
if(this['_killed'])return!0x0;
var _0x40fa7d=!0x0;
return this['colliding']?(this['scale']=ig['util']['lerp'](this['scale'],0x1,0.32),0.02>0x1-this['scale']&&(this['colliding']=!0x1,this['scale']=0x1),ig['player']['stopY']=!0x0):ig['util']['collidingSquareCircle'](this,ig['player'])&&(ig['player']['pos']['y']<this['y0']?(ig['player']['touching'](this),_0x40fa7d=!0x1):(this['colliding']=!0x0,ig['soundHandler']['sfxPlayer']['play']('touch'),this['scale']=0.93,ig['player']['grow'](-0x1),ig['player']['pos']['y']=this['y1'],ig['player']['stopY']=!0x0,this['value']--,0x0>=this['value']&&this['kill']())),_0x40fa7d;

},'draw':function(){
var _0x39a857=ig['system']['context'];
_0x39a857['save'](),_0x39a857['translate'](this['pos']['x']+this['half']-ig['game']['screen']['x'],this['pos']['y']+this['half']-ig['game']['screen']['y']),_0x39a857['fillStyle']=this['color'],this['colliding']&&_0x39a857['scale'](this['scale'],this['scale']),ig['drawUtil']['roundRect'](-this['half'],-this['half'],this['size']['x'],this['size']['y'],this['r'])['fill'](),ig['drawUtil']['fontStyle']('45px\x20text','#000','center'),_0x39a857['fillText'](this['value'],0x0,0xe),_0x39a857['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.star')['requires']('game.entities.objs.obstacle')['defines'](function(){
EntityStar=EntityObstacle['extend']({
'zIndex':0x2,'image':new ig['Image']('media/graphics/sprites/ui/star.png'),'scale':{
'x':0x1,'y':0x1
},'initSetup':function(){
this['imagePos']={
'x':-this['image']['width']/0x2,'y':-this['image']['height']/0x2
},this['size']=this['image']['width'];

},'selfUpdate':function(){
if(this['_killed'])return!0x0;
ig['util']['distance'](this['pos'],ig['player']['pos'])<this['size']&&(ig['player']['collectStar'](),ig['game']['spawnEntity'](EntityParticles,this['pos']['x'],this['pos']['y'],{
'forStar':!0x0
}),this['kill'](),ig['soundHandler']['sfxPlayer']['play']('star'));

},'draw':function(){
var _0x1c2c46=ig['system']['context'];
_0x1c2c46['save'](),_0x1c2c46['translate'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y']),this['image']['draw'](this['imagePos']['x'],this['imagePos']['y']),_0x1c2c46['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.point')['requires']('game.entities.objs.star')['defines'](function(){
EntityPoint=EntityObstacle['extend']({
'zIndex':0x2,'color':'#FF0','initSetup':function(){
this['r']=ig['control']['radius'],this['size']=0x2*this['r'],this['textY']=1.5*-this['r'];

},'resetValues':function(){
if(0.15>Math['random']())ig['game']['spawnEntity'](EntityStar,this['pos']['x'],this['pos']['y']),this['kill']();
else{
var _0x2c5956=Math['round'](ig['control']['maxValue']*(0x23<ig['player']['value']?0.4:0x1)/0x6),_0x1716c1=Math['ceil'](0.1*_0x2c5956);
this['value']=ig['util']['iBetween'](_0x1716c1,_0x2c5956),this['parent']();

}
},'selfUpdate':function(){
if(this['_killed'])return!0x0;
ig['util']['distance'](this['pos'],ig['player']['pos'])<this['size']&&(ig['player']['grow'](this['value']),this['kill'](),ig['soundHandler']['sfxPlayer']['play']('point'));

},'draw':function(){
var _0x4b4e19=ig['system']['context'];
_0x4b4e19['save'](),_0x4b4e19['translate'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y']),_0x4b4e19['fillStyle']=this['color'],_0x4b4e19['beginPath'](),_0x4b4e19['arc'](0x0,0x0,this['r'],0x0,ig['util']['pi2']),_0x4b4e19['fill'](),ig['drawUtil']['fontStyle']('30px\x20text','#FFF','center'),_0x4b4e19['fillText'](this['value'],0x0,this['textY']),_0x4b4e19['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.particles')['requires']('impact.entity')['defines'](function(){
EntityParticles=ig['Entity']['extend']({
'zIndex':0x12,'num':0x14,'speedRate':0xa,'alpha':0x1,'forStar':!0x1,'init':function(_0x270d9e,_0x30e591,_0x440190){
this['parent'](_0x270d9e,_0x30e591,_0x440190),this['vertices']=[];
var _0x3ae5dd;
_0x270d9e=ig['util']['pi2'];
for(_0x30e591=0x0;
_0x30e591<this['num'];
_0x30e591++)_0x440190=ig['util']['rBetween'](0x0,_0x270d9e),_0x3ae5dd=(0x32*Math['random']()+0x7)*this['speedRate'],_0x440190={
'x':this['pos']['x'],'y':this['pos']['y'],'r':ig['util']['rBetween'](0x2,0x5),'vx':_0x3ae5dd*Math['cos'](_0x440190),'vy':_0x3ae5dd*Math['sin'](_0x440190),'c':this['forStar']?'#FF0':'rgb('+ig['util']['rBetween'](0xc8,0xff)+','+ig['util']['rBetween'](0xc8,0xff)+','+ig['util']['rBetween'](0xc8,0xff)+')'
},this['vertices']['push'](_0x440190);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
for(var _0xccc026=0x0;
_0xccc026<this['num'];
_0xccc026++){
var _0x5c8db0=this['vertices'][_0xccc026];
_0x5c8db0['x']+=_0x5c8db0['vx']*ig['system']['tick'],_0x5c8db0['y']+=_0x5c8db0['vy']*ig['system']['tick'];

}this['alpha']=ig['util']['lerp'](this['alpha'],0x0,0.05),0.3>this['alpha']&&this['kill']();

},'draw':function(){
var _0x370d10=ig['system']['context'];
_0x370d10['save'](),_0x370d10['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),_0x370d10['globalAlpha']=this['alpha'];
for(var _0x296268=0x0;
_0x296268<this['num'];
_0x296268++){
var _0x717b4b=this['vertices'][_0x296268];
_0x370d10['beginPath'](),_0x370d10['arc'](_0x717b4b['x'],_0x717b4b['y'],_0x717b4b['r'],0x0,ig['util']['pi2']),_0x370d10['fillStyle']=_0x717b4b['c'],_0x370d10['fill']();

}_0x370d10['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-reward')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReward=EntityButtonFix['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-reward.png'),'alpha':0x0,'extraInit':function(){
this['countdown']=new ig['Timer'](0x3),this['text']=_STRINGS['Game']['SaveMe'],this['textX']=0x2e,this['textY']=0xa,this['tween']({
'alpha':0x1
},0.2)['start']();

},'callback':function(){
this['enabled']=!0x1,this['showRewardedVideo'](),this['kill']();

},'repos':function(){
this['pos']['x']=ig['game']['midX']-this['halfSize']['x'],this['pos']['y']=ig['game']['midY']-this['halfSize']['y'];

},'draw':function(){
var _0x3d80bd=ig['system']['context'];
_0x3d80bd['save'](),_0x3d80bd['globalAlpha']=this['alpha'],ig['drawUtil']['fillScreen']('rgba(0,0,0,0.7'),_0x3d80bd['translate'](ig['system']['getDrawPos'](this['pos']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']+this['halfSize']['y'])),_0x3d80bd['scale'](this['scale']['x'],this['scale']['y']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),ig['drawUtil']['fontStyle']('40px\x20text','white','center'),_0x3d80bd['fillText'](this['text'],this['textX'],this['textY']),_0x3d80bd['font']='160px\x20text';
var _0x475f8b=-Math['floor'](this['countdown']['delta']());
0x0>_0x475f8b&&(_0x475f8b=0x0,ig['game']['spawnEntity'](EntityPopupOver,0x0,0x0),this['kill']()),_0x3d80bd['fillText'](_0x475f8b,0x0,-0x64),_0x3d80bd['restore']();

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!0x0);

},'rewardedVideoResult':function(_0xaad480){
_0xaad480?ig['control']['resumeGame']():ig['game']['spawnEntity'](EntityPopupOver,0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.player')['requires']('game.entities.objs.particles','game.entities.buttons.button-reward')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'zIndex':0x2,'value':0x0,'trail':[],'tail':[],'skins':[[new ig['Image']('media/graphics/sprites/skins/option1.png')],[new ig['Image']('media/graphics/sprites/skins/option2_a.png'),new ig['Image']('media/graphics/sprites/skins/option2_b.png')],[new ig['Image']('media/graphics/sprites/skins/option12_a.png'),new ig['Image']('media/graphics/sprites/skins/option12_b.png'),new ig['Image']('media/graphics/sprites/skins/option12_c.png'),new ig['Image']('media/graphics/sprites/skins/option12_d.png'),new ig['Image']('media/graphics/sprites/skins/option12_e.png'),new ig['Image']('media/graphics/sprites/skins/option12_f.png')],[new ig['Image']('media/graphics/sprites/skins/option3.png')],[new ig['Image']('media/graphics/sprites/skins/option4.png')],[new ig['Image']('media/graphics/sprites/skins/option5_a.png'),new ig['Image']('media/graphics/sprites/skins/option5_b.png'),new ig['Image']('media/graphics/sprites/skins/option5_c.png'),new ig['Image']('media/graphics/sprites/skins/option5_d.png'),new ig['Image']('media/graphics/sprites/skins/option5_e.png'),new ig['Image']('media/graphics/sprites/skins/option5_f.png')],[new ig['Image']('media/graphics/sprites/skins/option6_a.png'),new ig['Image']('media/graphics/sprites/skins/option6_b.png'),new ig['Image']('media/graphics/sprites/skins/option6_c.png'),new ig['Image']('media/graphics/sprites/skins/option6_d.png'),new ig['Image']('media/graphics/sprites/skins/option6_e.png'),new ig['Image']('media/graphics/sprites/skins/option6_f.png')],[new ig['Image']('media/graphics/sprites/skins/option7_a.png'),new ig['Image']('media/graphics/sprites/skins/option7_b.png')],[new ig['Image']('media/graphics/sprites/skins/option8.png')],[new ig['Image']('media/graphics/sprites/skins/option9.png')],[new ig['Image']('media/graphics/sprites/skins/option10.png')],[new ig['Image']('media/graphics/sprites/skins/option11_a.png'),new ig['Image']('media/graphics/sprites/skins/option11_b.png'),new ig['Image']('media/graphics/sprites/skins/option11_c.png'),new ig['Image']('media/graphics/sprites/skins/option11_d.png')]],'skinId':0x1,'init':function(_0x18a2e5,_0x425713,_0x222ff7){
this['parent'](_0x18a2e5,_0x425713,_0x222ff7),this['skinId']=ig['game']['load']('skins')['indexOf'](0x1),this['setupSkin'](),this['textY']=1.5*-this['r'],this['targetX']=this['pos']['x'],this['snakeLength']=0.22*this['size'],this['maxLength']=0x19*this['size'],this['repos'](_0x222ff7['resume']),this['trail']['push']({
'x':this['pos']['x'],'y':this['pos']['y']
}),this['grow'](0x5),this['lastPos']={

},this['isDead']=!0x1;

},'setupSkin':function(){
this['images']=this['skins'][this['skinId']],this['imageHead']=this['images'][0x0],this['size']=this['imageHead']['width'],this['r']=this['size']/0x2,this['maxId']=this['images']['length']-0x1;
if(0x1===this['skinId']||0x1<this['maxId']&&0x2!==this['skinId']){
this['maxId']=0x18;
for(var _0x4c3fb4=0x19-this['images']['length'],_0x2c4b32=this['images']['slice'](),_0x5ae467=0x0;
_0x5ae467<_0x4c3fb4;
_0x5ae467++)0x1===this['skinId']?this['images']['push'](_0x2c4b32[_0x5ae467%0x2]):this['images']['push'](ig['util']['rget'](_0x2c4b32));

}this['imageTail']=this['images'][this['maxId']];

},'grow':function(_0xcbe90c){
this['value']+=_0xcbe90c,this['value']>ig['control']['maxLength']&&(ig['control']['maxLength']=this['value']),this['snakeLength']+=_0xcbe90c*this['size'],0x0>_0xcbe90c&&ig['game']['spawnEntity'](EntityParticles,this['pos']['x'],this['pos']['y']),0x0>this['value']&&!this['isDead']&&(this['isDead']=!0x0,ig['control']['savedTime']=ig['system']['clock']['delta'](),ig['control']['savedY']=this['pos']['y'],_SETTINGS['RewardedVideo']['Enabled']?ig['game']['spawnEntity'](EntityButtonReward,0x0,0x0):ig['game']['spawnEntity'](EntityPopupOver,0x0,0x0),this['kill'](),ig['control']['gameOver']=!0x0);

},'checkLength':function(){
var _0x6f0477=0x0,_0x732199=this['trail']['length'];
if(0x1<_0x732199){
for(_0x732199-=0x1;
0x0<_0x732199;
_0x732199--)if(_0x6f0477+=ig['util']['distance'](this['trail'][_0x732199],this['trail'][_0x732199-0x1]),_0x6f0477>this['maxLength']||_0x6f0477>this['snakeLength']){
this['trail']=this['trail']['slice'](_0x732199-0x1);
break;

}
}
},'touching':function(_0x2a9cc5){
_0x2a9cc5=this['pos']['x']<_0x2a9cc5['centerX']?_0x2a9cc5['x0']:_0x2a9cc5['x1'],_0x2a9cc5<this['minX']?_0x2a9cc5=this['minX']:_0x2a9cc5>this['maxX']&&(_0x2a9cc5=this['maxX']),this['pos']['x']=this['x0']=_0x2a9cc5;

},'update':function(){
if(!ig['control']['gameOver']){
this['lastPos']['x']=this['pos']['x'],this['lastPos']['y']=this['pos']['y'];
var _0x543ee0=0.0166667<ig['system']['tick']?0.0166667:ig['system']['tick'];
this['stopY']?this['stopY']=!0x1:this['pos']['y']-=ig['control']['roller']['speed']*_0x543ee0,ig['game']['screen']['y']=ig['util']['lerp'](ig['game']['screen']['y'],this['pos']['y']-this['dy'],0.1),ig['input']['state']('click')&&this['notInDeadAreas']()&&(this['targetX']=ig['game']['io']['getClickPos']()['x']+ig['game']['screen']['x'],this['targetX']<this['minX']?this['targetX']=this['minX']:this['targetX']>this['maxX']&&(this['targetX']=this['maxX']));
for(var _0x543ee0=ig['util']['lerp'](this['pos']['x'],this['targetX'],0.11),_0x244fc8=!0x1,_0x44fe62=0x0;
_0x44fe62<ig['control']['bars']['length'];
_0x44fe62++)if(_0x244fc8=ig['control']['bars'][_0x44fe62]['checkPlayer'](_0x543ee0)){
this['pos']['x']=_0x244fc8['x'];
break;

}_0x244fc8||(this['pos']['x']=_0x543ee0);
for(_0x44fe62=0x0;
_0x44fe62<ig['control']['blocks']['length'];
_0x44fe62++)ig['control']['blocks'][_0x44fe62]['checkPlayer']();
this['trail']['push']({
'x':this['pos']['x'],'y':this['pos']['y']
}),this['checkLength'](),this['tail']=[];
if(0x0<this['value'])for(var _0x543ee0=this['trail']['length']-0x1,_0x244fc8=ig['copy'](this['trail'][_0x543ee0]),_0x44fe62=ig['copy'](this['trail'][--_0x543ee0]),_0x17ac04,_0x26ce59,_0x1d5853=this['value'],_0x8a77c5;
0x0<_0x1d5853;
){
_0x1d5853--;
if(0x0===_0x543ee0)_0x17ac04=_0x44fe62['x'],_0x26ce59=_0x44fe62['y'];
else{
if(_0x8a77c5=ig['util']['distance'](_0x244fc8,_0x44fe62),_0x8a77c5===this['size'])_0x17ac04=_0x244fc8['x']=_0x44fe62['x'],_0x26ce59=_0x244fc8['y']=_0x44fe62['y'],_0x44fe62=ig['copy'](this['trail'][--_0x543ee0]);
else{
if(_0x8a77c5>this['size'])_0x26ce59=ig['util']['angle'](_0x244fc8,_0x44fe62),_0x244fc8['x']=_0x17ac04=_0x244fc8['x']+_0x8a77c5*Math['cos'](_0x26ce59),_0x244fc8['y']=_0x26ce59=_0x244fc8['y']+_0x8a77c5*Math['sin'](_0x26ce59);
else{
_0x8a77c5=this['size']-_0x8a77c5;
for(var _0x227fe6=!0x0;
_0x227fe6;
){
_0x244fc8['x']=_0x44fe62['x'],_0x244fc8['y']=_0x44fe62['y'],_0x44fe62=ig['copy'](this['trail'][--_0x543ee0]);
if(0x0===_0x543ee0){
_0x17ac04=_0x244fc8['x'],_0x26ce59=_0x244fc8['y'];
break;

}var _0x517c6d=ig['util']['distance'](_0x244fc8,_0x44fe62);
_0x517c6d<_0x8a77c5?_0x8a77c5-=_0x517c6d:(_0x227fe6=!0x1,_0x26ce59=ig['util']['angle'](_0x244fc8,_0x44fe62),_0x244fc8['x']=_0x17ac04=_0x244fc8['x']+_0x8a77c5*Math['cos'](_0x26ce59),_0x244fc8['y']=_0x26ce59=_0x244fc8['y']+_0x8a77c5*Math['sin'](_0x26ce59));

}
}
}
}this['tail']['push']({
'x':_0x17ac04,'y':_0x26ce59
});

}
}
},'draw':function(){
var _0x54d2d8=ig['system']['context'];
_0x54d2d8['save'](),_0x54d2d8['translate'](-ig['game']['screen']['x'],-ig['game']['screen']['y']),ig['drawUtil']['fontStyle']('30px\x20text','#FFF','center'),_0x54d2d8['fillText'](this['value'],this['pos']['x'],this['pos']['y']+this['textY']);
for(var _0xc325a6=0x0;
_0xc325a6<this['tail']['length'];
_0xc325a6++){
var _0x3cbb71=this['tail'][_0xc325a6],_0x3c8298=_0xc325a6+0x1;
(_0x3c8298>this['maxId']?this['imageTail']:this['images'][_0x3c8298])['draw'](_0x3cbb71['x']-this['r'],_0x3cbb71['y']-this['r']);

}this['imageHead']['draw'](this['pos']['x']-this['r'],this['pos']['y']-this['r']),_0x54d2d8['restore']();

},'repos':function(_0x5b816c){
this['minX']=ig['game']['midX']-ig['sizeHandler']['minW']/0x2+this['r']+ig['game']['screen']['x'],this['maxX']=this['minX']+ig['sizeHandler']['minW']-this['size'],this['dy']=0.6*ig['control']['stage']['h'],'undefined'===typeof _0x5b816c&&!ig['ua']['mobile']&&(this['pos']['y']=this['dy']+ig['game']['screen']['y']);

},'collectStar':function(){
ig['game']['save']('stars',++ig['game']['stars']);

},'notInDeadAreas':function(){
if(ig['control']['btAudio']['underPointer']())return!0x1;
var _0x520199=ig['game']['io']['getClickPos']();
return 0x50<_0x520199['x']-ig['control']['stage']['x']||0x3c<_0x520199['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'image':new ig['Image']('media/graphics/sprites/ui/panel.png'),'scale':0.01,'delayShown':0x1,'overlayAlpha':0x0,'zIndex':0x14,'title':_STRINGS['Game']['Settings'],'titleFont':'52px\x20title','entities':[],'showDt':0.7,'init':function(_0x55a4da,_0x2601fb,_0x32886d){
this['parent'](_0x55a4da,_0x2601fb,_0x32886d),this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height'],this['halfSize']={
'x':this['size']['x']/0x2,'y':this['size']['y']/0x2
},this['pos']['x']=ig['game']['midX']-this['halfSize']['x']+ig['game']['screen']['x'],this['pos']['y']=-this['size']['y']-0x32+ig['game']['screen']['y'],this['titleY']=-this['halfSize']['y']-0x28,ig['game']['currentLayer']=ig['game']['layers']['popup'],this['addEntities'](),ig['game']['sortEntitiesDeferred'](),this['show']();

},'addEntities':function(){

},'show':function(){
this['tween']({
'pos':{
'y':ig['game']['midY']-this['halfSize']['y']+ig['game']['screen']['y']
},'overlayAlpha':0.7,'scale':0x1
},this['showDt'],{
'delay':this['delayShown'],'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['callbackIn']();

}['bind'](this)
})['start']();

},'hide':function(_0x3684f1){
ig['game']['currentLayer']=ig['game']['layers']['buttonDisabled'],this['tween']({
'pos':{
'y':ig['game']['screen']['y']-this['size']['y']-0x32
},'scale':0.3,'overlayAlpha':0x0
},0.4,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
ig['game']['currentLayer']=ig['game']['layers']['base'],this['callback'](_0x3684f1),this['kill']();

}['bind'](this)
})['start']();

},'draw':function(){
var _0x15fa0b=ig['system']['context'];
_0x15fa0b['fillStyle']='rgba(0,0,0,'+this['overlayAlpha']+')',_0x15fa0b['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x15fa0b['save'](),_0x15fa0b['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']+this['halfSize']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']+this['halfSize']['y'])),_0x15fa0b['scale'](this['scale'],this['scale']),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),this['drawText'](_0x15fa0b),this['drawEntities'](_0x15fa0b),_0x15fa0b['restore']();

},'callback':function(){

},'callbackIn':function(){

},'drawText':function(_0x571697){
_0x571697['fillStyle']='#FFFFFF',_0x571697['font']=this['titleFont'],_0x571697['textAlign']='center',_0x571697['fillText'](this['title'],0x0,this['titleY']);

},'drawEntities':function(_0x34c6d3){
for(var _0x26a9f7=0x0;
_0x26a9f7<this['entities']['length'];
_0x26a9f7++)this['entities'][_0x26a9f7]['subDraw'](_0x34c6d3);

},'kill':function(){
for(var _0x9deb4e=0x0;
_0x9deb4e<this['entities']['length'];
_0x9deb4e++)this['entities'][_0x9deb4e]['kill']();
this['btMoreGames']&&this['btMoreGames']['kill'](),this['parent']();

},'repos':function(){
this['pos']['x']=ig['game']['midX']-this['halfSize']['x']+ig['game']['screen']['x'],this['pos']['y']=ig['game']['midY']-this['halfSize']['y']+ig['game']['screen']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-replay.png'),'callback':function(){
this['popup']['hide']('replay');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-home.png'),'callback':function(){
this['popup']['hide']('home');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-over')['requires']('game.entities.popups.popup','game.entities.buttons.button-replay','game.entities.buttons.button-skin','game.entities.buttons.button-home')['defines'](function(){
EntityPopupOver=EntityPopup['extend']({
'delayShown':0.6,'font':'39px\x20text','titleFont':'58px\x20title','addEntities':function(){
this['title']=_STRINGS['Game']['Over'];
var _0x5c821b=this['zIndex']+0x1,_0x57b4e1=this['halfSize']['y']+0x28;
this['entities']['push'](ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0,{
'popup':this,'dx':-207.5,'dy':_0x57b4e1,'zIndex':_0x5c821b
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonSkinSmall,0x0,0x0,{
'popup':this,'dx':-52.5,'dy':_0x57b4e1,'zIndex':_0x5c821b
})),this['entities']['push'](ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'popup':this,'dx':102.5,'dy':_0x57b4e1,'zIndex':_0x5c821b
}));
var _0x5c821b=ig['control']['maxLength']+0x1,_0x57b4e1=parseFloat((ig['control']['savedTime']-ig['control']['startTime'])['toFixed'](0x1)),_0x156395=0x64*_0x5c821b+0xa*_0x57b4e1,_0x97b70d=ig['game']['load']('best'),_0x1079f6=_STRINGS['Game']['Best']+_0x97b70d['toLocaleString']();
_0x156395>_0x97b70d&&(_0x1079f6=_STRINGS['Game']['NewBest'],ig['game']['save']('best',_0x156395)),this['texts']=[{
'text':_STRINGS['Game']['MaxLength']+_0x5c821b,'y':-0x6e
},{
'text':_STRINGS['Game']['Lifetime']+_0x57b4e1+'s','y':-0x28
},{
'text':_STRINGS['Game']['Score']+_0x156395['toLocaleString'](),'y':0x37
},{
'text':_0x1079f6,'y':0x82
}];

},'drawText':function(_0x5c6c15){
this['parent'](_0x5c6c15),_0x5c6c15['font']=this['font'],_0x5c6c15['fillStyle']='#222';
for(var _0x538e2e=0x0;
_0x538e2e<this['texts']['length'];
_0x538e2e++){
var _0x26f57f=this['texts'][_0x538e2e];
0x2===_0x538e2e?(_0x5c6c15['fillStyle']='#111',_0x5c6c15['font']='42px\x20text'):0x3===_0x538e2e&&(_0x5c6c15['fillStyle']='#000',_0x5c6c15['font']='48px\x20text'),_0x5c6c15['fillText'](_0x26f57f['text'],0x0,_0x26f57f['y']);

}
},'callback':function(_0x282bc3){
switch(_0x282bc3){
case'home':ig['game']['director']['jumpTo'](LevelHome);
break;
case'replay':ig['game']['director']['reloadLevel']();
break;
case'shop':ig['game']['director']['jumpTo'](LevelSkin);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objs.bar')['requires']('game.entities.objs.obstacle')['defines'](function(){
EntityBar=EntityObstacle['extend']({
'color':'#FFF','seg':0x1,'barId':0x1,'oType':'bar','initSetup':function(){
this['size']['x']=0x6,this['r']=this['size']['x']/0x2,this['size']['y']=ig['control']['roller']['y0'];

},'resetValues':function(){
this['xMid']=this['pos']['x'],this['pos']['x']-=this['r'],this['bottom']=this['bottomY'](),this['right']=this['rightX'](),this['xMin']=this['pos']['x']-ig['player']['r'],this['xMax']=this['right']+ig['player']['r'],this['parent']();

},'checkPlayer':function(_0x266dbb){
if(this['_killed'])return!0x1;
var _0x1402b1=ig['player'];
if(_0x1402b1['pos']['y']+_0x1402b1['r']<this['pos']['y']||_0x1402b1['pos']['y']-_0x1402b1['r']>this['bottom'])return!0x1;
if(_0x266dbb<this['xMid']){
if(_0x1402b1['lastPos']['x']>this['xMid'])return{
'x':this['xMax']
};
if(_0x266dbb+_0x1402b1['r']>=this['pos']['x'])return{
'x':this['xMin']
};

}else{
if(_0x1402b1['lastPos']['x']<this['xMid'])return{
'x':this['xMin']
};
if(_0x266dbb-_0x1402b1['r']<=this['right'])return{
'x':this['xMax']
};

}return!0x1;

},'draw':function(){
ig['system']['context']['fillStyle']=this['color'],ig['drawUtil']['roundRect'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y'],this['size']['x'],this['size']['y'],this['r'])['fill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-ok')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonOk=EntityButtonPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/buttons/bt-ok.png'),'callback':function(){
this['popup']['hide']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup-tutorial')['requires']('game.entities.popups.popup','game.entities.buttons.button-ok')['defines'](function(){
EntityPopupTutorial=EntityPopup['extend']({
'image':new ig['Image']('media/graphics/sprites/ui/panel-tutorial.png'),'delayShown':0x0,'font':'28px\x20text','titleFont':'58px\x20title','addEntities':function(){
this['title']=_STRINGS['Game']['Tutorial'],this['entities']['push'](ig['game']['spawnEntity'](EntityButtonOk,0x0,0x0,{
'popup':this,'dx':-52.5,'dy':this['halfSize']['y']+0x28,'zIndex':this['zIndex']+0x1
}));
var _0x5d8314=_STRINGS['Game']['DragControl']['replace']('**',ig['ua']['mobile']?'finger':'mouse'),_0x5d8314=_0x5d8314['split']('\x0a'),_0x2bfe10=_STRINGS['Game']['CollectPoint']['split']('\x0a'),_0xaf4012=_STRINGS['Game']['CollectStar']['split']('\x0a');
this['texts']=[{
'text':_0x5d8314[0x0],'y':-0x78
},{
'text':_0x5d8314[0x1],'y':-0x55
},{
'text':_0x2bfe10[0x0],'y':-0x23
},{
'text':_0x2bfe10[0x1],'y':0x0
},{
'text':_0xaf4012[0x0],'y':0x32
},{
'text':_0xaf4012[0x1],'y':0x55
},{
'text':_STRINGS['Game']['Avoid'],'y':0x8c
}];

},'drawText':function(_0x161be7){
this['parent'](_0x161be7),_0x161be7['font']=this['font'],_0x161be7['fillStyle']='#222';
for(var _0x379e18=0x0;
_0x379e18<this['texts']['length'];
_0x379e18++){
var _0x10609c=this['texts'][_0x379e18];
_0x161be7['fillText'](_0x10609c['text'],0x0,_0x10609c['y']);

}
},'callback':function(){
ig['control']['gameOver']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controls.game')['requires']('game.entities.buttons.button-audio','game.entities.objs.block','game.entities.objs.point','game.entities.objs.player','game.entities.popups.popup-over','game.entities.objs.bar','game.entities.objs.particles','game.entities.popups.popup-tutorial')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'zIndex':0x0,'roller':{
'speed':0x15e,'y':0x0,'full':0x6,'count':0x0
},'blocks':[],'bars':[],'gameOver':!0x0,'stage':{
'color':'#191f29','bgColor':'#606060','borderColor':'#828282','borderWidth':0xc,'shadowColor':'#333','x':0x0,'y':0x0
},'maxLength':0x0,'lifeTime':0x0,'init':function(_0x1831e0,_0xc83040,_0xfd52a9){
this['parent'](_0x1831e0,_0xc83040,_0xfd52a9),ig['control']=this,ig['home']=null,ig['game']['currentLayer']=ig['game']['layers']['base'],this['repos'](),this['roller']['y0']=this['stage']['w']/0x5,this['lines']=0x0,this['maxValue']=0x2,this['lineY']=-this['roller']['y0']+ig['game']['screen']['y'],this['radius']=Math['round'](this['stage']['w']/0x26),this['btAudio']=ig['game']['spawnEntity'](EntityButtonAudio,0x0,0x0),this['btFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,ig['system']['height']-0x52,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}),ig['player']=ig['game']['spawnEntity'](EntityPlayer,this['stage']['midX'],0.6*this['stage']['h']),this['addLines'](),this['startTime']=ig['system']['clock']['delta'](),ig['game']['load']('tutorial')?(ig['game']['save']('tutorial',!0x1),ig['game']['spawnEntity'](EntityPopupTutorial,0x0,0x0)):this['gameOver']=!0x1,ig['game']['sortEntitiesDeferred']();

},'resumeGame':function(){
for(var _0x5c91d=ig['control']['blocks']['concat'](ig['control']['bars']),_0x26dfb0=ig['control']['savedY']-0xaa,_0x3dd059=0x0;
_0x3dd059<_0x5c91d['length'];
_0x3dd059++){
var _0x350c8b=_0x5c91d[_0x3dd059];
_0x350c8b['pos']['y']>_0x26dfb0&&_0x350c8b['kill']();

}ig['player']=ig['game']['spawnEntity'](EntityPlayer,ig['game']['midX']+ig['game']['screen']['x'],ig['control']['savedY']+0x12c,{
'resume':!0x0
}),ig['control']['gameOver']=!0x1,ig['game']['spawnEntity'](EntityOverlay,0x0,0x0)['fadeOut'](),this['startTime']+=ig['system']['clock']['delta']()-this['savedTime'];

},'update':function(){
this['gameOver']||(this['roller']['y']+=this['roller']['speed']*ig['system']['tick'],this['roller']['y']>=this['roller']['y0']&&(this['roller']['y']=0x0,this['addLines']()));

},'draw':function(){
ig['drawUtil']['fillScreen'](this['stage']['bgColor']);
var _0x55055f=ig['system']['context'];
ig['drawUtil']['strokeStyle'](this['stage']['shadowColor'],this['stage']['borderWidth']),_0x55055f['strokeRect'](this['stage']['borderX'],this['stage']['borderY'],this['stage']['w'],this['stage']['borderHeight']),_0x55055f['strokeStyle']=this['stage']['borderColor'],_0x55055f['strokeRect'](this['stage']['x'],this['stage']['borderY'],this['stage']['w'],this['stage']['borderHeight']),_0x55055f['fillStyle']=this['stage']['color'],_0x55055f['fillRect'](this['stage']['x'],this['stage']['y'],this['stage']['w'],this['stage']['h']);

},'repos':function(){
this['stage']['w']=ig['sizeHandler']['minW'],this['stage']['h']=ig['system']['height'],this['stage']['borderHeight']=ig['system']['height']+0x28,this['stage']['borderY']=-0x14,this['stage']['x']=ig['game']['midX']-this['stage']['w']/0x2,this['stage']['borderX']=this['stage']['x']-0x2,this['stage']['midX']=this['stage']['x']+this['stage']['w']/0x2;

},'addLines':function(){
this['lines']++;
var _0x20f39a=this['roller']['y0'],_0x4afe9b=[0x0,0x1,0x2,0x3,0x4],_0x9bbb21=this['lineY']-_0x20f39a,_0x577875=_0x9bbb21+0.5*_0x20f39a;
this['lineY']=_0x9bbb21;
if(0x1===this['lines']){
for(var _0x2e172b=0x0;
0x5>_0x2e172b;
_0x2e172b++)ig['game']['spawnEntity'](EntityBlock,this['stage']['x']+_0x2e172b*_0x20f39a+ig['game']['screen']['x'],_0x9bbb21);
this['maxValue']=0x19;

}else{
if(0x37>this['maxValue']&&(_0x2e172b=ig['system']['clock']['delta']()-this['startTime'],_0x2e172b=0x23<ig['player']['value']||0x78<_0x2e172b?0xa+0x5*Math['floor'](this['lines']/0x14):0x5+0x5*Math['floor'](this['lines']/0x28),0x37<_0x2e172b&&(_0x2e172b=0x37),this['maxValue']=_0x2e172b),0x0===this['lines']%0x2){
var _0x2e172b=Math['random'](),_0xe2934b=0x1;
0.1>_0x2e172b?_0xe2934b=0x2:0.41>_0x2e172b&&(_0xe2934b=0x0);
for(_0x2e172b=0x0;
_0x2e172b<_0xe2934b;
_0x2e172b++){
var _0x1a20fa=ig['util']['pick'](_0x4afe9b)+0.5;
ig['game']['spawnEntity'](EntityPoint,this['stage']['x']+_0x1a20fa*_0x20f39a+ig['game']['screen']['x'],_0x577875);

}this['addBars'](_0x9bbb21);

}else{
if(this['roller']['count']++,this['roller']['count']===this['roller']['full']){
for(_0x2e172b=0x0;
0x5>_0x2e172b;
_0x2e172b++)ig['game']['spawnEntity'](EntityBlock,this['stage']['x']+_0x2e172b*_0x20f39a+ig['game']['screen']['x'],_0x9bbb21);
this['roller']['full']=ig['util']['iBetween'](0x5,0x6),this['roller']['count']=0x0;

}else{
_0x2e172b=Math['random'](),_0xe2934b=0x1,0.06>_0x2e172b?_0xe2934b=0x4:0.26>_0x2e172b?_0xe2934b=0x0:0.4>_0x2e172b?_0xe2934b=0x3:0.6>_0x2e172b&&(_0xe2934b=0x2);
for(_0x2e172b=0x0;
_0x2e172b<_0xe2934b;
_0x2e172b++)_0x1a20fa=ig['util']['pick'](_0x4afe9b),ig['game']['spawnEntity'](EntityBlock,this['stage']['x']+_0x1a20fa*_0x20f39a+ig['game']['screen']['x'],_0x9bbb21);
0.12>Math['random']()&&(_0x1a20fa=ig['util']['pick'](_0x4afe9b)+0.5,ig['game']['spawnEntity'](EntityPoint,this['stage']['x']+_0x1a20fa*_0x20f39a+ig['game']['screen']['x'],_0x577875)),0x0===_0xe2934b&&this['addBars'](_0x9bbb21),ig['game']['sortEntitiesDeferred']();

}
}
}
},'addBars':function(_0x64fa63){
var _0x4065f7=[0x1,0x2,0x3,0x4],_0x404f2b;
_0x404f2b=Math['random']();
var _0x4c95e1=0x0;
0.1>_0x404f2b?_0x4c95e1=0x2:0.4>_0x404f2b&&(_0x4c95e1=0x1);
for(var _0x52ea98=0x0;
_0x52ea98<_0x4c95e1;
_0x52ea98++)_0x404f2b=ig['util']['pick'](_0x4065f7),ig['game']['spawnEntity'](EntityBar,this['stage']['x']+_0x404f2b*this['roller']['y0']+ig['game']['screen']['x'],_0x64fa63,{
'barId':_0x404f2b
});

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('game.entities.controls.game')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('game.mjs-game','game.plugin','game.levels.home','game.levels.skin','game.levels.game')['defines'](function(){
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
}'+'\x22')())(),MyGame=MJSGame['extend']({
'name':'MJS-Snake-Blockade','version':'0.0.7','frameworkVersion':'1.1.2','layers':{
'base':0x0,'popup':0x14,'buttonDisabled':0x32
},'alpha':0x0,'initData':function(){
return this['sessionData']={
'tutorial':!![],'audio':!![],'best':0x0,'stars':0x32,'skins':[0x1,0x0,0x0,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa]
};

},'start':function(){
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame,LevelSkin]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5055c2){
this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);

},'finalize':function(){
ig['ctx']=ig['system']['context'],ig['game']['midX']=ig['system']['width']/0x2,ig['game']['midY']=ig['system']['height']/0x2,this['stars']=this['load']('stars'),this['parent']();

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x3abe65=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x3abe65,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x3abe65,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
