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
'controlmobile':'Swipe\x20Left\x20or\x20Right\x20to\x20move','controldesktop':'Use\x20Arrow\x20keys\x20or\x20swipe\x20to\x20change\x20lanes','obstacle':'Avoid\x20Obstacles','obstacleHit':'Lose\x20a\x20life\x20when\x20you\x20hit\x20an\x20obstacle','collectable':'Collect\x20Coins','tutorial':'Welcome\x20to\x20Countryside\x20Drive!','end':'Happy\x20Driving!'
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
'Version':'1.0.0','Build':'6','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x32063a=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x13834e=_0x32063a['MobileAdInGamePreroll'],_0x31e246=_0x13834e+_0x32063a['MobileAdInGamePreroll2'],_0x32063a=_0x31e246+_0x32063a['MobileAdInGamePreroll3'],_0x3a41b1=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3a41b1),_0x3a41b1<=_0x13834e?this['selectedOverlayName']='MobileAdInGamePreroll':_0x3a41b1<=_0x31e246?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x3a41b1<=_0x32063a&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x423a82){
var _0x34bcfe=_0x423a82,_0x4e42e3=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x34bcfe+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x34bcfe--,0x0>_0x34bcfe&&(clearInterval(_0x4e42e3),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x43aac6=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1dfba5=_0x43aac6['MobileAdInGameHeader'],_0x151903=_0x1dfba5+_0x43aac6['MobileAdInGameHeader2'],_0x43aac6=_0x151903+_0x43aac6['MobileAdInGameHeader3'],_0x27aca3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x27aca3),_0x27aca3<=_0x1dfba5?this['selectedOverlayName']='MobileAdInGameHeader':_0x27aca3<=_0x151903?this['selectedOverlayName']='MobileAdInGameHeader2':_0x27aca3<=_0x43aac6&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2ca739){
var _0x17f96c=setInterval(function(){
_0x2ca739--,0x0>_0x2ca739&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x17f96c));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x17abff=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x569bed=_0x17abff['MobileAdInGameFooter'],_0xf05d89=_0x569bed+_0x17abff['MobileAdInGameFooter2'],_0x17abff=_0xf05d89+_0x17abff['MobileAdInGameFooter3'],_0x2f1797=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2f1797),_0x2f1797<=_0x569bed?this['selectedOverlayName']='MobileAdInGameFooter':_0x2f1797<=_0xf05d89?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2f1797<=_0x17abff&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5540a7){
var _0x473286=setInterval(function(){
_0x5540a7--,0x0>_0x5540a7&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x473286));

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
var _0x25bb32=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1a628e=_0x25bb32['MobileAdInGameEnd'],_0xfb5b0b=_0x1a628e+_0x25bb32['MobileAdInGameEnd2'],_0x25bb32=_0xfb5b0b+_0x25bb32['MobileAdInGameEnd3'],_0x7328fe=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x7328fe),_0x7328fe<=_0x1a628e?this['selectedOverlayName']='MobileAdInGameEnd':_0x7328fe<=_0xfb5b0b?this['selectedOverlayName']='MobileAdInGameEnd2':_0x7328fe<=_0x25bb32&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xe3f8c4){
var _0x21233b=_0xe3f8c4,_0x594b45=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x21233b+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x21233b--,0x0>_0x21233b&&(clearInterval(_0x594b45),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x2a15ef,_0xe368b9){
var _0x43da08=(function(){
var _0x45de0e=!![];
return function(_0xf13c86,_0x3395ee){
var _0x2c411d=_0x45de0e?function(){
if(_0x3395ee){
var _0x518d7f=_0x3395ee['apply'](_0xf13c86,arguments);
return _0x3395ee=null,_0x518d7f;

}
}:function(){

};
return _0x45de0e=![],_0x2c411d;

};

}()),_0x5771d6=_0x43da08(this,function(){
var _0x11e9c2=function(){
var _0xe9483c;
try{
_0xe9483c=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x505921){
_0xe9483c=window;

}return _0xe9483c;

},_0x3331d9=_0x11e9c2(),_0x1de566=_0x3331d9['console']=_0x3331d9['console']||{

},_0x18ea4c=['log','warn','info','error','exception','table','trace'];
for(var _0x5a0b5a=0x0;
_0x5a0b5a<_0x18ea4c['length'];
_0x5a0b5a++){
var _0x37987f=_0x43da08['constructor']['prototype']['bind'](_0x43da08),_0x9ba887=_0x18ea4c[_0x5a0b5a],_0x267660=_0x1de566[_0x9ba887]||_0x37987f;
_0x37987f['__proto__']=_0x43da08['bind'](_0x43da08),_0x37987f['toString']=_0x267660['toString']['bind'](_0x267660),_0x1de566[_0x9ba887]=_0x37987f;

}
});
_0x5771d6(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2a15ef['document']?_0xe368b9(_0x2a15ef,!0x0):function(_0x45a765){
if(!_0x45a765['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xe368b9(_0x45a765);

}:_0xe368b9(_0x2a15ef);

}('undefined'!=typeof window?window:this,function(_0x5dbc33,_0x55d6d4){
function _0x44b23a(_0x541cd7,_0x367a6a){
_0x367a6a=_0x367a6a||_0x392922;
var _0x336194=_0x367a6a['createElement']('script');
_0x336194['text']=_0x541cd7,_0x367a6a['head']['appendChild'](_0x336194)['parentNode']['removeChild'](_0x336194);

}function _0x2ad45c(_0x36652b){
var _0x5571a3=!!_0x36652b&&'length'in _0x36652b&&_0x36652b['length'],_0x55f11e=_0x145ebc['type'](_0x36652b);
return'function'!==_0x55f11e&&!_0x145ebc['isWindow'](_0x36652b)&&('array'===_0x55f11e||0x0===_0x5571a3||'number'==typeof _0x5571a3&&0x0<_0x5571a3&&_0x5571a3-0x1 in _0x36652b);

}function _0x5399c5(_0x4b82d7,_0x239ace){
return _0x4b82d7['nodeName']&&_0x4b82d7['nodeName']['toLowerCase']()===_0x239ace['toLowerCase']();

}function _0x16d9d8(_0x2df8d8,_0x12c725,_0x3a5fe5){
return _0x145ebc['isFunction'](_0x12c725)?_0x145ebc['grep'](_0x2df8d8,function(_0x37bc79,_0x56da6f){
return!!_0x12c725['call'](_0x37bc79,_0x56da6f,_0x37bc79)!==_0x3a5fe5;

}):_0x12c725['nodeType']?_0x145ebc['grep'](_0x2df8d8,function(_0x53582f){
return _0x53582f===_0x12c725!==_0x3a5fe5;

}):'string'!=typeof _0x12c725?_0x145ebc['grep'](_0x2df8d8,function(_0x2aa125){
return-0x1<_0x1784dc['call'](_0x12c725,_0x2aa125)!==_0x3a5fe5;

}):_0x23c068['test'](_0x12c725)?_0x145ebc['filter'](_0x12c725,_0x2df8d8,_0x3a5fe5):(_0x12c725=_0x145ebc['filter'](_0x12c725,_0x2df8d8),_0x145ebc['grep'](_0x2df8d8,function(_0x3dd64){
return-0x1<_0x1784dc['call'](_0x12c725,_0x3dd64)!==_0x3a5fe5&&0x1===_0x3dd64['nodeType'];

}));

}function _0x2532d1(_0x1d57fa,_0x566dac){
for(;
(_0x1d57fa=_0x1d57fa[_0x566dac])&&0x1!==_0x1d57fa['nodeType'];
);
return _0x1d57fa;

}function _0x43ba75(_0x311224){
return _0x311224;

}function _0x1385ec(_0x33e30e){
throw _0x33e30e;

}function _0x4213aa(_0x42fae9,_0x4d4134,_0x582261,_0x314ed1){
var _0x177a17;
try{
_0x42fae9&&_0x145ebc['isFunction'](_0x177a17=_0x42fae9['promise'])?_0x177a17['call'](_0x42fae9)['done'](_0x4d4134)['fail'](_0x582261):_0x42fae9&&_0x145ebc['isFunction'](_0x177a17=_0x42fae9['then'])?_0x177a17['call'](_0x42fae9,_0x4d4134,_0x582261):_0x4d4134['apply'](void 0x0,[_0x42fae9]['slice'](_0x314ed1));

}catch(_0x4c54d5){
_0x582261['apply'](void 0x0,[_0x4c54d5]);

}
}function _0x48c00a(){
_0x392922['removeEventListener']('DOMContentLoaded',_0x48c00a),_0x5dbc33['removeEventListener']('load',_0x48c00a),_0x145ebc['ready']();

}function _0x5191fd(){
this['expando']=_0x145ebc['expando']+_0x5191fd['uid']++;

}function _0x15fbe6(_0x2fee2f,_0x174d70,_0x2f42fe){
var _0x4afabf;
if(void 0x0===_0x2f42fe&&0x1===_0x2fee2f['nodeType']){
if(_0x4afabf='data-'+_0x174d70['replace'](_0x321d24,'-$&')['toLowerCase'](),_0x2f42fe=_0x2fee2f['getAttribute'](_0x4afabf),'string'==typeof _0x2f42fe){
try{
_0x2f42fe='true'===_0x2f42fe||'false'!==_0x2f42fe&&('null'===_0x2f42fe?null:_0x2f42fe===+_0x2f42fe+''?+_0x2f42fe:_0x464c2e['test'](_0x2f42fe)?JSON['parse'](_0x2f42fe):_0x2f42fe);

}catch(_0x7bb292){

}_0x56f404['set'](_0x2fee2f,_0x174d70,_0x2f42fe);

}else _0x2f42fe=void 0x0;

}return _0x2f42fe;

}function _0x29cb22(_0x3699c3,_0x176fd8,_0x484f0c,_0x589e1b){
var _0x2abe08,_0x257ca2=0x1,_0x2500ff=0x14,_0x8d160b=_0x589e1b?function(){
return _0x589e1b['cur']();

}:function(){
return _0x145ebc['css'](_0x3699c3,_0x176fd8,'');

},_0x3d96f6=_0x8d160b(),_0x5264bc=_0x484f0c&&_0x484f0c[0x3]||(_0x145ebc['cssNumber'][_0x176fd8]?'':'px'),_0x290b0e=(_0x145ebc['cssNumber'][_0x176fd8]||'px'!==_0x5264bc&&+_0x3d96f6)&&_0x5efb5d['exec'](_0x145ebc['css'](_0x3699c3,_0x176fd8));
if(_0x290b0e&&_0x290b0e[0x3]!==_0x5264bc){
_0x5264bc=_0x5264bc||_0x290b0e[0x3],_0x484f0c=_0x484f0c||[],_0x290b0e=+_0x3d96f6||0x1;
do _0x257ca2=_0x257ca2||'.5',_0x290b0e/=_0x257ca2,_0x145ebc['style'](_0x3699c3,_0x176fd8,_0x290b0e+_0x5264bc);
while(_0x257ca2!==(_0x257ca2=_0x8d160b()/_0x3d96f6)&&0x1!==_0x257ca2&&--_0x2500ff);

}return _0x484f0c&&(_0x290b0e=+_0x290b0e||+_0x3d96f6||0x0,_0x2abe08=_0x484f0c[0x1]?_0x290b0e+(_0x484f0c[0x1]+0x1)*_0x484f0c[0x2]:+_0x484f0c[0x2],_0x589e1b&&(_0x589e1b['unit']=_0x5264bc,_0x589e1b['start']=_0x290b0e,_0x589e1b['end']=_0x2abe08)),_0x2abe08;

}function _0x5909e1(_0x1ea989,_0x5d5cf5){
for(var _0x54c2f0,_0x345e42,_0x33b0eb=[],_0x122305=0x0,_0x1eb248=_0x1ea989['length'];
_0x122305<_0x1eb248;
_0x122305++)if(_0x345e42=_0x1ea989[_0x122305],_0x345e42['style']){
if(_0x54c2f0=_0x345e42['style']['display'],_0x5d5cf5){
if('none'===_0x54c2f0&&(_0x33b0eb[_0x122305]=_0x52fe0b['get'](_0x345e42,'display')||null,_0x33b0eb[_0x122305]||(_0x345e42['style']['display']='')),''===_0x345e42['style']['display']&&_0x34b4c3(_0x345e42)){
_0x54c2f0=_0x33b0eb;
var _0xa5aaf5=_0x122305,_0x3702ec,_0x373ad3=void 0x0;
_0x3702ec=_0x345e42['ownerDocument'];
var _0x3e1d02=_0x345e42['nodeName'];
_0x3702ec=(_0x345e42=_0x5a52d8[_0x3e1d02])?_0x345e42:(_0x373ad3=_0x3702ec['body']['appendChild'](_0x3702ec['createElement'](_0x3e1d02)),_0x345e42=_0x145ebc['css'](_0x373ad3,'display'),_0x373ad3['parentNode']['removeChild'](_0x373ad3),'none'===_0x345e42&&(_0x345e42='block'),_0x5a52d8[_0x3e1d02]=_0x345e42,_0x345e42),_0x54c2f0[_0xa5aaf5]=_0x3702ec;

}
}else'none'!==_0x54c2f0&&(_0x33b0eb[_0x122305]='none',_0x52fe0b['set'](_0x345e42,'display',_0x54c2f0));

}for(_0x122305=0x0;
_0x122305<_0x1eb248;
_0x122305++)null!=_0x33b0eb[_0x122305]&&(_0x1ea989[_0x122305]['style']['display']=_0x33b0eb[_0x122305]);
return _0x1ea989;

}function _0xc477be(_0x1d78e9,_0x5dc103){
var _0x56fcb7;
return _0x56fcb7='undefined'!=typeof _0x1d78e9['getElementsByTagName']?_0x1d78e9['getElementsByTagName'](_0x5dc103||'*'):'undefined'!=typeof _0x1d78e9['querySelectorAll']?_0x1d78e9['querySelectorAll'](_0x5dc103||'*'):[],void 0x0===_0x5dc103||_0x5dc103&&_0x5399c5(_0x1d78e9,_0x5dc103)?_0x145ebc['merge']([_0x1d78e9],_0x56fcb7):_0x56fcb7;

}function _0x97d048(_0x54d63b,_0x4e2adc){
for(var _0x540c41=0x0,_0x513d92=_0x54d63b['length'];
_0x540c41<_0x513d92;
_0x540c41++)_0x52fe0b['set'](_0x54d63b[_0x540c41],'globalEval',!_0x4e2adc||_0x52fe0b['get'](_0x4e2adc[_0x540c41],'globalEval'));

}function _0x47507b(_0x5a94af,_0x2d9a97,_0x6081f8,_0x4f7df,_0xb24685){
for(var _0x12f7ec,_0x1ea9b8,_0x4f0154,_0x3e9d48,_0x5ce3cb=_0x2d9a97['createDocumentFragment'](),_0x22d1a1=[],_0x1b1f5f=0x0,_0x195f11=_0x5a94af['length'];
_0x1b1f5f<_0x195f11;
_0x1b1f5f++)if(_0x12f7ec=_0x5a94af[_0x1b1f5f],_0x12f7ec||0x0===_0x12f7ec){
if('object'===_0x145ebc['type'](_0x12f7ec))_0x145ebc['merge'](_0x22d1a1,_0x12f7ec['nodeType']?[_0x12f7ec]:_0x12f7ec);
else{
if(_0x79a89d['test'](_0x12f7ec)){
_0x1ea9b8=_0x1ea9b8||_0x5ce3cb['appendChild'](_0x2d9a97['createElement']('div')),_0x4f0154=(_0x3e57e4['exec'](_0x12f7ec)||['',''])[0x1]['toLowerCase'](),_0x4f0154=_0x423560[_0x4f0154]||_0x423560['_default'],_0x1ea9b8['innerHTML']=_0x4f0154[0x1]+_0x145ebc['htmlPrefilter'](_0x12f7ec)+_0x4f0154[0x2];
for(_0x4f0154=_0x4f0154[0x0];
_0x4f0154--;
)_0x1ea9b8=_0x1ea9b8['lastChild'];
_0x145ebc['merge'](_0x22d1a1,_0x1ea9b8['childNodes']),_0x1ea9b8=_0x5ce3cb['firstChild'],_0x1ea9b8['textContent']='';

}else _0x22d1a1['push'](_0x2d9a97['createTextNode'](_0x12f7ec));

}
}_0x5ce3cb['textContent']='';
for(_0x1b1f5f=0x0;
_0x12f7ec=_0x22d1a1[_0x1b1f5f++];
)if(_0x4f7df&&-0x1<_0x145ebc['inArray'](_0x12f7ec,_0x4f7df))_0xb24685&&_0xb24685['push'](_0x12f7ec);
else{
if(_0x3e9d48=_0x145ebc['contains'](_0x12f7ec['ownerDocument'],_0x12f7ec),_0x1ea9b8=_0xc477be(_0x5ce3cb['appendChild'](_0x12f7ec),'script'),_0x3e9d48&&_0x97d048(_0x1ea9b8),_0x6081f8){
for(_0x4f0154=0x0;
_0x12f7ec=_0x1ea9b8[_0x4f0154++];
)_0x40f2d3['test'](_0x12f7ec['type']||'')&&_0x6081f8['push'](_0x12f7ec);

}
}return _0x5ce3cb;

}function _0x4e39bc(){
return!0x0;

}function _0x59af34(){
return!0x1;

}function _0x449c18(){
try{
return _0x392922['activeElement'];

}catch(_0x56a297){

}
}function _0x2003e3(_0x23dd68,_0x29fd9a,_0x1ed225,_0x10a714,_0x1eb0e8,_0x552a2e){
var _0x3a772d,_0x37b90b;
if('object'==typeof _0x29fd9a){
'string'!=typeof _0x1ed225&&(_0x10a714=_0x10a714||_0x1ed225,_0x1ed225=void 0x0);
for(_0x37b90b in _0x29fd9a)_0x2003e3(_0x23dd68,_0x37b90b,_0x1ed225,_0x10a714,_0x29fd9a[_0x37b90b],_0x552a2e);
return _0x23dd68;

}if(null==_0x10a714&&null==_0x1eb0e8?(_0x1eb0e8=_0x1ed225,_0x10a714=_0x1ed225=void 0x0):null==_0x1eb0e8&&('string'==typeof _0x1ed225?(_0x1eb0e8=_0x10a714,_0x10a714=void 0x0):(_0x1eb0e8=_0x10a714,_0x10a714=_0x1ed225,_0x1ed225=void 0x0)),!0x1===_0x1eb0e8)_0x1eb0e8=_0x59af34;
else{
if(!_0x1eb0e8)return _0x23dd68;

}return 0x1===_0x552a2e&&(_0x3a772d=_0x1eb0e8,_0x1eb0e8=function(_0x1bde76){
return _0x145ebc()['off'](_0x1bde76),_0x3a772d['apply'](this,arguments);

},_0x1eb0e8['guid']=_0x3a772d['guid']||(_0x3a772d['guid']=_0x145ebc['guid']++)),_0x23dd68['each'](function(){
_0x145ebc['event']['add'](this,_0x29fd9a,_0x1eb0e8,_0x10a714,_0x1ed225);

});

}function _0x501959(_0x2b0a6c,_0x1aff96){
return _0x5399c5(_0x2b0a6c,'table')&&_0x5399c5(0xb!==_0x1aff96['nodeType']?_0x1aff96:_0x1aff96['firstChild'],'tr')?_0x145ebc('>tbody',_0x2b0a6c)[0x0]||_0x2b0a6c:_0x2b0a6c;

}function _0x83dcf(_0x5679d7){
return _0x5679d7['type']=(null!==_0x5679d7['getAttribute']('type'))+'/'+_0x5679d7['type'],_0x5679d7;

}function _0xae7679(_0x285fcc){
var _0x428d32=_0x3043f6['exec'](_0x285fcc['type']);
return _0x428d32?_0x285fcc['type']=_0x428d32[0x1]:_0x285fcc['removeAttribute']('type'),_0x285fcc;

}function _0x13a36d(_0x36ed99,_0x38f00b){
var _0x330fef,_0x58b31b,_0x6e938b,_0xe8b692,_0x1b9d8b,_0x257a63;
if(0x1===_0x38f00b['nodeType']){
if(_0x52fe0b['hasData'](_0x36ed99)&&(_0x330fef=_0x52fe0b['access'](_0x36ed99),_0x58b31b=_0x52fe0b['set'](_0x38f00b,_0x330fef),_0x257a63=_0x330fef['events']))for(_0x6e938b in(delete _0x58b31b['handle'],_0x58b31b['events']={

},_0x257a63)){
_0x330fef=0x0;
for(_0x58b31b=_0x257a63[_0x6e938b]['length'];
_0x330fef<_0x58b31b;
_0x330fef++)_0x145ebc['event']['add'](_0x38f00b,_0x6e938b,_0x257a63[_0x6e938b][_0x330fef]);

}_0x56f404['hasData'](_0x36ed99)&&(_0xe8b692=_0x56f404['access'](_0x36ed99),_0x1b9d8b=_0x145ebc['extend']({

},_0xe8b692),_0x56f404['set'](_0x38f00b,_0x1b9d8b));

}
}function _0x4ba804(_0x26f2ca,_0x123f14,_0x5eaef1,_0x4b87cb){
_0x123f14=_0x15662a['apply']([],_0x123f14);
var _0x44d0d3,_0x9254d0,_0x24d64e,_0x1ae0f2,_0x26edd4=0x0,_0x3375f0=_0x26f2ca['length'],_0xdc2605=_0x3375f0-0x1,_0x3a8b6d=_0x123f14[0x0],_0x45aed5=_0x145ebc['isFunction'](_0x3a8b6d);
if(_0x45aed5||0x1<_0x3375f0&&'string'==typeof _0x3a8b6d&&!_0x29fc14['checkClone']&&_0x591c6d['test'](_0x3a8b6d))return _0x26f2ca['each'](function(_0x529654){
var _0x2bb292=_0x26f2ca['eq'](_0x529654);
_0x45aed5&&(_0x123f14[0x0]=_0x3a8b6d['call'](this,_0x529654,_0x2bb292['html']())),_0x4ba804(_0x2bb292,_0x123f14,_0x5eaef1,_0x4b87cb);

});
if(_0x3375f0&&(_0x44d0d3=_0x47507b(_0x123f14,_0x26f2ca[0x0]['ownerDocument'],!0x1,_0x26f2ca,_0x4b87cb),_0x9254d0=_0x44d0d3['firstChild'],0x1===_0x44d0d3['childNodes']['length']&&(_0x44d0d3=_0x9254d0),_0x9254d0||_0x4b87cb)){
_0x9254d0=_0x145ebc['map'](_0xc477be(_0x44d0d3,'script'),_0x83dcf);
for(_0x24d64e=_0x9254d0['length'];
_0x26edd4<_0x3375f0;
_0x26edd4++)_0x1ae0f2=_0x44d0d3,_0x26edd4!==_0xdc2605&&(_0x1ae0f2=_0x145ebc['clone'](_0x1ae0f2,!0x0,!0x0),_0x24d64e&&_0x145ebc['merge'](_0x9254d0,_0xc477be(_0x1ae0f2,'script'))),_0x5eaef1['call'](_0x26f2ca[_0x26edd4],_0x1ae0f2,_0x26edd4);
if(_0x24d64e){
_0x44d0d3=_0x9254d0[_0x9254d0['length']-0x1]['ownerDocument'],_0x145ebc['map'](_0x9254d0,_0xae7679);
for(_0x26edd4=0x0;
_0x26edd4<_0x24d64e;
_0x26edd4++)_0x1ae0f2=_0x9254d0[_0x26edd4],_0x40f2d3['test'](_0x1ae0f2['type']||'')&&!_0x52fe0b['access'](_0x1ae0f2,'globalEval')&&_0x145ebc['contains'](_0x44d0d3,_0x1ae0f2)&&(_0x1ae0f2['src']?_0x145ebc['_evalUrl']&&_0x145ebc['_evalUrl'](_0x1ae0f2['src']):_0x44b23a(_0x1ae0f2['textContent']['replace'](_0x2b68bd,''),_0x44d0d3));

}
}return _0x26f2ca;

}function _0x315418(_0x39e7bd,_0x42d0a1,_0x65be37){
for(var _0x38c213=_0x42d0a1?_0x145ebc['filter'](_0x42d0a1,_0x39e7bd):_0x39e7bd,_0x9f3ab5=0x0;
null!=(_0x42d0a1=_0x38c213[_0x9f3ab5]);
_0x9f3ab5++)_0x65be37||0x1!==_0x42d0a1['nodeType']||_0x145ebc['cleanData'](_0xc477be(_0x42d0a1)),_0x42d0a1['parentNode']&&(_0x65be37&&_0x145ebc['contains'](_0x42d0a1['ownerDocument'],_0x42d0a1)&&_0x97d048(_0xc477be(_0x42d0a1,'script')),_0x42d0a1['parentNode']['removeChild'](_0x42d0a1));
return _0x39e7bd;

}function _0xd04a51(_0xa9256c,_0x36317e,_0x144233){
var _0x165511,_0x5ea0b9,_0x409a26,_0x59a09e,_0x5a326e=_0xa9256c['style'];
return _0x144233=_0x144233||_0x1a7ba3(_0xa9256c),_0x144233&&(_0x59a09e=_0x144233['getPropertyValue'](_0x36317e)||_0x144233[_0x36317e],''!==_0x59a09e||_0x145ebc['contains'](_0xa9256c['ownerDocument'],_0xa9256c)||(_0x59a09e=_0x145ebc['style'](_0xa9256c,_0x36317e)),!_0x29fc14['pixelMarginRight']()&&_0x3e2037['test'](_0x59a09e)&&_0xba449f['test'](_0x36317e)&&(_0x165511=_0x5a326e['width'],_0x5ea0b9=_0x5a326e['minWidth'],_0x409a26=_0x5a326e['maxWidth'],_0x5a326e['minWidth']=_0x5a326e['maxWidth']=_0x5a326e['width']=_0x59a09e,_0x59a09e=_0x144233['width'],_0x5a326e['width']=_0x165511,_0x5a326e['minWidth']=_0x5ea0b9,_0x5a326e['maxWidth']=_0x409a26)),void 0x0!==_0x59a09e?_0x59a09e+'':_0x59a09e;

}function _0x4987e5(_0x1fd015,_0x16a065){
return{
'get':function(){
return _0x1fd015()?void delete this['get']:(this['get']=_0x16a065)['apply'](this,arguments);

}
};

}function _0x54c22e(_0x50f6ce){
var _0x2af6ff=_0x145ebc['cssProps'][_0x50f6ce];
if(!_0x2af6ff){
var _0x2af6ff=_0x145ebc['cssProps'],_0x492239;
_0x40ffa8:if(_0x492239=_0x50f6ce,!(_0x492239 in _0x85a5f2)){
for(var _0x600253=_0x492239[0x0]['toUpperCase']()+_0x492239['slice'](0x1),_0x2e5913=_0x4cd9cc['length'];
_0x2e5913--;
)if(_0x492239=_0x4cd9cc[_0x2e5913]+_0x600253,_0x492239 in _0x85a5f2)break _0x40ffa8;
_0x492239=void 0x0;

}_0x2af6ff=_0x2af6ff[_0x50f6ce]=_0x492239||_0x50f6ce;

}return _0x2af6ff;

}function _0x38e68a(_0x52f500,_0x3b8e99,_0x862a2a){
return(_0x52f500=_0x5efb5d['exec'](_0x3b8e99))?Math['max'](0x0,_0x52f500[0x2]-(_0x862a2a||0x0))+(_0x52f500[0x3]||'px'):_0x3b8e99;

}function _0x131567(_0x65e929,_0x3a2f87,_0x446fb1,_0x57b762,_0x2499b1){
var _0x13f29b=0x0;
for(_0x3a2f87=_0x446fb1===(_0x57b762?'border':'content')?0x4:'width'===_0x3a2f87?0x1:0x0;
0x4>_0x3a2f87;
_0x3a2f87+=0x2)'margin'===_0x446fb1&&(_0x13f29b+=_0x145ebc['css'](_0x65e929,_0x446fb1+_0x56dcc9[_0x3a2f87],!0x0,_0x2499b1)),_0x57b762?('content'===_0x446fb1&&(_0x13f29b-=_0x145ebc['css'](_0x65e929,'padding'+_0x56dcc9[_0x3a2f87],!0x0,_0x2499b1)),'margin'!==_0x446fb1&&(_0x13f29b-=_0x145ebc['css'](_0x65e929,'border'+_0x56dcc9[_0x3a2f87]+'Width',!0x0,_0x2499b1))):(_0x13f29b+=_0x145ebc['css'](_0x65e929,'padding'+_0x56dcc9[_0x3a2f87],!0x0,_0x2499b1),'padding'!==_0x446fb1&&(_0x13f29b+=_0x145ebc['css'](_0x65e929,'border'+_0x56dcc9[_0x3a2f87]+'Width',!0x0,_0x2499b1)));
return _0x13f29b;

}function _0xf3ee5c(_0x263936,_0x68558a,_0x5a79a5){
var _0x189d8d,_0x9b6761=_0x1a7ba3(_0x263936),_0x5a5cc8=_0xd04a51(_0x263936,_0x68558a,_0x9b6761),_0x455ec6='border-box'===_0x145ebc['css'](_0x263936,'boxSizing',!0x1,_0x9b6761);
return _0x3e2037['test'](_0x5a5cc8)?_0x5a5cc8:(_0x189d8d=_0x455ec6&&(_0x29fc14['boxSizingReliable']()||_0x5a5cc8===_0x263936['style'][_0x68558a]),'auto'===_0x5a5cc8&&(_0x5a5cc8=_0x263936['offset'+_0x68558a[0x0]['toUpperCase']()+_0x68558a['slice'](0x1)]),_0x5a5cc8=parseFloat(_0x5a5cc8)||0x0,_0x5a5cc8+_0x131567(_0x263936,_0x68558a,_0x5a79a5||(_0x455ec6?'border':'content'),_0x189d8d,_0x9b6761)+'px');

}function _0x4035e9(_0x65bbc3,_0x4dc63c,_0x25cfd1,_0xc5522a,_0x29d7b4){
return new _0x4035e9['prototype']['init'](_0x65bbc3,_0x4dc63c,_0x25cfd1,_0xc5522a,_0x29d7b4);

}function _0xa7fac8(){
_0x1bca38&&(!0x1===_0x392922['hidden']&&_0x5dbc33['requestAnimationFrame']?_0x5dbc33['requestAnimationFrame'](_0xa7fac8):_0x5dbc33['setTimeout'](_0xa7fac8,_0x145ebc['fx']['interval']),_0x145ebc['fx']['tick']());

}function _0xcd181c(){
return _0x5dbc33['setTimeout'](function(){
_0x20a642=void 0x0;

}),_0x20a642=_0x145ebc['now']();

}function _0x3cf2a3(_0x212ad4,_0x7960e4){
var _0x29be01,_0x434818=0x0,_0x2a62a1={
'height':_0x212ad4
};
for(_0x7960e4=_0x7960e4?0x1:0x0;
0x4>_0x434818;
_0x434818+=0x2-_0x7960e4)_0x29be01=_0x56dcc9[_0x434818],_0x2a62a1['margin'+_0x29be01]=_0x2a62a1['padding'+_0x29be01]=_0x212ad4;
return _0x7960e4&&(_0x2a62a1['opacity']=_0x2a62a1['width']=_0x212ad4),_0x2a62a1;

}function _0x54eb84(_0x2253b1,_0x245e18,_0x12ded2){
for(var _0x3b94cc,_0x550764=(_0x1c1cee['tweeners'][_0x245e18]||[])['concat'](_0x1c1cee['tweeners']['*']),_0x3720d9=0x0,_0x49e36a=_0x550764['length'];
_0x3720d9<_0x49e36a;
_0x3720d9++)if(_0x3b94cc=_0x550764[_0x3720d9]['call'](_0x12ded2,_0x245e18,_0x2253b1))return _0x3b94cc;

}function _0x1c1cee(_0xdfc8d,_0x46212a,_0x3e6289){
var _0x43bd0a,_0x10e05e,_0x12caf8=0x0,_0x268708=_0x1c1cee['prefilters']['length'],_0x1f4fff=_0x145ebc['Deferred']()['always'](function(){
delete _0x2bc7cf['elem'];

}),_0x2bc7cf=function(){
if(_0x10e05e)return!0x1;
for(var _0x5651ce=_0x20a642||_0xcd181c(),_0x5651ce=Math['max'](0x0,_0x4693ee['startTime']+_0x4693ee['duration']-_0x5651ce),_0x8c2872=0x1-(_0x5651ce/_0x4693ee['duration']||0x0),_0x19d348=0x0,_0x53855b=_0x4693ee['tweens']['length'];
_0x19d348<_0x53855b;
_0x19d348++)_0x4693ee['tweens'][_0x19d348]['run'](_0x8c2872);
return _0x1f4fff['notifyWith'](_0xdfc8d,[_0x4693ee,_0x8c2872,_0x5651ce]),0x1>_0x8c2872&&_0x53855b?_0x5651ce:(_0x53855b||_0x1f4fff['notifyWith'](_0xdfc8d,[_0x4693ee,0x1,0x0]),_0x1f4fff['resolveWith'](_0xdfc8d,[_0x4693ee]),!0x1);

},_0x4693ee=_0x1f4fff['promise']({
'elem':_0xdfc8d,'props':_0x145ebc['extend']({

},_0x46212a),'opts':_0x145ebc['extend'](!0x0,{
'specialEasing':{

},'easing':_0x145ebc['easing']['_default']
},_0x3e6289),'originalProperties':_0x46212a,'originalOptions':_0x3e6289,'startTime':_0x20a642||_0xcd181c(),'duration':_0x3e6289['duration'],'tweens':[],'createTween':function(_0x573e13,_0x5c8e56){
var _0x588fc7=_0x145ebc['Tween'](_0xdfc8d,_0x4693ee['opts'],_0x573e13,_0x5c8e56,_0x4693ee['opts']['specialEasing'][_0x573e13]||_0x4693ee['opts']['easing']);
return _0x4693ee['tweens']['push'](_0x588fc7),_0x588fc7;

},'stop':function(_0x53447c){
var _0x2544d4=0x0,_0x4ea5ae=_0x53447c?_0x4693ee['tweens']['length']:0x0;
if(_0x10e05e)return this;
for(_0x10e05e=!0x0;
_0x2544d4<_0x4ea5ae;
_0x2544d4++)_0x4693ee['tweens'][_0x2544d4]['run'](0x1);
return _0x53447c?(_0x1f4fff['notifyWith'](_0xdfc8d,[_0x4693ee,0x1,0x0]),_0x1f4fff['resolveWith'](_0xdfc8d,[_0x4693ee,_0x53447c])):_0x1f4fff['rejectWith'](_0xdfc8d,[_0x4693ee,_0x53447c]),this;

}
});
_0x46212a=_0x4693ee['props'],_0x3e6289=_0x4693ee['opts']['specialEasing'];
var _0x3b0e46,_0x39b700,_0x3d7f1d,_0x4f7897;
for(_0x43bd0a in _0x46212a)if(_0x3b0e46=_0x145ebc['camelCase'](_0x43bd0a),_0x39b700=_0x3e6289[_0x3b0e46],_0x3d7f1d=_0x46212a[_0x43bd0a],Array['isArray'](_0x3d7f1d)&&(_0x39b700=_0x3d7f1d[0x1],_0x3d7f1d=_0x46212a[_0x43bd0a]=_0x3d7f1d[0x0]),_0x43bd0a!==_0x3b0e46&&(_0x46212a[_0x3b0e46]=_0x3d7f1d,delete _0x46212a[_0x43bd0a]),_0x4f7897=_0x145ebc['cssHooks'][_0x3b0e46],_0x4f7897&&'expand'in _0x4f7897){
for(_0x43bd0a in(_0x3d7f1d=_0x4f7897['expand'](_0x3d7f1d),delete _0x46212a[_0x3b0e46],_0x3d7f1d))_0x43bd0a in _0x46212a||(_0x46212a[_0x43bd0a]=_0x3d7f1d[_0x43bd0a],_0x3e6289[_0x43bd0a]=_0x39b700);

}else _0x3e6289[_0x3b0e46]=_0x39b700;
for(;
_0x12caf8<_0x268708;
_0x12caf8++)if(_0x43bd0a=_0x1c1cee['prefilters'][_0x12caf8]['call'](_0x4693ee,_0xdfc8d,_0x46212a,_0x4693ee['opts']))return _0x145ebc['isFunction'](_0x43bd0a['stop'])&&(_0x145ebc['_queueHooks'](_0x4693ee['elem'],_0x4693ee['opts']['queue'])['stop']=_0x145ebc['proxy'](_0x43bd0a['stop'],_0x43bd0a)),_0x43bd0a;
return _0x145ebc['map'](_0x46212a,_0x54eb84,_0x4693ee),_0x145ebc['isFunction'](_0x4693ee['opts']['start'])&&_0x4693ee['opts']['start']['call'](_0xdfc8d,_0x4693ee),_0x4693ee['progress'](_0x4693ee['opts']['progress'])['done'](_0x4693ee['opts']['done'],_0x4693ee['opts']['complete'])['fail'](_0x4693ee['opts']['fail'])['always'](_0x4693ee['opts']['always']),_0x145ebc['fx']['timer'](_0x145ebc['extend'](_0x2bc7cf,{
'elem':_0xdfc8d,'anim':_0x4693ee,'queue':_0x4693ee['opts']['queue']
})),_0x4693ee;

}function _0x1c617a(_0x2a799e){
return(_0x2a799e['match'](_0x585b2b)||[])['join']('\x20');

}function _0x265c8f(_0x42aaf9){
return _0x42aaf9['getAttribute']&&_0x42aaf9['getAttribute']('class')||'';

}function _0x5e7132(_0x34ef00,_0x2063ca,_0x8169da,_0x51ff7a){
var _0x2e1042;
if(Array['isArray'](_0x2063ca))_0x145ebc['each'](_0x2063ca,function(_0x464ee2,_0x233ce9){
_0x8169da||_0x15ef9e['test'](_0x34ef00)?_0x51ff7a(_0x34ef00,_0x233ce9):_0x5e7132(_0x34ef00+'['+('object'==typeof _0x233ce9&&null!=_0x233ce9?_0x464ee2:'')+']',_0x233ce9,_0x8169da,_0x51ff7a);

});
else{
if(_0x8169da||'object'!==_0x145ebc['type'](_0x2063ca))_0x51ff7a(_0x34ef00,_0x2063ca);
else{
for(_0x2e1042 in _0x2063ca)_0x5e7132(_0x34ef00+'['+_0x2e1042+']',_0x2063ca[_0x2e1042],_0x8169da,_0x51ff7a);

}
}
}function _0x4edbcd(_0x4d806e){
return function(_0x112fa1,_0x596cd0){
'string'!=typeof _0x112fa1&&(_0x596cd0=_0x112fa1,_0x112fa1='*');
var _0x42d4bc,_0x380783=0x0,_0x255898=_0x112fa1['toLowerCase']()['match'](_0x585b2b)||[];
if(_0x145ebc['isFunction'](_0x596cd0)){
for(;
_0x42d4bc=_0x255898[_0x380783++];
)'+'===_0x42d4bc[0x0]?(_0x42d4bc=_0x42d4bc['slice'](0x1)||'*',(_0x4d806e[_0x42d4bc]=_0x4d806e[_0x42d4bc]||[])['unshift'](_0x596cd0)):(_0x4d806e[_0x42d4bc]=_0x4d806e[_0x42d4bc]||[])['push'](_0x596cd0);

}
};

}function _0x8c0311(_0x4748b7,_0x4de9c5,_0x5db30a,_0x557ccb){
function _0x3bd7e8(_0x26d0eb){
var _0x70f707;
return _0x5bf6a7[_0x26d0eb]=!0x0,_0x145ebc['each'](_0x4748b7[_0x26d0eb]||[],function(_0x4918dd,_0x42ce42){
var _0x69e14f=_0x42ce42(_0x4de9c5,_0x5db30a,_0x557ccb);
return'string'!=typeof _0x69e14f||_0x273c49||_0x5bf6a7[_0x69e14f]?_0x273c49?!(_0x70f707=_0x69e14f):void 0x0:(_0x4de9c5['dataTypes']['unshift'](_0x69e14f),_0x3bd7e8(_0x69e14f),!0x1);

}),_0x70f707;

}var _0x5bf6a7={

},_0x273c49=_0x4748b7===_0x1e61ce;
return _0x3bd7e8(_0x4de9c5['dataTypes'][0x0])||!_0x5bf6a7['*']&&_0x3bd7e8('*');

}function _0xa5c039(_0x26b674,_0x365a4a){
var _0x212c12,_0x9fbf28,_0x436f20=_0x145ebc['ajaxSettings']['flatOptions']||{

};
for(_0x212c12 in _0x365a4a)void 0x0!==_0x365a4a[_0x212c12]&&((_0x436f20[_0x212c12]?_0x26b674:_0x9fbf28||(_0x9fbf28={

}))[_0x212c12]=_0x365a4a[_0x212c12]);
return _0x9fbf28&&_0x145ebc['extend'](!0x0,_0x26b674,_0x9fbf28),_0x26b674;

}var _0x4db33d=[],_0x392922=_0x5dbc33['document'],_0x192c54=Object['getPrototypeOf'],_0x3308da=_0x4db33d['slice'],_0x15662a=_0x4db33d['concat'],_0x3eecc5=_0x4db33d['push'],_0x1784dc=_0x4db33d['indexOf'],_0x4069a9={

},_0x5c5f98=_0x4069a9['toString'],_0x309f57=_0x4069a9['hasOwnProperty'],_0x5c250b=_0x309f57['toString'],_0x3cb6c0=_0x5c250b['call'](Object),_0x29fc14={

},_0x145ebc=function(_0x177b62,_0x49c30e){
return new _0x145ebc['fn']['init'](_0x177b62,_0x49c30e);

},_0x41d1e4=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4153e1=/^-ms-/,_0x1ee53d=/-([a-z])/g,_0x49f3a7=function(_0x44f05a,_0x101e38){
return _0x101e38['toUpperCase']();

};
_0x145ebc['fn']=_0x145ebc['prototype']={
'jquery':'3.2.1','constructor':_0x145ebc,'length':0x0,'toArray':function(){
return _0x3308da['call'](this);

},'get':function(_0x232e4c){
return null==_0x232e4c?_0x3308da['call'](this):0x0>_0x232e4c?this[_0x232e4c+this['length']]:this[_0x232e4c];

},'pushStack':function(_0x50dd4d){
return _0x50dd4d=_0x145ebc['merge'](this['constructor'](),_0x50dd4d),(_0x50dd4d['prevObject']=this,_0x50dd4d);

},'each':function(_0xcebba){
return _0x145ebc['each'](this,_0xcebba);

},'map':function(_0x2ae613){
return this['pushStack'](_0x145ebc['map'](this,function(_0x376b3b,_0x24fd14){
return _0x2ae613['call'](_0x376b3b,_0x24fd14,_0x376b3b);

}));

},'slice':function(){
return this['pushStack'](_0x3308da['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x37a517){
var _0x5195b0=this['length'];
return _0x37a517=+_0x37a517+(0x0>_0x37a517?_0x5195b0:0x0),this['pushStack'](0x0<=_0x37a517&&_0x37a517<_0x5195b0?[this[_0x37a517]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x3eecc5,'sort':_0x4db33d['sort'],'splice':_0x4db33d['splice']
},_0x145ebc['extend']=_0x145ebc['fn']['extend']=function(){
var _0x4eebc9,_0x64b791,_0xc51e0f,_0x799fc3,_0x36a236,_0x289558,_0x2d3733=arguments[0x0]||{

},_0x546502=0x1,_0x1a0726=arguments['length'],_0x1933d0=!0x1;
'boolean'==typeof _0x2d3733&&(_0x1933d0=_0x2d3733,_0x2d3733=arguments[_0x546502]||{

},_0x546502++),'object'==typeof _0x2d3733||_0x145ebc['isFunction'](_0x2d3733)||(_0x2d3733={

});
for(_0x546502===_0x1a0726&&(_0x2d3733=this,_0x546502--);
_0x546502<_0x1a0726;
_0x546502++)if(null!=(_0x4eebc9=arguments[_0x546502])){
for(_0x64b791 in _0x4eebc9)_0xc51e0f=_0x2d3733[_0x64b791],_0x799fc3=_0x4eebc9[_0x64b791],_0x2d3733!==_0x799fc3&&(_0x1933d0&&_0x799fc3&&(_0x145ebc['isPlainObject'](_0x799fc3)||(_0x36a236=Array['isArray'](_0x799fc3)))?(_0x36a236?(_0x36a236=!0x1,_0x289558=_0xc51e0f&&Array['isArray'](_0xc51e0f)?_0xc51e0f:[]):_0x289558=_0xc51e0f&&_0x145ebc['isPlainObject'](_0xc51e0f)?_0xc51e0f:{

},_0x2d3733[_0x64b791]=_0x145ebc['extend'](_0x1933d0,_0x289558,_0x799fc3)):void 0x0!==_0x799fc3&&(_0x2d3733[_0x64b791]=_0x799fc3));

}return _0x2d3733;

},_0x145ebc['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x431369){
throw Error(_0x431369);

},'noop':function(){

},'isFunction':function(_0x3dfede){
return'function'===_0x145ebc['type'](_0x3dfede);

},'isWindow':function(_0xcf39e5){
return null!=_0xcf39e5&&_0xcf39e5===_0xcf39e5['window'];

},'isNumeric':function(_0x2c6e3a){
var _0x3205e5=_0x145ebc['type'](_0x2c6e3a);
return('number'===_0x3205e5||'string'===_0x3205e5)&&!isNaN(_0x2c6e3a-parseFloat(_0x2c6e3a));

},'isPlainObject':function(_0x182354){
var _0x4efc3d,_0x2ca5fe;
return!(!_0x182354||'[object\x20Object]'!==_0x5c5f98['call'](_0x182354))&&(!(_0x4efc3d=_0x192c54(_0x182354))||(_0x2ca5fe=_0x309f57['call'](_0x4efc3d,'constructor')&&_0x4efc3d['constructor'],'function'==typeof _0x2ca5fe&&_0x5c250b['call'](_0x2ca5fe)===_0x3cb6c0));

},'isEmptyObject':function(_0x551ea2){
for(var _0x5bf857 in _0x551ea2)return!0x1;
return!0x0;

},'type':function(_0x5cea8a){
return null==_0x5cea8a?_0x5cea8a+'':'object'==typeof _0x5cea8a||'function'==typeof _0x5cea8a?_0x4069a9[_0x5c5f98['call'](_0x5cea8a)]||'object':typeof _0x5cea8a;

},'globalEval':function(_0x4c3f4a){
_0x44b23a(_0x4c3f4a);

},'camelCase':function(_0x24d73e){
return _0x24d73e['replace'](_0x4153e1,'ms-')['replace'](_0x1ee53d,_0x49f3a7);

},'each':function(_0x12dff1,_0x481b4b){
var _0x402b09,_0x2aba77=0x0;
if(_0x2ad45c(_0x12dff1)){
for(_0x402b09=_0x12dff1['length'];
_0x2aba77<_0x402b09&&!0x1!==_0x481b4b['call'](_0x12dff1[_0x2aba77],_0x2aba77,_0x12dff1[_0x2aba77]);
_0x2aba77++);

}else{
for(_0x2aba77 in _0x12dff1)if(!0x1===_0x481b4b['call'](_0x12dff1[_0x2aba77],_0x2aba77,_0x12dff1[_0x2aba77]))break;

}return _0x12dff1;

},'trim':function(_0x126a84){
return null==_0x126a84?'':(_0x126a84+'')['replace'](_0x41d1e4,'');

},'makeArray':function(_0x3bc1fb,_0x4e8d67){
var _0x228938=_0x4e8d67||[];
return null!=_0x3bc1fb&&(_0x2ad45c(Object(_0x3bc1fb))?_0x145ebc['merge'](_0x228938,'string'==typeof _0x3bc1fb?[_0x3bc1fb]:_0x3bc1fb):_0x3eecc5['call'](_0x228938,_0x3bc1fb)),_0x228938;

},'inArray':function(_0x371636,_0x109c46,_0x20cdfe){
return null==_0x109c46?-0x1:_0x1784dc['call'](_0x109c46,_0x371636,_0x20cdfe);

},'merge':function(_0x1de354,_0x2849b5){
for(var _0x607d88=+_0x2849b5['length'],_0x29dbab=0x0,_0x3e0a67=_0x1de354['length'];
_0x29dbab<_0x607d88;
_0x29dbab++)_0x1de354[_0x3e0a67++]=_0x2849b5[_0x29dbab];
return _0x1de354['length']=_0x3e0a67,_0x1de354;

},'grep':function(_0x4f28b7,_0x18bb8c,_0x30a2f3){
for(var _0xfcbf01=[],_0x49ae7c=0x0,_0x4d107b=_0x4f28b7['length'],_0x3264fb=!_0x30a2f3;
_0x49ae7c<_0x4d107b;
_0x49ae7c++)_0x30a2f3=!_0x18bb8c(_0x4f28b7[_0x49ae7c],_0x49ae7c),_0x30a2f3!==_0x3264fb&&_0xfcbf01['push'](_0x4f28b7[_0x49ae7c]);
return _0xfcbf01;

},'map':function(_0x4dfea8,_0x498737,_0x452173){
var _0x16bdbe,_0x357e1f,_0xc3906c=0x0,_0x4be137=[];
if(_0x2ad45c(_0x4dfea8)){
for(_0x16bdbe=_0x4dfea8['length'];
_0xc3906c<_0x16bdbe;
_0xc3906c++)_0x357e1f=_0x498737(_0x4dfea8[_0xc3906c],_0xc3906c,_0x452173),null!=_0x357e1f&&_0x4be137['push'](_0x357e1f);

}else{
for(_0xc3906c in _0x4dfea8)_0x357e1f=_0x498737(_0x4dfea8[_0xc3906c],_0xc3906c,_0x452173),null!=_0x357e1f&&_0x4be137['push'](_0x357e1f);

}return _0x15662a['apply']([],_0x4be137);

},'guid':0x1,'proxy':function(_0x580e41,_0xebe394){
var _0x730d8c,_0x1e11c9,_0x3fbaae;
if('string'==typeof _0xebe394&&(_0x730d8c=_0x580e41[_0xebe394],_0xebe394=_0x580e41,_0x580e41=_0x730d8c),_0x145ebc['isFunction'](_0x580e41))return _0x1e11c9=_0x3308da['call'](arguments,0x2),_0x3fbaae=function(){
return _0x580e41['apply'](_0xebe394||this,_0x1e11c9['concat'](_0x3308da['call'](arguments)));

},_0x3fbaae['guid']=_0x580e41['guid']=_0x580e41['guid']||_0x145ebc['guid']++,_0x3fbaae;

},'now':Date['now'],'support':_0x29fc14
}),'function'==typeof Symbol&&(_0x145ebc['fn'][Symbol['iterator']]=_0x4db33d[Symbol['iterator']]),_0x145ebc['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xcafa7,_0x3c5aad){
_0x4069a9['[object\x20'+_0x3c5aad+']']=_0x3c5aad['toLowerCase']();

});
var _0xd05dae,_0x54aec2=_0x5dbc33,_0x48b429=function(_0x15b69e,_0x589989,_0xd40ded,_0x1c4a18){
var _0x2f3655,_0xea9ffa,_0x565549,_0x1dcb36,_0x850882,_0x1e70ea=_0x589989&&_0x589989['ownerDocument'],_0x58069c=_0x589989?_0x589989['nodeType']:0x9;
if(_0xd40ded=_0xd40ded||[],'string'!=typeof _0x15b69e||!_0x15b69e||0x1!==_0x58069c&&0x9!==_0x58069c&&0xb!==_0x58069c)return _0xd40ded;
if(!_0x1c4a18&&((_0x589989?_0x589989['ownerDocument']||_0x589989:_0x348112)!==_0x3bfa52&&_0xd6bb3d(_0x589989),_0x589989=_0x589989||_0x3bfa52,_0x142eb9)){
if(0xb!==_0x58069c&&(_0x1dcb36=_0x36646c['exec'](_0x15b69e))){
if(_0x2f3655=_0x1dcb36[0x1]){
if(0x9===_0x58069c){
if(!(_0xea9ffa=_0x589989['getElementById'](_0x2f3655)))return _0xd40ded;
if(_0xea9ffa['id']===_0x2f3655)return _0xd40ded['push'](_0xea9ffa),_0xd40ded;

}else{
if(_0x1e70ea&&(_0xea9ffa=_0x1e70ea['getElementById'](_0x2f3655))&&_0x46a750(_0x589989,_0xea9ffa)&&_0xea9ffa['id']===_0x2f3655)return _0xd40ded['push'](_0xea9ffa),_0xd40ded;

}
}else{
if(_0x1dcb36[0x2])return _0x4d08d7['apply'](_0xd40ded,_0x589989['getElementsByTagName'](_0x15b69e)),_0xd40ded;
if((_0x2f3655=_0x1dcb36[0x3])&&_0x53656c['getElementsByClassName']&&_0x589989['getElementsByClassName'])return _0x4d08d7['apply'](_0xd40ded,_0x589989['getElementsByClassName'](_0x2f3655)),_0xd40ded;

}
}if(_0x53656c['qsa']&&!_0x3a0c46[_0x15b69e+'\x20']&&(!_0x119c52||!_0x119c52['test'](_0x15b69e))){
if(0x1!==_0x58069c)_0x1e70ea=_0x589989,_0x850882=_0x15b69e;
else{
if('object'!==_0x589989['nodeName']['toLowerCase']()){
(_0x565549=_0x589989['getAttribute']('id'))?_0x565549=_0x565549['replace'](_0x397663,_0x19d4a8):_0x589989['setAttribute']('id',_0x565549=_0x2c8187),_0xea9ffa=_0x90605c(_0x15b69e);
for(_0x2f3655=_0xea9ffa['length'];
_0x2f3655--;
)_0xea9ffa[_0x2f3655]='#'+_0x565549+'\x20'+_0xfadef7(_0xea9ffa[_0x2f3655]);
_0x850882=_0xea9ffa['join'](','),_0x1e70ea=_0x2c3809['test'](_0x15b69e)&&_0xbaa865(_0x589989['parentNode'])||_0x589989;

}
}if(_0x850882)try{
return _0x4d08d7['apply'](_0xd40ded,_0x1e70ea['querySelectorAll'](_0x850882)),_0xd40ded;

}catch(_0x2629c1){

}finally{
_0x565549===_0x2c8187&&_0x589989['removeAttribute']('id');

}
}
}return _0x19ebf8(_0x15b69e['replace'](_0x16527a,'$1'),_0x589989,_0xd40ded,_0x1c4a18);

},_0x4492a2=function(){
function _0x209f6a(_0x33f785,_0xcce8bd){
return _0x388e90['push'](_0x33f785+'\x20')>_0x3fdba6['cacheLength']&&delete _0x209f6a[_0x388e90['shift']()],_0x209f6a[_0x33f785+'\x20']=_0xcce8bd;

}var _0x388e90=[];
return _0x209f6a;

},_0x107195=function(_0x4fc0fa){
return _0x4fc0fa[_0x2c8187]=!0x0,_0x4fc0fa;

},_0x1f6e12=function(_0x5ab173){
var _0x146354=_0x3bfa52['createElement']('fieldset');
try{
return!!_0x5ab173(_0x146354);

}catch(_0x4c1164){
return!0x1;

}finally{
_0x146354['parentNode']&&_0x146354['parentNode']['removeChild'](_0x146354);

}
},_0x282048=function(_0x4712de,_0x462a26){
for(var _0x9ce627=_0x4712de['split']('|'),_0x4c1be6=_0x9ce627['length'];
_0x4c1be6--;
)_0x3fdba6['attrHandle'][_0x9ce627[_0x4c1be6]]=_0x462a26;

},_0x2bd375=function(_0x4d5a7a,_0x28c3dd){
var _0xdc0ed9=_0x28c3dd&&_0x4d5a7a,_0x2af2a1=_0xdc0ed9&&0x1===_0x4d5a7a['nodeType']&&0x1===_0x28c3dd['nodeType']&&_0x4d5a7a['sourceIndex']-_0x28c3dd['sourceIndex'];
if(_0x2af2a1)return _0x2af2a1;
if(_0xdc0ed9){
for(;
_0xdc0ed9=_0xdc0ed9['nextSibling'];
)if(_0xdc0ed9===_0x28c3dd)return-0x1;

}return _0x4d5a7a?0x1:-0x1;

},_0x482c1f=function(_0xb55d6d){
return function(_0x28992d){
return'input'===_0x28992d['nodeName']['toLowerCase']()&&_0x28992d['type']===_0xb55d6d;

};

},_0x118726=function(_0x1d530f){
return function(_0x1faf20){
var _0x1ececa=_0x1faf20['nodeName']['toLowerCase']();
return('input'===_0x1ececa||'button'===_0x1ececa)&&_0x1faf20['type']===_0x1d530f;

};

},_0x64570d=function(_0x4a81b3){
return function(_0x21dcde){
return'form'in _0x21dcde?_0x21dcde['parentNode']&&!0x1===_0x21dcde['disabled']?'label'in _0x21dcde?'label'in _0x21dcde['parentNode']?_0x21dcde['parentNode']['disabled']===_0x4a81b3:_0x21dcde['disabled']===_0x4a81b3:_0x21dcde['isDisabled']===_0x4a81b3||_0x21dcde['isDisabled']!==!_0x4a81b3&&_0x2e4297(_0x21dcde)===_0x4a81b3:_0x21dcde['disabled']===_0x4a81b3:'label'in _0x21dcde&&_0x21dcde['disabled']===_0x4a81b3;

};

},_0x225916=function(_0xd32a91){
return _0x107195(function(_0x1bc738){
return _0x1bc738=+_0x1bc738,_0x107195(function(_0x24315a,_0x47e10e){
for(var _0x3976cd,_0x3461a0=_0xd32a91([],_0x24315a['length'],_0x1bc738),_0x1d536b=_0x3461a0['length'];
_0x1d536b--;
)_0x24315a[_0x3976cd=_0x3461a0[_0x1d536b]]&&(_0x24315a[_0x3976cd]=!(_0x47e10e[_0x3976cd]=_0x24315a[_0x3976cd]));

});

});

},_0xbaa865=function(_0x14a62e){
return _0x14a62e&&'undefined'!=typeof _0x14a62e['getElementsByTagName']&&_0x14a62e;

},_0x5b7bb6=function(){

},_0xfadef7=function(_0x147965){
for(var _0xcc613e=0x0,_0x157923=_0x147965['length'],_0x24a3ab='';
_0xcc613e<_0x157923;
_0xcc613e++)_0x24a3ab+=_0x147965[_0xcc613e]['value'];
return _0x24a3ab;

},_0x42a857=function(_0x47835a,_0x14d748,_0x8959d){
var _0x4f3582=_0x14d748['dir'],_0xff1f73=_0x14d748['next'],_0x1e712f=_0xff1f73||_0x4f3582,_0x49ad2c=_0x8959d&&'parentNode'===_0x1e712f,_0x50fca4=_0x4dc9d2++;
return _0x14d748['first']?function(_0x7f82a7,_0x18571e,_0x29a502){
for(;
_0x7f82a7=_0x7f82a7[_0x4f3582];
)if(0x1===_0x7f82a7['nodeType']||_0x49ad2c)return _0x47835a(_0x7f82a7,_0x18571e,_0x29a502);
return!0x1;

}:function(_0x42aa03,_0x42b222,_0x17d594){
var _0x581474,_0x3c0b4c,_0xad9e97,_0x564cb1=[_0x5e9214,_0x50fca4];
if(_0x17d594)for(;
_0x42aa03=_0x42aa03[_0x4f3582];
){
if((0x1===_0x42aa03['nodeType']||_0x49ad2c)&&_0x47835a(_0x42aa03,_0x42b222,_0x17d594))return!0x0;

}else{
for(;
_0x42aa03=_0x42aa03[_0x4f3582];
)if(0x1===_0x42aa03['nodeType']||_0x49ad2c){
if(_0xad9e97=_0x42aa03[_0x2c8187]||(_0x42aa03[_0x2c8187]={

}),_0x3c0b4c=_0xad9e97[_0x42aa03['uniqueID']]||(_0xad9e97[_0x42aa03['uniqueID']]={

}),_0xff1f73&&_0xff1f73===_0x42aa03['nodeName']['toLowerCase']())_0x42aa03=_0x42aa03[_0x4f3582]||_0x42aa03;
else{
if((_0x581474=_0x3c0b4c[_0x1e712f])&&_0x581474[0x0]===_0x5e9214&&_0x581474[0x1]===_0x50fca4)return _0x564cb1[0x2]=_0x581474[0x2];
if(_0x3c0b4c[_0x1e712f]=_0x564cb1,_0x564cb1[0x2]=_0x47835a(_0x42aa03,_0x42b222,_0x17d594))return!0x0;

}
}
}return!0x1;

};

},_0x473757=function(_0x238df7){
return 0x1<_0x238df7['length']?function(_0x47db0e,_0x3433dd,_0x226d1b){
for(var _0x2413a8=_0x238df7['length'];
_0x2413a8--;
)if(!_0x238df7[_0x2413a8](_0x47db0e,_0x3433dd,_0x226d1b))return!0x1;
return!0x0;

}:_0x238df7[0x0];

},_0x750c39=function(_0x2461b9,_0x8bcbc,_0x24c016,_0x292cde,_0x3dc3d7){
for(var _0x2ab753,_0x4e9dcd=[],_0x4cfd2a=0x0,_0x4dce1b=_0x2461b9['length'],_0x3d426c=null!=_0x8bcbc;
_0x4cfd2a<_0x4dce1b;
_0x4cfd2a++)(_0x2ab753=_0x2461b9[_0x4cfd2a])&&(_0x24c016&&!_0x24c016(_0x2ab753,_0x292cde,_0x3dc3d7)||(_0x4e9dcd['push'](_0x2ab753),_0x3d426c&&_0x8bcbc['push'](_0x4cfd2a)));
return _0x4e9dcd;

},_0x21d74c=function(_0x22de85,_0x41a8e3,_0x5a4516,_0x3548ad,_0xd69145,_0x22a898){
return _0x3548ad&&!_0x3548ad[_0x2c8187]&&(_0x3548ad=_0x21d74c(_0x3548ad)),_0xd69145&&!_0xd69145[_0x2c8187]&&(_0xd69145=_0x21d74c(_0xd69145,_0x22a898)),_0x107195(function(_0x3eab5b,_0x2366ff,_0xda8291,_0x4d8338){
var _0x547c0c,_0x47078e,_0x330338=[],_0x5ed9b4=[],_0x3d7aae=_0x2366ff['length'],_0x58f143;
if(!(_0x58f143=_0x3eab5b)){
_0x58f143=_0x41a8e3||'*';
for(var _0x1e4ac5=_0xda8291['nodeType']?[_0xda8291]:_0xda8291,_0x4bcefb=[],_0x5994ef=0x0,_0x47677b=_0x1e4ac5['length'];
_0x5994ef<_0x47677b;
_0x5994ef++)_0x48b429(_0x58f143,_0x1e4ac5[_0x5994ef],_0x4bcefb);
_0x58f143=_0x4bcefb;

}_0x58f143=!_0x22de85||!_0x3eab5b&&_0x41a8e3?_0x58f143:_0x750c39(_0x58f143,_0x330338,_0x22de85,_0xda8291,_0x4d8338),_0x1e4ac5=_0x5a4516?_0xd69145||(_0x3eab5b?_0x22de85:_0x3d7aae||_0x3548ad)?[]:_0x2366ff:_0x58f143;
if(_0x5a4516&&_0x5a4516(_0x58f143,_0x1e4ac5,_0xda8291,_0x4d8338),_0x3548ad){
_0x547c0c=_0x750c39(_0x1e4ac5,_0x5ed9b4),_0x3548ad(_0x547c0c,[],_0xda8291,_0x4d8338);
for(_0xda8291=_0x547c0c['length'];
_0xda8291--;
)(_0x47078e=_0x547c0c[_0xda8291])&&(_0x1e4ac5[_0x5ed9b4[_0xda8291]]=!(_0x58f143[_0x5ed9b4[_0xda8291]]=_0x47078e));

}if(_0x3eab5b){
if(_0xd69145||_0x22de85){
if(_0xd69145){
_0x547c0c=[];
for(_0xda8291=_0x1e4ac5['length'];
_0xda8291--;
)(_0x47078e=_0x1e4ac5[_0xda8291])&&_0x547c0c['push'](_0x58f143[_0xda8291]=_0x47078e);
_0xd69145(null,_0x1e4ac5=[],_0x547c0c,_0x4d8338);

}for(_0xda8291=_0x1e4ac5['length'];
_0xda8291--;
)(_0x47078e=_0x1e4ac5[_0xda8291])&&-0x1<(_0x547c0c=_0xd69145?_0x3bb3cd(_0x3eab5b,_0x47078e):_0x330338[_0xda8291])&&(_0x3eab5b[_0x547c0c]=!(_0x2366ff[_0x547c0c]=_0x47078e));

}
}else _0x1e4ac5=_0x750c39(_0x1e4ac5===_0x2366ff?_0x1e4ac5['splice'](_0x3d7aae,_0x1e4ac5['length']):_0x1e4ac5),_0xd69145?_0xd69145(null,_0x2366ff,_0x1e4ac5,_0x4d8338):_0x4d08d7['apply'](_0x2366ff,_0x1e4ac5);

});

},_0x4f633a=function(_0x11ffca){
var _0x1d289c,_0x49d7b3,_0x5c29dc,_0x1be554=_0x11ffca['length'],_0x1acd86=_0x3fdba6['relative'][_0x11ffca[0x0]['type']];
_0x49d7b3=_0x1acd86||_0x3fdba6['relative']['\x20'];
for(var _0xd8f2ab=_0x1acd86?0x1:0x0,_0x4c8bf4=_0x42a857(function(_0x50d6e5){
return _0x50d6e5===_0x1d289c;

},_0x49d7b3,!0x0),_0x56aa4c=_0x42a857(function(_0xf19774){
return-0x1<_0x3bb3cd(_0x1d289c,_0xf19774);

},_0x49d7b3,!0x0),_0x171406=[function(_0x3b80f9,_0x3ddf01,_0x10668e){
return _0x3b80f9=!_0x1acd86&&(_0x10668e||_0x3ddf01!==_0x2ce09d)||((_0x1d289c=_0x3ddf01)['nodeType']?_0x4c8bf4(_0x3b80f9,_0x3ddf01,_0x10668e):_0x56aa4c(_0x3b80f9,_0x3ddf01,_0x10668e)),(_0x1d289c=null,_0x3b80f9);

}];
_0xd8f2ab<_0x1be554;
_0xd8f2ab++)if(_0x49d7b3=_0x3fdba6['relative'][_0x11ffca[_0xd8f2ab]['type']])_0x171406=[_0x42a857(_0x473757(_0x171406),_0x49d7b3)];
else{
if(_0x49d7b3=_0x3fdba6['filter'][_0x11ffca[_0xd8f2ab]['type']]['apply'](null,_0x11ffca[_0xd8f2ab]['matches']),_0x49d7b3[_0x2c8187]){
for(_0x5c29dc=++_0xd8f2ab;
_0x5c29dc<_0x1be554&&!_0x3fdba6['relative'][_0x11ffca[_0x5c29dc]['type']];
_0x5c29dc++);
return _0x21d74c(0x1<_0xd8f2ab&&_0x473757(_0x171406),0x1<_0xd8f2ab&&_0xfadef7(_0x11ffca['slice'](0x0,_0xd8f2ab-0x1)['concat']({
'value':'\x20'===_0x11ffca[_0xd8f2ab-0x2]['type']?'*':''
}))['replace'](_0x16527a,'$1'),_0x49d7b3,_0xd8f2ab<_0x5c29dc&&_0x4f633a(_0x11ffca['slice'](_0xd8f2ab,_0x5c29dc)),_0x5c29dc<_0x1be554&&_0x4f633a(_0x11ffca=_0x11ffca['slice'](_0x5c29dc)),_0x5c29dc<_0x1be554&&_0xfadef7(_0x11ffca));

}_0x171406['push'](_0x49d7b3);

}return _0x473757(_0x171406);

},_0x3c5431,_0x53656c,_0x3fdba6,_0x5db2eb,_0x37600e,_0x90605c,_0xc4f107,_0x19ebf8,_0x2ce09d,_0x22d1d9,_0x5ea16f,_0xd6bb3d,_0x3bfa52,_0x2632d5,_0x142eb9,_0x119c52,_0x1e006b,_0x364487,_0x46a750,_0x2c8187='sizzle'+0x1*new Date(),_0x348112=_0x54aec2['document'],_0x5e9214=0x0,_0x4dc9d2=0x0,_0x577406=_0x4492a2(),_0x5dc2c4=_0x4492a2(),_0x3a0c46=_0x4492a2(),_0x512cca=function(_0x46df34,_0x4861d2){
return _0x46df34===_0x4861d2&&(_0x5ea16f=!0x0),0x0;

},_0x21f206={

}['hasOwnProperty'],_0x6a2588=[],_0x1c75ca=_0x6a2588['pop'],_0x4d48e9=_0x6a2588['push'],_0x4d08d7=_0x6a2588['push'],_0x55709e=_0x6a2588['slice'],_0x3bb3cd=function(_0x367dd1,_0x21b39d){
for(var _0x420b86=0x0,_0x236a5d=_0x367dd1['length'];
_0x420b86<_0x236a5d;
_0x420b86++)if(_0x367dd1[_0x420b86]===_0x21b39d)return _0x420b86;
return-0x1;

},_0x3c55f7=/[\x20\t\r\n\f]+/g,_0x16527a=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x13ca5f=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1ed621=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x153fac=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x360ca5=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x164ef5=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1c11f9={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x7a98c4=/^(?:input|select|textarea|button)$/i,_0xf5a897=/^h\d$/i,_0x4b10cf=/^[^{
]+\{
\s*\[native \w/,_0x36646c=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x2c3809=/[+~]/,_0x3ef352=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x4256c4=function(_0x1181e3,_0xb71a22,_0x5805fd){
return _0x1181e3='0x'+_0xb71a22-0x10000,_0x1181e3!==_0x1181e3||_0x5805fd?_0xb71a22:0x0>_0x1181e3?String['fromCharCode'](_0x1181e3+0x10000):String['fromCharCode'](_0x1181e3>>0xa|0xd800,0x3ff&_0x1181e3|0xdc00);

},_0x397663=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x19d4a8=function(_0x2042c3,_0x513ba6){
return _0x513ba6?'\x00'===_0x2042c3?'�':_0x2042c3['slice'](0x0,-0x1)+'\x5c'+_0x2042c3['charCodeAt'](_0x2042c3['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x2042c3;

},_0x2da374=function(){
_0xd6bb3d();

},_0x2e4297=_0x42a857(function(_0x128834){
return!0x0===_0x128834['disabled']&&('form'in _0x128834||'label'in _0x128834);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x4d08d7['apply'](_0x6a2588=_0x55709e['call'](_0x348112['childNodes']),_0x348112['childNodes']),_0x6a2588[_0x348112['childNodes']['length']]['nodeType'];

}catch(_0x4c553b){
_0x4d08d7={
'apply':_0x6a2588['length']?function(_0x419bc9,_0x1f8873){
_0x4d48e9['apply'](_0x419bc9,_0x55709e['call'](_0x1f8873));

}:function(_0x516c46,_0x481083){
for(var _0x1f6602=_0x516c46['length'],_0x3c8896=0x0;
_0x516c46[_0x1f6602++]=_0x481083[_0x3c8896++];
);
_0x516c46['length']=_0x1f6602-0x1;

}
};

}_0x53656c=_0x48b429['support']={

},_0x37600e=_0x48b429['isXML']=function(_0x4549c4){
return _0x4549c4=_0x4549c4&&(_0x4549c4['ownerDocument']||_0x4549c4)['documentElement'],!!_0x4549c4&&'HTML'!==_0x4549c4['nodeName'];

},_0xd6bb3d=_0x48b429['setDocument']=function(_0x5e8c68){
var _0x2f3905,_0x1ad76c;
return _0x5e8c68=_0x5e8c68?_0x5e8c68['ownerDocument']||_0x5e8c68:_0x348112,_0x5e8c68!==_0x3bfa52&&0x9===_0x5e8c68['nodeType']&&_0x5e8c68['documentElement']?(_0x3bfa52=_0x5e8c68,_0x2632d5=_0x3bfa52['documentElement'],_0x142eb9=!_0x37600e(_0x3bfa52),_0x348112!==_0x3bfa52&&(_0x1ad76c=_0x3bfa52['defaultView'])&&_0x1ad76c['top']!==_0x1ad76c&&(_0x1ad76c['addEventListener']?_0x1ad76c['addEventListener']('unload',_0x2da374,!0x1):_0x1ad76c['attachEvent']&&_0x1ad76c['attachEvent']('onunload',_0x2da374)),_0x53656c['attributes']=_0x1f6e12(function(_0x864bf2){
return _0x864bf2['className']='i',!_0x864bf2['getAttribute']('className');

}),_0x53656c['getElementsByTagName']=_0x1f6e12(function(_0x21c4dc){
return _0x21c4dc['appendChild'](_0x3bfa52['createComment']('')),!_0x21c4dc['getElementsByTagName']('*')['length'];

}),_0x53656c['getElementsByClassName']=_0x4b10cf['test'](_0x3bfa52['getElementsByClassName']),_0x53656c['getById']=_0x1f6e12(function(_0x56afda){
return _0x2632d5['appendChild'](_0x56afda)['id']=_0x2c8187,!_0x3bfa52['getElementsByName']||!_0x3bfa52['getElementsByName'](_0x2c8187)['length'];

}),_0x53656c['getById']?(_0x3fdba6['filter']['ID']=function(_0x1e43b5){
var _0x1a19ca=_0x1e43b5['replace'](_0x3ef352,_0x4256c4);
return function(_0x15ea47){
return _0x15ea47['getAttribute']('id')===_0x1a19ca;

};

},_0x3fdba6['find']['ID']=function(_0x33ee79,_0x3c4f38){
if('undefined'!=typeof _0x3c4f38['getElementById']&&_0x142eb9){
var _0x598501=_0x3c4f38['getElementById'](_0x33ee79);
return _0x598501?[_0x598501]:[];

}
}):(_0x3fdba6['filter']['ID']=function(_0xf9f39e){
var _0x110d3a=_0xf9f39e['replace'](_0x3ef352,_0x4256c4);
return function(_0x4ad21f){
return(_0x4ad21f='undefined'!=typeof _0x4ad21f['getAttributeNode']&&_0x4ad21f['getAttributeNode']('id'))&&_0x4ad21f['value']===_0x110d3a;

};

},_0x3fdba6['find']['ID']=function(_0x2287a4,_0x508af8){
if('undefined'!=typeof _0x508af8['getElementById']&&_0x142eb9){
var _0x430b63,_0x56468d,_0x14dfa7,_0x2747c6=_0x508af8['getElementById'](_0x2287a4);
if(_0x2747c6){
if(_0x430b63=_0x2747c6['getAttributeNode']('id'),_0x430b63&&_0x430b63['value']===_0x2287a4)return[_0x2747c6];
_0x14dfa7=_0x508af8['getElementsByName'](_0x2287a4);
for(_0x56468d=0x0;
_0x2747c6=_0x14dfa7[_0x56468d++];
)if(_0x430b63=_0x2747c6['getAttributeNode']('id'),_0x430b63&&_0x430b63['value']===_0x2287a4)return[_0x2747c6];

}return[];

}
}),_0x3fdba6['find']['TAG']=_0x53656c['getElementsByTagName']?function(_0x2f4160,_0x52acdc){
return'undefined'!=typeof _0x52acdc['getElementsByTagName']?_0x52acdc['getElementsByTagName'](_0x2f4160):_0x53656c['qsa']?_0x52acdc['querySelectorAll'](_0x2f4160):void 0x0;

}:function(_0x4a4f41,_0x17d6f3){
var _0x37cbff,_0x534c75=[],_0x1d9355=0x0,_0x2aab9d=_0x17d6f3['getElementsByTagName'](_0x4a4f41);
if('*'===_0x4a4f41){
for(;
_0x37cbff=_0x2aab9d[_0x1d9355++];
)0x1===_0x37cbff['nodeType']&&_0x534c75['push'](_0x37cbff);
return _0x534c75;

}return _0x2aab9d;

},_0x3fdba6['find']['CLASS']=_0x53656c['getElementsByClassName']&&function(_0x1e7404,_0x3e7b4){
if('undefined'!=typeof _0x3e7b4['getElementsByClassName']&&_0x142eb9)return _0x3e7b4['getElementsByClassName'](_0x1e7404);

},_0x1e006b=[],_0x119c52=[],(_0x53656c['qsa']=_0x4b10cf['test'](_0x3bfa52['querySelectorAll']))&&(_0x1f6e12(function(_0x2afed1){
_0x2632d5['appendChild'](_0x2afed1)['innerHTML']='<a\x20id=\x27'+_0x2c8187+'\x27></a><select\x20id=\x27'+_0x2c8187+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x2afed1['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x119c52['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x2afed1['querySelectorAll']('[selected]')['length']||_0x119c52['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x2afed1['querySelectorAll']('[id~='+_0x2c8187+'-]')['length']||_0x119c52['push']('~='),_0x2afed1['querySelectorAll'](':checked')['length']||_0x119c52['push'](':checked'),_0x2afed1['querySelectorAll']('a#'+_0x2c8187+'+*')['length']||_0x119c52['push']('.#.+[+~]');

}),_0x1f6e12(function(_0x4bc733){
_0x4bc733['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x15e0e0=_0x3bfa52['createElement']('input');
_0x15e0e0['setAttribute']('type','hidden'),_0x4bc733['appendChild'](_0x15e0e0)['setAttribute']('name','D'),_0x4bc733['querySelectorAll']('[name=d]')['length']&&_0x119c52['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x4bc733['querySelectorAll'](':enabled')['length']&&_0x119c52['push'](':enabled',':disabled'),_0x2632d5['appendChild'](_0x4bc733)['disabled']=!0x0,0x2!==_0x4bc733['querySelectorAll'](':disabled')['length']&&_0x119c52['push'](':enabled',':disabled'),_0x4bc733['querySelectorAll']('*,:x'),_0x119c52['push'](',.*:');

})),(_0x53656c['matchesSelector']=_0x4b10cf['test'](_0x364487=_0x2632d5['matches']||_0x2632d5['webkitMatchesSelector']||_0x2632d5['mozMatchesSelector']||_0x2632d5['oMatchesSelector']||_0x2632d5['msMatchesSelector']))&&_0x1f6e12(function(_0x50c297){
_0x53656c['disconnectedMatch']=_0x364487['call'](_0x50c297,'*'),_0x364487['call'](_0x50c297,'[s!=\x27\x27]:x'),_0x1e006b['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x119c52=_0x119c52['length']&&RegExp(_0x119c52['join']('|')),_0x1e006b=_0x1e006b['length']&&RegExp(_0x1e006b['join']('|')),_0x2f3905=_0x4b10cf['test'](_0x2632d5['compareDocumentPosition']),_0x46a750=_0x2f3905||_0x4b10cf['test'](_0x2632d5['contains'])?function(_0x5a13d1,_0x35d5a7){
var _0x22139b=0x9===_0x5a13d1['nodeType']?_0x5a13d1['documentElement']:_0x5a13d1,_0x132ee0=_0x35d5a7&&_0x35d5a7['parentNode'];
return _0x5a13d1===_0x132ee0||!(!_0x132ee0||0x1!==_0x132ee0['nodeType']||!(_0x22139b['contains']?_0x22139b['contains'](_0x132ee0):_0x5a13d1['compareDocumentPosition']&&0x10&_0x5a13d1['compareDocumentPosition'](_0x132ee0)));

}:function(_0x4a0db1,_0x3c6aa6){
if(_0x3c6aa6){
for(;
_0x3c6aa6=_0x3c6aa6['parentNode'];
)if(_0x3c6aa6===_0x4a0db1)return!0x0;

}return!0x1;

},_0x512cca=_0x2f3905?function(_0x260892,_0x509199){
if(_0x260892===_0x509199)return _0x5ea16f=!0x0,0x0;
var _0x22074d=!_0x260892['compareDocumentPosition']-!_0x509199['compareDocumentPosition'];
return _0x22074d?_0x22074d:(_0x22074d=(_0x260892['ownerDocument']||_0x260892)===(_0x509199['ownerDocument']||_0x509199)?_0x260892['compareDocumentPosition'](_0x509199):0x1,0x1&_0x22074d||!_0x53656c['sortDetached']&&_0x509199['compareDocumentPosition'](_0x260892)===_0x22074d?_0x260892===_0x3bfa52||_0x260892['ownerDocument']===_0x348112&&_0x46a750(_0x348112,_0x260892)?-0x1:_0x509199===_0x3bfa52||_0x509199['ownerDocument']===_0x348112&&_0x46a750(_0x348112,_0x509199)?0x1:_0x22d1d9?_0x3bb3cd(_0x22d1d9,_0x260892)-_0x3bb3cd(_0x22d1d9,_0x509199):0x0:0x4&_0x22074d?-0x1:0x1);

}:function(_0x5698d0,_0x27fdfb){
if(_0x5698d0===_0x27fdfb)return _0x5ea16f=!0x0,0x0;
var _0x5178af,_0x3a6df3=0x0;
_0x5178af=_0x5698d0['parentNode'];
var _0xe3c662=_0x27fdfb['parentNode'],_0x3ab724=[_0x5698d0],_0x4b76dd=[_0x27fdfb];
if(!_0x5178af||!_0xe3c662)return _0x5698d0===_0x3bfa52?-0x1:_0x27fdfb===_0x3bfa52?0x1:_0x5178af?-0x1:_0xe3c662?0x1:_0x22d1d9?_0x3bb3cd(_0x22d1d9,_0x5698d0)-_0x3bb3cd(_0x22d1d9,_0x27fdfb):0x0;
if(_0x5178af===_0xe3c662)return _0x2bd375(_0x5698d0,_0x27fdfb);
for(_0x5178af=_0x5698d0;
_0x5178af=_0x5178af['parentNode'];
)_0x3ab724['unshift'](_0x5178af);
for(_0x5178af=_0x27fdfb;
_0x5178af=_0x5178af['parentNode'];
)_0x4b76dd['unshift'](_0x5178af);
for(;
_0x3ab724[_0x3a6df3]===_0x4b76dd[_0x3a6df3];
)_0x3a6df3++;
return _0x3a6df3?_0x2bd375(_0x3ab724[_0x3a6df3],_0x4b76dd[_0x3a6df3]):_0x3ab724[_0x3a6df3]===_0x348112?-0x1:_0x4b76dd[_0x3a6df3]===_0x348112?0x1:0x0;

},_0x3bfa52):_0x3bfa52;

},_0x48b429['matches']=function(_0x46ec4d,_0x1ac2a3){
return _0x48b429(_0x46ec4d,null,null,_0x1ac2a3);

},_0x48b429['matchesSelector']=function(_0x289025,_0x2d9751){
if((_0x289025['ownerDocument']||_0x289025)!==_0x3bfa52&&_0xd6bb3d(_0x289025),_0x2d9751=_0x2d9751['replace'](_0x153fac,'=\x27$1\x27]'),_0x53656c['matchesSelector']&&_0x142eb9&&!_0x3a0c46[_0x2d9751+'\x20']&&(!_0x1e006b||!_0x1e006b['test'](_0x2d9751))&&(!_0x119c52||!_0x119c52['test'](_0x2d9751)))try{
var _0x4cd2ce=_0x364487['call'](_0x289025,_0x2d9751);
if(_0x4cd2ce||_0x53656c['disconnectedMatch']||_0x289025['document']&&0xb!==_0x289025['document']['nodeType'])return _0x4cd2ce;

}catch(_0x1d5d82){

}return 0x0<_0x48b429(_0x2d9751,_0x3bfa52,null,[_0x289025])['length'];

},_0x48b429['contains']=function(_0x7851d8,_0x5eaaa4){
return(_0x7851d8['ownerDocument']||_0x7851d8)!==_0x3bfa52&&_0xd6bb3d(_0x7851d8),_0x46a750(_0x7851d8,_0x5eaaa4);

},_0x48b429['attr']=function(_0x1b2a64,_0x1c5185){
(_0x1b2a64['ownerDocument']||_0x1b2a64)!==_0x3bfa52&&_0xd6bb3d(_0x1b2a64);
var _0x26020a=_0x3fdba6['attrHandle'][_0x1c5185['toLowerCase']()],_0x26020a=_0x26020a&&_0x21f206['call'](_0x3fdba6['attrHandle'],_0x1c5185['toLowerCase']())?_0x26020a(_0x1b2a64,_0x1c5185,!_0x142eb9):void 0x0;
return void 0x0!==_0x26020a?_0x26020a:_0x53656c['attributes']||!_0x142eb9?_0x1b2a64['getAttribute'](_0x1c5185):(_0x26020a=_0x1b2a64['getAttributeNode'](_0x1c5185))&&_0x26020a['specified']?_0x26020a['value']:null;

},_0x48b429['escape']=function(_0x1a0bfd){
return(_0x1a0bfd+'')['replace'](_0x397663,_0x19d4a8);

},_0x48b429['error']=function(_0x15b92c){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x15b92c);

},_0x48b429['uniqueSort']=function(_0x9fe84d){
var _0x42e3d5,_0x221d27=[],_0x54e895=0x0,_0xcbd1f9=0x0;
if(_0x5ea16f=!_0x53656c['detectDuplicates'],_0x22d1d9=!_0x53656c['sortStable']&&_0x9fe84d['slice'](0x0),_0x9fe84d['sort'](_0x512cca),_0x5ea16f){
for(;
_0x42e3d5=_0x9fe84d[_0xcbd1f9++];
)_0x42e3d5===_0x9fe84d[_0xcbd1f9]&&(_0x54e895=_0x221d27['push'](_0xcbd1f9));
for(;
_0x54e895--;
)_0x9fe84d['splice'](_0x221d27[_0x54e895],0x1);

}return _0x22d1d9=null,_0x9fe84d;

},_0x5db2eb=_0x48b429['getText']=function(_0x46de22){
var _0x594aae,_0x1c68a9='',_0x47b3a4=0x0;
if(_0x594aae=_0x46de22['nodeType']){
if(0x1===_0x594aae||0x9===_0x594aae||0xb===_0x594aae){
if('string'==typeof _0x46de22['textContent'])return _0x46de22['textContent'];
for(_0x46de22=_0x46de22['firstChild'];
_0x46de22;
_0x46de22=_0x46de22['nextSibling'])_0x1c68a9+=_0x5db2eb(_0x46de22);

}else{
if(0x3===_0x594aae||0x4===_0x594aae)return _0x46de22['nodeValue'];

}
}else{
for(;
_0x594aae=_0x46de22[_0x47b3a4++];
)_0x1c68a9+=_0x5db2eb(_0x594aae);

}return _0x1c68a9;

},_0x3fdba6=_0x48b429['selectors']={
'cacheLength':0x32,'createPseudo':_0x107195,'match':_0x1c11f9,'attrHandle':{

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
'ATTR':function(_0xd766f7){
return _0xd766f7[0x1]=_0xd766f7[0x1]['replace'](_0x3ef352,_0x4256c4),_0xd766f7[0x3]=(_0xd766f7[0x3]||_0xd766f7[0x4]||_0xd766f7[0x5]||'')['replace'](_0x3ef352,_0x4256c4),'~='===_0xd766f7[0x2]&&(_0xd766f7[0x3]='\x20'+_0xd766f7[0x3]+'\x20'),_0xd766f7['slice'](0x0,0x4);

},'CHILD':function(_0x4f47ca){
return _0x4f47ca[0x1]=_0x4f47ca[0x1]['toLowerCase'](),'nth'===_0x4f47ca[0x1]['slice'](0x0,0x3)?(_0x4f47ca[0x3]||_0x48b429['error'](_0x4f47ca[0x0]),_0x4f47ca[0x4]=+(_0x4f47ca[0x4]?_0x4f47ca[0x5]+(_0x4f47ca[0x6]||0x1):0x2*('even'===_0x4f47ca[0x3]||'odd'===_0x4f47ca[0x3])),_0x4f47ca[0x5]=+(_0x4f47ca[0x7]+_0x4f47ca[0x8]||'odd'===_0x4f47ca[0x3])):_0x4f47ca[0x3]&&_0x48b429['error'](_0x4f47ca[0x0]),_0x4f47ca;

},'PSEUDO':function(_0x5d1f55){
var _0x41d1b4,_0x552646=!_0x5d1f55[0x6]&&_0x5d1f55[0x2];
return _0x1c11f9['CHILD']['test'](_0x5d1f55[0x0])?null:(_0x5d1f55[0x3]?_0x5d1f55[0x2]=_0x5d1f55[0x4]||_0x5d1f55[0x5]||'':_0x552646&&_0x360ca5['test'](_0x552646)&&(_0x41d1b4=_0x90605c(_0x552646,!0x0))&&(_0x41d1b4=_0x552646['indexOf'](')',_0x552646['length']-_0x41d1b4)-_0x552646['length'])&&(_0x5d1f55[0x0]=_0x5d1f55[0x0]['slice'](0x0,_0x41d1b4),_0x5d1f55[0x2]=_0x552646['slice'](0x0,_0x41d1b4)),_0x5d1f55['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x2cd024){
var _0x44ff77=_0x2cd024['replace'](_0x3ef352,_0x4256c4)['toLowerCase']();
return'*'===_0x2cd024?function(){
return!0x0;

}:function(_0x4ea024){
return _0x4ea024['nodeName']&&_0x4ea024['nodeName']['toLowerCase']()===_0x44ff77;

};

},'CLASS':function(_0x2fe832){
var _0x448be2=_0x577406[_0x2fe832+'\x20'];
return _0x448be2||(_0x448be2=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2fe832+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x577406(_0x2fe832,function(_0x176e81){
return _0x448be2['test']('string'==typeof _0x176e81['className']&&_0x176e81['className']||'undefined'!=typeof _0x176e81['getAttribute']&&_0x176e81['getAttribute']('class')||'');

});

},'ATTR':function(_0x172c51,_0xaedeae,_0x54ee5e){
return function(_0x2438fc){
return _0x2438fc=_0x48b429['attr'](_0x2438fc,_0x172c51),null==_0x2438fc?'!='===_0xaedeae:!_0xaedeae||(_0x2438fc+='','='===_0xaedeae?_0x2438fc===_0x54ee5e:'!='===_0xaedeae?_0x2438fc!==_0x54ee5e:'^='===_0xaedeae?_0x54ee5e&&0x0===_0x2438fc['indexOf'](_0x54ee5e):'*='===_0xaedeae?_0x54ee5e&&-0x1<_0x2438fc['indexOf'](_0x54ee5e):'$='===_0xaedeae?_0x54ee5e&&_0x2438fc['slice'](-_0x54ee5e['length'])===_0x54ee5e:'~='===_0xaedeae?-0x1<('\x20'+_0x2438fc['replace'](_0x3c55f7,'\x20')+'\x20')['indexOf'](_0x54ee5e):'|='===_0xaedeae&&(_0x2438fc===_0x54ee5e||_0x2438fc['slice'](0x0,_0x54ee5e['length']+0x1)===_0x54ee5e+'-'));

};

},'CHILD':function(_0x33e4e5,_0x318eb2,_0x420ce7,_0x945865,_0x4df146){
var _0x4c78e1='nth'!==_0x33e4e5['slice'](0x0,0x3),_0x40caa4='last'!==_0x33e4e5['slice'](-0x4),_0x1cc061='of-type'===_0x318eb2;
return 0x1===_0x945865&&0x0===_0x4df146?function(_0x5d8dd3){
return!!_0x5d8dd3['parentNode'];

}:function(_0x3fc70d,_0x3b40f9,_0x3fefd9){
var _0x851973,_0x5590ea,_0x5bff7f,_0x60c950,_0x5735a2,_0x3ecd3f;
_0x3b40f9=_0x4c78e1!==_0x40caa4?'nextSibling':'previousSibling';
var _0xc33533=_0x3fc70d['parentNode'],_0x5d23af=_0x1cc061&&_0x3fc70d['nodeName']['toLowerCase']();
_0x3fefd9=!_0x3fefd9&&!_0x1cc061;
var _0x56c50a=!0x1;
if(_0xc33533){
if(_0x4c78e1){
for(;
_0x3b40f9;
){
for(_0x60c950=_0x3fc70d;
_0x60c950=_0x60c950[_0x3b40f9];
)if(_0x1cc061?_0x60c950['nodeName']['toLowerCase']()===_0x5d23af:0x1===_0x60c950['nodeType'])return!0x1;
_0x3ecd3f=_0x3b40f9='only'===_0x33e4e5&&!_0x3ecd3f&&'nextSibling';

}return!0x0;

}if(_0x3ecd3f=[_0x40caa4?_0xc33533['firstChild']:_0xc33533['lastChild']],_0x40caa4&&_0x3fefd9){
_0x60c950=_0xc33533,_0x5bff7f=_0x60c950[_0x2c8187]||(_0x60c950[_0x2c8187]={

}),_0x5590ea=_0x5bff7f[_0x60c950['uniqueID']]||(_0x5bff7f[_0x60c950['uniqueID']]={

}),_0x851973=_0x5590ea[_0x33e4e5]||[],_0x56c50a=(_0x5735a2=_0x851973[0x0]===_0x5e9214&&_0x851973[0x1])&&_0x851973[0x2];
for(_0x60c950=_0x5735a2&&_0xc33533['childNodes'][_0x5735a2];
_0x60c950=++_0x5735a2&&_0x60c950&&_0x60c950[_0x3b40f9]||(_0x56c50a=_0x5735a2=0x0)||_0x3ecd3f['pop']();
)if(0x1===_0x60c950['nodeType']&&++_0x56c50a&&_0x60c950===_0x3fc70d){
_0x5590ea[_0x33e4e5]=[_0x5e9214,_0x5735a2,_0x56c50a];
break;

}
}else{
if(_0x3fefd9&&(_0x60c950=_0x3fc70d,_0x5bff7f=_0x60c950[_0x2c8187]||(_0x60c950[_0x2c8187]={

}),_0x5590ea=_0x5bff7f[_0x60c950['uniqueID']]||(_0x5bff7f[_0x60c950['uniqueID']]={

}),_0x851973=_0x5590ea[_0x33e4e5]||[],_0x5735a2=_0x851973[0x0]===_0x5e9214&&_0x851973[0x1],_0x56c50a=_0x5735a2),!0x1===_0x56c50a){
for(;
(_0x60c950=++_0x5735a2&&_0x60c950&&_0x60c950[_0x3b40f9]||(_0x56c50a=_0x5735a2=0x0)||_0x3ecd3f['pop']())&&(!(_0x1cc061?_0x60c950['nodeName']['toLowerCase']()===_0x5d23af:0x1===_0x60c950['nodeType'])||!++_0x56c50a||!(_0x3fefd9&&(_0x5bff7f=_0x60c950[_0x2c8187]||(_0x60c950[_0x2c8187]={

}),_0x5590ea=_0x5bff7f[_0x60c950['uniqueID']]||(_0x5bff7f[_0x60c950['uniqueID']]={

}),_0x5590ea[_0x33e4e5]=[_0x5e9214,_0x56c50a]),_0x60c950===_0x3fc70d));
);

}
}return _0x56c50a-=_0x4df146,_0x56c50a===_0x945865||0x0===_0x56c50a%_0x945865&&0x0<=_0x56c50a/_0x945865;

}
};

},'PSEUDO':function(_0x520589,_0x4277d2){
var _0x1385a0,_0x549ded=_0x3fdba6['pseudos'][_0x520589]||_0x3fdba6['setFilters'][_0x520589['toLowerCase']()]||_0x48b429['error']('unsupported\x20pseudo:\x20'+_0x520589);
return _0x549ded[_0x2c8187]?_0x549ded(_0x4277d2):0x1<_0x549ded['length']?(_0x1385a0=[_0x520589,_0x520589,'',_0x4277d2],_0x3fdba6['setFilters']['hasOwnProperty'](_0x520589['toLowerCase']())?_0x107195(function(_0x2ba5f3,_0x646124){
for(var _0x300d7e,_0x181003=_0x549ded(_0x2ba5f3,_0x4277d2),_0x5dc8e7=_0x181003['length'];
_0x5dc8e7--;
)_0x300d7e=_0x3bb3cd(_0x2ba5f3,_0x181003[_0x5dc8e7]),_0x2ba5f3[_0x300d7e]=!(_0x646124[_0x300d7e]=_0x181003[_0x5dc8e7]);

}):function(_0x4b731a){
return _0x549ded(_0x4b731a,0x0,_0x1385a0);

}):_0x549ded;

}
},'pseudos':{
'not':_0x107195(function(_0x249d3b){
var _0x4a35ac=[],_0x21792c=[],_0x57bec0=_0xc4f107(_0x249d3b['replace'](_0x16527a,'$1'));
return _0x57bec0[_0x2c8187]?_0x107195(function(_0x2692d5,_0x3de50a,_0x40540f,_0x16d964){
var _0x58d65f;
_0x40540f=_0x57bec0(_0x2692d5,null,_0x16d964,[]);
for(_0x16d964=_0x2692d5['length'];
_0x16d964--;
)(_0x58d65f=_0x40540f[_0x16d964])&&(_0x2692d5[_0x16d964]=!(_0x3de50a[_0x16d964]=_0x58d65f));

}):function(_0x191b59,_0x1aa60c,_0x59322c){
return _0x4a35ac[0x0]=_0x191b59,_0x57bec0(_0x4a35ac,null,_0x59322c,_0x21792c),_0x4a35ac[0x0]=null,!_0x21792c['pop']();

};

}),'has':_0x107195(function(_0x3e2a24){
return function(_0x1d5638){
return 0x0<_0x48b429(_0x3e2a24,_0x1d5638)['length'];

};

}),'contains':_0x107195(function(_0x2658ef){
return _0x2658ef=_0x2658ef['replace'](_0x3ef352,_0x4256c4),function(_0x272a0d){
return-0x1<(_0x272a0d['textContent']||_0x272a0d['innerText']||_0x5db2eb(_0x272a0d))['indexOf'](_0x2658ef);

};

}),'lang':_0x107195(function(_0x2d9ed0){
return _0x164ef5['test'](_0x2d9ed0||'')||_0x48b429['error']('unsupported\x20lang:\x20'+_0x2d9ed0),_0x2d9ed0=_0x2d9ed0['replace'](_0x3ef352,_0x4256c4)['toLowerCase'](),function(_0x10a7a1){
var _0x362671;
do if(_0x362671=_0x142eb9?_0x10a7a1['lang']:_0x10a7a1['getAttribute']('xml:lang')||_0x10a7a1['getAttribute']('lang'))return _0x362671=_0x362671['toLowerCase'](),_0x362671===_0x2d9ed0||0x0===_0x362671['indexOf'](_0x2d9ed0+'-');
while((_0x10a7a1=_0x10a7a1['parentNode'])&&0x1===_0x10a7a1['nodeType']);
return!0x1;

};

}),'target':function(_0x3191e6){
var _0x501526=_0x54aec2['location']&&_0x54aec2['location']['hash'];
return _0x501526&&_0x501526['slice'](0x1)===_0x3191e6['id'];

},'root':function(_0x2265ba){
return _0x2265ba===_0x2632d5;

},'focus':function(_0x49f659){
return _0x49f659===_0x3bfa52['activeElement']&&(!_0x3bfa52['hasFocus']||_0x3bfa52['hasFocus']())&&!(!_0x49f659['type']&&!_0x49f659['href']&&!~_0x49f659['tabIndex']);

},'enabled':_0x64570d(!0x1),'disabled':_0x64570d(!0x0),'checked':function(_0x1991fb){
var _0x5b3898=_0x1991fb['nodeName']['toLowerCase']();
return'input'===_0x5b3898&&!!_0x1991fb['checked']||'option'===_0x5b3898&&!!_0x1991fb['selected'];

},'selected':function(_0x23a2a4){
return _0x23a2a4['parentNode']&&_0x23a2a4['parentNode']['selectedIndex'],!0x0===_0x23a2a4['selected'];

},'empty':function(_0x6448f9){
for(_0x6448f9=_0x6448f9['firstChild'];
_0x6448f9;
_0x6448f9=_0x6448f9['nextSibling'])if(0x6>_0x6448f9['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x322ef5){
return!_0x3fdba6['pseudos']['empty'](_0x322ef5);

},'header':function(_0x5459f8){
return _0xf5a897['test'](_0x5459f8['nodeName']);

},'input':function(_0x140061){
return _0x7a98c4['test'](_0x140061['nodeName']);

},'button':function(_0x10cc63){
var _0x1677d5=_0x10cc63['nodeName']['toLowerCase']();
return'input'===_0x1677d5&&'button'===_0x10cc63['type']||'button'===_0x1677d5;

},'text':function(_0x42a29a){
var _0xfa8c80;
return'input'===_0x42a29a['nodeName']['toLowerCase']()&&'text'===_0x42a29a['type']&&(null==(_0xfa8c80=_0x42a29a['getAttribute']('type'))||'text'===_0xfa8c80['toLowerCase']());

},'first':_0x225916(function(){
return[0x0];

}),'last':_0x225916(function(_0x515c9e,_0x2747eb){
return[_0x2747eb-0x1];

}),'eq':_0x225916(function(_0x2ac296,_0x3295fe,_0x540839){
return[0x0>_0x540839?_0x540839+_0x3295fe:_0x540839];

}),'even':_0x225916(function(_0xf1a1e6,_0xa52207){
for(var _0x2ee754=0x0;
_0x2ee754<_0xa52207;
_0x2ee754+=0x2)_0xf1a1e6['push'](_0x2ee754);
return _0xf1a1e6;

}),'odd':_0x225916(function(_0x5ab607,_0x5eb00b){
for(var _0x5e9f71=0x1;
_0x5e9f71<_0x5eb00b;
_0x5e9f71+=0x2)_0x5ab607['push'](_0x5e9f71);
return _0x5ab607;

}),'lt':_0x225916(function(_0x3900c5,_0x7cbb3c,_0x5f5a20){
for(_0x7cbb3c=0x0>_0x5f5a20?_0x5f5a20+_0x7cbb3c:_0x5f5a20;
0x0<=--_0x7cbb3c;
)_0x3900c5['push'](_0x7cbb3c);
return _0x3900c5;

}),'gt':_0x225916(function(_0x4b6f1e,_0x577688,_0x8b1465){
for(_0x8b1465=0x0>_0x8b1465?_0x8b1465+_0x577688:_0x8b1465;
++_0x8b1465<_0x577688;
)_0x4b6f1e['push'](_0x8b1465);
return _0x4b6f1e;

})
}
},_0x3fdba6['pseudos']['nth']=_0x3fdba6['pseudos']['eq'];
for(_0x3c5431 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3fdba6['pseudos'][_0x3c5431]=_0x482c1f(_0x3c5431);
for(_0x3c5431 in{
'submit':!0x0,'reset':!0x0
})_0x3fdba6['pseudos'][_0x3c5431]=_0x118726(_0x3c5431);
_0x5b7bb6['prototype']=_0x3fdba6['filters']=_0x3fdba6['pseudos'],_0x3fdba6['setFilters']=new _0x5b7bb6(),_0x90605c=_0x48b429['tokenize']=function(_0x2aa5e4,_0x3dd290){
var _0x1888c0,_0x59b331,_0x3c03ce,_0x57b139,_0x2f2ee9,_0x4bbe82,_0x15ce0e;
if(_0x2f2ee9=_0x5dc2c4[_0x2aa5e4+'\x20'])return _0x3dd290?0x0:_0x2f2ee9['slice'](0x0);
_0x2f2ee9=_0x2aa5e4,_0x4bbe82=[];
for(_0x15ce0e=_0x3fdba6['preFilter'];
_0x2f2ee9;
){
_0x1888c0&&!(_0x59b331=_0x13ca5f['exec'](_0x2f2ee9))||(_0x59b331&&(_0x2f2ee9=_0x2f2ee9['slice'](_0x59b331[0x0]['length'])||_0x2f2ee9),_0x4bbe82['push'](_0x3c03ce=[])),_0x1888c0=!0x1,(_0x59b331=_0x1ed621['exec'](_0x2f2ee9))&&(_0x1888c0=_0x59b331['shift'](),_0x3c03ce['push']({
'value':_0x1888c0,'type':_0x59b331[0x0]['replace'](_0x16527a,'\x20')
}),_0x2f2ee9=_0x2f2ee9['slice'](_0x1888c0['length']));
for(_0x57b139 in _0x3fdba6['filter'])!(_0x59b331=_0x1c11f9[_0x57b139]['exec'](_0x2f2ee9))||_0x15ce0e[_0x57b139]&&!(_0x59b331=_0x15ce0e[_0x57b139](_0x59b331))||(_0x1888c0=_0x59b331['shift'](),_0x3c03ce['push']({
'value':_0x1888c0,'type':_0x57b139,'matches':_0x59b331
}),_0x2f2ee9=_0x2f2ee9['slice'](_0x1888c0['length']));
if(!_0x1888c0)break;

}return _0x3dd290?_0x2f2ee9['length']:_0x2f2ee9?_0x48b429['error'](_0x2aa5e4):_0x5dc2c4(_0x2aa5e4,_0x4bbe82)['slice'](0x0);

},_0xd05dae=(_0xc4f107=_0x48b429['compile']=function(_0x359ed4,_0x34952e){
var _0x41e3a2,_0x2a9370=[],_0x541ca6=[],_0x4793da=_0x3a0c46[_0x359ed4+'\x20'];
if(!_0x4793da){
_0x34952e||(_0x34952e=_0x90605c(_0x359ed4));
for(_0x41e3a2=_0x34952e['length'];
_0x41e3a2--;
)_0x4793da=_0x4f633a(_0x34952e[_0x41e3a2]),_0x4793da[_0x2c8187]?_0x2a9370['push'](_0x4793da):_0x541ca6['push'](_0x4793da);
_0x41e3a2=_0x3a0c46;
var _0x5bbc85=0x0<_0x2a9370['length'],_0x3098c2=0x0<_0x541ca6['length'],_0x4793da=function(_0x30aa7c,_0x2c3536,_0x5696c3,_0x7c8636,_0x573598){
var _0x50a83e,_0xd69772,_0xa52eb,_0x13d3cf=0x0,_0x1a28eb='0',_0x1d4c27=_0x30aa7c&&[],_0x5c4ccf=[],_0x5c2967=_0x2ce09d,_0x1bc811=_0x30aa7c||_0x3098c2&&_0x3fdba6['find']['TAG']('*',_0x573598),_0x15345c=_0x5e9214+=null==_0x5c2967?0x1:Math['random']()||0.1,_0x1e05b6=_0x1bc811['length'];
for(_0x573598&&(_0x2ce09d=_0x2c3536===_0x3bfa52||_0x2c3536||_0x573598);
_0x1a28eb!==_0x1e05b6&&null!=(_0x50a83e=_0x1bc811[_0x1a28eb]);
_0x1a28eb++){
if(_0x3098c2&&_0x50a83e){
_0xd69772=0x0;
for(_0x2c3536||_0x50a83e['ownerDocument']===_0x3bfa52||(_0xd6bb3d(_0x50a83e),_0x5696c3=!_0x142eb9);
_0xa52eb=_0x541ca6[_0xd69772++];
)if(_0xa52eb(_0x50a83e,_0x2c3536||_0x3bfa52,_0x5696c3)){
_0x7c8636['push'](_0x50a83e);
break;

}_0x573598&&(_0x5e9214=_0x15345c);

}_0x5bbc85&&((_0x50a83e=!_0xa52eb&&_0x50a83e)&&_0x13d3cf--,_0x30aa7c&&_0x1d4c27['push'](_0x50a83e));

}if(_0x13d3cf+=_0x1a28eb,_0x5bbc85&&_0x1a28eb!==_0x13d3cf){
for(_0xd69772=0x0;
_0xa52eb=_0x2a9370[_0xd69772++];
)_0xa52eb(_0x1d4c27,_0x5c4ccf,_0x2c3536,_0x5696c3);
if(_0x30aa7c){
if(0x0<_0x13d3cf){
for(;
_0x1a28eb--;
)_0x1d4c27[_0x1a28eb]||_0x5c4ccf[_0x1a28eb]||(_0x5c4ccf[_0x1a28eb]=_0x1c75ca['call'](_0x7c8636));

}_0x5c4ccf=_0x750c39(_0x5c4ccf);

}_0x4d08d7['apply'](_0x7c8636,_0x5c4ccf),_0x573598&&!_0x30aa7c&&0x0<_0x5c4ccf['length']&&0x1<_0x13d3cf+_0x2a9370['length']&&_0x48b429['uniqueSort'](_0x7c8636);

}return _0x573598&&(_0x5e9214=_0x15345c,_0x2ce09d=_0x5c2967),_0x1d4c27;

},_0x4793da=_0x5bbc85?_0x107195(_0x4793da):_0x4793da,_0x4793da=_0x41e3a2(_0x359ed4,_0x4793da);
_0x4793da['selector']=_0x359ed4;

}return _0x4793da;

},_0x19ebf8=_0x48b429['select']=function(_0x340b41,_0x55cc40,_0x59fbce,_0x273849){
var _0x18f207,_0x4a2188,_0x145026,_0x227c18,_0xc24030,_0x7e16b4='function'==typeof _0x340b41&&_0x340b41,_0x3a6d88=!_0x273849&&_0x90605c(_0x340b41=_0x7e16b4['selector']||_0x340b41);
if(_0x59fbce=_0x59fbce||[],0x1===_0x3a6d88['length']){
if(_0x4a2188=_0x3a6d88[0x0]=_0x3a6d88[0x0]['slice'](0x0),0x2<_0x4a2188['length']&&'ID'===(_0x145026=_0x4a2188[0x0])['type']&&0x9===_0x55cc40['nodeType']&&_0x142eb9&&_0x3fdba6['relative'][_0x4a2188[0x1]['type']]){
if(_0x55cc40=(_0x3fdba6['find']['ID'](_0x145026['matches'][0x0]['replace'](_0x3ef352,_0x4256c4),_0x55cc40)||[])[0x0],!_0x55cc40)return _0x59fbce;
_0x7e16b4&&(_0x55cc40=_0x55cc40['parentNode']),_0x340b41=_0x340b41['slice'](_0x4a2188['shift']()['value']['length']);

}for(_0x18f207=_0x1c11f9['needsContext']['test'](_0x340b41)?0x0:_0x4a2188['length'];
_0x18f207--&&!(_0x145026=_0x4a2188[_0x18f207],_0x3fdba6['relative'][_0x227c18=_0x145026['type']]);
)if((_0xc24030=_0x3fdba6['find'][_0x227c18])&&(_0x273849=_0xc24030(_0x145026['matches'][0x0]['replace'](_0x3ef352,_0x4256c4),_0x2c3809['test'](_0x4a2188[0x0]['type'])&&_0xbaa865(_0x55cc40['parentNode'])||_0x55cc40))){
if(_0x4a2188['splice'](_0x18f207,0x1),_0x340b41=_0x273849['length']&&_0xfadef7(_0x4a2188),!_0x340b41)return _0x4d08d7['apply'](_0x59fbce,_0x273849),_0x59fbce;
break;

}
}return(_0x7e16b4||_0xc4f107(_0x340b41,_0x3a6d88))(_0x273849,_0x55cc40,!_0x142eb9,_0x59fbce,!_0x55cc40||_0x2c3809['test'](_0x340b41)&&_0xbaa865(_0x55cc40['parentNode'])||_0x55cc40),_0x59fbce;

},_0x53656c['sortStable']=_0x2c8187['split']('')['sort'](_0x512cca)['join']('')===_0x2c8187,_0x53656c['detectDuplicates']=!!_0x5ea16f,_0xd6bb3d(),_0x53656c['sortDetached']=_0x1f6e12(function(_0x464df1){
return 0x1&_0x464df1['compareDocumentPosition'](_0x3bfa52['createElement']('fieldset'));

}),_0x1f6e12(function(_0x195b98){
return _0x195b98['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x195b98['firstChild']['getAttribute']('href');

})||_0x282048('type|href|height|width',function(_0x3eb03c,_0x228891,_0x3d5aa4){
if(!_0x3d5aa4)return _0x3eb03c['getAttribute'](_0x228891,'type'===_0x228891['toLowerCase']()?0x1:0x2);

}),_0x53656c['attributes']&&_0x1f6e12(function(_0xb9655){
return _0xb9655['innerHTML']='<input/>',_0xb9655['firstChild']['setAttribute']('value',''),''===_0xb9655['firstChild']['getAttribute']('value');

})||_0x282048('value',function(_0x4e716d,_0x4a4b16,_0x5dd3d9){
if(!_0x5dd3d9&&'input'===_0x4e716d['nodeName']['toLowerCase']())return _0x4e716d['defaultValue'];

}),_0x1f6e12(function(_0x4fb4f4){
return null==_0x4fb4f4['getAttribute']('disabled');

})||_0x282048('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x60b870,_0x3f50b1,_0x481f34){
var _0x29c673;
if(!_0x481f34)return!0x0===_0x60b870[_0x3f50b1]?_0x3f50b1['toLowerCase']():(_0x29c673=_0x60b870['getAttributeNode'](_0x3f50b1))&&_0x29c673['specified']?_0x29c673['value']:null;

}),_0x48b429),_0x145ebc['find']=_0xd05dae,_0x145ebc['expr']=_0xd05dae['selectors'],_0x145ebc['expr'][':']=_0x145ebc['expr']['pseudos'],_0x145ebc['uniqueSort']=_0x145ebc['unique']=_0xd05dae['uniqueSort'],_0x145ebc['text']=_0xd05dae['getText'],_0x145ebc['isXMLDoc']=_0xd05dae['isXML'],_0x145ebc['contains']=_0xd05dae['contains'],_0x145ebc['escapeSelector']=_0xd05dae['escape'];
var _0x400238=function(_0x2fc1d3,_0x46a706,_0x3d5e71){
for(var _0xd828e4=[],_0x3a71d0=void 0x0!==_0x3d5e71;
(_0x2fc1d3=_0x2fc1d3[_0x46a706])&&0x9!==_0x2fc1d3['nodeType'];
)if(0x1===_0x2fc1d3['nodeType']){
if(_0x3a71d0&&_0x145ebc(_0x2fc1d3)['is'](_0x3d5e71))break;
_0xd828e4['push'](_0x2fc1d3);

}return _0xd828e4;

},_0x51513b=function(_0x3ce1d3,_0xf078f7){
for(var _0x3d9476=[];
_0x3ce1d3;
_0x3ce1d3=_0x3ce1d3['nextSibling'])0x1===_0x3ce1d3['nodeType']&&_0x3ce1d3!==_0xf078f7&&_0x3d9476['push'](_0x3ce1d3);
return _0x3d9476;

},_0x425dc2=_0x145ebc['expr']['match']['needsContext'],_0x3abce2=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x23c068=/^.[^:#\[\.,]*$/;
_0x145ebc['filter']=function(_0x488797,_0x4622da,_0x1e2c8a){
var _0x5698fc=_0x4622da[0x0];
return _0x1e2c8a&&(_0x488797=':not('+_0x488797+')'),0x1===_0x4622da['length']&&0x1===_0x5698fc['nodeType']?_0x145ebc['find']['matchesSelector'](_0x5698fc,_0x488797)?[_0x5698fc]:[]:_0x145ebc['find']['matches'](_0x488797,_0x145ebc['grep'](_0x4622da,function(_0x44aaf1){
return 0x1===_0x44aaf1['nodeType'];

}));

},_0x145ebc['fn']['extend']({
'find':function(_0x2c789c){
var _0x5c3ebd,_0x33c55e,_0x1dc0b8=this['length'],_0x6d6a31=this;
if('string'!=typeof _0x2c789c)return this['pushStack'](_0x145ebc(_0x2c789c)['filter'](function(){
for(_0x5c3ebd=0x0;
_0x5c3ebd<_0x1dc0b8;
_0x5c3ebd++)if(_0x145ebc['contains'](_0x6d6a31[_0x5c3ebd],this))return!0x0;

}));
_0x33c55e=this['pushStack']([]);
for(_0x5c3ebd=0x0;
_0x5c3ebd<_0x1dc0b8;
_0x5c3ebd++)_0x145ebc['find'](_0x2c789c,_0x6d6a31[_0x5c3ebd],_0x33c55e);
return 0x1<_0x1dc0b8?_0x145ebc['uniqueSort'](_0x33c55e):_0x33c55e;

},'filter':function(_0x827559){
return this['pushStack'](_0x16d9d8(this,_0x827559||[],!0x1));

},'not':function(_0x528bcc){
return this['pushStack'](_0x16d9d8(this,_0x528bcc||[],!0x0));

},'is':function(_0x425d96){
return!!_0x16d9d8(this,'string'==typeof _0x425d96&&_0x425dc2['test'](_0x425d96)?_0x145ebc(_0x425d96):_0x425d96||[],!0x1)['length'];

}
});
var _0x449f31,_0x2b54f8=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x145ebc['fn']['init']=function(_0x394077,_0x58abef,_0x4ed1d7){
var _0x39ac86,_0x2b665e;
if(!_0x394077)return this;
if(_0x4ed1d7=_0x4ed1d7||_0x449f31,'string'==typeof _0x394077){
if(_0x39ac86='<'===_0x394077[0x0]&&'>'===_0x394077[_0x394077['length']-0x1]&&0x3<=_0x394077['length']?[null,_0x394077,null]:_0x2b54f8['exec'](_0x394077),!_0x39ac86||!_0x39ac86[0x1]&&_0x58abef)return!_0x58abef||_0x58abef['jquery']?(_0x58abef||_0x4ed1d7)['find'](_0x394077):this['constructor'](_0x58abef)['find'](_0x394077);
if(_0x39ac86[0x1]){
if(_0x58abef=_0x58abef instanceof _0x145ebc?_0x58abef[0x0]:_0x58abef,_0x145ebc['merge'](this,_0x145ebc['parseHTML'](_0x39ac86[0x1],_0x58abef&&_0x58abef['nodeType']?_0x58abef['ownerDocument']||_0x58abef:_0x392922,!0x0)),_0x3abce2['test'](_0x39ac86[0x1])&&_0x145ebc['isPlainObject'](_0x58abef)){
for(_0x39ac86 in _0x58abef)_0x145ebc['isFunction'](this[_0x39ac86])?this[_0x39ac86](_0x58abef[_0x39ac86]):this['attr'](_0x39ac86,_0x58abef[_0x39ac86]);

}return this;

}return _0x2b665e=_0x392922['getElementById'](_0x39ac86[0x2]),_0x2b665e&&(this[0x0]=_0x2b665e,this['length']=0x1),this;

}return _0x394077['nodeType']?(this[0x0]=_0x394077,this['length']=0x1,this):_0x145ebc['isFunction'](_0x394077)?void 0x0!==_0x4ed1d7['ready']?_0x4ed1d7['ready'](_0x394077):_0x394077(_0x145ebc):_0x145ebc['makeArray'](_0x394077,this);

})['prototype']=_0x145ebc['fn'],_0x449f31=_0x145ebc(_0x392922);
var _0x57a50a=/^(?:parents|prev(?:Until|All))/,_0x4d3ab1={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x145ebc['fn']['extend']({
'has':function(_0x125bf5){
var _0x3cd646=_0x145ebc(_0x125bf5,this),_0x49e8ef=_0x3cd646['length'];
return this['filter'](function(){
for(var _0x307fb9=0x0;
_0x307fb9<_0x49e8ef;
_0x307fb9++)if(_0x145ebc['contains'](this,_0x3cd646[_0x307fb9]))return!0x0;

});

},'closest':function(_0x53532c,_0x352c01){
var _0x47b1e7,_0x39996b=0x0,_0x48f641=this['length'],_0x315ec7=[],_0x1fd154='string'!=typeof _0x53532c&&_0x145ebc(_0x53532c);
if(!_0x425dc2['test'](_0x53532c)){
for(;
_0x39996b<_0x48f641;
_0x39996b++)for(_0x47b1e7=this[_0x39996b];
_0x47b1e7&&_0x47b1e7!==_0x352c01;
_0x47b1e7=_0x47b1e7['parentNode'])if(0xb>_0x47b1e7['nodeType']&&(_0x1fd154?-0x1<_0x1fd154['index'](_0x47b1e7):0x1===_0x47b1e7['nodeType']&&_0x145ebc['find']['matchesSelector'](_0x47b1e7,_0x53532c))){
_0x315ec7['push'](_0x47b1e7);
break;

}
}return this['pushStack'](0x1<_0x315ec7['length']?_0x145ebc['uniqueSort'](_0x315ec7):_0x315ec7);

},'index':function(_0x47580e){
return _0x47580e?'string'==typeof _0x47580e?_0x1784dc['call'](_0x145ebc(_0x47580e),this[0x0]):_0x1784dc['call'](this,_0x47580e['jquery']?_0x47580e[0x0]:_0x47580e):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0xa7bf73,_0x238360){
return this['pushStack'](_0x145ebc['uniqueSort'](_0x145ebc['merge'](this['get'](),_0x145ebc(_0xa7bf73,_0x238360))));

},'addBack':function(_0x3bd879){
return this['add'](null==_0x3bd879?this['prevObject']:this['prevObject']['filter'](_0x3bd879));

}
}),_0x145ebc['each']({
'parent':function(_0x3bde19){
return(_0x3bde19=_0x3bde19['parentNode'])&&0xb!==_0x3bde19['nodeType']?_0x3bde19:null;

},'parents':function(_0x50ecbc){
return _0x400238(_0x50ecbc,'parentNode');

},'parentsUntil':function(_0x324854,_0x33d09c,_0x55a0a2){
return _0x400238(_0x324854,'parentNode',_0x55a0a2);

},'next':function(_0x1d33ee){
return _0x2532d1(_0x1d33ee,'nextSibling');

},'prev':function(_0x2679b9){
return _0x2532d1(_0x2679b9,'previousSibling');

},'nextAll':function(_0x4ced1a){
return _0x400238(_0x4ced1a,'nextSibling');

},'prevAll':function(_0x1e8b96){
return _0x400238(_0x1e8b96,'previousSibling');

},'nextUntil':function(_0x274c15,_0x21325d,_0x22923a){
return _0x400238(_0x274c15,'nextSibling',_0x22923a);

},'prevUntil':function(_0xd2ce55,_0x188fe5,_0x18ad43){
return _0x400238(_0xd2ce55,'previousSibling',_0x18ad43);

},'siblings':function(_0x44f49c){
return _0x51513b((_0x44f49c['parentNode']||{

})['firstChild'],_0x44f49c);

},'children':function(_0x104742){
return _0x51513b(_0x104742['firstChild']);

},'contents':function(_0x113c27){
return _0x5399c5(_0x113c27,'iframe')?_0x113c27['contentDocument']:(_0x5399c5(_0x113c27,'template')&&(_0x113c27=_0x113c27['content']||_0x113c27),_0x145ebc['merge']([],_0x113c27['childNodes']));

}
},function(_0x2c6530,_0x179756){
_0x145ebc['fn'][_0x2c6530]=function(_0x2d1a36,_0x361af4){
var _0x37eeda=_0x145ebc['map'](this,_0x179756,_0x2d1a36);
return'Until'!==_0x2c6530['slice'](-0x5)&&(_0x361af4=_0x2d1a36),_0x361af4&&'string'==typeof _0x361af4&&(_0x37eeda=_0x145ebc['filter'](_0x361af4,_0x37eeda)),0x1<this['length']&&(_0x4d3ab1[_0x2c6530]||_0x145ebc['uniqueSort'](_0x37eeda),_0x57a50a['test'](_0x2c6530)&&_0x37eeda['reverse']()),this['pushStack'](_0x37eeda);

};

});
var _0x585b2b=/[^\x20\t\r\n\f]+/g;
_0x145ebc['Callbacks']=function(_0x73c07a){
var _0x240ba3;
if('string'==typeof _0x73c07a){
var _0x410639={

};
_0x240ba3=(_0x145ebc['each'](_0x73c07a['match'](_0x585b2b)||[],function(_0x3c0094,_0x495375){
_0x410639[_0x495375]=!0x0;

}),_0x410639);

}else _0x240ba3=_0x145ebc['extend']({

},_0x73c07a);
_0x73c07a=_0x240ba3;
var _0x408d07,_0x2c44df,_0x268835,_0x198a56,_0x2ba50d=[],_0x361a74=[],_0x195291=-0x1,_0x426886=function(){
_0x198a56=_0x198a56||_0x73c07a['once'];
for(_0x268835=_0x408d07=!0x0;
_0x361a74['length'];
_0x195291=-0x1)for(_0x2c44df=_0x361a74['shift']();
++_0x195291<_0x2ba50d['length'];
)!0x1===_0x2ba50d[_0x195291]['apply'](_0x2c44df[0x0],_0x2c44df[0x1])&&_0x73c07a['stopOnFalse']&&(_0x195291=_0x2ba50d['length'],_0x2c44df=!0x1);
_0x73c07a['memory']||(_0x2c44df=!0x1),_0x408d07=!0x1,_0x198a56&&(_0x2ba50d=_0x2c44df?[]:'');

},_0x35e43a={
'add':function(){
return _0x2ba50d&&(_0x2c44df&&!_0x408d07&&(_0x195291=_0x2ba50d['length']-0x1,_0x361a74['push'](_0x2c44df)),function _0x3a5002(_0x10576c){
_0x145ebc['each'](_0x10576c,function(_0x140235,_0x7ec079){
_0x145ebc['isFunction'](_0x7ec079)?_0x73c07a['unique']&&_0x35e43a['has'](_0x7ec079)||_0x2ba50d['push'](_0x7ec079):_0x7ec079&&_0x7ec079['length']&&'string'!==_0x145ebc['type'](_0x7ec079)&&_0x3a5002(_0x7ec079);

});

}(arguments),_0x2c44df&&!_0x408d07&&_0x426886()),this;

},'remove':function(){
return _0x145ebc['each'](arguments,function(_0x17b815,_0x4a684b){
for(var _0x17556f;
-0x1<(_0x17556f=_0x145ebc['inArray'](_0x4a684b,_0x2ba50d,_0x17556f));
)_0x2ba50d['splice'](_0x17556f,0x1),_0x17556f<=_0x195291&&_0x195291--;

}),this;

},'has':function(_0x5d268c){
return _0x5d268c?-0x1<_0x145ebc['inArray'](_0x5d268c,_0x2ba50d):0x0<_0x2ba50d['length'];

},'empty':function(){
return _0x2ba50d&&(_0x2ba50d=[]),this;

},'disable':function(){
return _0x198a56=_0x361a74=[],_0x2ba50d=_0x2c44df='',this;

},'disabled':function(){
return!_0x2ba50d;

},'lock':function(){
return _0x198a56=_0x361a74=[],_0x2c44df||_0x408d07||(_0x2ba50d=_0x2c44df=''),this;

},'locked':function(){
return!!_0x198a56;

},'fireWith':function(_0x38a359,_0x4ea0a3){
return _0x198a56||(_0x4ea0a3=_0x4ea0a3||[],_0x4ea0a3=[_0x38a359,_0x4ea0a3['slice']?_0x4ea0a3['slice']():_0x4ea0a3],_0x361a74['push'](_0x4ea0a3),_0x408d07||_0x426886()),this;

},'fire':function(){
return _0x35e43a['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x268835;

}
};
return _0x35e43a;

},_0x145ebc['extend']({
'Deferred':function(_0x29110b){
var _0x2794b9=[['notify','progress',_0x145ebc['Callbacks']('memory'),_0x145ebc['Callbacks']('memory'),0x2],['resolve','done',_0x145ebc['Callbacks']('once\x20memory'),_0x145ebc['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x145ebc['Callbacks']('once\x20memory'),_0x145ebc['Callbacks']('once\x20memory'),0x1,'rejected']],_0x254ac4='pending',_0x268bc3={
'state':function(){
return _0x254ac4;

},'always':function(){
return _0x238675['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xb1cb4f){
return _0x268bc3['then'](null,_0xb1cb4f);

},'pipe':function(){
var _0x30a8dc=arguments;
return _0x145ebc['Deferred'](function(_0x31058c){
_0x145ebc['each'](_0x2794b9,function(_0x232691,_0x4de8e6){
var _0x2a892d=_0x145ebc['isFunction'](_0x30a8dc[_0x4de8e6[0x4]])&&_0x30a8dc[_0x4de8e6[0x4]];
_0x238675[_0x4de8e6[0x1]](function(){
var _0xdc73f4=_0x2a892d&&_0x2a892d['apply'](this,arguments);
_0xdc73f4&&_0x145ebc['isFunction'](_0xdc73f4['promise'])?_0xdc73f4['promise']()['progress'](_0x31058c['notify'])['done'](_0x31058c['resolve'])['fail'](_0x31058c['reject']):_0x31058c[_0x4de8e6[0x0]+'With'](this,_0x2a892d?[_0xdc73f4]:arguments);

});

}),_0x30a8dc=null;

})['promise']();

},'then':function(_0xed334a,_0x5a9950,_0x506b15){
function _0x5f125f(_0x51f621,_0x12f2f2,_0x186e10,_0x5eb127){
return function(){
var _0x45bbf0=this,_0x4a4543=arguments,_0x22a34f=function(){
var _0x354cec,_0x4d7fab;
if(!(_0x51f621<_0x164a2b)){
if(_0x354cec=_0x186e10['apply'](_0x45bbf0,_0x4a4543),_0x354cec===_0x12f2f2['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4d7fab=_0x354cec&&('object'==typeof _0x354cec||'function'==typeof _0x354cec)&&_0x354cec['then'],_0x145ebc['isFunction'](_0x4d7fab)?_0x5eb127?_0x4d7fab['call'](_0x354cec,_0x5f125f(_0x164a2b,_0x12f2f2,_0x43ba75,_0x5eb127),_0x5f125f(_0x164a2b,_0x12f2f2,_0x1385ec,_0x5eb127)):(_0x164a2b++,_0x4d7fab['call'](_0x354cec,_0x5f125f(_0x164a2b,_0x12f2f2,_0x43ba75,_0x5eb127),_0x5f125f(_0x164a2b,_0x12f2f2,_0x1385ec,_0x5eb127),_0x5f125f(_0x164a2b,_0x12f2f2,_0x43ba75,_0x12f2f2['notifyWith']))):(_0x186e10!==_0x43ba75&&(_0x45bbf0=void 0x0,_0x4a4543=[_0x354cec]),(_0x5eb127||_0x12f2f2['resolveWith'])(_0x45bbf0,_0x4a4543));

}
},_0x51dc30=_0x5eb127?_0x22a34f:function(){
try{
_0x22a34f();

}catch(_0x4c1ea6){
_0x145ebc['Deferred']['exceptionHook']&&_0x145ebc['Deferred']['exceptionHook'](_0x4c1ea6,_0x51dc30['stackTrace']),_0x51f621+0x1>=_0x164a2b&&(_0x186e10!==_0x1385ec&&(_0x45bbf0=void 0x0,_0x4a4543=[_0x4c1ea6]),_0x12f2f2['rejectWith'](_0x45bbf0,_0x4a4543));

}
};
_0x51f621?_0x51dc30():(_0x145ebc['Deferred']['getStackHook']&&(_0x51dc30['stackTrace']=_0x145ebc['Deferred']['getStackHook']()),_0x5dbc33['setTimeout'](_0x51dc30));

};

}var _0x164a2b=0x0;
return _0x145ebc['Deferred'](function(_0x2406de){
_0x2794b9[0x0][0x3]['add'](_0x5f125f(0x0,_0x2406de,_0x145ebc['isFunction'](_0x506b15)?_0x506b15:_0x43ba75,_0x2406de['notifyWith'])),_0x2794b9[0x1][0x3]['add'](_0x5f125f(0x0,_0x2406de,_0x145ebc['isFunction'](_0xed334a)?_0xed334a:_0x43ba75)),_0x2794b9[0x2][0x3]['add'](_0x5f125f(0x0,_0x2406de,_0x145ebc['isFunction'](_0x5a9950)?_0x5a9950:_0x1385ec));

})['promise']();

},'promise':function(_0x2692c8){
return null!=_0x2692c8?_0x145ebc['extend'](_0x2692c8,_0x268bc3):_0x268bc3;

}
},_0x238675={

};
return _0x145ebc['each'](_0x2794b9,function(_0x3408dc,_0x26daba){
var _0x27a5f9=_0x26daba[0x2],_0xd09745=_0x26daba[0x5];
_0x268bc3[_0x26daba[0x1]]=_0x27a5f9['add'],_0xd09745&&_0x27a5f9['add'](function(){
_0x254ac4=_0xd09745;

},_0x2794b9[0x3-_0x3408dc][0x2]['disable'],_0x2794b9[0x0][0x2]['lock']),_0x27a5f9['add'](_0x26daba[0x3]['fire']),_0x238675[_0x26daba[0x0]]=function(){
return _0x238675[_0x26daba[0x0]+'With'](this===_0x238675?void 0x0:this,arguments),this;

},_0x238675[_0x26daba[0x0]+'With']=_0x27a5f9['fireWith'];

}),_0x268bc3['promise'](_0x238675),_0x29110b&&_0x29110b['call'](_0x238675,_0x238675),_0x238675;

},'when':function(_0x419c88){
var _0x3a01c0=arguments['length'],_0x2a86e7=_0x3a01c0,_0x16aa3c=Array(_0x2a86e7),_0x251caf=_0x3308da['call'](arguments),_0x165f72=_0x145ebc['Deferred'](),_0x280a5f=function(_0x3f3282){
return function(_0x342e82){
_0x16aa3c[_0x3f3282]=this,_0x251caf[_0x3f3282]=0x1<arguments['length']?_0x3308da['call'](arguments):_0x342e82,--_0x3a01c0||_0x165f72['resolveWith'](_0x16aa3c,_0x251caf);

};

};
if(0x1>=_0x3a01c0&&(_0x4213aa(_0x419c88,_0x165f72['done'](_0x280a5f(_0x2a86e7))['resolve'],_0x165f72['reject'],!_0x3a01c0),'pending'===_0x165f72['state']()||_0x145ebc['isFunction'](_0x251caf[_0x2a86e7]&&_0x251caf[_0x2a86e7]['then'])))return _0x165f72['then']();
for(;
_0x2a86e7--;
)_0x4213aa(_0x251caf[_0x2a86e7],_0x280a5f(_0x2a86e7),_0x165f72['reject']);
return _0x165f72['promise']();

}
});
var _0x521e5a=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x145ebc['Deferred']['exceptionHook']=function(_0x1ee571,_0x1ae2e0){
_0x5dbc33['console']&&_0x5dbc33['console']['warn']&&_0x1ee571&&_0x521e5a['test'](_0x1ee571['name'])&&_0x5dbc33['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x1ee571['message'],_0x1ee571['stack'],_0x1ae2e0);

},_0x145ebc['readyException']=function(_0x4ec7bd){
_0x5dbc33['setTimeout'](function(){
throw _0x4ec7bd;

});

};
var _0x3ef709=_0x145ebc['Deferred']();
_0x145ebc['fn']['ready']=function(_0x46d2e7){
return _0x3ef709['then'](_0x46d2e7)['catch'](function(_0x4a8a86){
_0x145ebc['readyException'](_0x4a8a86);

}),this;

},_0x145ebc['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x501680){
(!0x0===_0x501680?--_0x145ebc['readyWait']:_0x145ebc['isReady'])||(_0x145ebc['isReady']=!0x0,!0x0!==_0x501680&&0x0<--_0x145ebc['readyWait']||_0x3ef709['resolveWith'](_0x392922,[_0x145ebc]));

}
}),_0x145ebc['ready']['then']=_0x3ef709['then'],'complete'===_0x392922['readyState']||'loading'!==_0x392922['readyState']&&!_0x392922['documentElement']['doScroll']?_0x5dbc33['setTimeout'](_0x145ebc['ready']):(_0x392922['addEventListener']('DOMContentLoaded',_0x48c00a),_0x5dbc33['addEventListener']('load',_0x48c00a));
var _0x154a67=function(_0x234bc6,_0x3cbc18,_0x2a2993,_0x1f2881,_0x51209e,_0x4e8dde,_0x1411f7){
var _0x2cdb98=0x0,_0x39f151=_0x234bc6['length'],_0x4c4683=null==_0x2a2993;
if('object'===_0x145ebc['type'](_0x2a2993)){
for(_0x2cdb98 in(_0x51209e=!0x0,_0x2a2993))_0x154a67(_0x234bc6,_0x3cbc18,_0x2cdb98,_0x2a2993[_0x2cdb98],!0x0,_0x4e8dde,_0x1411f7);

}else{
if(void 0x0!==_0x1f2881&&(_0x51209e=!0x0,_0x145ebc['isFunction'](_0x1f2881)||(_0x1411f7=!0x0),_0x4c4683&&(_0x1411f7?(_0x3cbc18['call'](_0x234bc6,_0x1f2881),_0x3cbc18=null):(_0x4c4683=_0x3cbc18,_0x3cbc18=function(_0x17230a,_0x39f7d6,_0x3e3f75){
return _0x4c4683['call'](_0x145ebc(_0x17230a),_0x3e3f75);

})),_0x3cbc18)){
for(;
_0x2cdb98<_0x39f151;
_0x2cdb98++)_0x3cbc18(_0x234bc6[_0x2cdb98],_0x2a2993,_0x1411f7?_0x1f2881:_0x1f2881['call'](_0x234bc6[_0x2cdb98],_0x2cdb98,_0x3cbc18(_0x234bc6[_0x2cdb98],_0x2a2993)));

}
}return _0x51209e?_0x234bc6:_0x4c4683?_0x3cbc18['call'](_0x234bc6):_0x39f151?_0x3cbc18(_0x234bc6[0x0],_0x2a2993):_0x4e8dde;

},_0x403fe2=function(_0x1020c3){
return 0x1===_0x1020c3['nodeType']||0x9===_0x1020c3['nodeType']||!+_0x1020c3['nodeType'];

};
_0x5191fd['uid']=0x1,_0x5191fd['prototype']={
'cache':function(_0x37faca){
var _0x1d6b9c=_0x37faca[this['expando']];
return _0x1d6b9c||(_0x1d6b9c={

},_0x403fe2(_0x37faca)&&(_0x37faca['nodeType']?_0x37faca[this['expando']]=_0x1d6b9c:Object['defineProperty'](_0x37faca,this['expando'],{
'value':_0x1d6b9c,'configurable':!0x0
}))),_0x1d6b9c;

},'set':function(_0x279fee,_0x2645a2,_0x3c50a4){
var _0x457100;
_0x279fee=this['cache'](_0x279fee);
if('string'==typeof _0x2645a2)_0x279fee[_0x145ebc['camelCase'](_0x2645a2)]=_0x3c50a4;
else{
for(_0x457100 in _0x2645a2)_0x279fee[_0x145ebc['camelCase'](_0x457100)]=_0x2645a2[_0x457100];

}return _0x279fee;

},'get':function(_0x3a97bf,_0x4094f9){
return void 0x0===_0x4094f9?this['cache'](_0x3a97bf):_0x3a97bf[this['expando']]&&_0x3a97bf[this['expando']][_0x145ebc['camelCase'](_0x4094f9)];

},'access':function(_0x1383ee,_0x22dd51,_0x1c52f4){
return void 0x0===_0x22dd51||_0x22dd51&&'string'==typeof _0x22dd51&&void 0x0===_0x1c52f4?this['get'](_0x1383ee,_0x22dd51):(this['set'](_0x1383ee,_0x22dd51,_0x1c52f4),void 0x0!==_0x1c52f4?_0x1c52f4:_0x22dd51);

},'remove':function(_0x160c65,_0x1e98c1){
var _0x4eaae4,_0x332964=_0x160c65[this['expando']];
if(void 0x0!==_0x332964){
if(void 0x0!==_0x1e98c1){
Array['isArray'](_0x1e98c1)?_0x1e98c1=_0x1e98c1['map'](_0x145ebc['camelCase']):(_0x1e98c1=_0x145ebc['camelCase'](_0x1e98c1),_0x1e98c1=_0x1e98c1 in _0x332964?[_0x1e98c1]:_0x1e98c1['match'](_0x585b2b)||[]);
for(_0x4eaae4=_0x1e98c1['length'];
_0x4eaae4--;
)delete _0x332964[_0x1e98c1[_0x4eaae4]];

}(void 0x0===_0x1e98c1||_0x145ebc['isEmptyObject'](_0x332964))&&(_0x160c65['nodeType']?_0x160c65[this['expando']]=void 0x0:delete _0x160c65[this['expando']]);

}
},'hasData':function(_0x3a4e74){
return _0x3a4e74=_0x3a4e74[this['expando']],void 0x0!==_0x3a4e74&&!_0x145ebc['isEmptyObject'](_0x3a4e74);

}
};
var _0x52fe0b=new _0x5191fd(),_0x56f404=new _0x5191fd(),_0x464c2e=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x321d24=/[A-Z]/g;
_0x145ebc['extend']({
'hasData':function(_0x276618){
return _0x56f404['hasData'](_0x276618)||_0x52fe0b['hasData'](_0x276618);

},'data':function(_0x34df1c,_0xf9a2dd,_0x56f3fe){
return _0x56f404['access'](_0x34df1c,_0xf9a2dd,_0x56f3fe);

},'removeData':function(_0x100146,_0x4c61bb){
_0x56f404['remove'](_0x100146,_0x4c61bb);

},'_data':function(_0x28d6da,_0x2c61ab,_0x26aba1){
return _0x52fe0b['access'](_0x28d6da,_0x2c61ab,_0x26aba1);

},'_removeData':function(_0xf9ea35,_0x33c985){
_0x52fe0b['remove'](_0xf9ea35,_0x33c985);

}
}),_0x145ebc['fn']['extend']({
'data':function(_0x4237bc,_0x1146d4){
var _0x5a17fc,_0xf4e9a,_0x39bd11,_0x37828b=this[0x0],_0x44540d=_0x37828b&&_0x37828b['attributes'];
if(void 0x0===_0x4237bc){
if(this['length']&&(_0x39bd11=_0x56f404['get'](_0x37828b),0x1===_0x37828b['nodeType']&&!_0x52fe0b['get'](_0x37828b,'hasDataAttrs'))){
for(_0x5a17fc=_0x44540d['length'];
_0x5a17fc--;
)_0x44540d[_0x5a17fc]&&(_0xf4e9a=_0x44540d[_0x5a17fc]['name'],0x0===_0xf4e9a['indexOf']('data-')&&(_0xf4e9a=_0x145ebc['camelCase'](_0xf4e9a['slice'](0x5)),_0x15fbe6(_0x37828b,_0xf4e9a,_0x39bd11[_0xf4e9a])));
_0x52fe0b['set'](_0x37828b,'hasDataAttrs',!0x0);

}return _0x39bd11;

}return'object'==typeof _0x4237bc?this['each'](function(){
_0x56f404['set'](this,_0x4237bc);

}):_0x154a67(this,function(_0x5687c1){
var _0x408d1e;
if(_0x37828b&&void 0x0===_0x5687c1){
if((_0x408d1e=_0x56f404['get'](_0x37828b,_0x4237bc),void 0x0!==_0x408d1e)||(_0x408d1e=_0x15fbe6(_0x37828b,_0x4237bc),void 0x0!==_0x408d1e))return _0x408d1e;

}else this['each'](function(){
_0x56f404['set'](this,_0x4237bc,_0x5687c1);

});

},null,_0x1146d4,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1b48da){
return this['each'](function(){
_0x56f404['remove'](this,_0x1b48da);

});

}
}),_0x145ebc['extend']({
'queue':function(_0x229f92,_0xb0d82b,_0x5f5534){
var _0x30bc28;
if(_0x229f92)return _0xb0d82b=(_0xb0d82b||'fx')+'queue',_0x30bc28=_0x52fe0b['get'](_0x229f92,_0xb0d82b),_0x5f5534&&(!_0x30bc28||Array['isArray'](_0x5f5534)?_0x30bc28=_0x52fe0b['access'](_0x229f92,_0xb0d82b,_0x145ebc['makeArray'](_0x5f5534)):_0x30bc28['push'](_0x5f5534)),_0x30bc28||[];

},'dequeue':function(_0x1619ce,_0x1aba9a){
_0x1aba9a=_0x1aba9a||'fx';
var _0x1606aa=_0x145ebc['queue'](_0x1619ce,_0x1aba9a),_0x28e525=_0x1606aa['length'],_0x646bf9=_0x1606aa['shift'](),_0x11f3b9=_0x145ebc['_queueHooks'](_0x1619ce,_0x1aba9a),_0x5baf03=function(){
_0x145ebc['dequeue'](_0x1619ce,_0x1aba9a);

};
'inprogress'===_0x646bf9&&(_0x646bf9=_0x1606aa['shift'](),_0x28e525--),_0x646bf9&&('fx'===_0x1aba9a&&_0x1606aa['unshift']('inprogress'),delete _0x11f3b9['stop'],_0x646bf9['call'](_0x1619ce,_0x5baf03,_0x11f3b9)),!_0x28e525&&_0x11f3b9&&_0x11f3b9['empty']['fire']();

},'_queueHooks':function(_0x3fe9d3,_0x1d0ba0){
var _0x3c514f=_0x1d0ba0+'queueHooks';
return _0x52fe0b['get'](_0x3fe9d3,_0x3c514f)||_0x52fe0b['access'](_0x3fe9d3,_0x3c514f,{
'empty':_0x145ebc['Callbacks']('once\x20memory')['add'](function(){
_0x52fe0b['remove'](_0x3fe9d3,[_0x1d0ba0+'queue',_0x3c514f]);

})
});

}
}),_0x145ebc['fn']['extend']({
'queue':function(_0x2a7d00,_0x46c3b7){
var _0x8c2af2=0x2;
return'string'!=typeof _0x2a7d00&&(_0x46c3b7=_0x2a7d00,_0x2a7d00='fx',_0x8c2af2--),arguments['length']<_0x8c2af2?_0x145ebc['queue'](this[0x0],_0x2a7d00):void 0x0===_0x46c3b7?this:this['each'](function(){
var _0x25ce94=_0x145ebc['queue'](this,_0x2a7d00,_0x46c3b7);
_0x145ebc['_queueHooks'](this,_0x2a7d00),'fx'===_0x2a7d00&&'inprogress'!==_0x25ce94[0x0]&&_0x145ebc['dequeue'](this,_0x2a7d00);

});

},'dequeue':function(_0x580078){
return this['each'](function(){
_0x145ebc['dequeue'](this,_0x580078);

});

},'clearQueue':function(_0x2d9089){
return this['queue'](_0x2d9089||'fx',[]);

},'promise':function(_0xa23d95,_0x13aeba){
var _0x119f00,_0x2dd458=0x1,_0x50150a=_0x145ebc['Deferred'](),_0x4dd2ea=this,_0x37247a=this['length'],_0x2d3de6=function(){
--_0x2dd458||_0x50150a['resolveWith'](_0x4dd2ea,[_0x4dd2ea]);

};
'string'!=typeof _0xa23d95&&(_0x13aeba=_0xa23d95,_0xa23d95=void 0x0);
for(_0xa23d95=_0xa23d95||'fx';
_0x37247a--;
)(_0x119f00=_0x52fe0b['get'](_0x4dd2ea[_0x37247a],_0xa23d95+'queueHooks'))&&_0x119f00['empty']&&(_0x2dd458++,_0x119f00['empty']['add'](_0x2d3de6));
return _0x2d3de6(),_0x50150a['promise'](_0x13aeba);

}
});
var _0x586348=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5efb5d=RegExp('^(?:([+-])=|)('+_0x586348+')([a-z%]*)$','i'),_0x56dcc9=['Top','Right','Bottom','Left'],_0x34b4c3=function(_0x1205ee,_0x905baa){
return _0x1205ee=_0x905baa||_0x1205ee,'none'===_0x1205ee['style']['display']||''===_0x1205ee['style']['display']&&_0x145ebc['contains'](_0x1205ee['ownerDocument'],_0x1205ee)&&'none'===_0x145ebc['css'](_0x1205ee,'display');

},_0x20c21b=function(_0x5e267f,_0x105406,_0x811434,_0x4718df){
var _0xb45c41,_0x5887fa={

};
for(_0xb45c41 in _0x105406)_0x5887fa[_0xb45c41]=_0x5e267f['style'][_0xb45c41],_0x5e267f['style'][_0xb45c41]=_0x105406[_0xb45c41];
_0x811434=_0x811434['apply'](_0x5e267f,_0x4718df||[]);
for(_0xb45c41 in _0x105406)_0x5e267f['style'][_0xb45c41]=_0x5887fa[_0xb45c41];
return _0x811434;

},_0x5a52d8={

};
_0x145ebc['fn']['extend']({
'show':function(){
return _0x5909e1(this,!0x0);

},'hide':function(){
return _0x5909e1(this);

},'toggle':function(_0x3d1480){
return'boolean'==typeof _0x3d1480?_0x3d1480?this['show']():this['hide']():this['each'](function(){
_0x34b4c3(this)?_0x145ebc(this)['show']():_0x145ebc(this)['hide']();

});

}
});
var _0x61304f=/^(?:checkbox|radio)$/i,_0x3e57e4=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x40f2d3=/^$|\/(?:java|ecma)script/i,_0x423560={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x423560['optgroup']=_0x423560['option'],_0x423560['tbody']=_0x423560['tfoot']=_0x423560['colgroup']=_0x423560['caption']=_0x423560['thead'],_0x423560['th']=_0x423560['td'];
var _0x79a89d=/<|&#?\w+;
/,_0x21a4a5=_0x392922['createDocumentFragment']()['appendChild'](_0x392922['createElement']('div')),_0x2be003=_0x392922['createElement']('input');
_0x2be003['setAttribute']('type','radio'),_0x2be003['setAttribute']('checked','checked'),_0x2be003['setAttribute']('name','t'),_0x21a4a5['appendChild'](_0x2be003),_0x29fc14['checkClone']=_0x21a4a5['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x21a4a5['innerHTML']='<textarea>x</textarea>',_0x29fc14['noCloneChecked']=!!_0x21a4a5['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0xccdab0=_0x392922['documentElement'],_0x341bb9=/^key/,_0x203907=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x3d6b52=/^([^.]*)(?:\.(.+)|)/;
_0x145ebc['event']={
'global':{

},'add':function(_0x50a49a,_0x1f0396,_0x7af3a1,_0x569d5f,_0x174495){
var _0x211eba,_0x19a4e4,_0x145732,_0xcdda2a,_0x11f0fc,_0x4d4888,_0x4fccfa,_0x534ce5,_0xf263cc,_0x5c9a3f;
if(_0x11f0fc=_0x52fe0b['get'](_0x50a49a)){
_0x7af3a1['handler']&&(_0x211eba=_0x7af3a1,_0x7af3a1=_0x211eba['handler'],_0x174495=_0x211eba['selector']),_0x174495&&_0x145ebc['find']['matchesSelector'](_0xccdab0,_0x174495),_0x7af3a1['guid']||(_0x7af3a1['guid']=_0x145ebc['guid']++),(_0xcdda2a=_0x11f0fc['events'])||(_0xcdda2a=_0x11f0fc['events']={

}),(_0x19a4e4=_0x11f0fc['handle'])||(_0x19a4e4=_0x11f0fc['handle']=function(_0x14ddbe){
return'undefined'!=typeof _0x145ebc&&_0x145ebc['event']['triggered']!==_0x14ddbe['type']?_0x145ebc['event']['dispatch']['apply'](_0x50a49a,arguments):void 0x0;

}),_0x1f0396=(_0x1f0396||'')['match'](_0x585b2b)||[''];
for(_0x11f0fc=_0x1f0396['length'];
_0x11f0fc--;
)_0x145732=_0x3d6b52['exec'](_0x1f0396[_0x11f0fc])||[],_0xf263cc=_0x5c9a3f=_0x145732[0x1],_0x145732=(_0x145732[0x2]||'')['split']('.')['sort'](),_0xf263cc&&(_0x4fccfa=_0x145ebc['event']['special'][_0xf263cc]||{

},_0xf263cc=(_0x174495?_0x4fccfa['delegateType']:_0x4fccfa['bindType'])||_0xf263cc,_0x4fccfa=_0x145ebc['event']['special'][_0xf263cc]||{

},_0x4d4888=_0x145ebc['extend']({
'type':_0xf263cc,'origType':_0x5c9a3f,'data':_0x569d5f,'handler':_0x7af3a1,'guid':_0x7af3a1['guid'],'selector':_0x174495,'needsContext':_0x174495&&_0x145ebc['expr']['match']['needsContext']['test'](_0x174495),'namespace':_0x145732['join']('.')
},_0x211eba),(_0x534ce5=_0xcdda2a[_0xf263cc])||(_0x534ce5=_0xcdda2a[_0xf263cc]=[],_0x534ce5['delegateCount']=0x0,_0x4fccfa['setup']&&!0x1!==_0x4fccfa['setup']['call'](_0x50a49a,_0x569d5f,_0x145732,_0x19a4e4)||_0x50a49a['addEventListener']&&_0x50a49a['addEventListener'](_0xf263cc,_0x19a4e4)),_0x4fccfa['add']&&(_0x4fccfa['add']['call'](_0x50a49a,_0x4d4888),_0x4d4888['handler']['guid']||(_0x4d4888['handler']['guid']=_0x7af3a1['guid'])),_0x174495?_0x534ce5['splice'](_0x534ce5['delegateCount']++,0x0,_0x4d4888):_0x534ce5['push'](_0x4d4888),_0x145ebc['event']['global'][_0xf263cc]=!0x0);

}
},'remove':function(_0x5c88c8,_0x51419c,_0x1a73f1,_0x2acfa1,_0x232872){
var _0x46f307,_0x114fbe,_0x400c51,_0xa26c9f,_0x2cb713,_0x209441,_0x324acb,_0x4b3492,_0x480f12,_0x458183,_0x26fc27,_0x17700b=_0x52fe0b['hasData'](_0x5c88c8)&&_0x52fe0b['get'](_0x5c88c8);
if(_0x17700b&&(_0xa26c9f=_0x17700b['events'])){
_0x51419c=(_0x51419c||'')['match'](_0x585b2b)||[''];
for(_0x2cb713=_0x51419c['length'];
_0x2cb713--;
)if(_0x400c51=_0x3d6b52['exec'](_0x51419c[_0x2cb713])||[],_0x480f12=_0x26fc27=_0x400c51[0x1],_0x458183=(_0x400c51[0x2]||'')['split']('.')['sort'](),_0x480f12){
_0x324acb=_0x145ebc['event']['special'][_0x480f12]||{

},_0x480f12=(_0x2acfa1?_0x324acb['delegateType']:_0x324acb['bindType'])||_0x480f12,_0x4b3492=_0xa26c9f[_0x480f12]||[],_0x400c51=_0x400c51[0x2]&&RegExp('(^|\x5c.)'+_0x458183['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x114fbe=_0x46f307=_0x4b3492['length'];
_0x46f307--;
)_0x209441=_0x4b3492[_0x46f307],!_0x232872&&_0x26fc27!==_0x209441['origType']||_0x1a73f1&&_0x1a73f1['guid']!==_0x209441['guid']||_0x400c51&&!_0x400c51['test'](_0x209441['namespace'])||_0x2acfa1&&_0x2acfa1!==_0x209441['selector']&&('**'!==_0x2acfa1||!_0x209441['selector'])||(_0x4b3492['splice'](_0x46f307,0x1),_0x209441['selector']&&_0x4b3492['delegateCount']--,_0x324acb['remove']&&_0x324acb['remove']['call'](_0x5c88c8,_0x209441));
_0x114fbe&&!_0x4b3492['length']&&(_0x324acb['teardown']&&!0x1!==_0x324acb['teardown']['call'](_0x5c88c8,_0x458183,_0x17700b['handle'])||_0x145ebc['removeEvent'](_0x5c88c8,_0x480f12,_0x17700b['handle']),delete _0xa26c9f[_0x480f12]);

}else{
for(_0x480f12 in _0xa26c9f)_0x145ebc['event']['remove'](_0x5c88c8,_0x480f12+_0x51419c[_0x2cb713],_0x1a73f1,_0x2acfa1,!0x0);

}_0x145ebc['isEmptyObject'](_0xa26c9f)&&_0x52fe0b['remove'](_0x5c88c8,'handle\x20events');

}
},'dispatch':function(_0x1b2e03){
var _0x2cd085=_0x145ebc['event']['fix'](_0x1b2e03),_0xc187df,_0x2d8f3c,_0x3543a1,_0x1f358b,_0x348864,_0x4fffac,_0x44ff50=Array(arguments['length']);
_0x2d8f3c=(_0x52fe0b['get'](this,'events')||{

})[_0x2cd085['type']]||[];
var _0x2e5733=_0x145ebc['event']['special'][_0x2cd085['type']]||{

};
_0x44ff50[0x0]=_0x2cd085;
for(_0xc187df=0x1;
_0xc187df<arguments['length'];
_0xc187df++)_0x44ff50[_0xc187df]=arguments[_0xc187df];
if(_0x2cd085['delegateTarget']=this,!_0x2e5733['preDispatch']||!0x1!==_0x2e5733['preDispatch']['call'](this,_0x2cd085)){
_0x4fffac=_0x145ebc['event']['handlers']['call'](this,_0x2cd085,_0x2d8f3c);
for(_0xc187df=0x0;
(_0x1f358b=_0x4fffac[_0xc187df++])&&!_0x2cd085['isPropagationStopped']();
){
_0x2cd085['currentTarget']=_0x1f358b['elem'];
for(_0x2d8f3c=0x0;
(_0x348864=_0x1f358b['handlers'][_0x2d8f3c++])&&!_0x2cd085['isImmediatePropagationStopped']();
)_0x2cd085['rnamespace']&&!_0x2cd085['rnamespace']['test'](_0x348864['namespace'])||(_0x2cd085['handleObj']=_0x348864,_0x2cd085['data']=_0x348864['data'],_0x3543a1=((_0x145ebc['event']['special'][_0x348864['origType']]||{

})['handle']||_0x348864['handler'])['apply'](_0x1f358b['elem'],_0x44ff50),void 0x0!==_0x3543a1&&!0x1===(_0x2cd085['result']=_0x3543a1)&&(_0x2cd085['preventDefault'](),_0x2cd085['stopPropagation']()));

}return _0x2e5733['postDispatch']&&_0x2e5733['postDispatch']['call'](this,_0x2cd085),_0x2cd085['result'];

}
},'handlers':function(_0x5ca0c8,_0x341057){
var _0x3904f0,_0x5410ff,_0xfa1e79,_0x11785c,_0x5105a3,_0x161308=[],_0x120a06=_0x341057['delegateCount'],_0x232b2d=_0x5ca0c8['target'];
if(_0x120a06&&_0x232b2d['nodeType']&&!('click'===_0x5ca0c8['type']&&0x1<=_0x5ca0c8['button'])){
for(;
_0x232b2d!==this;
_0x232b2d=_0x232b2d['parentNode']||this)if(0x1===_0x232b2d['nodeType']&&('click'!==_0x5ca0c8['type']||!0x0!==_0x232b2d['disabled'])){
_0x11785c=[],_0x5105a3={

};
for(_0x3904f0=0x0;
_0x3904f0<_0x120a06;
_0x3904f0++)_0x5410ff=_0x341057[_0x3904f0],_0xfa1e79=_0x5410ff['selector']+'\x20',void 0x0===_0x5105a3[_0xfa1e79]&&(_0x5105a3[_0xfa1e79]=_0x5410ff['needsContext']?-0x1<_0x145ebc(_0xfa1e79,this)['index'](_0x232b2d):_0x145ebc['find'](_0xfa1e79,this,null,[_0x232b2d])['length']),_0x5105a3[_0xfa1e79]&&_0x11785c['push'](_0x5410ff);
_0x11785c['length']&&_0x161308['push']({
'elem':_0x232b2d,'handlers':_0x11785c
});

}
}return _0x232b2d=this,_0x120a06<_0x341057['length']&&_0x161308['push']({
'elem':_0x232b2d,'handlers':_0x341057['slice'](_0x120a06)
}),_0x161308;

},'addProp':function(_0x216748,_0x3ab1a5){
Object['defineProperty'](_0x145ebc['Event']['prototype'],_0x216748,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x145ebc['isFunction'](_0x3ab1a5)?function(){
if(this['originalEvent'])return _0x3ab1a5(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x216748];

},'set':function(_0xd2ba7e){
Object['defineProperty'](this,_0x216748,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0xd2ba7e
});

}
});

},'fix':function(_0x30f0d2){
return _0x30f0d2[_0x145ebc['expando']]?_0x30f0d2:new _0x145ebc['Event'](_0x30f0d2);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x449c18()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x449c18()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5399c5(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x58d4bf){
return _0x5399c5(_0x58d4bf['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1506d1){
void 0x0!==_0x1506d1['result']&&_0x1506d1['originalEvent']&&(_0x1506d1['originalEvent']['returnValue']=_0x1506d1['result']);

}
}
}
},_0x145ebc['removeEvent']=function(_0x699830,_0x2ecf40,_0x88fc79){
_0x699830['removeEventListener']&&_0x699830['removeEventListener'](_0x2ecf40,_0x88fc79);

},_0x145ebc['Event']=function(_0x4614e3,_0x4b7f03){
return this instanceof _0x145ebc['Event']?(_0x4614e3&&_0x4614e3['type']?(this['originalEvent']=_0x4614e3,this['type']=_0x4614e3['type'],this['isDefaultPrevented']=_0x4614e3['defaultPrevented']||void 0x0===_0x4614e3['defaultPrevented']&&!0x1===_0x4614e3['returnValue']?_0x4e39bc:_0x59af34,this['target']=_0x4614e3['target']&&0x3===_0x4614e3['target']['nodeType']?_0x4614e3['target']['parentNode']:_0x4614e3['target'],this['currentTarget']=_0x4614e3['currentTarget'],this['relatedTarget']=_0x4614e3['relatedTarget']):this['type']=_0x4614e3,_0x4b7f03&&_0x145ebc['extend'](this,_0x4b7f03),this['timeStamp']=_0x4614e3&&_0x4614e3['timeStamp']||_0x145ebc['now'](),void(this[_0x145ebc['expando']]=!0x0)):new _0x145ebc['Event'](_0x4614e3,_0x4b7f03);

},_0x145ebc['Event']['prototype']={
'constructor':_0x145ebc['Event'],'isDefaultPrevented':_0x59af34,'isPropagationStopped':_0x59af34,'isImmediatePropagationStopped':_0x59af34,'isSimulated':!0x1,'preventDefault':function(){
var _0x299ab9=this['originalEvent'];
this['isDefaultPrevented']=_0x4e39bc,_0x299ab9&&!this['isSimulated']&&_0x299ab9['preventDefault']();

},'stopPropagation':function(){
var _0x1e132d=this['originalEvent'];
this['isPropagationStopped']=_0x4e39bc,_0x1e132d&&!this['isSimulated']&&_0x1e132d['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x13cc36=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4e39bc,_0x13cc36&&!this['isSimulated']&&_0x13cc36['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x145ebc['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x168f88){
var _0x35c02c=_0x168f88['button'];
return null==_0x168f88['which']&&_0x341bb9['test'](_0x168f88['type'])?null!=_0x168f88['charCode']?_0x168f88['charCode']:_0x168f88['keyCode']:!_0x168f88['which']&&void 0x0!==_0x35c02c&&_0x203907['test'](_0x168f88['type'])?0x1&_0x35c02c?0x1:0x2&_0x35c02c?0x3:0x4&_0x35c02c?0x2:0x0:_0x168f88['which'];

}
},_0x145ebc['event']['addProp']),_0x145ebc['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x292a6c,_0x4a704c){
_0x145ebc['event']['special'][_0x292a6c]={
'delegateType':_0x4a704c,'bindType':_0x4a704c,'handle':function(_0x48045f){
var _0x3ec752,_0xe744e=_0x48045f['relatedTarget'],_0x4fcfd3=_0x48045f['handleObj'];
return _0xe744e&&(_0xe744e===this||_0x145ebc['contains'](this,_0xe744e))||(_0x48045f['type']=_0x4fcfd3['origType'],_0x3ec752=_0x4fcfd3['handler']['apply'](this,arguments),_0x48045f['type']=_0x4a704c),_0x3ec752;

}
};

}),_0x145ebc['fn']['extend']({
'on':function(_0x37c138,_0x250710,_0x29e556,_0x547051){
return _0x2003e3(this,_0x37c138,_0x250710,_0x29e556,_0x547051);

},'one':function(_0x3cf19d,_0x22ca5a,_0x5c4c5f,_0x5f1ac4){
return _0x2003e3(this,_0x3cf19d,_0x22ca5a,_0x5c4c5f,_0x5f1ac4,0x1);

},'off':function(_0x2c36a,_0x23ff8e,_0x26956e){
var _0x4c4447,_0x5a0e79;
if(_0x2c36a&&_0x2c36a['preventDefault']&&_0x2c36a['handleObj'])return _0x4c4447=_0x2c36a['handleObj'],_0x145ebc(_0x2c36a['delegateTarget'])['off'](_0x4c4447['namespace']?_0x4c4447['origType']+'.'+_0x4c4447['namespace']:_0x4c4447['origType'],_0x4c4447['selector'],_0x4c4447['handler']),this;
if('object'==typeof _0x2c36a){
for(_0x5a0e79 in _0x2c36a)this['off'](_0x5a0e79,_0x23ff8e,_0x2c36a[_0x5a0e79]);
return this;

}return!0x1!==_0x23ff8e&&'function'!=typeof _0x23ff8e||(_0x26956e=_0x23ff8e,_0x23ff8e=void 0x0),!0x1===_0x26956e&&(_0x26956e=_0x59af34),this['each'](function(){
_0x145ebc['event']['remove'](this,_0x2c36a,_0x26956e,_0x23ff8e);

});

}
});
var _0xd15b7b=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x19f84d=/<script|<style|<link/i,_0x591c6d=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3043f6=/^true\/(.*)/,_0x2b68bd=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x145ebc['extend']({
'htmlPrefilter':function(_0x1df21e){
return _0x1df21e['replace'](_0xd15b7b,'<$1></$2>');

},'clone':function(_0x4f31df,_0x285ab2,_0x12004c){
var _0x5a64e8,_0x2cf734,_0x3d2176,_0x2150fa,_0x2f1ff7=_0x4f31df['cloneNode'](!0x0),_0x48b787=_0x145ebc['contains'](_0x4f31df['ownerDocument'],_0x4f31df);
if(!_0x29fc14['noCloneChecked']&&!(0x1!==_0x4f31df['nodeType']&&0xb!==_0x4f31df['nodeType']||_0x145ebc['isXMLDoc'](_0x4f31df))){
_0x2150fa=_0xc477be(_0x2f1ff7),_0x3d2176=_0xc477be(_0x4f31df),_0x5a64e8=0x0;
for(_0x2cf734=_0x3d2176['length'];
_0x5a64e8<_0x2cf734;
_0x5a64e8++){
var _0x5c4a09=_0x3d2176[_0x5a64e8],_0x25739e=_0x2150fa[_0x5a64e8],_0x28e56a=_0x25739e['nodeName']['toLowerCase']();
'input'===_0x28e56a&&_0x61304f['test'](_0x5c4a09['type'])?_0x25739e['checked']=_0x5c4a09['checked']:'input'!==_0x28e56a&&'textarea'!==_0x28e56a||(_0x25739e['defaultValue']=_0x5c4a09['defaultValue']);

}
}if(_0x285ab2){
if(_0x12004c){
_0x3d2176=_0x3d2176||_0xc477be(_0x4f31df),_0x2150fa=_0x2150fa||_0xc477be(_0x2f1ff7),_0x5a64e8=0x0;
for(_0x2cf734=_0x3d2176['length'];
_0x5a64e8<_0x2cf734;
_0x5a64e8++)_0x13a36d(_0x3d2176[_0x5a64e8],_0x2150fa[_0x5a64e8]);

}else _0x13a36d(_0x4f31df,_0x2f1ff7);

}return _0x2150fa=_0xc477be(_0x2f1ff7,'script'),0x0<_0x2150fa['length']&&_0x97d048(_0x2150fa,!_0x48b787&&_0xc477be(_0x4f31df,'script')),_0x2f1ff7;

},'cleanData':function(_0xc893dd){
for(var _0x4d9b38,_0x1929a7,_0x57da4f,_0x29a2bc=_0x145ebc['event']['special'],_0x347c4f=0x0;
void 0x0!==(_0x1929a7=_0xc893dd[_0x347c4f]);
_0x347c4f++)if(_0x403fe2(_0x1929a7)){
if(_0x4d9b38=_0x1929a7[_0x52fe0b['expando']]){
if(_0x4d9b38['events']){
for(_0x57da4f in _0x4d9b38['events'])_0x29a2bc[_0x57da4f]?_0x145ebc['event']['remove'](_0x1929a7,_0x57da4f):_0x145ebc['removeEvent'](_0x1929a7,_0x57da4f,_0x4d9b38['handle']);

}_0x1929a7[_0x52fe0b['expando']]=void 0x0;

}_0x1929a7[_0x56f404['expando']]&&(_0x1929a7[_0x56f404['expando']]=void 0x0);

}
}
}),_0x145ebc['fn']['extend']({
'detach':function(_0x4b772d){
return _0x315418(this,_0x4b772d,!0x0);

},'remove':function(_0xeb12a0){
return _0x315418(this,_0xeb12a0);

},'text':function(_0x4fb683){
return _0x154a67(this,function(_0x4cec13){
return void 0x0===_0x4cec13?_0x145ebc['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x4cec13);

});

},null,_0x4fb683,arguments['length']);

},'append':function(){
return _0x4ba804(this,arguments,function(_0x376038){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x501959(this,_0x376038)['appendChild'](_0x376038);

});

},'prepend':function(){
return _0x4ba804(this,arguments,function(_0x5f247d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x56d679=_0x501959(this,_0x5f247d);
_0x56d679['insertBefore'](_0x5f247d,_0x56d679['firstChild']);

}
});

},'before':function(){
return _0x4ba804(this,arguments,function(_0xcd9a36){
this['parentNode']&&this['parentNode']['insertBefore'](_0xcd9a36,this);

});

},'after':function(){
return _0x4ba804(this,arguments,function(_0xb97185){
this['parentNode']&&this['parentNode']['insertBefore'](_0xb97185,this['nextSibling']);

});

},'empty':function(){
for(var _0x2a1b4b,_0xb211ea=0x0;
null!=(_0x2a1b4b=this[_0xb211ea]);
_0xb211ea++)0x1===_0x2a1b4b['nodeType']&&(_0x145ebc['cleanData'](_0xc477be(_0x2a1b4b,!0x1)),_0x2a1b4b['textContent']='');
return this;

},'clone':function(_0x33755e,_0x523bca){
return _0x33755e=null!=_0x33755e&&_0x33755e,_0x523bca=null==_0x523bca?_0x33755e:_0x523bca,this['map'](function(){
return _0x145ebc['clone'](this,_0x33755e,_0x523bca);

});

},'html':function(_0x4acadc){
return _0x154a67(this,function(_0xe243e1){
var _0x203897=this[0x0]||{

},_0x38fc92=0x0,_0x5622ff=this['length'];
if(void 0x0===_0xe243e1&&0x1===_0x203897['nodeType'])return _0x203897['innerHTML'];
if('string'==typeof _0xe243e1&&!_0x19f84d['test'](_0xe243e1)&&!_0x423560[(_0x3e57e4['exec'](_0xe243e1)||['',''])[0x1]['toLowerCase']()]){
_0xe243e1=_0x145ebc['htmlPrefilter'](_0xe243e1);
try{
for(;
_0x38fc92<_0x5622ff;
_0x38fc92++)_0x203897=this[_0x38fc92]||{

},0x1===_0x203897['nodeType']&&(_0x145ebc['cleanData'](_0xc477be(_0x203897,!0x1)),_0x203897['innerHTML']=_0xe243e1);
_0x203897=0x0;

}catch(_0x2a91a4){

}
}_0x203897&&this['empty']()['append'](_0xe243e1);

},null,_0x4acadc,arguments['length']);

},'replaceWith':function(){
var _0x1e42b7=[];
return _0x4ba804(this,arguments,function(_0x528e80){
var _0x3d0aa7=this['parentNode'];
0x0>_0x145ebc['inArray'](this,_0x1e42b7)&&(_0x145ebc['cleanData'](_0xc477be(this)),_0x3d0aa7&&_0x3d0aa7['replaceChild'](_0x528e80,this));

},_0x1e42b7);

}
}),_0x145ebc['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x117477,_0x2c1219){
_0x145ebc['fn'][_0x117477]=function(_0x390ad6){
for(var _0x43ae3b=[],_0x49649e=_0x145ebc(_0x390ad6),_0x42dcb2=_0x49649e['length']-0x1,_0x32845b=0x0;
_0x32845b<=_0x42dcb2;
_0x32845b++)_0x390ad6=_0x32845b===_0x42dcb2?this:this['clone'](!0x0),_0x145ebc(_0x49649e[_0x32845b])[_0x2c1219](_0x390ad6),_0x3eecc5['apply'](_0x43ae3b,_0x390ad6['get']());
return this['pushStack'](_0x43ae3b);

};

});
var _0xba449f=/^margin/,_0x3e2037=RegExp('^('+_0x586348+')(?!px)[a-z%]+$','i'),_0x1a7ba3=function(_0x2d6f3f){
var _0x4c5224=_0x2d6f3f['ownerDocument']['defaultView'];
return _0x4c5224&&_0x4c5224['opener']||(_0x4c5224=_0x5dbc33),_0x4c5224['getComputedStyle'](_0x2d6f3f);

},_0x66da60=function(){
if(_0x16f6a4){
_0x16f6a4['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x16f6a4['innerHTML']='',_0xccdab0['appendChild'](_0x11db1c);
var _0x538a8e=_0x5dbc33['getComputedStyle'](_0x16f6a4);
_0x45397d='1%'!==_0x538a8e['top'],_0x35dca5='2px'===_0x538a8e['marginLeft'],_0xe081f9='4px'===_0x538a8e['width'],_0x16f6a4['style']['marginRight']='50%',_0x1be1cb='4px'===_0x538a8e['marginRight'],_0xccdab0['removeChild'](_0x11db1c),_0x16f6a4=null;

}
},_0x45397d,_0xe081f9,_0x1be1cb,_0x35dca5,_0x11db1c=_0x392922['createElement']('div'),_0x16f6a4=_0x392922['createElement']('div');
_0x16f6a4['style']&&(_0x16f6a4['style']['backgroundClip']='content-box',_0x16f6a4['cloneNode'](!0x0)['style']['backgroundClip']='',_0x29fc14['clearCloneStyle']='content-box'===_0x16f6a4['style']['backgroundClip'],_0x11db1c['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x11db1c['appendChild'](_0x16f6a4),_0x145ebc['extend'](_0x29fc14,{
'pixelPosition':function(){
return _0x66da60(),_0x45397d;

},'boxSizingReliable':function(){
return _0x66da60(),_0xe081f9;

},'pixelMarginRight':function(){
return _0x66da60(),_0x1be1cb;

},'reliableMarginLeft':function(){
return _0x66da60(),_0x35dca5;

}
})),!0x0;
var _0x584bdb=/^(none|table(?!-c[ea]).+)/,_0x2e4274=/^--/,_0x59ea62={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5b91b5={
'letterSpacing':'0','fontWeight':'400'
},_0x4cd9cc=['Webkit','Moz','ms'],_0x85a5f2=_0x392922['createElement']('div')['style'];
_0x145ebc['extend']({
'cssHooks':{
'opacity':{
'get':function(_0xd7d4c3,_0x5363eb){
if(_0x5363eb){
var _0x38fa29=_0xd04a51(_0xd7d4c3,'opacity');
return''===_0x38fa29?'1':_0x38fa29;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x493ec9,_0x4f5bc8,_0x37871c,_0x3a2d4d){
if(_0x493ec9&&0x3!==_0x493ec9['nodeType']&&0x8!==_0x493ec9['nodeType']&&_0x493ec9['style']){
var _0x425d4d,_0x730139,_0x291407,_0x81f768=_0x145ebc['camelCase'](_0x4f5bc8),_0xf936b0=_0x2e4274['test'](_0x4f5bc8),_0x15f21e=_0x493ec9['style'];
return _0xf936b0||(_0x4f5bc8=_0x54c22e(_0x81f768)),_0x291407=_0x145ebc['cssHooks'][_0x4f5bc8]||_0x145ebc['cssHooks'][_0x81f768],void 0x0===_0x37871c?_0x291407&&'get'in _0x291407&&void 0x0!==(_0x425d4d=_0x291407['get'](_0x493ec9,!0x1,_0x3a2d4d))?_0x425d4d:_0x15f21e[_0x4f5bc8]:(_0x730139=typeof _0x37871c,'string'===_0x730139&&(_0x425d4d=_0x5efb5d['exec'](_0x37871c))&&_0x425d4d[0x1]&&(_0x37871c=_0x29cb22(_0x493ec9,_0x4f5bc8,_0x425d4d),_0x730139='number'),null!=_0x37871c&&_0x37871c===_0x37871c&&('number'===_0x730139&&(_0x37871c+=_0x425d4d&&_0x425d4d[0x3]||(_0x145ebc['cssNumber'][_0x81f768]?'':'px')),_0x29fc14['clearCloneStyle']||''!==_0x37871c||0x0!==_0x4f5bc8['indexOf']('background')||(_0x15f21e[_0x4f5bc8]='inherit'),_0x291407&&'set'in _0x291407&&void 0x0===(_0x37871c=_0x291407['set'](_0x493ec9,_0x37871c,_0x3a2d4d))||(_0xf936b0?_0x15f21e['setProperty'](_0x4f5bc8,_0x37871c):_0x15f21e[_0x4f5bc8]=_0x37871c)),void 0x0);

}
},'css':function(_0x42bf5e,_0x42ff67,_0x4ff98e,_0x31f8bd){
var _0x1e7a63,_0x4642c1,_0x488d1c,_0x7f6cea=_0x145ebc['camelCase'](_0x42ff67);
return _0x2e4274['test'](_0x42ff67)||(_0x42ff67=_0x54c22e(_0x7f6cea)),_0x488d1c=_0x145ebc['cssHooks'][_0x42ff67]||_0x145ebc['cssHooks'][_0x7f6cea],_0x488d1c&&'get'in _0x488d1c&&(_0x1e7a63=_0x488d1c['get'](_0x42bf5e,!0x0,_0x4ff98e)),void 0x0===_0x1e7a63&&(_0x1e7a63=_0xd04a51(_0x42bf5e,_0x42ff67,_0x31f8bd)),'normal'===_0x1e7a63&&_0x42ff67 in _0x5b91b5&&(_0x1e7a63=_0x5b91b5[_0x42ff67]),''===_0x4ff98e||_0x4ff98e?(_0x4642c1=parseFloat(_0x1e7a63),!0x0===_0x4ff98e||isFinite(_0x4642c1)?_0x4642c1||0x0:_0x1e7a63):_0x1e7a63;

}
}),_0x145ebc['each'](['height','width'],function(_0x5981b7,_0x18d22e){
_0x145ebc['cssHooks'][_0x18d22e]={
'get':function(_0x138bc7,_0x334e61,_0x12b3d2){
if(_0x334e61)return!_0x584bdb['test'](_0x145ebc['css'](_0x138bc7,'display'))||_0x138bc7['getClientRects']()['length']&&_0x138bc7['getBoundingClientRect']()['width']?_0xf3ee5c(_0x138bc7,_0x18d22e,_0x12b3d2):_0x20c21b(_0x138bc7,_0x59ea62,function(){
return _0xf3ee5c(_0x138bc7,_0x18d22e,_0x12b3d2);

});

},'set':function(_0x295058,_0x3a00df,_0x16b478){
var _0x28db8c,_0x3f8230=_0x16b478&&_0x1a7ba3(_0x295058);
return _0x16b478=_0x16b478&&_0x131567(_0x295058,_0x18d22e,_0x16b478,'border-box'===_0x145ebc['css'](_0x295058,'boxSizing',!0x1,_0x3f8230),_0x3f8230),(_0x16b478&&(_0x28db8c=_0x5efb5d['exec'](_0x3a00df))&&'px'!==(_0x28db8c[0x3]||'px')&&(_0x295058['style'][_0x18d22e]=_0x3a00df,_0x3a00df=_0x145ebc['css'](_0x295058,_0x18d22e)),_0x38e68a(_0x295058,_0x3a00df,_0x16b478));

}
};

}),_0x145ebc['cssHooks']['marginLeft']=_0x4987e5(_0x29fc14['reliableMarginLeft'],function(_0x4cde30,_0x233e74){
if(_0x233e74)return(parseFloat(_0xd04a51(_0x4cde30,'marginLeft'))||_0x4cde30['getBoundingClientRect']()['left']-_0x20c21b(_0x4cde30,{
'marginLeft':0x0
},function(){
return _0x4cde30['getBoundingClientRect']()['left'];

}))+'px';

}),_0x145ebc['each']({
'margin':'','padding':'','border':'Width'
},function(_0x5dc8d1,_0x2e99ac){
_0x145ebc['cssHooks'][_0x5dc8d1+_0x2e99ac]={
'expand':function(_0xbecb80){
var _0x26b42c=0x0,_0x44b6dd={

};
for(_0xbecb80='string'==typeof _0xbecb80?_0xbecb80['split']('\x20'):[_0xbecb80];
0x4>_0x26b42c;
_0x26b42c++)_0x44b6dd[_0x5dc8d1+_0x56dcc9[_0x26b42c]+_0x2e99ac]=_0xbecb80[_0x26b42c]||_0xbecb80[_0x26b42c-0x2]||_0xbecb80[0x0];
return _0x44b6dd;

}
},_0xba449f['test'](_0x5dc8d1)||(_0x145ebc['cssHooks'][_0x5dc8d1+_0x2e99ac]['set']=_0x38e68a);

}),_0x145ebc['fn']['extend']({
'css':function(_0x5e5e09,_0xd70eae){
return _0x154a67(this,function(_0x48f664,_0x217fe4,_0x43ca6f){
var _0x2395b6,_0x5ab7a4={

},_0x4b62f3=0x0;
if(Array['isArray'](_0x217fe4)){
_0x43ca6f=_0x1a7ba3(_0x48f664);
for(_0x2395b6=_0x217fe4['length'];
_0x4b62f3<_0x2395b6;
_0x4b62f3++)_0x5ab7a4[_0x217fe4[_0x4b62f3]]=_0x145ebc['css'](_0x48f664,_0x217fe4[_0x4b62f3],!0x1,_0x43ca6f);
return _0x5ab7a4;

}return void 0x0!==_0x43ca6f?_0x145ebc['style'](_0x48f664,_0x217fe4,_0x43ca6f):_0x145ebc['css'](_0x48f664,_0x217fe4);

},_0x5e5e09,_0xd70eae,0x1<arguments['length']);

}
}),_0x145ebc['Tween']=_0x4035e9,_0x4035e9['prototype']={
'constructor':_0x4035e9,'init':function(_0x43a67f,_0x56ceb8,_0x5a4d00,_0x44c22d,_0x4aedb2,_0x132f3d){
this['elem']=_0x43a67f,this['prop']=_0x5a4d00,this['easing']=_0x4aedb2||_0x145ebc['easing']['_default'],this['options']=_0x56ceb8,this['start']=this['now']=this['cur'](),this['end']=_0x44c22d,this['unit']=_0x132f3d||(_0x145ebc['cssNumber'][_0x5a4d00]?'':'px');

},'cur':function(){
var _0x1eb76e=_0x4035e9['propHooks'][this['prop']];
return _0x1eb76e&&_0x1eb76e['get']?_0x1eb76e['get'](this):_0x4035e9['propHooks']['_default']['get'](this);

},'run':function(_0x4f2749){
var _0x1a8fd0,_0x2e2585=_0x4035e9['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1a8fd0=_0x145ebc['easing'][this['easing']](_0x4f2749,this['options']['duration']*_0x4f2749,0x0,0x1,this['options']['duration']):this['pos']=_0x1a8fd0=_0x4f2749,this['now']=(this['end']-this['start'])*_0x1a8fd0+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2e2585&&_0x2e2585['set']?_0x2e2585['set'](this):_0x4035e9['propHooks']['_default']['set'](this),this;

}
},_0x4035e9['prototype']['init']['prototype']=_0x4035e9['prototype'],_0x4035e9['propHooks']={
'_default':{
'get':function(_0x4ca0ee){
var _0x16a1d5;
return 0x1!==_0x4ca0ee['elem']['nodeType']||null!=_0x4ca0ee['elem'][_0x4ca0ee['prop']]&&null==_0x4ca0ee['elem']['style'][_0x4ca0ee['prop']]?_0x4ca0ee['elem'][_0x4ca0ee['prop']]:(_0x16a1d5=_0x145ebc['css'](_0x4ca0ee['elem'],_0x4ca0ee['prop'],''),_0x16a1d5&&'auto'!==_0x16a1d5?_0x16a1d5:0x0);

},'set':function(_0x401412){
_0x145ebc['fx']['step'][_0x401412['prop']]?_0x145ebc['fx']['step'][_0x401412['prop']](_0x401412):0x1!==_0x401412['elem']['nodeType']||null==_0x401412['elem']['style'][_0x145ebc['cssProps'][_0x401412['prop']]]&&!_0x145ebc['cssHooks'][_0x401412['prop']]?_0x401412['elem'][_0x401412['prop']]=_0x401412['now']:_0x145ebc['style'](_0x401412['elem'],_0x401412['prop'],_0x401412['now']+_0x401412['unit']);

}
}
},_0x4035e9['propHooks']['scrollTop']=_0x4035e9['propHooks']['scrollLeft']={
'set':function(_0x203861){
_0x203861['elem']['nodeType']&&_0x203861['elem']['parentNode']&&(_0x203861['elem'][_0x203861['prop']]=_0x203861['now']);

}
},_0x145ebc['easing']={
'linear':function(_0x29b1d3){
return _0x29b1d3;

},'swing':function(_0x4e5ac2){
return 0.5-Math['cos'](_0x4e5ac2*Math['PI'])/0x2;

},'_default':'swing'
},_0x145ebc['fx']=_0x4035e9['prototype']['init'],_0x145ebc['fx']['step']={

};
var _0x20a642,_0x1bca38,_0x1c272a=/^(?:toggle|show|hide)$/,_0x32f9a0=/queueHooks$/;
_0x145ebc['Animation']=_0x145ebc['extend'](_0x1c1cee,{
'tweeners':{
'*':[function(_0x3b3d1e,_0x34db2d){
var _0x4b1fa9=this['createTween'](_0x3b3d1e,_0x34db2d);
return _0x29cb22(_0x4b1fa9['elem'],_0x3b3d1e,_0x5efb5d['exec'](_0x34db2d),_0x4b1fa9),_0x4b1fa9;

}]
},'tweener':function(_0x2de5b4,_0x5b70b8){
_0x145ebc['isFunction'](_0x2de5b4)?(_0x5b70b8=_0x2de5b4,_0x2de5b4=['*']):_0x2de5b4=_0x2de5b4['match'](_0x585b2b);
for(var _0x2ad51a,_0x20f341=0x0,_0x3c76ac=_0x2de5b4['length'];
_0x20f341<_0x3c76ac;
_0x20f341++)_0x2ad51a=_0x2de5b4[_0x20f341],_0x1c1cee['tweeners'][_0x2ad51a]=_0x1c1cee['tweeners'][_0x2ad51a]||[],_0x1c1cee['tweeners'][_0x2ad51a]['unshift'](_0x5b70b8);

},'prefilters':[function(_0xfb299,_0xfbc14d,_0x377e66){
var _0x14c08b,_0x317134,_0x10eeb6,_0x5f16f0,_0x230e11,_0x143476,_0x1e4cee,_0x4c4a8c,_0x41c4fe='width'in _0xfbc14d||'height'in _0xfbc14d,_0x30444b=this,_0x2dfbed={

},_0xa49097=_0xfb299['style'],_0x2f4782=_0xfb299['nodeType']&&_0x34b4c3(_0xfb299),_0x4cdc09=_0x52fe0b['get'](_0xfb299,'fxshow');
_0x377e66['queue']||(_0x5f16f0=_0x145ebc['_queueHooks'](_0xfb299,'fx'),null==_0x5f16f0['unqueued']&&(_0x5f16f0['unqueued']=0x0,_0x230e11=_0x5f16f0['empty']['fire'],_0x5f16f0['empty']['fire']=function(){
_0x5f16f0['unqueued']||_0x230e11();

}),_0x5f16f0['unqueued']++,_0x30444b['always'](function(){
_0x30444b['always'](function(){
_0x5f16f0['unqueued']--,_0x145ebc['queue'](_0xfb299,'fx')['length']||_0x5f16f0['empty']['fire']();

});

}));
for(_0x14c08b in _0xfbc14d)if(_0x317134=_0xfbc14d[_0x14c08b],_0x1c272a['test'](_0x317134)){
if(delete _0xfbc14d[_0x14c08b],_0x10eeb6=_0x10eeb6||'toggle'===_0x317134,_0x317134===(_0x2f4782?'hide':'show')){
if('show'!==_0x317134||!_0x4cdc09||void 0x0===_0x4cdc09[_0x14c08b])continue;
_0x2f4782=!0x0;

}_0x2dfbed[_0x14c08b]=_0x4cdc09&&_0x4cdc09[_0x14c08b]||_0x145ebc['style'](_0xfb299,_0x14c08b);

}if(_0x143476=!_0x145ebc['isEmptyObject'](_0xfbc14d),_0x143476||!_0x145ebc['isEmptyObject'](_0x2dfbed)){
for(_0x14c08b in(_0x41c4fe&&0x1===_0xfb299['nodeType']&&(_0x377e66['overflow']=[_0xa49097['overflow'],_0xa49097['overflowX'],_0xa49097['overflowY']],_0x1e4cee=_0x4cdc09&&_0x4cdc09['display'],null==_0x1e4cee&&(_0x1e4cee=_0x52fe0b['get'](_0xfb299,'display')),_0x4c4a8c=_0x145ebc['css'](_0xfb299,'display'),'none'===_0x4c4a8c&&(_0x1e4cee?_0x4c4a8c=_0x1e4cee:(_0x5909e1([_0xfb299],!0x0),_0x1e4cee=_0xfb299['style']['display']||_0x1e4cee,_0x4c4a8c=_0x145ebc['css'](_0xfb299,'display'),_0x5909e1([_0xfb299]))),('inline'===_0x4c4a8c||'inline-block'===_0x4c4a8c&&null!=_0x1e4cee)&&'none'===_0x145ebc['css'](_0xfb299,'float')&&(_0x143476||(_0x30444b['done'](function(){
_0xa49097['display']=_0x1e4cee;

}),null==_0x1e4cee&&(_0x4c4a8c=_0xa49097['display'],_0x1e4cee='none'===_0x4c4a8c?'':_0x4c4a8c)),_0xa49097['display']='inline-block')),_0x377e66['overflow']&&(_0xa49097['overflow']='hidden',_0x30444b['always'](function(){
_0xa49097['overflow']=_0x377e66['overflow'][0x0],_0xa49097['overflowX']=_0x377e66['overflow'][0x1],_0xa49097['overflowY']=_0x377e66['overflow'][0x2];

})),_0x143476=!0x1,_0x2dfbed))_0x143476||(_0x4cdc09?'hidden'in _0x4cdc09&&(_0x2f4782=_0x4cdc09['hidden']):_0x4cdc09=_0x52fe0b['access'](_0xfb299,'fxshow',{
'display':_0x1e4cee
}),_0x10eeb6&&(_0x4cdc09['hidden']=!_0x2f4782),_0x2f4782&&_0x5909e1([_0xfb299],!0x0),_0x30444b['done'](function(){
_0x2f4782||_0x5909e1([_0xfb299]),_0x52fe0b['remove'](_0xfb299,'fxshow');
for(_0x14c08b in _0x2dfbed)_0x145ebc['style'](_0xfb299,_0x14c08b,_0x2dfbed[_0x14c08b]);

})),_0x143476=_0x54eb84(_0x2f4782?_0x4cdc09[_0x14c08b]:0x0,_0x14c08b,_0x30444b),_0x14c08b in _0x4cdc09||(_0x4cdc09[_0x14c08b]=_0x143476['start'],_0x2f4782&&(_0x143476['end']=_0x143476['start'],_0x143476['start']=0x0));

}
}],'prefilter':function(_0x12e0e5,_0x1c16a4){
_0x1c16a4?_0x1c1cee['prefilters']['unshift'](_0x12e0e5):_0x1c1cee['prefilters']['push'](_0x12e0e5);

}
}),_0x145ebc['speed']=function(_0x58c79b,_0x5a77b3,_0x295a1f){
var _0x35a588=_0x58c79b&&'object'==typeof _0x58c79b?_0x145ebc['extend']({

},_0x58c79b):{
'complete':_0x295a1f||!_0x295a1f&&_0x5a77b3||_0x145ebc['isFunction'](_0x58c79b)&&_0x58c79b,'duration':_0x58c79b,'easing':_0x295a1f&&_0x5a77b3||_0x5a77b3&&!_0x145ebc['isFunction'](_0x5a77b3)&&_0x5a77b3
};
return _0x145ebc['fx']['off']?_0x35a588['duration']=0x0:'number'!=typeof _0x35a588['duration']&&(_0x35a588['duration']in _0x145ebc['fx']['speeds']?_0x35a588['duration']=_0x145ebc['fx']['speeds'][_0x35a588['duration']]:_0x35a588['duration']=_0x145ebc['fx']['speeds']['_default']),null!=_0x35a588['queue']&&!0x0!==_0x35a588['queue']||(_0x35a588['queue']='fx'),_0x35a588['old']=_0x35a588['complete'],_0x35a588['complete']=function(){
_0x145ebc['isFunction'](_0x35a588['old'])&&_0x35a588['old']['call'](this),_0x35a588['queue']&&_0x145ebc['dequeue'](this,_0x35a588['queue']);

},_0x35a588;

},_0x145ebc['fn']['extend']({
'fadeTo':function(_0x2fb357,_0x138a74,_0x3c10aa,_0x528188){
return this['filter'](_0x34b4c3)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x138a74
},_0x2fb357,_0x3c10aa,_0x528188);

},'animate':function(_0x4556e3,_0x8bd566,_0x52e644,_0x4ada7b){
var _0x5ae1f8=_0x145ebc['isEmptyObject'](_0x4556e3),_0x37884f=_0x145ebc['speed'](_0x8bd566,_0x52e644,_0x4ada7b);
return _0x8bd566=function(){
var _0x214cec=_0x1c1cee(this,_0x145ebc['extend']({

},_0x4556e3),_0x37884f);
(_0x5ae1f8||_0x52fe0b['get'](this,'finish'))&&_0x214cec['stop'](!0x0);

},(_0x8bd566['finish']=_0x8bd566,_0x5ae1f8||!0x1===_0x37884f['queue']?this['each'](_0x8bd566):this['queue'](_0x37884f['queue'],_0x8bd566));

},'stop':function(_0x5b5e8b,_0x145401,_0x483f1b){
var _0x36cc63=function(_0x4fc2b3){
var _0x1df75d=_0x4fc2b3['stop'];
delete _0x4fc2b3['stop'],_0x1df75d(_0x483f1b);

};
return'string'!=typeof _0x5b5e8b&&(_0x483f1b=_0x145401,_0x145401=_0x5b5e8b,_0x5b5e8b=void 0x0),_0x145401&&!0x1!==_0x5b5e8b&&this['queue'](_0x5b5e8b||'fx',[]),this['each'](function(){
var _0x2e1a7d=!0x0,_0x539ac1=null!=_0x5b5e8b&&_0x5b5e8b+'queueHooks',_0x29298c=_0x145ebc['timers'],_0x21fb24=_0x52fe0b['get'](this);
if(_0x539ac1)_0x21fb24[_0x539ac1]&&_0x21fb24[_0x539ac1]['stop']&&_0x36cc63(_0x21fb24[_0x539ac1]);
else{
for(_0x539ac1 in _0x21fb24)_0x21fb24[_0x539ac1]&&_0x21fb24[_0x539ac1]['stop']&&_0x32f9a0['test'](_0x539ac1)&&_0x36cc63(_0x21fb24[_0x539ac1]);

}for(_0x539ac1=_0x29298c['length'];
_0x539ac1--;
)_0x29298c[_0x539ac1]['elem']!==this||null!=_0x5b5e8b&&_0x29298c[_0x539ac1]['queue']!==_0x5b5e8b||(_0x29298c[_0x539ac1]['anim']['stop'](_0x483f1b),_0x2e1a7d=!0x1,_0x29298c['splice'](_0x539ac1,0x1));
!_0x2e1a7d&&_0x483f1b||_0x145ebc['dequeue'](this,_0x5b5e8b);

});

},'finish':function(_0x18a4d8){
return!0x1!==_0x18a4d8&&(_0x18a4d8=_0x18a4d8||'fx'),this['each'](function(){
var _0x1093e1,_0x346876=_0x52fe0b['get'](this),_0x29da94=_0x346876[_0x18a4d8+'queue'];
_0x1093e1=_0x346876[_0x18a4d8+'queueHooks'];
var _0x263bbf=_0x145ebc['timers'],_0x315e1f=_0x29da94?_0x29da94['length']:0x0;
_0x346876['finish']=!0x0,_0x145ebc['queue'](this,_0x18a4d8,[]),_0x1093e1&&_0x1093e1['stop']&&_0x1093e1['stop']['call'](this,!0x0);
for(_0x1093e1=_0x263bbf['length'];
_0x1093e1--;
)_0x263bbf[_0x1093e1]['elem']===this&&_0x263bbf[_0x1093e1]['queue']===_0x18a4d8&&(_0x263bbf[_0x1093e1]['anim']['stop'](!0x0),_0x263bbf['splice'](_0x1093e1,0x1));
for(_0x1093e1=0x0;
_0x1093e1<_0x315e1f;
_0x1093e1++)_0x29da94[_0x1093e1]&&_0x29da94[_0x1093e1]['finish']&&_0x29da94[_0x1093e1]['finish']['call'](this);
delete _0x346876['finish'];

});

}
}),_0x145ebc['each'](['toggle','show','hide'],function(_0x52731e,_0x33726d){
var _0x39f22d=_0x145ebc['fn'][_0x33726d];
_0x145ebc['fn'][_0x33726d]=function(_0x3455f9,_0x548dd1,_0x46f7d5){
return null==_0x3455f9||'boolean'==typeof _0x3455f9?_0x39f22d['apply'](this,arguments):this['animate'](_0x3cf2a3(_0x33726d,!0x0),_0x3455f9,_0x548dd1,_0x46f7d5);

};

}),_0x145ebc['each']({
'slideDown':_0x3cf2a3('show'),'slideUp':_0x3cf2a3('hide'),'slideToggle':_0x3cf2a3('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x335437,_0x5a43c0){
_0x145ebc['fn'][_0x335437]=function(_0x54d3b1,_0x4a8da1,_0x130500){
return this['animate'](_0x5a43c0,_0x54d3b1,_0x4a8da1,_0x130500);

};

}),_0x145ebc['timers']=[],_0x145ebc['fx']['tick']=function(){
var _0x6cedce,_0x28a189=0x0,_0x5c0764=_0x145ebc['timers'];
for(_0x20a642=_0x145ebc['now']();
_0x28a189<_0x5c0764['length'];
_0x28a189++)_0x6cedce=_0x5c0764[_0x28a189],_0x6cedce()||_0x5c0764[_0x28a189]!==_0x6cedce||_0x5c0764['splice'](_0x28a189--,0x1);
_0x5c0764['length']||_0x145ebc['fx']['stop'](),_0x20a642=void 0x0;

},_0x145ebc['fx']['timer']=function(_0x4e3016){
_0x145ebc['timers']['push'](_0x4e3016),_0x145ebc['fx']['start']();

},_0x145ebc['fx']['interval']=0xd,_0x145ebc['fx']['start']=function(){
_0x1bca38||(_0x1bca38=!0x0,_0xa7fac8());

},_0x145ebc['fx']['stop']=function(){
_0x1bca38=null;

},_0x145ebc['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x145ebc['fn']['delay']=function(_0x41baf2,_0x5f13b2){
return _0x41baf2=_0x145ebc['fx']?_0x145ebc['fx']['speeds'][_0x41baf2]||_0x41baf2:_0x41baf2,_0x5f13b2=_0x5f13b2||'fx',this['queue'](_0x5f13b2,function(_0x12c97b,_0x1b49f2){
var _0x3448f6=_0x5dbc33['setTimeout'](_0x12c97b,_0x41baf2);
_0x1b49f2['stop']=function(){
_0x5dbc33['clearTimeout'](_0x3448f6);

};

});

};
var _0xee33d2=_0x392922['createElement']('input'),_0x5008fc=_0x392922['createElement']('select')['appendChild'](_0x392922['createElement']('option'));
_0xee33d2['type']='checkbox',_0x29fc14['checkOn']=''!==_0xee33d2['value'],_0x29fc14['optSelected']=_0x5008fc['selected'],_0xee33d2=_0x392922['createElement']('input'),_0xee33d2['value']='t',_0xee33d2['type']='radio',_0x29fc14['radioValue']='t'===_0xee33d2['value'];
var _0x142f37,_0x52253d=_0x145ebc['expr']['attrHandle'];
_0x145ebc['fn']['extend']({
'attr':function(_0x3848c5,_0x576ed7){
return _0x154a67(this,_0x145ebc['attr'],_0x3848c5,_0x576ed7,0x1<arguments['length']);

},'removeAttr':function(_0x3674e8){
return this['each'](function(){
_0x145ebc['removeAttr'](this,_0x3674e8);

});

}
}),_0x145ebc['extend']({
'attr':function(_0x45b804,_0x22419d,_0x1243da){
var _0x567956,_0x5d6a77,_0x2b6dc2=_0x45b804['nodeType'];
if(0x3!==_0x2b6dc2&&0x8!==_0x2b6dc2&&0x2!==_0x2b6dc2)return'undefined'==typeof _0x45b804['getAttribute']?_0x145ebc['prop'](_0x45b804,_0x22419d,_0x1243da):(0x1===_0x2b6dc2&&_0x145ebc['isXMLDoc'](_0x45b804)||(_0x5d6a77=_0x145ebc['attrHooks'][_0x22419d['toLowerCase']()]||(_0x145ebc['expr']['match']['bool']['test'](_0x22419d)?_0x142f37:void 0x0)),void 0x0!==_0x1243da?null===_0x1243da?void _0x145ebc['removeAttr'](_0x45b804,_0x22419d):_0x5d6a77&&'set'in _0x5d6a77&&void 0x0!==(_0x567956=_0x5d6a77['set'](_0x45b804,_0x1243da,_0x22419d))?_0x567956:(_0x45b804['setAttribute'](_0x22419d,_0x1243da+''),_0x1243da):_0x5d6a77&&'get'in _0x5d6a77&&null!==(_0x567956=_0x5d6a77['get'](_0x45b804,_0x22419d))?_0x567956:(_0x567956=_0x145ebc['find']['attr'](_0x45b804,_0x22419d),null==_0x567956?void 0x0:_0x567956));

},'attrHooks':{
'type':{
'set':function(_0x283d60,_0x44b0d6){
if(!_0x29fc14['radioValue']&&'radio'===_0x44b0d6&&_0x5399c5(_0x283d60,'input')){
var _0x8dbec0=_0x283d60['value'];
return _0x283d60['setAttribute']('type',_0x44b0d6),_0x8dbec0&&(_0x283d60['value']=_0x8dbec0),_0x44b0d6;

}
}
}
},'removeAttr':function(_0x280fa5,_0x2eb8b2){
var _0x18e4c7,_0x3f25e1=0x0,_0x446e7d=_0x2eb8b2&&_0x2eb8b2['match'](_0x585b2b);
if(_0x446e7d&&0x1===_0x280fa5['nodeType']){
for(;
_0x18e4c7=_0x446e7d[_0x3f25e1++];
)_0x280fa5['removeAttribute'](_0x18e4c7);

}
}
}),_0x142f37={
'set':function(_0x3bc804,_0x47debe,_0x392979){
return!0x1===_0x47debe?_0x145ebc['removeAttr'](_0x3bc804,_0x392979):_0x3bc804['setAttribute'](_0x392979,_0x392979),_0x392979;

}
},_0x145ebc['each'](_0x145ebc['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x522798,_0x208009){
var _0x5aef86=_0x52253d[_0x208009]||_0x145ebc['find']['attr'];
_0x52253d[_0x208009]=function(_0x379dfa,_0x37ac84,_0xd439ea){
var _0x23aaa9,_0x1815ad,_0x2706b6=_0x37ac84['toLowerCase']();
return _0xd439ea||(_0x1815ad=_0x52253d[_0x2706b6],_0x52253d[_0x2706b6]=_0x23aaa9,_0x23aaa9=null!=_0x5aef86(_0x379dfa,_0x37ac84,_0xd439ea)?_0x2706b6:null,_0x52253d[_0x2706b6]=_0x1815ad),_0x23aaa9;

};

});
var _0x198055=/^(?:input|select|textarea|button)$/i,_0x4edfad=/^(?:a|area)$/i;
_0x145ebc['fn']['extend']({
'prop':function(_0x23299e,_0x3dfba1){
return _0x154a67(this,_0x145ebc['prop'],_0x23299e,_0x3dfba1,0x1<arguments['length']);

},'removeProp':function(_0x2de18d){
return this['each'](function(){
delete this[_0x145ebc['propFix'][_0x2de18d]||_0x2de18d];

});

}
}),_0x145ebc['extend']({
'prop':function(_0x5bfab5,_0x156263,_0x2b3576){
var _0x5c9f81,_0x5dc127,_0x356ab3=_0x5bfab5['nodeType'];
if(0x3!==_0x356ab3&&0x8!==_0x356ab3&&0x2!==_0x356ab3)return 0x1===_0x356ab3&&_0x145ebc['isXMLDoc'](_0x5bfab5)||(_0x156263=_0x145ebc['propFix'][_0x156263]||_0x156263,_0x5dc127=_0x145ebc['propHooks'][_0x156263]),void 0x0!==_0x2b3576?_0x5dc127&&'set'in _0x5dc127&&void 0x0!==(_0x5c9f81=_0x5dc127['set'](_0x5bfab5,_0x2b3576,_0x156263))?_0x5c9f81:_0x5bfab5[_0x156263]=_0x2b3576:_0x5dc127&&'get'in _0x5dc127&&null!==(_0x5c9f81=_0x5dc127['get'](_0x5bfab5,_0x156263))?_0x5c9f81:_0x5bfab5[_0x156263];

},'propHooks':{
'tabIndex':{
'get':function(_0x529104){
var _0x111576=_0x145ebc['find']['attr'](_0x529104,'tabindex');
return _0x111576?parseInt(_0x111576,0xa):_0x198055['test'](_0x529104['nodeName'])||_0x4edfad['test'](_0x529104['nodeName'])&&_0x529104['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x29fc14['optSelected']||(_0x145ebc['propHooks']['selected']={
'get':function(_0x4f9f7b){
return _0x4f9f7b=_0x4f9f7b['parentNode'],(_0x4f9f7b&&_0x4f9f7b['parentNode']&&_0x4f9f7b['parentNode']['selectedIndex'],null);

},'set':function(_0x6ae686){
_0x6ae686=_0x6ae686['parentNode'],_0x6ae686&&(_0x6ae686['selectedIndex'],_0x6ae686['parentNode']&&_0x6ae686['parentNode']['selectedIndex']);

}
}),_0x145ebc['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x145ebc['propFix'][this['toLowerCase']()]=this;

}),_0x145ebc['fn']['extend']({
'addClass':function(_0x755ae7){
var _0x16418f,_0x47dd63,_0x193ff4,_0x1c0f8f,_0x51a926,_0x41ddc2,_0x30911d=0x0;
if(_0x145ebc['isFunction'](_0x755ae7))return this['each'](function(_0x297c7e){
_0x145ebc(this)['addClass'](_0x755ae7['call'](this,_0x297c7e,_0x265c8f(this)));

});
if('string'==typeof _0x755ae7&&_0x755ae7){
for(_0x16418f=_0x755ae7['match'](_0x585b2b)||[];
_0x47dd63=this[_0x30911d++];
)if(_0x1c0f8f=_0x265c8f(_0x47dd63),_0x193ff4=0x1===_0x47dd63['nodeType']&&'\x20'+_0x1c617a(_0x1c0f8f)+'\x20'){
for(_0x41ddc2=0x0;
_0x51a926=_0x16418f[_0x41ddc2++];
)0x0>_0x193ff4['indexOf']('\x20'+_0x51a926+'\x20')&&(_0x193ff4+=_0x51a926+'\x20');
_0x193ff4=_0x1c617a(_0x193ff4),_0x1c0f8f!==_0x193ff4&&_0x47dd63['setAttribute']('class',_0x193ff4);

}
}return this;

},'removeClass':function(_0x56ace3){
var _0x2aa66e,_0xc3281d,_0x5485ca,_0x3271af,_0x152921,_0x2fc92f,_0x48c7e2=0x0;
if(_0x145ebc['isFunction'](_0x56ace3))return this['each'](function(_0x29e0c7){
_0x145ebc(this)['removeClass'](_0x56ace3['call'](this,_0x29e0c7,_0x265c8f(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x56ace3&&_0x56ace3){
for(_0x2aa66e=_0x56ace3['match'](_0x585b2b)||[];
_0xc3281d=this[_0x48c7e2++];
)if(_0x3271af=_0x265c8f(_0xc3281d),_0x5485ca=0x1===_0xc3281d['nodeType']&&'\x20'+_0x1c617a(_0x3271af)+'\x20'){
for(_0x2fc92f=0x0;
_0x152921=_0x2aa66e[_0x2fc92f++];
)for(;
-0x1<_0x5485ca['indexOf']('\x20'+_0x152921+'\x20');
)_0x5485ca=_0x5485ca['replace']('\x20'+_0x152921+'\x20','\x20');
_0x5485ca=_0x1c617a(_0x5485ca),_0x3271af!==_0x5485ca&&_0xc3281d['setAttribute']('class',_0x5485ca);

}
}return this;

},'toggleClass':function(_0x4a4cf9,_0x49093f){
var _0x1e3452=typeof _0x4a4cf9;
return'boolean'==typeof _0x49093f&&'string'===_0x1e3452?_0x49093f?this['addClass'](_0x4a4cf9):this['removeClass'](_0x4a4cf9):_0x145ebc['isFunction'](_0x4a4cf9)?this['each'](function(_0x58d389){
_0x145ebc(this)['toggleClass'](_0x4a4cf9['call'](this,_0x58d389,_0x265c8f(this),_0x49093f),_0x49093f);

}):this['each'](function(){
var _0x2b6ed8,_0x353fd3,_0x3e9b5b,_0x166d8b;
if('string'===_0x1e3452){
_0x353fd3=0x0,_0x3e9b5b=_0x145ebc(this);
for(_0x166d8b=_0x4a4cf9['match'](_0x585b2b)||[];
_0x2b6ed8=_0x166d8b[_0x353fd3++];
)_0x3e9b5b['hasClass'](_0x2b6ed8)?_0x3e9b5b['removeClass'](_0x2b6ed8):_0x3e9b5b['addClass'](_0x2b6ed8);

}else void 0x0!==_0x4a4cf9&&'boolean'!==_0x1e3452||(_0x2b6ed8=_0x265c8f(this),_0x2b6ed8&&_0x52fe0b['set'](this,'__className__',_0x2b6ed8),this['setAttribute']&&this['setAttribute']('class',_0x2b6ed8||!0x1===_0x4a4cf9?'':_0x52fe0b['get'](this,'__className__')||''));

});

},'hasClass':function(_0x25d914){
var _0x3a3534,_0x1289bd=0x0;
for(_0x25d914='\x20'+_0x25d914+'\x20';
_0x3a3534=this[_0x1289bd++];
)if(0x1===_0x3a3534['nodeType']&&-0x1<('\x20'+_0x1c617a(_0x265c8f(_0x3a3534))+'\x20')['indexOf'](_0x25d914))return!0x0;
return!0x1;

}
});
var _0x3e731b=/\r/g;
_0x145ebc['fn']['extend']({
'val':function(_0x30d709){
var _0x346ba5,_0x3b14b4,_0x1407b6,_0x69815d=this[0x0];
if(arguments['length'])return _0x1407b6=_0x145ebc['isFunction'](_0x30d709),this['each'](function(_0x3ead2e){
var _0x151379;
0x1===this['nodeType']&&(_0x151379=_0x1407b6?_0x30d709['call'](this,_0x3ead2e,_0x145ebc(this)['val']()):_0x30d709,null==_0x151379?_0x151379='':'number'==typeof _0x151379?_0x151379+='':Array['isArray'](_0x151379)&&(_0x151379=_0x145ebc['map'](_0x151379,function(_0x2b5fbc){
return null==_0x2b5fbc?'':_0x2b5fbc+'';

})),_0x346ba5=_0x145ebc['valHooks'][this['type']]||_0x145ebc['valHooks'][this['nodeName']['toLowerCase']()],_0x346ba5&&'set'in _0x346ba5&&void 0x0!==_0x346ba5['set'](this,_0x151379,'value')||(this['value']=_0x151379));

});
if(_0x69815d)return _0x346ba5=_0x145ebc['valHooks'][_0x69815d['type']]||_0x145ebc['valHooks'][_0x69815d['nodeName']['toLowerCase']()],_0x346ba5&&'get'in _0x346ba5&&void 0x0!==(_0x3b14b4=_0x346ba5['get'](_0x69815d,'value'))?_0x3b14b4:(_0x3b14b4=_0x69815d['value'],'string'==typeof _0x3b14b4?_0x3b14b4['replace'](_0x3e731b,''):null==_0x3b14b4?'':_0x3b14b4);

}
}),_0x145ebc['extend']({
'valHooks':{
'option':{
'get':function(_0x12a65e){
var _0x45ed31=_0x145ebc['find']['attr'](_0x12a65e,'value');
return null!=_0x45ed31?_0x45ed31:_0x1c617a(_0x145ebc['text'](_0x12a65e));

}
},'select':{
'get':function(_0x2723de){
var _0x35b8e9,_0x3f14d7,_0x79969f=_0x2723de['options'],_0xc47cb9=_0x2723de['selectedIndex'],_0x1b3963='select-one'===_0x2723de['type'],_0x76cdf0=_0x1b3963?null:[],_0x65ba60=_0x1b3963?_0xc47cb9+0x1:_0x79969f['length'];
for(_0x3f14d7=0x0>_0xc47cb9?_0x65ba60:_0x1b3963?_0xc47cb9:0x0;
_0x3f14d7<_0x65ba60;
_0x3f14d7++)if(_0x35b8e9=_0x79969f[_0x3f14d7],(_0x35b8e9['selected']||_0x3f14d7===_0xc47cb9)&&!_0x35b8e9['disabled']&&(!_0x35b8e9['parentNode']['disabled']||!_0x5399c5(_0x35b8e9['parentNode'],'optgroup'))){
if(_0x2723de=_0x145ebc(_0x35b8e9)['val'](),_0x1b3963)return _0x2723de;
_0x76cdf0['push'](_0x2723de);

}return _0x76cdf0;

},'set':function(_0x516f39,_0x2264d2){
for(var _0x4c2b7f,_0x27d85d,_0x5bbb06=_0x516f39['options'],_0x144a5b=_0x145ebc['makeArray'](_0x2264d2),_0x287733=_0x5bbb06['length'];
_0x287733--;
)_0x27d85d=_0x5bbb06[_0x287733],(_0x27d85d['selected']=-0x1<_0x145ebc['inArray'](_0x145ebc['valHooks']['option']['get'](_0x27d85d),_0x144a5b))&&(_0x4c2b7f=!0x0);
return _0x4c2b7f||(_0x516f39['selectedIndex']=-0x1),_0x144a5b;

}
}
}
}),_0x145ebc['each'](['radio','checkbox'],function(){
_0x145ebc['valHooks'][this]={
'set':function(_0x1a64b1,_0x11ae7a){
if(Array['isArray'](_0x11ae7a))return _0x1a64b1['checked']=-0x1<_0x145ebc['inArray'](_0x145ebc(_0x1a64b1)['val'](),_0x11ae7a);

}
},_0x29fc14['checkOn']||(_0x145ebc['valHooks'][this]['get']=function(_0x435c39){
return null===_0x435c39['getAttribute']('value')?'on':_0x435c39['value'];

});

});
var _0x38fe42=/^(?:focusinfocus|focusoutblur)$/;
_0x145ebc['extend'](_0x145ebc['event'],{
'trigger':function(_0x1d0c6a,_0x593b38,_0x3f3ffe,_0x5cbec0){
var _0x4d9a5f,_0x3b9ff9,_0x150bbf,_0x4a650c,_0x518811,_0x544a75,_0x4b933b,_0x3df01a=[_0x3f3ffe||_0x392922],_0x28aee7=_0x309f57['call'](_0x1d0c6a,'type')?_0x1d0c6a['type']:_0x1d0c6a;
_0x4d9a5f=_0x309f57['call'](_0x1d0c6a,'namespace')?_0x1d0c6a['namespace']['split']('.'):[];
if(_0x3b9ff9=_0x150bbf=_0x3f3ffe=_0x3f3ffe||_0x392922,0x3!==_0x3f3ffe['nodeType']&&0x8!==_0x3f3ffe['nodeType']&&!_0x38fe42['test'](_0x28aee7+_0x145ebc['event']['triggered'])&&(-0x1<_0x28aee7['indexOf']('.')&&(_0x4d9a5f=_0x28aee7['split']('.'),_0x28aee7=_0x4d9a5f['shift'](),_0x4d9a5f['sort']()),_0x518811=0x0>_0x28aee7['indexOf'](':')&&'on'+_0x28aee7,_0x1d0c6a=_0x1d0c6a[_0x145ebc['expando']]?_0x1d0c6a:new _0x145ebc['Event'](_0x28aee7,'object'==typeof _0x1d0c6a&&_0x1d0c6a),_0x1d0c6a['isTrigger']=_0x5cbec0?0x2:0x3,_0x1d0c6a['namespace']=_0x4d9a5f['join']('.'),_0x1d0c6a['rnamespace']=_0x1d0c6a['namespace']?RegExp('(^|\x5c.)'+_0x4d9a5f['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x1d0c6a['result']=void 0x0,_0x1d0c6a['target']||(_0x1d0c6a['target']=_0x3f3ffe),_0x593b38=null==_0x593b38?[_0x1d0c6a]:_0x145ebc['makeArray'](_0x593b38,[_0x1d0c6a]),_0x4b933b=_0x145ebc['event']['special'][_0x28aee7]||{

},_0x5cbec0||!_0x4b933b['trigger']||!0x1!==_0x4b933b['trigger']['apply'](_0x3f3ffe,_0x593b38))){
if(!_0x5cbec0&&!_0x4b933b['noBubble']&&!_0x145ebc['isWindow'](_0x3f3ffe)){
_0x4a650c=_0x4b933b['delegateType']||_0x28aee7;
for(_0x38fe42['test'](_0x4a650c+_0x28aee7)||(_0x3b9ff9=_0x3b9ff9['parentNode']);
_0x3b9ff9;
_0x3b9ff9=_0x3b9ff9['parentNode'])_0x3df01a['push'](_0x3b9ff9),_0x150bbf=_0x3b9ff9;
_0x150bbf===(_0x3f3ffe['ownerDocument']||_0x392922)&&_0x3df01a['push'](_0x150bbf['defaultView']||_0x150bbf['parentWindow']||_0x5dbc33);

}for(_0x4d9a5f=0x0;
(_0x3b9ff9=_0x3df01a[_0x4d9a5f++])&&!_0x1d0c6a['isPropagationStopped']();
)_0x1d0c6a['type']=0x1<_0x4d9a5f?_0x4a650c:_0x4b933b['bindType']||_0x28aee7,(_0x544a75=(_0x52fe0b['get'](_0x3b9ff9,'events')||{

})[_0x1d0c6a['type']]&&_0x52fe0b['get'](_0x3b9ff9,'handle'))&&_0x544a75['apply'](_0x3b9ff9,_0x593b38),(_0x544a75=_0x518811&&_0x3b9ff9[_0x518811])&&_0x544a75['apply']&&_0x403fe2(_0x3b9ff9)&&(_0x1d0c6a['result']=_0x544a75['apply'](_0x3b9ff9,_0x593b38),!0x1===_0x1d0c6a['result']&&_0x1d0c6a['preventDefault']());
return _0x1d0c6a['type']=_0x28aee7,_0x5cbec0||_0x1d0c6a['isDefaultPrevented']()||_0x4b933b['_default']&&!0x1!==_0x4b933b['_default']['apply'](_0x3df01a['pop'](),_0x593b38)||!_0x403fe2(_0x3f3ffe)||_0x518811&&_0x145ebc['isFunction'](_0x3f3ffe[_0x28aee7])&&!_0x145ebc['isWindow'](_0x3f3ffe)&&(_0x150bbf=_0x3f3ffe[_0x518811],_0x150bbf&&(_0x3f3ffe[_0x518811]=null),_0x145ebc['event']['triggered']=_0x28aee7,_0x3f3ffe[_0x28aee7](),_0x145ebc['event']['triggered']=void 0x0,_0x150bbf&&(_0x3f3ffe[_0x518811]=_0x150bbf)),_0x1d0c6a['result'];

}
},'simulate':function(_0x4a2aa7,_0x16d705,_0x2e4acc){
_0x4a2aa7=_0x145ebc['extend'](new _0x145ebc['Event'](),_0x2e4acc,{
'type':_0x4a2aa7,'isSimulated':!0x0
}),_0x145ebc['event']['trigger'](_0x4a2aa7,null,_0x16d705);

}
}),_0x145ebc['fn']['extend']({
'trigger':function(_0x4349b4,_0x232db5){
return this['each'](function(){
_0x145ebc['event']['trigger'](_0x4349b4,_0x232db5,this);

});

},'triggerHandler':function(_0x1bd51d,_0x13c8ef){
var _0x23f0fd=this[0x0];
if(_0x23f0fd)return _0x145ebc['event']['trigger'](_0x1bd51d,_0x13c8ef,_0x23f0fd,!0x0);

}
}),_0x145ebc['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x542cae,_0x5cffb7){
_0x145ebc['fn'][_0x5cffb7]=function(_0x283903,_0x39cd5a){
return 0x0<arguments['length']?this['on'](_0x5cffb7,null,_0x283903,_0x39cd5a):this['trigger'](_0x5cffb7);

};

}),_0x145ebc['fn']['extend']({
'hover':function(_0x57c9d6,_0x4b9f95){
return this['mouseenter'](_0x57c9d6)['mouseleave'](_0x4b9f95||_0x57c9d6);

}
}),_0x29fc14['focusin']='onfocusin'in _0x5dbc33,_0x29fc14['focusin']||_0x145ebc['each']({
'focus':'focusin','blur':'focusout'
},function(_0x19fe95,_0x16a771){
var _0x51d067=function(_0x344712){
_0x145ebc['event']['simulate'](_0x16a771,_0x344712['target'],_0x145ebc['event']['fix'](_0x344712));

};
_0x145ebc['event']['special'][_0x16a771]={
'setup':function(){
var _0x658adf=this['ownerDocument']||this,_0x2e9950=_0x52fe0b['access'](_0x658adf,_0x16a771);
_0x2e9950||_0x658adf['addEventListener'](_0x19fe95,_0x51d067,!0x0),_0x52fe0b['access'](_0x658adf,_0x16a771,(_0x2e9950||0x0)+0x1);

},'teardown':function(){
var _0x379340=this['ownerDocument']||this,_0x4fb791=_0x52fe0b['access'](_0x379340,_0x16a771)-0x1;
_0x4fb791?_0x52fe0b['access'](_0x379340,_0x16a771,_0x4fb791):(_0x379340['removeEventListener'](_0x19fe95,_0x51d067,!0x0),_0x52fe0b['remove'](_0x379340,_0x16a771));

}
};

});
var _0x52c2ab=_0x5dbc33['location'],_0x390a6b=_0x145ebc['now'](),_0x52d95c=/\?/;
_0x145ebc['parseXML']=function(_0x7f600a){
var _0x502d97;
if(!_0x7f600a||'string'!=typeof _0x7f600a)return null;
try{
_0x502d97=new _0x5dbc33['DOMParser']()['parseFromString'](_0x7f600a,'text/xml');

}catch(_0x254ab1){
_0x502d97=void 0x0;

}return _0x502d97&&!_0x502d97['getElementsByTagName']('parsererror')['length']||_0x145ebc['error']('Invalid\x20XML:\x20'+_0x7f600a),_0x502d97;

};
var _0x15ef9e=/\[\]$/,_0x5581c0=/\r?\n/g,_0x7bc3a5=/^(?:submit|button|image|reset|file)$/i,_0x44f80a=/^(?:input|select|textarea|keygen)/i;
_0x145ebc['param']=function(_0x283ca1,_0x478f43){
var _0x325c0e,_0x801f7=[],_0x2a267a=function(_0x1c0752,_0x3bf288){
var _0x17245d=_0x145ebc['isFunction'](_0x3bf288)?_0x3bf288():_0x3bf288;
_0x801f7[_0x801f7['length']]=encodeURIComponent(_0x1c0752)+'='+encodeURIComponent(null==_0x17245d?'':_0x17245d);

};
if(Array['isArray'](_0x283ca1)||_0x283ca1['jquery']&&!_0x145ebc['isPlainObject'](_0x283ca1))_0x145ebc['each'](_0x283ca1,function(){
_0x2a267a(this['name'],this['value']);

});
else{
for(_0x325c0e in _0x283ca1)_0x5e7132(_0x325c0e,_0x283ca1[_0x325c0e],_0x478f43,_0x2a267a);

}return _0x801f7['join']('&');

},_0x145ebc['fn']['extend']({
'serialize':function(){
return _0x145ebc['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x1341d7=_0x145ebc['prop'](this,'elements');
return _0x1341d7?_0x145ebc['makeArray'](_0x1341d7):this;

})['filter'](function(){
var _0x405536=this['type'];
return this['name']&&!_0x145ebc(this)['is'](':disabled')&&_0x44f80a['test'](this['nodeName'])&&!_0x7bc3a5['test'](_0x405536)&&(this['checked']||!_0x61304f['test'](_0x405536));

})['map'](function(_0x1b354b,_0x16caf5){
var _0x978369=_0x145ebc(this)['val']();
return null==_0x978369?null:Array['isArray'](_0x978369)?_0x145ebc['map'](_0x978369,function(_0x9ffdda){
return{
'name':_0x16caf5['name'],'value':_0x9ffdda['replace'](_0x5581c0,'\x0d\x0a')
};

}):{
'name':_0x16caf5['name'],'value':_0x978369['replace'](_0x5581c0,'\x0d\x0a')
};

})['get']();

}
});
var _0x1b986c=/%20/g,_0x5c57ca=/#.*$/,_0x36508e=/([?&])_=[^&]*/,_0x504aca=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x26db7b=/^(?:GET|HEAD)$/,_0x3c94e3=/^\/\//,_0x1045db={

},_0x1e61ce={

},_0x596ad5='*/'['concat']('*'),_0x47ffb0=_0x392922['createElement']('a');
_0x47ffb0['href']=_0x52c2ab['href'],_0x145ebc['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x52c2ab['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x52c2ab['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x596ad5,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x145ebc['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x335b81,_0x22fc19){
return _0x22fc19?_0xa5c039(_0xa5c039(_0x335b81,_0x145ebc['ajaxSettings']),_0x22fc19):_0xa5c039(_0x145ebc['ajaxSettings'],_0x335b81);

},'ajaxPrefilter':_0x4edbcd(_0x1045db),'ajaxTransport':_0x4edbcd(_0x1e61ce),'ajax':function(_0x558b9c,_0x53efef){
function _0x1ab3b8(_0x2cded5,_0x421472,_0x23c109,_0x224502){
var _0x502a02,_0x9d59d2,_0x210507,_0x119e29,_0x4b7246=_0x421472;
if(!_0x382f75){
_0x382f75=!0x0,_0xe5ca88&&_0x5dbc33['clearTimeout'](_0xe5ca88),_0x10eb63=void 0x0,_0x1ee5d6=_0x224502||'',_0x2686d8['readyState']=0x0<_0x2cded5?0x4:0x0,_0x224502=0xc8<=_0x2cded5&&0x12c>_0x2cded5||0x130===_0x2cded5;
if(_0x23c109){
_0x210507=_0x1aaa52;
for(var _0x579b38=_0x2686d8,_0x3a8e8d,_0xf94b3f,_0x4651fd,_0x15b654,_0x4baf73=_0x210507['contents'],_0x46d149=_0x210507['dataTypes'];
'*'===_0x46d149[0x0];
)_0x46d149['shift'](),void 0x0===_0x3a8e8d&&(_0x3a8e8d=_0x210507['mimeType']||_0x579b38['getResponseHeader']('Content-Type'));
if(_0x3a8e8d){
for(_0xf94b3f in _0x4baf73)if(_0x4baf73[_0xf94b3f]&&_0x4baf73[_0xf94b3f]['test'](_0x3a8e8d)){
_0x46d149['unshift'](_0xf94b3f);
break;

}
}if(_0x46d149[0x0]in _0x23c109)_0x4651fd=_0x46d149[0x0];
else{
for(_0xf94b3f in _0x23c109){
if(!_0x46d149[0x0]||_0x210507['converters'][_0xf94b3f+'\x20'+_0x46d149[0x0]]){
_0x4651fd=_0xf94b3f;
break;

}_0x15b654||(_0x15b654=_0xf94b3f);

}_0x4651fd=_0x4651fd||_0x15b654;

}_0x210507=_0x23c109=_0x4651fd?(_0x4651fd!==_0x46d149[0x0]&&_0x46d149['unshift'](_0x4651fd),_0x23c109[_0x4651fd]):void 0x0;

}var _0x98bb9a;
_0x43679c:{
_0x23c109=_0x1aaa52,_0x3a8e8d=_0x210507,_0xf94b3f=_0x2686d8,_0x4651fd=_0x224502;
var _0x3b0bd9,_0x10d92c,_0x265fbb;
_0x210507={

},_0x579b38=_0x23c109['dataTypes']['slice']();
if(_0x579b38[0x1]){
for(_0x3b0bd9 in _0x23c109['converters'])_0x210507[_0x3b0bd9['toLowerCase']()]=_0x23c109['converters'][_0x3b0bd9];

}for(_0x15b654=_0x579b38['shift']();
_0x15b654;
)if(_0x23c109['responseFields'][_0x15b654]&&(_0xf94b3f[_0x23c109['responseFields'][_0x15b654]]=_0x3a8e8d),!_0x265fbb&&_0x4651fd&&_0x23c109['dataFilter']&&(_0x3a8e8d=_0x23c109['dataFilter'](_0x3a8e8d,_0x23c109['dataType'])),_0x265fbb=_0x15b654,_0x15b654=_0x579b38['shift']()){
if('*'===_0x15b654)_0x15b654=_0x265fbb;
else{
if('*'!==_0x265fbb&&_0x265fbb!==_0x15b654){
if(_0x3b0bd9=_0x210507[_0x265fbb+'\x20'+_0x15b654]||_0x210507['*\x20'+_0x15b654],!_0x3b0bd9){
for(_0x98bb9a in _0x210507)if(_0x10d92c=_0x98bb9a['split']('\x20'),_0x10d92c[0x1]===_0x15b654&&(_0x3b0bd9=_0x210507[_0x265fbb+'\x20'+_0x10d92c[0x0]]||_0x210507['*\x20'+_0x10d92c[0x0]])){
!0x0===_0x3b0bd9?_0x3b0bd9=_0x210507[_0x98bb9a]:!0x0!==_0x210507[_0x98bb9a]&&(_0x15b654=_0x10d92c[0x0],_0x579b38['unshift'](_0x10d92c[0x1]));
break;

}
}if(!0x0!==_0x3b0bd9){
if(_0x3b0bd9&&_0x23c109['throws'])_0x3a8e8d=_0x3b0bd9(_0x3a8e8d);
else try{
_0x3a8e8d=_0x3b0bd9(_0x3a8e8d);

}catch(_0x1a1700){
_0x98bb9a={
'state':'parsererror','error':_0x3b0bd9?_0x1a1700:'No\x20conversion\x20from\x20'+_0x265fbb+'\x20to\x20'+_0x15b654
};
break _0x43679c;

}
}
}
}
}_0x98bb9a={
'state':'success','data':_0x3a8e8d
};

}_0x210507=_0x98bb9a,_0x224502?(_0x1aaa52['ifModified']&&(_0x119e29=_0x2686d8['getResponseHeader']('Last-Modified'),_0x119e29&&(_0x145ebc['lastModified'][_0x33e340]=_0x119e29),_0x119e29=_0x2686d8['getResponseHeader']('etag'),_0x119e29&&(_0x145ebc['etag'][_0x33e340]=_0x119e29)),0xcc===_0x2cded5||'HEAD'===_0x1aaa52['type']?_0x4b7246='nocontent':0x130===_0x2cded5?_0x4b7246='notmodified':(_0x4b7246=_0x210507['state'],_0x502a02=_0x210507['data'],_0x9d59d2=_0x210507['error'],_0x224502=!_0x9d59d2)):(_0x9d59d2=_0x4b7246,!_0x2cded5&&_0x4b7246||(_0x4b7246='error',0x0>_0x2cded5&&(_0x2cded5=0x0))),_0x2686d8['status']=_0x2cded5,_0x2686d8['statusText']=(_0x421472||_0x4b7246)+'',_0x224502?_0x2b55c3['resolveWith'](_0x291cce,[_0x502a02,_0x4b7246,_0x2686d8]):_0x2b55c3['rejectWith'](_0x291cce,[_0x2686d8,_0x4b7246,_0x9d59d2]),_0x2686d8['statusCode'](_0x4fa5be),_0x4fa5be=void 0x0,_0x5b39bf&&_0x36131d['trigger'](_0x224502?'ajaxSuccess':'ajaxError',[_0x2686d8,_0x1aaa52,_0x224502?_0x502a02:_0x9d59d2]),_0x102221['fireWith'](_0x291cce,[_0x2686d8,_0x4b7246]),_0x5b39bf&&(_0x36131d['trigger']('ajaxComplete',[_0x2686d8,_0x1aaa52]),--_0x145ebc['active']||_0x145ebc['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x558b9c&&(_0x53efef=_0x558b9c,_0x558b9c=void 0x0),_0x53efef=_0x53efef||{

};
var _0x10eb63,_0x33e340,_0x1ee5d6,_0x2efd91,_0xe5ca88,_0x3ba473,_0x382f75,_0x5b39bf,_0xe48bc7,_0x39a792,_0x1aaa52=_0x145ebc['ajaxSetup']({

},_0x53efef),_0x291cce=_0x1aaa52['context']||_0x1aaa52,_0x36131d=_0x1aaa52['context']&&(_0x291cce['nodeType']||_0x291cce['jquery'])?_0x145ebc(_0x291cce):_0x145ebc['event'],_0x2b55c3=_0x145ebc['Deferred'](),_0x102221=_0x145ebc['Callbacks']('once\x20memory'),_0x4fa5be=_0x1aaa52['statusCode']||{

},_0x4380c3={

},_0x590582={

},_0xfbbaf1='canceled',_0x2686d8={
'readyState':0x0,'getResponseHeader':function(_0x478ff5){
var _0x179fb4;
if(_0x382f75){
if(!_0x2efd91){
for(_0x2efd91={

};
_0x179fb4=_0x504aca['exec'](_0x1ee5d6);
)_0x2efd91[_0x179fb4[0x1]['toLowerCase']()]=_0x179fb4[0x2];

}_0x179fb4=_0x2efd91[_0x478ff5['toLowerCase']()];

}return null==_0x179fb4?null:_0x179fb4;

},'getAllResponseHeaders':function(){
return _0x382f75?_0x1ee5d6:null;

},'setRequestHeader':function(_0x3d9bf3,_0x1982c1){
return null==_0x382f75&&(_0x3d9bf3=_0x590582[_0x3d9bf3['toLowerCase']()]=_0x590582[_0x3d9bf3['toLowerCase']()]||_0x3d9bf3,_0x4380c3[_0x3d9bf3]=_0x1982c1),this;

},'overrideMimeType':function(_0x206cdd){
return null==_0x382f75&&(_0x1aaa52['mimeType']=_0x206cdd),this;

},'statusCode':function(_0x1d7d7e){
var _0x15e0a3;
if(_0x1d7d7e){
if(_0x382f75)_0x2686d8['always'](_0x1d7d7e[_0x2686d8['status']]);
else{
for(_0x15e0a3 in _0x1d7d7e)_0x4fa5be[_0x15e0a3]=[_0x4fa5be[_0x15e0a3],_0x1d7d7e[_0x15e0a3]];

}
}return this;

},'abort':function(_0x3c7e49){
return _0x3c7e49=_0x3c7e49||_0xfbbaf1,(_0x10eb63&&_0x10eb63['abort'](_0x3c7e49),_0x1ab3b8(0x0,_0x3c7e49),this);

}
};
if(_0x2b55c3['promise'](_0x2686d8),_0x1aaa52['url']=((_0x558b9c||_0x1aaa52['url']||_0x52c2ab['href'])+'')['replace'](_0x3c94e3,_0x52c2ab['protocol']+'//'),_0x1aaa52['type']=_0x53efef['method']||_0x53efef['type']||_0x1aaa52['method']||_0x1aaa52['type'],_0x1aaa52['dataTypes']=(_0x1aaa52['dataType']||'*')['toLowerCase']()['match'](_0x585b2b)||[''],null==_0x1aaa52['crossDomain']){
_0x3ba473=_0x392922['createElement']('a');
try{
_0x3ba473['href']=_0x1aaa52['url'],_0x3ba473['href']=_0x3ba473['href'],_0x1aaa52['crossDomain']=_0x47ffb0['protocol']+'//'+_0x47ffb0['host']!=_0x3ba473['protocol']+'//'+_0x3ba473['host'];

}catch(_0x403af0){
_0x1aaa52['crossDomain']=!0x0;

}
}if(_0x1aaa52['data']&&_0x1aaa52['processData']&&'string'!=typeof _0x1aaa52['data']&&(_0x1aaa52['data']=_0x145ebc['param'](_0x1aaa52['data'],_0x1aaa52['traditional'])),_0x8c0311(_0x1045db,_0x1aaa52,_0x53efef,_0x2686d8),_0x382f75)return _0x2686d8;
(_0x5b39bf=_0x145ebc['event']&&_0x1aaa52['global'])&&0x0===_0x145ebc['active']++&&_0x145ebc['event']['trigger']('ajaxStart'),_0x1aaa52['type']=_0x1aaa52['type']['toUpperCase'](),_0x1aaa52['hasContent']=!_0x26db7b['test'](_0x1aaa52['type']),_0x33e340=_0x1aaa52['url']['replace'](_0x5c57ca,''),_0x1aaa52['hasContent']?_0x1aaa52['data']&&_0x1aaa52['processData']&&0x0===(_0x1aaa52['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1aaa52['data']=_0x1aaa52['data']['replace'](_0x1b986c,'+')):(_0x39a792=_0x1aaa52['url']['slice'](_0x33e340['length']),_0x1aaa52['data']&&(_0x33e340+=(_0x52d95c['test'](_0x33e340)?'&':'?')+_0x1aaa52['data'],delete _0x1aaa52['data']),!0x1===_0x1aaa52['cache']&&(_0x33e340=_0x33e340['replace'](_0x36508e,'$1'),_0x39a792=(_0x52d95c['test'](_0x33e340)?'&':'?')+'_='+_0x390a6b++ +_0x39a792),_0x1aaa52['url']=_0x33e340+_0x39a792),_0x1aaa52['ifModified']&&(_0x145ebc['lastModified'][_0x33e340]&&_0x2686d8['setRequestHeader']('If-Modified-Since',_0x145ebc['lastModified'][_0x33e340]),_0x145ebc['etag'][_0x33e340]&&_0x2686d8['setRequestHeader']('If-None-Match',_0x145ebc['etag'][_0x33e340])),(_0x1aaa52['data']&&_0x1aaa52['hasContent']&&!0x1!==_0x1aaa52['contentType']||_0x53efef['contentType'])&&_0x2686d8['setRequestHeader']('Content-Type',_0x1aaa52['contentType']),_0x2686d8['setRequestHeader']('Accept',_0x1aaa52['dataTypes'][0x0]&&_0x1aaa52['accepts'][_0x1aaa52['dataTypes'][0x0]]?_0x1aaa52['accepts'][_0x1aaa52['dataTypes'][0x0]]+('*'!==_0x1aaa52['dataTypes'][0x0]?',\x20'+_0x596ad5+';
\x20q=0.01':''):_0x1aaa52['accepts']['*']);
for(_0xe48bc7 in _0x1aaa52['headers'])_0x2686d8['setRequestHeader'](_0xe48bc7,_0x1aaa52['headers'][_0xe48bc7]);
if(_0x1aaa52['beforeSend']&&(!0x1===_0x1aaa52['beforeSend']['call'](_0x291cce,_0x2686d8,_0x1aaa52)||_0x382f75))return _0x2686d8['abort']();
if(_0xfbbaf1='abort',_0x102221['add'](_0x1aaa52['complete']),_0x2686d8['done'](_0x1aaa52['success']),_0x2686d8['fail'](_0x1aaa52['error']),_0x10eb63=_0x8c0311(_0x1e61ce,_0x1aaa52,_0x53efef,_0x2686d8)){
if(_0x2686d8['readyState']=0x1,_0x5b39bf&&_0x36131d['trigger']('ajaxSend',[_0x2686d8,_0x1aaa52]),_0x382f75)return _0x2686d8;
_0x1aaa52['async']&&0x0<_0x1aaa52['timeout']&&(_0xe5ca88=_0x5dbc33['setTimeout'](function(){
_0x2686d8['abort']('timeout');

},_0x1aaa52['timeout']));
try{
_0x382f75=!0x1,_0x10eb63['send'](_0x4380c3,_0x1ab3b8);

}catch(_0xb74bf6){
if(_0x382f75)throw _0xb74bf6;
_0x1ab3b8(-0x1,_0xb74bf6);

}
}else _0x1ab3b8(-0x1,'No\x20Transport');
return _0x2686d8;

},'getJSON':function(_0x5d5bae,_0x2408e5,_0x3e9dfe){
return _0x145ebc['get'](_0x5d5bae,_0x2408e5,_0x3e9dfe,'json');

},'getScript':function(_0x289958,_0x1d2b90){
return _0x145ebc['get'](_0x289958,void 0x0,_0x1d2b90,'script');

}
}),_0x145ebc['each'](['get','post'],function(_0x14f8ff,_0x593203){
_0x145ebc[_0x593203]=function(_0x2cfb15,_0x3a8239,_0x84ff71,_0x915b1d){
return _0x145ebc['isFunction'](_0x3a8239)&&(_0x915b1d=_0x915b1d||_0x84ff71,_0x84ff71=_0x3a8239,_0x3a8239=void 0x0),_0x145ebc['ajax'](_0x145ebc['extend']({
'url':_0x2cfb15,'type':_0x593203,'dataType':_0x915b1d,'data':_0x3a8239,'success':_0x84ff71
},_0x145ebc['isPlainObject'](_0x2cfb15)&&_0x2cfb15));

};

}),_0x145ebc['_evalUrl']=function(_0x57607e){
return _0x145ebc['ajax']({
'url':_0x57607e,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x145ebc['fn']['extend']({
'wrapAll':function(_0x1e23cb){
var _0x7afce8;
return this[0x0]&&(_0x145ebc['isFunction'](_0x1e23cb)&&(_0x1e23cb=_0x1e23cb['call'](this[0x0])),_0x7afce8=_0x145ebc(_0x1e23cb,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x7afce8['insertBefore'](this[0x0]),_0x7afce8['map'](function(){
for(var _0x271262=this;
_0x271262['firstElementChild'];
)_0x271262=_0x271262['firstElementChild'];
return _0x271262;

})['append'](this)),this;

},'wrapInner':function(_0x142d1b){
return _0x145ebc['isFunction'](_0x142d1b)?this['each'](function(_0x33dc73){
_0x145ebc(this)['wrapInner'](_0x142d1b['call'](this,_0x33dc73));

}):this['each'](function(){
var _0x4de2df=_0x145ebc(this),_0x2c9a2d=_0x4de2df['contents']();
_0x2c9a2d['length']?_0x2c9a2d['wrapAll'](_0x142d1b):_0x4de2df['append'](_0x142d1b);

});

},'wrap':function(_0x40511b){
var _0x45a60b=_0x145ebc['isFunction'](_0x40511b);
return this['each'](function(_0x5d82ac){
_0x145ebc(this)['wrapAll'](_0x45a60b?_0x40511b['call'](this,_0x5d82ac):_0x40511b);

});

},'unwrap':function(_0xd40d50){
return this['parent'](_0xd40d50)['not']('body')['each'](function(){
_0x145ebc(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x145ebc['expr']['pseudos']['hidden']=function(_0x360b63){
return!_0x145ebc['expr']['pseudos']['visible'](_0x360b63);

},_0x145ebc['expr']['pseudos']['visible']=function(_0x210ae1){
return!(!_0x210ae1['offsetWidth']&&!_0x210ae1['offsetHeight']&&!_0x210ae1['getClientRects']()['length']);

},_0x145ebc['ajaxSettings']['xhr']=function(){
try{
return new _0x5dbc33['XMLHttpRequest']();

}catch(_0x46da22){

}
};
var _0x230448={
'0':0xc8,0x4c7:0xcc
},_0x422fcf=_0x145ebc['ajaxSettings']['xhr']();
_0x29fc14['cors']=!!_0x422fcf&&'withCredentials'in _0x422fcf,_0x29fc14['ajax']=_0x422fcf=!!_0x422fcf,_0x145ebc['ajaxTransport'](function(_0x407e10){
var _0x2ef744,_0xf2991e;
if(_0x29fc14['cors']||_0x422fcf&&!_0x407e10['crossDomain'])return{
'send':function(_0x24c3a1,_0x1e6566){
var _0x5f45d3,_0x138ce6=_0x407e10['xhr']();
if(_0x138ce6['open'](_0x407e10['type'],_0x407e10['url'],_0x407e10['async'],_0x407e10['username'],_0x407e10['password']),_0x407e10['xhrFields']){
for(_0x5f45d3 in _0x407e10['xhrFields'])_0x138ce6[_0x5f45d3]=_0x407e10['xhrFields'][_0x5f45d3];

}_0x407e10['mimeType']&&_0x138ce6['overrideMimeType']&&_0x138ce6['overrideMimeType'](_0x407e10['mimeType']),_0x407e10['crossDomain']||_0x24c3a1['X-Requested-With']||(_0x24c3a1['X-Requested-With']='XMLHttpRequest');
for(_0x5f45d3 in _0x24c3a1)_0x138ce6['setRequestHeader'](_0x5f45d3,_0x24c3a1[_0x5f45d3]);
_0x2ef744=function(_0x27de07){
return function(){
_0x2ef744&&(_0x2ef744=_0xf2991e=_0x138ce6['onload']=_0x138ce6['onerror']=_0x138ce6['onabort']=_0x138ce6['onreadystatechange']=null,'abort'===_0x27de07?_0x138ce6['abort']():'error'===_0x27de07?'number'!=typeof _0x138ce6['status']?_0x1e6566(0x0,'error'):_0x1e6566(_0x138ce6['status'],_0x138ce6['statusText']):_0x1e6566(_0x230448[_0x138ce6['status']]||_0x138ce6['status'],_0x138ce6['statusText'],'text'!==(_0x138ce6['responseType']||'text')||'string'!=typeof _0x138ce6['responseText']?{
'binary':_0x138ce6['response']
}:{
'text':_0x138ce6['responseText']
},_0x138ce6['getAllResponseHeaders']()));

};

},_0x138ce6['onload']=_0x2ef744(),_0xf2991e=_0x138ce6['onerror']=_0x2ef744('error'),void 0x0!==_0x138ce6['onabort']?_0x138ce6['onabort']=_0xf2991e:_0x138ce6['onreadystatechange']=function(){
0x4===_0x138ce6['readyState']&&_0x5dbc33['setTimeout'](function(){
_0x2ef744&&_0xf2991e();

});

},_0x2ef744=_0x2ef744('abort');
try{
_0x138ce6['send'](_0x407e10['hasContent']&&_0x407e10['data']||null);

}catch(_0x1c59bc){
if(_0x2ef744)throw _0x1c59bc;

}
},'abort':function(){
_0x2ef744&&_0x2ef744();

}
};

}),_0x145ebc['ajaxPrefilter'](function(_0x2f052d){
_0x2f052d['crossDomain']&&(_0x2f052d['contents']['script']=!0x1);

}),_0x145ebc['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x4a5026){
return _0x145ebc['globalEval'](_0x4a5026),_0x4a5026;

}
}
}),_0x145ebc['ajaxPrefilter']('script',function(_0x1eab8c){
void 0x0===_0x1eab8c['cache']&&(_0x1eab8c['cache']=!0x1),_0x1eab8c['crossDomain']&&(_0x1eab8c['type']='GET');

}),_0x145ebc['ajaxTransport']('script',function(_0x42d119){
if(_0x42d119['crossDomain']){
var _0x191c37,_0x93424d;
return{
'send':function(_0x59542b,_0x4d9b98){
_0x191c37=_0x145ebc('<script>')['prop']({
'charset':_0x42d119['scriptCharset'],'src':_0x42d119['url']
})['on']('load\x20error',_0x93424d=function(_0x20d241){
_0x191c37['remove'](),_0x93424d=null,_0x20d241&&_0x4d9b98('error'===_0x20d241['type']?0x194:0xc8,_0x20d241['type']);

}),_0x392922['head']['appendChild'](_0x191c37[0x0]);

},'abort':function(){
_0x93424d&&_0x93424d();

}
};

}
});
var _0xb9716e=[],_0x3ca78f=/(=)\?(?=&|$)|\?\?/;
_0x145ebc['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x5a2467=_0xb9716e['pop']()||_0x145ebc['expando']+'_'+_0x390a6b++;
return this[_0x5a2467]=!0x0,_0x5a2467;

}
}),_0x145ebc['ajaxPrefilter']('json\x20jsonp',function(_0x5ab951,_0x2953f9,_0x1e386b){
var _0x15ff10,_0x254165,_0x1a6db7,_0x5d910a=!0x1!==_0x5ab951['jsonp']&&(_0x3ca78f['test'](_0x5ab951['url'])?'url':'string'==typeof _0x5ab951['data']&&0x0===(_0x5ab951['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x3ca78f['test'](_0x5ab951['data'])&&'data');
if(_0x5d910a||'jsonp'===_0x5ab951['dataTypes'][0x0])return _0x15ff10=_0x5ab951['jsonpCallback']=_0x145ebc['isFunction'](_0x5ab951['jsonpCallback'])?_0x5ab951['jsonpCallback']():_0x5ab951['jsonpCallback'],_0x5d910a?_0x5ab951[_0x5d910a]=_0x5ab951[_0x5d910a]['replace'](_0x3ca78f,'$1'+_0x15ff10):!0x1!==_0x5ab951['jsonp']&&(_0x5ab951['url']+=(_0x52d95c['test'](_0x5ab951['url'])?'&':'?')+_0x5ab951['jsonp']+'='+_0x15ff10),_0x5ab951['converters']['script\x20json']=function(){
return _0x1a6db7||_0x145ebc['error'](_0x15ff10+'\x20was\x20not\x20called'),_0x1a6db7[0x0];

},_0x5ab951['dataTypes'][0x0]='json',_0x254165=_0x5dbc33[_0x15ff10],_0x5dbc33[_0x15ff10]=function(){
_0x1a6db7=arguments;

},_0x1e386b['always'](function(){
void 0x0===_0x254165?_0x145ebc(_0x5dbc33)['removeProp'](_0x15ff10):_0x5dbc33[_0x15ff10]=_0x254165,_0x5ab951[_0x15ff10]&&(_0x5ab951['jsonpCallback']=_0x2953f9['jsonpCallback'],_0xb9716e['push'](_0x15ff10)),_0x1a6db7&&_0x145ebc['isFunction'](_0x254165)&&_0x254165(_0x1a6db7[0x0]),_0x1a6db7=_0x254165=void 0x0;

}),'script';

});
var _0x305911=_0x29fc14,_0x5b73d0,_0x2223c9=_0x392922['implementation']['createHTMLDocument']('')['body'];
_0x5b73d0=(_0x2223c9['innerHTML']='<form></form><form></form>',0x2===_0x2223c9['childNodes']['length']),_0x305911['createHTMLDocument']=_0x5b73d0,_0x145ebc['parseHTML']=function(_0xe454e9,_0x1d90e8,_0x4b3e11){
if('string'!=typeof _0xe454e9)return[];
'boolean'==typeof _0x1d90e8&&(_0x4b3e11=_0x1d90e8,_0x1d90e8=!0x1);
var _0x149403,_0x5dd087,_0x1810fa;
return _0x1d90e8||(_0x29fc14['createHTMLDocument']?(_0x1d90e8=_0x392922['implementation']['createHTMLDocument'](''),_0x149403=_0x1d90e8['createElement']('base'),_0x149403['href']=_0x392922['location']['href'],_0x1d90e8['head']['appendChild'](_0x149403)):_0x1d90e8=_0x392922),_0x5dd087=_0x3abce2['exec'](_0xe454e9),_0x1810fa=!_0x4b3e11&&[],_0x5dd087?[_0x1d90e8['createElement'](_0x5dd087[0x1])]:(_0x5dd087=_0x47507b([_0xe454e9],_0x1d90e8,_0x1810fa),_0x1810fa&&_0x1810fa['length']&&_0x145ebc(_0x1810fa)['remove'](),_0x145ebc['merge']([],_0x5dd087['childNodes']));

},_0x145ebc['fn']['load']=function(_0x53ea3f,_0x1e0047,_0x42781e){
var _0x30d6bb,_0xfaf3fe,_0x382c44,_0x57959a=this,_0x4af08f=_0x53ea3f['indexOf']('\x20');
return-0x1<_0x4af08f&&(_0x30d6bb=_0x1c617a(_0x53ea3f['slice'](_0x4af08f)),_0x53ea3f=_0x53ea3f['slice'](0x0,_0x4af08f)),_0x145ebc['isFunction'](_0x1e0047)?(_0x42781e=_0x1e0047,_0x1e0047=void 0x0):_0x1e0047&&'object'==typeof _0x1e0047&&(_0xfaf3fe='POST'),0x0<_0x57959a['length']&&_0x145ebc['ajax']({
'url':_0x53ea3f,'type':_0xfaf3fe||'GET','dataType':'html','data':_0x1e0047
})['done'](function(_0x3b7336){
_0x382c44=arguments,_0x57959a['html'](_0x30d6bb?_0x145ebc('<div>')['append'](_0x145ebc['parseHTML'](_0x3b7336))['find'](_0x30d6bb):_0x3b7336);

})['always'](_0x42781e&&function(_0x1d01e5,_0x167e6d){
_0x57959a['each'](function(){
_0x42781e['apply'](this,_0x382c44||[_0x1d01e5['responseText'],_0x167e6d,_0x1d01e5]);

});

}),this;

},_0x145ebc['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5c3b72,_0x2e57d1){
_0x145ebc['fn'][_0x2e57d1]=function(_0x14a664){
return this['on'](_0x2e57d1,_0x14a664);

};

}),_0x145ebc['expr']['pseudos']['animated']=function(_0x179961){
return _0x145ebc['grep'](_0x145ebc['timers'],function(_0x494708){
return _0x179961===_0x494708['elem'];

})['length'];

},_0x145ebc['offset']={
'setOffset':function(_0x3d1a44,_0x691e27,_0x331589){
var _0x498712,_0x190aae,_0x1dbb7e,_0x6d3106,_0x1f6758,_0x2e568c,_0x9c3707=_0x145ebc['css'](_0x3d1a44,'position'),_0x25431a=_0x145ebc(_0x3d1a44),_0xca9b38={

};
'static'===_0x9c3707&&(_0x3d1a44['style']['position']='relative'),_0x1f6758=_0x25431a['offset'](),_0x1dbb7e=_0x145ebc['css'](_0x3d1a44,'top'),_0x2e568c=_0x145ebc['css'](_0x3d1a44,'left'),('absolute'===_0x9c3707||'fixed'===_0x9c3707)&&-0x1<(_0x1dbb7e+_0x2e568c)['indexOf']('auto')?(_0x498712=_0x25431a['position'](),_0x6d3106=_0x498712['top'],_0x190aae=_0x498712['left']):(_0x6d3106=parseFloat(_0x1dbb7e)||0x0,_0x190aae=parseFloat(_0x2e568c)||0x0),_0x145ebc['isFunction'](_0x691e27)&&(_0x691e27=_0x691e27['call'](_0x3d1a44,_0x331589,_0x145ebc['extend']({

},_0x1f6758))),null!=_0x691e27['top']&&(_0xca9b38['top']=_0x691e27['top']-_0x1f6758['top']+_0x6d3106),null!=_0x691e27['left']&&(_0xca9b38['left']=_0x691e27['left']-_0x1f6758['left']+_0x190aae),'using'in _0x691e27?_0x691e27['using']['call'](_0x3d1a44,_0xca9b38):_0x25431a['css'](_0xca9b38);

}
},_0x145ebc['fn']['extend']({
'offset':function(_0x21a169){
if(arguments['length'])return void 0x0===_0x21a169?this:this['each'](function(_0xfe48f8){
_0x145ebc['offset']['setOffset'](this,_0x21a169,_0xfe48f8);

});
var _0x69dd61,_0x30ad3d,_0x12f8f7,_0x159cc6,_0xcf15a7=this[0x0];
if(_0xcf15a7)return _0xcf15a7['getClientRects']()['length']?(_0x12f8f7=_0xcf15a7['getBoundingClientRect'](),_0x69dd61=_0xcf15a7['ownerDocument'],_0x30ad3d=_0x69dd61['documentElement'],_0x159cc6=_0x69dd61['defaultView'],{
'top':_0x12f8f7['top']+_0x159cc6['pageYOffset']-_0x30ad3d['clientTop'],'left':_0x12f8f7['left']+_0x159cc6['pageXOffset']-_0x30ad3d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3b78d2,_0x58a9f0,_0x2a5ee0=this[0x0],_0x415962={
'top':0x0,'left':0x0
};
return'fixed'===_0x145ebc['css'](_0x2a5ee0,'position')?_0x58a9f0=_0x2a5ee0['getBoundingClientRect']():(_0x3b78d2=this['offsetParent'](),_0x58a9f0=this['offset'](),_0x5399c5(_0x3b78d2[0x0],'html')||(_0x415962=_0x3b78d2['offset']()),_0x415962={
'top':_0x415962['top']+_0x145ebc['css'](_0x3b78d2[0x0],'borderTopWidth',!0x0),'left':_0x415962['left']+_0x145ebc['css'](_0x3b78d2[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x58a9f0['top']-_0x415962['top']-_0x145ebc['css'](_0x2a5ee0,'marginTop',!0x0),'left':_0x58a9f0['left']-_0x415962['left']-_0x145ebc['css'](_0x2a5ee0,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2e9d25=this['offsetParent'];
_0x2e9d25&&'static'===_0x145ebc['css'](_0x2e9d25,'position');
)_0x2e9d25=_0x2e9d25['offsetParent'];
return _0x2e9d25||_0xccdab0;

});

}
}),_0x145ebc['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x100403,_0x37b145){
var _0x487038='pageYOffset'===_0x37b145;
_0x145ebc['fn'][_0x100403]=function(_0xc8b13f){
return _0x154a67(this,function(_0x368e1b,_0x1e4aeb,_0x291894){
var _0x5f5bae;
return _0x145ebc['isWindow'](_0x368e1b)?_0x5f5bae=_0x368e1b:0x9===_0x368e1b['nodeType']&&(_0x5f5bae=_0x368e1b['defaultView']),void 0x0===_0x291894?_0x5f5bae?_0x5f5bae[_0x37b145]:_0x368e1b[_0x1e4aeb]:void(_0x5f5bae?_0x5f5bae['scrollTo'](_0x487038?_0x5f5bae['pageXOffset']:_0x291894,_0x487038?_0x291894:_0x5f5bae['pageYOffset']):_0x368e1b[_0x1e4aeb]=_0x291894);

},_0x100403,_0xc8b13f,arguments['length']);

};

}),_0x145ebc['each'](['top','left'],function(_0x275622,_0x340e36){
_0x145ebc['cssHooks'][_0x340e36]=_0x4987e5(_0x29fc14['pixelPosition'],function(_0xc46eb7,_0x203f25){
if(_0x203f25)return _0x203f25=_0xd04a51(_0xc46eb7,_0x340e36),_0x3e2037['test'](_0x203f25)?_0x145ebc(_0xc46eb7)['position']()[_0x340e36]+'px':_0x203f25;

});

}),_0x145ebc['each']({
'Height':'height','Width':'width'
},function(_0xb495ed,_0x463f91){
_0x145ebc['each']({
'padding':'inner'+_0xb495ed,'content':_0x463f91,'':'outer'+_0xb495ed
},function(_0x18453b,_0x1975b5){
_0x145ebc['fn'][_0x1975b5]=function(_0x2ec546,_0x28ca39){
var _0x444ae7=arguments['length']&&(_0x18453b||'boolean'!=typeof _0x2ec546),_0x519840=_0x18453b||(!0x0===_0x2ec546||!0x0===_0x28ca39?'margin':'border');
return _0x154a67(this,function(_0x3462cd,_0x203cc5,_0x564ac2){
var _0x5c0236;
return _0x145ebc['isWindow'](_0x3462cd)?0x0===_0x1975b5['indexOf']('outer')?_0x3462cd['inner'+_0xb495ed]:_0x3462cd['document']['documentElement']['client'+_0xb495ed]:0x9===_0x3462cd['nodeType']?(_0x5c0236=_0x3462cd['documentElement'],Math['max'](_0x3462cd['body']['scroll'+_0xb495ed],_0x5c0236['scroll'+_0xb495ed],_0x3462cd['body']['offset'+_0xb495ed],_0x5c0236['offset'+_0xb495ed],_0x5c0236['client'+_0xb495ed])):void 0x0===_0x564ac2?_0x145ebc['css'](_0x3462cd,_0x203cc5,_0x519840):_0x145ebc['style'](_0x3462cd,_0x203cc5,_0x564ac2,_0x519840);

},_0x463f91,_0x444ae7?_0x2ec546:void 0x0,_0x444ae7);

};

});

}),_0x145ebc['fn']['extend']({
'bind':function(_0x57cc0c,_0x29db01,_0x1e11ad){
return this['on'](_0x57cc0c,null,_0x29db01,_0x1e11ad);

},'unbind':function(_0xf7aa12,_0x31fff1){
return this['off'](_0xf7aa12,null,_0x31fff1);

},'delegate':function(_0x2e1e65,_0x511e84,_0x552e18,_0x4d0dc9){
return this['on'](_0x511e84,_0x2e1e65,_0x552e18,_0x4d0dc9);

},'undelegate':function(_0x16247d,_0x5cc9ce,_0x32f468){
return 0x1===arguments['length']?this['off'](_0x16247d,'**'):this['off'](_0x5cc9ce,_0x16247d||'**',_0x32f468);

}
}),_0x145ebc['holdReady']=function(_0x195298){
_0x195298?_0x145ebc['readyWait']++:_0x145ebc['ready'](!0x0);

},_0x145ebc['isArray']=Array['isArray'],_0x145ebc['parseJSON']=JSON['parse'],_0x145ebc['nodeName']=_0x5399c5,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x145ebc;

});
var _0x5f0372=_0x5dbc33['jQuery'],_0x503747=_0x5dbc33['$'];
return _0x145ebc['noConflict']=function(_0x483134){
return _0x5dbc33['$']===_0x145ebc&&(_0x5dbc33['$']=_0x503747),_0x483134&&_0x5dbc33['jQuery']===_0x145ebc&&(_0x5dbc33['jQuery']=_0x5f0372),_0x145ebc;

},_0x55d6d4||(_0x5dbc33['jQuery']=_0x5dbc33['$']=_0x145ebc),_0x145ebc;

});
function getInternetExplorerVersion(){
var _0x41e14b=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x41e14b=parseFloat(RegExp['$1'])),_0x41e14b;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x18e992){
for(var _0x3830b6=window['location']['search']['substring'](0x1)['split']('&'),_0x372b48=0x0;
_0x372b48<_0x3830b6['length'];
_0x372b48++){
var _0x38af1b=_0x3830b6[_0x372b48]['match'](/([^=]+?)=(.+)/);
if(_0x38af1b&&decodeURIComponent(_0x38af1b[0x1])==_0x18e992)return decodeURIComponent(_0x38af1b[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x58000e,_0x10cbc2){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x10cbc2||null,this['settings']={

};
for(var _0x36276a in this['defaults'])this['settings'][_0x36276a]=this['defaults'][_0x36276a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x58000e)){
for(var _0x390a26 in _0x58000e)this['settings'][_0x390a26]=_0x58000e[_0x390a26];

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
var _0x210db4=this,_0x175ee4=this['settings'],_0x15a65f={

},_0x126673;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x15a65f=jukebox['Manager']['features']);
if(!0x0===_0x15a65f['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x3770b0=function(_0xb7d72e){
_0x210db4['__addToManager'](_0xb7d72e);

};
this['context']['addEventListener']('canplaythrough',_0x3770b0,!0x0),window['setTimeout'](function(){
_0x210db4['context']['removeEventListener']('canplaythrough',_0x3770b0,!0x0),_0x3770b0('timeout');

},_0x175ee4['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x126673 in this['HTML5API'])this[_0x126673]=this['HTML5API'][_0x126673];
0x1<_0x15a65f['channels']?!0x0===_0x175ee4['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x175ee4['spritemap'][_0x175ee4['autoplay']]&&this['play'](_0x175ee4['autoplay']):0x1===_0x15a65f['channels']&&void 0x0!==_0x175ee4['spritemap'][_0x175ee4['autoplay']]&&(this['backgroundMusic']=_0x175ee4['spritemap'][_0x175ee4['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x175ee4['autoplay'])),0x1==_0x15a65f['channels']&&!0x0!==_0x175ee4['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x210db4['isPlaying']&&(_0x210db4['pause'](),_0x210db4['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x210db4['__wasAutoPaused']&&(_0x210db4['resume'](),delete _0x210db4['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x15a65f['flashaudio']){
for(_0x126673 in this['FLASHAPI'])this[_0x126673]=this['FLASHAPI'][_0x126673];
_0x15a65f=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x175ee4['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x15a65f),!0x0===_0x175ee4['autoplay']?this['play'](0x0):_0x175ee4['spritemap'][_0x175ee4['autoplay']]&&this['play'](_0x175ee4['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x268897){
var _0x2df1b6,_0x121b42=this['settings']['flashMediaElement'],_0x39473d,_0x555e59={
'flashvars':_0x268897['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2df1b6=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2df1b6);
var _0x10049e=document['createElement']('object');
_0x10049e['id']='jukebox-flashstream-'+this['id'],_0x10049e['setAttribute']('type','application/x-shockwave-flash'),_0x10049e['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x10049e['setAttribute']('width','0'),_0x10049e['setAttribute']('height','0'),_0x555e59['movie']=_0x121b42+'?x='+(Date['now']?Date['now']():+new Date()),_0x555e59['flashvars']=_0x268897['join']('&amp;
');
for(_0x39473d in _0x555e59)_0x268897=document['createElement']('param'),_0x268897['setAttribute']('name',_0x39473d),_0x268897['setAttribute']('value',_0x555e59[_0x39473d]),_0x10049e['appendChild'](_0x268897);
_0x2df1b6['outerHTML']=_0x10049e['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2df1b6=document['createElement']('embed'),_0x2df1b6['id']='jukebox-flashstream-'+this['id'],_0x2df1b6['setAttribute']('type','application/x-shockwave-flash'),_0x2df1b6['setAttribute']('width','100'),_0x2df1b6['setAttribute']('height','100'),_0x555e59['play']=!0x1,_0x555e59['loop']=!0x1,_0x555e59['src']=_0x121b42+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x39473d in _0x555e59)_0x2df1b6['setAttribute'](_0x39473d,_0x555e59[_0x39473d]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2df1b6),this['context']=_0x2df1b6;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x257c89=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x257c89,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x257c89-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x446f7b,_0x3af29c){
if(null!==this['isPlaying']&&!0x0!==_0x3af29c)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x446f7b,this['id']);
else{
var _0xbaec2=this['settings']['spritemap'],_0x2c6837;
if(void 0x0!==_0xbaec2[_0x446f7b])_0x2c6837=_0xbaec2[_0x446f7b]['start'];
else{
if('number'===typeof _0x446f7b){
_0x2c6837=_0x446f7b;
for(var _0x15faf1 in _0xbaec2)if(_0x2c6837>=_0xbaec2[_0x15faf1]['start']&&_0x2c6837<=_0xbaec2[_0x15faf1]['end']){
_0x446f7b=_0x15faf1;
break;

}
}
}void 0x0!==_0x2c6837&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xbaec2[_0x446f7b])&&(this['isPlaying']=this['settings']['spritemap'][_0x446f7b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2c6837));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x41bd14){
_0x41bd14='number'===typeof _0x41bd14?_0x41bd14:this['__lastPosition'];
if(null!==_0x41bd14)return this['play'](_0x41bd14),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x4aeb6e){
return this['context']['volume']=_0x4aeb6e,0.0001>Math['abs'](this['context']['volume']-_0x4aeb6e)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2728df){
try{
return this['context']['currentTime']=_0x2728df,!0x0;

}catch(_0x38e6db){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x465e91){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x465e91),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1292a4){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1292a4):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x271963){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x4760dd in this['defaults'])this['settings'][_0x4760dd]=this['defaults'][_0x4760dd];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x271963)){
for(var _0x2e0ccb in _0x271963)this['settings'][_0x2e0ccb]=_0x271963[_0x2e0ccb];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x58658e=window['Audio']&&new Audio();
if(_0x58658e&&_0x58658e['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x9d486f=[{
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
}],_0xa77494,_0x5c3c57,_0xcd7a52=0x0,_0x10d88e=_0x9d486f['length'];
_0xcd7a52<_0x10d88e;
_0xcd7a52++)if(_0x5c3c57=_0x9d486f[_0xcd7a52]['e'],_0x9d486f[_0xcd7a52]['m']['length']&&'object'===typeof _0x9d486f[_0xcd7a52]['m']){
for(var _0x4b05ed=0x0,_0x2196b1=_0x9d486f[_0xcd7a52]['m']['length'];
_0x4b05ed<_0x2196b1;
_0x4b05ed++)if(_0xa77494=_0x9d486f[_0xcd7a52]['m'][_0x4b05ed],''!==_0x58658e['canPlayType'](_0xa77494)){
this['codecs'][_0x5c3c57]=_0xa77494;
break;

}else this['codecs'][_0x5c3c57]||(this['codecs'][_0x5c3c57]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x58658e['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x58658e['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x10f2ce){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3b04fa){
return this['__players']&&void 0x0!==this['__players'][_0x3b04fa]?this['__players'][_0x3b04fa]:null;

},'__getClone':function(_0x5bc831,_0x1e01c3){
for(var _0x400665 in this['__clones']){
var _0x1b450c=this['__clones'][_0x400665];
if(null===_0x1b450c['isPlaying']&&_0x1b450c['origin']===_0x5bc831)return _0x1b450c;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1e01c3)){
_0x400665={

};
for(var _0xa7dc47 in _0x1e01c3)_0x400665[_0xa7dc47]=_0x1e01c3[_0xa7dc47];
return _0x400665['autoplay']=!0x1,_0xa7dc47=new jukebox['Player'](_0x400665,_0x5bc831),_0xa7dc47['isClone']=!0x0,_0xa7dc47['wasReady']=!0x1,this['__clones'][_0xa7dc47['id']]=_0xa7dc47;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2a7a6d=this['__queue'][0x0],_0x5a4fee=this['__getPlayerById'](_0x2a7a6d['origin']);
if(null!==_0x5a4fee){
var _0x2192d3=this['__getClone'](_0x2a7a6d['origin'],_0x5a4fee['settings']);
null!==_0x2192d3&&(!0x0===this['features']['volume']&&(_0x5a4fee=this['__players'][_0x2a7a6d['origin']])&&_0x2192d3['setVolume'](_0x5a4fee['getVolume']()),this['add'](_0x2192d3),_0x2192d3['play'](_0x2a7a6d['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x2192d3 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2a7a6d=this['__queue'][0x0],_0x5a4fee=this['__getPlayerById'](_0x2a7a6d['origin']),null!==_0x5a4fee&&_0x5a4fee['play'](_0x2a7a6d['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2a7a6d=this['__players'][_0x2192d3],_0x5a4fee=_0x2a7a6d['getCurrentTime']()||0x0,_0x2a7a6d['isPlaying']&&!0x1===_0x2a7a6d['wasReady']?_0x2a7a6d['wasReady']=_0x2a7a6d['setCurrentTime'](_0x2a7a6d['isPlaying']['start']):_0x2a7a6d['isPlaying']&&!0x0===_0x2a7a6d['wasReady']?_0x5a4fee>_0x2a7a6d['isPlaying']['end']&&(!0x0===_0x2a7a6d['isPlaying']['loop']?_0x2a7a6d['play'](_0x2a7a6d['isPlaying']['start'],!0x0):_0x2a7a6d['stop']()):_0x2a7a6d['isClone']&&null===_0x2a7a6d['isPlaying']?this['remove'](_0x2a7a6d):void 0x0!==_0x2a7a6d['backgroundMusic']&&null===_0x2a7a6d['isPlaying']&&_0x5a4fee>_0x2a7a6d['backgroundMusic']['end']&&_0x2a7a6d['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0xb2d4f3){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0xb2d4f3)&&(_0xb2d4f3=[_0xb2d4f3]);
for(var _0x53971f=0x0,_0x4055b0=_0xb2d4f3['length'];
_0x53971f<_0x4055b0;
_0x53971f++){
var _0x2b6618=_0xb2d4f3[_0x53971f],_0x2d336d=_0x2b6618['match'](/\.([^\.]*)$/)[0x1];
if(_0x2d336d&&this['codecs'][_0x2d336d])return _0x2b6618;

}return null;

},'add':function(_0x19a530){
return _0x19a530 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x19a530['id']]?(this['__playersLength']++,this['__players'][_0x19a530['id']]=_0x19a530,!0x0):!0x1;

},'remove':function(_0x4b9235){
return _0x4b9235 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x4b9235['id']]?(this['__playersLength']--,delete this['__players'][_0x4b9235['id']],!0x0):!0x1;

},'addToQueue':function(_0x3c14d0,_0x34e89d){
return('string'===typeof _0x3c14d0||'number'===typeof _0x3c14d0)&&void 0x0!==this['__players'][_0x34e89d]?(this['__queue']['push']({
'pointer':_0x3c14d0,'origin':_0x34e89d
}),!0x0):!0x1;

}
},(function(){
var _0x5b6fd3=function(){
this['init']();

};
_0x5b6fd3['prototype']={
'init':function(){
var _0x35a308=this||_0x2eb432;
return _0x35a308['_counter']=0x3e8,_0x35a308['_html5AudioPool']=[],_0x35a308['html5PoolSize']=0xa,_0x35a308['_codecs']={

},_0x35a308['_howls']=[],_0x35a308['_muted']=!0x1,_0x35a308['_volume']=0x1,_0x35a308['_canPlayEvent']='canplaythrough',_0x35a308['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x35a308['masterGain']=null,_0x35a308['noAudio']=!0x1,_0x35a308['usingWebAudio']=!0x0,_0x35a308['autoSuspend']=!0x1,_0x35a308['ctx']=null,_0x35a308['autoUnlock']=!0x0,_0x35a308['_setup'](),_0x35a308;

},'volume':function(_0x32271a){
var _0x3330d5=this||_0x2eb432;
_0x32271a=parseFloat(_0x32271a),_0x3330d5['ctx']||_0x1f6bfc();
if('undefined'!==typeof _0x32271a&&0x0<=_0x32271a&&0x1>=_0x32271a){
_0x3330d5['_volume']=_0x32271a;
if(_0x3330d5['_muted'])return _0x3330d5;
_0x3330d5['usingWebAudio']&&_0x3330d5['masterGain']['gain']['setValueAtTime'](_0x32271a,_0x2eb432['ctx']['currentTime']);
for(var _0x5f1cd0=0x0;
_0x5f1cd0<_0x3330d5['_howls']['length'];
_0x5f1cd0++)if(!_0x3330d5['_howls'][_0x5f1cd0]['_webAudio'])for(var _0x304536=_0x3330d5['_howls'][_0x5f1cd0]['_getSoundIds'](),_0x16039d=0x0;
_0x16039d<_0x304536['length'];
_0x16039d++){
var _0x2ce215=_0x3330d5['_howls'][_0x5f1cd0]['_soundById'](_0x304536[_0x16039d]);
_0x2ce215&&_0x2ce215['_node']&&(_0x2ce215['_node']['volume']=_0x2ce215['_volume']*_0x32271a);

}return _0x3330d5;

}return _0x3330d5['_volume'];

},'mute':function(_0x115207){
var _0x36be04=this||_0x2eb432;
_0x36be04['ctx']||_0x1f6bfc(),_0x36be04['_muted']=_0x115207,_0x36be04['usingWebAudio']&&_0x36be04['masterGain']['gain']['setValueAtTime'](_0x115207?0x0:_0x36be04['_volume'],_0x2eb432['ctx']['currentTime']);
for(var _0x4f2d65=0x0;
_0x4f2d65<_0x36be04['_howls']['length'];
_0x4f2d65++)if(!_0x36be04['_howls'][_0x4f2d65]['_webAudio'])for(var _0x403b3e=_0x36be04['_howls'][_0x4f2d65]['_getSoundIds'](),_0x539089=0x0;
_0x539089<_0x403b3e['length'];
_0x539089++){
var _0x469021=_0x36be04['_howls'][_0x4f2d65]['_soundById'](_0x403b3e[_0x539089]);
_0x469021&&_0x469021['_node']&&(_0x469021['_node']['muted']=_0x115207?!0x0:_0x469021['_muted']);

}return _0x36be04;

},'stop':function(){
for(var _0x1f56a5=this||_0x2eb432,_0x43ac38=0x0;
_0x43ac38<_0x1f56a5['_howls']['length'];
_0x43ac38++)_0x1f56a5['_howls'][_0x43ac38]['stop']();
return _0x1f56a5;

},'unload':function(){
for(var _0x2274d8=this||_0x2eb432,_0x16dcfe=_0x2274d8['_howls']['length']-0x1;
0x0<=_0x16dcfe;
_0x16dcfe--)_0x2274d8['_howls'][_0x16dcfe]['unload']();
return _0x2274d8['usingWebAudio']&&_0x2274d8['ctx']&&'undefined'!==typeof _0x2274d8['ctx']['close']&&(_0x2274d8['ctx']['close'](),_0x2274d8['ctx']=null,_0x1f6bfc()),_0x2274d8;

},'codecs':function(_0x46d46e){
return(this||_0x2eb432)['_codecs'][_0x46d46e['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1856f4=this||_0x2eb432;
_0x1856f4['state']=_0x1856f4['ctx']?_0x1856f4['ctx']['state']||'suspended':'suspended',_0x1856f4['_autoSuspend']();
if(!_0x1856f4['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x5191c5=new Audio();
'undefined'===typeof _0x5191c5['oncanplaythrough']&&(_0x1856f4['_canPlayEvent']='canplay');

}catch(_0x27b660){
_0x1856f4['noAudio']=!0x0;

}else _0x1856f4['noAudio']=!0x0;

}try{
_0x5191c5=new Audio(),_0x5191c5['muted']&&(_0x1856f4['noAudio']=!0x0);

}catch(_0x28d250){

}return _0x1856f4['noAudio']||_0x1856f4['_setupCodecs'](),_0x1856f4;

},'_setupCodecs':function(){
var _0x32069c=this||_0x2eb432,_0xaf885d=null;
try{
_0xaf885d='undefined'!==typeof Audio?new Audio():null;

}catch(_0x939652){
return _0x32069c;

}if(!_0xaf885d||'function'!==typeof _0xaf885d['canPlayType'])return _0x32069c;
var _0x3b802e=_0xaf885d['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x847d84=_0x32069c['_navigator']&&_0x32069c['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x847d84=_0x847d84&&0x21>parseInt(_0x847d84[0x0]['split']('/')[0x1],0xa);
return _0x32069c['_codecs']={
'mp3':!(_0x847d84||!_0x3b802e&&!_0xaf885d['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x3b802e,'opus':!!_0xaf885d['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xaf885d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0xaf885d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xaf885d['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xaf885d['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0xaf885d['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0xaf885d['canPlayType']('audio/x-m4a;
')||_0xaf885d['canPlayType']('audio/m4a;
')||_0xaf885d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0xaf885d['canPlayType']('audio/x-m4b;
')||_0xaf885d['canPlayType']('audio/m4b;
')||_0xaf885d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xaf885d['canPlayType']('audio/x-mp4;
')||_0xaf885d['canPlayType']('audio/mp4;
')||_0xaf885d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xaf885d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0xaf885d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0xaf885d['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0xaf885d['canPlayType']('audio/x-flac;
')||_0xaf885d['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x32069c;

},'_unlockAudio':function(){
var _0x1833dd=this||_0x2eb432;
if(!_0x1833dd['_audioUnlocked']&&_0x1833dd['ctx']){
_0x1833dd['_audioUnlocked']=!0x1,_0x1833dd['autoUnlock']=!0x1,!_0x1833dd['_mobileUnloaded']&&0xac44!==_0x1833dd['ctx']['sampleRate']&&(_0x1833dd['_mobileUnloaded']=!0x0,_0x1833dd['unload']()),_0x1833dd['_scratchBuffer']=_0x1833dd['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x3798a1=function(){
for(;
_0x1833dd['_html5AudioPool']['length']<_0x1833dd['html5PoolSize'];
)try{
var _0x552a73=new Audio();
_0x552a73['_unlocked']=!0x0,_0x1833dd['_releaseHtml5Audio'](_0x552a73);

}catch(_0x4025a6){
_0x1833dd['noAudio']=!0x0;
break;

}for(_0x552a73=0x0;
_0x552a73<_0x1833dd['_howls']['length'];
_0x552a73++)if(!_0x1833dd['_howls'][_0x552a73]['_webAudio'])for(var _0x3c39ce=_0x1833dd['_howls'][_0x552a73]['_getSoundIds'](),_0xb152f6=0x0;
_0xb152f6<_0x3c39ce['length'];
_0xb152f6++){
var _0x2c974c=_0x1833dd['_howls'][_0x552a73]['_soundById'](_0x3c39ce[_0xb152f6]);
_0x2c974c&&_0x2c974c['_node']&&!_0x2c974c['_node']['_unlocked']&&(_0x2c974c['_node']['_unlocked']=!0x0,_0x2c974c['_node']['load']());

}_0x1833dd['_autoResume']();
var _0x5cd55e=_0x1833dd['ctx']['createBufferSource']();
_0x5cd55e['buffer']=_0x1833dd['_scratchBuffer'],_0x5cd55e['connect'](_0x1833dd['ctx']['destination']),'undefined'===typeof _0x5cd55e['start']?_0x5cd55e['noteOn'](0x0):_0x5cd55e['start'](0x0),'function'===typeof _0x1833dd['ctx']['resume']&&_0x1833dd['ctx']['resume'](),_0x5cd55e['onended']=function(){
_0x5cd55e['disconnect'](0x0),_0x1833dd['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x3798a1,!0x0),document['removeEventListener']('touchend',_0x3798a1,!0x0),document['removeEventListener']('click',_0x3798a1,!0x0);
for(var _0x162f6d=0x0;
_0x162f6d<_0x1833dd['_howls']['length'];
_0x162f6d++)_0x1833dd['_howls'][_0x162f6d]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x3798a1,!0x0),document['addEventListener']('touchend',_0x3798a1,!0x0),document['addEventListener']('click',_0x3798a1,!0x0),_0x1833dd;

}
},'_obtainHtml5Audio':function(){
var _0x4b2fbd=this||_0x2eb432;
if(_0x4b2fbd['_html5AudioPool']['length'])return _0x4b2fbd['_html5AudioPool']['pop']();
return(_0x4b2fbd=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x4b2fbd instanceof Promise||'function'===typeof _0x4b2fbd['then'])&&_0x4b2fbd['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x4fc4f3){
var _0x3075c8=this||_0x2eb432;
return _0x4fc4f3['_unlocked']&&_0x3075c8['_html5AudioPool']['push'](_0x4fc4f3),_0x3075c8;

},'_autoSuspend':function(){
var _0x56210c=this;
if(_0x56210c['autoSuspend']&&_0x56210c['ctx']&&'undefined'!==typeof _0x56210c['ctx']['suspend']&&_0x2eb432['usingWebAudio']){
for(var _0x844a59=0x0;
_0x844a59<_0x56210c['_howls']['length'];
_0x844a59++)if(_0x56210c['_howls'][_0x844a59]['_webAudio']){
for(var _0x131d3f=0x0;
_0x131d3f<_0x56210c['_howls'][_0x844a59]['_sounds']['length'];
_0x131d3f++)if(!_0x56210c['_howls'][_0x844a59]['_sounds'][_0x131d3f]['_paused'])return _0x56210c;

}return _0x56210c['_suspendTimer']&&clearTimeout(_0x56210c['_suspendTimer']),_0x56210c['_suspendTimer']=setTimeout(function(){
if(_0x56210c['autoSuspend']){
_0x56210c['_suspendTimer']=null,_0x56210c['state']='suspending';
var _0x24db4b=function(){
_0x56210c['state']='suspended',_0x56210c['_resumeAfterSuspend']&&(delete _0x56210c['_resumeAfterSuspend'],_0x56210c['_autoResume']());

};
_0x56210c['ctx']['suspend']()['then'](_0x24db4b,_0x24db4b);

}
},0x7530),_0x56210c;

}
},'_autoResume':function(){
var _0x4dfa94=this;
if(_0x4dfa94['ctx']&&'undefined'!==typeof _0x4dfa94['ctx']['resume']&&_0x2eb432['usingWebAudio'])return'running'===_0x4dfa94['state']&&'interrupted'!==_0x4dfa94['ctx']['state']&&_0x4dfa94['_suspendTimer']?(clearTimeout(_0x4dfa94['_suspendTimer']),_0x4dfa94['_suspendTimer']=null):'suspended'===_0x4dfa94['state']||'running'===_0x4dfa94['state']&&'interrupted'===_0x4dfa94['ctx']['state']?(_0x4dfa94['ctx']['resume']()['then'](function(){
_0x4dfa94['state']='running';
for(var _0xbf0cf8=0x0;
_0xbf0cf8<_0x4dfa94['_howls']['length'];
_0xbf0cf8++)_0x4dfa94['_howls'][_0xbf0cf8]['_emit']('resume');

}),_0x4dfa94['_suspendTimer']&&(clearTimeout(_0x4dfa94['_suspendTimer']),_0x4dfa94['_suspendTimer']=null)):'suspending'===_0x4dfa94['state']&&(_0x4dfa94['_resumeAfterSuspend']=!0x0),_0x4dfa94;

}
};
var _0x2eb432=new _0x5b6fd3(),_0x978e7f=function(_0x1f11eb){
!_0x1f11eb['src']||0x0===_0x1f11eb['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x1f11eb);

};
_0x978e7f['prototype']={
'init':function(_0x39a114){
var _0xe6a6da=this;
return _0x2eb432['ctx']||_0x1f6bfc(),_0xe6a6da['_autoplay']=_0x39a114['autoplay']||!0x1,_0xe6a6da['_format']='string'!==typeof _0x39a114['format']?_0x39a114['format']:[_0x39a114['format']],_0xe6a6da['_html5']=_0x39a114['html5']||!0x1,_0xe6a6da['_muted']=_0x39a114['mute']||!0x1,_0xe6a6da['_loop']=_0x39a114['loop']||!0x1,_0xe6a6da['_pool']=_0x39a114['pool']||0x5,_0xe6a6da['_preload']='boolean'===typeof _0x39a114['preload']||'metadata'===_0x39a114['preload']?_0x39a114['preload']:!0x0,_0xe6a6da['_rate']=_0x39a114['rate']||0x1,_0xe6a6da['_sprite']=_0x39a114['sprite']||{

},_0xe6a6da['_src']='string'!==typeof _0x39a114['src']?_0x39a114['src']:[_0x39a114['src']],_0xe6a6da['_volume']=void 0x0!==_0x39a114['volume']?_0x39a114['volume']:0x1,_0xe6a6da['_xhr']={
'method':_0x39a114['xhr']&&_0x39a114['xhr']['method']?_0x39a114['xhr']['method']:'GET','headers':_0x39a114['xhr']&&_0x39a114['xhr']['headers']?_0x39a114['xhr']['headers']:null,'withCredentials':_0x39a114['xhr']&&_0x39a114['xhr']['withCredentials']?_0x39a114['xhr']['withCredentials']:!0x1
},_0xe6a6da['_duration']=0x0,_0xe6a6da['_state']='unloaded',_0xe6a6da['_sounds']=[],_0xe6a6da['_endTimers']={

},_0xe6a6da['_queue']=[],_0xe6a6da['_playLock']=!0x1,_0xe6a6da['_onend']=_0x39a114['onend']?[{
'fn':_0x39a114['onend']
}]:[],_0xe6a6da['_onfade']=_0x39a114['onfade']?[{
'fn':_0x39a114['onfade']
}]:[],_0xe6a6da['_onload']=_0x39a114['onload']?[{
'fn':_0x39a114['onload']
}]:[],_0xe6a6da['_onloaderror']=_0x39a114['onloaderror']?[{
'fn':_0x39a114['onloaderror']
}]:[],_0xe6a6da['_onplayerror']=_0x39a114['onplayerror']?[{
'fn':_0x39a114['onplayerror']
}]:[],_0xe6a6da['_onpause']=_0x39a114['onpause']?[{
'fn':_0x39a114['onpause']
}]:[],_0xe6a6da['_onplay']=_0x39a114['onplay']?[{
'fn':_0x39a114['onplay']
}]:[],_0xe6a6da['_onstop']=_0x39a114['onstop']?[{
'fn':_0x39a114['onstop']
}]:[],_0xe6a6da['_onmute']=_0x39a114['onmute']?[{
'fn':_0x39a114['onmute']
}]:[],_0xe6a6da['_onvolume']=_0x39a114['onvolume']?[{
'fn':_0x39a114['onvolume']
}]:[],_0xe6a6da['_onrate']=_0x39a114['onrate']?[{
'fn':_0x39a114['onrate']
}]:[],_0xe6a6da['_onseek']=_0x39a114['onseek']?[{
'fn':_0x39a114['onseek']
}]:[],_0xe6a6da['_onunlock']=_0x39a114['onunlock']?[{
'fn':_0x39a114['onunlock']
}]:[],_0xe6a6da['_onresume']=[],_0xe6a6da['_webAudio']=_0x2eb432['usingWebAudio']&&!_0xe6a6da['_html5'],'undefined'!==typeof _0x2eb432['ctx']&&_0x2eb432['ctx']&&_0x2eb432['autoUnlock']&&_0x2eb432['_unlockAudio'](),_0x2eb432['_howls']['push'](_0xe6a6da),_0xe6a6da['_autoplay']&&_0xe6a6da['_queue']['push']({
'event':'play','action':function(){
_0xe6a6da['play']();

}
}),_0xe6a6da['_preload']&&'none'!==_0xe6a6da['_preload']&&_0xe6a6da['load'](),_0xe6a6da;

},'load':function(){
var _0x31d8cf=null;
if(_0x2eb432['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x335a83=0x0;
_0x335a83<this['_src']['length'];
_0x335a83++){
var _0xd696ae,_0x297f25;
if(this['_format']&&this['_format'][_0x335a83])_0xd696ae=this['_format'][_0x335a83];
else{
_0x297f25=this['_src'][_0x335a83];
if('string'!==typeof _0x297f25){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xd696ae=/^data:audio\/([^;
,]+);
/i['exec'](_0x297f25))||(_0xd696ae=/\.([^.]+)$/['exec'](_0x297f25['split']('?',0x1)[0x0])),_0xd696ae&&(_0xd696ae=_0xd696ae[0x1]['toLowerCase']());

}_0xd696ae||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xd696ae&&_0x2eb432['codecs'](_0xd696ae)){
_0x31d8cf=this['_src'][_0x335a83];
break;

}
}if(_0x31d8cf){
this['_src']=_0x31d8cf,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x31d8cf['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x124abe(this);
if(this['_webAudio']){
var _0x204136=this,_0x34bfc4=_0x204136['_src'];
if(_0x443e3a[_0x34bfc4])_0x204136['_duration']=_0x443e3a[_0x34bfc4]['duration'],_0x5382e5(_0x204136);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x34bfc4)){
_0x31d8cf=atob(_0x34bfc4['split'](',')[0x1]),_0x335a83=new Uint8Array(_0x31d8cf['length']);
for(_0xd696ae=0x0;
_0xd696ae<_0x31d8cf['length'];
++_0xd696ae)_0x335a83[_0xd696ae]=_0x31d8cf['charCodeAt'](_0xd696ae);
_0x4b4c7a(_0x335a83['buffer'],_0x204136);

}else{
var _0x748263=new XMLHttpRequest();
_0x748263['open'](_0x204136['_xhr']['method'],_0x34bfc4,!0x0),_0x748263['withCredentials']=_0x204136['_xhr']['withCredentials'],_0x748263['responseType']='arraybuffer',_0x204136['_xhr']['headers']&&Object['keys'](_0x204136['_xhr']['headers'])['forEach'](function(_0x219ce9){
_0x748263['setRequestHeader'](_0x219ce9,_0x204136['_xhr']['headers'][_0x219ce9]);

}),_0x748263['onload']=function(){
var _0x3cc44a=(_0x748263['status']+'')[0x0];
'0'!==_0x3cc44a&&'2'!==_0x3cc44a&&'3'!==_0x3cc44a?_0x204136['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x748263['status']+'.'):_0x4b4c7a(_0x748263['response'],_0x204136);

},_0x748263['onerror']=function(){
_0x204136['_webAudio']&&(_0x204136['_html5']=!0x0,_0x204136['_webAudio']=!0x1,_0x204136['_sounds']=[],delete _0x443e3a[_0x34bfc4],_0x204136['load']());

};
try{
_0x748263['send']();

}catch(_0x121f18){
_0x748263['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x15f678,_0x3cd5f9){
var _0x1dd4a5=this,_0x561dfb=null;
if('number'===typeof _0x15f678)_0x561dfb=_0x15f678,_0x15f678=null;
else{
if('string'===typeof _0x15f678&&'loaded'===_0x1dd4a5['_state']&&!_0x1dd4a5['_sprite'][_0x15f678])return null;
if('undefined'===typeof _0x15f678&&(_0x15f678='__default',!_0x1dd4a5['_playLock'])){
for(var _0x13d364=0x0,_0x2be6d8=0x0;
_0x2be6d8<_0x1dd4a5['_sounds']['length'];
_0x2be6d8++)_0x1dd4a5['_sounds'][_0x2be6d8]['_paused']&&!_0x1dd4a5['_sounds'][_0x2be6d8]['_ended']&&(_0x13d364++,_0x561dfb=_0x1dd4a5['_sounds'][_0x2be6d8]['_id']);
0x1===_0x13d364?_0x15f678=null:_0x561dfb=null;

}
}var _0x2e78ae=_0x561dfb?_0x1dd4a5['_soundById'](_0x561dfb):_0x1dd4a5['_inactiveSound']();
if(!_0x2e78ae)return null;
_0x561dfb&&!_0x15f678&&(_0x15f678=_0x2e78ae['_sprite']||'__default');
if('loaded'!==_0x1dd4a5['_state']){
_0x2e78ae['_sprite']=_0x15f678,_0x2e78ae['_ended']=!0x1;
var _0x51c1a9=_0x2e78ae['_id'];
return _0x1dd4a5['_queue']['push']({
'event':'play','action':function(){
_0x1dd4a5['play'](_0x51c1a9);

}
}),_0x51c1a9;

}if(_0x561dfb&&!_0x2e78ae['_paused'])return _0x3cd5f9||_0x1dd4a5['_loadQueue']('play'),_0x2e78ae['_id'];
_0x1dd4a5['_webAudio']&&_0x2eb432['_autoResume']();
var _0x3a9f56=Math['max'](0x0,0x0<_0x2e78ae['_seek']?_0x2e78ae['_seek']:_0x1dd4a5['_sprite'][_0x15f678][0x0]/0x3e8),_0x2276c4=Math['max'](0x0,(_0x1dd4a5['_sprite'][_0x15f678][0x0]+_0x1dd4a5['_sprite'][_0x15f678][0x1])/0x3e8-_0x3a9f56),_0x1b584f=0x3e8*_0x2276c4/Math['abs'](_0x2e78ae['_rate']),_0x65857a=_0x1dd4a5['_sprite'][_0x15f678][0x0]/0x3e8,_0x407b5f=(_0x1dd4a5['_sprite'][_0x15f678][0x0]+_0x1dd4a5['_sprite'][_0x15f678][0x1])/0x3e8;
_0x2e78ae['_sprite']=_0x15f678,_0x2e78ae['_ended']=!0x1;
var _0x13b6ec=function(){
_0x2e78ae['_paused']=!0x1,_0x2e78ae['_seek']=_0x3a9f56,_0x2e78ae['_start']=_0x65857a,_0x2e78ae['_stop']=_0x407b5f,_0x2e78ae['_loop']=!(!_0x2e78ae['_loop']&&!_0x1dd4a5['_sprite'][_0x15f678][0x2]);

};
if(_0x3a9f56>=_0x407b5f)_0x1dd4a5['_ended'](_0x2e78ae);
else{
var _0x1685bc=_0x2e78ae['_node'];
if(_0x1dd4a5['_webAudio'])_0x561dfb=function(){
_0x1dd4a5['_playLock']=!0x1,_0x13b6ec(),_0x1dd4a5['_refreshBuffer'](_0x2e78ae),_0x1685bc['gain']['setValueAtTime'](_0x2e78ae['_muted']||_0x1dd4a5['_muted']?0x0:_0x2e78ae['_volume'],_0x2eb432['ctx']['currentTime']),_0x2e78ae['_playStart']=_0x2eb432['ctx']['currentTime'],'undefined'===typeof _0x1685bc['bufferSource']['start']?_0x2e78ae['_loop']?_0x1685bc['bufferSource']['noteGrainOn'](0x0,_0x3a9f56,0x15180):_0x1685bc['bufferSource']['noteGrainOn'](0x0,_0x3a9f56,_0x2276c4):_0x2e78ae['_loop']?_0x1685bc['bufferSource']['start'](0x0,_0x3a9f56,0x15180):_0x1685bc['bufferSource']['start'](0x0,_0x3a9f56,_0x2276c4),Infinity!==_0x1b584f&&(_0x1dd4a5['_endTimers'][_0x2e78ae['_id']]=setTimeout(_0x1dd4a5['_ended']['bind'](_0x1dd4a5,_0x2e78ae),_0x1b584f)),_0x3cd5f9||setTimeout(function(){
_0x1dd4a5['_emit']('play',_0x2e78ae['_id']),_0x1dd4a5['_loadQueue']();

},0x0);

},'running'===_0x2eb432['state']&&'interrupted'!==_0x2eb432['ctx']['state']?_0x561dfb():(_0x1dd4a5['_playLock']=!0x0,_0x1dd4a5['once']('resume',_0x561dfb),_0x1dd4a5['_clearTimer'](_0x2e78ae['_id']));
else{
var _0x191189=function(){
_0x1685bc['currentTime']=_0x3a9f56,_0x1685bc['muted']=_0x2e78ae['_muted']||_0x1dd4a5['_muted']||_0x2eb432['_muted']||_0x1685bc['muted'],_0x1685bc['volume']=_0x2e78ae['_volume']*_0x2eb432['volume'](),_0x1685bc['playbackRate']=_0x2e78ae['_rate'];
try{
var _0x10185e=_0x1685bc['play']();
_0x10185e&&'undefined'!==typeof Promise&&(_0x10185e instanceof Promise||'function'===typeof _0x10185e['then'])?(_0x1dd4a5['_playLock']=!0x0,_0x13b6ec(),_0x10185e['then'](function(){
_0x1dd4a5['_playLock']=!0x1,_0x1685bc['_unlocked']=!0x0,_0x3cd5f9||(_0x1dd4a5['_emit']('play',_0x2e78ae['_id']),_0x1dd4a5['_loadQueue']());

})['catch'](function(){
_0x1dd4a5['_playLock']=!0x1,_0x1dd4a5['_emit']('playerror',_0x2e78ae['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x2e78ae['_ended']=!0x0,_0x2e78ae['_paused']=!0x0;

})):_0x3cd5f9||(_0x1dd4a5['_playLock']=!0x1,_0x13b6ec(),_0x1dd4a5['_emit']('play',_0x2e78ae['_id']),_0x1dd4a5['_loadQueue']()),_0x1685bc['playbackRate']=_0x2e78ae['_rate'],_0x1685bc['paused']?_0x1dd4a5['_emit']('playerror',_0x2e78ae['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x15f678||_0x2e78ae['_loop']?_0x1dd4a5['_endTimers'][_0x2e78ae['_id']]=setTimeout(_0x1dd4a5['_ended']['bind'](_0x1dd4a5,_0x2e78ae),_0x1b584f):(_0x1dd4a5['_endTimers'][_0x2e78ae['_id']]=function(){
_0x1dd4a5['_ended'](_0x2e78ae),_0x1685bc['removeEventListener']('ended',_0x1dd4a5['_endTimers'][_0x2e78ae['_id']],!0x1);

},_0x1685bc['addEventListener']('ended',_0x1dd4a5['_endTimers'][_0x2e78ae['_id']],!0x1));

}catch(_0x2c143d){
_0x1dd4a5['_emit']('playerror',_0x2e78ae['_id'],_0x2c143d);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1685bc['src']&&(_0x1685bc['src']=_0x1dd4a5['_src'],_0x1685bc['load']()),_0x561dfb=window&&window['ejecta']||!_0x1685bc['readyState']&&_0x2eb432['_navigator']['isCocoonJS'];
if(0x3<=_0x1685bc['readyState']||_0x561dfb)_0x191189();
else{
_0x1dd4a5['_playLock']=!0x0;
var _0x4936f2=function(){
_0x191189(),_0x1685bc['removeEventListener'](_0x2eb432['_canPlayEvent'],_0x4936f2,!0x1);

};
_0x1685bc['addEventListener'](_0x2eb432['_canPlayEvent'],_0x4936f2,!0x1),_0x1dd4a5['_clearTimer'](_0x2e78ae['_id']);

}
}return _0x2e78ae['_id'];

}
},'pause':function(_0x5c67e1,_0x2a6d78){
var _0x498f88=this;
if('loaded'!==_0x498f88['_state']||_0x498f88['_playLock'])return _0x498f88['_queue']['push']({
'event':'pause','action':function(){
_0x498f88['pause'](_0x5c67e1);

}
}),_0x498f88;
for(var _0xf5f56d=_0x498f88['_getSoundIds'](_0x5c67e1),_0x310f3c=0x0;
_0x310f3c<_0xf5f56d['length'];
_0x310f3c++){
_0x498f88['_clearTimer'](_0xf5f56d[_0x310f3c]);
var _0x58ccde=_0x498f88['_soundById'](_0xf5f56d[_0x310f3c]);
if(_0x58ccde&&!_0x58ccde['_paused']&&(_0x58ccde['_seek']=_0x498f88['seek'](_0xf5f56d[_0x310f3c]),_0x58ccde['_rateSeek']=0x0,_0x58ccde['_paused']=!0x0,_0x498f88['_stopFade'](_0xf5f56d[_0x310f3c]),_0x58ccde['_node'])){
if(_0x498f88['_webAudio']){
if(!_0x58ccde['_node']['bufferSource'])continue;
'undefined'===typeof _0x58ccde['_node']['bufferSource']['stop']?_0x58ccde['_node']['bufferSource']['noteOff'](0x0):_0x58ccde['_node']['bufferSource']['stop'](0x0),_0x498f88['_cleanBuffer'](_0x58ccde['_node']);

}else(!isNaN(_0x58ccde['_node']['duration'])||Infinity===_0x58ccde['_node']['duration'])&&_0x58ccde['_node']['pause']();

}_0x2a6d78||_0x498f88['_emit']('pause',_0x58ccde?_0x58ccde['_id']:null);

}return _0x498f88;

},'stop':function(_0x2be3d5,_0x4cd7d7){
var _0xf71e79=this;
if('loaded'!==_0xf71e79['_state']||_0xf71e79['_playLock'])return _0xf71e79['_queue']['push']({
'event':'stop','action':function(){
_0xf71e79['stop'](_0x2be3d5);

}
}),_0xf71e79;
for(var _0x4eac37=_0xf71e79['_getSoundIds'](_0x2be3d5),_0x407d92=0x0;
_0x407d92<_0x4eac37['length'];
_0x407d92++){
_0xf71e79['_clearTimer'](_0x4eac37[_0x407d92]);
var _0x55cf73=_0xf71e79['_soundById'](_0x4eac37[_0x407d92]);
if(_0x55cf73){
_0x55cf73['_seek']=_0x55cf73['_start']||0x0,_0x55cf73['_rateSeek']=0x0,_0x55cf73['_paused']=!0x0,_0x55cf73['_ended']=!0x0,_0xf71e79['_stopFade'](_0x4eac37[_0x407d92]);
if(_0x55cf73['_node']){
if(_0xf71e79['_webAudio'])_0x55cf73['_node']['bufferSource']&&('undefined'===typeof _0x55cf73['_node']['bufferSource']['stop']?_0x55cf73['_node']['bufferSource']['noteOff'](0x0):_0x55cf73['_node']['bufferSource']['stop'](0x0),_0xf71e79['_cleanBuffer'](_0x55cf73['_node']));
else{
if(!isNaN(_0x55cf73['_node']['duration'])||Infinity===_0x55cf73['_node']['duration'])_0x55cf73['_node']['currentTime']=_0x55cf73['_start']||0x0,_0x55cf73['_node']['pause'](),Infinity===_0x55cf73['_node']['duration']&&_0xf71e79['_clearSound'](_0x55cf73['_node']);

}
}_0x4cd7d7||_0xf71e79['_emit']('stop',_0x55cf73['_id']);

}
}return _0xf71e79;

},'mute':function(_0x412758,_0x18a7d3){
var _0x183b7c=this;
if('loaded'!==_0x183b7c['_state']||_0x183b7c['_playLock'])return _0x183b7c['_queue']['push']({
'event':'mute','action':function(){
_0x183b7c['mute'](_0x412758,_0x18a7d3);

}
}),_0x183b7c;
if('undefined'===typeof _0x18a7d3){
if('boolean'===typeof _0x412758)_0x183b7c['_muted']=_0x412758;
else return _0x183b7c['_muted'];

}for(var _0x22ef17=_0x183b7c['_getSoundIds'](_0x18a7d3),_0x1cb3e0=0x0;
_0x1cb3e0<_0x22ef17['length'];
_0x1cb3e0++){
var _0x4e582b=_0x183b7c['_soundById'](_0x22ef17[_0x1cb3e0]);
_0x4e582b&&(_0x4e582b['_muted']=_0x412758,_0x4e582b['_interval']&&_0x183b7c['_stopFade'](_0x4e582b['_id']),_0x183b7c['_webAudio']&&_0x4e582b['_node']?_0x4e582b['_node']['gain']['setValueAtTime'](_0x412758?0x0:_0x4e582b['_volume'],_0x2eb432['ctx']['currentTime']):_0x4e582b['_node']&&(_0x4e582b['_node']['muted']=_0x2eb432['_muted']?!0x0:_0x412758),_0x183b7c['_emit']('mute',_0x4e582b['_id']));

}return _0x183b7c;

},'volume':function(){
var _0x2dabc0=this,_0x991a8e=arguments,_0x32caa9,_0x544d87;
if(0x0===_0x991a8e['length'])return _0x2dabc0['_volume'];
0x1===_0x991a8e['length']||0x2===_0x991a8e['length']&&'undefined'===typeof _0x991a8e[0x1]?0x0<=_0x2dabc0['_getSoundIds']()['indexOf'](_0x991a8e[0x0])?_0x544d87=parseInt(_0x991a8e[0x0],0xa):_0x32caa9=parseFloat(_0x991a8e[0x0]):0x2<=_0x991a8e['length']&&(_0x32caa9=parseFloat(_0x991a8e[0x0]),_0x544d87=parseInt(_0x991a8e[0x1],0xa));
var _0x58da2f;
if('undefined'!==typeof _0x32caa9&&0x0<=_0x32caa9&&0x1>=_0x32caa9){
if('loaded'!==_0x2dabc0['_state']||_0x2dabc0['_playLock'])return _0x2dabc0['_queue']['push']({
'event':'volume','action':function(){
_0x2dabc0['volume']['apply'](_0x2dabc0,_0x991a8e);

}
}),_0x2dabc0;
'undefined'===typeof _0x544d87&&(_0x2dabc0['_volume']=_0x32caa9),_0x544d87=_0x2dabc0['_getSoundIds'](_0x544d87);
for(var _0x41aada=0x0;
_0x41aada<_0x544d87['length'];
_0x41aada++)if(_0x58da2f=_0x2dabc0['_soundById'](_0x544d87[_0x41aada]))_0x58da2f['_volume']=_0x32caa9,_0x991a8e[0x2]||_0x2dabc0['_stopFade'](_0x544d87[_0x41aada]),_0x2dabc0['_webAudio']&&_0x58da2f['_node']&&!_0x58da2f['_muted']?_0x58da2f['_node']['gain']['setValueAtTime'](_0x32caa9,_0x2eb432['ctx']['currentTime']):_0x58da2f['_node']&&!_0x58da2f['_muted']&&(_0x58da2f['_node']['volume']=_0x32caa9*_0x2eb432['volume']()),_0x2dabc0['_emit']('volume',_0x58da2f['_id']);

}else return(_0x58da2f=_0x544d87?_0x2dabc0['_soundById'](_0x544d87):_0x2dabc0['_sounds'][0x0])?_0x58da2f['_volume']:0x0;
return _0x2dabc0;

},'fade':function(_0x4edf99,_0x1e60e6,_0x4fed2f,_0x212144){
var _0x3f6ebd=this;
if('loaded'!==_0x3f6ebd['_state']||_0x3f6ebd['_playLock'])return _0x3f6ebd['_queue']['push']({
'event':'fade','action':function(){
_0x3f6ebd['fade'](_0x4edf99,_0x1e60e6,_0x4fed2f,_0x212144);

}
}),_0x3f6ebd;
_0x4edf99=Math['min'](Math['max'](0x0,parseFloat(_0x4edf99)),0x1),_0x1e60e6=Math['min'](Math['max'](0x0,parseFloat(_0x1e60e6)),0x1),_0x4fed2f=parseFloat(_0x4fed2f),_0x3f6ebd['volume'](_0x4edf99,_0x212144);
for(var _0x4fef8b=_0x3f6ebd['_getSoundIds'](_0x212144),_0x3ae994=0x0;
_0x3ae994<_0x4fef8b['length'];
_0x3ae994++){
var _0x11ddc7=_0x3f6ebd['_soundById'](_0x4fef8b[_0x3ae994]);
if(_0x11ddc7){
_0x212144||_0x3f6ebd['_stopFade'](_0x4fef8b[_0x3ae994]);
if(_0x3f6ebd['_webAudio']&&!_0x11ddc7['_muted']){
var _0xda8505=_0x2eb432['ctx']['currentTime'],_0x4d0e6d=_0xda8505+_0x4fed2f/0x3e8;
_0x11ddc7['_volume']=_0x4edf99,_0x11ddc7['_node']['gain']['setValueAtTime'](_0x4edf99,_0xda8505),_0x11ddc7['_node']['gain']['linearRampToValueAtTime'](_0x1e60e6,_0x4d0e6d);

}_0x3f6ebd['_startFadeInterval'](_0x11ddc7,_0x4edf99,_0x1e60e6,_0x4fed2f,_0x4fef8b[_0x3ae994],'undefined'===typeof _0x212144);

}
}return _0x3f6ebd;

},'_startFadeInterval':function(_0x437fa9,_0x574546,_0x397bdf,_0x71df61,_0x3e37fd,_0x331dad){
var _0x4c463d=this,_0x1b9a4a=_0x574546,_0x30f04e=_0x397bdf-_0x574546;
_0x3e37fd=Math['abs'](_0x30f04e/0.01),_0x3e37fd=Math['max'](0x4,0x0<_0x3e37fd?_0x71df61/_0x3e37fd:_0x71df61);
var _0x542118=Date['now']();
_0x437fa9['_fadeTo']=_0x397bdf,_0x437fa9['_interval']=setInterval(function(){
var _0x4efdc0=(Date['now']()-_0x542118)/_0x71df61;
_0x542118=Date['now'](),_0x1b9a4a+=_0x30f04e*_0x4efdc0,_0x1b9a4a=0x0>_0x30f04e?Math['max'](_0x397bdf,_0x1b9a4a):Math['min'](_0x397bdf,_0x1b9a4a),_0x1b9a4a=Math['round'](0x64*_0x1b9a4a)/0x64,_0x4c463d['_webAudio']?_0x437fa9['_volume']=_0x1b9a4a:_0x4c463d['volume'](_0x1b9a4a,_0x437fa9['_id'],!0x0),_0x331dad&&(_0x4c463d['_volume']=_0x1b9a4a);
if(_0x397bdf<_0x574546&&_0x1b9a4a<=_0x397bdf||_0x397bdf>_0x574546&&_0x1b9a4a>=_0x397bdf)clearInterval(_0x437fa9['_interval']),_0x437fa9['_interval']=null,_0x437fa9['_fadeTo']=null,_0x4c463d['volume'](_0x397bdf,_0x437fa9['_id']),_0x4c463d['_emit']('fade',_0x437fa9['_id']);

},_0x3e37fd);

},'_stopFade':function(_0x42adf2){
var _0x25d649=this['_soundById'](_0x42adf2);
return _0x25d649&&_0x25d649['_interval']&&(this['_webAudio']&&_0x25d649['_node']['gain']['cancelScheduledValues'](_0x2eb432['ctx']['currentTime']),clearInterval(_0x25d649['_interval']),_0x25d649['_interval']=null,this['volume'](_0x25d649['_fadeTo'],_0x42adf2),_0x25d649['_fadeTo']=null,this['_emit']('fade',_0x42adf2)),this;

},'loop':function(){
var _0x290c7d=arguments,_0x44eba9,_0x5ab033;
if(0x0===_0x290c7d['length'])return this['_loop'];
if(0x1===_0x290c7d['length']){
if('boolean'===typeof _0x290c7d[0x0])this['_loop']=_0x44eba9=_0x290c7d[0x0];
else return(_0x290c7d=this['_soundById'](parseInt(_0x290c7d[0x0],0xa)))?_0x290c7d['_loop']:!0x1;

}else 0x2===_0x290c7d['length']&&(_0x44eba9=_0x290c7d[0x0],_0x5ab033=parseInt(_0x290c7d[0x1],0xa));
_0x5ab033=this['_getSoundIds'](_0x5ab033);
for(var _0x20654d=0x0;
_0x20654d<_0x5ab033['length'];
_0x20654d++)if(_0x290c7d=this['_soundById'](_0x5ab033[_0x20654d])){
if(_0x290c7d['_loop']=_0x44eba9,this['_webAudio']&&_0x290c7d['_node']&&_0x290c7d['_node']['bufferSource']&&(_0x290c7d['_node']['bufferSource']['loop']=_0x44eba9))_0x290c7d['_node']['bufferSource']['loopStart']=_0x290c7d['_start']||0x0,_0x290c7d['_node']['bufferSource']['loopEnd']=_0x290c7d['_stop'];

}return this;

},'rate':function(){
var _0xe24643=this,_0x21ee86=arguments,_0x3cceb6,_0x3290f3;
0x0===_0x21ee86['length']?_0x3290f3=_0xe24643['_sounds'][0x0]['_id']:0x1===_0x21ee86['length']?0x0<=_0xe24643['_getSoundIds']()['indexOf'](_0x21ee86[0x0])?_0x3290f3=parseInt(_0x21ee86[0x0],0xa):_0x3cceb6=parseFloat(_0x21ee86[0x0]):0x2===_0x21ee86['length']&&(_0x3cceb6=parseFloat(_0x21ee86[0x0]),_0x3290f3=parseInt(_0x21ee86[0x1],0xa));
var _0x17f654;
if('number'===typeof _0x3cceb6){
if('loaded'!==_0xe24643['_state']||_0xe24643['_playLock'])return _0xe24643['_queue']['push']({
'event':'rate','action':function(){
_0xe24643['rate']['apply'](_0xe24643,_0x21ee86);

}
}),_0xe24643;
'undefined'===typeof _0x3290f3&&(_0xe24643['_rate']=_0x3cceb6),_0x3290f3=_0xe24643['_getSoundIds'](_0x3290f3);
for(var _0x3c5e0a=0x0;
_0x3c5e0a<_0x3290f3['length'];
_0x3c5e0a++)if(_0x17f654=_0xe24643['_soundById'](_0x3290f3[_0x3c5e0a])){
_0xe24643['playing'](_0x3290f3[_0x3c5e0a])&&(_0x17f654['_rateSeek']=_0xe24643['seek'](_0x3290f3[_0x3c5e0a]),_0x17f654['_playStart']=_0xe24643['_webAudio']?_0x2eb432['ctx']['currentTime']:_0x17f654['_playStart']),_0x17f654['_rate']=_0x3cceb6,_0xe24643['_webAudio']&&_0x17f654['_node']&&_0x17f654['_node']['bufferSource']?_0x17f654['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3cceb6,_0x2eb432['ctx']['currentTime']):_0x17f654['_node']&&(_0x17f654['_node']['playbackRate']=_0x3cceb6);
var _0x5be900=_0xe24643['seek'](_0x3290f3[_0x3c5e0a]),_0x5be900=0x3e8*((_0xe24643['_sprite'][_0x17f654['_sprite']][0x0]+_0xe24643['_sprite'][_0x17f654['_sprite']][0x1])/0x3e8-_0x5be900)/Math['abs'](_0x17f654['_rate']);
if(_0xe24643['_endTimers'][_0x3290f3[_0x3c5e0a]]||!_0x17f654['_paused'])_0xe24643['_clearTimer'](_0x3290f3[_0x3c5e0a]),_0xe24643['_endTimers'][_0x3290f3[_0x3c5e0a]]=setTimeout(_0xe24643['_ended']['bind'](_0xe24643,_0x17f654),_0x5be900);
_0xe24643['_emit']('rate',_0x17f654['_id']);

}
}else return(_0x17f654=_0xe24643['_soundById'](_0x3290f3))?_0x17f654['_rate']:_0xe24643['_rate'];
return _0xe24643;

},'seek':function(){
var _0x618ef8=this,_0x14d079=arguments,_0x1f81f5,_0x5623b1;
0x0===_0x14d079['length']?_0x5623b1=_0x618ef8['_sounds'][0x0]['_id']:0x1===_0x14d079['length']?0x0<=_0x618ef8['_getSoundIds']()['indexOf'](_0x14d079[0x0])?_0x5623b1=parseInt(_0x14d079[0x0],0xa):_0x618ef8['_sounds']['length']&&(_0x5623b1=_0x618ef8['_sounds'][0x0]['_id'],_0x1f81f5=parseFloat(_0x14d079[0x0])):0x2===_0x14d079['length']&&(_0x1f81f5=parseFloat(_0x14d079[0x0]),_0x5623b1=parseInt(_0x14d079[0x1],0xa));
if('undefined'===typeof _0x5623b1)return _0x618ef8;
if('loaded'!==_0x618ef8['_state']||_0x618ef8['_playLock'])return _0x618ef8['_queue']['push']({
'event':'seek','action':function(){
_0x618ef8['seek']['apply'](_0x618ef8,_0x14d079);

}
}),_0x618ef8;
var _0x417709=_0x618ef8['_soundById'](_0x5623b1);
if(_0x417709){
if('number'===typeof _0x1f81f5&&0x0<=_0x1f81f5){
var _0x39e250=_0x618ef8['playing'](_0x5623b1);
_0x39e250&&_0x618ef8['pause'](_0x5623b1,!0x0),_0x417709['_seek']=_0x1f81f5,_0x417709['_ended']=!0x1,_0x618ef8['_clearTimer'](_0x5623b1),!_0x618ef8['_webAudio']&&_0x417709['_node']&&!isNaN(_0x417709['_node']['duration'])&&(_0x417709['_node']['currentTime']=_0x1f81f5);
var _0x5e1a37=function(){
_0x618ef8['_emit']('seek',_0x5623b1),_0x39e250&&_0x618ef8['play'](_0x5623b1,!0x0);

};
if(_0x39e250&&!_0x618ef8['_webAudio']){
var _0xd04de8=function(){
_0x618ef8['_playLock']?setTimeout(_0xd04de8,0x0):_0x5e1a37();

};
setTimeout(_0xd04de8,0x0);

}else _0x5e1a37();

}else return _0x618ef8['_webAudio']?(_0x1f81f5=_0x618ef8['playing'](_0x5623b1)?_0x2eb432['ctx']['currentTime']-_0x417709['_playStart']:0x0,_0x417709['_seek']+((_0x417709['_rateSeek']?_0x417709['_rateSeek']-_0x417709['_seek']:0x0)+_0x1f81f5*Math['abs'](_0x417709['_rate']))):_0x417709['_node']['currentTime'];

}return _0x618ef8;

},'playing':function(_0x4affe4){
if('number'===typeof _0x4affe4)return(_0x4affe4=this['_soundById'](_0x4affe4))?!_0x4affe4['_paused']:!0x1;
for(_0x4affe4=0x0;
_0x4affe4<this['_sounds']['length'];
_0x4affe4++)if(!this['_sounds'][_0x4affe4]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x163b0f){
var _0x209c4b=this['_duration'];
return(_0x163b0f=this['_soundById'](_0x163b0f))&&(_0x209c4b=this['_sprite'][_0x163b0f['_sprite']][0x1]/0x3e8),_0x209c4b;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x7c3e07=this['_sounds'],_0x4b1a73=0x0;
_0x4b1a73<_0x7c3e07['length'];
_0x4b1a73++)_0x7c3e07[_0x4b1a73]['_paused']||this['stop'](_0x7c3e07[_0x4b1a73]['_id']),this['_webAudio']||(this['_clearSound'](_0x7c3e07[_0x4b1a73]['_node']),_0x7c3e07[_0x4b1a73]['_node']['removeEventListener']('error',_0x7c3e07[_0x4b1a73]['_errorFn'],!0x1),_0x7c3e07[_0x4b1a73]['_node']['removeEventListener'](_0x2eb432['_canPlayEvent'],_0x7c3e07[_0x4b1a73]['_loadFn'],!0x1),_0x2eb432['_releaseHtml5Audio'](_0x7c3e07[_0x4b1a73]['_node'])),delete _0x7c3e07[_0x4b1a73]['_node'],this['_clearTimer'](_0x7c3e07[_0x4b1a73]['_id']);
_0x4b1a73=_0x2eb432['_howls']['indexOf'](this),0x0<=_0x4b1a73&&_0x2eb432['_howls']['splice'](_0x4b1a73,0x1),_0x7c3e07=!0x0;
for(_0x4b1a73=0x0;
_0x4b1a73<_0x2eb432['_howls']['length'];
_0x4b1a73++)if(_0x2eb432['_howls'][_0x4b1a73]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x2eb432['_howls'][_0x4b1a73]['_src'])){
_0x7c3e07=!0x1;
break;

}return _0x443e3a&&_0x7c3e07&&delete _0x443e3a[this['_src']],_0x2eb432['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x49cd12,_0x3e0112,_0x53b3cd,_0x5bdd5d){
return _0x49cd12=this['_on'+_0x49cd12],'function'===typeof _0x3e0112&&_0x49cd12['push'](_0x5bdd5d?{
'id':_0x53b3cd,'fn':_0x3e0112,'once':_0x5bdd5d
}:{
'id':_0x53b3cd,'fn':_0x3e0112
}),this;

},'off':function(_0x16c90b,_0x511d77,_0x54ae00){
var _0x1c7762=this['_on'+_0x16c90b],_0x512397=0x0;
'number'===typeof _0x511d77&&(_0x54ae00=_0x511d77,_0x511d77=null);
if(_0x511d77||_0x54ae00)for(_0x512397=0x0;
_0x512397<_0x1c7762['length'];
_0x512397++){
if(_0x16c90b=_0x54ae00===_0x1c7762[_0x512397]['id'],_0x511d77===_0x1c7762[_0x512397]['fn']&&_0x16c90b||!_0x511d77&&_0x16c90b){
_0x1c7762['splice'](_0x512397,0x1);
break;

}
}else{
if(_0x16c90b)this['_on'+_0x16c90b]=[];
else{
_0x511d77=Object['keys'](this);
for(_0x512397=0x0;
_0x512397<_0x511d77['length'];
_0x512397++)0x0===_0x511d77[_0x512397]['indexOf']('_on')&&Array['isArray'](this[_0x511d77[_0x512397]])&&(this[_0x511d77[_0x512397]]=[]);

}
}return this;

},'once':function(_0x4fd28a,_0xdc4eef,_0x4e988b){
return this['on'](_0x4fd28a,_0xdc4eef,_0x4e988b,0x1),this;

},'_emit':function(_0x188634,_0x5296ef,_0x50d4a9){
for(var _0x22ffab=this['_on'+_0x188634],_0x59ea9a=_0x22ffab['length']-0x1;
0x0<=_0x59ea9a;
_0x59ea9a--)if(!_0x22ffab[_0x59ea9a]['id']||_0x22ffab[_0x59ea9a]['id']===_0x5296ef||'load'===_0x188634)setTimeout(function(_0x1e5e05){
_0x1e5e05['call'](this,_0x5296ef,_0x50d4a9);

}['bind'](this,_0x22ffab[_0x59ea9a]['fn']),0x0),_0x22ffab[_0x59ea9a]['once']&&this['off'](_0x188634,_0x22ffab[_0x59ea9a]['fn'],_0x22ffab[_0x59ea9a]['id']);
return this['_loadQueue'](_0x188634),this;

},'_loadQueue':function(_0x154642){
if(0x0<this['_queue']['length']){
var _0x464cb5=this['_queue'][0x0];
_0x464cb5['event']===_0x154642&&(this['_queue']['shift'](),this['_loadQueue']()),_0x154642||_0x464cb5['action']();

}return this;

},'_ended':function(_0x4b4120){
var _0x46693a=_0x4b4120['_sprite'];
if(!this['_webAudio']&&_0x4b4120['_node']&&!_0x4b4120['_node']['paused']&&!_0x4b4120['_node']['ended']&&_0x4b4120['_node']['currentTime']<_0x4b4120['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4b4120),0x64),this;
_0x46693a=!(!_0x4b4120['_loop']&&!this['_sprite'][_0x46693a][0x2]),this['_emit']('end',_0x4b4120['_id']),!this['_webAudio']&&_0x46693a&&this['stop'](_0x4b4120['_id'],!0x0)['play'](_0x4b4120['_id']);
if(this['_webAudio']&&_0x46693a){
this['_emit']('play',_0x4b4120['_id']),_0x4b4120['_seek']=_0x4b4120['_start']||0x0,_0x4b4120['_rateSeek']=0x0,_0x4b4120['_playStart']=_0x2eb432['ctx']['currentTime'];
var _0x5e2a8b=0x3e8*(_0x4b4120['_stop']-_0x4b4120['_start'])/Math['abs'](_0x4b4120['_rate']);
this['_endTimers'][_0x4b4120['_id']]=setTimeout(this['_ended']['bind'](this,_0x4b4120),_0x5e2a8b);

}return this['_webAudio']&&!_0x46693a&&(_0x4b4120['_paused']=!0x0,_0x4b4120['_ended']=!0x0,_0x4b4120['_seek']=_0x4b4120['_start']||0x0,_0x4b4120['_rateSeek']=0x0,this['_clearTimer'](_0x4b4120['_id']),this['_cleanBuffer'](_0x4b4120['_node']),_0x2eb432['_autoSuspend']()),!this['_webAudio']&&!_0x46693a&&this['stop'](_0x4b4120['_id'],!0x0),this;

},'_clearTimer':function(_0x3ec2b4){
if(this['_endTimers'][_0x3ec2b4]){
if('function'!==typeof this['_endTimers'][_0x3ec2b4])clearTimeout(this['_endTimers'][_0x3ec2b4]);
else{
var _0x1ff6e6=this['_soundById'](_0x3ec2b4);
_0x1ff6e6&&_0x1ff6e6['_node']&&_0x1ff6e6['_node']['removeEventListener']('ended',this['_endTimers'][_0x3ec2b4],!0x1);

}delete this['_endTimers'][_0x3ec2b4];

}return this;

},'_soundById':function(_0x365029){
for(var _0x44664b=0x0;
_0x44664b<this['_sounds']['length'];
_0x44664b++)if(_0x365029===this['_sounds'][_0x44664b]['_id'])return this['_sounds'][_0x44664b];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x23561f=0x0;
_0x23561f<this['_sounds']['length'];
_0x23561f++)if(this['_sounds'][_0x23561f]['_ended'])return this['_sounds'][_0x23561f]['reset']();
return new _0x124abe(this);

},'_drain':function(){
var _0x571c99=this['_pool'],_0x4b12a4=0x0,_0x5054fc=0x0;
if(!(this['_sounds']['length']<_0x571c99)){
for(_0x5054fc=0x0;
_0x5054fc<this['_sounds']['length'];
_0x5054fc++)this['_sounds'][_0x5054fc]['_ended']&&_0x4b12a4++;
for(_0x5054fc=this['_sounds']['length']-0x1;
0x0<=_0x5054fc&&!(_0x4b12a4<=_0x571c99);
_0x5054fc--)this['_sounds'][_0x5054fc]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5054fc]['_node']&&this['_sounds'][_0x5054fc]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5054fc,0x1),_0x4b12a4--);

}
},'_getSoundIds':function(_0x56e7eb){
if('undefined'===typeof _0x56e7eb){
_0x56e7eb=[];
for(var _0x3a4f3f=0x0;
_0x3a4f3f<this['_sounds']['length'];
_0x3a4f3f++)_0x56e7eb['push'](this['_sounds'][_0x3a4f3f]['_id']);
return _0x56e7eb;

}return[_0x56e7eb];

},'_refreshBuffer':function(_0x19351d){
_0x19351d['_node']['bufferSource']=_0x2eb432['ctx']['createBufferSource'](),_0x19351d['_node']['bufferSource']['buffer']=_0x443e3a[this['_src']],_0x19351d['_panner']?_0x19351d['_node']['bufferSource']['connect'](_0x19351d['_panner']):_0x19351d['_node']['bufferSource']['connect'](_0x19351d['_node']);
if(_0x19351d['_node']['bufferSource']['loop']=_0x19351d['_loop'])_0x19351d['_node']['bufferSource']['loopStart']=_0x19351d['_start']||0x0,_0x19351d['_node']['bufferSource']['loopEnd']=_0x19351d['_stop']||0x0;
return _0x19351d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x19351d['_rate'],_0x2eb432['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x56d142){
var _0x316f43=_0x2eb432['_navigator']&&0x0<=_0x2eb432['_navigator']['vendor']['indexOf']('Apple');
if(_0x2eb432['_scratchBuffer']&&_0x56d142['bufferSource']&&(_0x56d142['bufferSource']['onended']=null,_0x56d142['bufferSource']['disconnect'](0x0),_0x316f43))try{
_0x56d142['bufferSource']['buffer']=_0x2eb432['_scratchBuffer'];

}catch(_0x25f086){

}return _0x56d142['bufferSource']=null,this;

},'_clearSound':function(_0x4b3e7c){
/MSIE |Trident\//['test'](_0x2eb432['_navigator']&&_0x2eb432['_navigator']['userAgent'])||(_0x4b3e7c['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x124abe=function(_0x5c5d05){
this['_parent']=_0x5c5d05,this['init']();

};
_0x124abe['prototype']={
'init':function(){
var _0x470133=this['_parent'];
return this['_muted']=_0x470133['_muted'],this['_loop']=_0x470133['_loop'],this['_volume']=_0x470133['_volume'],this['_rate']=_0x470133['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2eb432['_counter'],_0x470133['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x49d326=this['_parent'],_0x4805f5=_0x2eb432['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x49d326['_webAudio']?(this['_node']='undefined'===typeof _0x2eb432['ctx']['createGain']?_0x2eb432['ctx']['createGainNode']():_0x2eb432['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x4805f5,_0x2eb432['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x2eb432['masterGain'])):_0x2eb432['noAudio']||(this['_node']=_0x2eb432['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x2eb432['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x49d326['_src'],this['_node']['preload']=!0x0===_0x49d326['_preload']?'auto':_0x49d326['_preload'],this['_node']['volume']=_0x4805f5*_0x2eb432['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x4dbeef=this['_parent'];
return this['_muted']=_0x4dbeef['_muted'],this['_loop']=_0x4dbeef['_loop'],this['_volume']=_0x4dbeef['_volume'],this['_rate']=_0x4dbeef['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2eb432['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x24c0d7=this['_parent'];
_0x24c0d7['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x24c0d7['_sprite'])['length']&&(_0x24c0d7['_sprite']={
'__default':[0x0,0x3e8*_0x24c0d7['_duration']]
}),'loaded'!==_0x24c0d7['_state']&&(_0x24c0d7['_state']='loaded',_0x24c0d7['_emit']('load'),_0x24c0d7['_loadQueue']()),this['_node']['removeEventListener'](_0x2eb432['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x443e3a={

},_0x4b4c7a=function(_0x261904,_0x12fbb0){
var _0x23711e=function(){
_0x12fbb0['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x38822f=function(_0x54f4fd){
_0x54f4fd&&0x0<_0x12fbb0['_sounds']['length']?(_0x443e3a[_0x12fbb0['_src']]=_0x54f4fd,_0x5382e5(_0x12fbb0,_0x54f4fd)):_0x23711e();

};
'undefined'!==typeof Promise&&0x1===_0x2eb432['ctx']['decodeAudioData']['length']?_0x2eb432['ctx']['decodeAudioData'](_0x261904)['then'](_0x38822f)['catch'](_0x23711e):_0x2eb432['ctx']['decodeAudioData'](_0x261904,_0x38822f,_0x23711e);

},_0x5382e5=function(_0x49c51f,_0x5cb379){
_0x5cb379&&!_0x49c51f['_duration']&&(_0x49c51f['_duration']=_0x5cb379['duration']),0x0===Object['keys'](_0x49c51f['_sprite'])['length']&&(_0x49c51f['_sprite']={
'__default':[0x0,0x3e8*_0x49c51f['_duration']]
}),'loaded'!==_0x49c51f['_state']&&(_0x49c51f['_state']='loaded',_0x49c51f['_emit']('load'),_0x49c51f['_loadQueue']());

},_0x1f6bfc=function(){
if(_0x2eb432['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x2eb432['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x2eb432['ctx']=new webkitAudioContext():_0x2eb432['usingWebAudio']=!0x1;

}catch(_0x23e475){
_0x2eb432['usingWebAudio']=!0x1;

}_0x2eb432['ctx']||(_0x2eb432['usingWebAudio']=!0x1);
var _0x4ed028=/iP(hone|od|ad)/['test'](_0x2eb432['_navigator']&&_0x2eb432['_navigator']['platform']),_0x16e595=_0x2eb432['_navigator']&&_0x2eb432['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x16e595=_0x16e595?parseInt(_0x16e595[0x1],0xa):null;
_0x4ed028&&_0x16e595&&0x9>_0x16e595&&(_0x4ed028=/safari/['test'](_0x2eb432['_navigator']&&_0x2eb432['_navigator']['userAgent']['toLowerCase']()),_0x2eb432['_navigator']&&!_0x4ed028&&(_0x2eb432['usingWebAudio']=!0x1)),_0x2eb432['usingWebAudio']&&(_0x2eb432['masterGain']='undefined'===typeof _0x2eb432['ctx']['createGain']?_0x2eb432['ctx']['createGainNode']():_0x2eb432['ctx']['createGain'](),_0x2eb432['masterGain']['gain']['setValueAtTime'](_0x2eb432['_muted']?0x0:_0x2eb432['_volume'],_0x2eb432['ctx']['currentTime']),_0x2eb432['masterGain']['connect'](_0x2eb432['ctx']['destination'])),_0x2eb432['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x2eb432,'Howl':_0x978e7f
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x2eb432,exports['Howl']=_0x978e7f),'undefined'!==typeof global?(global['HowlerGlobal']=_0x5b6fd3,global['Howler']=_0x2eb432,global['Howl']=_0x978e7f,global['Sound']=_0x124abe):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x5b6fd3,window['Howler']=_0x2eb432,window['Howl']=_0x978e7f,window['Sound']=_0x124abe);

}()),(function(){
var _0xd5418=(function(){
var _0xe40f3b=!![];
return function(_0x4a9bef,_0xc761b0){
var _0x35c8aa=_0xe40f3b?function(){
if(_0xc761b0){
var _0x273565=_0xc761b0['apply'](_0x4a9bef,arguments);
return _0xc761b0=null,_0x273565;

}
}:function(){

};
return _0xe40f3b=![],_0x35c8aa;

};

}()),_0x22ed4f=_0xd5418(this,function(){
var _0x3142b4=function(){
var _0x58207d;
try{
_0x58207d=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2821f5){
_0x58207d=window;

}return _0x58207d;

},_0x13b823=_0x3142b4(),_0x4fbde2=new RegExp('[GKxAWJOhEuZSLDTZqCHqzLUANHJDEAWURMUHFEXUEVFgRLYwQLJGMWYC]','g'),_0x5ea182='cdGnKxAWJO-hfaEuZSctoLrDTy.maZrkqCHeqztjLUAs.NHJDEcomAWURMUHFEXUEVFgRLYwQLJGMWYC'['replace'](_0x4fbde2,'')['split'](';
'),_0x3866cc,_0xd9ed6,_0x2ff33a,_0x5cecaa,_0x54ea55=function(_0x245b98,_0x5181c1,_0x530ee5){
if(_0x245b98['length']!=_0x5181c1)return![];
for(var _0x139900=0x0;
_0x139900<_0x5181c1;
_0x139900++){
for(var _0x1b3e57=0x0;
_0x1b3e57<_0x530ee5['length'];
_0x1b3e57+=0x2){
if(_0x139900==_0x530ee5[_0x1b3e57]&&_0x245b98['charCodeAt'](_0x139900)!=_0x530ee5[_0x1b3e57+0x1])return![];

}
}return!![];

},_0x28cfbb=function(_0x21b07a,_0xb8814c,_0x29fe6f){
return _0x54ea55(_0xb8814c,_0x29fe6f,_0x21b07a);

},_0x2b6a68=function(_0x53aac1,_0x24ee01,_0x23ca68){
return _0x28cfbb(_0x24ee01,_0x53aac1,_0x23ca68);

},_0x4af366=function(_0x2672f2,_0x30e306,_0x4bb7d2){
return _0x2b6a68(_0x30e306,_0x4bb7d2,_0x2672f2);

};
for(var _0x1ff7ae in _0x13b823){
if(_0x54ea55(_0x1ff7ae,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x3866cc=_0x1ff7ae;
break;

}
}for(var _0x5ca973 in _0x13b823[_0x3866cc]){
if(_0x4af366(0x6,_0x5ca973,[0x5,0x6e,0x0,0x64])){
_0xd9ed6=_0x5ca973;
break;

}
}for(var _0x27936f in _0x13b823[_0x3866cc]){
if(_0x2b6a68(_0x27936f,[0x7,0x6e,0x0,0x6c],0x8)){
_0x2ff33a=_0x27936f;
break;

}
}if(!('~'>_0xd9ed6))for(var _0x19c8f1 in _0x13b823[_0x3866cc][_0x2ff33a]){
if(_0x28cfbb([0x7,0x65,0x0,0x68],_0x19c8f1,0x8)){
_0x5cecaa=_0x19c8f1;
break;

}
}if(!_0x3866cc||!_0x13b823[_0x3866cc])return;
var _0x350e8f=_0x13b823[_0x3866cc][_0xd9ed6],_0x2d16d6=!!_0x13b823[_0x3866cc][_0x2ff33a]&&_0x13b823[_0x3866cc][_0x2ff33a][_0x5cecaa],_0x559dc5=_0x350e8f||_0x2d16d6;
if(!_0x559dc5)return;
var _0x14f164=![];
for(var _0x5a2ea3=0x0;
_0x5a2ea3<_0x5ea182['length'];
_0x5a2ea3++){
var _0xd9ed6=_0x5ea182[_0x5a2ea3],_0x2babcf=_0xd9ed6[0x0]===String['fromCharCode'](0x2e)?_0xd9ed6['slice'](0x1):_0xd9ed6,_0x203035=_0x559dc5['length']-_0x2babcf['length'],_0x34c39d=_0x559dc5['indexOf'](_0x2babcf,_0x203035),_0x54d796=_0x34c39d!==-0x1&&_0x34c39d===_0x203035;
_0x54d796&&((_0x559dc5['length']==_0xd9ed6['length']||_0xd9ed6['indexOf']('.')===0x0)&&(_0x14f164=!![]));

}if(!_0x14f164){
var _0x374f29=new RegExp('[WdfBHYhfjFTRQOjwChOwSmKLOCUi]','g'),_0x4cca56='aWdbofuBtHY:hblankfjFTRQOjwChOwSmKLOCUi'['replace'](_0x374f29,'');
_0x13b823[_0x3866cc][_0x2ff33a]=_0x4cca56;

}
});
_0x22ed4f(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x5660db){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x356b0f=this['_howls']['length']-0x1;
0x0<=_0x356b0f;
_0x356b0f--)this['_howls'][_0x356b0f]['stereo'](_0x5660db);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x2d7aae,_0x5ef0a9,_0x5544e6){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5ef0a9='number'!==typeof _0x5ef0a9?this['_pos'][0x1]:_0x5ef0a9,_0x5544e6='number'!==typeof _0x5544e6?this['_pos'][0x2]:_0x5544e6;
if('number'===typeof _0x2d7aae)this['_pos']=[_0x2d7aae,_0x5ef0a9,_0x5544e6],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x212e1c,_0x4ab499,_0x63c42d,_0xcc0040,_0x293d44,_0x5cfc20){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x353937=this['_orientation'];
_0x4ab499='number'!==typeof _0x4ab499?_0x353937[0x1]:_0x4ab499,_0x63c42d='number'!==typeof _0x63c42d?_0x353937[0x2]:_0x63c42d,_0xcc0040='number'!==typeof _0xcc0040?_0x353937[0x3]:_0xcc0040,_0x293d44='number'!==typeof _0x293d44?_0x353937[0x4]:_0x293d44,_0x5cfc20='number'!==typeof _0x5cfc20?_0x353937[0x5]:_0x5cfc20;
if('number'===typeof _0x212e1c)this['_orientation']=[_0x212e1c,_0x4ab499,_0x63c42d,_0xcc0040,_0x293d44,_0x5cfc20],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x212e1c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x4ab499,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x63c42d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xcc0040,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x293d44,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5cfc20,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x212e1c,_0x4ab499,_0x63c42d,_0xcc0040,_0x293d44,_0x5cfc20);
else return _0x353937;
return this;

};
var _0x456a05=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x49accd){
return this['_orientation']=_0x49accd['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x49accd['stereo']||null,this['_pos']=_0x49accd['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x49accd['coneInnerAngle']?_0x49accd['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x49accd['coneOuterAngle']?_0x49accd['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x49accd['coneOuterGain']?_0x49accd['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x49accd['distanceModel']?_0x49accd['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x49accd['maxDistance']?_0x49accd['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x49accd['panningModel']?_0x49accd['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x49accd['refDistance']?_0x49accd['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x49accd['rolloffFactor']?_0x49accd['rolloffFactor']:0x1
},this['_onstereo']=_0x49accd['onstereo']?[{
'fn':_0x49accd['onstereo']
}]:[],this['_onpos']=_0x49accd['onpos']?[{
'fn':_0x49accd['onpos']
}]:[],this['_onorientation']=_0x49accd['onorientation']?[{
'fn':_0x49accd['onorientation']
}]:[],_0x456a05['call'](this,_0x49accd);

},Howl['prototype']['stereo']=function(_0x580d93,_0x150bf5){
var _0x401eeb=this;
if(!_0x401eeb['_webAudio'])return _0x401eeb;
if('loaded'!==_0x401eeb['_state'])return _0x401eeb['_queue']['push']({
'event':'stereo','action':function(){
_0x401eeb['stereo'](_0x580d93,_0x150bf5);

}
}),_0x401eeb;
var _0x5864ad='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x150bf5){
if('number'===typeof _0x580d93)_0x401eeb['_stereo']=_0x580d93,_0x401eeb['_pos']=[_0x580d93,0x0,0x0];
else return _0x401eeb['_stereo'];

}for(var _0x260b2a=_0x401eeb['_getSoundIds'](_0x150bf5),_0x5cd4a7=0x0;
_0x5cd4a7<_0x260b2a['length'];
_0x5cd4a7++){
var _0x5242ab=_0x401eeb['_soundById'](_0x260b2a[_0x5cd4a7]);
if(_0x5242ab){
if('number'===typeof _0x580d93)_0x5242ab['_stereo']=_0x580d93,_0x5242ab['_pos']=[_0x580d93,0x0,0x0],_0x5242ab['_node']&&(_0x5242ab['_pannerAttr']['panningModel']='equalpower',(!_0x5242ab['_panner']||!_0x5242ab['_panner']['pan'])&&_0x205a43(_0x5242ab,_0x5864ad),'spatial'===_0x5864ad?'undefined'!==typeof _0x5242ab['_panner']['positionX']?(_0x5242ab['_panner']['positionX']['setValueAtTime'](_0x580d93,Howler['ctx']['currentTime']),_0x5242ab['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x5242ab['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x5242ab['_panner']['setPosition'](_0x580d93,0x0,0x0):_0x5242ab['_panner']['pan']['setValueAtTime'](_0x580d93,Howler['ctx']['currentTime'])),_0x401eeb['_emit']('stereo',_0x5242ab['_id']);
else return _0x5242ab['_stereo'];

}
}return _0x401eeb;

},Howl['prototype']['pos']=function(_0x2398d0,_0x287c8f,_0x2339ad,_0x5b5c5f){
var _0xbb7984=this;
if(!_0xbb7984['_webAudio'])return _0xbb7984;
if('loaded'!==_0xbb7984['_state'])return _0xbb7984['_queue']['push']({
'event':'pos','action':function(){
_0xbb7984['pos'](_0x2398d0,_0x287c8f,_0x2339ad,_0x5b5c5f);

}
}),_0xbb7984;
_0x287c8f='number'!==typeof _0x287c8f?0x0:_0x287c8f,_0x2339ad='number'!==typeof _0x2339ad?-0.5:_0x2339ad;
if('undefined'===typeof _0x5b5c5f){
if('number'===typeof _0x2398d0)_0xbb7984['_pos']=[_0x2398d0,_0x287c8f,_0x2339ad];
else return _0xbb7984['_pos'];

}for(var _0x2741b1=_0xbb7984['_getSoundIds'](_0x5b5c5f),_0x326134=0x0;
_0x326134<_0x2741b1['length'];
_0x326134++){
var _0x11482e=_0xbb7984['_soundById'](_0x2741b1[_0x326134]);
if(_0x11482e){
if('number'===typeof _0x2398d0)_0x11482e['_pos']=[_0x2398d0,_0x287c8f,_0x2339ad],_0x11482e['_node']&&((!_0x11482e['_panner']||_0x11482e['_panner']['pan'])&&_0x205a43(_0x11482e,'spatial'),'undefined'!==typeof _0x11482e['_panner']['positionX']?(_0x11482e['_panner']['positionX']['setValueAtTime'](_0x2398d0,Howler['ctx']['currentTime']),_0x11482e['_panner']['positionY']['setValueAtTime'](_0x287c8f,Howler['ctx']['currentTime']),_0x11482e['_panner']['positionZ']['setValueAtTime'](_0x2339ad,Howler['ctx']['currentTime'])):_0x11482e['_panner']['setPosition'](_0x2398d0,_0x287c8f,_0x2339ad)),_0xbb7984['_emit']('pos',_0x11482e['_id']);
else return _0x11482e['_pos'];

}
}return _0xbb7984;

},Howl['prototype']['orientation']=function(_0x29b594,_0x18462e,_0x30ff16,_0x12a239){
var _0x1fc94b=this;
if(!_0x1fc94b['_webAudio'])return _0x1fc94b;
if('loaded'!==_0x1fc94b['_state'])return _0x1fc94b['_queue']['push']({
'event':'orientation','action':function(){
_0x1fc94b['orientation'](_0x29b594,_0x18462e,_0x30ff16,_0x12a239);

}
}),_0x1fc94b;
_0x18462e='number'!==typeof _0x18462e?_0x1fc94b['_orientation'][0x1]:_0x18462e,_0x30ff16='number'!==typeof _0x30ff16?_0x1fc94b['_orientation'][0x2]:_0x30ff16;
if('undefined'===typeof _0x12a239){
if('number'===typeof _0x29b594)_0x1fc94b['_orientation']=[_0x29b594,_0x18462e,_0x30ff16];
else return _0x1fc94b['_orientation'];

}for(var _0x73a6ba=_0x1fc94b['_getSoundIds'](_0x12a239),_0x1fe0f4=0x0;
_0x1fe0f4<_0x73a6ba['length'];
_0x1fe0f4++){
var _0x380eaa=_0x1fc94b['_soundById'](_0x73a6ba[_0x1fe0f4]);
if(_0x380eaa){
if('number'===typeof _0x29b594)_0x380eaa['_orientation']=[_0x29b594,_0x18462e,_0x30ff16],_0x380eaa['_node']&&(_0x380eaa['_panner']||(_0x380eaa['_pos']||(_0x380eaa['_pos']=_0x1fc94b['_pos']||[0x0,0x0,-0.5]),_0x205a43(_0x380eaa,'spatial')),'undefined'!==typeof _0x380eaa['_panner']['orientationX']?(_0x380eaa['_panner']['orientationX']['setValueAtTime'](_0x29b594,Howler['ctx']['currentTime']),_0x380eaa['_panner']['orientationY']['setValueAtTime'](_0x18462e,Howler['ctx']['currentTime']),_0x380eaa['_panner']['orientationZ']['setValueAtTime'](_0x30ff16,Howler['ctx']['currentTime'])):_0x380eaa['_panner']['setOrientation'](_0x29b594,_0x18462e,_0x30ff16)),_0x1fc94b['_emit']('orientation',_0x380eaa['_id']);
else return _0x380eaa['_orientation'];

}
}return _0x1fc94b;

},Howl['prototype']['pannerAttr']=function(){
var _0x1bc1cb=arguments,_0x10f1ed,_0x6d91c7;
if(!this['_webAudio'])return this;
if(0x0===_0x1bc1cb['length'])return this['_pannerAttr'];
if(0x1===_0x1bc1cb['length']){
if('object'===typeof _0x1bc1cb[0x0])_0x10f1ed=_0x1bc1cb[0x0],'undefined'===typeof _0x6d91c7&&(_0x10f1ed['pannerAttr']||(_0x10f1ed['pannerAttr']={
'coneInnerAngle':_0x10f1ed['coneInnerAngle'],'coneOuterAngle':_0x10f1ed['coneOuterAngle'],'coneOuterGain':_0x10f1ed['coneOuterGain'],'distanceModel':_0x10f1ed['distanceModel'],'maxDistance':_0x10f1ed['maxDistance'],'refDistance':_0x10f1ed['refDistance'],'rolloffFactor':_0x10f1ed['rolloffFactor'],'panningModel':_0x10f1ed['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x10f1ed['pannerAttr']['coneInnerAngle']?_0x10f1ed['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x10f1ed['pannerAttr']['coneOuterAngle']?_0x10f1ed['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x10f1ed['pannerAttr']['coneOuterGain']?_0x10f1ed['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x10f1ed['pannerAttr']['distanceModel']?_0x10f1ed['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x10f1ed['pannerAttr']['maxDistance']?_0x10f1ed['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x10f1ed['pannerAttr']['refDistance']?_0x10f1ed['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x10f1ed['pannerAttr']['rolloffFactor']?_0x10f1ed['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x10f1ed['pannerAttr']['panningModel']?_0x10f1ed['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1bc1cb=this['_soundById'](parseInt(_0x1bc1cb[0x0],0xa)))?_0x1bc1cb['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x1bc1cb['length']&&(_0x10f1ed=_0x1bc1cb[0x0],_0x6d91c7=parseInt(_0x1bc1cb[0x1],0xa));
_0x6d91c7=this['_getSoundIds'](_0x6d91c7);
for(var _0x664ff9=0x0;
_0x664ff9<_0x6d91c7['length'];
_0x664ff9++)if(_0x1bc1cb=this['_soundById'](_0x6d91c7[_0x664ff9])){
var _0x5ef6ef=_0x1bc1cb['_pannerAttr'],_0x5ef6ef={
'coneInnerAngle':'undefined'!==typeof _0x10f1ed['coneInnerAngle']?_0x10f1ed['coneInnerAngle']:_0x5ef6ef['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x10f1ed['coneOuterAngle']?_0x10f1ed['coneOuterAngle']:_0x5ef6ef['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x10f1ed['coneOuterGain']?_0x10f1ed['coneOuterGain']:_0x5ef6ef['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x10f1ed['distanceModel']?_0x10f1ed['distanceModel']:_0x5ef6ef['distanceModel'],'maxDistance':'undefined'!==typeof _0x10f1ed['maxDistance']?_0x10f1ed['maxDistance']:_0x5ef6ef['maxDistance'],'refDistance':'undefined'!==typeof _0x10f1ed['refDistance']?_0x10f1ed['refDistance']:_0x5ef6ef['refDistance'],'rolloffFactor':'undefined'!==typeof _0x10f1ed['rolloffFactor']?_0x10f1ed['rolloffFactor']:_0x5ef6ef['rolloffFactor'],'panningModel':'undefined'!==typeof _0x10f1ed['panningModel']?_0x10f1ed['panningModel']:_0x5ef6ef['panningModel']
},_0x50ec0f=_0x1bc1cb['_panner'];
_0x50ec0f?(_0x50ec0f['coneInnerAngle']=_0x5ef6ef['coneInnerAngle'],_0x50ec0f['coneOuterAngle']=_0x5ef6ef['coneOuterAngle'],_0x50ec0f['coneOuterGain']=_0x5ef6ef['coneOuterGain'],_0x50ec0f['distanceModel']=_0x5ef6ef['distanceModel'],_0x50ec0f['maxDistance']=_0x5ef6ef['maxDistance'],_0x50ec0f['refDistance']=_0x5ef6ef['refDistance'],_0x50ec0f['rolloffFactor']=_0x5ef6ef['rolloffFactor'],_0x50ec0f['panningModel']=_0x5ef6ef['panningModel']):(_0x1bc1cb['_pos']||(_0x1bc1cb['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x205a43(_0x1bc1cb,'spatial'));

}return this;

};
var _0x31857f=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x10cd19=this['_parent'];
this['_orientation']=_0x10cd19['_orientation'],this['_stereo']=_0x10cd19['_stereo'],this['_pos']=_0x10cd19['_pos'],this['_pannerAttr']=_0x10cd19['_pannerAttr'],_0x31857f['call'](this),this['_stereo']?_0x10cd19['stereo'](this['_stereo']):this['_pos']&&_0x10cd19['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x1493b4=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0xf6c4a2=this['_parent'];
return this['_orientation']=_0xf6c4a2['_orientation'],this['_stereo']=_0xf6c4a2['_stereo'],this['_pos']=_0xf6c4a2['_pos'],this['_pannerAttr']=_0xf6c4a2['_pannerAttr'],this['_stereo']?_0xf6c4a2['stereo'](this['_stereo']):this['_pos']?_0xf6c4a2['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0xf6c4a2['_refreshBuffer'](this)),_0x1493b4['call'](this);

};
var _0x205a43=function(_0x38ab97,_0xad31c7){
'spatial'===(_0xad31c7||'spatial')?(_0x38ab97['_panner']=Howler['ctx']['createPanner'](),_0x38ab97['_panner']['coneInnerAngle']=_0x38ab97['_pannerAttr']['coneInnerAngle'],_0x38ab97['_panner']['coneOuterAngle']=_0x38ab97['_pannerAttr']['coneOuterAngle'],_0x38ab97['_panner']['coneOuterGain']=_0x38ab97['_pannerAttr']['coneOuterGain'],_0x38ab97['_panner']['distanceModel']=_0x38ab97['_pannerAttr']['distanceModel'],_0x38ab97['_panner']['maxDistance']=_0x38ab97['_pannerAttr']['maxDistance'],_0x38ab97['_panner']['refDistance']=_0x38ab97['_pannerAttr']['refDistance'],_0x38ab97['_panner']['rolloffFactor']=_0x38ab97['_pannerAttr']['rolloffFactor'],_0x38ab97['_panner']['panningModel']=_0x38ab97['_pannerAttr']['panningModel'],'undefined'!==typeof _0x38ab97['_panner']['positionX']?(_0x38ab97['_panner']['positionX']['setValueAtTime'](_0x38ab97['_pos'][0x0],Howler['ctx']['currentTime']),_0x38ab97['_panner']['positionY']['setValueAtTime'](_0x38ab97['_pos'][0x1],Howler['ctx']['currentTime']),_0x38ab97['_panner']['positionZ']['setValueAtTime'](_0x38ab97['_pos'][0x2],Howler['ctx']['currentTime'])):_0x38ab97['_panner']['setPosition'](_0x38ab97['_pos'][0x0],_0x38ab97['_pos'][0x1],_0x38ab97['_pos'][0x2]),'undefined'!==typeof _0x38ab97['_panner']['orientationX']?(_0x38ab97['_panner']['orientationX']['setValueAtTime'](_0x38ab97['_orientation'][0x0],Howler['ctx']['currentTime']),_0x38ab97['_panner']['orientationY']['setValueAtTime'](_0x38ab97['_orientation'][0x1],Howler['ctx']['currentTime']),_0x38ab97['_panner']['orientationZ']['setValueAtTime'](_0x38ab97['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x38ab97['_panner']['setOrientation'](_0x38ab97['_orientation'][0x0],_0x38ab97['_orientation'][0x1],_0x38ab97['_orientation'][0x2])):(_0x38ab97['_panner']=Howler['ctx']['createStereoPanner'](),_0x38ab97['_panner']['pan']['setValueAtTime'](_0x38ab97['_stereo'],Howler['ctx']['currentTime'])),_0x38ab97['_panner']['connect'](_0x38ab97['_node']),_0x38ab97['_paused']||_0x38ab97['_parent']['pause'](_0x38ab97['_id'],!0x0)['play'](_0x38ab97['_id'],!0x0);

};

}()),!function(_0xa7634e,_0x31a7af){
'object'==typeof exports&&'undefined'!=typeof module?_0x31a7af():'function'==typeof define&&define['amd']?define(_0x31a7af):_0x31a7af();

}(0x0,function(){
function _0x46ae0b(_0x5cad54){
var _0x3b518c=this['constructor'];
return this['then'](function(_0x57dab2){
return _0x3b518c['resolve'](_0x5cad54())['then'](function(){
return _0x57dab2;

});

},function(_0x5343ea){
return _0x3b518c['resolve'](_0x5cad54())['then'](function(){
return _0x3b518c['reject'](_0x5343ea);

});

});

}function _0x26b3e4(){

}function _0x60d1ac(_0x2b3bdb){
if(!(this instanceof _0x60d1ac))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x2b3bdb)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x2d7f4e(_0x2b3bdb,this);

}function _0xb09d6d(_0x2cd511,_0x4e2baf){
for(;
0x3===_0x2cd511['_state'];
)_0x2cd511=_0x2cd511['_value'];
0x0!==_0x2cd511['_state']?(_0x2cd511['_handled']=!0x0,_0x60d1ac['_immediateFn'](function(){
var _0x107a29=0x1===_0x2cd511['_state']?_0x4e2baf['onFulfilled']:_0x4e2baf['onRejected'];
if(null!==_0x107a29){
var _0x50a3f8;
try{
_0x50a3f8=_0x107a29(_0x2cd511['_value']);

}catch(_0x5e5fd0){
return void _0x12a93d(_0x4e2baf['promise'],_0x5e5fd0);

}_0x106a97(_0x4e2baf['promise'],_0x50a3f8);

}else(0x1===_0x2cd511['_state']?_0x106a97:_0x12a93d)(_0x4e2baf['promise'],_0x2cd511['_value']);

})):_0x2cd511['_deferreds']['push'](_0x4e2baf);

}function _0x106a97(_0x9a79ba,_0x157483){
try{
if(_0x157483===_0x9a79ba)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x157483&&('object'==typeof _0x157483||'function'==typeof _0x157483)){
var _0x1449a3=_0x157483['then'];
if(_0x157483 instanceof _0x60d1ac)return _0x9a79ba['_state']=0x3,_0x9a79ba['_value']=_0x157483,void _0x3c82ea(_0x9a79ba);
if('function'==typeof _0x1449a3)return void _0x2d7f4e(function(){
_0x1449a3['apply'](_0x157483,arguments);

},_0x9a79ba);

}_0x9a79ba['_state']=0x1,_0x9a79ba['_value']=_0x157483,_0x3c82ea(_0x9a79ba);

}catch(_0x4cbe4b){
_0x12a93d(_0x9a79ba,_0x4cbe4b);

}
}function _0x12a93d(_0x2b08ac,_0x32acbb){
_0x2b08ac['_state']=0x2,_0x2b08ac['_value']=_0x32acbb,_0x3c82ea(_0x2b08ac);

}function _0x3c82ea(_0x2aab6d){
0x2===_0x2aab6d['_state']&&0x0===_0x2aab6d['_deferreds']['length']&&_0x60d1ac['_immediateFn'](function(){
_0x2aab6d['_handled']||_0x60d1ac['_unhandledRejectionFn'](_0x2aab6d['_value']);

});
for(var _0x5623ec=0x0,_0x43d954=_0x2aab6d['_deferreds']['length'];
_0x43d954>_0x5623ec;
_0x5623ec++)_0xb09d6d(_0x2aab6d,_0x2aab6d['_deferreds'][_0x5623ec]);
_0x2aab6d['_deferreds']=null;

}function _0x2d7f4e(_0x23ede3,_0x3dd7e2){
var _0x296922=!0x1;
try{
_0x23ede3(function(_0x4b4bcb){
_0x296922||(_0x296922=!0x0,_0x106a97(_0x3dd7e2,_0x4b4bcb));

},function(_0x299088){
_0x296922||(_0x296922=!0x0,_0x12a93d(_0x3dd7e2,_0x299088));

});

}catch(_0x3f5a81){
_0x296922||(_0x296922=!0x0,_0x12a93d(_0x3dd7e2,_0x3f5a81));

}
}var _0x2a6990=setTimeout;
_0x60d1ac['prototype']['catch']=function(_0x34f1f4){
return this['then'](null,_0x34f1f4);

},_0x60d1ac['prototype']['then']=function(_0x6ddf36,_0x5355cd){
var _0x2c5720=new this['constructor'](_0x26b3e4);
return _0xb09d6d(this,new function(_0x3ec7a1,_0x4fbde4,_0x3118bc){
this['onFulfilled']='function'==typeof _0x3ec7a1?_0x3ec7a1:null,this['onRejected']='function'==typeof _0x4fbde4?_0x4fbde4:null,this['promise']=_0x3118bc;

}(_0x6ddf36,_0x5355cd,_0x2c5720)),_0x2c5720;

},_0x60d1ac['prototype']['finally']=_0x46ae0b,_0x60d1ac['all']=function(_0x58042d){
return new _0x60d1ac(function(_0x15b586,_0x284b1d){
function _0x4a0f1f(_0x16e119,_0x2d8d21){
try{
if(_0x2d8d21&&('object'==typeof _0x2d8d21||'function'==typeof _0x2d8d21)){
var _0x27a0d3=_0x2d8d21['then'];
if('function'==typeof _0x27a0d3)return void _0x27a0d3['call'](_0x2d8d21,function(_0x2db85a){
_0x4a0f1f(_0x16e119,_0x2db85a);

},_0x284b1d);

}_0x32fa33[_0x16e119]=_0x2d8d21,0x0==--_0x65e004&&_0x15b586(_0x32fa33);

}catch(_0x581c1b){
_0x284b1d(_0x581c1b);

}
}if(!_0x58042d||'undefined'==typeof _0x58042d['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x32fa33=Array['prototype']['slice']['call'](_0x58042d);
if(0x0===_0x32fa33['length'])return _0x15b586([]);
for(var _0x65e004=_0x32fa33['length'],_0x374906=0x0;
_0x32fa33['length']>_0x374906;
_0x374906++)_0x4a0f1f(_0x374906,_0x32fa33[_0x374906]);

});

},_0x60d1ac['resolve']=function(_0x49a08a){
return _0x49a08a&&'object'==typeof _0x49a08a&&_0x49a08a['constructor']===_0x60d1ac?_0x49a08a:new _0x60d1ac(function(_0x6bafe2){
_0x6bafe2(_0x49a08a);

});

},_0x60d1ac['reject']=function(_0x3aa4f3){
return new _0x60d1ac(function(_0x4925a0,_0xb0a076){
_0xb0a076(_0x3aa4f3);

});

},_0x60d1ac['race']=function(_0x28e4f6){
return new _0x60d1ac(function(_0x39582d,_0x568943){
for(var _0x2b9c7d=0x0,_0x367114=_0x28e4f6['length'];
_0x367114>_0x2b9c7d;
_0x2b9c7d++)_0x28e4f6[_0x2b9c7d]['then'](_0x39582d,_0x568943);

});

},_0x60d1ac['_immediateFn']='function'==typeof setImmediate&&function(_0x2ced8f){
setImmediate(_0x2ced8f);

}||function(_0x154bac){
_0x2a6990(_0x154bac,0x0);

},_0x60d1ac['_unhandledRejectionFn']=function(_0xf78ce3){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0xf78ce3);

};
var _0x492c25=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x492c25?_0x492c25['Promise']['prototype']['finally']||(_0x492c25['Promise']['prototype']['finally']=_0x46ae0b):_0x492c25['Promise']=_0x60d1ac;

}),(function(){
function _0x46be9c(_0x34fc02,_0x403dd6){
document['addEventListener']?_0x34fc02['addEventListener']('scroll',_0x403dd6,!0x1):_0x34fc02['attachEvent']('scroll',_0x403dd6);

}function _0x20c6c3(_0x48ef29){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x48ef29)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x4e9e62(_0x4fe0c9,_0x2f8da3){
_0x4fe0c9['a']['style']['cssText']='max-width:none;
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
font:'+_0x2f8da3+';
';

}function _0x1dcd17(_0x3f31e1){
var _0x16dfcb=_0x3f31e1['a']['offsetWidth'],_0x1658c1=_0x16dfcb+0x64;
return _0x3f31e1['f']['style']['width']=_0x1658c1+'px',_0x3f31e1['c']['scrollLeft']=_0x1658c1,_0x3f31e1['b']['scrollLeft']=_0x3f31e1['b']['scrollWidth']+0x64,_0x3f31e1['g']!==_0x16dfcb?(_0x3f31e1['g']=_0x16dfcb,!0x0):!0x1;

}function _0x341426(_0x4d329b,_0x438ee0){
function _0x49859b(){
var _0x2a6b54=_0x1d1717;
_0x1dcd17(_0x2a6b54)&&_0x2a6b54['a']['parentNode']&&_0x438ee0(_0x2a6b54['g']);

}var _0x1d1717=_0x4d329b;
_0x46be9c(_0x4d329b['b'],_0x49859b),_0x46be9c(_0x4d329b['c'],_0x49859b),_0x1dcd17(_0x4d329b);

}function _0x5b61b6(_0x2e1f10,_0x6e9cd5){
var _0x4af026=_0x6e9cd5||{

};
this['family']=_0x2e1f10,this['style']=_0x4af026['style']||'normal',this['weight']=_0x4af026['weight']||'normal',this['stretch']=_0x4af026['stretch']||'normal';

}function _0x279126(){
return null===_0x19ca06&&(_0x19ca06=!!document['fonts']),_0x19ca06;

}function _0x4607d4(){
if(null===_0x3e7395){
var _0xa43a40=document['createElement']('div');
try{
_0xa43a40['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3397d1){

}_0x3e7395=''!==_0xa43a40['style']['font'];

}return _0x3e7395;

}function _0x3d86fd(_0x3e41fa,_0x580b0c){
return[_0x3e41fa['style'],_0x3e41fa['weight'],_0x4607d4()?_0x3e41fa['stretch']:'','100px',_0x580b0c]['join']('\x20');

}var _0x1a367b=null,_0x4ebf57=null,_0x3e7395=null,_0x19ca06=null;
_0x5b61b6['prototype']['load']=function(_0x30ab84,_0x240045){
var _0x1e0d02=this,_0x28cda6=_0x30ab84||'BESbswy',_0x148094=0x0,_0x379ed9=_0x240045||0xbb8,_0x52eac7=new Date()['getTime']();
return new Promise(function(_0x5a4d55,_0x2e7403){
var _0x181315;
if(_0x181315=_0x279126())null===_0x4ebf57&&(_0x279126()&&/Apple/['test'](window['navigator']['vendor'])?(_0x181315=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4ebf57=!!_0x181315&&0x25b>parseInt(_0x181315[0x1],0xa)):_0x4ebf57=!0x1),_0x181315=!_0x4ebf57;
if(_0x181315){
_0x181315=new Promise(function(_0x52e8fc,_0x569499){
function _0x2e65c9(){
new Date()['getTime']()-_0x52eac7>=_0x379ed9?_0x569499(Error(''+_0x379ed9+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3d86fd(_0x1e0d02,'\x22'+_0x1e0d02['family']+'\x22'),_0x28cda6)['then'](function(_0x57c1fe){
0x1<=_0x57c1fe['length']?_0x52e8fc():setTimeout(_0x2e65c9,0x19);

},_0x569499);

}_0x2e65c9();

});
var _0x3795c3=new Promise(function(_0x3178a7,_0x32128d){
_0x148094=setTimeout(function(){
_0x32128d(Error(''+_0x379ed9+'ms\x20timeout\x20exceeded'));

},_0x379ed9);

});
Promise['race']([_0x3795c3,_0x181315])['then'](function(){
clearTimeout(_0x148094),_0x5a4d55(_0x1e0d02);

},_0x2e7403);

}else{
var _0x168e0e=function(){
function _0x462f0a(){
var _0x50d313;
if(_0x50d313=-0x1!=_0x22119b&&-0x1!=_0x4c997d||-0x1!=_0x22119b&&-0x1!=_0x15290d||-0x1!=_0x4c997d&&-0x1!=_0x15290d)(_0x50d313=_0x22119b!=_0x4c997d&&_0x22119b!=_0x15290d&&_0x4c997d!=_0x15290d)||(null===_0x1a367b&&(_0x50d313=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1a367b=!!_0x50d313&&(0x218>parseInt(_0x50d313[0x1],0xa)||0x218===parseInt(_0x50d313[0x1],0xa)&&0xb>=parseInt(_0x50d313[0x2],0xa))),_0x50d313=_0x1a367b&&(_0x22119b==_0x23a7f8&&_0x4c997d==_0x23a7f8&&_0x15290d==_0x23a7f8||_0x22119b==_0x4f1cb5&&_0x4c997d==_0x4f1cb5&&_0x15290d==_0x4f1cb5||_0x22119b==_0x355929&&_0x4c997d==_0x355929&&_0x15290d==_0x355929)),_0x50d313=!_0x50d313;
_0x50d313&&(_0x1a072b['parentNode']&&_0x1a072b['parentNode']['removeChild'](_0x1a072b),clearTimeout(_0x148094),_0x5a4d55(_0x1e0d02));

}function _0x190020(){
if(new Date()['getTime']()-_0x52eac7>=_0x379ed9)_0x1a072b['parentNode']&&_0x1a072b['parentNode']['removeChild'](_0x1a072b),_0x2e7403(Error(''+_0x379ed9+'ms\x20timeout\x20exceeded'));
else{
var _0x439358=document['hidden'];
if(!0x0===_0x439358||void 0x0===_0x439358)_0x22119b=_0x43b2e0['a']['offsetWidth'],_0x4c997d=_0x315b12['a']['offsetWidth'],_0x15290d=_0x79b8a4['a']['offsetWidth'],_0x462f0a();
_0x148094=setTimeout(_0x190020,0x32);

}
}var _0x43b2e0=new _0x20c6c3(_0x28cda6),_0x315b12=new _0x20c6c3(_0x28cda6),_0x79b8a4=new _0x20c6c3(_0x28cda6),_0x22119b=-0x1,_0x4c997d=-0x1,_0x15290d=-0x1,_0x23a7f8=-0x1,_0x4f1cb5=-0x1,_0x355929=-0x1,_0x1a072b=document['createElement']('div');
_0x1a072b['dir']='ltr',_0x4e9e62(_0x43b2e0,_0x3d86fd(_0x1e0d02,'sans-serif')),_0x4e9e62(_0x315b12,_0x3d86fd(_0x1e0d02,'serif')),_0x4e9e62(_0x79b8a4,_0x3d86fd(_0x1e0d02,'monospace')),_0x1a072b['appendChild'](_0x43b2e0['a']),_0x1a072b['appendChild'](_0x315b12['a']),_0x1a072b['appendChild'](_0x79b8a4['a']),document['body']['appendChild'](_0x1a072b),_0x23a7f8=_0x43b2e0['a']['offsetWidth'],_0x4f1cb5=_0x315b12['a']['offsetWidth'],_0x355929=_0x79b8a4['a']['offsetWidth'],_0x190020(),_0x341426(_0x43b2e0,function(_0x342061){
_0x22119b=_0x342061,_0x462f0a();

}),_0x4e9e62(_0x43b2e0,_0x3d86fd(_0x1e0d02,'\x22'+_0x1e0d02['family']+'\x22,sans-serif')),_0x341426(_0x315b12,function(_0x27976c){
_0x4c997d=_0x27976c,_0x462f0a();

}),_0x4e9e62(_0x315b12,_0x3d86fd(_0x1e0d02,'\x22'+_0x1e0d02['family']+'\x22,serif')),_0x341426(_0x79b8a4,function(_0x325c4d){
_0x15290d=_0x325c4d,_0x462f0a();

}),_0x4e9e62(_0x79b8a4,_0x3d86fd(_0x1e0d02,'\x22'+_0x1e0d02['family']+'\x22,monospace'));

};
document['body']?_0x168e0e():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4fbd1f(){
document['removeEventListener']('DOMContentLoaded',_0x4fbd1f),_0x168e0e();

}):document['attachEvent']('onreadystatechange',function _0x48aa2e(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x48aa2e),_0x168e0e();

});

}
});

},'object'===typeof module?module['exports']=_0x5b61b6:(window['FontFaceObserver']=_0x5b61b6,window['FontFaceObserver']['prototype']['load']=_0x5b61b6['prototype']['load']);

}()),function(_0x30eac5){
Number['prototype']['map']=function(_0x49205d,_0x16dc48,_0x136c03,_0x311aa3){
return _0x136c03+(_0x311aa3-_0x136c03)*((this-_0x49205d)/(_0x16dc48-_0x49205d));

},Number['prototype']['limit']=function(_0x1fd9d2,_0x49269f){
return Math['min'](_0x49269f,Math['max'](_0x1fd9d2,this));

},Number['prototype']['round']=function(_0xe867fd){
return _0xe867fd=Math['pow'](0xa,_0xe867fd||0x0),Math['round'](this*_0xe867fd)/_0xe867fd;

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
'value':function(_0x5b449a){
for(var _0x11e265=this['length'];
_0x11e265--;
)this[_0x11e265]===_0x5b449a&&this['splice'](_0x11e265,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0xfdbbbb){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x113792=Array['prototype']['slice']['call'](arguments,0x1),_0xba093=this,_0x464e36=function(){

},_0x462b1b=function(){
return _0xba093['apply'](this instanceof _0x464e36&&_0xfdbbbb?this:_0xfdbbbb,_0x113792['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x464e36['prototype']=this['prototype'],_0x462b1b['prototype']=new _0x464e36(),_0x462b1b;

},_0x30eac5['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x30eac5,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x30eac5['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1184b3){
return'#'==_0x1184b3['charAt'](0x0)?document['getElementById'](_0x1184b3['substr'](0x1)):document['getElementsByTagName'](_0x1184b3);

},'$new':function(_0x2df9a5){
return document['createElement'](_0x2df9a5);

},'copy':function(_0x1f7740){
if(!_0x1f7740||'object'!=typeof _0x1f7740||_0x1f7740 instanceof HTMLElement||_0x1f7740 instanceof ig['Class'])return _0x1f7740;
if(_0x1f7740 instanceof Array){
for(var _0x70810d=[],_0x1365de=0x0,_0x55859f=_0x1f7740['length'];
_0x1365de<_0x55859f;
_0x1365de++)_0x70810d[_0x1365de]=ig['copy'](_0x1f7740[_0x1365de]);

}else{
for(_0x1365de in(_0x70810d={

},_0x1f7740))_0x70810d[_0x1365de]=ig['copy'](_0x1f7740[_0x1365de]);

}return _0x70810d;

},'merge':function(_0x2f73ec,_0x1687e8){
for(var _0x56c017 in _0x1687e8){
var _0x1c87a3=_0x1687e8[_0x56c017];
if('object'!=typeof _0x1c87a3||_0x1c87a3 instanceof HTMLElement||_0x1c87a3 instanceof ig['Class']||null===_0x1c87a3)_0x2f73ec[_0x56c017]=_0x1c87a3;
else{
if(!_0x2f73ec[_0x56c017]||'object'!=typeof _0x2f73ec[_0x56c017])_0x2f73ec[_0x56c017]=_0x1c87a3 instanceof Array?[]:{

};
ig['merge'](_0x2f73ec[_0x56c017],_0x1c87a3);

}
}return _0x2f73ec;

},'ksort':function(_0x136f97){
if(!_0x136f97||'object'!=typeof _0x136f97)return[];
var _0x517c5d=[],_0x46f6f3=[],_0x31ffe0;
for(_0x31ffe0 in _0x136f97)_0x517c5d['push'](_0x31ffe0);
_0x517c5d['sort']();
for(_0x31ffe0=0x0;
_0x31ffe0<_0x517c5d['length'];
_0x31ffe0++)_0x46f6f3['push'](_0x136f97[_0x517c5d[_0x31ffe0]]);
return _0x46f6f3;

},'setVendorAttribute':function(_0xdcf1a6,_0x59678c,_0x1e2c4f){
var _0x2e8910=_0x59678c['charAt'](0x0)['toUpperCase']()+_0x59678c['substr'](0x1);
_0xdcf1a6[_0x59678c]=_0xdcf1a6['ms'+_0x2e8910]=_0xdcf1a6['moz'+_0x2e8910]=_0xdcf1a6['webkit'+_0x2e8910]=_0xdcf1a6['o'+_0x2e8910]=_0x1e2c4f;

},'getVendorAttribute':function(_0x34fcef,_0x3b8caa){
var _0x2d9def=_0x3b8caa['charAt'](0x0)['toUpperCase']()+_0x3b8caa['substr'](0x1);
return _0x34fcef[_0x3b8caa]||_0x34fcef['ms'+_0x2d9def]||_0x34fcef['moz'+_0x2d9def]||_0x34fcef['webkit'+_0x2d9def]||_0x34fcef['o'+_0x2d9def];

},'normalizeVendorAttribute':function(_0x31f227,_0x3282ea){
var _0x2e211e=ig['getVendorAttribute'](_0x31f227,_0x3282ea);
!_0x31f227[_0x3282ea]&&_0x2e211e&&(_0x31f227[_0x3282ea]=_0x2e211e);

},'getImagePixels':function(_0x14d957,_0x49b389,_0x1ea26e,_0x2344b5,_0x18e765){
var _0x8ec028=ig['$new']('canvas');
_0x8ec028['width']=_0x14d957['width'],_0x8ec028['height']=_0x14d957['height'];
var _0x3b0e09=_0x8ec028['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x8ec028,_0x3b0e09);
var _0x20e64b=ig['getVendorAttribute'](_0x3b0e09,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x3b0e09,'getImageDataHD');
var _0x4e4cc8=_0x14d957['width']/_0x20e64b,_0x5dd5e2=_0x14d957['height']/_0x20e64b;
return _0x8ec028['width']=Math['ceil'](_0x4e4cc8),_0x8ec028['height']=Math['ceil'](_0x5dd5e2),_0x3b0e09['drawImage'](_0x14d957,0x0,0x0,_0x4e4cc8,_0x5dd5e2),0x1===_0x20e64b?_0x3b0e09['getImageData'](_0x49b389,_0x1ea26e,_0x2344b5,_0x18e765):_0x3b0e09['getImageDataHD'](_0x49b389,_0x1ea26e,_0x2344b5,_0x18e765);

},'module':function(_0x260535){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x260535]&&ig['modules'][_0x260535]['body'])throw'Module\x20\x27'+_0x260535+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x260535,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x260535]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x213cb3){
ig['_current']['body']=_0x213cb3,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x36309e){
ig['resources']['push'](_0x36309e);

},'setNocache':function(_0xbf435f){
ig['nocache']=_0xbf435f?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1ff094,_0x22d7e3){
ig['modules'][_0x1ff094]={
'name':_0x1ff094,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x5d2eab=ig['prefix']+ig['lib']+_0x1ff094['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x441913=ig['$new']('script');
_0x441913['type']='text/javascript',_0x441913['src']=_0x5d2eab,_0x441913['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x441913['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1ff094+'\x20at\x20'+_0x5d2eab+'\x20required\x20from\x20'+_0x22d7e3;

},ig['$']('head')[0x0]['appendChild'](_0x441913);

},'_execModules':function(){
for(var _0x7cd901=!0x1,_0x539484=0x0;
_0x539484<ig['_loadQueue']['length'];
_0x539484++){
for(var _0x2c95fe=ig['_loadQueue'][_0x539484],_0x2a64bb=!0x0,_0x23cbfb=0x0;
_0x23cbfb<_0x2c95fe['requires']['length'];
_0x23cbfb++){
var _0x2a022f=_0x2c95fe['requires'][_0x23cbfb];
ig['modules'][_0x2a022f]?ig['modules'][_0x2a022f]['loaded']||(_0x2a64bb=!0x1):(_0x2a64bb=!0x1,ig['_loadScript'](_0x2a022f,_0x2c95fe['name']));

}_0x2a64bb&&_0x2c95fe['body']&&(ig['_loadQueue']['splice'](_0x539484,0x1),_0x2c95fe['loaded']=!0x0,_0x2c95fe['body'](),_0x7cd901=!0x0,_0x539484--);

}if(_0x7cd901)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x7cd901=[];
for(_0x539484=0x0;
_0x539484<ig['_loadQueue']['length'];
_0x539484++){
_0x2a64bb=[],_0x2a022f=ig['_loadQueue'][_0x539484]['requires'];
for(_0x23cbfb=0x0;
_0x23cbfb<_0x2a022f['length'];
_0x23cbfb++)_0x2c95fe=ig['modules'][_0x2a022f[_0x23cbfb]],(!_0x2c95fe||!_0x2c95fe['loaded'])&&_0x2a64bb['push'](_0x2a022f[_0x23cbfb]);
_0x7cd901['push'](ig['_loadQueue'][_0x539484]['name']+'\x20(requires:\x20'+_0x2a64bb['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x7cd901['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x30eac5['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x30eac5['innerWidth'],'height':_0x30eac5['innerHeight']
},ig['ua']['screen']={
'width':_0x30eac5['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x30eac5['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x30eac5||_0x30eac5['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x30eac5['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x30eac5,'requestAnimationFrame');
if(_0x30eac5['requestAnimationFrame']){
var _0xfac82f=0x1,_0x2aa8fb={

};
_0x30eac5['ig']['setAnimation']=function(_0x3b5847){
var _0x2d21ed=_0xfac82f++;
_0x2aa8fb[_0x2d21ed]=!0x0;
var _0x326772=function(){
_0x2aa8fb[_0x2d21ed]&&(_0x30eac5['requestAnimationFrame'](_0x326772),_0x3b5847());

};
return _0x30eac5['requestAnimationFrame'](_0x326772),_0x2d21ed;

},_0x30eac5['ig']['clearAnimation']=function(_0x594543){
delete _0x2aa8fb[_0x594543];

};

}else _0x30eac5['ig']['setAnimation']=function(_0x51eec9){
return _0x30eac5['setInterval'](_0x51eec9,0x3e8/0x3c);

},_0x30eac5['ig']['clearAnimation']=function(_0x43b6e0){
_0x30eac5['clearInterval'](_0x43b6e0);

};
var _0x4af02f=!0x1,_0x9bc39d=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x891f9b=0x0;
_0x30eac5['ig']['Class']=function(){

};
var _0x2c8d50=function(_0x2f5130){
var _0x1ad5e2=this['prototype'],_0x585801={

},_0x1c9224;
for(_0x1c9224 in _0x2f5130)'function'==typeof _0x2f5130[_0x1c9224]&&'function'==typeof _0x1ad5e2[_0x1c9224]&&_0x9bc39d['test'](_0x2f5130[_0x1c9224])?(_0x585801[_0x1c9224]=_0x1ad5e2[_0x1c9224],_0x1ad5e2[_0x1c9224]=function(_0x4b359a,_0x5713af){
return function(){
var _0x53def4=this['parent'];
this['parent']=_0x585801[_0x4b359a];
var _0x4f4197=_0x5713af['apply'](this,arguments);
return this['parent']=_0x53def4,_0x4f4197;

};

}(_0x1c9224,_0x2f5130[_0x1c9224])):_0x1ad5e2[_0x1c9224]=_0x2f5130[_0x1c9224];

};
_0x30eac5['ig']['Class']['extend']=function(_0x23c5f5){
function _0x28a08f(){
if(!_0x4af02f){
if(this['staticInstantiate']){
var _0x6ea2c0=this['staticInstantiate']['apply'](this,arguments);
if(_0x6ea2c0)return _0x6ea2c0;

}for(var _0x1cf080 in this)'object'==typeof this[_0x1cf080]&&(this[_0x1cf080]=ig['copy'](this[_0x1cf080]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x4c3483=this['prototype'];
_0x4af02f=!0x0;
var _0x1309e0=new this();
_0x4af02f=!0x1;
for(var _0x17bb93 in _0x23c5f5)_0x1309e0[_0x17bb93]='function'==typeof _0x23c5f5[_0x17bb93]&&'function'==typeof _0x4c3483[_0x17bb93]&&_0x9bc39d['test'](_0x23c5f5[_0x17bb93])?function(_0x98a6c9,_0x1b0a19){
return function(){
var _0x3d3ee7=this['parent'];
this['parent']=_0x4c3483[_0x98a6c9];
var _0x1111c9=_0x1b0a19['apply'](this,arguments);
return this['parent']=_0x3d3ee7,_0x1111c9;

};

}(_0x17bb93,_0x23c5f5[_0x17bb93]):_0x23c5f5[_0x17bb93];
return _0x28a08f['prototype']=_0x1309e0,_0x28a08f['prototype']['constructor']=_0x28a08f,_0x28a08f['extend']=_0x30eac5['ig']['Class']['extend'],_0x28a08f['inject']=_0x2c8d50,_0x28a08f['classId']=_0x1309e0['classId']=++_0x891f9b,_0x28a08f;

},_0x30eac5['ImpactMixin']&&ig['merge'](ig,_0x30eac5['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5d5767){
return ig['Image']['cache'][_0x5d5767]||null;

},'init':function(_0x16f0f1){
this['path']=_0x16f0f1,this['load']();

},'load':function(_0x19fbe8){
this['loaded']?_0x19fbe8&&_0x19fbe8(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x19fbe8||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x12f203){
var _0x385557=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x34efa4=this['width']*_0x12f203,_0x12d733=this['height']*_0x12f203,_0x231e3c=ig['$new']('canvas');
_0x231e3c['width']=_0x34efa4,_0x231e3c['height']=_0x12d733;
for(var _0x37c23b=_0x231e3c['getContext']('2d'),_0x493d46=_0x37c23b['getImageData'](0x0,0x0,_0x34efa4,_0x12d733),_0x42d5fb=0x0;
_0x42d5fb<_0x12d733;
_0x42d5fb++)for(var _0x34c758=0x0;
_0x34c758<_0x34efa4;
_0x34c758++){
var _0x39c3f0=0x4*(Math['floor'](_0x42d5fb/_0x12f203)*this['width']+Math['floor'](_0x34c758/_0x12f203)),_0x21cad7=0x4*(_0x42d5fb*_0x34efa4+_0x34c758);
_0x493d46['data'][_0x21cad7]=_0x385557['data'][_0x39c3f0],_0x493d46['data'][_0x21cad7+0x1]=_0x385557['data'][_0x39c3f0+0x1],_0x493d46['data'][_0x21cad7+0x2]=_0x385557['data'][_0x39c3f0+0x2],_0x493d46['data'][_0x21cad7+0x3]=_0x385557['data'][_0x39c3f0+0x3];

}_0x37c23b['putImageData'](_0x493d46,0x0,0x0),this['data']=_0x231e3c;

},'draw':function(_0x1f6325,_0x2ff0cb,_0x598831,_0x505f33,_0x4a4d67,_0x2e3c7a){
if(this['loaded']){
var _0x362999=ig['system']['scale'];
_0x4a4d67=(_0x4a4d67?_0x4a4d67:this['width'])*_0x362999,_0x2e3c7a=(_0x2e3c7a?_0x2e3c7a:this['height'])*_0x362999,ig['system']['context']['drawImage'](this['data'],_0x598831?_0x598831*_0x362999:0x0,_0x505f33?_0x505f33*_0x362999:0x0,_0x4a4d67,_0x2e3c7a,ig['system']['getDrawPos'](_0x1f6325),ig['system']['getDrawPos'](_0x2ff0cb),_0x4a4d67,_0x2e3c7a),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1ebbe8,_0x12ac69,_0x2399e9,_0x368bfb,_0x38ef64,_0x41b20f,_0x4262fc){
_0x38ef64=_0x38ef64?_0x38ef64:_0x368bfb;
if(this['loaded']&&!(_0x368bfb>this['width']||_0x38ef64>this['height'])){
var _0x59ecc4=ig['system']['scale'],_0x1dcadf=Math['floor'](_0x368bfb*_0x59ecc4),_0x8594d6=Math['floor'](_0x38ef64*_0x59ecc4),_0x25741e=_0x41b20f?-0x1:0x1,_0xec7e7b=_0x4262fc?-0x1:0x1;
if(_0x41b20f||_0x4262fc)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x25741e,_0xec7e7b);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x2399e9*_0x368bfb)%this['width']*_0x59ecc4,Math['floor'](_0x2399e9*_0x368bfb/this['width'])*_0x38ef64*_0x59ecc4,_0x1dcadf,_0x8594d6,ig['system']['getDrawPos'](_0x1ebbe8)*_0x25741e-(_0x41b20f?_0x1dcadf:0x0),ig['system']['getDrawPos'](_0x12ac69)*_0xec7e7b-(_0x4262fc?_0x8594d6:0x0),_0x1dcadf,_0x8594d6),(_0x41b20f||_0x4262fc)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x293273 in ig['Image']['cache'])ig['Image']['cache'][_0x293273]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x8b5fa1){
this['_loadMetrics'](this['data']),this['parent'](_0x8b5fa1),this['height']-=0x2;

},'widthForString':function(_0x5a93f9){
if(-0x1!==_0x5a93f9['indexOf']('\x0a')){
_0x5a93f9=_0x5a93f9['split']('\x0a');
for(var _0x428fe9=0x0,_0x42fff8=0x0;
_0x42fff8<_0x5a93f9['length'];
_0x42fff8++)_0x428fe9=Math['max'](_0x428fe9,this['_widthForLine'](_0x5a93f9[_0x42fff8]));
return _0x428fe9;

}return this['_widthForLine'](_0x5a93f9);

},'_widthForLine':function(_0xd75b0c){
for(var _0x12833d=0x0,_0x4f3d8a=0x0;
_0x4f3d8a<_0xd75b0c['length'];
_0x4f3d8a++)_0x12833d+=this['widthMap'][_0xd75b0c['charCodeAt'](_0x4f3d8a)-this['firstChar']];
return 0x0<_0xd75b0c['length']&&(_0x12833d+=this['letterSpacing']*(_0xd75b0c['length']-0x1)),_0x12833d;

},'heightForString':function(_0x27c01b){
return _0x27c01b['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0xb3894c,_0x4ff064,_0x405b5f,_0x4bbae7){
'string'!=typeof _0xb3894c&&(_0xb3894c=_0xb3894c['toString']());
if(-0x1!==_0xb3894c['indexOf']('\x0a')){
_0xb3894c=_0xb3894c['split']('\x0a');
for(var _0x206f22=this['height']+this['lineSpacing'],_0x2b2353=0x0;
_0x2b2353<_0xb3894c['length'];
_0x2b2353++)this['draw'](_0xb3894c[_0x2b2353],_0x4ff064,_0x405b5f+_0x2b2353*_0x206f22,_0x4bbae7);

}else{
if(_0x4bbae7==ig['Font']['ALIGN']['RIGHT']||_0x4bbae7==ig['Font']['ALIGN']['CENTER'])_0x2b2353=this['_widthForLine'](_0xb3894c),_0x4ff064-=_0x4bbae7==ig['Font']['ALIGN']['CENTER']?_0x2b2353/0x2:_0x2b2353;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2b2353=0x0;
_0x2b2353<_0xb3894c['length'];
_0x2b2353++)_0x4bbae7=_0xb3894c['charCodeAt'](_0x2b2353),_0x4ff064+=this['_drawChar'](_0x4bbae7-this['firstChar'],_0x4ff064,_0x405b5f);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0xb3894c['length'];

}
},'_drawChar':function(_0x3bee81,_0x3d016f,_0x252f90){
if(!this['loaded']||0x0>_0x3bee81||_0x3bee81>=this['indices']['length'])return 0x0;
var _0x2d979d=ig['system']['scale'],_0x3d8455=this['widthMap'][_0x3bee81]*_0x2d979d,_0x1eaa6a=this['height']*_0x2d979d;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x3bee81]*_0x2d979d,0x0,_0x3d8455,_0x1eaa6a,ig['system']['getDrawPos'](_0x3d016f),ig['system']['getDrawPos'](_0x252f90),_0x3d8455,_0x1eaa6a),this['widthMap'][_0x3bee81]+this['letterSpacing'];

},'_loadMetrics':function(_0x1de9a5){
this['widthMap']=[],this['indices']=[];
for(var _0x3d4858=ig['getImagePixels'](_0x1de9a5,0x0,_0x1de9a5['height']-0x1,_0x1de9a5['width'],0x1),_0x13a229=0x0,_0x11d11c=0x0;
_0x11d11c<_0x1de9a5['width'];
_0x11d11c++){
var _0x5df59d=0x4*_0x11d11c+0x3;
0x7f<_0x3d4858['data'][_0x5df59d]?_0x13a229++:0x80>_0x3d4858['data'][_0x5df59d]&&_0x13a229&&(this['widthMap']['push'](_0x13a229),this['indices']['push'](_0x11d11c-_0x13a229),_0x13a229=0x0);

}this['widthMap']['push'](_0x13a229),this['indices']['push'](_0x11d11c-_0x13a229);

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
for(var _0xfa79ca=new Audio(),_0xb84211=0x0;
_0xb84211<ig['Sound']['use']['length'];
_0xb84211++){
var _0x305e0e=ig['Sound']['use'][_0xb84211];
if(_0xfa79ca['canPlayType'](_0x305e0e['mime'])){
this['format']=_0x305e0e;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x4fb98e=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x53a05e=this['audioContext']['createBufferSource']();
_0x53a05e['buffer']=_0x4fb98e,_0x53a05e['connect'](this['audioContext']['destination']),_0x53a05e['start'](0x0);

},'load':function(_0x322450,_0x1033fd,_0x105a94){
return _0x1033fd&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x322450,_0x1033fd,_0x105a94):this['loadHTML5Audio'](_0x322450,_0x1033fd,_0x105a94);

},'loadWebAudio':function(_0x5696ad,_0xdf513f,_0x3840c4){
_0xdf513f=ig['prefix']+_0x5696ad['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5696ad])return this['clips'][_0x5696ad];
var _0x3721d3=new ig['Sound']['WebAudioSource']();
this['clips'][_0x5696ad]=_0x3721d3;
var _0x2e9273=new XMLHttpRequest();
_0x2e9273['open']('GET',_0xdf513f,!0x0),_0x2e9273['responseType']='arraybuffer';
var _0x255bfc=this;
return _0x2e9273['onload']=function(_0x28f0c0){
_0x255bfc['audioContext']['decodeAudioData'](_0x2e9273['response'],function(_0x427c4a){
_0x3721d3['buffer']=_0x427c4a,_0x3840c4&&_0x3840c4(_0x5696ad,!0x0,_0x28f0c0);

},function(_0x1055bf){
_0x3840c4&&_0x3840c4(_0x5696ad,!0x1,_0x1055bf);

});

},_0x2e9273['onerror']=function(_0x3f61c2){
_0x3840c4&&_0x3840c4(_0x5696ad,!0x1,_0x3f61c2);

},_0x2e9273['send'](),_0x3721d3;

},'loadHTML5Audio':function(_0x5b6527,_0x1e2fdf,_0x37952a){
var _0x774381=ig['prefix']+_0x5b6527['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5b6527]){
if(this['clips'][_0x5b6527]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x5b6527];
if(_0x1e2fdf&&this['clips'][_0x5b6527]['length']<ig['Sound']['channels'])for(_0x1e2fdf=this['clips'][_0x5b6527]['length'];
_0x1e2fdf<ig['Sound']['channels'];
_0x1e2fdf++){
var _0x2d4328=new Audio(_0x774381);
_0x2d4328['load'](),this['clips'][_0x5b6527]['push'](_0x2d4328);

}return this['clips'][_0x5b6527][0x0];

}var _0x2f5037=new Audio(_0x774381);
_0x37952a&&(ig['ua']['mobile']?setTimeout(function(){
_0x37952a(_0x5b6527,!0x0,null);

},0x0):(_0x2f5037['addEventListener']('canplaythrough',function _0x1d93b7(_0x400714){
_0x2f5037['removeEventListener']('canplaythrough',_0x1d93b7,!0x1),_0x37952a(_0x5b6527,!0x0,_0x400714);

},!0x1),_0x2f5037['addEventListener']('error',function(_0x303c39){
_0x37952a(_0x5b6527,!0x1,_0x303c39);

},!0x1))),_0x2f5037['preload']='auto',_0x2f5037['load'](),this['clips'][_0x5b6527]=[_0x2f5037];
if(_0x1e2fdf){
for(_0x1e2fdf=0x1;
_0x1e2fdf<ig['Sound']['channels'];
_0x1e2fdf++)_0x2d4328=new Audio(_0x774381),_0x2d4328['load'](),this['clips'][_0x5b6527]['push'](_0x2d4328);

}return _0x2f5037;

},'get':function(_0x42a601){
if((_0x42a601=this['clips'][_0x42a601])&&_0x42a601 instanceof ig['Sound']['WebAudioSource'])return _0x42a601;
for(var _0x78d7d2=0x0,_0x1b5c89;
_0x1b5c89=_0x42a601[_0x78d7d2++];
)if(_0x1b5c89['paused']||_0x1b5c89['ended'])return _0x1b5c89['ended']&&(_0x1b5c89['currentTime']=0x0),_0x1b5c89;
return _0x42a601[0x0]['pause'](),_0x42a601[0x0]['currentTime']=0x0,_0x42a601[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x31de6b,_0x50e741){
if(ig['Sound']['enabled']){
var _0x216e7a=_0x31de6b instanceof ig['Sound']?_0x31de6b['path']:_0x31de6b,_0x2b0163=ig['soundManager']['load'](_0x216e7a,!0x1);
if(_0x2b0163 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x216e7a+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x2b0163['loop']=this['_loop'],_0x2b0163['volume']=this['_volume'],_0x2b0163['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x2b0163),_0x50e741&&(this['namedTracks'][_0x50e741]=_0x2b0163),this['currentTrack']||(this['currentTrack']=_0x2b0163);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x47cd03){
if(_0x47cd03&&this['namedTracks'][_0x47cd03])_0x47cd03=this['namedTracks'][_0x47cd03],_0x47cd03!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x47cd03);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1b1274){
this['_loop']=_0x1b1274;
for(var _0x290810 in this['tracks'])this['tracks'][_0x290810]['loop']=_0x1b1274;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x47d0d4){
this['_volume']=_0x47d0d4['limit'](0x0,0x1);
for(var _0x9d7e1c in this['tracks'])this['tracks'][_0x9d7e1c]['volume']=this['_volume'];

},'fadeOut':function(_0x37dda5){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x37dda5),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x596b3a=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x596b3a?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x596b3a;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x5edb98,_0x25d885){
this['path']=_0x5edb98,this['multiChannel']=!0x1!==_0x25d885,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5b514f){
this['_loop']=_0x5b514f,this['currentClip']&&(this['currentClip']['loop']=_0x5b514f);

},'load':function(_0x3411d0){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x3411d0):ig['addResource'](this):_0x3411d0&&_0x3411d0(this['path'],!0x0);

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
var _0x3de7d2=ig['soundManager']['audioContext']['createBufferSource']();
_0x3de7d2['buffer']=this['buffer'],_0x3de7d2['connect'](this['gain']),_0x3de7d2['loop']=this['_loop'];
var _0x32eae5=this;
this['sources']['push'](_0x3de7d2),_0x3de7d2['onended']=function(){
_0x32eae5['sources']['erase'](_0x3de7d2);

},_0x3de7d2['start'](0x0);

}
},'pause':function(){
for(var _0x1e4aed=0x0;
_0x1e4aed<this['sources']['length'];
_0x1e4aed++)try{
this['sources'][_0x1e4aed]['stop']();

}catch(_0x2b7f9d){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x47b882){
this['_loop']=_0x47b882;
for(var _0x4e4d78=0x0;
_0x4e4d78<this['sources']['length'];
_0x4e4d78++)this['sources'][_0x4e4d78]['loop']=_0x47b882;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x557252){
this['gain']['gain']['value']=_0x557252;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x24ac50,_0x58b6e3){
this['gameClass']=_0x24ac50,this['resources']=_0x58b6e3,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x38d8a4=0x0;
_0x38d8a4<this['resources']['length'];
_0x38d8a4++)this['_unloaded']['push'](this['resources'][_0x38d8a4]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2d236d=0x0;
_0x2d236d<this['resources']['length'];
_0x2d236d++)this['loadResource'](this['resources'][_0x2d236d]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x5cc21a){
_0x5cc21a['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x51ae1d=ig['system']['scale'],_0x463175=(0.6*ig['system']['width'])['floor'](),_0x2d681d=(0.1*ig['system']['height'])['floor'](),_0x4404e3=(0.5*ig['system']['width']-_0x463175/0x2)['floor'](),_0x57ccc3=(0.5*ig['system']['height']-_0x2d681d/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x4404e3*_0x51ae1d,_0x57ccc3*_0x51ae1d,_0x463175*_0x51ae1d,_0x2d681d*_0x51ae1d),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x4404e3*_0x51ae1d+_0x51ae1d,_0x57ccc3*_0x51ae1d+_0x51ae1d,_0x463175*_0x51ae1d-_0x51ae1d-_0x51ae1d,_0x2d681d*_0x51ae1d-_0x51ae1d-_0x51ae1d),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x4404e3*_0x51ae1d,_0x57ccc3*_0x51ae1d,_0x463175*_0x51ae1d*this['_drawStatus'],_0x2d681d*_0x51ae1d);

},'_loadCallback':function(_0x99e1e7,_0x5108dd){
if(_0x5108dd)this['_unloaded']['erase'](_0x99e1e7);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x99e1e7;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x37994d){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x37994d||0x0;

},'set':function(_0x4079fa){
this['target']=_0x4079fa||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x3a172d=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x3a172d;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x5b810e=Date['now']();
ig['Timer']['time']+=Math['min']((_0x5b810e-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x5b810e;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4f7ad2,_0x267747,_0x3bf1ac,_0x189d69,_0x4c0bf6){
this['fps']=_0x267747,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x4f7ad2),this['resize'](_0x3bf1ac,_0x189d69,_0x4c0bf6),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x188479,_0x912204,_0x5b2a7a){
this['width']=_0x188479,this['height']=_0x912204,this['scale']=_0x5b2a7a||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0xef9d9f){
this['running']?this['newGameClass']=_0xef9d9f:this['setGameNow'](_0xef9d9f);

},'setGameNow':function(_0xb21624){
ig['game']=new _0xb21624(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0xf36705){
if('function'==typeof _0xf36705['run'])this['delegate']=_0xf36705,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x1a7065){
this['context']['fillStyle']=_0x1a7065,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x40c866){
return Math['round'](_0x40c866)*this['scale'];

},'SMOOTH':function(_0x375c12){
return Math['round'](_0x375c12*this['scale']);

},'SUBPIXEL':function(_0x35ba05){
return _0x35ba05*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x318bdc,_0x4c905b){
ig['setVendorAttribute'](_0x4c905b,'imageSmoothingEnabled',!0x1),_0x318bdc['style']['imageRendering']='-moz-crisp-edges',_0x318bdc['style']['imageRendering']='-o-crisp-edges',_0x318bdc['style']['imageRendering']='-webkit-optimize-contrast',_0x318bdc['style']['imageRendering']='crisp-edges',_0x318bdc['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4cc718,_0x115274){
ig['setVendorAttribute'](_0x115274,'imageSmoothingEnabled',!0x0),_0x4cc718['style']['imageRendering']='',_0x4cc718['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x320120){
var _0x4a7506=this['bindings'][0x0>_0x320120['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4a7506&&(this['actions'][_0x4a7506]=!0x0,this['presses'][_0x4a7506]=!0x0,this['delayedKeyup'][_0x4a7506]=!0x0,_0x320120['stopPropagation'](),_0x320120['preventDefault']());

},'mousemove':function(_0x545674){
var _0x28733a=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x161976={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x161976=ig['system']['canvas']['getBoundingClientRect']()),_0x545674=_0x545674['touches']?_0x545674['touches'][0x0]:_0x545674,this['mouse']['x']=(_0x545674['clientX']-_0x161976['left'])/_0x28733a,this['mouse']['y']=(_0x545674['clientY']-_0x161976['top'])/_0x28733a;

},'contextmenu':function(_0x1fac62){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x1fac62['stopPropagation'](),_0x1fac62['preventDefault']());

},'keydown':function(_0x24415c){
var _0x38499b=_0x24415c['target']['tagName'];
if(!('INPUT'==_0x38499b||'TEXTAREA'==_0x38499b)){
if(_0x38499b='keydown'==_0x24415c['type']?_0x24415c['keyCode']:0x2==_0x24415c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x38499b&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x24415c['type']||'mousedown'==_0x24415c['type'])&&this['mousemove'](_0x24415c),_0x38499b=this['bindings'][_0x38499b])this['actions'][_0x38499b]=!0x0,this['locks'][_0x38499b]||(this['presses'][_0x38499b]=!0x0,this['locks'][_0x38499b]=!0x0),_0x24415c['preventDefault']();

}
},'keyup':function(_0x95e120){
var _0x341245=_0x95e120['target']['tagName'];
if(!('INPUT'==_0x341245||'TEXTAREA'==_0x341245)){
if(_0x341245=this['bindings']['keyup'==_0x95e120['type']?_0x95e120['keyCode']:0x2==_0x95e120['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x341245]=!0x0,_0x95e120['preventDefault']();

}
},'devicemotion':function(_0x1c667e){
this['accel']=_0x1c667e['accelerationIncludingGravity'];

},'bind':function(_0x343442,_0x18a421){
0x0>_0x343442?this['initMouse']():0x0<_0x343442&&this['initKeyboard'](),this['bindings'][_0x343442]=_0x18a421;

},'bindTouch':function(_0x38d332,_0x298673){
var _0x2b0e99=ig['$'](_0x38d332),_0x13eaf1=this;
_0x2b0e99['addEventListener']('touchstart',function(_0xae5c0c){
_0x13eaf1['touchStart'](_0xae5c0c,_0x298673);

},!0x1),_0x2b0e99['addEventListener']('touchend',function(_0x5e3f91){
_0x13eaf1['touchEnd'](_0x5e3f91,_0x298673);

},!0x1),_0x2b0e99['addEventListener']('MSPointerDown',function(_0x54c460){
_0x13eaf1['touchStart'](_0x54c460,_0x298673);

},!0x1),_0x2b0e99['addEventListener']('MSPointerUp',function(_0x331f6d){
_0x13eaf1['touchEnd'](_0x331f6d,_0x298673);

},!0x1);

},'unbind':function(_0xe485ce){
this['delayedKeyup'][this['bindings'][_0xe485ce]]=!0x0,this['bindings'][_0xe485ce]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x5998eb){
return this['actions'][_0x5998eb];

},'pressed':function(_0x1bce67){
return this['presses'][_0x1bce67];

},'released':function(_0x10851e){
return!!this['delayedKeyup'][_0x10851e];

},'clearPressed':function(){
for(var _0x4cd96e in this['delayedKeyup'])this['actions'][_0x4cd96e]=!0x1,this['locks'][_0x4cd96e]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x3fa19a,_0x3ed365){
return this['actions'][_0x3ed365]=!0x0,this['presses'][_0x3ed365]=!0x0,_0x3fa19a['stopPropagation'](),_0x3fa19a['preventDefault'](),!0x1;

},'touchEnd':function(_0x39c8b2,_0x34449f){
return this['delayedKeyup'][_0x34449f]=!0x0,_0x39c8b2['stopPropagation'](),_0x39c8b2['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x32e2a7,_0x5c4edc,_0x3c94d9,_0x64279b,_0x5dc4a9,_0x3f7da6,_0x277e77){
ig['system']=new ig['System'](_0x32e2a7,_0x3c94d9,_0x64279b,_0x5dc4a9,_0x3f7da6||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x277e77||ig['Loader'])(_0x5c4edc,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3057ce,_0x59ea09,_0x1e60b0){
this['width']=_0x59ea09,this['height']=_0x1e60b0,this['image']=new ig['Image'](_0x3057ce);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x448d26,_0x34c47b,_0x5d380e,_0x1f8138){
this['sheet']=_0x448d26,this['pivot']={
'x':_0x448d26['width']/0x2,'y':_0x448d26['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x34c47b,this['sequence']=_0x5d380e,this['stop']=!!_0x1f8138,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x416085){
this['timer']['set'](this['frameTime']*-_0x416085-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3ef00d=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3ef00d/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3ef00d%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x10af1b,_0x128254){
var _0x291698=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x10af1b>ig['system']['width']||_0x128254>ig['system']['height']||(0x0>_0x10af1b+_0x291698||0x0>_0x128254+_0x291698)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x10af1b,_0x128254,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x10af1b+this['pivot']['x']),ig['system']['getDrawPos'](_0x128254+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x33dfb6,_0x31e3a6,_0x4764cb){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x33dfb6,this['pos']['y']=this['last']['y']=_0x31e3a6,ig['merge'](this,_0x4764cb);

},'reset':function(_0x431913,_0x8d2d91,_0x2b75a8){
var _0x4c5c9b=this['constructor']['prototype'];
this['pos']['x']=_0x431913,this['pos']['y']=_0x8d2d91,this['last']['x']=_0x431913,this['last']['y']=_0x8d2d91,this['vel']['x']=_0x4c5c9b['vel']['x'],this['vel']['y']=_0x4c5c9b['vel']['y'],this['accel']['x']=_0x4c5c9b['accel']['x'],this['accel']['y']=_0x4c5c9b['accel']['y'],this['health']=_0x4c5c9b['health'],this['_killed']=_0x4c5c9b['_killed'],this['standing']=_0x4c5c9b['standing'],this['type']=_0x4c5c9b['type'],this['checkAgainst']=_0x4c5c9b['checkAgainst'],this['collides']=_0x4c5c9b['collides'],ig['merge'](this,_0x2b75a8);

},'addAnim':function(_0x4c2db9,_0x569572,_0x341650,_0x46006c){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4c2db9+'\x20to.';
return _0x569572=new ig['Animation'](this['animSheet'],_0x569572,_0x341650,_0x46006c),this['anims'][_0x4c2db9]=_0x569572,this['currentAnim']||(this['currentAnim']=_0x569572),_0x569572;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3912f6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3912f6),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x267e0e,_0x1d8992,_0x282448,_0x33330c){
return _0x1d8992?(_0x267e0e+_0x1d8992*ig['system']['tick'])['limit'](-_0x33330c,_0x33330c):_0x282448?(_0x1d8992=_0x282448*ig['system']['tick'],0x0<_0x267e0e-_0x1d8992?_0x267e0e-_0x1d8992:0x0>_0x267e0e+_0x1d8992?_0x267e0e+_0x1d8992:0x0):_0x267e0e['limit'](-_0x33330c,_0x33330c);

},'handleMovementTrace':function(_0x21b4b8){
this['standing']=!0x1,_0x21b4b8['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x21b4b8['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x21b4b8['collision']['slope']){
var _0x5692aa=_0x21b4b8['collision']['slope'];
if(0x0<this['bounciness']){
var _0x42dd60=this['vel']['x']*_0x5692aa['nx']+this['vel']['y']*_0x5692aa['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5692aa['nx']*_0x42dd60)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5692aa['ny']*_0x42dd60)*this['bounciness'];

}else _0x42dd60=(this['vel']['x']*_0x5692aa['x']+this['vel']['y']*_0x5692aa['y'])/(_0x5692aa['x']*_0x5692aa['x']+_0x5692aa['y']*_0x5692aa['y']),this['vel']['x']=_0x5692aa['x']*_0x42dd60,this['vel']['y']=_0x5692aa['y']*_0x42dd60,_0x5692aa=Math['atan2'](_0x5692aa['x'],_0x5692aa['y']),_0x5692aa>this['slopeStanding']['min']&&_0x5692aa<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x21b4b8['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x2cd60e){
this['health']-=_0x2cd60e,0x0>=this['health']&&this['kill']();

},'touches':function(_0x5d96aa){
return!(this['pos']['x']>=_0x5d96aa['pos']['x']+_0x5d96aa['size']['x']||this['pos']['x']+this['size']['x']<=_0x5d96aa['pos']['x']||this['pos']['y']>=_0x5d96aa['pos']['y']+_0x5d96aa['size']['y']||this['pos']['y']+this['size']['y']<=_0x5d96aa['pos']['y']);

},'distanceTo':function(_0x30070e){
var _0x436fe2=this['pos']['x']+this['size']['x']/0x2-(_0x30070e['pos']['x']+_0x30070e['size']['x']/0x2);
return _0x30070e=this['pos']['y']+this['size']['y']/0x2-(_0x30070e['pos']['y']+_0x30070e['size']['y']/0x2),Math['sqrt'](_0x436fe2*_0x436fe2+_0x30070e*_0x30070e);

},'angleTo':function(_0x173404){
return Math['atan2'](_0x173404['pos']['y']+_0x173404['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x173404['pos']['x']+_0x173404['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x50ea69,_0x40485e){
_0x50ea69['checkAgainst']&_0x40485e['type']&&_0x50ea69['check'](_0x40485e),_0x40485e['checkAgainst']&_0x50ea69['type']&&_0x40485e['check'](_0x50ea69),_0x50ea69['collides']&&_0x40485e['collides']&&_0x50ea69['collides']+_0x40485e['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x50ea69,_0x40485e);

},ig['Entity']['solveCollision']=function(_0x5182f4,_0x4d033c){
var _0xa156e6=null;
if(_0x5182f4['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4d033c['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xa156e6=_0x5182f4;
else{
if(_0x4d033c['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5182f4['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xa156e6=_0x4d033c;

}_0x5182f4['last']['x']+_0x5182f4['size']['x']>_0x4d033c['last']['x']&&_0x5182f4['last']['x']<_0x4d033c['last']['x']+_0x4d033c['size']['x']?(_0x5182f4['last']['y']<_0x4d033c['last']['y']?ig['Entity']['seperateOnYAxis'](_0x5182f4,_0x4d033c,_0xa156e6):ig['Entity']['seperateOnYAxis'](_0x4d033c,_0x5182f4,_0xa156e6),_0x5182f4['collideWith'](_0x4d033c,'y'),_0x4d033c['collideWith'](_0x5182f4,'y')):_0x5182f4['last']['y']+_0x5182f4['size']['y']>_0x4d033c['last']['y']&&_0x5182f4['last']['y']<_0x4d033c['last']['y']+_0x4d033c['size']['y']&&(_0x5182f4['last']['x']<_0x4d033c['last']['x']?ig['Entity']['seperateOnXAxis'](_0x5182f4,_0x4d033c,_0xa156e6):ig['Entity']['seperateOnXAxis'](_0x4d033c,_0x5182f4,_0xa156e6),_0x5182f4['collideWith'](_0x4d033c,'x'),_0x4d033c['collideWith'](_0x5182f4,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x2e27f4,_0x28282c,_0x5e466d){
var _0xfe8879=_0x2e27f4['pos']['x']+_0x2e27f4['size']['x']-_0x28282c['pos']['x'];
_0x5e466d?(_0x5e466d['vel']['x']=-_0x5e466d['vel']['x']*_0x5e466d['bounciness']+(_0x2e27f4===_0x5e466d?_0x28282c:_0x2e27f4)['vel']['x'],_0x28282c=ig['game']['collisionMap']['trace'](_0x5e466d['pos']['x'],_0x5e466d['pos']['y'],_0x5e466d==_0x2e27f4?-_0xfe8879:_0xfe8879,0x0,_0x5e466d['size']['x'],_0x5e466d['size']['y']),_0x5e466d['pos']['x']=_0x28282c['pos']['x']):(_0x5e466d=(_0x2e27f4['vel']['x']-_0x28282c['vel']['x'])/0x2,_0x2e27f4['vel']['x']=-_0x5e466d,_0x28282c['vel']['x']=_0x5e466d,_0x5e466d=ig['game']['collisionMap']['trace'](_0x2e27f4['pos']['x'],_0x2e27f4['pos']['y'],-_0xfe8879/0x2,0x0,_0x2e27f4['size']['x'],_0x2e27f4['size']['y']),_0x2e27f4['pos']['x']=Math['floor'](_0x5e466d['pos']['x']),_0x2e27f4=ig['game']['collisionMap']['trace'](_0x28282c['pos']['x'],_0x28282c['pos']['y'],_0xfe8879/0x2,0x0,_0x28282c['size']['x'],_0x28282c['size']['y']),_0x28282c['pos']['x']=Math['ceil'](_0x2e27f4['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x2d6271,_0x50faa9,_0x233918){
var _0x3f1d10=_0x2d6271['pos']['y']+_0x2d6271['size']['y']-_0x50faa9['pos']['y'];
if(_0x233918){
_0x50faa9=_0x2d6271===_0x233918?_0x50faa9:_0x2d6271,_0x233918['vel']['y']=-_0x233918['vel']['y']*_0x233918['bounciness']+_0x50faa9['vel']['y'];
var _0x2ee5c1=0x0;
_0x233918==_0x2d6271&&Math['abs'](_0x233918['vel']['y']-_0x50faa9['vel']['y'])<_0x233918['minBounceVelocity']&&(_0x233918['standing']=!0x0,_0x2ee5c1=_0x50faa9['vel']['x']*ig['system']['tick']),_0x2d6271=ig['game']['collisionMap']['trace'](_0x233918['pos']['x'],_0x233918['pos']['y'],_0x2ee5c1,_0x233918==_0x2d6271?-_0x3f1d10:_0x3f1d10,_0x233918['size']['x'],_0x233918['size']['y']),_0x233918['pos']['y']=_0x2d6271['pos']['y'],_0x233918['pos']['x']=_0x2d6271['pos']['x'];

}else ig['game']['gravity']&&(_0x50faa9['standing']||0x0<_0x2d6271['vel']['y'])?(_0x233918=ig['game']['collisionMap']['trace'](_0x2d6271['pos']['x'],_0x2d6271['pos']['y'],0x0,-(_0x2d6271['pos']['y']+_0x2d6271['size']['y']-_0x50faa9['pos']['y']),_0x2d6271['size']['x'],_0x2d6271['size']['y']),_0x2d6271['pos']['y']=_0x233918['pos']['y'],0x0<_0x2d6271['bounciness']&&_0x2d6271['vel']['y']>_0x2d6271['minBounceVelocity']?_0x2d6271['vel']['y']*=-_0x2d6271['bounciness']:(_0x2d6271['standing']=!0x0,_0x2d6271['vel']['y']=0x0)):(_0x233918=(_0x2d6271['vel']['y']-_0x50faa9['vel']['y'])/0x2,_0x2d6271['vel']['y']=-_0x233918,_0x50faa9['vel']['y']=_0x233918,_0x2ee5c1=_0x50faa9['vel']['x']*ig['system']['tick'],_0x233918=ig['game']['collisionMap']['trace'](_0x2d6271['pos']['x'],_0x2d6271['pos']['y'],_0x2ee5c1,-_0x3f1d10/0x2,_0x2d6271['size']['x'],_0x2d6271['size']['y']),_0x2d6271['pos']['y']=_0x233918['pos']['y'],_0x2d6271=ig['game']['collisionMap']['trace'](_0x50faa9['pos']['x'],_0x50faa9['pos']['y'],0x0,_0x3f1d10/0x2,_0x50faa9['size']['x'],_0x50faa9['size']['y']),_0x50faa9['pos']['y']=_0x2d6271['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x2b5e80,_0x5cda13){
this['tilesize']=_0x2b5e80,this['data']=_0x5cda13,this['height']=_0x5cda13['length'],this['width']=_0x5cda13[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1527a7,_0x381bcf){
var _0x1543b4=Math['floor'](_0x1527a7/this['tilesize']),_0x2c777f=Math['floor'](_0x381bcf/this['tilesize']);
return 0x0<=_0x1543b4&&_0x1543b4<this['width']&&0x0<=_0x2c777f&&_0x2c777f<this['height']?this['data'][_0x2c777f][_0x1543b4]:0x0;

},'setTile':function(_0x12c5cf,_0x55e947,_0x514169){
_0x12c5cf=Math['floor'](_0x12c5cf/this['tilesize']),_0x55e947=Math['floor'](_0x55e947/this['tilesize']),0x0<=_0x12c5cf&&_0x12c5cf<this['width']&&0x0<=_0x55e947&&_0x55e947<this['height']&&(this['data'][_0x55e947][_0x12c5cf]=_0x514169);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x54bc15,_0x5708df,_0x251471){
this['parent'](_0x54bc15,_0x5708df),this['tiledef']=_0x251471||ig['CollisionMap']['defaultTileDef'];
for(var _0x274fdd in this['tiledef'])_0x274fdd|0x0>this['lastSlope']&&(this['lastSlope']=_0x274fdd|0x0);

},'trace':function(_0x4af5e7,_0x459ab0,_0xebf849,_0x132a5a,_0x2860ea,_0x3d6cda){
var _0x285cb7={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4af5e7,'y':_0x459ab0
},'tile':{
'x':0x0,'y':0x0
}
},_0x116881=Math['ceil']((Math['max'](Math['abs'](_0xebf849),Math['abs'](_0x132a5a))+0.1)/this['tilesize']);
if(0x1<_0x116881){
for(var _0xb01d48=_0xebf849/_0x116881,_0x167937=_0x132a5a/_0x116881,_0x4afd3a=0x0;
_0x4afd3a<_0x116881&&(_0xb01d48||_0x167937)&&!(this['_traceStep'](_0x285cb7,_0x4af5e7,_0x459ab0,_0xb01d48,_0x167937,_0x2860ea,_0x3d6cda,_0xebf849,_0x132a5a,_0x4afd3a),_0x4af5e7=_0x285cb7['pos']['x'],_0x459ab0=_0x285cb7['pos']['y'],_0x285cb7['collision']['x']&&(_0xebf849=_0xb01d48=0x0),_0x285cb7['collision']['y']&&(_0x132a5a=_0x167937=0x0),_0x285cb7['collision']['slope']);
_0x4afd3a++);

}else this['_traceStep'](_0x285cb7,_0x4af5e7,_0x459ab0,_0xebf849,_0x132a5a,_0x2860ea,_0x3d6cda,_0xebf849,_0x132a5a,0x0);
return _0x285cb7;

},'_traceStep':function(_0x4b54b7,_0x38bf6d,_0xc578dc,_0x34a99c,_0x16ab7b,_0x5e3a81,_0x462fc7,_0x4382ce,_0x4ed9e2,_0x435c7c){
_0x4b54b7['pos']['x']+=_0x34a99c,_0x4b54b7['pos']['y']+=_0x16ab7b;
var _0x34d5a5=0x0;
if(_0x34a99c){
var _0x1f0e8c=0x0<_0x34a99c?_0x5e3a81:0x0,_0x3c0768=0x0>_0x34a99c?this['tilesize']:0x0,_0x34d5a5=Math['max'](Math['floor'](_0xc578dc/this['tilesize']),0x0),_0x2d0f97=Math['min'](Math['ceil']((_0xc578dc+_0x462fc7)/this['tilesize']),this['height']);
_0x34a99c=Math['floor']((_0x4b54b7['pos']['x']+_0x1f0e8c)/this['tilesize']);
var _0x5a3e51=Math['floor']((_0x38bf6d+_0x1f0e8c)/this['tilesize']);
if(0x0<_0x435c7c||_0x34a99c==_0x5a3e51||0x0>_0x5a3e51||_0x5a3e51>=this['width'])_0x5a3e51=-0x1;
if(0x0<=_0x34a99c&&_0x34a99c<this['width']){
for(var _0x39dbcd=_0x34d5a5;
_0x39dbcd<_0x2d0f97&&!(-0x1!=_0x5a3e51&&(_0x34d5a5=this['data'][_0x39dbcd][_0x5a3e51],0x1<_0x34d5a5&&_0x34d5a5<=this['lastSlope']&&this['_checkTileDef'](_0x4b54b7,_0x34d5a5,_0x38bf6d,_0xc578dc,_0x4382ce,_0x4ed9e2,_0x5e3a81,_0x462fc7,_0x5a3e51,_0x39dbcd)));
_0x39dbcd++)if(_0x34d5a5=this['data'][_0x39dbcd][_0x34a99c],0x1==_0x34d5a5||_0x34d5a5>this['lastSlope']||0x1<_0x34d5a5&&this['_checkTileDef'](_0x4b54b7,_0x34d5a5,_0x38bf6d,_0xc578dc,_0x4382ce,_0x4ed9e2,_0x5e3a81,_0x462fc7,_0x34a99c,_0x39dbcd)){
if(0x1<_0x34d5a5&&_0x34d5a5<=this['lastSlope']&&_0x4b54b7['collision']['slope'])break;
_0x4b54b7['collision']['x']=!0x0,_0x4b54b7['tile']['x']=_0x34d5a5,_0x38bf6d=_0x4b54b7['pos']['x']=_0x34a99c*this['tilesize']-_0x1f0e8c+_0x3c0768,_0x4382ce=0x0;
break;

}
}
}if(_0x16ab7b){
_0x1f0e8c=0x0<_0x16ab7b?_0x462fc7:0x0,_0x16ab7b=0x0>_0x16ab7b?this['tilesize']:0x0,_0x34d5a5=Math['max'](Math['floor'](_0x4b54b7['pos']['x']/this['tilesize']),0x0),_0x3c0768=Math['min'](Math['ceil']((_0x4b54b7['pos']['x']+_0x5e3a81)/this['tilesize']),this['width']),_0x39dbcd=Math['floor']((_0x4b54b7['pos']['y']+_0x1f0e8c)/this['tilesize']),_0x2d0f97=Math['floor']((_0xc578dc+_0x1f0e8c)/this['tilesize']);
if(0x0<_0x435c7c||_0x39dbcd==_0x2d0f97||0x0>_0x2d0f97||_0x2d0f97>=this['height'])_0x2d0f97=-0x1;
if(0x0<=_0x39dbcd&&_0x39dbcd<this['height']){
for(_0x34a99c=_0x34d5a5;
_0x34a99c<_0x3c0768&&!(-0x1!=_0x2d0f97&&(_0x34d5a5=this['data'][_0x2d0f97][_0x34a99c],0x1<_0x34d5a5&&_0x34d5a5<=this['lastSlope']&&this['_checkTileDef'](_0x4b54b7,_0x34d5a5,_0x38bf6d,_0xc578dc,_0x4382ce,_0x4ed9e2,_0x5e3a81,_0x462fc7,_0x34a99c,_0x2d0f97)));
_0x34a99c++)if(_0x34d5a5=this['data'][_0x39dbcd][_0x34a99c],0x1==_0x34d5a5||_0x34d5a5>this['lastSlope']||0x1<_0x34d5a5&&this['_checkTileDef'](_0x4b54b7,_0x34d5a5,_0x38bf6d,_0xc578dc,_0x4382ce,_0x4ed9e2,_0x5e3a81,_0x462fc7,_0x34a99c,_0x39dbcd)){
if(0x1<_0x34d5a5&&_0x34d5a5<=this['lastSlope']&&_0x4b54b7['collision']['slope'])break;
_0x4b54b7['collision']['y']=!0x0,_0x4b54b7['tile']['y']=_0x34d5a5,_0x4b54b7['pos']['y']=_0x39dbcd*this['tilesize']-_0x1f0e8c+_0x16ab7b;
break;

}
}
}
},'_checkTileDef':function(_0x5b07a1,_0x231eb9,_0x58743f,_0x2dab3e,_0x2bc277,_0x335590,_0x3f615d,_0x33ab9c,_0x98894,_0x3476b3){
var _0x40d3f9=this['tiledef'][_0x231eb9];
if(!_0x40d3f9)return!0x1;
_0x231eb9=(_0x40d3f9[0x2]-_0x40d3f9[0x0])*this['tilesize'];
var _0x7901ea=(_0x40d3f9[0x3]-_0x40d3f9[0x1])*this['tilesize'],_0x983ec=_0x40d3f9[0x4];
_0x3f615d=_0x58743f+_0x2bc277+(0x0>_0x7901ea?_0x3f615d:0x0)-(_0x98894+_0x40d3f9[0x0])*this['tilesize'],_0x33ab9c=_0x2dab3e+_0x335590+(0x0<_0x231eb9?_0x33ab9c:0x0)-(_0x3476b3+_0x40d3f9[0x1])*this['tilesize'];
if(0x0<_0x231eb9*_0x33ab9c-_0x7901ea*_0x3f615d){
if(0x0>_0x2bc277*-_0x7901ea+_0x335590*_0x231eb9)return _0x983ec;
_0x98894=Math['sqrt'](_0x231eb9*_0x231eb9+_0x7901ea*_0x7901ea),_0x3476b3=_0x7901ea/_0x98894,_0x98894=-_0x231eb9/_0x98894;
var _0x44f79c=_0x3f615d*_0x3476b3+_0x33ab9c*_0x98894,_0x40d3f9=_0x3476b3*_0x44f79c,_0x44f79c=_0x98894*_0x44f79c;
if(_0x40d3f9*_0x40d3f9+_0x44f79c*_0x44f79c>=_0x2bc277*_0x2bc277+_0x335590*_0x335590)return _0x983ec||0.5>_0x231eb9*(_0x33ab9c-_0x335590)-_0x7901ea*(_0x3f615d-_0x2bc277);
return _0x5b07a1['pos']['x']=_0x58743f+_0x2bc277-_0x40d3f9,_0x5b07a1['pos']['y']=_0x2dab3e+_0x335590-_0x44f79c,_0x5b07a1['collision']['slope']={
'x':_0x231eb9,'y':_0x7901ea,'nx':_0x3476b3,'ny':_0x98894
},!0x0;

}return!0x1;

}
});
var _0x3a4712=0x1/0x3,_0xbbe66d=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0xbbe66d,!0x0],0x6:[0x0,_0xbbe66d,0x1,_0x3a4712,!0x0],0x7:[0x0,_0x3a4712,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0xbbe66d,0x1,0x1,0x0,!0x0],0x2b:[_0x3a4712,0x1,_0xbbe66d,0x0,!0x0],0x36:[0x0,0x1,_0x3a4712,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3a4712,!0x0],0x1c:[0x0,_0x3a4712,0x1,_0xbbe66d,!0x0],0x1d:[0x0,_0xbbe66d,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3a4712,0x1,!0x0],0x2c:[_0x3a4712,0x0,_0xbbe66d,0x1,!0x0],0x37:[_0xbbe66d,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3a4712,0x0,0x0,!0x0],0x11:[0x1,_0xbbe66d,0x0,_0x3a4712,!0x0],0x12:[0x1,0x1,0x0,_0xbbe66d,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3a4712,0x1,0x0,0x0,!0x0],0x29:[_0xbbe66d,0x1,_0x3a4712,0x0,!0x0],0x34:[0x1,0x1,_0xbbe66d,0x0,!0x0],0x26:[0x1,_0xbbe66d,0x0,0x1,!0x0],0x27:[0x1,_0x3a4712,0x0,_0xbbe66d,!0x0],0x28:[0x1,0x0,0x0,_0x3a4712,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0xbbe66d,0x1,!0x0],0x2a:[_0xbbe66d,0x0,_0x3a4712,0x1,!0x0],0x35:[_0x3a4712,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4c19b4,_0x5afa7d,_0x2d8d4d,_0x5e7527){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4c19b4+_0x2d8d4d,'y':_0x5afa7d+_0x5e7527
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

},'init':function(_0x1cd007,_0x29fe2a,_0x541c8d){
this['parent'](_0x1cd007,_0x29fe2a),this['setTileset'](_0x541c8d);

},'setTileset':function(_0x5f068c){
this['tilesetName']=_0x5f068c instanceof ig['Image']?_0x5f068c['path']:_0x5f068c,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5550bb,_0x3f71e3){
this['scroll']['x']=_0x5550bb/this['distance'],this['scroll']['y']=_0x3f71e3/this['distance'];

},'preRenderMapToChunks':function(){
var _0x86a1bb=this['width']*this['tilesize']*ig['system']['scale'],_0x231469=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x86a1bb,_0x231469),this['chunkSize']);
var _0x14be74=Math['ceil'](_0x86a1bb/this['chunkSize']),_0x2ba851=Math['ceil'](_0x231469/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x17717a=0x0;
_0x17717a<_0x2ba851;
_0x17717a++){
this['preRenderedChunks'][_0x17717a]=[];
for(var _0x2f82c0=0x0;
_0x2f82c0<_0x14be74;
_0x2f82c0++)this['preRenderedChunks'][_0x17717a][_0x2f82c0]=this['preRenderChunk'](_0x2f82c0,_0x17717a,_0x2f82c0==_0x14be74-0x1?_0x86a1bb-_0x2f82c0*this['chunkSize']:this['chunkSize'],_0x17717a==_0x2ba851-0x1?_0x231469-_0x17717a*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x20f3d1,_0x38b4b4,_0x31aa54,_0x265ae4){
var _0x412fae=_0x31aa54/this['tilesize']/ ig['system']['scale']+0x1,_0x3b647b=_0x265ae4/this['tilesize']/ ig['system']['scale']+0x1,_0x2354d1=_0x20f3d1*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x33986f=_0x38b4b4*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x20f3d1=Math['floor'](_0x20f3d1*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x1efe90=Math['floor'](_0x38b4b4*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x38b4b4=ig['$new']('canvas'),_0x38b4b4['width']=_0x31aa54,_0x38b4b4['height']=_0x265ae4,_0x38b4b4['retinaResolutionEnabled']=!0x1,_0x265ae4=_0x38b4b4['getContext']('2d'),ig['System']['scaleMode'](_0x38b4b4,_0x265ae4),_0x31aa54=ig['system']['context'],ig['system']['context']=_0x265ae4;
for(_0x265ae4=0x0;
_0x265ae4<_0x412fae;
_0x265ae4++)for(var _0x2fc2e6=0x0;
_0x2fc2e6<_0x3b647b;
_0x2fc2e6++)if(_0x265ae4+_0x20f3d1<this['width']&&_0x2fc2e6+_0x1efe90<this['height']){
var _0x352ee3=this['data'][_0x2fc2e6+_0x1efe90][_0x265ae4+_0x20f3d1];
_0x352ee3&&this['tiles']['drawTile'](_0x265ae4*this['tilesize']-_0x2354d1,_0x2fc2e6*this['tilesize']-_0x33986f,_0x352ee3-0x1,this['tilesize']);

}return ig['system']['context']=_0x31aa54,_0x412fae=new Image(),_0x412fae['src']=_0x38b4b4['toDataURL'](),_0x412fae['width']=_0x38b4b4['width'],_0x412fae['height']=_0x38b4b4['height'],_0x412fae;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x99b6aa=ig['system']['getDrawPos'](this['scroll']['x']),_0x3776e0=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x4a4eaa=this['width']*this['tilesize']*ig['system']['scale'],_0x99b6aa=(_0x99b6aa%_0x4a4eaa+_0x4a4eaa)%_0x4a4eaa,_0x4a4eaa=this['height']*this['tilesize']*ig['system']['scale'],_0x3776e0=(_0x3776e0%_0x4a4eaa+_0x4a4eaa)%_0x4a4eaa;
var _0x4a4eaa=Math['max'](Math['floor'](_0x99b6aa/this['chunkSize']),0x0),_0x3f75fb=Math['max'](Math['floor'](_0x3776e0/this['chunkSize']),0x0),_0x2c2781=Math['ceil']((_0x99b6aa+ig['system']['realWidth'])/this['chunkSize']),_0x1a20f9=Math['ceil']((_0x3776e0+ig['system']['realHeight'])/this['chunkSize']),_0x215e8a=this['preRenderedChunks'][0x0]['length'],_0x379b6b=this['preRenderedChunks']['length'];
this['repeat']||(_0x2c2781=Math['min'](_0x2c2781,_0x215e8a),_0x1a20f9=Math['min'](_0x1a20f9,_0x379b6b));
for(var _0x4f0ec3=0x0,_0x2a1620=_0x3f75fb;
_0x2a1620<_0x1a20f9;
_0x2a1620++){
for(var _0x1da37a=0x0,_0x4cfcad=_0x4a4eaa;
_0x4cfcad<_0x2c2781;
_0x4cfcad++){
var _0x4c3ba4=this['preRenderedChunks'][_0x2a1620%_0x379b6b][_0x4cfcad%_0x215e8a],_0x587299=-_0x99b6aa+_0x4cfcad*this['chunkSize']-_0x1da37a,_0x593a89=-_0x3776e0+_0x2a1620*this['chunkSize']-_0x4f0ec3;
ig['system']['context']['drawImage'](_0x4c3ba4,_0x587299,_0x593a89),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x587299,_0x593a89,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x4c3ba4['width']<this['chunkSize']&&_0x587299+_0x4c3ba4['width']<ig['system']['realWidth']&&(_0x1da37a+=this['chunkSize']-_0x4c3ba4['width'],_0x2a1620==_0x3f75fb&&_0x2c2781++);

}this['repeat']&&_0x4c3ba4['height']<this['chunkSize']&&_0x593a89+_0x4c3ba4['height']<ig['system']['realHeight']&&(_0x4f0ec3+=this['chunkSize']-_0x4c3ba4['height'],_0x1a20f9++);

}
},'drawTiled':function(){
for(var _0x4b3ed8=0x0,_0x563e8b=null,_0x1198e1=(this['scroll']['x']/this['tilesize'])['toInt'](),_0xba84d9=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3985a6=this['scroll']['x']%this['tilesize'],_0x4b852b=this['scroll']['y']%this['tilesize'],_0x3a3707=-_0x3985a6-this['tilesize'],_0x3985a6=ig['system']['width']+this['tilesize']-_0x3985a6,_0x1a5282=ig['system']['height']+this['tilesize']-_0x4b852b,_0x3295a3=-0x1,_0x4b852b=-_0x4b852b-this['tilesize'];
_0x4b852b<_0x1a5282;
_0x3295a3++,_0x4b852b+=this['tilesize']){
var _0x3711cd=_0x3295a3+_0xba84d9;
if(_0x3711cd>=this['height']||0x0>_0x3711cd){
if(!this['repeat'])continue;
_0x3711cd=(_0x3711cd%this['height']+this['height'])%this['height'];

}for(var _0x25cdfe=-0x1,_0x2f3a97=_0x3a3707;
_0x2f3a97<_0x3985a6;
_0x25cdfe++,_0x2f3a97+=this['tilesize']){
_0x4b3ed8=_0x25cdfe+_0x1198e1;
if(_0x4b3ed8>=this['width']||0x0>_0x4b3ed8){
if(!this['repeat'])continue;
_0x4b3ed8=(_0x4b3ed8%this['width']+this['width'])%this['width'];

}if(_0x4b3ed8=this['data'][_0x3711cd][_0x4b3ed8])(_0x563e8b=this['anims'][_0x4b3ed8-0x1])?_0x563e8b['draw'](_0x2f3a97,_0x4b852b):this['tiles']['drawTile'](_0x2f3a97,_0x4b852b,_0x4b3ed8-0x1,this['tilesize']);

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

},'loadLevel':function(_0x283aa6){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x2a0ab8=0x0;
_0x2a0ab8<_0x283aa6['entities']['length'];
_0x2a0ab8++){
var _0x281d0d=_0x283aa6['entities'][_0x2a0ab8];
this['spawnEntity'](_0x281d0d['type'],_0x281d0d['x'],_0x281d0d['y'],_0x281d0d['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x2a0ab8=0x0;
_0x2a0ab8<_0x283aa6['layer']['length'];
_0x2a0ab8++)if(_0x281d0d=_0x283aa6['layer'][_0x2a0ab8],'collision'==_0x281d0d['name'])this['collisionMap']=new ig['CollisionMap'](_0x281d0d['tilesize'],_0x281d0d['data']);
else{
var _0x520306=new ig['BackgroundMap'](_0x281d0d['tilesize'],_0x281d0d['data'],_0x281d0d['tilesetName']);
_0x520306['anims']=this['backgroundAnims'][_0x281d0d['tilesetName']]||{

},_0x520306['repeat']=_0x281d0d['repeat'],_0x520306['distance']=_0x281d0d['distance'],_0x520306['foreground']=!!_0x281d0d['foreground'],_0x520306['preRender']=!!_0x281d0d['preRender'],_0x520306['name']=_0x281d0d['name'],this['backgroundMaps']['push'](_0x520306);

}for(_0x2a0ab8=0x0;
_0x2a0ab8<this['entities']['length'];
_0x2a0ab8++)this['entities'][_0x2a0ab8]['ready']();

},'loadLevelDeferred':function(_0x4491a3){
this['_levelToLoad']=_0x4491a3;

},'getMapByName':function(_0xe8d038){
if('collision'==_0xe8d038)return this['collisionMap'];
for(var _0xf3420a=0x0;
_0xf3420a<this['backgroundMaps']['length'];
_0xf3420a++)if(this['backgroundMaps'][_0xf3420a]['name']==_0xe8d038)return this['backgroundMaps'][_0xf3420a];
return null;

},'getEntityByName':function(_0x493448){
return this['namedEntities'][_0x493448];

},'getEntitiesByType':function(_0x4c111c){
_0x4c111c='string'===typeof _0x4c111c?ig['global'][_0x4c111c]:_0x4c111c;
for(var _0x19008b=[],_0xa5ed52=0x0;
_0xa5ed52<this['entities']['length'];
_0xa5ed52++){
var _0x4784ef=this['entities'][_0xa5ed52];
_0x4784ef instanceof _0x4c111c&&!_0x4784ef['_killed']&&_0x19008b['push'](_0x4784ef);

}return _0x19008b;

},'spawnEntity':function(_0x460249,_0x39c9f9,_0x4fb07e,_0x1ca316){
var _0x1d96f4='string'===typeof _0x460249?ig['global'][_0x460249]:_0x460249;
if(!_0x1d96f4)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x460249;
return _0x460249=new _0x1d96f4(_0x39c9f9,_0x4fb07e,_0x1ca316||{

}),this['entities']['push'](_0x460249),_0x460249['name']&&(this['namedEntities'][_0x460249['name']]=_0x460249),_0x460249;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x4e2ad0){
_0x4e2ad0['name']&&delete this['namedEntities'][_0x4e2ad0['name']],_0x4e2ad0['_killed']=!0x0,_0x4e2ad0['type']=ig['Entity']['TYPE']['NONE'],_0x4e2ad0['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x4e2ad0['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x4e2ad0);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x401fcf=0x0;
_0x401fcf<this['_deferredKill']['length'];
_0x401fcf++)this['_deferredKill'][_0x401fcf]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x401fcf]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x42e4be in this['backgroundAnims']){
var _0x401fcf=this['backgroundAnims'][_0x42e4be],_0x17c9a9;
for(_0x17c9a9 in _0x401fcf)_0x401fcf[_0x17c9a9]['update']();

}
},'updateEntities':function(){
for(var _0x49be09=0x0;
_0x49be09<this['entities']['length'];
_0x49be09++){
var _0x555c80=this['entities'][_0x49be09];
_0x555c80['_killed']||_0x555c80['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x40c961;
for(_0x40c961=0x0;
_0x40c961<this['backgroundMaps']['length'];
_0x40c961++){
var _0x258907=this['backgroundMaps'][_0x40c961];
if(_0x258907['foreground'])break;
_0x258907['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x258907['draw']();

}this['drawEntities']();
for(_0x40c961;
_0x40c961<this['backgroundMaps']['length'];
_0x40c961++)_0x258907=this['backgroundMaps'][_0x40c961],_0x258907['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x258907['draw']();

},'drawEntities':function(){
for(var _0x4a1c7b=0x0;
_0x4a1c7b<this['entities']['length'];
_0x4a1c7b++)this['entities'][_0x4a1c7b]['draw']();

},'checkEntities':function(){
for(var _0x1841b4={

},_0x5d0ce1=0x0;
_0x5d0ce1<this['entities']['length'];
_0x5d0ce1++){
var _0x1d832c=this['entities'][_0x5d0ce1];
if(!(_0x1d832c['type']==ig['Entity']['TYPE']['NONE']&&_0x1d832c['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1d832c['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x5bc4a0={

},_0x28a5c8=Math['floor'](_0x1d832c['pos']['y']/this['cellSize']),_0x5f4106=Math['floor']((_0x1d832c['pos']['x']+_0x1d832c['size']['x'])/this['cellSize'])+0x1,_0x190bf1=Math['floor']((_0x1d832c['pos']['y']+_0x1d832c['size']['y'])/this['cellSize'])+0x1,_0x2062c0=Math['floor'](_0x1d832c['pos']['x']/this['cellSize']);
_0x2062c0<_0x5f4106;
_0x2062c0++)for(var _0x20caaf=_0x28a5c8;
_0x20caaf<_0x190bf1;
_0x20caaf++)if(_0x1841b4[_0x2062c0]){
if(_0x1841b4[_0x2062c0][_0x20caaf]){
for(var _0x13b27e=_0x1841b4[_0x2062c0][_0x20caaf],_0x4eccdc=0x0;
_0x4eccdc<_0x13b27e['length'];
_0x4eccdc++)_0x1d832c['touches'](_0x13b27e[_0x4eccdc])&&!_0x5bc4a0[_0x13b27e[_0x4eccdc]['id']]&&(_0x5bc4a0[_0x13b27e[_0x4eccdc]['id']]=!0x0,ig['Entity']['checkPair'](_0x1d832c,_0x13b27e[_0x4eccdc]));
_0x13b27e['push'](_0x1d832c);

}else _0x1841b4[_0x2062c0][_0x20caaf]=[_0x1d832c];

}else _0x1841b4[_0x2062c0]={

},_0x1841b4[_0x2062c0][_0x20caaf]=[_0x1d832c];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x4adae5,_0x3b3423){
return _0x4adae5['zIndex']-_0x3b3423['zIndex'];

},'POS_X':function(_0x2ae811,_0x4d93bc){
return _0x2ae811['pos']['x']+_0x2ae811['size']['x']-(_0x4d93bc['pos']['x']+_0x4d93bc['size']['x']);

},'POS_Y':function(_0x453382,_0x1add3a){
return _0x453382['pos']['y']+_0x453382['size']['y']-(_0x1add3a['pos']['y']+_0x1add3a['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x569ef6){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0x569ef6&&_0x569ef6(this['path'],!0x0)):this['parent'](_0x569ef6);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x4c94d1){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x4c94d1);

},'draw':function(_0x273d98,_0x2a5acf,_0x3c621a,_0x25ab1a,_0x34d23d,_0x57e8da,_0x2fb342,_0x18f290){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x34d23d=_0x34d23d?_0x34d23d:this['width'],_0x57e8da=_0x57e8da?_0x57e8da:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x3c621a?_0x3c621a:0x0)+this['frameData']['frame']['x'],(_0x25ab1a?_0x25ab1a:0x0)+this['frameData']['frame']['y'],_0x34d23d,_0x57e8da,ig['system']['getDrawPos'](_0x273d98),ig['system']['getDrawPos'](_0x2a5acf),_0x2fb342?_0x2fb342:_0x34d23d,_0x18f290?_0x18f290:_0x57e8da);

}else _0x34d23d=_0x34d23d?_0x34d23d:this['width'],_0x57e8da=_0x57e8da?_0x57e8da:this['height'],ig['system']['context']['drawImage'](this['data'],_0x3c621a?_0x3c621a:0x0,_0x25ab1a?_0x25ab1a:0x0,_0x34d23d,_0x57e8da,ig['system']['getDrawPos'](_0x273d98),ig['system']['getDrawPos'](_0x2a5acf),_0x2fb342?_0x2fb342:_0x34d23d,_0x18f290?_0x18f290:_0x57e8da);
ig['Image']['drawCount']++;

},'drawImage':function(_0x2eece6,_0x4e7a97,_0x2295f6,_0xd824ca,_0x1f1f76,_0x401d3b,_0x347ced,_0x207e7d){
_0x2eece6=_0x2eece6?_0x2eece6:0x0,_0x4e7a97=_0x4e7a97?_0x4e7a97:0x0,0x2>=arguments['length']?this['draw'](_0x2eece6,_0x4e7a97):0x4>=arguments['length']?(_0x2295f6=_0x2295f6?_0x2295f6:this['width'],_0xd824ca=_0xd824ca?_0xd824ca:this['height'],this['draw'](_0x2eece6,_0x4e7a97,0x0,0x0,this['width'],this['height'],_0x2295f6,_0xd824ca)):(_0x2295f6=_0x2295f6?_0x2295f6:this['width'],_0xd824ca=_0xd824ca?_0xd824ca:this['height'],_0x347ced=_0x347ced?_0x347ced:this['width'],_0x207e7d=_0x207e7d?_0x207e7d:this['height'],this['draw'](_0x1f1f76?_0x1f1f76:0x0,_0x401d3b?_0x401d3b:0x0,_0x2eece6,_0x4e7a97,_0x2295f6,_0xd824ca,_0x347ced,_0x207e7d));

},'drawCtx':function(_0x42ed30,_0x40d069,_0x48b939,_0x53c8a9,_0x190c4e,_0x13315d,_0x420ec9,_0x3ddd9b,_0x2e514c){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x13315d=_0x13315d?_0x13315d:this['width'],_0x420ec9=_0x420ec9?_0x420ec9:this['height'],_0x42ed30['drawImage'](this['atlasImage'],(_0x53c8a9?_0x53c8a9:0x0)+this['frameData']['frame']['x'],(_0x190c4e?_0x190c4e:0x0)+this['frameData']['frame']['y'],_0x13315d,_0x420ec9,ig['system']['getDrawPos'](_0x40d069),ig['system']['getDrawPos'](_0x48b939),_0x3ddd9b?_0x3ddd9b:_0x13315d,_0x2e514c?_0x2e514c:_0x420ec9);

}else _0x13315d=_0x13315d?_0x13315d:this['width'],_0x420ec9=_0x420ec9?_0x420ec9:this['height'],_0x42ed30['drawImage'](this['data'],_0x53c8a9?_0x53c8a9:0x0,_0x190c4e?_0x190c4e:0x0,_0x13315d,_0x420ec9,ig['system']['getDrawPos'](_0x40d069),ig['system']['getDrawPos'](_0x48b939),_0x3ddd9b?_0x3ddd9b:_0x13315d,_0x2e514c?_0x2e514c:_0x420ec9);
ig['Image']['drawCount']++;

},'drawImageCtx':function(_0x5b32c4,_0x592509,_0x2359d4,_0x5bba22,_0x9a59f5,_0x21e443,_0x14527f,_0x5cd346,_0x1f4205){
_0x592509=_0x592509?_0x592509:0x0,_0x2359d4=_0x2359d4?_0x2359d4:0x0,0x2>=arguments['length']?this['drawCtx'](_0x5b32c4,_0x592509,_0x2359d4):0x5>=arguments['length']?(_0x5bba22=_0x5bba22?_0x5bba22:this['width'],_0x9a59f5=_0x9a59f5?_0x9a59f5:this['height'],this['drawCtx'](_0x5b32c4,_0x592509,_0x2359d4,0x0,0x0,this['width'],this['height'],_0x5bba22,_0x9a59f5)):(_0x5bba22=_0x5bba22?_0x5bba22:this['width'],_0x9a59f5=_0x9a59f5?_0x9a59f5:this['height'],_0x5cd346=_0x5cd346?_0x5cd346:this['width'],_0x1f4205=_0x1f4205?_0x1f4205:this['height'],this['drawCtx'](_0x5b32c4,_0x21e443?_0x21e443:0x0,_0x14527f?_0x14527f:0x0,_0x592509,_0x2359d4,_0x5bba22,_0x9a59f5,_0x5cd346,_0x1f4205));

},'drawTile':function(_0x40d37c,_0x436535,_0x45f91b,_0x44ea92,_0x1ed375,_0x578bb9,_0x53a248){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x1ed375=_0x1ed375?_0x1ed375:_0x44ea92;
var _0x440390=Math['floor'](_0x44ea92),_0x2dfbda=Math['floor'](_0x1ed375),_0x540dfd=_0x578bb9?-0x1:0x1,_0x269a5c=_0x53a248?-0x1:0x1;
if(_0x578bb9||_0x53a248)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x540dfd,_0x269a5c);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x45f91b*_0x44ea92)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x45f91b*_0x44ea92/this['width'])*_0x1ed375+this['frameData']['frame']['y'],_0x440390,_0x2dfbda,ig['system']['getDrawPos'](_0x40d37c)*_0x540dfd-(_0x578bb9?_0x440390:0x0),ig['system']['getDrawPos'](_0x436535)*_0x269a5c-(_0x53a248?_0x2dfbda:0x0),_0x440390,_0x2dfbda),(_0x578bb9||_0x53a248)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x40d37c,_0x436535,_0x45f91b,_0x44ea92,_0x1ed375,_0x578bb9,_0x53a248);

},'drawTileTint':function(_0x28bf66,_0x40b45a,_0x58c20f,_0x20b9c3,_0x170f77,_0x1f8fdc,_0x18648f,_0x50513e){
if(_0x28bf66=this['getTintedImageCanvas'](_0x28bf66)){
if(_0x1f8fdc=_0x1f8fdc?_0x1f8fdc:_0x170f77,this['loaded']&&!(_0x170f77>this['width']||_0x1f8fdc>this['height'])){
var _0x265b15=ig['system']['scale'],_0x5410bb=Math['floor'](_0x170f77*_0x265b15),_0x1cb1ab=Math['floor'](_0x1f8fdc*_0x265b15),_0x377603=_0x18648f?-0x1:0x1,_0x5996ab=_0x50513e?-0x1:0x1;
if(_0x18648f||_0x50513e)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x377603,_0x5996ab);
ig['system']['context']['drawImage'](_0x28bf66,Math['floor'](_0x20b9c3*_0x170f77)%this['width']*_0x265b15,Math['floor'](_0x20b9c3*_0x170f77/this['width'])*_0x1f8fdc*_0x265b15,_0x5410bb,_0x1cb1ab,ig['system']['getDrawPos'](_0x40b45a)*_0x377603-(_0x18648f?_0x5410bb:0x0),ig['system']['getDrawPos'](_0x58c20f)*_0x5996ab-(_0x50513e?_0x1cb1ab:0x0),_0x5410bb,_0x1cb1ab),(_0x18648f||_0x50513e)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x1360ed,_0x346d5d,_0x277b82,_0x44c9ca,_0x320394,_0x4e964f,_0x2955bc,_0x5e1032,_0x40c710){
if(_0x1360ed=this['getTintedImageCanvas'](_0x1360ed))_0x4e964f=_0x4e964f?_0x4e964f:this['width'],_0x2955bc=_0x2955bc?_0x2955bc:this['height'],ig['system']['context']['drawImage'](_0x1360ed,_0x44c9ca?_0x44c9ca:0x0,_0x320394?_0x320394:0x0,_0x4e964f,_0x2955bc,ig['system']['getDrawPos'](_0x346d5d),ig['system']['getDrawPos'](_0x277b82),_0x5e1032?_0x5e1032:_0x4e964f,_0x40c710?_0x40c710:_0x2955bc),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x51a036){
if(!this['tintCache'][_0x51a036]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x3785b5=ig['$new']('canvas');
_0x3785b5['width']=this['width'],_0x3785b5['height']=this['height'],this['atlasImage']?_0x3785b5['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x3785b5['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x38c641=_0x3785b5['getContext']('2d'),_0x55e7b2=_0x38c641['getImageData'](0x0,0x0,this['width'],this['height']),_0x343365=_0x55e7b2['data'],_0xa0851a,_0x3feeb6=_0x343365['length'],_0x2a590b,_0x5447b2,_0x424186,_0x5b921f,_0x18d73d=parseInt(_0x51a036['substr'](0x1,0x2),0x10)/0xff,_0x53f073=parseInt(_0x51a036['substr'](0x3,0x2),0x10)/0xff,_0x2b0496=parseInt(_0x51a036['substr'](0x5,0x2),0x10)/0xff,_0x34333e=0x0;
_0x34333e<_0x3feeb6;
_0x34333e+=0x4)_0xa0851a=_0x343365[_0x34333e+0x3]/0xff,_0x5b921f=_0xa0851a+0x1-0x1*_0xa0851a,_0x2a590b=_0x343365[_0x34333e]/0xff*_0xa0851a,_0x5447b2=_0x343365[_0x34333e+0x1]/0xff*_0xa0851a,_0x424186=_0x343365[_0x34333e+0x2]/0xff*_0xa0851a,_0x5b921f=0xff/_0x5b921f,_0x343365[_0x34333e]=(_0x2a590b*_0x18d73d+_0x18d73d*(0x1-_0xa0851a))*_0x5b921f,_0x343365[_0x34333e+0x1]=(_0x5447b2*_0x53f073+_0x53f073*(0x1-_0xa0851a))*_0x5b921f,_0x343365[_0x34333e+0x2]=(_0x424186*_0x2b0496+_0x2b0496*(0x1-_0xa0851a))*_0x5b921f;
_0x38c641['putImageData'](_0x55e7b2,0x0,0x0),this['tintCache'][_0x51a036]=_0x3785b5;

}return this['tintCache'][_0x51a036];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x491270,_0x370479){
if(this['tint']){
var _0x5222e2=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x491270>ig['system']['width']||_0x370479>ig['system']['height']||(0x0>_0x491270+_0x5222e2||0x0>_0x370479+_0x5222e2)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x491270,_0x370479,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x491270+this['pivot']['x']),ig['system']['getDrawPos'](_0x370479+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x491270,_0x370479);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0x40a3d1){
this['path']=_0x40a3d1;

},'load':function(_0x3653fe){
this['loadCallback']=_0x3653fe||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0x10f6e4){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.6\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0x10f6e4;
for(_0x10f6e4=0x0;
_0x10f6e4<packerplugin['textures']['length'];
_0x10f6e4++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.6\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0x10f6e4();

},'loadAllJson':function(){
for(var _0xe029df=0x0;
_0xe029df<ig['packer']['textureExistStatus']['length'];
_0xe029df++)0x1==ig['packer']['textureExistStatus'][_0xe029df]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0xe029df]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0xe029df]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x27ed65=0x0;
_0x27ed65<ig['packer']['textureJson']['length'];
_0x27ed65++){
var _0x438683=ig['packer']['textureJson'][_0x27ed65],_0x527709;
for(_0x527709 in _0x438683['frames'])ig['packer']['pathMap'][_0x527709]={
'path':_0x527709,'textureIndex':_0x27ed65
};
_0x438683='media/graphics/packed/'+packerplugin['textures'][_0x27ed65]+'.png',0x0<=packerplugin['textures'][_0x27ed65]['indexOf']('big-jpg')&&(_0x438683='media/graphics/packed/'+packerplugin['textures'][_0x27ed65]+'.jpg'),_0x438683=new ig['AtlasImage'](_0x438683),ig['packer']['textureAtlas'][_0x27ed65]=_0x438683,ig['addResource'](_0x438683);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x5689a0){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x5689a0)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0x3a464a in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0x3a464a)){
var _0x5694c7=ig['Image']['cache'][_0x3a464a];
ig['packer']['isImageInAtlas'](_0x5694c7['path'])&&(_0x5694c7['loaded']=ig['packer']['isImageLoadedForPath'](_0x5694c7['path']));

}
},'isImageLoadedForPath':function(_0xd5557e){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0xd5557e]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x1194ea){
return _0x1194ea=ig['packer']['pathMap'][_0x1194ea]['textureIndex'],!ig['packer']['textureAtlas'][_0x1194ea]['loaded']?null:ig['packer']['textureAtlas'][_0x1194ea]['data'];

},'getFrameData':function(_0x63aa3d){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x63aa3d]['textureIndex']]['frames'][_0x63aa3d];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x1de5b8=0x1,_0x459d14={

};
window['ig']['setAnimation']=function(_0x5c4436,_0x25b6d9){
var _0x4f0911=_0x1de5b8++;
_0x459d14[_0x4f0911]=!0x0;
var _0x169640=0x3e8/0x3c,_0x30d0d4=0x3c,_0x2b2ed6=0x0,_0x4ffbb7=0x0,_0x172820=0x0,_0x3e559b=0x0,_0x68e7b3=function(){
_0x459d14[_0x4f0911]&&(timestamp=Date['now'](),_0x4ffbb7=_0x2b2ed6,_0x2b2ed6=timestamp,_0x3e559b=_0x2b2ed6-_0x4ffbb7,_0x30d0d4=0.8*_0x30d0d4+0.2*(0x3e8/_0x3e559b),0x3c<_0x30d0d4&&0x3f<=_0x30d0d4?(_0x172820=Math['min'](Math['max'](0x2*_0x169640+_0x4ffbb7-timestamp,0x0),_0x169640),setTimeout(function(){
window['requestAnimationFrame'](_0x68e7b3,_0x25b6d9);

},_0x172820),_0x5c4436(timestamp)):(window['requestAnimationFrame'](_0x68e7b3,_0x25b6d9),_0x5c4436()));

};
return window['requestAnimationFrame'](_0x68e7b3,_0x25b6d9),_0x4f0911;

},window['ig']['clearAnimation']=function(_0x513066){
delete _0x459d14[_0x513066];

};

}else window['ig']['setAnimation']=function(_0xb27874){
return window['setInterval'](_0xb27874,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x1c466f){
window['clearInterval'](_0x1c466f);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x6eb365=Date['now'](),_0x23eaa6=(_0x6eb365-ig['Timer']['_last'])/0x3e8;
0x0>_0x23eaa6&&(_0x23eaa6=0x0),ig['Timer']['time']+=Math['min'](_0x23eaa6,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x6eb365;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x4e839a,_0xd98159){
_0xd98159['imageSmoothingEnabled']=_0xd98159['msImageSmoothingEnabled']=_0xd98159['mozImageSmoothingEnabled']=_0xd98159['oImageSmoothingEnabled']=!0x1,_0x4e839a['style']['imageRendering']='-moz-crisp-edges',_0x4e839a['style']['imageRendering']='-o-crisp-edges',_0x4e839a['style']['imageRendering']='-webkit-optimize-contrast',_0x4e839a['style']['imageRendering']='crisp-edges',_0x4e839a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x147afb,_0x402aae){
_0x402aae['imageSmoothingEnabled']=_0x402aae['msImageSmoothingEnabled']=_0x402aae['oImageSmoothingEnabled']=!0x0,_0x147afb['style']['imageRendering']='',_0x147afb['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x463c9c=!0x1;
try{
_0x463c9c=window['self']!==window['top'],!0x1===_0x463c9c&&(_0x463c9c=0x0<window['frames']['length']);

}catch(_0x13e4dc){
_0x463c9c=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xef3e12){
var _0x199ba2=_0xef3e12['target']['tagName'];
if(!('INPUT'==_0x199ba2||'TEXTAREA'==_0x199ba2)){
if(_0x199ba2='keydown'==_0xef3e12['type']?_0xef3e12['keyCode']:0x2==_0xef3e12['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x463c9c&&0x0>_0x199ba2&&window['focus'](),('touchstart'==_0xef3e12['type']||'mousedown'==_0xef3e12['type'])&&this['mousemove'](_0xef3e12),_0x199ba2=this['bindings'][_0x199ba2])this['actions'][_0x199ba2]=!0x0,this['locks'][_0x199ba2]||(this['presses'][_0x199ba2]=!0x0,this['locks'][_0x199ba2]=!0x0),_0xef3e12['stopPropagation'](),_0xef3e12['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x3eb8ca){
this['parent'](_0x3eb8ca);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1bd581){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x3f068e){
this['parent'](_0x3f068e);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x48dd6e){

}
},'clearState':function(_0x4d4aeb){
this['actions'][_0x4d4aeb]=!0x1;

},'clearAllState':function(){
for(var _0x2cc7ab in this['actions'])this['clearState'](_0x2cc7ab);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x187f13,_0x4f4726){
this['x']=_0x187f13||0x0,this['y']=_0x4f4726||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x163bd0){
return typeof _0x163bd0===this['valType']&&(this['y']=_0x163bd0),this['y'];

},'col':function(_0x1aad5b){
return typeof _0x1aad5b===this['valType']&&(this['x']=_0x1aad5b),this['x'];

},'add':function(_0x59ced7){
return _0x59ced7 instanceof Vector2?(this['x']+=_0x59ced7['x'],this['y']+=_0x59ced7['y']):(this['x']+=_0x59ced7,this['y']+=_0x59ced7),this;

},'sub':function(_0x156d0b){
return _0x156d0b instanceof Vector2?(this['x']-=_0x156d0b['x'],this['y']-=_0x156d0b['y']):(this['x']-=_0x156d0b,this['y']-=_0x156d0b),this;

},'mul':function(_0xf39045){
return _0xf39045 instanceof Vector2?(this['x']*=_0xf39045['x'],this['y']*=_0xf39045['y']):(this['x']*=_0xf39045,this['y']*=_0xf39045),this;

},'div':function(_0x5bd5ad){
return _0x5bd5ad instanceof Vector2?(0x0!=_0x5bd5ad['x']&&(this['x']/=_0x5bd5ad['x']),0x0!=_0x5bd5ad['y']&&(this['y']/=_0x5bd5ad['y'])):0x0!=_0x5bd5ad&&(this['x']/=_0x5bd5ad,this['y']/=_0x5bd5ad),this;

},'equals':function(_0x2e852b){
return this['x']==_0x2e852b['x']&&this['y']==_0x2e852b['y'];

},'dot':function(_0x45342c){
return this['x']*_0x45342c['x']+this['y']*_0x45342c['y'];

},'cross':function(_0x51fb1b){
return this['x']*_0x51fb1b['y']-this['y']*_0x51fb1b['x'];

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

},'angleTo':function(_0x4155f6){
return Math['acos'](this['dot'](_0x4155f6)/(this['length']()*_0x4155f6['length']()));

},'toArray':function(_0x1889ee){
return[this['x'],this['y']]['slice'](0x0,_0x1889ee||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x397e1f,_0x1b4b0f){
return this['x']=_0x397e1f,this['y']=_0x1b4b0f,this;

},'unit':function(){
var _0x1d453f=this['length']();
if(0x0<_0x1d453f)return new Vector2(this['x']/_0x1d453f,this['y']/_0x1d453f);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x43d0cb=this['x'];
return this['x']=-this['y'],this['y']=_0x43d0cb,this;

},'turnLeft':function(){
var _0x24ec84=this['x'];
return this['x']=this['y'],this['y']=-_0x24ec84,this;

},'rotate':function(_0x34ee5e){
var _0x5f2611=this['clone']();
return this['x']=_0x5f2611['x']*Math['cos'](_0x34ee5e)-_0x5f2611['y']*Math['sin'](_0x34ee5e),this['y']=_0x5f2611['x']*Math['sin'](_0x34ee5e)+_0x5f2611['y']*Math['cos'](_0x34ee5e),this;

}
},Vector2['negative']=function(_0x5ce54a){
return new Vector2(-_0x5ce54a['x'],-_0x5ce54a['y']);

},Vector2['add']=function(_0x32099b,_0x75ddc4){
return _0x75ddc4 instanceof Vector2?new Vector2(_0x32099b['x']+_0x75ddc4['x'],_0x32099b['y']+_0x75ddc4['y']):new Vector2(_0x32099b['x']+v,_0x32099b['y']+v);

},Vector2['subtract']=function(_0x4ab7de,_0x35e54d){
return _0x35e54d instanceof Vector2?new Vector2(_0x4ab7de['x']-_0x35e54d['x'],_0x4ab7de['y']-_0x35e54d['y']):new Vector2(_0x4ab7de['x']-v,_0x4ab7de['y']-v);

},Vector2['multiply']=function(_0x3edd5c,_0x2cbb21){
return _0x2cbb21 instanceof Vector2?new Vector2(_0x3edd5c['x']*_0x2cbb21['x'],_0x3edd5c['y']*_0x2cbb21['y']):new Vector2(_0x3edd5c['x']*v,_0x3edd5c['y']*v);

},Vector2['divide']=function(_0x54ef88,_0x5ef6dd){
return _0x5ef6dd instanceof Vector2?new Vector2(_0x54ef88['x']/_0x5ef6dd['x'],_0x54ef88['y']/_0x5ef6dd['y']):new Vector2(_0x54ef88['x']/v,_0x54ef88['y']/v);

},Vector2['equals']=function(_0x5627f5,_0x5b8ab9){
return _0x5627f5['x']==_0x5b8ab9['x']&&_0x5627f5['y']==_0x5b8ab9['y'];

},Vector2['dot']=function(_0xd73d64,_0x10c078){
return _0xd73d64['x']*_0x10c078['x']+_0xd73d64['y']*_0x10c078['y'];

},Vector2['cross']=function(_0x15f38f,_0xdd0afb){
return _0x15f38f['x']*_0xdd0afb['y']-_0x15f38f['y']*_0xdd0afb['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x23ed67,_0x53cd2d,_0x41fc71,_0x402a1e){
this['r']=_0x23ed67||0x0,this['g']=_0x53cd2d||0x0,this['b']=_0x41fc71||0x0,this['a']=_0x402a1e||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x3c1b2c=this['r']['toString'](0x10),_0x1541f0=this['g']['toString'](0x10),_0x576244=this['b']['toString'](0x10);
0x2>_0x3c1b2c['length'];
)_0x3c1b2c='0'+_0x3c1b2c;
for(;
0x2>_0x1541f0['length'];
)_0x1541f0='0'+_0x1541f0;
for(;
0x2>_0x576244['length'];
)_0x576244='0'+_0x576244;
return'#'+_0x3c1b2c+_0x1541f0+_0x576244;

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
var _0x51f37b=document['createElement']('style');
_0x51f37b['type']='text/css';
for(var _0x3d09ce='',_0x24321d=0x0;
_0x24321d<this['fonts']['length'];
_0x24321d++)var _0x2b360a=this['fonts'][_0x24321d],_0x3d09ce=_0x3d09ce+('@font-face\x20{
font-family:\x20\x27'+_0x2b360a['name']+'\x27;
src:\x20url(\x27'+_0x2b360a['source']+'.eot\x27);
src:\x20url(\x27'+_0x2b360a['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2b360a['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2b360a['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2b360a['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2b360a['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x51f37b['appendChild'](document['createTextNode'](_0x3d09ce)),document['head']['appendChild'](_0x51f37b);

}
},'isValid':function(){
for(var _0x428cda=0x0;
_0x428cda<this['fonts']['length'];
_0x428cda++)if(!this['_isValidName'](this['fonts'][_0x428cda]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0xba4666){
return-0x1==_0xba4666['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4336be,_0x42c77f){
this['onload']=_0x4336be,this['onerror']=_0x42c77f;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x49990d=[],_0x5ac097=0x0;
_0x5ac097<this['fontInfo']['fonts']['length'];
_0x5ac097++){
var _0x454f16=new FontFaceObserver(this['fontInfo']['fonts'][_0x5ac097]['name']);
_0x49990d['push'](_0x454f16['load']());

}Promise['all'](_0x49990d)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x39e5a1,_0x2a3d4a,_0x2b543d,_0x50577d){
if(this['JQUERYAVAILABLE'])_0x39e5a1['on'](_0x2a3d4a,_0x2b543d);
else _0x39e5a1['addEventListener'](_0x2a3d4a,_0x2b543d,_0x50577d);

},'create':function(_0x2e46bc){
return this['JQUERYAVAILABLE']?$('<'+_0x2e46bc+'>'):ig['$new'](_0x2e46bc);

},'getElementByClass':function(_0xcb269f){
return this['JQUERYAVAILABLE']?$('.'+_0xcb269f):document['getElementsByClassName'](_0xcb269f);

},'getElementById':function(_0x26f85a){
return this['JQUERYAVAILABLE']?0x0<$(_0x26f85a)['length']?$(_0x26f85a):null:ig['$'](_0x26f85a);

},'appendChild':function(_0x32847d,_0xcc4203){
this['JQUERYAVAILABLE']?_0x32847d['append'](_0xcc4203):_0x32847d['appendChild'](_0xcc4203);

},'appendToBody':function(_0x1aa251){
this['JQUERYAVAILABLE']?$('body')['append'](_0x1aa251):document['body']['appendChild'](_0x1aa251);

},'appendToHead':function(_0x25f72a){
this['JQUERYAVAILABLE']?$('head')['append'](_0x25f72a):document['head']['appendChild'](_0x25f72a);

},'removeChild':function(_0x4ab222,_0xe29395){
this['JQUERYAVAILABLE']?_0x4ab222['remove'](_0xe29395):_0x4ab222['removeChild'](_0xe29395);

},'removeFromBody':function(_0x55a606){
this['JQUERYAVAILABLE']?$(_0x55a606)['remove']():document['body']['removeChild'](_0x55a606);

},'removeFromHead':function(_0x29c7d3){
this['JQUERYAVAILABLE']?$(_0x29c7d3)['remove']():document['head']['removeChild'](_0x29c7d3);

},'text':function(_0x193df8,_0x391153){
this['JQUERYAVAILABLE']?_0x193df8['text'](_0x391153):_0x193df8['innerText']=_0x391153;

},'val':function(_0x1d3ae1,_0x188cb6){
this['JQUERYAVAILABLE']?_0x1d3ae1['val'](_0x188cb6):_0x1d3ae1['value']=_0x188cb6;

},'getVal':function(_0x41ff42){
return this['JQUERYAVAILABLE']?_0x41ff42['val']():_0x41ff42['value'];

},'getAttr':function(_0x3268bb,_0x1d3d1b){
return this['JQUERYAVAILABLE']?_0x3268bb['attr'](_0x1d3d1b):_0x3268bb['getAttribute'](_0x1d3d1b);

},'getText':function(_0x3f434f){
return this['JQUERYAVAILABLE']?_0x3f434f['text']():_0x3f434f['innerText'];

},'html':function(_0x4e480a,_0x3d5a98){
this['JQUERYAVAILABLE']?_0x4e480a['html'](_0x3d5a98):_0x4e480a['innerHTML']=_0x3d5a98;

},'resize':function(_0xc7f91d,_0x430397,_0x2a8109){
if(this['JQUERYAVAILABLE'])_0xc7f91d['width'](_0x430397['toFixed'](0x2)),_0xc7f91d['height'](_0x2a8109['toFixed'](0x2));
else{
var _0x4afa03=_0xc7f91d['style']['visibility'];
_0x430397='width:'+_0x430397['toFixed'](0x2)+'px;
\x20height:'+_0x2a8109['toFixed'](0x2)+'px;
',this['attr'](_0xc7f91d,'style',_0x430397),_0xc7f91d['style']['visibility']=_0x4afa03;

}
},'resizeOffsetLeft':function(_0x3ffd5b,_0x3b016b,_0x3ad907,_0x27eb45){
if(this['JQUERYAVAILABLE'])_0x3ffd5b['width'](_0x3b016b['toFixed'](0x2)),_0x3ffd5b['height'](_0x3ad907['toFixed'](0x2)),_0x3ffd5b['css']('left',_0x27eb45);
else{
var _0x156c47=_0x3ffd5b['style']['visibility'];
_0x3b016b='width:'+_0x3b016b['toFixed'](0x2)+'px;
\x20height:'+_0x3ad907['toFixed'](0x2)+'px;
\x20left:\x20'+_0x27eb45['toFixed'](0x2)+'px;
',this['attr'](_0x3ffd5b,'style',_0x3b016b),_0x3ffd5b['style']['visibility']=_0x156c47;

}
},'resizeOffset':function(_0x179817,_0x59e8a4,_0x516e70,_0x15aed9,_0x2c258b){
if(this['JQUERYAVAILABLE'])_0x179817['width'](_0x59e8a4['toFixed'](0x2)),_0x179817['height'](_0x516e70['toFixed'](0x2)),_0x179817['css']('left',_0x15aed9),_0x179817['css']('top',_0x2c258b);
else{
var _0x84c6e4=_0x179817['style']['visibility'];
_0x59e8a4='width:'+_0x59e8a4['toFixed'](0x2)+'px;
\x20height:'+_0x516e70['toFixed'](0x2)+'px;
\x20left:\x20'+_0x15aed9['toFixed'](0x2)+'px;
\x20top:\x20'+_0x2c258b['toFixed'](0x2)+'px;
',this['attr'](_0x179817,'style',_0x59e8a4),_0x179817['style']['visibility']=_0x84c6e4;

}
},'css':function(_0x3e627c,_0x38cc98){
if(this['JQUERYAVAILABLE'])_0x3e627c['css'](_0x38cc98);
else{
var _0x596593='',_0x1954a5;
for(_0x1954a5 in _0x38cc98)_0x596593+=_0x1954a5+':'+_0x38cc98[_0x1954a5]+';
';
this['attr'](_0x3e627c,'style',_0x596593);

}
},'getOffsets':function(_0x5b4a9f){
return this['JQUERYAVAILABLE']?(_0x5b4a9f=_0x5b4a9f['offset'](),{
'left':_0x5b4a9f['left'],'top':_0x5b4a9f['top']
}):{
'left':_0x5b4a9f['offsetLeft'],'top':_0x5b4a9f['offsetTop']
};

},'attr':function(_0x5243a7,_0x298f39,_0x3b81d2){
if('undefined'===typeof _0x3b81d2)return this['JQUERYAVAILABLE']?_0x5243a7['attr'](_0x298f39):_0x5243a7['getAttribute'](_0x298f39);
this['JQUERYAVAILABLE']?_0x5243a7['attr'](_0x298f39,_0x3b81d2):_0x5243a7['setAttribute'](_0x298f39,_0x3b81d2);

},'show':function(_0x3592a1){
_0x3592a1&&'undefined'!==typeof _0x3592a1&&(this['JQUERYAVAILABLE']?(_0x3592a1['show'](),_0x3592a1['css']('visibility','visible')):_0x3592a1&&(_0x3592a1['style']?_0x3592a1['style']['visibility']='visible':_0x3592a1[0x0]&&(_0x3592a1[0x0]['style']['visibility']='visible')));

},'hide':function(_0x539742){
_0x539742&&'undefined'!==typeof _0x539742&&(this['JQUERYAVAILABLE']?(_0x539742['hide'](),_0x539742['css']('visibility','hidden')):_0x539742&&(_0x539742['style']?_0x539742['style']['visibility']='hidden':_0x539742[0x0]&&(_0x539742[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x11716a){
for(var _0x332704=window['location']['search']['substring'](0x1)['split']('&'),_0x4208f9=0x0;
_0x4208f9<_0x332704['length'];
_0x4208f9++){
var _0x1d57db=_0x332704[_0x4208f9]['match'](/([^=]+?)=(.+)/);
if(_0x1d57db&&decodeURIComponent(_0x1d57db[0x1])==_0x11716a)return decodeURIComponent(_0x1d57db[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x31048d=this['getQueryVariable']('device');
if(_0x31048d)switch(_0x31048d){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5e499e=this['getQueryVariable']('force-rotate');
if(_0x5e499e)switch(_0x5e499e){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x50f6ea,_0x52ee6a){
this['JQUERYAVAILABLE']?_0x50f6ea['css']('zIndex',_0x52ee6a):_0x50f6ea&&(_0x50f6ea['style']?_0x50f6ea['style']['zIndex']=_0x52ee6a:_0x50f6ea[0x0]&&(_0x50f6ea[0x0]['style']['zIndex']=_0x52ee6a));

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
},'init':function(_0x401a61){
this['domHandler']=_0x401a61;
if('undefined'===typeof _0x401a61)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x27b5e1=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x27b5e1['x'],this['mobile']['actualSize']['y']/_0x27b5e1['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3cc49a=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3cc49a=_0x3cc49a['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x27b5e1['x']*_0x3cc49a,this['mobile']['actualSize']['y']=_0x27b5e1['y']*_0x3cc49a,this['scaleRatioMultiplier']['x']=_0x3cc49a,this['scaleRatioMultiplier']['y']=_0x3cc49a;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x27b5e1=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x27b5e1['x'],this['desktop']['actualSize']['y']/_0x27b5e1['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3cc49a=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3cc49a=_0x3cc49a['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x27b5e1['x']*_0x3cc49a,this['desktop']['actualSize']['y']=_0x27b5e1['y']*_0x3cc49a,this['scaleRatioMultiplier']['x']=_0x3cc49a,this['scaleRatioMultiplier']['y']=_0x3cc49a);

},'resizeLayers':function(){
for(var _0x45dec7=0x0;
_0x45dec7<this['coreDivsToResize']['length'];
_0x45dec7++){
var _0x1c4b98=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x45dec7]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x3f66f5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x109382=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x3f66f5&&(_0x3f66f5=0x0),0x0>_0x109382&&(_0x109382=0x0),ig['domHandler']['resizeOffset'](_0x1c4b98,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x3f66f5,_0x109382);
var _0x2b9b21=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1c4b98,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x2b9b21=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x3f66f5=Math['min'](_0x2b9b21['x'],_0x2b9b21['y']),_0x2b9b21=this['mobile']['actualResolution']['y']*_0x3f66f5,_0xd33f6d=this['mobile']['actualResolution']['x']*_0x3f66f5,_0x3f66f5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x2b9b21/0x2),_0x109382=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0xd33f6d/0x2);
0x0>_0x3f66f5&&(_0x3f66f5=0x0),0x0>_0x109382&&(_0x109382=0x0),ig['domHandler']['resizeOffset'](_0x1c4b98,Math['floor'](_0x2b9b21),Math['floor'](_0xd33f6d),_0x3f66f5,_0x109382);

}
}
}else ig['domHandler']['resize'](_0x1c4b98,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1c4b98,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x3f66f5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x109382=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x3f66f5&&(_0x3f66f5=0x0),0x0>_0x109382&&(_0x109382=0x0),ig['domHandler']['resizeOffset'](_0x1c4b98,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3f66f5,_0x109382));

}for(var _0x82c408 in this['adsToResize'])_0x45dec7=ig['domHandler']['getElementById']('#'+_0x82c408),_0x1c4b98=ig['domHandler']['getElementById']('#'+_0x82c408+'-Box'),_0x2b9b21=(window['innerWidth']-this['adsToResize'][_0x82c408]['box-width'])/0x2+'px',_0x3f66f5=(window['innerHeight']-this['adsToResize'][_0x82c408]['box-height'])/0x2+'px',_0x45dec7&&ig['domHandler']['css'](_0x45dec7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1c4b98&&ig['domHandler']['css'](_0x1c4b98,{
'left':_0x2b9b21,'top':_0x3f66f5
});
_0x45dec7=ig['domHandler']['getElementById']('#canvas'),_0x1c4b98=ig['domHandler']['getOffsets'](_0x45dec7),_0x45dec7=_0x1c4b98['left'],_0x1c4b98=_0x1c4b98['top'],_0x2b9b21=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x82c408 in this['dynamicClickableEntityDivs']){
_0x3f66f5=ig['domHandler']['getElementById']('#'+_0x82c408);
if(ig['ua']['mobile']){
var _0xd33f6d=this['dynamicClickableEntityDivs'][_0x82c408]['entity_pos_x'],_0x499000=this['dynamicClickableEntityDivs'][_0x82c408]['entity_pos_y'],_0x13a88a=this['dynamicClickableEntityDivs'][_0x82c408]['width'],_0x109382=this['dynamicClickableEntityDivs'][_0x82c408]['height'];
this['disableStretchToFitOnMobileFlag']?(_0xd33f6d=Math['floor'](_0x45dec7+_0xd33f6d*this['scaleRatioMultiplier']['x'])+'px',_0x499000=Math['floor'](_0x1c4b98+_0x499000*this['scaleRatioMultiplier']['y'])+'px',_0x13a88a=Math['floor'](_0x13a88a*this['scaleRatioMultiplier']['x'])+'px',_0x109382=Math['floor'](_0x109382*this['scaleRatioMultiplier']['y'])+'px'):(_0xd33f6d=Math['floor'](_0xd33f6d*this['sizeRatio']['x'])+'px',_0x499000=Math['floor'](_0x499000*this['sizeRatio']['y'])+'px',_0x13a88a=Math['floor'](_0x13a88a*this['sizeRatio']['x'])+'px',_0x109382=Math['floor'](_0x109382*this['sizeRatio']['y'])+'px');

}else _0xd33f6d=this['dynamicClickableEntityDivs'][_0x82c408]['entity_pos_x'],_0x499000=this['dynamicClickableEntityDivs'][_0x82c408]['entity_pos_y'],_0x13a88a=this['dynamicClickableEntityDivs'][_0x82c408]['width'],_0x109382=this['dynamicClickableEntityDivs'][_0x82c408]['height'],this['enableStretchToFitOnDesktopFlag']?(_0xd33f6d=Math['floor'](_0xd33f6d*this['sizeRatio']['x'])+'px',_0x499000=Math['floor'](_0x499000*this['sizeRatio']['y'])+'px',_0x13a88a=Math['floor'](_0x13a88a*this['sizeRatio']['x'])+'px',_0x109382=Math['floor'](_0x109382*this['sizeRatio']['y'])+'px'):(_0xd33f6d=Math['floor'](_0x45dec7+_0xd33f6d*this['scaleRatioMultiplier']['x'])+'px',_0x499000=Math['floor'](_0x1c4b98+_0x499000*this['scaleRatioMultiplier']['y'])+'px',_0x13a88a=Math['floor'](_0x13a88a*this['scaleRatioMultiplier']['x'])+'px',_0x109382=Math['floor'](_0x109382*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x3f66f5,{
'float':'left','position':'absolute','left':_0xd33f6d,'top':_0x499000,'width':_0x13a88a,'height':_0x109382,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x82c408]['font-size']&&ig['domHandler']['css'](_0x3f66f5,{
'font-size':this['dynamicClickableEntityDivs'][_0x82c408]['font-size']*_0x2b9b21+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x4e0cdd=!0x1,_0x4e0cdd=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x487fd9=this['domHandler']['getElementById']('#orientate'),_0x5f3df0=this['domHandler']['getElementById']('#game');
_0x4e0cdd?(this['domHandler']['show'](_0x487fd9),this['domHandler']['hide'](_0x5f3df0)):(this['domHandler']['show'](_0x5f3df0),this['domHandler']['hide'](_0x487fd9));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0xbc5f6f in this['adsToResize']){
var _0x1d2708=ig['domHandler']['getElementById']('#'+_0xbc5f6f),_0x207233=ig['domHandler']['getElementById']('#'+_0xbc5f6f+'-Box'),_0x379f2d=(window['innerWidth']-this['adsToResize'][_0xbc5f6f]['box-width'])/0x2+'px',_0x1e86e9=(window['innerHeight']-this['adsToResize'][_0xbc5f6f]['box-height'])/0x2+'px';
_0x1d2708&&ig['domHandler']['css'](_0x1d2708,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x207233&&ig['domHandler']['css'](_0x207233,{
'left':_0x379f2d,'top':_0x1e86e9
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x21958a){
return _0x21958a['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1181eb){
return _0x1181eb['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x519f19){
return _0x519f19['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x4ecfbc){
window['scrollTo'](0x0,0x1),_0x4ecfbc['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x1aa8f3=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x577d8c='ontouchstart'in document['documentElement'];
if(_0x1aa8f3&&_0x577d8c){
var _0x35761e=_0x1aa8f3=!0x1,_0x1d9625=0x0,_0x581f91=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x1aa8f3=!0x0);

}catch(_0x527285){

}try{
if(_0x1aa8f3)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x53674e){

}_0x1aa8f3=document['head']||document['body'],_0x577d8c=document['createElement']('style'),_0x577d8c['type']='text/css',_0x577d8c['styleSheet']?_0x577d8c['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x577d8c['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x1aa8f3['appendChild'](_0x577d8c);
try{
addEventListener('test',null,{
get 'passive'(){
_0x35761e=!0x0;

}
});

}catch(_0x290e3d){

}document['addEventListener']('touchstart',function(_0x52a7db){
0x1===_0x52a7db['touches']['length']&&(_0x1d9625=_0x52a7db['touches'][0x0]['clientY'],_0x581f91=0x0===window['pageYOffset']);

},!!_0x35761e&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x3a0bc4){
var _0x129b30;
if(_0x129b30=_0x581f91){
_0x581f91=!0x1,_0x129b30=_0x3a0bc4['touches'][0x0]['clientY'];
var _0x431122=_0x129b30-_0x1d9625;
_0x129b30=(_0x1d9625=_0x129b30,0x0<_0x431122);

}if(_0x129b30)return _0x3a0bc4['preventDefault']();

},!!_0x35761e&&{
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
},'run':function(_0x241261,_0x28726f){
if(this['apiAvailable'][_0x241261])this['apiAvailable'][_0x241261](_0x28726f);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3423a4){
this['debug']&&console['log']('play\x20sound\x20',_0x3423a4);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0xa47f47){
this['debug']&&console['log']('mute'),'undefined'===typeof _0xa47f47?this['stayMuteFlag']=!0x0:_0xa47f47&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x166a70){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x166a70?this['stayMuteFlag']=!0x1:_0x166a70&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3260dd,_0x22738b){
this['parent'](_0x3260dd,_0x22738b);
for(var _0x27b703 in _0x3260dd)this['soundList'][_0x27b703]=_0x27b703,ig['music']['add'](_0x3260dd[_0x27b703]['path']+'.*',_0x27b703);
_0x22738b&&_0x22738b['loop']&&(ig['music']['loop']=_0x22738b['loop']);

},'play':function(_0x36c929){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x36c929?ig['music']['play'](_0x36c929):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x3af768){
console['log']('impactmusic:',_0x3af768),ig['music']['volume']=0x0>_0x3af768?0x0:isNaN(_0x3af768)?0x1:0x1<_0x3af768?0x1:_0x3af768;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x6aeeed){
this['parent'](_0x6aeeed),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x43cf7e){
this['parent'](_0x43cf7e),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1419d6,_0x2b9373){
this['parent'](_0x1419d6,_0x2b9373);
for(var _0x743a12 in _0x1419d6){
var _0x2e6a96=new ig['Sound'](_0x1419d6[_0x743a12]['path']+'.*');
this['soundList'][_0x743a12]=_0x2e6a96;

}
},'play':function(_0xa9a797){
this['stayMuteFlag']||('object'===typeof _0xa9a797?(console['log'](_0xa9a797+'\x20exists'),_0xa9a797['play']()):'string'===typeof _0xa9a797&&this['soundList'][_0xa9a797]['play']());

},'stop':function(_0x1b9ad6){
this['parent'](_0x1b9ad6),_0x1b9ad6['stop']();

},'volume':function(_0x16c9e6){
ig['soundManager']['volume']=0x0>_0x16c9e6?0x0:isNaN(_0x16c9e6)?0x1:0x1<_0x16c9e6?0x1:_0x16c9e6;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x5ddab3){
this['parent'](_0x5ddab3),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x384247){
this['parent'](_0x384247),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3dbad6,_0x1d6553){
this['parent'](_0x3dbad6,_0x1d6553);
for(var _0x28e381 in _0x3dbad6){
var _0x5cc9c5=_0x3dbad6[_0x28e381]['path'],_0x5cc9c5=new Howl({
'src':[_0x5cc9c5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5cc9c5+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x28e381]=_0x5cc9c5;

}
},'play':function(_0x4ca7de){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4ca7de?_0x4ca7de['play']():'string'===typeof _0x4ca7de&&this['soundList'][_0x4ca7de]['play']());

},'stop':function(_0x4f490d){
this['parent'](_0x4f490d),'object'===typeof _0x4f490d?_0x4f490d['stop']():'string'===typeof _0x4f490d&&this['soundList'][_0x4f490d]['stop']();

},'volume':function(_0x1af7ab){
for(var _0xeb0c8c in this['soundList']){
if(0x0>_0x1af7ab){
this['soundList'][_0xeb0c8c]['volume'](0x0);
break;

}isNaN(_0x1af7ab)?this['soundList'][_0xeb0c8c]['volume'](0x1):0x1<_0x1af7ab?this['soundList'][_0xeb0c8c]['volume'](0x1):this['soundList'][_0xeb0c8c]['volume'](_0x1af7ab);

}
},'getVolume':function(){
for(var _0x1314f2 in this['soundList'])return this['soundList'][_0x1314f2]['volume']();

},'mute':function(_0xd39e83){
this['parent'](_0xd39e83),Howler['mute'](!0x0);

},'unmute':function(_0x3861c0){
this['parent'](_0x3861c0),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x21ffd0,_0x4c06d0){
this['parent'](_0x21ffd0,_0x4c06d0);
for(var _0x449e30 in _0x21ffd0){
var _0x3e4285=_0x21ffd0[_0x449e30]['path'],_0x3e4285=new Howl({
'src':[_0x3e4285+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3e4285+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x449e30]=_0x3e4285;

}
},'play':function(_0x2085bb){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x2085bb)this['bgmPlaying']=!0x0,_0x2085bb['play']();
else{
if('string'===typeof _0x2085bb)this['bgmPlaying']=!0x0,this['soundList'][_0x2085bb]['play']();
else for(var _0x9c8e68 in this['soundList']){
this['soundList'][_0x9c8e68]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x43a002){
this['parent'](_0x43a002);
if(this['bgmPlaying']){
for(var _0x264ead in this['soundList'])this['soundList'][_0x264ead]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x15eceb){
console['log']('howler',_0x15eceb);
for(var _0x25762c in this['soundList']){
if(0x0>_0x15eceb){
this['soundList'][_0x25762c]['volume'](0x0);
break;

}isNaN(_0x15eceb)?this['soundList'][_0x25762c]['volume'](0x1):0x1<_0x15eceb?this['soundList'][_0x25762c]['volume'](0x1):this['soundList'][_0x25762c]['volume'](_0x15eceb);

}
},'getVolume':function(){
for(var _0x5959ce in this['soundList'])return this['soundList'][_0x5959ce]['volume']();

},'mute':function(_0x4837e1){
this['parent'](_0x4837e1),Howler['mute'](!0x0);

},'unmute':function(_0x46961e){
this['parent'](_0x46961e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x189ec4,_0x3c6d27){
this['parent'](_0x189ec4,_0x3c6d27);
for(var _0x356104 in _0x189ec4){
this['soundList'][_0x356104]=_0x356104;
var _0x3b330b=_0x189ec4[_0x356104]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3b330b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3b330b+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x189ec4[_0x356104]['startMp3'],'end':_0x189ec4[_0x356104]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x204a11){
console['log']('jukebox:',_0x204a11),0x0>=_0x204a11?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x204a11)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x204a11?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x204a11);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x367a8f){
this['parent'](_0x367a8f),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x3bfaa4){
this['parent'](_0x3bfaa4),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4ae17c){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4ccac1){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2d311b){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4ae17c));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4ae17c,this['initWebAudio'](_0x4ae17c));

},'initWebAudio':function(_0x12b87e){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2fda51='start',_0x3e288d='stop',_0x136f9a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x136f9a['start']&&(_0x2fda51='noteOn'),this['webaudio']['compatibility']['start']=_0x2fda51,'function'!==typeof _0x136f9a['stop']&&(_0x3e288d='noteOff'),this['webaudio']['compatibility']['stop']=_0x3e288d;
for(var _0x348987 in _0x12b87e){
this['soundList'][_0x348987]=_0x348987;
var _0x3e288d=_0x12b87e[_0x348987]['path'],_0x2fda51=_0x3e288d+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x1795b8=_0x3e288d+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1795b8=_0x2fda51):(_0x3e288d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3e288d['indexOf']('safari')&&-0x1>=_0x3e288d['indexOf']('chrome')&&(_0x1795b8=_0x2fda51),_0x3e288d['indexOf']('win64')&&(_0x1795b8=_0x2fda51));
var _0x293844=new XMLHttpRequest();
_0x293844['open']('GET',_0x1795b8,!0x0),_0x293844['responseType']='arraybuffer',_0x293844['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x293844['response'],function(_0x52be27){
this['webaudio']['buffer']=_0x52be27,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x1795b8+'\x22.');

});

}['bind'](this),_0x293844['send']();
if(0x4==_0x293844['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5712fe){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x12b87e));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x3238e5=function(){
var _0x7df837=webaudio['context'],_0x59f33a=_0x7df837['createBuffer'](0x1,0x1,0x5622),_0x49be5b=_0x7df837['createBufferSource']();
_0x49be5b['buffer']=_0x59f33a,_0x49be5b['connect'](_0x7df837['destination']),'undefined'===typeof _0x49be5b['start']?_0x49be5b['noteOn'](0x0):_0x49be5b['start'](0x0),setTimeout(function(){
(_0x49be5b['playbackState']===_0x49be5b['PLAYING_STATE']||_0x49be5b['playbackState']===_0x49be5b['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x3238e5,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x3238e5,!0x1);

}
},'initHTML5Audio':function(_0x46efaa){
if(this['useHTML5Audio']&&this['audio']){
var _0x3fc49f=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x3fc49f['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x3fc49f['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3fc49f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3fc49f['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3fc49f['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x3fc49f['canPlayType']('audio/x-m4a;
')||_0x3fc49f['canPlayType']('audio/m4a;
')||_0x3fc49f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3fc49f['canPlayType']('audio/x-mp4;
')||_0x3fc49f['canPlayType']('audio/mp4;
')||_0x3fc49f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3fc49f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x44b0a8 in _0x46efaa){
this['soundList'][_0x44b0a8]=_0x44b0a8;
var _0x430c11=_0x46efaa[_0x44b0a8]['path'],_0x3fc49f=_0x430c11+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x430c11=_0x430c11+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x283a02=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x283a02=_0x3fc49f:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x283a02=_0x430c11);
if(_0x283a02){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x283a02=_0x430c11):(_0x46efaa=navigator['userAgent']['toLowerCase'](),-0x1!=_0x46efaa['indexOf']('safari')&&-0x1>=_0x46efaa['indexOf']('chrome')&&(_0x283a02=_0x430c11)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x283a02,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x283a02,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x5a5296=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x5a5296,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5a5296,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x55b416,_0x42136f){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x42136f&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0xa7d2ae='start',_0x64f0b3='stop',_0x4766c9=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4766c9['start']&&(_0xa7d2ae='noteOn'),this['webaudio']['compatibility']['start']=_0xa7d2ae,'function'!==typeof _0x4766c9['stop']&&(_0x64f0b3='noteOff'),this['webaudio']['compatibility']['stop']=_0x64f0b3,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x207a33){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x55b416||isNaN(_0x55b416))_0x55b416=0x0,this['pausedTime']&&(_0x55b416=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x55b416,this['webaudio']['buffer']['duration']-_0x55b416),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x55b416));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x55b416);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0xf211be=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x55b416)&&(_0x55b416=0x0,this['pausedTime']&&(_0x55b416=this['pausedTime'])),_0xa7d2ae=this['_duration']-_0x55b416,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1d2382=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x1d2382;

}this['play']();

}['bind'](this),0x3e8*_0xa7d2ae+this['playDelay']),0x4===_0xf211be['readyState']||!_0xf211be['readyState']&&navigator['isCocoonJS'])_0xf211be['readyState']=0x4,_0xf211be['currentTime']=_0x55b416,_0xf211be['muted']=this['muteFlag']||_0xf211be['muted'],_0xf211be['volume']=this['_volume'],setTimeout(function(){
_0xf211be['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x296752=function(){
typeof('function'==this['play'])&&(this['play'](),_0xf211be['removeEventListener']('canplaythrough',_0x296752,!0x1));

}['bind'](this);
_0xf211be['addEventListener']('canplaythrough',_0x296752,!0x1);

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
var _0x2f97db=this['audio'];
0x4==_0x2f97db['readyState']&&(this['pausedTime']=_0x2f97db['currentTime'],_0x2f97db['currentTime']=0x0,_0x2f97db['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x44d870){
if(isNaN(_0x44d870)||null==_0x44d870)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x44d870,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x59d7c5){
this['parent'](_0x59d7c5),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3bc658){
this['parent'](_0x3bc658),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
'path':'media/audio/sfx/engineloop'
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

},'muteSFX':function(_0x32fd3d){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x32fd3d);

},'muteBGM':function(_0x5a4f0e){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5a4f0e);

},'unmuteSFX':function(_0x5b551f){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x5b551f);

},'unmuteBGM':function(_0x199d8a){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x199d8a);

},'muteAll':function(_0x5b92a3){
this['muteSFX'](_0x5b92a3),this['muteBGM'](_0x5b92a3);

},'unmuteAll':function(_0x1ebf42){
this['unlockWebAudio'](),this['unmuteSFX'](_0x1ebf42),this['unmuteBGM'](_0x1ebf42);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5c9fc8;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x2ce4a6=this['bgmPlayer']['jukeboxPlayer'];
if(_0x2ce4a6){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5c9fc8=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x4edb3e=0.1;
ig['ua']['mobile']&&(_0x4edb3e=0.115,ig['ua']['android']&&(_0x4edb3e=0.45,_0x5c9fc8&&(_0x4edb3e=0.3))),_0x2ce4a6['settings']['spritemap']['music']&&(_0x5c9fc8=_0x2ce4a6['settings']['spritemap']['music']['end']-_0x4edb3e,_0x2ce4a6['getCurrentTime']()>=_0x5c9fc8&&(_0x5c9fc8=_0x2ce4a6['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x2ce4a6['play'](_0x5c9fc8,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4edb3e)):_0x2ce4a6['setCurrentTime'](_0x5c9fc8)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5c9fc8=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x4edb3e=0.1,ig['ua']['mobile']&&(_0x4edb3e=0.115,ig['ua']['android']&&(_0x4edb3e=0.45,_0x5c9fc8&&(_0x4edb3e=0.3))),_0x2ce4a6=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x2ce4a6=0.05),ig['music']['currentTrack']&&(_0x5c9fc8=ig['music']['currentTrack']['duration']-_0x4edb3e,ig['music']['currentTrack']['currentTime']>=_0x5c9fc8&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x2ce4a6,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4edb3e)):ig['music']['currentTrack']['currentTime']=_0x2ce4a6)));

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
var _0x12679a=null;
return this['browserPrefixes']['forEach'](function(_0x215065){
if(this['getHiddenPropertyName'](_0x215065)in document)return _0x12679a=_0x215065;

}['bind'](this)),_0x12679a;

},'getHiddenPropertyName':function(_0x5d7f8e){
return _0x5d7f8e?_0x5d7f8e+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1c4eca){
return(_0x1c4eca?_0x1c4eca:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2cb5ad){
return _0x2cb5ad?_0x2cb5ad+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1bf1c7){
window['focus']&&_0x1bf1c7&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x3d4a68){
if(!this['hasView']()||'pause'===_0x3d4a68['type']||'pageHide'===_0x3d4a68['type']||'blur'===_0x3d4a68['type']||'focusout'===_0x3d4a68['type']){
if('blur'===_0x3d4a68['type']||'focusout'===_0x3d4a68['type']){
var _0x5da5ea=_0x3d4a68['path']||_0x3d4a68['composedPath']&&_0x3d4a68['composedPath']();
if(_0x5da5ea&&0x2<_0x5da5ea['length']||_0x3d4a68['srcElement']&&('INPUT'===_0x3d4a68['srcElement']['tagName']||'TEXTAREA'===_0x3d4a68['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x3d4a68);

}if('focus'===_0x3d4a68['type']||'focusin'===_0x3d4a68['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3d4a68);

},'startDelayedEventHandler':function(_0x11a71a){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4a0131){
this['handleDelayedEvent'](_0x4a0131);

}['bind'](this,_0x11a71a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x11a71a):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x59b24d){
this['handleDelayedEvent'](_0x59b24d);

}['bind'](this,_0x11a71a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x11a71a):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x287352){
this['handleDelayedEvent'](_0x287352);

}['bind'](this,_0x11a71a),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x11a71a);

},'onChange':function(_0x426dca){
this['startDelayedEventHandler'](_0x426dca);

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

},'isSet':function(_0x261690){
return null!==this['get'](_0x261690);

},'initUnset':function(_0x2286ad,_0x4f2099){
null===this['get'](_0x2286ad)&&this['set'](_0x2286ad,_0x4f2099);

},'get':function(_0x15f2e1){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x15f2e1));

}catch(_0x553100){
return window['localStorage']['getItem'](_0x15f2e1);

}
},'getInt':function(_0x39b3d9){
return~~this['get'](_0x39b3d9);

},'getFloat':function(_0x13df3c){
return parseFloat(this['get'](_0x13df3c));

},'getBool':function(_0x1c2ec2){
return!!this['get'](_0x1c2ec2);

},'key':function(_0x3bdba8){
return this['isCapable']()?window['localStorage']['key'](_0x3bdba8):null;

},'set':function(_0x1e9b3d,_0x4e62e5){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1e9b3d,JSON['stringify'](_0x4e62e5));

}catch(_0x5c0025){
console['log'](_0x5c0025);

}
},'setHighest':function(_0x422616,_0x1faa13){
_0x1faa13>this['getFloat'](_0x422616)&&this['set'](_0x422616,_0x1faa13);

},'remove':function(_0x2eeb4d){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2eeb4d);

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
for(var _0x4f2bbf in this['bindings']){
this[_0x4f2bbf]=_0x4f2bbf;
for(var _0x5e4bd4=0x0;
_0x5e4bd4<this['bindings'][_0x4f2bbf]['length'];
_0x5e4bd4++)ig['input']['bind'](this['bindings'][_0x4f2bbf][_0x5e4bd4],_0x4f2bbf);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x17237d=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x17237d/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x17237d/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0xaa620 in this['bindings']){
this[_0xaa620]=_0xaa620;
for(var _0x35a178=0x0;
_0x35a178<this['bindings'][_0xaa620]['length'];
_0x35a178++)ig['input']['bind'](this['bindings'][_0xaa620][_0x35a178],_0xaa620);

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
var _0x41f921=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x41f921&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x41f921;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4c3659){
return'object'==typeof _0x4c3659?_0x4c3659['pressed']:0x1==_0x4c3659;

},'buttonDown':function(_0x3f1c4a){
if(_0x3f1c4a=this['bindings'][_0x3f1c4a])this['states'][_0x3f1c4a]=!0x0,this['downLocks'][_0x3f1c4a]||(this['presses'][_0x3f1c4a]=!0x0,this['downLocks'][_0x3f1c4a]=!0x0);

},'buttonUp':function(_0x3b4efd){
if((_0x3b4efd=this['bindings'][_0x3b4efd])&&this['downLocks'][_0x3b4efd]&&!this['upLocks'][_0x3b4efd])this['states'][_0x3b4efd]=!0x1,this['releases'][_0x3b4efd]=!0x0,this['upLocks'][_0x3b4efd]=!0x0;

},'clearPressed':function(){
for(var _0x26d58b in this['releases'])this['states'][_0x26d58b]=!0x1,this['downLocks'][_0x26d58b]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x1a3b95,_0x11220a){
this['bindings'][_0x1a3b95]=_0x11220a;

},'unbind':function(_0x34e2dd){
this['releases'][this['bindings'][_0x34e2dd]]=!0x0,this['bindings'][_0x34e2dd]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x399e6b){
return this['states'][_0x399e6b];

},'pressed':function(_0x158e04){
return this['presses'][_0x158e04];

},'released':function(_0x303f10){
return this['releases'][_0x303f10];

},'clamp':function(_0x3c2ff6,_0x597e6e,_0x4ac548){
return _0x3c2ff6<_0x597e6e?_0x597e6e:_0x3c2ff6>_0x4ac548?_0x4ac548:_0x3c2ff6;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x49bb8b in this['bindings']){
for(var _0x324579=!0x1,_0x3119a4=0x0;
_0x3119a4<this['list']['length'];
_0x3119a4++){
var _0x2dca15=this['list'][_0x3119a4];
if(_0x2dca15&&_0x2dca15['buttons']&&this['buttonPressed'](_0x2dca15['buttons'][_0x49bb8b])){
_0x324579=!0x0;
break;

}
}_0x324579?this['buttonDown'](_0x49bb8b):this['buttonUp'](_0x49bb8b);

}for(_0x3119a4=0x0;
_0x3119a4<this['list']['length'];
_0x3119a4++)if((_0x2dca15=this['list'][_0x3119a4])&&_0x2dca15['axes']){
_0x49bb8b=_0x2dca15['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x324579=_0x2dca15['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x6b1635=_0x2dca15['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2dca15=_0x2dca15['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x49bb8b)?0x0:_0x49bb8b,this['leftStick']['y']+=isNaN(_0x324579)?0x0:_0x324579,this['rightStick']['x']+=isNaN(_0x6b1635)?0x0:_0x6b1635,this['rightStick']['y']+=isNaN(_0x2dca15)?0x0:_0x2dca15;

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
for(var _0x51f03e in this['bindings'])for(var _0x423727=0x0;
_0x423727<this['bindings'][_0x51f03e]['length'];
_0x423727++)ig['gamepadInput']['bind'](this['bindings'][_0x51f03e][_0x423727],_0x51f03e);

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
for(var _0x3e57c7=[],_0x58a864=0x0;
_0x58a864<ig['multitouchInput']['touches']['length'];
_0x58a864++){
var _0x4f1446=ig['multitouchInput']['touches'][_0x58a864];
_0x3e57c7['push']({
'x':_0x4f1446['x'],'y':_0x4f1446['y']
});

}return _0x3e57c7;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x12784d){
if(ig['ua']['touchDevice']){
var _0x4563f6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x28e889=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4563f6=ig['system']['scale']*(_0x4563f6/ ig['system']['realWidth']),_0x28e889=ig['system']['scale']*(_0x28e889/ ig['system']['realHeight']);
if(_0x12784d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x12784d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x15f6c3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x15f6c3=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3cf302=0x0;
_0x3cf302<_0x12784d['touches']['length'];
_0x3cf302++){
var _0x4157a1=_0x12784d['touches'][_0x3cf302];
_0x4157a1&&this['touches']['push']({
'x':(_0x4157a1['clientX']-_0x15f6c3['left'])/_0x4563f6,'y':(_0x4157a1['clientY']-_0x15f6c3['top'])/_0x28e889
});

}
}else this['windowMove'](_0x12784d);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3c8bfa){

}
},'touchdown':function(_0x4b8427){
var _0x286806=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3b7501=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x286806=ig['system']['scale']*(_0x286806/ ig['system']['realWidth']),_0x3b7501=ig['system']['scale']*(_0x3b7501/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4b8427);
else{
if(ig['ua']['touchDevice']&&_0x4b8427['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4b8427['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2f3446={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2f3446=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x46dc33=0x0;
_0x46dc33<_0x4b8427['touches']['length'];
_0x46dc33++){
var _0x46d8f3=_0x4b8427['touches'][_0x46dc33];
_0x46d8f3&&this['touches']['push']({
'x':(_0x46d8f3['clientX']-_0x2f3446['left'])/_0x286806,'y':(_0x46d8f3['clientY']-_0x2f3446['top'])/_0x3b7501
});

}
}
}
},'touchup':function(_0x1ca0ed){
var _0xd19388=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0xd19388=ig['system']['scale']*(_0xd19388/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1ca0ed);
else{
this['lastEventUp']=_0x1ca0ed;
var _0x4617ed={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4617ed=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1ca0ed=(_0x1ca0ed['changedTouches'][0x0]['clientX']-_0x4617ed['left'])/_0xd19388;
for(_0xd19388=0x0;
_0xd19388<this['touches']['length'];
_0xd19388++)this['touches'][_0xd19388]['x']>=_0x1ca0ed-0x28&&this['touches'][_0xd19388]['x']<=_0x1ca0ed+0x28&&this['touches']['splice'](_0xd19388,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x435292){

}
},'windowKeyDown':function(_0x3cb083){
var _0x3db5bd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3c9dd0=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3db5bd=ig['system']['scale']*(_0x3db5bd/ ig['system']['realWidth']),_0x3c9dd0=ig['system']['scale']*(_0x3c9dd0/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x540f18={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x540f18=ig['system']['canvas']['getBoundingClientRect']()),_0x3cb083=_0x3cb083['changedTouches']?_0x3cb083['changedTouches']:[_0x3cb083];
for(var _0x29fcca=0x0;
_0x29fcca<_0x3cb083['length'];
++_0x29fcca){
for(var _0x4f2987=_0x3cb083[_0x29fcca],_0x32e78f='undefined'!=typeof _0x4f2987['identifier']?_0x4f2987['identifier']:'undefined'!=typeof _0x4f2987['pointerId']?_0x4f2987['pointerId']:0x1,_0x2890a1=(_0x4f2987['clientX']-_0x540f18['left'])/_0x3db5bd,_0x4f2987=(_0x4f2987['clientY']-_0x540f18['top'])/_0x3c9dd0,_0x58f085=0x0;
_0x58f085<this['touches']['length'];
++_0x58f085)this['touches'][_0x58f085]['identifier']==_0x32e78f&&this['touches']['splice'](_0x58f085,0x1);
this['touches']['push']({
'x':_0x2890a1,'y':_0x4f2987,'identifier':_0x32e78f
});

}for(_0x3db5bd=0x0;
_0x3db5bd<this['touches']['length'];
_0x3db5bd++);

}
},'windowKeyUp':function(_0x2e1604){
_0x2e1604='undefined'!=typeof _0x2e1604['identifier']?_0x2e1604['identifier']:'undefined'!=typeof _0x2e1604['pointerId']?_0x2e1604['pointerId']:0x1;
for(var _0x6c500d=0x0;
_0x6c500d<this['touches']['length'];
++_0x6c500d)this['touches'][_0x6c500d]['identifier']==_0x2e1604&&this['touches']['splice'](_0x6c500d,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x28995d){

}
},'windowMove':function(_0x6fd651){
var _0x275e72=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x517c02=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x275e72=ig['system']['scale']*(_0x275e72/ ig['system']['realWidth']),_0x517c02=ig['system']['scale']*(_0x517c02/ ig['system']['realHeight']),_0x5d36cf={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5d36cf=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x3e6208='undefined'!=typeof _0x6fd651['identifier']?_0x6fd651['identifier']:'undefined'!=typeof _0x6fd651['pointerId']?_0x6fd651['pointerId']:0x1,_0x4b01f8=0x0;
_0x4b01f8<this['touches']['length'];
++_0x4b01f8)if(this['touches'][_0x4b01f8]['identifier']==_0x3e6208){
var _0x1ff9a6=(_0x6fd651['clientY']-_0x5d36cf['top'])/_0x517c02;
this['touches'][_0x4b01f8]['x']=(_0x6fd651['clientX']-_0x5d36cf['left'])/_0x275e72,this['touches'][_0x4b01f8]['y']=_0x1ff9a6;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3236e2){

}
},'clear':function(){
for(var _0x59907a=0x0;
_0x59907a<this['released']['length'];
++_0x59907a)this['released'][_0x59907a]&&(this['released']['splice'](_0x59907a,0x1),_0x59907a--);

},'pollMultitouch':function(_0x479295){
!this['multitouchCapable']&&0x1<_0x479295&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x399cfa,_0x448a2b){
for(var _0x596770=0x0;
_0x596770<_0x448a2b['length'];
_0x596770++)for(var _0xe149f4=0x0;
_0xe149f4<_0x399cfa['length'];
_0xe149f4++)_0x399cfa[_0xe149f4]['identifier']===_0x448a2b[_0x596770]['identifier']&&(_0x399cfa['splice'](_0xe149f4,0x1),_0xe149f4--);

},'updateSizeProperties':function(){
var _0x1e6c6a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x26cd51=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x1e6c6a/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x26cd51/ ig['system']['realHeight']);

},'upgrade':function(_0x6c11db,_0x5c34b8,_0x215fc){
var _0x160994={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x160994=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x17610c=(_0x215fc['clientX']-_0x160994['left'])/this['scaleX'],_0x160994=(_0x215fc['clientY']-_0x160994['top'])/this['scaleY'],_0x4c9663=0x0;
_0x4c9663<_0x6c11db['length'];
_0x4c9663++)if(void 0x0!==typeof _0x6c11db[_0x4c9663]['identifier']&&void 0x0!==typeof _0x215fc['identifier']&&_0x215fc['identifier']===_0x6c11db[_0x4c9663]['identifier']){
_0x6c11db['splice'](_0x4c9663,0x1),_0x5c34b8['push']({
'identifier':_0x215fc['identifier'],'x':_0x17610c,'y':_0x160994
});
break;

}
},'updateArray':function(_0x2b4273,_0x2c3f79){
var _0x59189d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x59189d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5ea74b=(_0x2c3f79['clientX']-_0x59189d['left'])/this['scaleX'],_0x59189d=(_0x2c3f79['clientY']-_0x59189d['top'])/this['scaleY'],_0xb43890=0x0;
_0xb43890<_0x2b4273['length'];
_0xb43890++)if(void 0x0!==typeof _0x2b4273[_0xb43890]['identifier']&&void 0x0!==typeof _0x2c3f79['identifier']&&_0x2c3f79['identifier']===_0x2b4273[_0xb43890]['identifier']){
_0x2b4273[_0xb43890]['x']=_0x5ea74b,_0x2b4273[_0xb43890]['y']=_0x59189d;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x5690dd,_0x55fda8){
null===this['get'](_0x5690dd)&&this['set'](_0x5690dd,_0x55fda8);

},'set':function(_0x5de1f6,_0x2409a5){
this['tempData'][_0x5de1f6]=JSON['stringify'](_0x2409a5);

},'setHighest':function(_0x2c99d8,_0x45f5bf){
_0x45f5bf>this['getFloat'](_0x2c99d8)&&this['set'](_0x2c99d8,_0x45f5bf);

},'get':function(_0x4adf18){
return'undefined'==typeof this['tempData'][_0x4adf18]?null:JSON['parse'](this['tempData'][_0x4adf18]);

},'getInt':function(_0x1394ae){
return~~this['get'](_0x1394ae);

},'getFloat':function(_0x17d7f8){
return parseFloat(this['get'](_0x17d7f8));

},'getBool':function(_0x1b19e2){
return!!this['get'](_0x1b19e2);

},'isSet':function(_0x1aeeb3){
return null!==this['get'](_0x1aeeb3);

},'remove':function(_0x14de50){
delete this['tempData'][_0x14de50];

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

}catch(_0x4f4bbd){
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

},'press':function(_0x27503e){
return ig['input']['pressed'](_0x27503e)||this['gamepad']&&this['gamepad']['press'](_0x27503e)?!0x0:!0x1;

},'held':function(_0x511f8b){
return ig['input']['state'](_0x511f8b)||this['gamepad']&&this['gamepad']['state'](_0x511f8b)?!0x0:!0x1;

},'release':function(_0xa80f2f){
return ig['input']['released'](_0xa80f2f)||this['gamepad']&&this['gamepad']['released'](_0xa80f2f)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x129d67,_0x4b980c,_0x324419,_0x3e0e2f,_0x2ebe6c){
return _0x129d67['x']>_0x4b980c+_0x3e0e2f||_0x129d67['x']<_0x4b980c||_0x129d67['y']>_0x324419+_0x2ebe6c||_0x129d67['y']<_0x324419?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4ed4d6){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x1f6830){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x1f6830):null;

},'storageGet':function(_0x1d6997){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x1d6997):null;

},'storageSet':function(_0x3cc66c,_0x9b1b73){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x3cc66c,_0x9b1b73):null;

},'assert':function(_0x265df9,_0x145a19,_0x1d302f){
if(_0x145a19!==_0x1d302f)throw'actualValue:'+_0x145a19+'\x20not\x20equal\x20to\x20testValue:'+_0x1d302f+'\x20at\x20'+_0x265df9;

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
var _0x232df0=this['storage']['get'](this['storageName']);
if(null===_0x232df0||'undefined'===typeof _0x232df0)_0x232df0=this['initData']();
for(var _0x3a6ca5 in _0x232df0)this['sessionData'][_0x3a6ca5]=_0x232df0[_0x3a6ca5];
this['storage']['set'](this['storageName'],_0x232df0);

},ig['Game']['prototype']['saveAll']=function(){
var _0x33bc19=this['storage']['get'](this['storageName']),_0x36ce56;
for(_0x36ce56 in _0x33bc19)_0x33bc19[_0x36ce56]=this['sessionData'][_0x36ce56];
this['storage']['set'](this['storageName'],_0x33bc19);

},ig['Game']['prototype']['load']=function(_0x2a4bb6){
return this['storage']['get'](this['storageName'])[_0x2a4bb6];

},ig['Game']['prototype']['save']=function(_0x162e65,_0xf94ae){
var _0x25645f=this['storage']['get'](this['storageName']);
_0x25645f[_0x162e65]=_0xf94ae,this['storage']['set'](this['storageName'],_0x25645f);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'logo':new ig['Image']('media/graphics/sprites/ui/title.png'),'loadingBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'loadingBg':new ig['Image']('media/graphics/loading/loading-bar-bg.png'),'init':function(_0x1e4b76,_0x57a11a){
this['parent'](_0x1e4b76,_0x57a11a),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x421870){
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

}catch(_0x48be64){
console['log'](_0x48be64);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x421870&&_0x421870();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,0x1<this['_drawStatus']&&(this['_drawStatus']=0x1),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x20af47,_0x7d4c7e,_0x23b401,_0x16f368;
ig['system']['width']>this['bg']['width']?scale=ig['system']['width']/this['bg']['width']:ig['system']['height']>this['bg']['height']&&(scale=ig['system']['height']/this['bg']['height']),_0x20af47=this['bg']['width']*scale,_0x7d4c7e=this['bg']['height']*scale,_0x23b401=ig['system']['width']-_0x20af47+(ig['system']['width']+0x190*scale<_0x20af47?0x190*scale:0x0),_0x16f368=ig['system']['height']-_0x7d4c7e,1.1<ig['responsive']['scaleY']&&(_0x23b401=-(0x226*scale)),ig['packer']?this['bg']['drawImage'](_0x23b401,_0x16f368,_0x20af47,_0x7d4c7e):ig['system']['context']['drawImage'](this['bg']['data'],_0x23b401,_0x16f368,_0x20af47,_0x7d4c7e),this['logo']['draw'](ig['system']['width']/0x2-this['logo']['width']/0x2,0xfa),_0x23b401=ig['system']['width']/0x2-this['loadingBg']['width']/0x2,_0x16f368=ig['system']['height']/0x2+0x15e,this['loadingBg']['draw'](_0x23b401,_0x16f368),_0x20af47=this['_drawStatus']*this['loadingBar']['width'],_0x7d4c7e=this['loadingBar']['height'],_0x23b401=ig['system']['width']/0x2-this['loadingBar']['width']/0x2,_0x16f368+=this['loadingBg']['height']/0x2-_0x7d4c7e/0x2,this['loadingBar']['drawImage'](_0x23b401,_0x16f368,_0x20af47,_0x7d4c7e),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x3b0d8e=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x3b0d8e['save'](),_0x3b0d8e['textBaseline']='bottom',_0x3b0d8e['textAlign']='left',_0x3b0d8e['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x3b0d8e['fillStyle']=fillStyle||'#000',_0x3b0d8e['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x3b0d8e['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x378ca3){
for(var _0x12144f=0x0;
_0x12144f<this['length'];
++_0x12144f)if(this[_0x12144f]===_0x378ca3)return _0x12144f;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x5f10a9=[],_0x2a30e7=0x0;
_0x2a30e7<this['tweens']['length'];
_0x2a30e7++)this['tweens'][_0x2a30e7]['update'](),this['tweens'][_0x2a30e7]['complete']||_0x5f10a9['push'](this['tweens'][_0x2a30e7]);
this['tweens']=_0x5f10a9;

}
},ig['Entity']['prototype']['tween']=function(_0x40edae,_0x332126,_0x29fe2c){
return _0x40edae=new ig['Tween'](this,_0x40edae,_0x332126,_0x29fe2c),this['tweens']['push'](_0x40edae),_0x40edae;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x500da9=0x0;
_0x500da9<this['tweens']['length'];
_0x500da9++)this['tweens'][_0x500da9]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x27b940=0x0;
_0x27b940<this['tweens']['length'];
_0x27b940++)this['tweens'][_0x27b940]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x32f47b){
for(var _0x57d6d4=0x0;
_0x57d6d4<this['tweens']['length'];
_0x57d6d4++)this['tweens'][_0x57d6d4]['stop'](_0x32f47b);

},ig['Tween']=function(_0x3932bb,_0x2e470e,_0x1a66b0,_0x595d96){
var _0x373d50={

},_0x1ad915={

},_0x2ff4a7={

},_0x4cd7c0=0x0,_0x9707dc=!0x1,_0x347181=!0x1,_0x173539=!0x1;
this['duration']=_0x1a66b0,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onAfterDelay']=null,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x595d96),this['loopNum']=this['loopCount'],this['chain']=function(_0x162684){
return _0x173539=_0x162684,this;

},this['initEnd']=function(_0x300b0e,_0x457128,_0x18bae1){
if('object'!==typeof _0x457128[_0x300b0e])_0x18bae1[_0x300b0e]=_0x457128[_0x300b0e];
else{
for(subprop in _0x457128[_0x300b0e])_0x18bae1[_0x300b0e]||(_0x18bae1[_0x300b0e]={

}),this['initEnd'](subprop,_0x457128[_0x300b0e],_0x18bae1[_0x300b0e]);

}
},this['initStart']=function(_0x31e16,_0x22f704,_0xfb0caf,_0x18b03f){
if('object'!==typeof _0xfb0caf[_0x31e16])'undefined'!==typeof _0x22f704[_0x31e16]&&(_0x18b03f[_0x31e16]=_0xfb0caf[_0x31e16]);
else{
for(subprop in _0xfb0caf[_0x31e16])_0x18b03f[_0x31e16]||(_0x18b03f[_0x31e16]={

}),'undefined'!==typeof _0x22f704[_0x31e16]&&this['initStart'](subprop,_0x22f704[_0x31e16],_0xfb0caf[_0x31e16],_0x18b03f[_0x31e16]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x4cd7c0=0x0,-0x1==_0x3932bb['tweens']['indexOf'](this)&&_0x3932bb['tweens']['push'](this),_0x347181=!0x0,_0x9707dc=new ig['Timer']();
for(var _0x29e8ab in _0x2e470e)this['initEnd'](_0x29e8ab,_0x2e470e,_0x1ad915);
for(_0x29e8ab in _0x1ad915)this['initStart'](_0x29e8ab,_0x1ad915,_0x3932bb,_0x373d50),this['initDelta'](_0x29e8ab,_0x2ff4a7,_0x3932bb,_0x1ad915);
return this;

},this['initDelta']=function(_0x1b7d9b,_0x178d58,_0x39678b,_0x52d741){
if('object'!==typeof _0x52d741[_0x1b7d9b])_0x178d58[_0x1b7d9b]=_0x52d741[_0x1b7d9b]-_0x39678b[_0x1b7d9b];
else{
for(subprop in _0x52d741[_0x1b7d9b])_0x178d58[_0x1b7d9b]||(_0x178d58[_0x1b7d9b]={

}),this['initDelta'](subprop,_0x178d58[_0x1b7d9b],_0x39678b[_0x1b7d9b],_0x52d741[_0x1b7d9b]);

}
},this['propUpdate']=function(_0x1a7fe8,_0x22137c,_0x42f2a5,_0x2d976f,_0x4afafb){
if('object'!==typeof _0x42f2a5[_0x1a7fe8])_0x22137c[_0x1a7fe8]='undefined'!=typeof _0x42f2a5[_0x1a7fe8]?_0x42f2a5[_0x1a7fe8]+_0x2d976f[_0x1a7fe8]*_0x4afafb:_0x22137c[_0x1a7fe8];
else{
for(subprop in _0x42f2a5[_0x1a7fe8])this['propUpdate'](subprop,_0x22137c[_0x1a7fe8],_0x42f2a5[_0x1a7fe8],_0x2d976f[_0x1a7fe8],_0x4afafb);

}
},this['propSet']=function(_0x24a466,_0x110e7f,_0x27efd2){
if('object'!==typeof _0x110e7f[_0x24a466])_0x27efd2[_0x24a466]=_0x110e7f[_0x24a466];
else{
for(subprop in _0x110e7f[_0x24a466])_0x27efd2[_0x24a466]||(_0x27efd2[_0x24a466]={

}),this['propSet'](subprop,_0x110e7f[_0x24a466],_0x27efd2[_0x24a466]);

}
},this['update']=function(){
if(!_0x347181)return!0x1;
if(this['delay']){
if(_0x9707dc['delta']()<this['delay'])return;
this['delay']=0x0,_0x9707dc['reset']();
if(this['onAfterDelay']instanceof Function)this['onAfterDelay']();

}if(this['paused']||this['complete'])return!0x1;
var _0x51ddbf=(_0x9707dc['delta']()+_0x4cd7c0)/this['duration'],_0x51ddbf=0x1<_0x51ddbf?0x1:_0x51ddbf,_0x4dce8a=this['easing'](_0x51ddbf);
for(property in _0x2ff4a7)this['propUpdate'](property,_0x3932bb,_0x373d50,_0x2ff4a7,_0x4dce8a);
if(this['onUpdate']instanceof Function)this['onUpdate']();
if(0x1<=_0x51ddbf){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete']instanceof Function)this['onComplete']();
return _0x173539&&_0x173539['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x373d50)this['propSet'](property,_0x373d50,_0x3932bb);
_0x4cd7c0=0x0,_0x9707dc['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x51ddbf={

},_0x4dce8a={

},ig['merge'](_0x51ddbf,_0x1ad915),ig['merge'](_0x4dce8a,_0x373d50),ig['merge'](_0x373d50,_0x51ddbf),ig['merge'](_0x1ad915,_0x4dce8a);
for(property in _0x1ad915)this['initDelta'](property,_0x2ff4a7,_0x3932bb,_0x1ad915);
_0x4cd7c0=0x0,_0x9707dc['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x9707dc&&_0x9707dc['delta']&&(_0x4cd7c0+=_0x9707dc['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x9707dc&&_0x9707dc['reset']&&_0x9707dc['reset']();

},this['stop']=function(_0x1fc849){
_0x1fc849&&(this['loop']=this['complete']=this['paused']=!0x1,_0x4cd7c0+=_0x1a66b0,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x17e687){
return _0x17e687;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x5dd44e){
return _0x5dd44e*_0x5dd44e;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x155b55){
return-_0x155b55*(_0x155b55-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x40005c){
return 0x1>(_0x40005c*=0x2)?0.5*_0x40005c*_0x40005c:-0.5*(--_0x40005c*(_0x40005c-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x10f700){
return _0x10f700*_0x10f700*_0x10f700;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x369230){
return--_0x369230*_0x369230*_0x369230+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x33ac93){
return 0x1>(_0x33ac93*=0x2)?0.5*_0x33ac93*_0x33ac93*_0x33ac93:0.5*((_0x33ac93-=0x2)*_0x33ac93*_0x33ac93+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x117656){
return _0x117656*_0x117656*_0x117656*_0x117656;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1d593c){
return-(--_0x1d593c*_0x1d593c*_0x1d593c*_0x1d593c-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x240054){
return 0x1>(_0x240054*=0x2)?0.5*_0x240054*_0x240054*_0x240054*_0x240054:-0.5*((_0x240054-=0x2)*_0x240054*_0x240054*_0x240054-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x23fd3f){
return _0x23fd3f*_0x23fd3f*_0x23fd3f*_0x23fd3f*_0x23fd3f;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x34dec4){
return(_0x34dec4-=0x1)*_0x34dec4*_0x34dec4*_0x34dec4*_0x34dec4+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x163c8e){
return 0x1>(_0x163c8e*=0x2)?0.5*_0x163c8e*_0x163c8e*_0x163c8e*_0x163c8e*_0x163c8e:0.5*((_0x163c8e-=0x2)*_0x163c8e*_0x163c8e*_0x163c8e*_0x163c8e+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x2062b9){
return-Math['cos'](_0x2062b9*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x18761b){
return Math['sin'](_0x18761b*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x12a2ed){
return-0.5*(Math['cos'](Math['PI']*_0x12a2ed)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x13ba1d){
return 0x0==_0x13ba1d?0x0:Math['pow'](0x2,0xa*(_0x13ba1d-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x3a0e48){
return 0x1==_0x3a0e48?0x1:-Math['pow'](0x2,-0xa*_0x3a0e48)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0xd4ca3d){
return 0x0==_0xd4ca3d?0x0:0x1==_0xd4ca3d?0x1:0x1>(_0xd4ca3d*=0x2)?0.5*Math['pow'](0x2,0xa*(_0xd4ca3d-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0xd4ca3d-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1a801a){
return-(Math['sqrt'](0x1-_0x1a801a*_0x1a801a)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x5231a3){
return Math['sqrt'](0x1- --_0x5231a3*_0x5231a3);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x2a1962){
return 0x1>(_0x2a1962/=0.5)?-0.5*(Math['sqrt'](0x1-_0x2a1962*_0x2a1962)-0x1):0.5*(Math['sqrt'](0x1-(_0x2a1962-=0x2)*_0x2a1962)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x149c50){
var _0x569a4f,_0x1213ad=0.1,_0x405b7d=0.4;
if(0x0==_0x149c50)return 0x0;
if(0x1==_0x149c50)return 0x1;
return _0x405b7d||(_0x405b7d=0.3),!_0x1213ad||0x1>_0x1213ad?(_0x1213ad=0x1,_0x569a4f=_0x405b7d/0x4):_0x569a4f=_0x405b7d/(0x2*Math['PI'])*Math['asin'](0x1/_0x1213ad),-(_0x1213ad*Math['pow'](0x2,0xa*(_0x149c50-=0x1))*Math['sin'](0x2*(_0x149c50-_0x569a4f)*Math['PI']/_0x405b7d));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3783d8){
var _0x165d9e,_0x22d525=0.1,_0x3af9a9=0.4;
if(0x0==_0x3783d8)return 0x0;
if(0x1==_0x3783d8)return 0x1;
return _0x3af9a9||(_0x3af9a9=0.3),!_0x22d525||0x1>_0x22d525?(_0x22d525=0x1,_0x165d9e=_0x3af9a9/0x4):_0x165d9e=_0x3af9a9/(0x2*Math['PI'])*Math['asin'](0x1/_0x22d525),_0x22d525*Math['pow'](0x2,-0xa*_0x3783d8)*Math['sin'](0x2*(_0x3783d8-_0x165d9e)*Math['PI']/_0x3af9a9)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x26bb68){
var _0x234536,_0x71c9a9=0.1,_0x5ce7f7=0.4;
if(0x0==_0x26bb68)return 0x0;
if(0x1==_0x26bb68)return 0x1;
return _0x5ce7f7||(_0x5ce7f7=0.3),!_0x71c9a9||0x1>_0x71c9a9?(_0x71c9a9=0x1,_0x234536=_0x5ce7f7/0x4):_0x234536=_0x5ce7f7/(0x2*Math['PI'])*Math['asin'](0x1/_0x71c9a9),0x1>(_0x26bb68*=0x2)?-0.5*_0x71c9a9*Math['pow'](0x2,0xa*(_0x26bb68-=0x1))*Math['sin'](0x2*(_0x26bb68-_0x234536)*Math['PI']/_0x5ce7f7):0.5*_0x71c9a9*Math['pow'](0x2,-0xa*(_0x26bb68-=0x1))*Math['sin'](0x2*(_0x26bb68-_0x234536)*Math['PI']/_0x5ce7f7)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x2e7f60){
return _0x2e7f60*_0x2e7f60*(2.70158*_0x2e7f60-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x4d03df){
return(_0x4d03df-=0x1)*_0x4d03df*(2.70158*_0x4d03df+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x39346b){
return 0x1>(_0x39346b*=0x2)?0.5*_0x39346b*_0x39346b*(3.5949095*_0x39346b-2.5949095):0.5*((_0x39346b-=0x2)*_0x39346b*(3.5949095*_0x39346b+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x465b0a){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x465b0a);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x39a4dc){
return(_0x39a4dc/=0x1)<0x1/2.75?7.5625*_0x39a4dc*_0x39a4dc:_0x39a4dc<0x2/2.75?7.5625*(_0x39a4dc-=1.5/2.75)*_0x39a4dc+0.75:_0x39a4dc<2.5/2.75?7.5625*(_0x39a4dc-=2.25/2.75)*_0x39a4dc+0.9375:7.5625*(_0x39a4dc-=2.625/2.75)*_0x39a4dc+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1f9556){
return 0.5>_0x1f9556?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1f9556):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1f9556-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x22f39e,_0x146c63){
var _0x437c85=_0x22f39e['length']-0x1,_0xb3d093=_0x437c85*_0x146c63,_0x3c3288=Math['floor'](_0xb3d093),_0x4fb919=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x146c63?_0x4fb919(_0x22f39e[0x0],_0x22f39e[0x1],_0xb3d093):0x1<_0x146c63?_0x4fb919(_0x22f39e[_0x437c85],_0x22f39e[_0x437c85-0x1],_0x437c85-_0xb3d093):_0x4fb919(_0x22f39e[_0x3c3288],_0x22f39e[_0x3c3288+0x1>_0x437c85?_0x437c85:_0x3c3288+0x1],_0xb3d093-_0x3c3288);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x630da9){
this['standing']=!0x1,_0x630da9['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x630da9['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x630da9['collision']['slope']){
var _0x1d9239=_0x630da9['collision']['slope'];
if(0x0<this['bounciness']){
var _0x59bff4=this['vel']['x']*_0x1d9239['nx']+this['vel']['y']*_0x1d9239['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1d9239['nx']*_0x59bff4)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x1d9239['ny']*_0x59bff4)*this['bounciness'];

}else _0x59bff4=(this['vel']['x']*_0x1d9239['x']+this['vel']['y']*_0x1d9239['y'])/(_0x1d9239['x']*_0x1d9239['x']+_0x1d9239['y']*_0x1d9239['y']),this['vel']['x']=_0x1d9239['x']*_0x59bff4,this['vel']['y']=_0x1d9239['y']*_0x59bff4,_0x1d9239=Math['atan2'](_0x1d9239['x'],_0x1d9239['y']),_0x1d9239>this['slopeStanding']['min']&&_0x1d9239<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x630da9['pos']['x'],this['pos']['y']=_0x630da9['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x275820){
for(var _0x198993=0x0;
_0x198993<this['length'];
++_0x198993)if(this[_0x198993]===_0x275820)return _0x198993;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x179c2a){
this['_tweens']['push'](_0x179c2a);

},'remove':function(_0x10288f){
_0x10288f=this['_tweens']['indexOf'](_0x10288f),-0x1!==_0x10288f&&this['_tweens']['splice'](_0x10288f,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1e5b6f=0x0,_0x3e65a0=null;
_0x1e5b6f<this['_tweens']['length'];
)_0x3e65a0=this['_tweens'][_0x1e5b6f],_0x3e65a0['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x3e65a0),_0x3e65a0['pause']()),_0x1e5b6f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5d6c4e=0x0;
_0x5d6c4e<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5d6c4e]['resume'](),_0x5d6c4e++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x4a6130,_0xc10681){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5339e3=0x0;
for(_0x4a6130=void 0x0!==_0x4a6130?_0x4a6130:ig['game']['tweens']['now']();
_0x5339e3<this['_tweens']['length'];
)this['_tweens'][_0x5339e3]['update'](_0x4a6130)||_0xc10681?_0x5339e3++:this['_tweens']['splice'](_0x5339e3,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x993f7c){
this['_object']=_0x993f7c;

},'to':function(_0x475d86,_0x3ebfc9){
return this['_valuesEnd']=_0x475d86,void 0x0!==_0x3ebfc9&&(this['_duration']=_0x3ebfc9),this;

},'start':function(_0x3bab87){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x3bab87?_0x3bab87:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x2f3f73 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2f3f73]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2f3f73]['length'])continue;
this['_valuesEnd'][_0x2f3f73]=[this['_object'][_0x2f3f73]]['concat'](this['_valuesEnd'][_0x2f3f73]);

}void 0x0!==this['_object'][_0x2f3f73]&&(this['_valuesStart'][_0x2f3f73]=this['_object'][_0x2f3f73],!0x1===this['_valuesStart'][_0x2f3f73]instanceof Array&&(this['_valuesStart'][_0x2f3f73]*=0x1),this['_valuesStartRepeat'][_0x2f3f73]=this['_valuesStart'][_0x2f3f73]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x46e1e4=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x46e1e4,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x4f93bc=0x0,_0x47d2ed=this['_chainedTweens']['length'];
_0x4f93bc<_0x47d2ed;
_0x4f93bc++)this['_chainedTweens'][_0x4f93bc]['stop']();

},'delay':function(_0x567cfb){
return this['_delayTime']=_0x567cfb,this;

},'repeat':function(_0x948640){
return this['_repeat']=_0x948640,this;

},'repeatDelay':function(_0x24b9de){
return this['_repeatDelayTime']=_0x24b9de,this;

},'yoyo':function(_0x5b173e){
return this['_yoyo']=_0x5b173e,this;

},'easing':function(_0x488015){
return this['_easingFunction']=_0x488015,this;

},'interpolation':function(_0x1f4406){
return this['_interpolationFunction']=_0x1f4406,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x249204){
return this['_onStartCallback']=_0x249204,this;

},'onUpdate':function(_0x20bd4a){
return this['_onUpdateCallback']=_0x20bd4a,this;

},'onComplete':function(_0x1bf57d){
return this['_onCompleteCallback']=_0x1bf57d,this;

},'onStop':function(_0x92f19){
return this['_onStopCallback']=_0x92f19,this;

},'onPause':function(_0xce46c7){
return this['_onPauseCallback']=_0xce46c7,this;

},'onResume':function(_0x1b4e33){
return this['_onResumeCallback']=_0x1b4e33,this;

},'update':function(_0x318034){
var _0x2e2e6e,_0x2ae6a9,_0xeaac3c;
if(_0x318034<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x2ae6a9=(_0x318034-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x2ae6a9=0x1<_0x2ae6a9?0x1:_0x2ae6a9,_0xeaac3c=this['_easingFunction'](_0x2ae6a9);
for(_0x2e2e6e in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x2e2e6e]){
var _0x516b88=this['_valuesStart'][_0x2e2e6e]||0x0,_0x1b1b9a=this['_valuesEnd'][_0x2e2e6e];
_0x1b1b9a instanceof Array?this['_object'][_0x2e2e6e]=this['_interpolationFunction'](_0x1b1b9a,_0xeaac3c):('string'===typeof _0x1b1b9a&&(_0x1b1b9a='+'===_0x1b1b9a['charAt'](0x0)||'-'===_0x1b1b9a['charAt'](0x0)?_0x516b88+parseFloat(_0x1b1b9a):parseFloat(_0x1b1b9a)),'number'===typeof _0x1b1b9a&&(this['_object'][_0x2e2e6e]=_0x516b88+(_0x1b1b9a-_0x516b88)*_0xeaac3c));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0xeaac3c);
if(0x1===_0x2ae6a9){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x2e2e6e in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x2e2e6e]&&(this['_valuesStartRepeat'][_0x2e2e6e]=_valuesStartRepeat[_0x2e2e6e]+parseFloat(_valuesEnd[_0x2e2e6e])),this['_yoyo']&&(_0x2ae6a9=this['_valuesStartRepeat'][_0x2e2e6e],this['_valuesStartRepeat'][_0x2e2e6e]=this['_valuesEnd'][_0x2e2e6e],this['_valuesEnd'][_0x2e2e6e]=_0x2ae6a9),this['_valuesStart'][_0x2e2e6e]=this['_valuesStartRepeat'][_0x2e2e6e];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x318034+this['_repeatDelayTime']:_0x318034+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x318034=0x0;
for(_0x2e2e6e=this['_chainedTweens']['length'];
_0x318034<_0x2e2e6e;
_0x318034++)this['_chainedTweens'][_0x318034]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x22cec9=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x2ca5db,_0x5841f6){
var _0xbedd9d=_0x2ca5db['length']-0x1,_0x3c88f0=_0xbedd9d*_0x5841f6,_0x59c101=Math['floor'](_0x3c88f0),_0x537972=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x5841f6?_0x537972(_0x2ca5db[0x0],_0x2ca5db[0x1],_0x3c88f0):0x1<_0x5841f6?_0x537972(_0x2ca5db[_0xbedd9d],_0x2ca5db[_0xbedd9d-0x1],_0xbedd9d-_0x3c88f0):_0x537972(_0x2ca5db[_0x59c101],_0x2ca5db[_0x59c101+0x1>_0xbedd9d?_0xbedd9d:_0x59c101+0x1],_0x3c88f0-_0x59c101);

},'Bezier':function(_0x49d9d0,_0x3beaf1){
for(var _0x172f00=0x0,_0x4a2496=_0x49d9d0['length']-0x1,_0x4052f8=Math['pow'],_0x4f6f2d=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x50eabc=0x0;
_0x50eabc<=_0x4a2496;
_0x50eabc++)_0x172f00+=_0x4052f8(0x1-_0x3beaf1,_0x4a2496-_0x50eabc)*_0x4052f8(_0x3beaf1,_0x50eabc)*_0x49d9d0[_0x50eabc]*_0x4f6f2d(_0x4a2496,_0x50eabc);
return _0x172f00;

},'CatmullRom':function(_0xa5482b,_0x4e4ff5){
var _0x515376=_0xa5482b['length']-0x1,_0x2fb5e5=_0x515376*_0x4e4ff5,_0x169081=Math['floor'](_0x2fb5e5),_0x10415b=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xa5482b[0x0]===_0xa5482b[_0x515376]?(0x0>_0x4e4ff5&&(_0x169081=Math['floor'](_0x2fb5e5=_0x515376*(0x1+_0x4e4ff5))),_0x10415b(_0xa5482b[(_0x169081-0x1+_0x515376)%_0x515376],_0xa5482b[_0x169081],_0xa5482b[(_0x169081+0x1)%_0x515376],_0xa5482b[(_0x169081+0x2)%_0x515376],_0x2fb5e5-_0x169081)):0x0>_0x4e4ff5?_0xa5482b[0x0]-(_0x10415b(_0xa5482b[0x0],_0xa5482b[0x0],_0xa5482b[0x1],_0xa5482b[0x1],-_0x2fb5e5)-_0xa5482b[0x0]):0x1<_0x4e4ff5?_0xa5482b[_0x515376]-(_0x10415b(_0xa5482b[_0x515376],_0xa5482b[_0x515376],_0xa5482b[_0x515376-0x1],_0xa5482b[_0x515376-0x1],_0x2fb5e5-_0x515376)-_0xa5482b[_0x515376]):_0x10415b(_0xa5482b[_0x169081?_0x169081-0x1:0x0],_0xa5482b[_0x169081],_0xa5482b[_0x515376<_0x169081+0x1?_0x515376:_0x169081+0x1],_0xa5482b[_0x515376<_0x169081+0x2?_0x515376:_0x169081+0x2],_0x2fb5e5-_0x169081);

},'Utils':{
'Linear':function(_0x48e0b6,_0x3eadd7,_0x3af650){
return(_0x3eadd7-_0x48e0b6)*_0x3af650+_0x48e0b6;

},'Bernstein':function(_0x193a0a,_0x2536cb){
var _0x5d00d6=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5d00d6(_0x193a0a)/_0x5d00d6(_0x2536cb)/_0x5d00d6(_0x193a0a-_0x2536cb);

},'Factorial':function(_0x39f2ce){
var _0x3633b3=0x1;
if(_0x22cec9[_0x39f2ce])return _0x22cec9[_0x39f2ce];
for(var _0x512052=_0x39f2ce;
0x1<_0x512052;
_0x512052--)_0x3633b3*=_0x512052;
return _0x22cec9[_0x39f2ce]=_0x3633b3;

},'CatmullRom':function(_0x4da4c2,_0x47ca92,_0x3bb386,_0x8254f5,_0x263479){
_0x4da4c2=0.5*(_0x3bb386-_0x4da4c2),_0x8254f5=0.5*(_0x8254f5-_0x47ca92);
var _0x823255=_0x263479*_0x263479;
return(0x2*_0x47ca92-0x2*_0x3bb386+_0x4da4c2+_0x8254f5)*_0x263479*_0x823255+(-0x3*_0x47ca92+0x3*_0x3bb386-0x2*_0x4da4c2-_0x8254f5)*_0x823255+_0x4da4c2*_0x263479+_0x47ca92;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x323bab=getQueryVariable('webview');
if(_0x323bab)switch(_0x323bab){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x323bab=getQueryVariable('debug'))switch(_0x323bab){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x184429,_0x5f3977){
this['game']=_0x184429,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x5f3977);

},'loadLevel':function(_0x47285b){
for(var _0x326a4b in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x26a5ff=ig['domHandler']['getElementById']('#'+_0x326a4b);
ig['domHandler']['hide'](_0x26a5ff);

}return this['currentLevel']=_0x47285b,this['game']['loadLevel'](this['levels'][_0x47285b]),!0x0;

},'loadLevelWithoutEntities':function(_0x753b3a){
return this['currentLevel']=_0x753b3a,this['game']['loadLevelWithoutEntities'](this['levels'][_0x753b3a]),!0x0;

},'append':function(_0x8f89a){
return newLevels=[],'object'===typeof _0x8f89a?(_0x8f89a['constructor']===[]['constructor']?newLevels=_0x8f89a:newLevels[0x0]=_0x8f89a,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4b79f1){
var _0x1c7b8b=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4b79f1&&(_0x1c7b8b=i);
return 0x0<=_0x1c7b8b?this['loadLevel'](_0x1c7b8b):!0x1;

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

},'isSet':function(_0x1264c0){
return null!==this['get'](_0x1264c0);

},'initUnset':function(_0xb0f9a5,_0x480b1c){
null===this['get'](_0xb0f9a5)&&this['set'](_0xb0f9a5,_0x480b1c);

},'get':function(_0x2b5d8a){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2b5d8a));

}catch(_0x313e3f){
return window['localStorage']['getItem'](_0x2b5d8a);

}
},'getInt':function(_0x2fa61d){
return~~this['get'](_0x2fa61d);

},'getFloat':function(_0x331732){
return parseFloat(this['get'](_0x331732));

},'getBool':function(_0x1ac076){
return!!this['get'](_0x1ac076);

},'key':function(_0x51550d){
return this['isCapable']()?window['localStorage']['key'](_0x51550d):null;

},'set':function(_0xb153c9,_0x457902){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xb153c9,JSON['stringify'](_0x457902));

}catch(_0x2e6a15){
console['log'](_0x2e6a15);

}
},'setHighest':function(_0x21ea85,_0x7bb129){
_0x7bb129>this['getFloat'](_0x21ea85)&&this['set'](_0x21ea85,_0x7bb129);

},'remove':function(_0x16914a){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x16914a);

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

}catch(_0x5c2fed){

}
},'requestFullscreen':function(){
var _0x27cf9f=document['documentElement'];
_0x27cf9f['requestFullscreen']?_0x27cf9f['requestFullscreen']():_0x27cf9f['webkitRequestFullscreen']?_0x27cf9f['webkitRequestFullscreen']():_0x27cf9f['mozRequestFullScreen']?_0x27cf9f['mozRequestFullScreen']():_0x27cf9f['msRequestFullscreen']?_0x27cf9f['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x57bd9c){
var _0x5ebacf=ig['Fullscreen']['divs'],_0x3f362a;
for(_0x3f362a in _0x5ebacf)_0x5ebacf=ig['domHandler']['getElementById']('#'+_0x3f362a),ig['domHandler']['hide'](_0x5ebacf);
return this['parent'](_0x57bd9c);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x31dffe=ig['Fullscreen']['divs'],_0x5751c0;
for(_0x5751c0 in _0x31dffe){
var _0x35381d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x26ca06=ig['domHandler']['getElementById']('#'+_0x5751c0),_0x5493b8=_0x31dffe[_0x5751c0]['entity_pos_x'],_0xe72e78=_0x31dffe[_0x5751c0]['entity_pos_y'],_0x95dee=_0x31dffe[_0x5751c0]['width'],_0x3f776d=_0x31dffe[_0x5751c0]['height'],_0x506cf9=ig['domHandler']['getElementById']('#canvas'),_0x2018d9=ig['domHandler']['getOffsets'](_0x506cf9);
ig['ua']['mobile']?(_0x506cf9=_0x2018d9['left'],_0x2018d9=_0x2018d9['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5493b8=Math['floor'](_0x506cf9+_0x5493b8*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xe72e78=Math['floor'](_0x2018d9+_0xe72e78*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x95dee=Math['floor'](_0x95dee*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3f776d=Math['floor'](_0x3f776d*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5493b8=Math['floor'](_0x5493b8*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe72e78=Math['floor'](_0xe72e78*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x95dee=Math['floor'](_0x95dee*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3f776d=Math['floor'](_0x3f776d*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x506cf9=_0x2018d9['left'],_0x2018d9=_0x2018d9['top'],_0x5493b8=Math['floor'](_0x506cf9+_0x5493b8*_0x35381d)+'px',_0xe72e78=Math['floor'](_0x2018d9+_0xe72e78*_0x35381d)+'px',_0x95dee=Math['floor'](_0x95dee*_0x35381d)+'px',_0x3f776d=Math['floor'](_0x3f776d*_0x35381d)+'px'),ig['domHandler']['css'](_0x26ca06,{
'float':'left','position':'absolute','left':_0x5493b8,'top':_0xe72e78,'width':_0x95dee,'height':_0x3f776d,'z-index':0x3
}),_0x31dffe[_0x5751c0]['font-size']&&ig['domHandler']['css'](_0x26ca06,{
'font-size':_0x31dffe[_0x5751c0]['font-size']*_0x35381d+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xa777fd,_0x3e2fe1,_0x317bda){
this['parent'](_0xa777fd,_0x3e2fe1,_0x317bda),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x4e9a6f=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4e9a6f?(ig['domHandler']['show'](_0x4e9a6f),ig['domHandler']['attr'](_0x4e9a6f,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x4dfafe,_0x31171d){
_0x4dfafe=this['pos']['x'],_0x31171d=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x4dfafe&&this['prevPos']['y']===_0x31171d)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x234306=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x234306),this['prevPos']['x']=_0x4dfafe,this['prevPos']['y']=_0x31171d;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x27ddc5=this['identifier'],_0x1e8a22=this['invisImagePath'],_0x3b1472=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3b1472,'id',_0x27ddc5),ig['domHandler']['attr'](_0x3b1472,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x3ed1e5=ig['domHandler']['create']('a'),_0x160428=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x160428,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x160428,'src',_0x1e8a22),ig['domHandler']['addEvent'](_0x3b1472,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3ed1e5,_0x160428),ig['domHandler']['appendChild'](_0x3b1472,_0x3ed1e5),ig['domHandler']['appendToBody'](_0x3b1472),ig['Fullscreen']['divs'][_0x27ddc5]={

},ig['Fullscreen']['divs'][_0x27ddc5]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x27ddc5]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x27ddc5]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x27ddc5]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x3b1472);

},'updateCSS':function(_0x3923ee){
var _0x520c21=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xb6ba60=ig['domHandler']['getElementById']('#canvas'),_0xb6ba60=ig['domHandler']['getOffsets'](_0xb6ba60),_0x3b4558=_0xb6ba60['left'],_0xa1a9fa=_0xb6ba60['top'];
console['log'](_0xb6ba60['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xb6ba60=Math['floor'](_0x3b4558+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xa1a9fa=Math['floor'](_0xa1a9fa+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3b4558=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x520c21=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xb6ba60=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa1a9fa=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3b4558=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x520c21=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xb6ba60=ig['domHandler']['getElementById']('#canvas'),_0xb6ba60=ig['domHandler']['getOffsets'](_0xb6ba60),_0x3b4558=_0xb6ba60['left'],_0xa1a9fa=_0xb6ba60['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xb6ba60=Math['floor'](_0x3b4558+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa1a9fa=Math['floor'](_0xa1a9fa+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3b4558=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x520c21=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xb6ba60=Math['floor'](_0x3b4558+this['pos']['x']*_0x520c21)+'px',_0xa1a9fa=Math['floor'](_0xa1a9fa+this['pos']['y']*_0x520c21)+'px',_0x3b4558=Math['floor'](this['size']['x']*_0x520c21)+'px',_0x520c21=Math['floor'](this['size']['y']*_0x520c21)+'px');
ig['domHandler']['css'](_0x3923ee,{
'float':'left','position':'absolute','left':_0xb6ba60,'top':_0xa1a9fa,'width':_0x3b4558,'height':_0x520c21,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x206496,_0x1e7384,_0xf557f7){
switch(_0xf557f7){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x206496,_0x1e7384);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x206496,_0x1e7384);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x206496,_0x1e7384);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x206496,_0x1e7384);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x206496,_0x1e7384);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x206496,_0x1e7384);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x206496,_0x1e7384);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x206496,_0x1e7384);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x206496,_0x1e7384);
default:return this['toAnchorDefault'](_0x206496,_0x1e7384);

}
},'toAnchorDefault':function(_0x504cf3,_0x2e64d3){
return{
'x':_0x504cf3+(this['width']-this['originalWidth'])/0x2,'y':_0x2e64d3+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x124a93,_0xf5bcec){
return{
'x':_0x124a93+this['halfWidth'],'y':_0xf5bcec+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x38594a,_0x2286e4){
return{
'x':_0x38594a,'y':_0x2286e4+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x43fde4,_0x4bf019){
return{
'x':_0x43fde4+this['halfWidth'],'y':_0x4bf019
};

},'toAnchorRightMiddle':function(_0x261abd,_0x25cbd8){
return{
'x':_0x261abd+this['width'],'y':_0x25cbd8+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x2a3618,_0x562aa9){
return{
'x':_0x2a3618+this['halfWidth'],'y':_0x562aa9+this['height']
};

},'toAnchorTopLeft':function(_0x281f4a,_0x357f1e){
return{
'x':_0x281f4a,'y':_0x357f1e
};

},'toAnchorBottomLeft':function(_0xa83ee5,_0x5a3c92){
return{
'x':_0xa83ee5,'y':_0x5a3c92+this['height']
};

},'toAnchorTopRight':function(_0x2f353c,_0x48be66){
return{
'x':_0x2f353c+this['width'],'y':_0x48be66
};

},'toAnchorBottomRight':function(_0x5cdfc4,_0x300cf2){
return{
'x':_0x5cdfc4+this['width'],'y':_0x300cf2+this['height']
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

},'drawScaledImage':function(_0x4fd575,_0x2e0a96,_0x4ef679,_0x287ff6,_0x30f5db,_0x2525a8,_0x1fde30){
_0x2525a8||(_0x2525a8=0x0),_0x1fde30||(_0x1fde30=0x0);
var _0x435913=ig['system']['context'];
_0x435913['save'](),_0x435913['translate'](_0x2e0a96,_0x4ef679),(0x1!=_0x287ff6||0x1!=_0x30f5db)&&_0x435913['scale'](_0x287ff6,_0x30f5db),_0x4fd575['draw'](-_0x4fd575['width']*_0x2525a8,-_0x4fd575['height']*_0x1fde30),_0x435913['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x2583a7=window['innerWidth'],_0x258845=window['innerHeight'],_0x3d51e0=_0x2583a7/_0x258845,_0x364ed6=this['originalResolution']['x']/this['originalResolution']['y'],_0x27f26f=0x0,_0x12a53e=0x0;
this['windowSize']=new Vector2(_0x2583a7,_0x258845),_0x3d51e0<_0x364ed6?(_0x27f26f=this['originalResolution']['x'],_0x12a53e=_0x27f26f/_0x3d51e0,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x12a53e/this['originalResolution']['y']):(_0x12a53e=this['originalResolution']['y'],_0x27f26f=_0x12a53e*_0x3d51e0,ig['responsive']['scaleX']=_0x27f26f/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x2583a7/_0x27f26f,_0x258845/_0x12a53e),this['desktop']['actualResolution']=new Vector2(_0x27f26f,_0x12a53e),this['mobile']['actualResolution']=new Vector2(_0x27f26f,_0x12a53e),this['desktop']['actualSize']=new Vector2(_0x2583a7,_0x258845),this['mobile']['actualSize']=new Vector2(_0x2583a7,_0x258845),ig['responsive']['width']=_0x27f26f,ig['responsive']['height']=_0x12a53e,ig['responsive']['halfWidth']=_0x27f26f/0x2,ig['responsive']['halfHeight']=_0x12a53e/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x279e0e=0x0;
_0x279e0e<this['coreDivsToResize']['length'];
_0x279e0e++){
var _0x47ae54=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x279e0e]),_0x13bec3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5ac7dd=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x13bec3&&(_0x13bec3=0x0),0x0>_0x5ac7dd&&(_0x5ac7dd=0x0),ig['domHandler']['resizeOffset'](_0x47ae54,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x13bec3,_0x5ac7dd);

}for(var _0x598d2f in this['adsToResize'])_0x279e0e=ig['domHandler']['getElementById']('#'+_0x598d2f),_0x47ae54=ig['domHandler']['getElementById']('#'+_0x598d2f+'-Box'),_0x13bec3=(window['innerWidth']-this['adsToResize'][_0x598d2f]['box-width'])/0x2+'px',_0x5ac7dd=(window['innerHeight']-this['adsToResize'][_0x598d2f]['box-height'])/0x2+'px',_0x279e0e&&ig['domHandler']['css'](_0x279e0e,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x47ae54&&ig['domHandler']['css'](_0x47ae54,{
'left':_0x13bec3,'top':_0x5ac7dd
});
_0x279e0e=ig['domHandler']['getElementById']('#canvas'),_0x47ae54=ig['domHandler']['getOffsets'](_0x279e0e),_0x279e0e=_0x47ae54['left'],_0x47ae54=_0x47ae54['top'],_0x13bec3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x598d2f in this['dynamicClickableEntityDivs'])_0x5ac7dd=ig['domHandler']['getElementById']('#'+_0x598d2f),ig['domHandler']['css'](_0x5ac7dd,{
'float':'left','position':'absolute','left':Math['floor'](_0x279e0e+this['dynamicClickableEntityDivs'][_0x598d2f]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x47ae54+this['dynamicClickableEntityDivs'][_0x598d2f]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x598d2f]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x598d2f]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x598d2f]['font-size']&&ig['domHandler']['css'](_0x5ac7dd,{
'font-size':this['dynamicClickableEntityDivs'][_0x598d2f]['font-size']*_0x13bec3+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['onResizeScreen'](),ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x1f7bbb=window['innerWidth'],_0x58f972=window['innerHeight'],_0x5a618f=_0x1f7bbb/_0x58f972,_0x586c91=ig['responsive']['originalWidth'],_0x204c81=ig['responsive']['originalHeight'],_0x4bea75=_0x586c91/_0x204c81,_0x3120b3=Math['max'](_0x586c91,_0x204c81);
ig['ua']['mobile']&&(_0x3120b3=0x280),minSize=Math['min'](_0x586c91,_0x204c81),_0x5a618f>_0x4bea75?(_0x58f972>_0x204c81&&(_0x58f972=_0x204c81),_0x1f7bbb=Math['floor'](window['innerWidth']/window['innerHeight']*_0x58f972),_0x1f7bbb>_0x3120b3&&(_0x1f7bbb=_0x3120b3),_0x58f972=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1f7bbb)):(_0x1f7bbb>_0x586c91&&(_0x1f7bbb=_0x586c91),_0x58f972=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1f7bbb),_0x58f972>_0x3120b3&&(_0x58f972=_0x3120b3),_0x1f7bbb=Math['floor'](window['innerWidth']/window['innerHeight']*_0x58f972)),_0x586c91=_0x5a618f=0x1,window['innerWidth']>_0x3120b3&&(_0x5a618f=window['innerWidth']/_0x3120b3),window['innerHeight']>_0x3120b3&&(_0x586c91=window['innerHeight']/_0x3120b3),wgl['system']['engine']['setSize'](_0x1f7bbb,_0x58f972),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x5a618f,_0x586c91)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x3120b3&&(ig['gameScene']['zoomFactor']=_0x3120b3/minSize),ig['wglW']=_0x1f7bbb,ig['wglH']=_0x58f972,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x16c18,_0x21b564,_0x48603c){
this['parent'](_0x16c18,_0x21b564,_0x48603c),!this['anchorType']&&!_0x48603c['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x16c18,this['anchoredPositionY']=_0x21b564;

},'setAnchoredPosition':function(_0x2469fb,_0x2a1df9,_0x2126a9){
_0x2126a9||(_0x2126a9='default'),this['anchorType']=_0x2126a9,this['anchoredPositionX']=_0x2469fb,this['anchoredPositionY']=_0x2a1df9;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3dbfb6=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3dbfb6['x'],this['pos']['y']=_0x3dbfb6['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.ducle-plugins')['requires']('impact.entity')['defines'](function(){
ig['random']=function(_0x3ffc9e,_0x3c3bcb){
return Math['round'](Math['random']()*(_0x3c3bcb-_0x3ffc9e))+_0x3ffc9e;

},ig['randomFloat']=function(_0x55bc7c,_0xb99c9e,_0x411c87){
return _0x411c87=Math['pow'](0xa,_0x411c87||0x4),Math['round']((Math['random']()*(_0xb99c9e-_0x55bc7c)+_0x55bc7c)*_0x411c87)/_0x411c87;

},ig['randomExcept']=function(_0x2af365,_0x37a61f,_0x529897){
var _0x477f0c=Math['round'](Math['random']()*(_0x37a61f-_0x2af365))+_0x2af365;
return _0x477f0c==_0x529897?this['randomExcept'](_0x2af365,_0x37a61f,_0x529897):_0x477f0c;

},ig['randomExceptArr']=function(_0x348843,_0x393285){
var _0x5c636e=Math['round'](Math['random']()*(_0x348843['length']-0x1));
return _0x348843[_0x5c636e]==_0x393285?this['randomExceptArr'](_0x348843,_0x393285):_0x348843[_0x5c636e];

},ig['checkValidRange']=function(_0x55e7dd,_0x1b4c29,_0x8091fd){
return _0x1b4c29<=_0x55e7dd&&_0x55e7dd<=_0x8091fd;

},ig['isEmptyArray']=function(_0xf87683){
return!('undefined'!=typeof _0xf87683&&null!=_0xf87683&&null!=_0xf87683['length']&&0x0<_0xf87683['length']);

},ig['distance']=function(_0x3da182,_0x27c8f2){
var _0x3ade29=_0x3da182['x']-_0x27c8f2['x'],_0x105134=_0x3da182['y']-_0x27c8f2['y'];
return Math['sqrt'](_0x3ade29*_0x3ade29+_0x105134*_0x105134);

},ig['lineAndCircle']=function(_0x1ad00b,_0x44bf10,_0x44c97d,_0x5d1a64,_0x64a7e1){
Math['abs'](_0x1ad00b*_0x5d1a64+_0x44bf10*_0x64a7e1+_0x44c97d),Math['sqrt'](_0x1ad00b*_0x1ad00b+_0x44bf10*_0x44bf10);

},ig['twoPointAndCircle']=function(_0x3266a6,_0x4e5a3a,_0x2ae493,_0x3f6594){
ig['lineAndCircle'](_0x3266a6['y']-_0x4e5a3a['y'],_0x4e5a3a['x']-_0x3266a6['x'],(_0x3266a6['y']-_0x4e5a3a['y'])*-_0x3266a6['x']+(_0x4e5a3a['x']-_0x3266a6['x'])*-_0x3266a6['y'],_0x2ae493['x'],_0x2ae493['y'],_0x3f6594);

},ig['getXWithYFromTwoPoint']=function(_0x57e528,_0x1dd768,_0x1f0c72){
return(-(_0x1dd768['x']-_0x57e528['x'])*_0x1f0c72-((_0x57e528['y']-_0x1dd768['y'])*-_0x57e528['x']+(_0x1dd768['x']-_0x57e528['x'])*-_0x57e528['y']))/(_0x57e528['y']-_0x1dd768['y']);

},ig['isOdd']=function(_0x9c209e){
return _0x9c209e&0x1;

},ig['isNegative']=function(_0x2c5acf){
return 0x0<=_0x2c5acf?!0x0:!0x1;

},ig['inteceptCircleLineSeg']=function(_0x482e0c,_0x1e7972){
var _0x2fba5,_0x35b0a5,_0x53f037,_0x5a151d,_0x3f990b,_0x1289ac,_0x35f5c2;
_0x53f037=_0x1e7972['p2']['x']-_0x1e7972['p1']['x'],_0x5a151d=_0x1e7972['p2']['y']-_0x1e7972['p1']['y'],_0x2fba5=_0x1e7972['p1']['x']-_0x482e0c['center']['x'],_0x35b0a5=_0x1e7972['p1']['y']-_0x482e0c['center']['y'],_0x1289ac=0x2*(_0x53f037*_0x53f037+_0x5a151d*_0x5a151d),_0x3f990b=-0x2*(_0x53f037*_0x2fba5+_0x5a151d*_0x35b0a5),_0x35b0a5=Math['sqrt'](_0x3f990b*_0x3f990b-0x2*_0x1289ac*(_0x2fba5*_0x2fba5+_0x35b0a5*_0x35b0a5-_0x482e0c['radius']*_0x482e0c['radius']));
if(isNaN(_0x35b0a5))return[];
return _0x2fba5=(_0x3f990b-_0x35b0a5)/_0x1289ac,_0x3f990b=(_0x3f990b+_0x35b0a5)/_0x1289ac,_0x35b0a5={

},_0x35f5c2={

},_0x1289ac=[],0x1>=_0x2fba5&&0x0<=_0x2fba5&&(_0x35b0a5['x']=_0x1e7972['p1']['x']+_0x53f037*_0x2fba5,_0x35b0a5['y']=_0x1e7972['p1']['y']+_0x5a151d*_0x2fba5,_0x1289ac[0x0]=_0x35b0a5),0x1>=_0x3f990b&&0x0<=_0x3f990b&&(_0x35f5c2['x']=_0x1e7972['p1']['x']+_0x53f037*_0x3f990b,_0x35f5c2['y']=_0x1e7972['p1']['y']+_0x5a151d*_0x3f990b,_0x1289ac[_0x1289ac['length']]=_0x35f5c2),_0x1289ac;

};

}),ig['baked']=!0x0,ig['module']('plugins.costum.common')['requires']('impact.game')['defines'](function(){
ig['randomInt']=function(_0x4d09a9,_0x414794){
return Math['floor'](Math['random']()*(_0x414794-_0x4d09a9+0x1))+_0x4d09a9;

},ig['randomFloat']=function(_0x2e52dd,_0x26cfb7,_0x242bc9){
return _0x2e52dd=(Math['random']()*(_0x26cfb7-_0x2e52dd)+_0x2e52dd)['toFixed'](_0x242bc9?_0x242bc9:0x1),parseFloat(_0x2e52dd);

},ig['deg2rad']=function(_0x2b3334){
return _0x2b3334*Math['PI']/0xb4;

},ig['rad2deg']=function(_0x41025c){
return 0xb4*_0x41025c/Math['PI'];

},ig['createCanvas2D']=function(_0x21bef5,_0x2a5df7){
var _0x1edac4=document['createElement']('canvas');
return _0x1edac4['width']=_0x21bef5,_0x1edac4['height']=_0x2a5df7,_0x1edac4['getContext']('2d');

},ig['getSound']=function(_0x478427){
return ig['soundHandler']&&ig['soundHandler']['sfxPlayer']?ig['soundHandler']['sfxPlayer']['soundList'][_0x478427]:console['warn']('Error');

},ig['intToHex']=function(_0x2da8e4){
'string'==typeof _0x2da8e4&&(_0x2da8e4=parseInt(_0x2da8e4));
if(!Number['isInteger'](_0x2da8e4))return!0x1;
return _0x2da8e4=Number(_0x2da8e4)['toString'](0x10),0x2>_0x2da8e4['length']&&(_0x2da8e4='0'+_0x2da8e4),_0x2da8e4;

},ig['rgbToHex']=function(){

},ig['hexToRgb']=function(_0x2b6076,_0x415367){
var _0x269bb1,_0x5f035d;
if(/^#([A-Fa-f0-9]{
3
}){
1,2
}$/['test'](_0x2b6076))return _0x269bb1=_0x2b6076['substring'](0x1)['split'](''),0x3==_0x269bb1['length']&&(_0x269bb1=[_0x269bb1[0x0],_0x269bb1[0x0],_0x269bb1[0x1],_0x269bb1[0x1],_0x269bb1[0x2],_0x269bb1[0x2]]),_0x269bb1='0x'+_0x269bb1['join'](''),_0x5f035d=_0x415367||0x1,{
'r':_0x269bb1>>0x10&0xff,'g':_0x269bb1>>0x8&0xff,'b':_0x269bb1&0xff,'stringVer':function(){
return'rgba('+[this['r'],this['g'],this['b'],_0x5f035d]['join']()+')';

}
};
console['warn']('Bad\x20Hex');

},ig['drawRunLineRect']=function(_0x515379,_0x3fed2e,_0x466e5b,_0x3bdbda,_0x4523ea,_0x5ae4e1,_0x4590fe,_0x2439a4,_0x15fa45){
var _0x18d99d=0x2*(_0x3bdbda+_0x4523ea);
for(_0x4590fe=_0x18d99d/_0x4590fe*_0x2439a4;
_0x4590fe>_0x18d99d;
)_0x4590fe-=_0x18d99d;
_0x18d99d=_0x3fed2e+_0x3bdbda/0x2+_0x4590fe,_0x4590fe=_0x466e5b,_0x2439a4=_0x18d99d-_0x5ae4e1;
var _0x38c529=_0x4590fe;
state=tailLeft=left=0x0,_0x18d99d>_0x3fed2e+_0x3bdbda&&(left=_0x18d99d-(_0x3fed2e+_0x3bdbda),_0x18d99d=_0x3fed2e+_0x3bdbda,_0x4590fe+=left,state=0x1),_0x4590fe>_0x466e5b+_0x4523ea&&(left=_0x4590fe-(_0x466e5b+_0x4523ea),_0x4590fe=_0x466e5b+_0x4523ea,_0x18d99d-=left,state=0x2),_0x18d99d<_0x3fed2e&&(left=_0x3fed2e-_0x18d99d,_0x18d99d=_0x3fed2e,_0x4590fe-=left,state=0x3),_0x4590fe<_0x466e5b&&(left=_0x466e5b-_0x4590fe,_0x4590fe=_0x466e5b,_0x18d99d+=left,state=0x4),_0x515379['save'](),_0x515379['beginPath'](),_0x515379['moveTo'](_0x18d99d,_0x4590fe);
switch(state){
case 0x1:_0x2439a4=_0x18d99d,_0x38c529=_0x4590fe-_0x5ae4e1,_0x38c529<_0x466e5b&&(_0x2439a4=_0x18d99d-(_0x466e5b-_0x38c529),_0x38c529=_0x466e5b,_0x515379['lineTo'](_0x3fed2e+_0x3bdbda,_0x466e5b));
break;
case 0x2:_0x2439a4=_0x18d99d+_0x5ae4e1,_0x38c529=_0x4590fe,_0x2439a4>_0x3fed2e+_0x3bdbda&&(_0x38c529=_0x4590fe-(_0x2439a4-(_0x3fed2e+_0x3bdbda)),_0x2439a4=_0x3fed2e+_0x3bdbda,_0x515379['lineTo'](_0x3fed2e+_0x3bdbda,_0x466e5b+_0x4523ea));
break;
case 0x3:_0x2439a4=_0x18d99d,_0x38c529=_0x4590fe+_0x5ae4e1,_0x38c529>_0x466e5b+_0x4523ea&&(_0x2439a4=_0x18d99d+(_0x38c529-(_0x466e5b+_0x4523ea)),_0x38c529=_0x466e5b+_0x4523ea,_0x515379['lineTo'](_0x3fed2e,_0x466e5b+_0x4523ea));
break;
case 0x4:_0x2439a4=_0x18d99d-_0x5ae4e1,_0x38c529=_0x4590fe,_0x2439a4<_0x3fed2e&&(_0x38c529=_0x4590fe+(_0x3fed2e-_0x2439a4),_0x2439a4=_0x3fed2e,_0x515379['lineTo'](_0x3fed2e,_0x466e5b));

}_0x515379['lineTo'](_0x2439a4,_0x38c529),_0x3fed2e=_0x15fa45||{

},_0x515379['lineWidth']=_0x3fed2e['lineWidth']?_0x3fed2e['lineWidth']:0x4,_0x515379['shadowColor']=_0x3fed2e['shadowColor']?_0x3fed2e['shadowColor']:'#000',_0x515379['shadowBlur']=_0x3fed2e['shadowBlur']?_0x3fed2e['shadowBlur']:0xa,_0x515379['strokeStyle']=_0x3fed2e['strokeStyle']?_0x3fed2e['strokeStyle']:'#000',_0x515379['stroke'](),_0x515379['restore']();

},ig['deg2pointline']=function(_0x3aef0a,_0x4e3ee1,_0x41f449,_0x26b426){
return _0x3aef0a=Math['atan2'](_0x26b426-_0x4e3ee1,_0x41f449-_0x3aef0a),ig['rad2deg'](_0x3aef0a);

},getWindowToCanvas=function(_0x16bff8,_0xc43d32){
var _0x2366f0=ig['system']['context']['canvas']['getBoundingClientRect']();
console['log'](_0x2366f0,_0x16bff8,_0xc43d32),_0x2366f0=ig['system']['context']['getTransform']();
if(_0x2366f0['isIdentity'])return{
'x':_0x16bff8,'y':_0xc43d32
};
return _0x2366f0=_0x2366f0['invertSelf'](),{
'x':Math['round'](_0x16bff8*_0x2366f0['a']+_0xc43d32*_0x2366f0['c']+_0x2366f0['e']),'y':Math['round'](_0x16bff8*_0x2366f0['b']+_0xc43d32*_0x2366f0['d']+_0x2366f0['f'])
};

},CanvasRenderingContext2D['prototype']['roundRect']=function(_0x32a6f7,_0x5ca0fb,_0x495539,_0x4630d9,_0x44999d,_0x2b8cf8,_0x442778){
var _0x4d2b56={
'upperLeft':0x0,'upperRight':0x0,'lowerLeft':0x0,'lowerRight':0x0
};
'undefined'==typeof _0x442778&&(_0x442778=!0x0);
if('object'===typeof _0x44999d){
for(var _0x4bcdbf in _0x44999d)_0x4d2b56[_0x4bcdbf]=_0x44999d[_0x4bcdbf];

}else{
if(!isNaN(_0x44999d)){
for(_0x4bcdbf in _0x4d2b56)_0x4d2b56[_0x4bcdbf]=_0x44999d;

}
}this['beginPath'](),this['moveTo'](_0x32a6f7+_0x4d2b56['upperLeft'],_0x5ca0fb),this['lineTo'](_0x32a6f7+_0x495539-_0x4d2b56['upperRight'],_0x5ca0fb),this['quadraticCurveTo'](_0x32a6f7+_0x495539,_0x5ca0fb,_0x32a6f7+_0x495539,_0x5ca0fb+_0x4d2b56['upperRight']),this['lineTo'](_0x32a6f7+_0x495539,_0x5ca0fb+_0x4630d9-_0x4d2b56['lowerRight']),this['quadraticCurveTo'](_0x32a6f7+_0x495539,_0x5ca0fb+_0x4630d9,_0x32a6f7+_0x495539-_0x4d2b56['lowerRight'],_0x5ca0fb+_0x4630d9),this['lineTo'](_0x32a6f7+_0x4d2b56['lowerLeft'],_0x5ca0fb+_0x4630d9),this['quadraticCurveTo'](_0x32a6f7,_0x5ca0fb+_0x4630d9,_0x32a6f7,_0x5ca0fb+_0x4630d9-_0x4d2b56['lowerLeft']),this['lineTo'](_0x32a6f7,_0x5ca0fb+_0x4d2b56['upperLeft']),this['quadraticCurveTo'](_0x32a6f7,_0x5ca0fb,_0x32a6f7+_0x4d2b56['upperLeft'],_0x5ca0fb),this['closePath'](),_0x442778&&this['stroke'](),_0x2b8cf8&&this['fill']();

};

}),ig['baked']=!0x0,ig['module']('plugins.costum.texture-pattern')['requires']('impact.image')['defines'](function(){
ig['Image']['inject']({
'canvasOff':null,'canvasCtx':null,'patterns':[],'tintCache':{

},'onload':function(_0x20596c){
this['parent'](_0x20596c),_0x20596c=document['createElement']('canvas'),_0x20596c['width']=this['width'],_0x20596c['height']=this['height'];
var _0x3fe5ef=_0x20596c['getContext']('2d');
this['canvasOff']=_0x20596c,this['canvasCtx']=_0x3fe5ef,ig['packer']?this['drawCtx'](this['canvasCtx'],0x0,0x0):this['canvasCtx']['drawImage'](this['data'],0x0,0x0),this['canvasPattern']=this['canvasCtx']['createPattern'](this['canvasOff'],'no-repeat'),this['shadow']=this['getTintedImageCanvas']('#000');

},'drawImageTint':function(_0x1fe538,_0x397246,_0x219abf,_0x39d370,_0x4a3692,_0x3d055e,_0xdc7f8f,_0x9b79e4,_0x36bbc3){
if(!ig['packer'])return console['warn']('Require\x20Texture\x20Packer\x20Plugin');
_0x397246=_0x397246?_0x397246:0x0,_0x219abf=_0x219abf?_0x219abf:0x0,0x3>=arguments['length']?this['drawTint'](_0x1fe538,_0x397246,_0x219abf):0x5>=arguments['length']?(_0x39d370=_0x39d370?_0x39d370:this['width'],_0x4a3692=_0x4a3692?_0x4a3692:this['height'],this['drawTint'](_0x1fe538,_0x397246,_0x219abf,0x0,0x0,this['width'],this['height'],_0x39d370,_0x4a3692)):(_0x39d370=_0x39d370?_0x39d370:this['width'],_0x4a3692=_0x4a3692?_0x4a3692:this['height'],_0x9b79e4=_0x9b79e4?_0x9b79e4:this['width'],_0x36bbc3=_0x36bbc3?_0x36bbc3:this['height'],this['drawTint'](_0x1fe538,_0x3d055e?_0x3d055e:0x0,_0xdc7f8f?_0xdc7f8f:0x0,_0x397246,_0x219abf,_0x39d370,_0x4a3692,_0x9b79e4,_0x36bbc3));

},'drawImageTintCtx':function(_0x295021,_0xeea5f4,_0x3ca049,_0x3934c8,_0x3f66c8,_0x49e70a,_0x319a01,_0x564692,_0x2337a4,_0x4a042f){
if(!ig['packer'])return console['warn']('Require\x20Texture\x20Packer\x20Plugin');
_0x3ca049=_0x3ca049?_0x3ca049:0x0,_0x3934c8=_0x3934c8?_0x3934c8:0x0,0x3>=arguments['length']?this['drawTintCtx'](_0x295021,_0xeea5f4,_0x3ca049,_0x3934c8):0x5>=arguments['length']?(_0x3f66c8=_0x3f66c8?_0x3f66c8:this['width'],_0x49e70a=_0x49e70a?_0x49e70a:this['height'],this['drawTintCtx'](_0x295021,_0xeea5f4,_0x3ca049,_0x3934c8,0x0,0x0,this['width'],this['height'],_0x3f66c8,_0x49e70a)):(_0x3f66c8=_0x3f66c8?_0x3f66c8:this['width'],_0x49e70a=_0x49e70a?_0x49e70a:this['height'],_0x2337a4=_0x2337a4?_0x2337a4:this['width'],_0x4a042f=_0x4a042f?_0x4a042f:this['height'],this['drawTintCtx'](_0x295021,_0xeea5f4,_0x319a01?_0x319a01:0x0,_0x564692?_0x564692:0x0,_0x3ca049,_0x3934c8,_0x3f66c8,_0x49e70a,_0x2337a4,_0x4a042f));

},'drawTintCtx':function(_0x204681,_0x1279eb,_0xa28b9a,_0x178825,_0x188d96,_0x53e4e6,_0x2fb434,_0x21aed6,_0x1e66b8,_0x28ad99){
if(_0x1279eb=this['getTintedImageCanvas'](_0x1279eb))_0x2fb434=_0x2fb434?_0x2fb434:this['width'],_0x21aed6=_0x21aed6?_0x21aed6:this['height'],_0x204681['drawImage'](_0x1279eb,_0x188d96?_0x188d96:0x0,_0x53e4e6?_0x53e4e6:0x0,_0x2fb434,_0x21aed6,ig['system']['getDrawPos'](_0xa28b9a),ig['system']['getDrawPos'](_0x178825),_0x1e66b8?_0x1e66b8:_0x2fb434,_0x28ad99?_0x28ad99:_0x21aed6),ig['Image']['drawCount']++;

},'createPattern':function(_0x4c7a98,_0x56683d,_0x265df7,_0x5f7a31){
_0x4c7a98=_0x4c7a98?_0x4c7a98:0x0,_0x56683d=_0x56683d?_0x56683d:0x0,_0x265df7=_0x265df7?_0x265df7:this['width'],_0x5f7a31=_0x5f7a31?_0x5f7a31:this['height'];
var _0x874bf1=document['createElement']('canvas');
_0x874bf1['width']=_0x265df7,_0x874bf1['height']=_0x5f7a31;
var _0x4bde24=_0x874bf1['getContext']('2d');
ig['packer']?this['drawImageCtx'](_0x4bde24,_0x4c7a98,_0x56683d,_0x265df7,_0x5f7a31,0x0,0x0,_0x265df7,_0x5f7a31):_0x4bde24['drawImage'](this['data'],_0x4c7a98,_0x56683d,_0x265df7,_0x5f7a31,0x0,0x0,_0x265df7,_0x5f7a31),this['patterns']['push'](_0x4bde24['createPattern'](_0x874bf1,'no-repeat'));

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x15072c,_0x1aa570,_0x5d49c2){
this['parent'](_0x15072c,_0x1aa570,_0x5d49c2),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x15072c=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x1aa570=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x15072c['chain'](_0x1aa570),_0x15072c['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x3fd44a){
for(k in dynamicClickableEntityDivs)if(k==_0x3fd44a)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5b485d,_0xcf50c2,_0x290b64){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5b485d)?(ig['game']['showOverlay']([_0x5b485d]),$('#'+_0x5b485d)['find']('[href]')['attr']('href',_0xcf50c2)):this['createClickableOutboundLayer'](_0x5b485d,_0xcf50c2,'media/graphics/misc/invisible.png',_0x290b64));

},'createClickableOutboundLayer':function(_0x2fcbef,_0x347513,_0x4ecf15,_0x26754f){
var _0x51276d=ig['$new']('div');
_0x51276d['id']=_0x2fcbef,document['body']['appendChild'](_0x51276d),_0x51276d=$('#'+_0x51276d['id']),_0x51276d['css']('float','left'),_0x51276d['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4b6bfb=window['innerHeight']/mobileHeight,_0x159a48=window['innerWidth']/mobileWidth;
_0x51276d['css']('left',this['pos']['x']*_0x159a48),_0x51276d['css']('top',this['pos']['y']*_0x4b6bfb),_0x51276d['css']('width',this['size']['x']*_0x159a48),_0x51276d['css']('height',this['size']['y']*_0x4b6bfb);

}else _0x4b6bfb=w/0x2-destW/0x2,_0x159a48=h/0x2-destH/0x2,console['log'](_0x4b6bfb,_0x159a48),_0x51276d['css']('left',_0x4b6bfb+this['pos']['x']*multiplier),_0x51276d['css']('top',_0x159a48+this['pos']['y']*multiplier),_0x51276d['css']('width',this['size']['x']*multiplier),_0x51276d['css']('height',this['size']['y']*multiplier);
_0x26754f?_0x51276d['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x347513+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4ecf15+'\x27></a>'):_0x51276d['html']('<a\x20href=\x27'+_0x347513+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4ecf15+'\x27></a>'),dynamicClickableEntityDivs[_0x2fcbef]={

},dynamicClickableEntityDivs[_0x2fcbef]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x2fcbef]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x2fcbef]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2fcbef]['entity_pos_y']=this['pos']['y'];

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
},'responsive':!0x0,'anchor':'center','align':'center','image':null,'init':function(_0x4b182f,_0xd91fb4,_0x463a89){
this['parent'](_0x4b182f,_0xd91fb4,_0x463a89),this['size']=new Vector2(this['size']['x'],this['size']['y']),this['scale']=new Vector2(this['scale']['x'],this['scale']['y']),this['pos']=new Vector2(_0x4b182f,_0xd91fb4),this['image']&&(this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height']),this['initScale']=this['scale']['clone'](),this['initSize']=this['size']['clone'](),this['initPos']=this['pos']['clone'](),this['scale']['set'](0x1,0x1),this['setup']();

},'setup':function(){

},'update':function(){
this['size']['x']=this['initSize']['x']*this['initScale']['x']*this['scale']['x'],this['size']['y']=this['initSize']['y']*this['initScale']['y']*this['scale']['y'],this['responsiveHandler'](),this['alignPosition']();

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x57fe06=ig['system']['context'];
_0x57fe06['save'](),0x1!=this['alpha']&&(_0x57fe06['globalAlpha']=this['alpha']);
if(this['image']){
var _0x58b896=this['size']['x'],_0x59aa1a=this['size']['y'];
ig['packer']?this['image']['drawImage'](this['pos']['x'],this['pos']['y'],_0x58b896,_0x59aa1a):_0x57fe06['drawImage'](this['image']['data'],this['pos']['x'],this['pos']['y'],_0x58b896,_0x59aa1a);

}_0x57fe06['restore']();

}
},'setImage':function(_0x19accb){
_0x19accb instanceof ig['Image']&&(this['image']=_0x19accb,this['initSize']['x']=this['image']['width'],this['initSize']['y']=this['image']['height']);

},'setScale':function(_0x1f192f,_0x3a2431){
0x2==arguments['length']?(this['scale']['x']=_0x1f192f,this['scale']['y']=_0x3a2431):0x1==arguments['length']&&(this['scale']={
'x':_0x1f192f,'y':_0x1f192f
});

},'setPos':function(_0x48f3ed,_0x56b33e){
this['initPos']['x']=_0x48f3ed,this['initPos']['y']=_0x56b33e;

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
var _0x7beb9c=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x7beb9c['x'],this['pos']['y']=_0x7beb9c['y'];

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
},'debugger':!0x1,'init':function(_0x54e0ed,_0xe8ad87,_0x3c9665){
this['parent'](_0x54e0ed,_0xe8ad87,_0x3c9665),this['onStart']();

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
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x7b0fd4){
this['pos']=new Vector2(_0x7b0fd4['pos']['x'],_0x7b0fd4['pos']['y']),this['size']=new Vector2(_0x7b0fd4['size']['x'],_0x7b0fd4['size']['y']);
var _0x519136='more-games',_0x2c4a56='https://example.invalid',_0x109e6d=!0x1;
_0x7b0fd4['div_layer_name']&&(_0x519136=_0x7b0fd4['div_layer_name']),_0x7b0fd4['link']&&(_0x2c4a56=_0x7b0fd4['link']),_0x7b0fd4['newWindow']&&(_0x109e6d=_0x7b0fd4['newWindow']),this['createClickableLayer'](_0x519136,_0x2c4a56,_0x109e6d);

},'createClickableLayer':function(_0x547320,_0x2bf876,_0x213f36){
this['identifier']=_0x547320;
var _0x3d4bbb=ig['domHandler']['getElementById']('#'+_0x547320);
_0x3d4bbb?(ig['domHandler']['show'](_0x3d4bbb),ig['domHandler']['attr'](_0x3d4bbb,'href',_0x2bf876)):this['createClickableOutboundLayer'](_0x547320,_0x2bf876,this['invisImagePath'],_0x213f36);

},'update':function(_0x266bcd,_0x30d801,_0x18037a,_0x11d2a4){
this['pos']['x']===_0x266bcd&&this['pos']['y']===_0x30d801&&this['size']['x']===_0x18037a&&this['size']['y']===_0x11d2a4||(this['pos']['x']=_0x266bcd,this['pos']['y']=_0x30d801,this['size']['x']=_0x18037a,this['size']['y']=_0x11d2a4,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x266bcd=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x266bcd));

},'createClickableOutboundLayer':function(_0x1a8c95,_0x40cdac,_0x2082eb,_0x3fc2e3){
var _0x2b137a=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2b137a,'id',_0x1a8c95);
var _0x4d6334=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2b137a,'mousedown',function(_0x3c7dc3){
_0x3c7dc3['preventDefault']();

}),_0x3fc2e3?(ig['domHandler']['attr'](_0x4d6334,'href',_0x40cdac),ig['domHandler']['attr'](_0x4d6334,'target','_blank')):ig['domHandler']['attr'](_0x4d6334,'href',_0x40cdac),_0x40cdac=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x40cdac,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x40cdac,'src',_0x2082eb),ig['domHandler']['addEvent'](_0x2b137a,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4d6334,_0x40cdac),ig['domHandler']['appendChild'](_0x2b137a,_0x4d6334),ig['domHandler']['appendToBody'](_0x2b137a),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8c95]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8c95]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8c95]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8c95]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8c95]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x2b137a);

},'updateCSS':function(_0x497ab0){
var _0xcfa7e5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x8d0096=ig['domHandler']['getElementById']('#canvas'),_0x1bcdc6=ig['domHandler']['getOffsets'](_0x8d0096),_0x8d0096=_0x1bcdc6['left'],_0x1bcdc6=_0x1bcdc6['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x8d0096=Math['floor'](_0x8d0096+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1bcdc6=Math['floor'](_0x1bcdc6+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5ee970=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xcfa7e5=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x8d0096=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1bcdc6=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5ee970=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xcfa7e5=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x8d0096=ig['domHandler']['getElementById']('#canvas'),_0x1bcdc6=ig['domHandler']['getOffsets'](_0x8d0096),_0x8d0096=_0x1bcdc6['left'],_0x1bcdc6=_0x1bcdc6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x8d0096=Math['floor'](_0x8d0096+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1bcdc6=Math['floor'](_0x1bcdc6+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5ee970=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xcfa7e5=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x8d0096=Math['floor'](_0x8d0096+this['pos']['x']*_0xcfa7e5)+'px',_0x1bcdc6=Math['floor'](_0x1bcdc6+this['pos']['y']*_0xcfa7e5)+'px',_0x5ee970=Math['floor'](this['size']['x']*_0xcfa7e5)+'px',_0xcfa7e5=Math['floor'](this['size']['y']*_0xcfa7e5)+'px');
ig['domHandler']['css'](_0x497ab0,{
'float':'left','position':'absolute','left':_0x8d0096,'top':_0x1bcdc6,'width':_0x5ee970,'height':_0xcfa7e5,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x50a06a,_0x3818a2,_0x5c6674){
this['parent'](_0x50a06a,_0x3818a2,_0x5c6674);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x5c6674&&_0x5c6674['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x5c6674['div_layer_name']?_0x5c6674['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0xf9269b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0xf9269b);

},'hide':function(){
var _0x538d6d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x538d6d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3fa004,_0x17379e,_0x4dffd1){
this['parent'](_0x3fa004,_0x17379e,_0x4dffd1);
if(_0x4dffd1)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3fa004=_0x4dffd1['div_layer_name'],console['log']('settings.centralize:',_0x4dffd1['centralize']),_0x4dffd1['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3fa004='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3fa004,'centralize':centralize
});

}catch(_0x2ad5db){
console['log'](_0x2ad5db);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-linked')['requires']('game.entities.buttons.button','plugins.data.vector')['defines'](function(){
EntityButtonLink=EntityButton['extend']({
'upperLinked':null,'belowLinked':null,'offsetPosY':0xa,'isLinkActive':!0x1,'linkWith':function(_0x2b2323){
this['pos']['y']>_0x2b2323['pos']['y']?this['upperLinked']=_0x2b2323:this['belowLinked']=_0x2b2323;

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

},'debugger':!0x1,'_fontSize':0x0,'init':function(_0x34516d,_0x23e818,_0x434859){
this['parent'](_0x34516d,_0x23e818,_0x434859),this['_fontSize']=this['fontSize'];

},'update':function(){
this['parent'](),this['alignTextPosition']();

},'fxIn':function(){
this['setScale'](0.85),this['fontSize']=0.8*this['_fontSize'];

},'fxOut':function(){
this['setScale'](0x1),this['fontSize']=this['_fontSize'];

},'draw':function(){
if(this['visible']){
var _0x29c198=ig['system']['context'];
0x1!=this['alpha']&&(_0x29c198['globalAlpha']=this['alpha']);
if(null==this['image']&&this['solidImage']){
_0x29c198['save']();
var _0x22a422=this['size']['x']+0x0,_0x15e6b7=this['size']['y'],_0x39c1fd=this['pos']['x']-0x0,_0x3c2493=this['pos']['y'],_0x2e848b=ig['hexToRgb'](this['imageColor']),_0x47b6ac=_0x29c198['createLinearGradient'](_0x39c1fd,0x0,_0x39c1fd+_0x22a422,0x0);
this['tripleGrdColor']?(_0x47b6ac['addColorStop'](0x0,'rgba('+[_0x2e848b['r'],_0x2e848b['g'],_0x2e848b['b']]['join']()+',0)'),_0x47b6ac['addColorStop'](0.4,this['imageColor']),_0x47b6ac['addColorStop'](0.6,this['imageColor']),_0x47b6ac['addColorStop'](0x1,'rgba('+[_0x2e848b['r'],_0x2e848b['g'],_0x2e848b['b']]['join']()+',0)')):(_0x47b6ac['addColorStop'](0x0,'rgba('+[_0x2e848b['r'],_0x2e848b['g'],_0x2e848b['b']]['join']()+',0)'),_0x47b6ac['addColorStop'](0x1,this['imageColor'])),_0x29c198['fillStyle']=_0x47b6ac,_0x29c198['fillRect'](_0x39c1fd,_0x3c2493,_0x22a422,_0x15e6b7),_0x29c198['restore']();

}_0x29c198['save'](),_0x29c198['fillStyle']='#000',_0x29c198['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],_0x29c198['textAlign']=this['fontAlign'],_0x29c198['textBaseline']=this['fontVerticalAlign'],_0x29c198['fillText'](this['text'],this['textPos']['x']+this['offsetText']['x']-0x2,this['textPos']['y']+this['offsetText']['y']+0x3),_0x29c198['fillStyle']=this['fontColor'],_0x29c198['fillText'](this['text'],this['textPos']['x']+this['offsetText']['x'],this['textPos']['y']+this['offsetText']['y']),this['drawDebug'](),_0x29c198['restore']();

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
'gravityFactor':0x0,'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x501d17,_0x245e9c,_0x30007d){
this['parent'](_0x501d17,_0x245e9c,_0x30007d),ig['global']['wm']||(this['div_layer_name']=_0x30007d['div_layer_name']?_0x30007d['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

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
var _0x22ddbf=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x22ddbf&&ig['domHandler']['show'](_0x22ddbf);

},'hideDiv':function(){
var _0x4c96e5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4c96e5&&ig['domHandler']['hide'](_0x4c96e5);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5b1e9a){
this['objectArray']['push'](_0x5b1e9a);

},'clickObject':function(_0x525203){
this['isFirstPressed']&&'function'==typeof _0x525203['clicked']&&(_0x525203['clicked'](),this['addToClickedObjectList'](_0x525203)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x525203['clicking']&&_0x525203['clicking'](),this['isReleased']&&'function'==typeof _0x525203['released']&&(_0x525203['released'](),this['removeFromClickedObjectList'](_0x525203));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x235852=null,_0x3068c9=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3068c9&&(_0x3068c9=this['objectArray'][a]['zIndex'],_0x235852=this['objectArray'][a]);
if(null!=_0x235852)null!=this['hoveringItem']?this['hoveringItem']!=_0x235852&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x235852['over']&&_0x235852['over']()):'function'==typeof _0x235852['over']&&_0x235852['over'](),this['hoveringItem']=_0x235852,this['clickObject'](_0x235852),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x235852=0x0;
_0x235852<this['clickedObjectList']['length'];
_0x235852++)_0x3068c9=this['clickedObjectList'][_0x235852],'function'==typeof _0x3068c9['releasedOutside']&&_0x3068c9['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x1f90ba){
this['clickedObjectList']['push'](_0x1f90ba);

},'removeFromClickedObjectList':function(_0x4573e4){
for(var _0x43e6c1=[],_0x257900=0x0;
_0x257900<this['clickedObjectList']['length'];
_0x257900++){
var _0x4e29c0=this['clickedObjectList'][_0x257900];
_0x4e29c0!=_0x4573e4&&_0x43e6c1['push'](_0x4e29c0);

}this['clickedObjectList']=_0x43e6c1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x48dccc,_0x32897d,_0x439734){
this['parent'](_0x48dccc,_0x32897d,_0x439734);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5ae0f8,_0x477008,_0x137104){
this['parent'](_0x5ae0f8,_0x477008,_0x137104),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0xd27a9e){
for(k in dynamicClickableEntityDivs)if(k==_0xd27a9e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x30f9f8,_0x191cb9,_0xf78913){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x30f9f8)?(ig['game']['showOverlay']([_0x30f9f8]),$('#'+_0x30f9f8)['find']('[href]')['attr']('href',_0x191cb9)):this['createClickableOutboundLayer'](_0x30f9f8,_0x191cb9,'media/graphics/misc/invisible.png',_0xf78913));

},'createClickableOutboundLayer':function(_0x4d16ea,_0x6cb702,_0x103389,_0x35fced){
var _0x422775=ig['$new']('div');
_0x422775['id']=_0x4d16ea,document['body']['appendChild'](_0x422775),$('#'+_0x422775['id'])['css']('float','left'),$('#'+_0x422775['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x422775['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x422775['id'])['css']('position','absolute');
var _0x46dd33=w/0x2-destW/0x2,_0x58ede6=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x422775['id'])['css']('left',this['pos']['x']),$('#'+_0x422775['id'])['css']('top',this['pos']['y'])):($('#'+_0x422775['id'])['css']('left',_0x46dd33+this['pos']['x']*multiplier),$('#'+_0x422775['id'])['css']('top',_0x58ede6+this['pos']['y']*multiplier)),_0x35fced?$('#'+_0x422775['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x6cb702+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x103389+'\x27></a>'):$('#'+_0x422775['id'])['html']('<a\x20href=\x27'+_0x6cb702+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x103389+'\x27></a>'),dynamicClickableEntityDivs[_0x4d16ea]={

},dynamicClickableEntityDivs[_0x4d16ea]['width']=$('#'+_0x422775['id'])['width'](),dynamicClickableEntityDivs[_0x4d16ea]['height']=$('#'+_0x422775['id'])['height'](),dynamicClickableEntityDivs[_0x4d16ea]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4d16ea]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2f07e9=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2f07e9['length'];
i++)_0x2f07e9[i]!=this&&(_0x2f07e9[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x4ef522=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4ef522['length'];
i++)_0x4ef522[i]!=this&&(_0x4ef522[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x335c83,_0x4793b9,_0x1145ca){
this['parent'](_0x335c83,_0x4793b9,_0x1145ca),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x1b3f8d,_0x3c02ae,_0x1bf87a,_0x376353,_0x11d3bf){
return _0x1b3f8d={
'x':_0x3c02ae,'y':_0x1bf87a,'width':_0x376353,'height':_0x11d3bf,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x1b3f8d
},this['objects']['push'](_0x1b3f8d),_0x1b3f8d;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x1b4cfd=ig['system']['tick'];
_0x1b4cfd>0x1/0x3c&&(_0x1b4cfd=0x1/0x3c),this['updateLocalTween'](_0x1b4cfd),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5a8c1b){

}
},'addLocalDelayedCall':function(_0x2964e7,_0x5c2b4a){
this['addLocalTweenTo'](null,{

},_0x2964e7,this['easeNone'],0x0,_0x5c2b4a);

},'addLocalTweenTo':function(_0x5928a7,_0x459007,_0x3ff896,_0xeb2946,_0xa94879,_0x5d5bbf){
'undefined'==typeof _0xa94879&&(_0xa94879=0x0),'undefined'==typeof _0xeb2946&&(_0xeb2946=this['easeNone']),'undefined'==typeof _0x5d5bbf&&(_0x5d5bbf=null),_0x3ff896={
'obj':_0x5928a7,'endProperties':_0x459007,'duration':_0x3ff896,'easing':_0xeb2946,'delay':_0xa94879,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x5d5bbf
};
for(var _0x5e162d in _0x459007)Object['hasOwnProperty']['call'](_0x459007,_0x5e162d)&&(_0x3ff896['startProperties'][_0x5e162d]=_0x5928a7[_0x5e162d],_0x3ff896['deltaProperties'][_0x5e162d]=_0x459007[_0x5e162d]-_0x5928a7[_0x5e162d]);
this['localTweens']['push'](_0x3ff896);

},'updateLocalTween':function(_0xdccd2f){
for(var _0x46dfa5=0x0;
_0x46dfa5<this['localTweens']['length'];
_0x46dfa5++){
var _0x1ccb75=this['localTweens'][_0x46dfa5];
if(0x0<_0x1ccb75['delay'])_0x1ccb75['delay']-=_0xdccd2f;
else{
_0x1ccb75['elapsed']+=_0xdccd2f;
for(var _0x250629 in _0x1ccb75['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x1ccb75['deltaProperties'],_0x250629)){
var _0x545498=_0x1ccb75['deltaProperties'][_0x250629],_0x457af2=_0x1ccb75['startProperties'][_0x250629],_0x3fdc02=_0x1ccb75['easing'],_0x5353f6=_0x1ccb75['elapsed']/_0x1ccb75['duration'];
0x1<_0x5353f6&&(_0x5353f6=0x1),_0x5353f6=_0x3fdc02(_0x5353f6),_0x1ccb75['obj'][_0x250629]=_0x457af2+_0x545498*_0x5353f6;

}if(_0x1ccb75['elapsed']>=_0x1ccb75['duration']&&(this['localTweens']['splice'](_0x46dfa5,0x1),_0x46dfa5--,_0x1ccb75['onComplete']))_0x1ccb75['onComplete']();

}
}
},'quadOut':function(_0x36986d){
return-_0x36986d*(_0x36986d-0x2);

},'quartOut':function(_0x59ddd6){
return-(--_0x59ddd6*_0x59ddd6*_0x59ddd6*_0x59ddd6-0x1);

},'backOut':function(_0xb3b31f){
return(_0xb3b31f-=0x1)*_0xb3b31f*(2.70158*_0xb3b31f+1.70158)+0x1;

},'easeNone':function(_0x4d5122){
return _0x4d5122;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0xd80709=ig['system']['context'];
_0xd80709['fillStyle']='#ffffff',_0xd80709['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0xd80709=0x0;
_0xd80709<this['objects']['length'];
_0xd80709++){
var _0x53036e=this['objects'][_0xd80709];
0x1<_0x53036e['alpha']&&(_0x53036e['alpha']=0x1);
if(0x0!=_0x53036e['scaleX']&&0x0!=_0x53036e['scaleY']&&0x0<_0x53036e['alpha'])this[_0x53036e['drawFunctionName']](_0x53036e);

}
}
},'drawLogoShield':function(_0xae790f){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1,this['logoCanvas']['height']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1);
var _0xcedbe1=this['logoCanvas']['getContext']('2d'),_0x244ff2=_0xae790f['width']*_0xae790f['scaleX'],_0x4d8349=_0xae790f['height']*_0xae790f['scaleY'],_0x1ec174=0x0,_0x238027=0x0;
_0xcedbe1['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0xcedbe1['save'](),_0xcedbe1['fillStyle']='#e35026',_0xcedbe1['beginPath'](),_0xcedbe1['moveTo'](_0x1ec174+0.06*_0x244ff2,_0x238027),_0xcedbe1['lineTo'](_0x1ec174+0.94*_0x244ff2,_0x238027),_0xcedbe1['lineTo'](_0x1ec174+0.86*_0x244ff2,_0x238027+0.89*_0x4d8349),_0xcedbe1['lineTo'](_0x1ec174+0.5*_0x244ff2,_0x238027+_0x4d8349),_0xcedbe1['lineTo'](_0x1ec174+0.14*_0x244ff2,_0x238027+0.89*_0x4d8349),_0xcedbe1['closePath'](),_0xcedbe1['fill'](),_0xcedbe1['fillStyle']='#ee652b',_0xcedbe1['beginPath'](),_0xcedbe1['moveTo'](_0x1ec174+0.5*_0x244ff2,_0x238027+0.07*_0x4d8349),_0xcedbe1['lineTo'](_0x1ec174+0.86*_0x244ff2,_0x238027+0.07*_0x4d8349),_0xcedbe1['lineTo'](_0x1ec174+0.79*_0x244ff2,_0x238027+0.84*_0x4d8349),_0xcedbe1['lineTo'](_0x1ec174+0.5*_0x244ff2,_0x238027+0.92*_0x4d8349),_0xcedbe1['closePath'](),_0xcedbe1['fill'](),_0xcedbe1['restore'](),_0x1ec174=ig['system']['width']/0x2+_0xae790f['x']-_0x244ff2/0x2,_0x238027=ig['system']['height']/0x2+_0xae790f['y']-_0x4d8349/0x2,_0xcedbe1=ig['system']['context'],_0xcedbe1['globalAlpha']=_0xae790f['alpha'],_0xcedbe1['drawImage'](this['logoCanvas'],0x0,0x0,_0x244ff2,_0x4d8349,_0x1ec174,_0x238027,_0x244ff2,_0x4d8349),_0xcedbe1['globalAlpha']=0x1;

},'drawLetterM':function(_0x5092f0){
var _0x1e6669=ig['system']['context'],_0x53a480=_0x5092f0['width']*_0x5092f0['scaleX'],_0x466813=_0x5092f0['height']*_0x5092f0['scaleY'],_0x273cc5=ig['system']['width']/0x2+_0x5092f0['x']-_0x53a480/0x2,_0xaf1a83=ig['system']['height']/0x2+_0x5092f0['y']-_0x466813/0x2;
_0x1e6669['save'](),_0x1e6669['globalAlpha']=_0x5092f0['alpha'],_0x1e6669['fillStyle']='#ffffff',_0x1e6669['beginPath'](),_0x1e6669['moveTo'](_0x273cc5+0.25*_0x53a480,_0xaf1a83+0.2*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.4*_0x53a480,_0xaf1a83+0.2*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.5*_0x53a480,_0xaf1a83+0.37*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.6*_0x53a480,_0xaf1a83+0.2*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.75*_0x53a480,_0xaf1a83+0.2*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.75*_0x53a480,_0xaf1a83+0.7*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.6*_0x53a480,_0xaf1a83+0.7*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.6*_0x53a480,_0xaf1a83+0.45*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.5*_0x53a480,_0xaf1a83+0.63*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.4*_0x53a480,_0xaf1a83+0.45*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.4*_0x53a480,_0xaf1a83+0.7*_0x466813),_0x1e6669['lineTo'](_0x273cc5+0.25*_0x53a480,_0xaf1a83+0.7*_0x466813),_0x1e6669['closePath'](),_0x1e6669['fill'](),_0x1e6669['globalAlpha']=0x1,_0x1e6669['restore']();

},'drawText':function(_0x2d920c){
if(ig['splashLogoFontLoaded']){
var _0x5e06f4=ig['system']['context'],_0x11aad3=_0x2d920c['height']*_0x2d920c['scaleY'],_0x3f1c48=ig['system']['width']/0x2+_0x2d920c['x'],_0x527909=ig['system']['height']/0x2+_0x2d920c['y'];
_0x5e06f4['save'](),_0x5e06f4['globalAlpha']=_0x2d920c['alpha'],_0x2d920c=Math['round'](0x73/0x98*_0x11aad3);
var _0x5c1744=Math['round'](0x3e/0x98*_0x11aad3);
_0x5e06f4['textAlign']='left',_0x5e06f4['fillStyle']='#316198',_0x5e06f4['font']=_0x2d920c+'px\x20logofont',_0x5e06f4_0x5e06f4['font']=_0x5c1744+'px\x20logofont',_0x5e06f4['fillText']('HTML5\x20gaming\x20solutions',_0x3f1c48-0.02*_0x5c1744,_0x527909+_0x11aad3-0.1*_0x5c1744),_0x5e06f4['globalAlpha']=0x1,_0x5e06f4['restore']();

}
},'drawCover':function(_0x1cbc6b){
var _0x226f64=ig['system']['context'],_0x5d93c5=ig['system']['width']/0x2+_0x1cbc6b['x'];
_0x226f64['save'](),_0x226f64['globalAlpha']=_0x1cbc6b['alpha'],_0x226f64['fillStyle']='#ffffff',_0x226f64['fillRect'](_0x5d93c5-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x226f64['globalAlpha']=0x1,_0x226f64['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x413056=function(_0x4d7504,_0x1a7813){
document['addEventListener']?_0x4d7504['addEventListener']('scroll',_0x1a7813,!0x1):_0x4d7504['attachEvent']('scroll',_0x1a7813);

},_0x125307=function(_0x517393){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x517393)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x5792d7=function(_0x14fe45,_0x5d2939){
_0x14fe45['a']['style']['cssText']='max-width:none;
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
font:'+_0x5d2939+';
';

},_0x2ed983=function(_0x39d366){
var _0x2438c6=_0x39d366['a']['offsetWidth'],_0x1c3b31=_0x2438c6+0x64;
return _0x39d366['f']['style']['width']=_0x1c3b31+'px',_0x39d366['c']['scrollLeft']=_0x1c3b31,_0x39d366['b']['scrollLeft']=_0x39d366['b']['scrollWidth']+0x64,_0x39d366['g']!==_0x2438c6?(_0x39d366['g']=_0x2438c6,!0x0):!0x1;

},_0x5b7038=function(_0x4a0a9c,_0x3ddb05){
function _0x1ef9eb(){
var _0x90b89f=_0x397946;
_0x2ed983(_0x90b89f)&&_0x90b89f['a']['parentNode']&&_0x3ddb05(_0x90b89f['g']);

}var _0x397946=_0x4a0a9c;
_0x413056(_0x4a0a9c['b'],_0x1ef9eb),_0x413056(_0x4a0a9c['c'],_0x1ef9eb),_0x2ed983(_0x4a0a9c);

},_0x1c2772=function(_0x3b959d,_0x350cf9){
var _0x2abe27=_0x350cf9||{

};
this['family']=_0x3b959d,this['style']=_0x2abe27['style']||'normal',this['weight']=_0x2abe27['weight']||'normal',this['stretch']=_0x2abe27['stretch']||'normal';

},_0x4f73d9=function(){
return null===_0x22eb27&&(_0x22eb27=!!document['fonts']),_0x22eb27;

},_0x5a0e83=function(){
if(null===_0x2e322d){
var _0x30c51e=document['createElement']('div');
try{
_0x30c51e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x17bc7d){

}_0x2e322d=''!==_0x30c51e['style']['font'];

}return _0x2e322d;

},_0x294142=function(_0x4c3c5a,_0x41db56){
return[_0x4c3c5a['style'],_0x4c3c5a['weight'],_0x5a0e83()?_0x4c3c5a['stretch']:'','100px',_0x41db56]['join']('\x20');

},_0x2e2c69=null,_0x24aed4=null,_0x2e322d=null,_0x22eb27=null;
_0x1c2772['prototype']['load']=function(_0x5970af,_0x35303e){
var _0x21e9f1=this,_0x53f35a=_0x5970af||'BESbswy',_0x5d80c6=0x0,_0x4a2554=_0x35303e||0xbb8,_0x2d8745=new Date()['getTime']();
return new Promise(function(_0x2f6ead,_0xaa1e84){
var _0x3f6fc7;
if(_0x3f6fc7=_0x4f73d9())null===_0x24aed4&&(_0x4f73d9()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3f6fc7=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x24aed4=!!_0x3f6fc7&&0x25b>parseInt(_0x3f6fc7[0x1],0xa)):_0x24aed4=!0x1),_0x3f6fc7=!_0x24aed4;
if(_0x3f6fc7){
_0x3f6fc7=new Promise(function(_0x2d09a5,_0x1ff3c6){
function _0x453d82(){
new Date()['getTime']()-_0x2d8745>=_0x4a2554?_0x1ff3c6(Error(''+_0x4a2554+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x294142(_0x21e9f1,'\x22'+_0x21e9f1['family']+'\x22'),_0x53f35a)['then'](function(_0x2c74a4){
0x1<=_0x2c74a4['length']?_0x2d09a5():setTimeout(_0x453d82,0x19);

},_0x1ff3c6);

}_0x453d82();

});
var _0x2cd799=new Promise(function(_0x306c2b,_0x23c64e){
_0x5d80c6=setTimeout(function(){
_0x23c64e(Error(''+_0x4a2554+'ms\x20timeout\x20exceeded'));

},_0x4a2554);

});
Promise['race']([_0x2cd799,_0x3f6fc7])['then'](function(){
clearTimeout(_0x5d80c6),_0x2f6ead(_0x21e9f1);

},_0xaa1e84);

}else{
var _0x224d01=function(){
function _0x38e448(){
var _0x3faf28;
if(_0x3faf28=-0x1!=_0x5d79ee&&-0x1!=_0x552bb9||-0x1!=_0x5d79ee&&-0x1!=_0x248e46||-0x1!=_0x552bb9&&-0x1!=_0x248e46)(_0x3faf28=_0x5d79ee!=_0x552bb9&&_0x5d79ee!=_0x248e46&&_0x552bb9!=_0x248e46)||(null===_0x2e2c69&&(_0x3faf28=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2e2c69=!!_0x3faf28&&(0x218>parseInt(_0x3faf28[0x1],0xa)||0x218===parseInt(_0x3faf28[0x1],0xa)&&0xb>=parseInt(_0x3faf28[0x2],0xa))),_0x3faf28=_0x2e2c69&&(_0x5d79ee==_0x441641&&_0x552bb9==_0x441641&&_0x248e46==_0x441641||_0x5d79ee==_0x2d7de1&&_0x552bb9==_0x2d7de1&&_0x248e46==_0x2d7de1||_0x5d79ee==_0x10ef4&&_0x552bb9==_0x10ef4&&_0x248e46==_0x10ef4)),_0x3faf28=!_0x3faf28;
_0x3faf28&&(_0x29d7d2['parentNode']&&_0x29d7d2['parentNode']['removeChild'](_0x29d7d2),clearTimeout(_0x5d80c6),_0x2f6ead(_0x21e9f1));

}function _0x345893(){
if(new Date()['getTime']()-_0x2d8745>=_0x4a2554)_0x29d7d2['parentNode']&&_0x29d7d2['parentNode']['removeChild'](_0x29d7d2),_0xaa1e84(Error(''+_0x4a2554+'ms\x20timeout\x20exceeded'));
else{
var _0x5c8d6d=document['hidden'];
if(!0x0===_0x5c8d6d||void 0x0===_0x5c8d6d)_0x5d79ee=_0x44c2ea['a']['offsetWidth'],_0x552bb9=_0x451c3e['a']['offsetWidth'],_0x248e46=_0x229e52['a']['offsetWidth'],_0x38e448();
_0x5d80c6=setTimeout(_0x345893,0x32);

}
}var _0x44c2ea=new _0x125307(_0x53f35a),_0x451c3e=new _0x125307(_0x53f35a),_0x229e52=new _0x125307(_0x53f35a),_0x5d79ee=-0x1,_0x552bb9=-0x1,_0x248e46=-0x1,_0x441641=-0x1,_0x2d7de1=-0x1,_0x10ef4=-0x1,_0x29d7d2=document['createElement']('div');
_0x29d7d2['dir']='ltr',_0x5792d7(_0x44c2ea,_0x294142(_0x21e9f1,'sans-serif')),_0x5792d7(_0x451c3e,_0x294142(_0x21e9f1,'serif')),_0x5792d7(_0x229e52,_0x294142(_0x21e9f1,'monospace')),_0x29d7d2['appendChild'](_0x44c2ea['a']),_0x29d7d2['appendChild'](_0x451c3e['a']),_0x29d7d2['appendChild'](_0x229e52['a']),document['body']['appendChild'](_0x29d7d2),_0x441641=_0x44c2ea['a']['offsetWidth'],_0x2d7de1=_0x451c3e['a']['offsetWidth'],_0x10ef4=_0x229e52['a']['offsetWidth'],_0x345893(),_0x5b7038(_0x44c2ea,function(_0x14046a){
_0x5d79ee=_0x14046a,_0x38e448();

}),_0x5792d7(_0x44c2ea,_0x294142(_0x21e9f1,'\x22'+_0x21e9f1['family']+'\x22,sans-serif')),_0x5b7038(_0x451c3e,function(_0x2e14bc){
_0x552bb9=_0x2e14bc,_0x38e448();

}),_0x5792d7(_0x451c3e,_0x294142(_0x21e9f1,'\x22'+_0x21e9f1['family']+'\x22,serif')),_0x5b7038(_0x229e52,function(_0x253fa5){
_0x248e46=_0x253fa5,_0x38e448();

}),_0x5792d7(_0x229e52,_0x294142(_0x21e9f1,'\x22'+_0x21e9f1['family']+'\x22,monospace'));

};
document['body']?_0x224d01():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x24c122(){
document['removeEventListener']('DOMContentLoaded',_0x24c122),_0x224d01();

}):document['attachEvent']('onreadystatechange',function _0x67dd85(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x67dd85),_0x224d01();

});

}
});

},'object'===typeof module?module['exports']=_0x1c2772:(window['FontFaceObserver']=_0x1c2772,window['FontFaceObserver']['prototype']['load']=_0x1c2772['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x1c2772=document['createElement']('style'),_0x1c2772['type']='text/css',_0x1c2772['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x1c2772),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'titleText':'POPUP','zIndex':0x3e7,'alpha':0x0,'isActive':!0x1,'children':[],'showInit':!0x0,'gradientColors':['#7e7e7e','#424242','#141414'],'init':function(_0x2bb51c,_0x354d29,_0x3b778d){
this['parent'](_0x2bb51c,_0x354d29,_0x3b778d),this['setup'](),ig['game']['sortEntitiesDeferred'](),this['gradientColors']=[ig['hexToRgb'](this['gradientColors'][0x0],0.7)['stringVer'](),ig['hexToRgb'](this['gradientColors'][0x1],0.7)['stringVer'](),ig['hexToRgb'](this['gradientColors'][0x2],0.7)['stringVer']()],this['showInit']&&this['show']();

},'setup':function(){
this['initButtons']();

},'initButtons':function(){

},'spawnChild':function(_0x2d078a,_0x5cfad6,_0x29b599,_0x1e0bcc){
var _0xbe9e44='string'===typeof _0x2d078a?ig['global'][_0x2d078a]:_0x2d078a;
if(!_0xbe9e44)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x2d078a;
return _0x2d078a=ig['game']['spawnEntity'](_0xbe9e44,_0x5cfad6,_0x29b599,_0x1e0bcc||{

}),_0x2d078a['parentName']=this['titleText'],this['children']['push'](_0x2d078a),_0x2d078a;

},'disableChild':function(){
for(var _0x2ff888=0x0;
_0x2ff888<this['children']['length'];
_0x2ff888++){
var _0x4b23f1=this['children'][_0x2ff888];
_0x4b23f1['disable']instanceof Function&&_0x4b23f1['disable']();

}
},'enableChild':function(){
for(var _0x5c1a51=0x0;
_0x5c1a51<this['children']['length'];
_0x5c1a51++){
var _0x516b83=this['children'][_0x5c1a51];
_0x516b83['enable']instanceof Function&&_0x516b83['enable']();

}
},'hide':function(){
this['isActive']=!0x1;
for(var _0x24eca=0x0;
_0x24eca<this['children']['length'];
_0x24eca++){
var _0x2fc222=this['children'][_0x24eca];
_0x2fc222['hide']instanceof Function&&_0x2fc222['hide']();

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
this['parent'](),this['children']['forEach'](function(_0x3b7008){
_0x3b7008['kill']();

});

},'onHide':function(){

},'onClose':function(){

},'onShow':function(){
for(var _0xa4aefb=0x0;
_0xa4aefb<this['children']['length'];
_0xa4aefb++){
var _0x3926c3=this['children'][_0xa4aefb];
_0x3926c3['show']instanceof Function&&_0x3926c3['show']();

}
},'draw':function(){
this['parent']();
var _0x3b0ed0,_0x5c48e4,_0x2e08f8;
_0x3b0ed0=ig['system']['width'],_0x5c48e4=ig['system']['height'],_0x3b0ed0/=0x2,_0x2e08f8=_0x5c48e4/0x2,_0x5c48e4=ig['system']['context'],_0x5c48e4['save'](),0x1!=this['alpha']&&(_0x5c48e4['globalAlpha']=this['alpha']),_0x3b0ed0=_0x5c48e4['createRadialGradient'](_0x3b0ed0,_0x2e08f8,0xc8,_0x3b0ed0,_0x2e08f8,0x2bc),_0x3b0ed0['addColorStop'](0x0,this['gradientColors'][0x0]),_0x3b0ed0['addColorStop'](0.5,this['gradientColors'][0x1]),_0x3b0ed0['addColorStop'](0x1,this['gradientColors'][0x2]),_0x5c48e4['fillStyle']=_0x3b0ed0,_0x5c48e4['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawTitle'](),_0x5c48e4['restore']();

},'drawTitle':function(){
var _0x270a30=ig['system']['context'],_0x270580=ig['system']['width']/0x2,_0x5bb397=ig['system']['height']/0x2;
_0x270a30['fillStyle']='#000',_0x270a30['font']='120px\x20rajdhani',_0x270a30['textAlign']='center',_0x270a30['textBaseline']='middle',_0x270a30['fillText'](this['titleText'],_0x270580-0x3,_0x5bb397+0x3-0xc8),_0x270a30['fillStyle']='#fff',_0x270a30['fillText'](this['titleText'],_0x270580,_0x5bb397-0xc8);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.settings')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupSettings=EntityPopup['extend']({
'titleText':_STRINGS['Game']['SETTINGS'],'gradientColors':['#484848','#424242','#141414'],'initButtons':function(){
var _0x473f2e=0x0,_0x2bfe9a;
_0x2bfe9a=this['spawnChild'](EntityButtonSound,0x0,_0x473f2e,{
'zIndex':this['zIndex']+0x1,'anchor':'center','align':'center','scale':{
'x':0x2,'y':0x2
}
}),_0x473f2e+=0x78+_0x2bfe9a['size']['y'],this['spawnChild'](EntityButtonText,0x0,_0x473f2e,{
'test':!0x0,'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickClose']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['close']
});

},'update':function(){
this['parent']();

},'draw':function(){
var _0x198571,_0x5bf07c,_0x2c9bcb,_0xed8d0b,_0x5b4d3f,_0x823b9b;
_0x198571=ig['system']['width'],_0x5bf07c=ig['system']['height'],_0x5b4d3f=_0x198571/0x2,_0x823b9b=_0x5bf07c/0x2;
var _0x22480d=ig['system']['context'];
_0x22480d['save'](),0x1!=this['alpha']&&(_0x22480d['globalAlpha']=this['alpha']);
var _0x316863=_0x22480d['createRadialGradient'](_0x5b4d3f,_0x823b9b,0xc8,_0x5b4d3f,_0x823b9b,0x2bc);
_0x316863['addColorStop'](0x0,this['gradientColors'][0x0]),_0x316863['addColorStop'](0.5,this['gradientColors'][0x1]),_0x316863['addColorStop'](0x1,this['gradientColors'][0x2]),_0x22480d['fillStyle']=_0x316863,_0x22480d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x22480d['fillStyle']='#000',_0x22480d['font']='120px\x20rajdhani',_0x22480d['textAlign']='center',_0x22480d['textBaseline']='middle',_0x198571=_0x22480d['measureText'](this['titleText'])['width']+0x190+0x0,_0x5bf07c=0x82,_0x2c9bcb=_0x5b4d3f-_0x198571/0x2-0x0,_0xed8d0b=_0x823b9b-0xd2-_0x5bf07c/0x2,_0x316863=_0x22480d['createLinearGradient'](_0x2c9bcb,0x0,_0x2c9bcb+_0x198571,0x0),_0x316863['addColorStop'](0x0,'rgba(0,0,0,0)'),_0x316863['addColorStop'](0.4,'#000'),_0x316863['addColorStop'](0.6,'#000'),_0x316863['addColorStop'](0x1,'rgba(0,0,0,0)'),_0x22480d['fillStyle']=_0x316863,_0x22480d['fillRect'](_0x2c9bcb,_0xed8d0b,_0x198571,_0x5bf07c),_0x22480d['fillText'](this['titleText'],_0x5b4d3f-0x3,_0x823b9b+0x3-0xc8),_0x22480d['fillStyle']='#fff',_0x22480d['fillText'](this['titleText'],_0x5b4d3f,_0x823b9b-0xc8),_0x22480d['restore']();

},'onHide':function(){
this['onClose']();

},'onClickClose':function(){
this['hide']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.background-item')['requires']('impact.entity')['defines'](function(){
EntityBackgroundItem=ig['Entity']['extend']({
'tag':'background-item','image':null,'zIndex':0x7,'offset':0x0,'offsetX':-0.5,'offsetY':-0x1,'scaleX':0x1,'scaleY':0x1,'costumScale':0.005,'sourceImagePos':{
'x':0x0,'y':0x0
},'currentLaneIndex':0x0,'spriteScale':0x1,'z':0x0,'segment':null,'frame':null,'visible':!0x1,'onRoad':!0x1,'timerOnActive':0x0,'debugger':!0x1,'init':function(_0x2d8b90,_0x2c9c14,_0x36842c){
this['parent'](_0x2d8b90,_0x2c9c14,_0x36842c),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
}),this['frame']={
'x':this['sourceImagePos']['x'],'y':this['sourceImagePos']['y'],'w':this['size']['x'],'h':this['size']['y'],'ox':0x0,'oy':0x0,'data':this['image']['data']
},ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['visible']&&(this['timerOnActive']+=ig['system']['tick'],0x1<this['timerOnActive']&&(this['visible']=!0x1));

},'updateIndex':function(_0x5bfc68){
this['zIndex']=_0x5bfc68?_0x5bfc68:0x8,ig['game']['sortEntitiesDeferred']();

},'setProperties':function(_0xcd8c7e,_0x4f6bbd,_0x4c4731,_0x40494c,_0x203283,_0x1c9f70,_0x5199c3,_0x5c7f8f){
this['segment']=_0xcd8c7e,this['spriteScale']=_0x4f6bbd,this['destX']=_0x4c4731,this['destY']=_0x40494c,this['offsetX']=_0x203283,this['offsetY']=_0x1c9f70,this['clipY']=_0x5199c3,this['visible']||this['updateIndex'](_0x5c7f8f),this['timerOnActive']=0x0,this['visible']=!0x0;

},'render':function(){
var _0x3da078=this['costumScale'],_0x424df3=ig['system']['context'],_0x19cc61=this['frame']['w']*this['spriteScale']*this['road']['width']/0x2*this['road']['characterScale']*_0x3da078*this['road']['roadWidth'],_0x3da078=this['frame']['h']*this['spriteScale']*this['road']['width']/0x2*this['road']['characterScale']*_0x3da078*this['road']['roadWidth'];
this['destX']+=_0x19cc61*(this['offsetX']||0x0),this['destY']+=_0x3da078*(this['offsetY']||0x0);
var _0x592b54=this['clipY']?Math['max'](0x0,this['destY']+_0x3da078-this['clipY']):0x0,_0x288f72=_0x3da078-_0x592b54,_0x20c051=this['road']['pos']['x']-0.5*_0x19cc61,_0x3c0c3b=this['road']['pos']['y']+0.15*_0x3da078,_0xc84a9c=this['destX']+0.5*_0x19cc61,_0x51701f=this['destY'];
_0x592b54<_0x3da078&&(_0x424df3['save'](),_0x424df3['translate'](_0xc84a9c,_0x51701f),ig['packer']?this['image']['drawImage'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x592b54/_0x3da078,_0x20c051,_0x3c0c3b,_0x19cc61,_0x288f72):_0x424df3['drawImage'](this['frame']['data'],this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x592b54/_0x3da078,_0x20c051,_0x3c0c3b,_0x19cc61,_0x288f72),_0x424df3['restore'](),_0x424df3['save'](),_0x20c051+=_0xc84a9c,_0x3c0c3b+=_0x51701f,_0xc84a9c=ig['deg2pointline'](this['road']['sunPos']['x'],this['road']['sunPos']['y'],_0x20c051+_0x19cc61/0x2,_0x3c0c3b+_0x288f72)-0x5a,_0xc84a9c=ig['deg2rad'](_0xc84a9c),_0xc84a9c=Math['tan'](_0xc84a9c),_0x424df3['setTransform'](0x1,0x0,_0xc84a9c,-0x1,0x0,0x0),_0x288f72*=0.5,_0xc84a9c=Math['round'](0x1*_0x19cc61-_0x288f72*-_0xc84a9c),_0x424df3['shadowColor']='rgba(0,0,0,0.7)',_0x424df3['shadowOffsetX']=_0x20c051+_0x19cc61-_0xc84a9c,_0x424df3['shadowOffsetY']=_0x3c0c3b+2.8*_0x288f72,this['image']['drawImage'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x592b54/_0x3da078,0x0,0x0,_0x19cc61,_0x288f72),_0x424df3['restore']());

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),this['visible']&&this['render'](),this['debugger']&&(ig['system']['context']['strokeStyle']='blue',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']),this['road']&&(ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['road']['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['road']['pos']['y']['round']()+this['road']['height']['round']()-ig['game']['screen']['y'])-0.5,ig['system']['width']*ig['system']['scale'],0x2*ig['system']['scale']))),ig['system']['context']['restore']();

},'onHitCallback':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.road')['requires']('impact.entity','game.entities.objects.background-item')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'zIndex':0x5,'size':{
'x':0x438,'y':0x12c
},'plants':[new ig['Image']('media/graphics/sprites/roadside/bush.png')],'trees':[new ig['Image']('media/graphics/sprites/roadside/tree1.png'),new ig['Image']('media/graphics/sprites/roadside/tree2.png'),new ig['Image']('media/graphics/sprites/roadside/tree3.png')],'houses':[new ig['Image']('media/graphics/sprites/roadside/house1.png'),new ig['Image']('media/graphics/sprites/roadside/house2.png'),new ig['Image']('media/graphics/sprites/roadside/house3.png')],'textures':[new ig['Image']('media/graphics/sprites/textures/grass_1.png'),new ig['Image']('media/graphics/sprites/textures/grass_2.png'),new ig['Image']('media/graphics/sprites/textures/roadbase.png'),new ig['Image']('media/graphics/sprites/textures/roadside.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_1.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_2.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_3.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_4.png')],'endViewPosY':0x0,'debugger':!0x1,'init':function(_0x101cbb,_0x2d42b2,_0x595080){
this['parent'](_0x101cbb,_0x2d42b2,_0x595080),this['size']['x']=ig['responsive']['originalWidth'],this['initProps'](),this['initShadowLayer'](),this['initBackgroundLayer'](),this['preparePattern'](),this['reset']();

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

},'reset':function(_0x3b807e){
_0x3b807e=_0x3b807e||{

},this['width']=this['toInt'](_0x3b807e['width'],this['width']),this['height']=this['toInt'](_0x3b807e['height'],this['height']),this['lanes']=this['toInt'](_0x3b807e['lanes'],this['lanes']),this['roadWidth']=this['toInt'](_0x3b807e['roadWidth'],this['roadWidth']),this['cameraHeight']=this['toInt'](_0x3b807e['cameraHeight'],this['cameraHeight']),this['drawDistance']=this['toInt'](_0x3b807e['drawDistance'],this['drawDistance']),this['fogDensity']=this['toInt'](_0x3b807e['fogDensity'],this['fogDensity']),this['fieldOfView']=this['toInt'](_0x3b807e['fieldOfView'],this['fieldOfView']),this['segmentLength']=this['toInt'](_0x3b807e['segmentLength'],this['segmentLength']),this['rumbleLength']=this['toInt'](_0x3b807e['rumbleLength'],this['rumbleLength']),this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['resolution']=this['height']/ ig['responsive']['originalHeight'],(0x0==this['segments']['length']||_0x3b807e['segmentLength']||_0x3b807e['rumbleLength'])&&this['resetRoad']();

},'resetRoad':function(){
this['segments']=[];
for(var _0x37365e=0x0;
_0x37365e<this['roadLength'];
_0x37365e++){
var _0x3793da=null,_0x27114d,_0x5d79da,_0x1a95ec,_0x50b84f=0x0,_0x3da09f=0.005,_0x3d1a5f=0xa;
if(_0x37365e>0.6*this['roadLength'])switch(_0x3d1a5f=0x5,_0x27114d=this['houses'],_0x5d79da='houses',_0x1a95ec=ig['random'](0x0,_0x27114d['length']-0x1),_0x1a95ec){
case 0x0:_0x50b84f=0x0,_0x3da09f=0.005;
break;
case 0x1:_0x50b84f=0x0,_0x3da09f=0.005;
break;
case 0x2:_0x50b84f=-0.2,_0x3da09f=0.005;

}else switch(_0x27114d=this['plants'],_0x5d79da='plants',_0x1a95ec=ig['random'](0x0,_0x27114d['length']-0x1),_0x1a95ec){
case 0x0:_0x50b84f=-0.4,_0x3da09f=0.005;

}_0x27114d=_0x27114d[_0x1a95ec],_0x27114d={
'x':0x0,'y':0x0,'w':_0x27114d['width'],'h':_0x27114d['height'],'ox':0x0,'oy':0x0,'data':_0x27114d['data'],'sprite':_0x27114d
},0x0==_0x37365e%_0x3d1a5f&&(_0x3793da=this['leftSideItem']?{
'frame':_0x27114d,'offset':-1.34+0.17+_0x50b84f,'costumScale':0x0
}:{
'frame':_0x27114d,'offset':0.67-0.3-_0x50b84f,'flip':!0x0,'costumScale':0x0
},_0x3793da['costumScale']=_0x3da09f,_0x3793da['tag']=_0x5d79da,this['leftSideItem']=!this['leftSideItem'],_0x3793da['side']=this['leftSideItem']?'left':'right'),_0x5d79da=0x0==_0x37365e%0x2?0x1:0x0,_0x50b84f=_0x37365e%0x5,_0x3da09f=-ig['randomFloat'](0x1,0x2),_0x3d1a5f=this['trees'][ig['randomInt'](0x0,this['trees']['length']-0x1)],this['segments']['push']({
'index':_0x37365e,'alpha':0x1,'p1':{
'world':{
'z':_0x37365e*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'z':(_0x37365e+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'backgroundItem':_0x3793da,'texture':{
'grass':this['textures'][_0x5d79da],'roadsideSc':_0x50b84f
},'cars':[],'items':[],'spriteTree':{
'costumOffset':_0x3da09f,'frame':{
'x':0x0,'y':0x0,'w':_0x3d1a5f['width'],'h':_0x3d1a5f['height'],'ox':0x0,'oy':0x0,'data':_0x3d1a5f['data'],'sprite':_0x3d1a5f
},'offsetL':-1.34+0.17+_0x3da09f,'offsetR':0.67-0.3-_0x3da09f,'costumScale':0.008
},'obstacles':null,'fogColor':0x1==_0x5d79da?'#739047':'#87a32f','color':~~(_0x37365e/this['rumbleLength'])%0x2?{
'road':'#949496','road1':'#8c8b89','road2':'#605b58','ground':'#778a52','rumble':'#fff','lane':'#e7e6e6'
}:{
'road':'#949496','road1':'#8c8b89','road2':'#605b58','ground':'#687b44','rumble':'#fff'
}
});

}this['trackLength']=this['segments']['length']*this['segmentLength'];

},'startShake':function(_0x124c65){
this['offsetShake']=_0x124c65;

},'stopShake':function(){
this['offsetShake']={
'x':0x0,'y':0x0
};

},'findSegment':function(_0x49e9e0){
return this['segments'][~~(_0x49e9e0/this['segmentLength'])%this['segments']['length']];

},'endViewSegment':null,'scanEndView':0x0,'updateEndViewPosY':function(_0x3369dd){
this['endViewPosY']=0xa*(Math['floor'](this['pos']['y']+_0x3369dd['p1']['screen']['y'])/0xa);

},'renderBackgroundLayer':function(){
this['clearBackgroundLayer'](),this['resizeBackgroundLayer'](),this['bgContext']['save'](),ig['game']['manager']&&ig['game']['manager']['drawBackground'](this['bgContext']),this['bgContext']['shadowColor']='#76a143',this['bgContext']['shadowBlur']=0x32,this['bgContext']['fillStyle']='#76a143';
for(var _0x4a64f8=0x0;
0x5>_0x4a64f8;
_0x4a64f8++)this['bgContext']['fillRect'](0x0,this['endViewPosY']-0xa,ig['system']['width'],0x32);
this['bgContext']['restore']();

},'counterDebug':0x0,'renderRoad':function(_0xa5a50a){
this['counterDebug']=0x0,this['pos']['y']=~~this['pos']['y'];
var _0x39a5fc=this['findSegment'](this['position']),_0x5b569f,_0x5e905c,_0x1fbb63,_0x359491,_0x54fe20;
this['ctx']['drawImage'](this['bgCanvas'],this['offsetShake']['x'],this['offsetShake']['y']),this['clearShadowLayer']();
for(_0x5b569f=0x0;
_0x5b569f<this['drawDistance'];
_0x5b569f++)_0x5e905c=this['segments'][(_0x39a5fc['index']+_0x5b569f)%this['segments']['length']],_0x5e905c['looped']=_0x5e905c['index']<_0x39a5fc['index'],_0x5e905c['fog']={
'base':this['exponentialFog'](_0x5b569f/this['drawDistance'],this['fogDensity']),'side':this['exponentialFog'](_0x5b569f/this['drawDistance'],this['fogDensity2']),'item':_0x5b569f<this['fog3Distace']?0x1:this['exponentialFog']((_0x5b569f-this['fog3Distace'])/0x3,this['fogDensity3'])
},this['project'](_0x5e905c['p1'],_0xa5a50a*this['roadWidth'],this['cameraHeight'],this['position']-(_0x5e905c['looped']?this['trackLength']:0x0),this['cameraDepth'],this['width'],this['height'],this['roadWidth'],this['offsetShake']),this['project'](_0x5e905c['p2'],_0xa5a50a*this['roadWidth'],this['cameraHeight'],this['position']-(_0x5e905c['looped']?this['trackLength']:0x0),this['cameraDepth'],this['width'],this['height'],this['roadWidth'],this['offsetShake']),_0x5b569f+0x1==this['drawDistance']&&0x5>this['scanEndView']&&(this['updateEndViewPosY'](_0x5e905c),this['scanEndView']++,this['renderBackgroundLayer']()),_0x5e905c['p1']['camera']['z']<=this['cameraDepth']||_0x5e905c['p2']['screen']['y']>=_0x5e905c['p1']['screen']['y']||this['segment'](_0x5e905c,this['ctx'],this['width'],this['lanes'],_0x5e905c['p1']['screen']['x'],_0x5e905c['p1']['screen']['y'],_0x5e905c['p1']['screen']['w'],_0x5e905c['p2']['screen']['x'],_0x5e905c['p2']['screen']['y'],_0x5e905c['p2']['screen']['w'],_0x5e905c['fog'],_0x5e905c['color'],_0x5e905c['texture']['grass'],_0x5e905c['fogColor'],_0x5b569f+0x1==this['drawDistance']||_0x5b569f+0xa==this['drawDistance']);
for(_0x5b569f=this['drawDistance']-0x1;
0x0<_0x5b569f;
_0x5b569f--){
_0x5e905c=this['segments'][(_0x39a5fc['index']+_0x5b569f)%this['segments']['length']];
if(_0x5e905c['items'])for(_0x1fbb63=0x0;
_0x1fbb63<_0x5e905c['items']['length'];
_0x1fbb63++){
var _0x1ee475=_0x5e905c['items'][_0x1fbb63];
_0x1ee475['isActive']?(roadItem=_0x1ee475,spriteFrame=roadItem['frame'],_0xa5a50a=this['interpolate'](_0x5e905c['p1']['screen']['scale'],_0x5e905c['p2']['screen']['scale'],0x0),_0x359491=this['interpolate'](_0x5e905c['p1']['screen']['x'],_0x5e905c['p2']['screen']['x'],0x0)+_0xa5a50a*roadItem['offset']*this['roadWidth']*this['width']/0x2,_0x54fe20=this['interpolate'](_0x5e905c['p1']['screen']['y'],_0x5e905c['p2']['screen']['y'],0x0),this['prepareItem'](_0x5e905c,_0x1ee475,this['width'],this['height'],this['roadWidth'],spriteFrame,_0xa5a50a,_0x359491,_0x54fe20,roadItem['offsetX'],-0x1,_0x5e905c['clip'],roadItem['scaleX'])):_0x5e905c['items']['splice'](_0x5e905c['items']['indexOf'](_0x1ee475),0x1);

}_0x5e905c['spriteTree']&&(_0x1fbb63=_0x5e905c['spriteTree'],_0xa5a50a=_0x5e905c['p1']['screen']['scale'],_0x54fe20=_0x5e905c['p1']['screen']['y'],_0x1fbb63['fog']=_0x5e905c['fog']['item'],_0x359491=_0x5e905c['p1']['screen']['x']+_0xa5a50a*_0x1fbb63['offsetL']*this['roadWidth']*this['width']/0x2,this['preparetree'](_0x1fbb63,this['width'],this['height'],this['roadWidth'],_0x1fbb63['frame'],_0xa5a50a,_0x359491,_0x54fe20,_0x1fbb63['offsetL'],-0x1,_0x5e905c['clip'],!0x0),_0x359491=_0x5e905c['p1']['screen']['x']+_0xa5a50a*_0x1fbb63['offsetR']*this['roadWidth']*this['width']/0x2,this['preparetree'](_0x1fbb63,this['width'],this['height'],this['roadWidth'],_0x1fbb63['frame'],_0xa5a50a,_0x359491,_0x54fe20,_0x1fbb63['offsetR'],-0x1,_0x5e905c['clip'])),_0x5e905c['backgroundItem']&&(_0x1fbb63=_0x5e905c['backgroundItem'],_0xa5a50a=_0x5e905c['p1']['screen']['scale'],_0x359491=_0x5e905c['p1']['screen']['x']+_0xa5a50a*_0x1fbb63['offset']*this['roadWidth']*this['width']/0x2,_0x54fe20=_0x5e905c['p1']['screen']['y'],_0x1fbb63['fog']=_0x5e905c['fog']['item'],this['prepareBgSprite'](_0x1fbb63,this['width'],this['height'],this['roadWidth'],_0x1fbb63['frame'],_0xa5a50a,_0x359491,_0x54fe20,_0x1fbb63['offset'],-0x1,_0x5e905c['clip']));

}this['ctx']['globalAlpha']=0.3,this['ctx']['drawImage'](this['shadowCanvas'],0x0,0x0),this['ctx']['globalAlpha']=0x1;
for(_0x5b569f=this['drawDistance']-0x1;
0x0<_0x5b569f;
_0x5b569f--){
_0x5e905c=this['segments'][(_0x39a5fc['index']+_0x5b569f)%this['segments']['length']],_0x5e905c['spriteTree']&&(_0x5e905c['spriteTree']['leftside']&&this['drawSprite'](_0x5e905c['spriteTree']['leftside']),_0x5e905c['spriteTree']['rightside']&&this['drawSprite'](_0x5e905c['spriteTree']['rightside']));
if(_0x5e905c['items']){
for(_0x1fbb63=0x0;
_0x1fbb63<_0x5e905c['items']['length'];
_0x1fbb63++)roadItem=_0x5e905c['items'][_0x1fbb63],this['drawSprite'](roadItem);

}_0x5e905c['backgroundItem']&&this['drawSprite'](_0x5e905c['backgroundItem']);

}
},'prepareItem':function(_0x1c6ced,_0x165f37,_0x1db179,_0x255c39,_0x305a80,_0xea4f19,_0x5be03a,_0x59c546,_0x5a8e0f,_0x551d57,_0x4aaa60,_0x6bcfe9){
_0x255c39=_0x165f37['costumScale'],_0x1db179=_0xea4f19['w']*_0x5be03a*this['width']/0x2*this['characterScale']*_0x255c39*_0x305a80,_0x305a80*=_0xea4f19['h']*_0x5be03a*this['width']/0x2*this['characterScale']*_0x255c39,_0x165f37['size']['x']=0.84*_0x1db179,_0x165f37['size']['y']=0.3*_0x305a80,_0x165f37['pos']['x']=this['pos']['x']+_0x59c546+_0x165f37['size']['x']*(_0x165f37['offsetX']||0x0),_0x165f37['pos']['y']=this['pos']['y']+_0x5a8e0f+0.2*_0x305a80*(_0x165f37['offsetY']||0x0),_0x59c546+=_0x1db179*(_0x165f37['offsetX']||0x0),_0x5a8e0f+=_0x305a80*(_0x165f37['offsetY']||0x0),_0x165f37['isMove']=!0x0;
if(_0x165f37['pos']['y']-_0xea4f19['h']>=ig['system']['height'])_0x165f37['onHitCallback'](_0x165f37,!0x1);
else _0x5be03a=_0x6bcfe9?Math['max'](0x0,_0x5a8e0f+_0x305a80-_0x6bcfe9):0x0,_0x6bcfe9=~~_0x1db179,_0x305a80=~~(_0x305a80-_0x5be03a),_0x59c546=~~(this['pos']['x']+_0x59c546),_0x5a8e0f=~~(this['pos']['y']+_0x5a8e0f),_0x165f37['fog']=_0x1c6ced['fog']['item'],_0x165f37['drawData']={
'x':_0x59c546,'y':_0x5a8e0f,'w':_0x6bcfe9,'h':_0x305a80,'ow':_0xea4f19['w'],'oh':_0xea4f19['h'],'pattern':_0x165f37['image']['canvasPattern']
},_0x1c6ced=ig['deg2pointline'](this['sunPos']['x'],this['sunPos']['y'],_0x59c546+_0x6bcfe9/0x2,_0x5a8e0f+_0x305a80)-0x5a,_0x1c6ced=ig['deg2rad'](_0x1c6ced),_0xea4f19=~~(0x1*_0x6bcfe9-_0x305a80*-Math['tan'](_0x1c6ced)),this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x1c6ced),-0x1,_0x59c546+_0x6bcfe9-_0xea4f19,_0x5a8e0f+0x2*_0x305a80),this['shadowContext']['drawImage'](_0x165f37['image']['shadow'],0x0,0x0,_0x6bcfe9,_0x305a80),this['shadowContext']['resetTransform']();

},'drawSprite':function(_0x533cb4){
var _0x5e7025=_0x533cb4['drawData'];
_0x533cb4=_0x533cb4['fog'],0x0>_0x5e7025['x']+_0x5e7025['w']||_0x5e7025['x']>ig['system']['width']||(this['ctx']['save'](),this['ctx']['globalAlpha']=_0x533cb4,this['ctx']['translate'](_0x5e7025['x'],_0x5e7025['y']),this['ctx']['scale'](_0x5e7025['w']/_0x5e7025['ow'],_0x5e7025['h']/_0x5e7025['oh']),this['ctx']['fillStyle']=_0x5e7025['pattern'],this['ctx']['fillRect'](0x0,0x0,_0x5e7025['ow'],_0x5e7025['oh']),this['ctx']['restore']());

},'drawImageSprite':function(_0x1b28e7){
var _0x400b14=_0x1b28e7['drawData'],_0x18a4b5=_0x1b28e7['fog'];
_0x1b28e7=_0x1b28e7['frame']['sprite'],0x0>_0x400b14['x']+_0x400b14['w']||_0x400b14['x']>ig['system']['width']||(this['ctx']['save'](),this['ctx']['globalAlpha']=_0x18a4b5,_0x1b28e7['drawImage'](_0x400b14['x'],_0x400b14['y'],_0x400b14['w'],_0x400b14['h']),this['ctx']['restore']());

},'prepareBgSprite':function(_0x334fc1,_0x2d20dd,_0x1da1bf,_0x574c8b,_0x5a32c8,_0x4d6caf,_0x2ef539,_0x1d9833,_0x34e35a,_0x314c4e,_0x3bb9e3){
_0x1da1bf=_0x334fc1['costumScale'],_0x2d20dd=_0x5a32c8['w']*_0x4d6caf*this['width']/0x2*this['characterScale']*_0x1da1bf*_0x574c8b,_0x1da1bf=_0x5a32c8['h']*_0x4d6caf*this['width']/0x2*this['characterScale']*_0x1da1bf*_0x574c8b,_0x2ef539+=_0x2d20dd*(_0x34e35a||0x0),_0x1d9833+=_0x1da1bf*(_0x314c4e||0x0),_0x34e35a=_0x3bb9e3?Math['max'](0x0,_0x1d9833+_0x1da1bf-_0x3bb9e3):0x0,_0x314c4e=~~_0x2d20dd,_0x3bb9e3=~~(_0x1da1bf-_0x34e35a),_0x574c8b=~~(this['pos']['x']-0.5*_0x2d20dd),_0x4d6caf=~~(this['pos']['y']+0.15*_0x1da1bf),_0x34e35a<_0x1da1bf&&(_0x574c8b+=~~(_0x2ef539+0.5*_0x2d20dd),_0x4d6caf+=~~_0x1d9833,_0x34e35a=ig['deg2pointline'](this['sunPos']['x']+('left'==_0x334fc1['side']?this['offsetSun']['x']:-this['offsetSun']['x']),this['sunPos']['y'],_0x574c8b+_0x314c4e/0x2,_0x4d6caf+_0x3bb9e3)-0x5a,_0x2ef539=ig['deg2rad'](_0x34e35a),_0x3bb9e3*=0.5,_0x34e35a='left'==_0x334fc1['side']?-0x0:0x0,_0x1d9833=~~(0x1*_0x314c4e-_0x3bb9e3*-Math['tan'](_0x2ef539)),this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x2ef539),-0x1,_0x574c8b+_0x314c4e-_0x1d9833+_0x34e35a,_0x4d6caf+~~(_0x3bb9e3*('houses'==_0x334fc1['tag']?2.9:2.8))),this['shadowContext']['drawImage'](_0x5a32c8['sprite']['shadow'],0x0,0x0,_0x314c4e,_0x3bb9e3),this['shadowContext']['resetTransform'](),_0x334fc1['drawData']={
'x':_0x574c8b,'y':_0x4d6caf,'w':_0x314c4e,'h':0x2*_0x3bb9e3,'ow':_0x5a32c8['sprite']['width'],'oh':_0x5a32c8['sprite']['height'],'pattern':_0x5a32c8['sprite']['canvasPattern']
});

},'preparetree':function(_0x1bb886,_0xd32624,_0x5c9565,_0x1cb75e,_0x227ad4,_0x2e6c8d,_0x5be957,_0x3b546f,_0x333a1d,_0x36b489,_0x2df7f7,_0x4758ce){
_0x5c9565=_0x1bb886['costumScale'],_0xd32624=_0x227ad4['w']*_0x2e6c8d*this['width']/0x2*this['characterScale']*_0x5c9565*_0x1cb75e,_0x5c9565=_0x227ad4['h']*_0x2e6c8d*this['width']/0x2*this['characterScale']*_0x5c9565*_0x1cb75e,_0x5be957+=_0xd32624*(_0x333a1d||0x0),_0x3b546f+=_0x5c9565*(_0x36b489||0x0),_0x333a1d=_0x2df7f7?Math['max'](0x0,_0x3b546f+_0x5c9565-_0x2df7f7):0x0,_0x36b489=~~_0xd32624,_0x2df7f7=~~(_0x5c9565-_0x333a1d),_0x1cb75e=~~(this['pos']['x']-0.5*_0xd32624),_0x2e6c8d=~~(this['pos']['y']+0.15*_0x5c9565),_0x333a1d<_0x5c9565&&(_0x1cb75e+=~~(_0x5be957+0.5*_0xd32624),_0x2e6c8d+=~~_0x3b546f,-0x14>_0x1cb75e+_0x36b489||_0x1cb75e>ig['system']['width']+0x14?_0x4758ce?_0x1bb886['leftside']=null:_0x1bb886['rightside']=null:(_0x333a1d=ig['deg2pointline'](this['sunPos']['x']+(_0x4758ce?-this['offsetSun']['x']:this['offsetSun']['x']),this['sunPos']['y'],_0x1cb75e+_0x36b489/0x2,_0x2e6c8d+_0x2df7f7)-0x5a,_0x5be957=ig['deg2rad'](_0x333a1d),_0x2df7f7*=0.5,_0x3b546f=~~(0x1*_0x36b489-_0x2df7f7*-Math['tan'](_0x5be957)),_0x333a1d=_0x4758ce?0x3c:-0x3c,this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x5be957),-0x1,_0x1cb75e+_0x36b489-_0x3b546f+_0x333a1d,_0x2e6c8d+~~(2.8*_0x2df7f7)),this['shadowContext']['drawImage'](_0x227ad4['sprite']['shadow'],0x0,0x0,_0x36b489,_0x2df7f7),this['shadowContext']['resetTransform'](),_0x2df7f7*=0x2,_0x4758ce?(_0x1bb886['leftside']={

},_0x1bb886['leftside']['fog']=_0x1bb886['fog'],_0x1bb886['leftside']['drawData']={
'x':_0x1cb75e,'y':_0x2e6c8d,'w':_0x36b489,'h':_0x2df7f7,'ow':_0x227ad4['sprite']['width'],'oh':_0x227ad4['sprite']['height'],'pattern':_0x227ad4['sprite']['canvasPattern']
}):(_0x1bb886['rightside']={

},_0x1bb886['rightside']['fog']=_0x1bb886['fog'],_0x1bb886['rightside']['drawData']={
'x':_0x1cb75e,'y':_0x2e6c8d,'w':_0x36b489,'h':_0x2df7f7,'ow':_0x227ad4['sprite']['width'],'oh':_0x227ad4['sprite']['height'],'pattern':_0x227ad4['sprite']['canvasPattern']
})));

},'project':function(_0x2b2203,_0x392f08,_0x44abf9,_0x4e6695,_0x553cb1,_0x30252c,_0x12305b,_0x2d1406,_0x19849e){
_0x2b2203['camera']['x']=(_0x2b2203['world']['x']||0x0)-_0x392f08,_0x2b2203['camera']['y']=(_0x2b2203['world']['y']||0x0)-_0x44abf9,_0x2b2203['camera']['z']=(_0x2b2203['world']['z']||0x0)-_0x4e6695,_0x2b2203['screen']['scale']=_0x553cb1/_0x2b2203['camera']['z'],_0x2b2203['screen']['x']=~~(_0x30252c/0x2+_0x2b2203['screen']['scale']*_0x2b2203['camera']['x']*_0x30252c/0x2)+_0x19849e['x'],_0x2b2203['screen']['y']=~~(_0x12305b/0x2-_0x2b2203['screen']['scale']*_0x2b2203['camera']['y']*_0x12305b/0x2+_0x19849e['y']),_0x2b2203['screen']['w']=~~(_0x2b2203['screen']['scale']*_0x2d1406*(_0x30252c/0x2));

},'getItemCorX':function(_0x300636,_0x3b33dc){
return(this['pos']['x']+_0x300636+(this['pos']['x']+_0x3b33dc))/0x2;

},'segment':function(_0x36b12d,_0x3b4c55,_0x2be86e,_0x5ea6c4,_0x40e347,_0x4a0036,_0x5f121f,_0x1a631c,_0x2b8239,_0x9fc96a,_0x2c021c,_0x4083f3,_0x57057b,_0x52dc5a){
_0x2be86e=this['laneMarkerWidth'](_0x5f121f,_0x5ea6c4);
var _0x389a4a=this['laneMarkerWidth'](_0x9fc96a,_0x5ea6c4),_0x5635a6=this['spaceRumbleWidth'](_0x5f121f,_0x5ea6c4),_0x44b9cb=this['spaceRumbleWidth'](_0x9fc96a,_0x5ea6c4);
_0x3b4c55['save'](),0.01<_0x36b12d['fog']['side']&&(_0x3b4c55['fillStyle']=_0x57057b['canvasPattern'],_0x3b4c55['setTransform'](ig['system']['width']/_0x57057b['width'],0x0,0x0,(_0x2b8239-_0x4a0036)/_0x57057b['height'],0x0,this['pos']['y']+_0x4a0036),_0x3b4c55['fillRect'](0x0,0x0,_0x57057b['width'],_0x57057b['height']),_0x3b4c55['resetTransform']()),this['fog2'](_0x3b4c55,_0x2c021c['side'],0x0,_0x4a0036,ig['system']['width'],_0x4a0036,ig['system']['width'],_0x2b8239,0x0,_0x2b8239,_0x52dc5a),this['polygon'](_0x36b12d,_0x3b4c55,_0x40e347-_0x5f121f,_0x4a0036,_0x40e347+_0x5f121f,_0x4a0036,_0x1a631c+_0x9fc96a,_0x2b8239,_0x1a631c-_0x9fc96a,_0x2b8239,_0x4083f3['road2'],{

}),this['polygon'](_0x36b12d,_0x3b4c55,_0x40e347-_0x5f121f+_0x5635a6,_0x4a0036,_0x40e347-_0x5f121f+_0x2be86e,_0x4a0036,_0x1a631c-_0x9fc96a+_0x389a4a,_0x2b8239,_0x1a631c-_0x9fc96a+_0x44b9cb,_0x2b8239,_0x4083f3['rumble']),this['polygon'](_0x36b12d,_0x3b4c55,_0x40e347+_0x5f121f-_0x5635a6,_0x4a0036,_0x40e347+_0x5f121f-_0x2be86e,_0x4a0036,_0x1a631c+_0x9fc96a-_0x389a4a,_0x2b8239,_0x1a631c+_0x9fc96a-_0x44b9cb,_0x2b8239,_0x4083f3['rumble']);
if(_0x4083f3['lane']){
_0x57057b=0x2*_0x5f121f/_0x5ea6c4,_0x52dc5a=0x2*_0x9fc96a/_0x5ea6c4,_0x40e347=_0x40e347-_0x5f121f+_0x57057b,_0x1a631c=_0x1a631c-_0x9fc96a+_0x52dc5a;
for(_0x9fc96a=0x1;
_0x9fc96a<_0x5ea6c4;
_0x40e347+=_0x57057b,_0x1a631c+=_0x52dc5a,_0x9fc96a++)this['polygon'](_0x36b12d,_0x3b4c55,_0x40e347-_0x2be86e/0x2,_0x4a0036,_0x40e347+_0x2be86e/0x2,_0x4a0036,_0x1a631c+_0x389a4a/0x2,_0x2b8239,_0x1a631c-_0x389a4a/0x2,_0x2b8239,_0x4083f3['lane']);

}_0x3b4c55['restore'](),this['fog'](_0x3b4c55,0x0,_0x4a0036,ig['system']['width'],_0x2b8239-_0x4a0036,_0x2c021c['base'],'#74a245');

},'rumbleWidth':function(_0x16707b,_0x46f54a){
return _0x16707b/Math['max'](0x6,0x2*_0x46f54a);

},'spaceRumbleWidth':function(_0x455447,_0x379101){
return _0x455447/Math['max'](0x28,0x2*_0x379101);

},'getRoadWidth':function(_0x510285,_0x43087b){
return 0x2*_0x510285/_0x43087b;

},'laneMarkerWidth':function(_0x51bb3e,_0x5b97b6){
return _0x51bb3e/Math['max'](0x10,0x2*_0x5b97b6);

},'exponentialFog':function(_0x1d77a5,_0x4b453c){
return 0x1/Math['pow'](Math['E'],_0x1d77a5*_0x1d77a5*_0x4b453c);

},'toInt':function(_0x5273a0,_0x5480e2){
if(null!==_0x5273a0){
var _0x1e9101=parseInt(_0x5273a0,0xa);
if(!isNaN(_0x1e9101))return _0x1e9101;

}return this['toInt'](_0x5480e2,0x0);

},'randomChoice':function(_0x2b68e4){
return _0x2b68e4[this['randomInt'](0x0,_0x2b68e4['length']-0x1)];

},'interpolate':function(_0x2b2045,_0x30aefe,_0x28eea6){
return _0x2b2045+(_0x30aefe-_0x2b2045)*_0x28eea6;

},'percentRemaining':function(_0x36ff83,_0x1fed2b){
return _0x36ff83%_0x1fed2b/_0x1fed2b;

},'randomInt':function(_0x4be90a,_0x1d83e8){
return~~this['interpolate'](_0x4be90a,_0x1d83e8,Math['random']());

},'overlap':function(_0x1c5314,_0x213581,_0x517007,_0xc9629a,_0x25f389){
return _0x25f389=(_0x25f389||0x1)/0x2,!(_0x1c5314+_0x213581*_0x25f389<_0x517007-_0xc9629a*_0x25f389||_0x1c5314-_0x213581*_0x25f389>_0x517007+_0xc9629a*_0x25f389);

},'updatePosition':function(_0xc61e5c){
this['currentSpeed']=_0xc61e5c,this['position']=~~this['increase'](this['position'],ig['system']['tick']*_0xc61e5c,this['trackLength']);

},'polygon':function(_0x3bd32a,_0x5a1c45,_0x429145,_0x32a4ff,_0x3f75d2,_0x4da680,_0x39dd6d,_0x5c53b8,_0x3bfaa5,_0x21831c,_0x2b367b,_0x9ab66b){
var _0x2746e1=_0x9ab66b?_0x9ab66b:{

};
_0x9ab66b=_0x2746e1['texture'],_0x2746e1=_0x2746e1['type'],_0x5a1c45['fillStyle']=_0x2b367b;
if(_0x9ab66b)switch(_0x2746e1){
case'roadbase':_0x5a1c45['beginPath'](),_0x5a1c45['moveTo'](this['pos']['x']+_0x429145,this['pos']['y']+_0x32a4ff),_0x5a1c45['lineTo'](this['pos']['x']+_0x3f75d2,this['pos']['y']+_0x4da680),_0x5a1c45['lineTo'](this['pos']['x']+_0x39dd6d,this['pos']['y']+_0x5c53b8),_0x5a1c45['lineTo'](this['pos']['x']+_0x3bfaa5,this['pos']['y']+_0x21831c),_0x5a1c45['clip']();
break;
case'roadside':_0x32a4ff=ig['deg2pointline'](_0x3f75d2,_0x4da680,_0x39dd6d,_0x5c53b8)-0x5a,_0x32a4ff=ig['deg2rad'](-_0x32a4ff),_0x39dd6d=this['pos']['x']+_0x3f75d2-(this['pos']['x']+_0x429145),_0x429145=this['pos']['x']+_0x429145+_0x39dd6d/0x2,_0x4da680=this['pos']['y']+_0x4da680,_0x5c53b8=this['pos']['y']+_0x5c53b8-_0x4da680,_0x3f75d2=_0x39dd6d/0x1e,_0x5c53b8/=0xbe,_0x5a1c45['setTransform'](0x1,0x0,Math['tan'](_0x32a4ff),0x1,_0x429145,_0x4da680),_0x5a1c45['scale'](_0x3f75d2,_0x5c53b8),_0x5a1c45['fillStyle']=_0x9ab66b['patterns'][_0x3bd32a['texture']['roadsideSc']],_0x5a1c45['fillRect'](0x0,0x0,_0x9ab66b['width'],_0x9ab66b['height']);
break;
case'roadline':_0x5a1c45['globalAlpha']=0.5,_0x32a4ff=ig['deg2pointline'](_0x3f75d2,_0x4da680,_0x39dd6d,_0x5c53b8)-0x5a,_0x32a4ff=ig['deg2rad'](-_0x32a4ff),_0x39dd6d=this['pos']['x']+_0x3f75d2-(this['pos']['x']+_0x429145),_0x429145=this['pos']['x']+_0x3f75d2,_0x4da680=this['pos']['y']+_0x4da680,_0x5c53b8=this['pos']['y']+_0x5c53b8-_0x4da680,_0x3f75d2=_0x39dd6d/0x1e,_0x5c53b8/=0xbe,_0x5a1c45['setTransform'](0x1,0x0,Math['tan'](_0x32a4ff),0x1,_0x429145,_0x4da680),_0x5a1c45['scale'](_0x3f75d2,_0x5c53b8),_0x5a1c45['fillStyle']=_0x9ab66b['patterns'][_0x3bd32a['texture']['roadsideSc']],_0x5a1c45['fillRect'](0x0,0x0,_0x9ab66b['size']['x'],_0x9ab66b['size']['y']);

}else _0x5a1c45['beginPath'](),_0x5a1c45['moveTo'](this['pos']['x']+_0x429145,this['pos']['y']+_0x32a4ff),_0x5a1c45['lineTo'](this['pos']['x']+_0x3f75d2,this['pos']['y']+_0x4da680),_0x5a1c45['lineTo'](this['pos']['x']+_0x39dd6d,this['pos']['y']+_0x5c53b8),_0x5a1c45['lineTo'](this['pos']['x']+_0x3bfaa5,this['pos']['y']+_0x21831c),_0x5a1c45['fill']();
_0x5a1c45['resetTransform']();

},'fog2':function(_0x5015c3,_0x32ac4d,_0x1a56f7,_0x21b092,_0x4ebb01,_0x4ea17c,_0x2880be,_0x561853,_0x3816e3,_0x5ba029,_0x5d6f2a){
0x1>_0x32ac4d&&(_0x5015c3['fillStyle']=_0x5d6f2a,_0x5015c3['globalAlpha']=0x1-_0x32ac4d,_0x5015c3['beginPath'](),_0x5015c3['moveTo'](_0x1a56f7,this['pos']['y']+_0x21b092),_0x5015c3['lineTo'](_0x4ebb01,this['pos']['y']+_0x4ea17c),_0x5015c3['lineTo'](_0x2880be,this['pos']['y']+_0x561853),_0x5015c3['lineTo'](_0x3816e3,this['pos']['y']+_0x5ba029),_0x5015c3['closePath'](),_0x5015c3['fill'](),_0x5015c3['globalAlpha']=0x1);

},'fog':function(_0x31d12d,_0x36a21d,_0x28f719,_0x3e814c,_0x55527a,_0x2c6c13,_0x2b5d31){
0x1>_0x2c6c13&&(_0x31d12d['globalAlpha']=0x1-_0x2c6c13,_0x31d12d['fillStyle']=_0x2b5d31,_0x31d12d['fillRect'](0x0,this['pos']['y']+_0x28f719,ig['system']['width'],_0x55527a),_0x31d12d['globalAlpha']=0x1);

},'increase':function(_0x5ec835,_0x5829c0,_0x37ce04){
for(_0x5ec835+=_0x5829c0;
_0x5ec835>=_0x37ce04;
)_0x5ec835-=_0x37ce04;
for(;
0x0>_0x5ec835;
)_0x5ec835+=_0x37ce04;
return _0x5ec835;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.tutorial-hand')['requires']('impact.entity')['defines'](function(){
EntityTutorialHand=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/ui/hand.png'),'handOffset':{
'x':0x0,'y':0x0
},'pointerOffset':{
'x':0x21,'y':0xe
},'maxOffsetHandSwipe':0x190,'zIndex':0xc,'alpha':0x0,'visible':!0x1,'step':0x0,'isSwipeLeft':!0x1,'lineProgress':0x0,'init':function(_0x11ffa3,_0x34f281,_0xb2b22){
this['parent'](_0x11ffa3,_0x34f281,_0xb2b22),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
});

},'show':function(_0x2cd53f){
this['step']=_0x2cd53f,this['alpha']=0x1;
switch(_0x2cd53f){
case 0x1:this['controlMoveLeft']();
break;
case 0x2:case 0x3:this['shakeTweenUpDown']();

}this['visible']=!0x0;

},'shakeTweenUpDown':function(){
var _0x1c0f69=this['tween']({
'handOffset':{
'y':0x14
}
},0.2,{

}),_0x516111=this['tween']({
'handOffset':{
'y':0x0
}
},0.2,{

})['chain'](_0x1c0f69);
_0x1c0f69['chain'](_0x516111)['start']();

},'shakeTweenLeftRight':function(){
var _0x1ed27d=this['tween']({
'handOffset':{
'x':0x0
}
},0.2,{

}),_0x34d528=this['tween']({
'handOffset':{
'x':0x14
}
},0.2,{

})['chain'](_0x1ed27d);
_0x1ed27d['chain'](_0x34d528)['start']();

},'controlMoveLeft':function(){
this['isSwipeLeft']=!0x0,this['handOffset']['x']=0x0;
var _0x2d606a=this['tween']({

},0x1,{
'onComplete':function(){
this['controlMoveRight']();

}['bind'](this)
}),_0x2d606a=this['tween']({
'alpha':0x0
},0.5,{

})['chain'](_0x2d606a),_0x2d606a=this['tween']({
'handOffset':{
'x':-this['maxOffsetHandSwipe']
}
},0x1,{

})['chain'](_0x2d606a);
this['tween']({
'alpha':0x1
},0.3,{

})['chain'](_0x2d606a)['start']();

},'controlMoveRight':function(){
this['isSwipeLeft']=!0x1,this['handOffset']['x']=0x0;
var _0x321d15=this['tween']({
'alpha':0x1
},0.3,{

}),_0x321d15=this['tween']({

},0x1,{
'onComplete':function(){
this['controlMoveLeft']();

}['bind'](this)
}),_0x321d15=this['tween']({
'alpha':0x0
},0.5,{

})['chain'](_0x321d15),_0x321d15=this['tween']({
'handOffset':{
'x':this['maxOffsetHandSwipe']
}
},0x1,{

})['chain'](_0x321d15),_0x321d15=this['tween']({
'alpha':0x1
},0.3,{

})['chain'](_0x321d15);
_0x321d15['start']();

},'hide':function(){
this['stopTweens'](),this['alpha']=0x1,this['visible']=!0x1,this['step']=0x0,this['handOffset']={
'x':0x0,'y':0x0
};

},'draw':function(){
if(this['visible']){
this['parent']();
var _0xec99cd,_0x18329d,_0x362b1c,_0xbde361=ig['system']['context'];
_0xec99cd=this['size']['x'],_0x18329d=this['size']['y'],_0x362b1c=ig['system']['width']/0x2,_0x18329d=ig['system']['height']/0x2-_0x18329d/0x2,_0x362b1c-=_0xec99cd/0x2,_0xbde361['save'](),_0xbde361['globalAlpha']=this['alpha'];
switch(this['step']){
case 0x1:_0xec99cd=this['isSwipeLeft']?-0xa:0x46;
var _0x154e7f=_0x362b1c+this['pointerOffset']['x']-this['pointerOffset']['y']+_0xec99cd,_0x1aa9c4=this['pointerOffset']['y'];
_0x362b1c+=this['handOffset']['x']+_0xec99cd,this['isSwipeLeft']?(_0xec99cd=_0x154e7f,_0x154e7f=_0x362b1c+this['pointerOffset']['x']-this['pointerOffset']['y'],_0xec99cd=_0xec99cd-_0x154e7f<0x2*_0x1aa9c4?0x2*_0x1aa9c4:_0xec99cd-_0x154e7f):_0xec99cd=_0x362b1c-_0x154e7f+this['pointerOffset']['x']+this['pointerOffset']['y']<0x2*_0x1aa9c4?0x2*_0x1aa9c4:_0x362b1c-_0x154e7f+this['pointerOffset']['x']+this['pointerOffset']['y'],_0xbde361['fillStyle']='rgba(255,255,255,0.4)',_0xbde361['roundRect'](_0x154e7f,_0x18329d,_0xec99cd,0x2*_0x1aa9c4,1.5*_0x1aa9c4,!0x0,!0x1);
break;
case 0x2:_0x18329d={
'lineWidth':0x6,'shadowColor':'#000','shadowBlur':0xa,'strokeStyle':'#fff'
},ig['drawRunLineRect'](_0xbde361,0x14,0x91,0xc8,0x64,0x32,0.3,this['lineProgress'],_0x18329d),this['lineProgress']+=0.01,_0x362b1c=0x96-_0xec99cd/0x2,_0x18329d=0xfa+this['handOffset']['y'];
break;
case 0x3:_0x18329d={
'lineWidth':0xa,'shadowColor':'#000','shadowBlur':0x14,'strokeStyle':'#fff'
},ig['drawRunLineRect'](_0xbde361,0x14,0xf,0x12c,0x6e,0x32,0.3,this['lineProgress'],_0x18329d),this['lineProgress']+=0.01,_0x362b1c=0x9b,_0x18329d=0x78+this['handOffset']['y'];
break;
default:return;

}_0xbde361['translate'](_0x362b1c,_0x18329d),_0xbde361['rotate'](0x0),this['image']['draw'](0x0,0x0),_0xbde361['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.hud')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.objects.tutorial-hand')['defines'](function(){
EntityHUD=ig['Entity']['extend']({
'livesIcon':new ig['Image']('media/graphics/sprites/ui/lives.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/coins-icon.png'),'zIndex':0x63,'bLayerSizeX':0x0,'bLayerAlpha':0x0,'tweenTextPos':{
'x':0x0,'y':0x0
},'tweenTextAlpha':{
'x':0x0,'y':0x0
},'tweenText':'','isTweenTextShown':!0x1,'notificationPanelSizeX':0x0,'notificationPanelSizeY':0x64,'notificationText':'','isNotifTextShown':!0x1,'notificationLifeTime':1.5,'state':null,'init':function(_0x3a8759,_0x208023,_0x397723){
this['parent'](_0x3a8759,_0x208023,_0x397723),ig['game']['hud']=this;

},'onResizeScreen':function(){
this['bLayerSizeX']=1.5*ig['system']['width'];

},'reload':function(_0x2f4527,_0xbb7e2){
ig['game']['entities']['push'](this),ig['game']['sortEntitiesDeferred'](),this['bLayerAlpha']=0x1,this['hideBLayer'](_0x2f4527,_0xbb7e2);

},'showTweenText':function(_0x2206f1,_0x2b439e,_0x381627,_0xaf5fe){
this['tweenText']=_0x2206f1,this['tweenTextPos']={
'x':_0x2b439e,'y':_0x381627
},_0x2206f1=this['tweenTextPos']['y']-0x14,this['tweenTextAlpha']=0x1,this['isTweenTextShown']=!0x0,_0x2b439e=this['tween']({
'tweenTextAlpha':0x0
},0.5,{
'onComplete':function(){
this['isTweenTextShown']=!0x1,_0xaf5fe&&_0xaf5fe();

}['bind'](this)
}),this['tween']({
'tweenTextPos':{
'y':_0x2206f1
}
},0.5,{

})['chain'](_0x2b439e)['start']();

},'showBLayer':function(_0x304258){
this['state']='blackLayer',this['tween']({
'bLayerAlpha':0x1
},0.3,{
'onComplete':function(){
_0x304258&&_0x304258();

}['bind'](this)
})['start']();

},'hideBLayer':function(_0x4be59e,_0xabb4b0){
this['state']='blackLayer';
var _0x2b2f13=this['tween']({
'bLayerAlpha':0x0
},0.3,{
'onComplete':function(){
this['state']=_0x4be59e,_0xabb4b0&&_0xabb4b0();

}['bind'](this)
});
this['tween']({

},0.3,{

})['chain'](_0x2b2f13)['start']();

},'showNotif':function(_0x9de2be){
this['notificationText']=_0x9de2be,_0x9de2be=Math['floor'](ig['system']['context']['measureText'](this['notificationText'])['width']),this['tween']({
'notificationPanelSizeX':0x168+_0x9de2be
},0.5,{
'onComplete':function(){
this['isNotifTextShown']=!0x0,this['hideNotif']();

}['bind'](this)
})['start']();

},'hideNotif':function(){
var _0x4dff5b=this['tween']({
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
})['start']()['chain'](_0x4dff5b);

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
var _0x3201cb;
_0x3201cb=ig['system']['height'];
var _0x578c95=ig['system']['context'];
_0x578c95['fillStyle']='#fff',_0x578c95['font']='60px\x20rajdhani',_0x578c95['textAlign']='left',_0x578c95['textBaseline']='middle',_0x578c95['globalAlpha']=this['tweenTextAlpha'],_0x578c95['fillText']('FPS\x20:\x20'+Math['round'](0x3e8/ ig['debug']['debugTickAvg']),0x14,_0x3201cb/0x2-0xc8),_0x578c95['globalAlpha']=0x1;

}
},'drawIcons':function(){
if('gameplay'==this['state']){
this['livesIcon']['draw'](0x1e,0x14),this['coinsIcon']['draw'](0x1e,0x14+this['livesIcon']['height']+0x14);
var _0x17698a=ig['system']['context'];
_0x17698a['fillStyle']='#fff',_0x17698a['font']='60px\x20rajdhani',_0x17698a['textAlign']='left',_0x17698a['textBaseline']='middle',_0x17698a['fillText'](ig['game']['manager']['currentLives'],0xf5,this['livesIcon']['height']/0x2+0x1c),_0x17698a['fillText'](ig['game']['manager']['coins'],0x69,1.5*this['livesIcon']['height']+0x28);

}
},'drawTweenText':function(){
if(this['isTweenTextShown']){
var _0x2de0f2=ig['system']['context'];
_0x2de0f2['fillStyle']='#fff',_0x2de0f2['font']='60px\x20rajdhani',_0x2de0f2['textAlign']='left',_0x2de0f2['textBaseline']='middle',_0x2de0f2['fillText'](this['tweenText'],this['tweenTextPos']['x'],this['tweenTextPos']['y']);

}
},'drawNotification':function(){
var _0x3a5670,_0x16cf6e,_0x25fe39,_0x52a7ae,_0x257233=ig['system']['context'];
_0x3a5670=this['notificationPanelSizeX'];
if(0x0!=_0x3a5670){
_0x16cf6e=this['notificationPanelSizeY'],_0x25fe39=ig['system']['width']/0x2,_0x52a7ae=ig['system']['height']/0x2-0x12c,_0x25fe39-=_0x3a5670/0x2;
var _0x530a1b=ig['hexToRgb']('#231f20'),_0x4df1af=_0x257233['createLinearGradient'](_0x25fe39,0x0,_0x25fe39+_0x3a5670,0x0);
_0x4df1af['addColorStop'](0x0,'rgba('+[_0x530a1b['r'],_0x530a1b['g'],_0x530a1b['b']]['join']()+',0)'),_0x4df1af['addColorStop'](0.4,'#231f20'),_0x4df1af['addColorStop'](0.6,'#231f20'),_0x4df1af['addColorStop'](0x1,'rgba('+[_0x530a1b['r'],_0x530a1b['g'],_0x530a1b['b']]['join']()+',0)'),_0x257233['fillStyle']=_0x4df1af,_0x257233['fillRect'](_0x25fe39,_0x52a7ae,_0x3a5670,_0x16cf6e),this['isNotifTextShown']&&(_0x257233['fillStyle']='white',_0x257233['font']='60px\x20rajdhani',_0x257233['textAlign']='center',_0x257233['textBaseline']='middle',_0x257233['fillText'](this['notificationText'],_0x25fe39+_0x3a5670/0x2,_0x52a7ae+_0x16cf6e/0x2+0x9));

}
},'drawBLayer':function(){
if('blackLayer'==this['state']){
var _0x376164,_0x5db2de,_0x5cec1d=ig['system']['context'];
_0x376164=ig['system']['width'],_0x5db2de=ig['system']['height'],_0x5cec1d['globalAlpha']=this['bLayerAlpha'],_0x5cec1d['fillStyle']='#000',_0x5cec1d['fillRect'](0x0,0x0,_0x376164,_0x5db2de),_0x5cec1d['globalAlpha']=0x1;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.home')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.popup.settings','game.entities.controller.road','game.entities.controller.hud','game.entities.buttons.button-more-games')['defines'](function(){
EntityHome=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'logo':new ig['Image']('media/graphics/sprites/ui/title.png'),'test':new ig['Image']('media/graphics/sprites/obstacles/block.png'),'zIndex':0x1,'buttons':[],'init':function(_0x2ac6f4,_0x2ddf56,_0x37d675){
this['parent'](_0x2ac6f4,_0x2ddf56,_0x37d675),this['initButtons'](),ig['game']['hud']?ig['game']['hud']['reload']('mainmenu'):ig['game']['spawnEntity'](EntityHUD,0x0,0x0,{

});

},'initButtons':function(){
var _0x5d8444=-0x78,_0x3690a8;
_SETTINGS['MoreGames']['Enabled']&&(_0x3690a8=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,_0x5d8444,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x258,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','textAlign':'right','imageColor':'#1f1d1c','text':_STRINGS['Game']['moregames'],'onHover':function(){
this['fontSize']=0x82,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x64,this['setScale'](0x1);

}
}),_0x5d8444-=0x1e+_0x3690a8['size']['y'],this['buttons']['push'](_0x3690a8)),_0x3690a8=ig['game']['spawnEntity'](EntityButtonText,0x0,_0x5d8444,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','textAlign':'right','imageColor':'#1f1d1c','onClick':this['onClickSettingsButton']['bind'](this),'text':_STRINGS['Game']['settings'],'onHover':function(){
this['fontSize']=0x82,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x64,this['setScale'](0x1);

}
}),this['buttons']['push'](_0x3690a8),_0x5d8444-=0x1e+_0x3690a8['size']['y'],_0x3690a8=ig['game']['spawnEntity'](EntityButtonText,0x0,_0x5d8444,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x12c,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','fontSize':0x82,'textAlign':'right','imageColor':'#1f1d1c','onClick':this['onClickPlay']['bind'](this),'text':_STRINGS['Game']['play'],'onHover':function(){
this['fontSize']=0x96,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x82,this['setScale'](0x1);

}
}),this['buttons']['push'](_0x3690a8);
for(_0x5d8444=0x0;
_0x5d8444<this['buttons']['length'];
_0x5d8444++)_0x3690a8=this['buttons'][_0x5d8444],0x0<=_0x5d8444-0x1&&_0x3690a8['linkWith'](this['buttons'][_0x5d8444-0x1]),_0x5d8444+0x1<this['buttons']['length']&&_0x3690a8['linkWith'](this['buttons'][_0x5d8444+0x1]);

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
for(var _0x5f1ca4=0x0;
_0x5f1ca4<this['buttons']['length'];
_0x5f1ca4++){
var _0x2c81ca=this['buttons'][_0x5f1ca4];
_0x2c81ca['disable']instanceof Function&&_0x2c81ca['disable']();

}
},'enableButtons':function(){
for(var _0x121f4c=0x0;
_0x121f4c<this['buttons']['length'];
_0x121f4c++){
var _0x1a9420=this['buttons'][_0x121f4c];
_0x1a9420['enable']instanceof Function&&_0x1a9420['enable']();

}
},'draw':function(){
this['parent'](),this['drawBackground'](),this['logo']['draw'](ig['system']['width']/0x2-this['logo']['width']/0x2,0xfa);

},'drawBackground':function(){
var _0x19cafe,_0x4b5a41,_0x4a301f,_0xcd403c;
_0xcd403c=0x1,ig['system']['width']>this['bg']['width']?_0xcd403c=ig['system']['width']/this['bg']['width']:ig['system']['height']>this['bg']['height']&&(_0xcd403c=ig['system']['height']/this['bg']['height']),_0x19cafe=this['bg']['width']*_0xcd403c,_0x4b5a41=this['bg']['height']*_0xcd403c,_0x4a301f=ig['system']['width']-_0x19cafe+(ig['system']['width']+0x190*_0xcd403c<_0x19cafe?0x190*_0xcd403c:0x0),1.1<ig['responsive']['scaleY']&&(_0x4a301f=-(0x226*_0xcd403c)),_0xcd403c=ig['system']['height']-_0x4b5a41+(ig['system']['height']+0xc8*_0xcd403c<_0x4b5a41?0xc8*_0xcd403c:0x0),ig['packer']?this['bg']['drawImage'](_0x4a301f,_0xcd403c,_0x19cafe,_0x4b5a41):ig['system']['context']['drawImage'](this['bg']['data'],_0x4a301f,_0xcd403c,_0x19cafe,_0x4b5a41);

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
'isActive':!0x1,'imgOn':new ig['Image']('media/graphics/sprites/ui/btn-sound-on.png'),'imgOff':new ig['Image']('media/graphics/sprites/ui/btn-sound-off.png'),'name':'audio','init':function(_0xeb39dd,_0x3c11b0,_0x19028d){
this['parent'](_0xeb39dd,_0x3c11b0,_0x19028d),this['isActive']=ig['game']['load'](this['name']),this['setImage'](this['isActive']?this['imgOn']:this['imgOff']);

},'onClick':function(){
(this['isActive']=!this['isActive'])?(ig['soundHandler']['unmuteAll'](!0x0),ig['game']['save'](this['name'],!0x0)):(ig['soundHandler']['muteAll'](!0x0),ig['game']['save'](this['name'],!0x1)),this['setImage'](this['isActive']?this['imgOn']:this['imgOff']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.car')['requires']('impact.entity')['defines'](function(){
EntityCar=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['B'],'image':null,'idleImage':new ig['Image']('media/graphics/sprites/car/center.png'),'turnLeftImage':new ig['Image']('media/graphics/sprites/car/turn-left.png'),'turnRightImage':new ig['Image']('media/graphics/sprites/car/turn-right.png'),'currentLanePosX':0x0,'switchLaneTime':0.5,'isSwitchingLane':!0x1,'targetLane':0x0,'switchLaneSpeed':0.0004,'zIndex':0x7,'scale':0x1,'offsetShake':{
'x':0x0,'y':0x0
},'switchlaneSFX':['skid1','skid2','skid3','skid4'],'debugger':!0x1,'init':function(_0x4b3520,_0x2f7e8c,_0x12e640){
this['parent'](_0x4b3520,_0x2f7e8c,_0x12e640),this['setState'](0x0),this['setAnchoredPosition'](0x0,-0x122,'bottom'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2+this['offsetShake']['x'],this['pos']['y']+=this['offsetShake']['y'];
if(!ig['game']['manager']['isPaused']&&!ig['game']['manager']['isGameOver']&&this['isSwitchingLane']){
var _0x12a44f;
this['targetLane']<this['currentLanePosX']?(this['currentLanePosX']-=ig['system']['tick']*ig['game']['manager']['speed']*this['switchLaneSpeed'],_0x12a44f=!0x0):(this['currentLanePosX']+=ig['system']['tick']*ig['game']['manager']['speed']*this['switchLaneSpeed'],_0x12a44f=!0x1),_0x12a44f&&this['currentLanePosX']<this['targetLane']||!_0x12a44f&&this['currentLanePosX']>this['targetLane']?(this['currentLanePosX']=this['targetLane'],this['isSwitchingLane']=!0x1,this['setState'](0x0)):this['currentLanePosX']=~~(0x64*this['currentLanePosX'])/0x64;

}
},'testTweenLaneX':function(){
var _0x33aad6=this['tween']({
'currentLanePosX':0x2
},0x5,{

}),_0x526069=this['tween']({
'currentLanePosX':-0x2
},0x5,{

});
_0x33aad6['chain'](_0x526069),_0x526069['chain'](_0x33aad6),_0x33aad6['start']();

},'startShake':function(_0x4e34ca){
this['offsetShake']=_0x4e34ca;

},'stopShake':function(){
this['offsetShake']={
'x':0x0,'y':0x0
};

},'paused':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'setState':function(_0x4c4ad6){
switch(_0x4c4ad6){
case 0x0:this['image']=this['idleImage'];
break;
case 0x1:this['image']=this['turnLeftImage'];
break;
case 0x2:this['image']=this['turnRightImage'];
break;
default:this['image']=this['idleImage'];

}this['size']['x']=this['image']['width']/0x2,this['size']['y']=this['image']['height']/0x2;

},'moveTo':function(_0x2dd5fa,_0x11cad7){
this['setState'](_0x11cad7),ig['game']['playSfx'](this['switchlaneSFX'][ig['randomInt'](0x0,this['switchlaneSFX']['length']-0x1)]),this['isSwitchingLane']=!0x0,this['targetLane']=_0x2dd5fa;

},'draw':function(){
this['parent'](),ig['system']['context']['save']();
var _0x503eeb=this['image']['width']*this['scale'],_0x6de52e=this['image']['height']*this['scale'],_0x16220f=ig['system']['width']/0x2-_0x503eeb/0x2,_0x11758a=this['pos']['y']-_0x6de52e/0x2,_0x56c0fb=0x1*_0x503eeb,_0x24fa54=ig['system']['width']/0x2-_0x56c0fb/0x2;
ig['system']['context']['setTransform'](0x1,0x0,0x0,-0x1,0x0,0x0),ig['system']['context']['shadowColor']='rgba(0,0,0,0.3)',ig['system']['context']['shadowOffsetY']=_0x11758a+1.6*_0x6de52e,this['image']==this['turnLeftImage']?ig['system']['context']['shadowOffsetX']=0.08*-_0x503eeb:this['image']==this['turnRightImage']&&(ig['system']['context']['shadowOffsetX']=0.08*+_0x503eeb),this['image']['drawImage'](_0x24fa54,0x0,_0x56c0fb,_0x6de52e),ig['system']['context']['resetTransform'](),ig['packer']?this['image']['drawImage'](_0x16220f,_0x11758a,_0x503eeb,_0x6de52e):ig['system']['context']['drawImage'](this['image']['data'],_0x16220f,_0x11758a,_0x503eeb,_0x6de52e),this['debugger']&&(ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale'])),ig['system']['context']['restore']();

},'check':function(_0x1ec26a){
!(_0x1ec26a instanceof EntityGameManager)&&_0x1ec26a['onHitCallback']instanceof Function&&(_0x1ec26a['onHitCallback'](_0x1ec26a,!0x0),_0x1ec26a['kill']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.road-item')['requires']('impact.entity')['defines'](function(){
EntityRoadItem=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'tag':'road-item','image':null,'zIndex':0x7,'offset':0x0,'offsetX':-0.5,'offsetY':-0x1,'scaleX':0x1,'scaleY':0x1,'costumScale':0.005,'sourceImagePos':{
'x':0x0,'y':0x0
},'currentLaneIndex':0x0,'spriteScale':0x1,'z':0x0,'segment':null,'frame':null,'onRoad':!0x1,'isActive':!0x0,'isMove':!0x0,'unmoveTick':0x0,'delayToRemove':0x2,'init':function(_0x53f496,_0x19ddea,_0x4b264b){
this['parent'](_0x53f496,_0x19ddea,_0x4b264b),this['image']&&(this['size']={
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
var _0xa5c7a2=0x0;
this['spawnChild'](EntityButtonText,0x0,_0xa5c7a2,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickResume']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['resume']
}),_0xa5c7a2+=0x78,this['spawnChild'](EntityButtonText,0x0,_0xa5c7a2,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickRetry']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['retry']
}),this['spawnChild'](EntityButtonText,0x0,_0xa5c7a2+0x78,{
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

},'showNotif':function(_0x14549b,_0x4bc1c1){
this['notificationText']=_0x14549b,this['tween']({
'notificationPanelSizeX':0x258
},0.5,{
'onComplete':function(){
this['isNotifTextShown']=!0x0,this['hideNotif'](_0x4bc1c1);

}['bind'](this)
})['start']();

},'hideNotif':function(_0x48bb88){
var _0x2c3fad=this['tween']({
'notificationPanelSizeX':0x0
},0.5,{
'onComplete':function(){
_0x48bb88&&_0x48bb88();

}['bind'](this)
});
this['tween']({

},0x1,{
'onComplete':function(){
this['isNotifTextShown']=!0x1;

}['bind'](this)
})['chain'](_0x2c3fad)['start']();

},'hide':function(){
this['isActive']=!0x1;
for(var _0x44b066=0x0;
_0x44b066<this['children']['length'];
_0x44b066++){
var _0x1a27c7=this['children'][_0x44b066];
_0x1a27c7['hide']instanceof Function&&_0x1a27c7['hide']();

}
},'draw':function(){
this['parent']();
var _0x4b06ad,_0x19e4de;
_0x4b06ad=ig['system']['width'],_0x19e4de=ig['system']['height'],_0x4b06ad/=0x2,_0x19e4de/=0x2;
var _0x3c1df5=ig['system']['context'],_0xed14a7=_STRINGS['Game']['reviveComment']+this['numChance'];
_0x3c1df5['save'](),0x1!=this['alpha']&&(_0x3c1df5['globalAlpha']=this['alpha']),this['isActive']&&(_0x3c1df5['fillStyle']='#000',_0x3c1df5['font']='60px\x20rajdhani',_0x3c1df5['textAlign']='center',_0x3c1df5['textBaseline']='middle',_0x3c1df5['fillText'](_0xed14a7,_0x4b06ad-0x3,_0x19e4de+0x3-0x64),_0x3c1df5['fillStyle']='#fff',_0x3c1df5['fillText'](_0xed14a7,_0x4b06ad,_0x19e4de-0x64)),this['drawNotification'](),_0x3c1df5['restore']();

},'drawTitle':function(){
this['isActive']&&this['parent']();

},'drawNotification':function(){
var _0x33f40e,_0x11f31f,_0x54d9e6,_0x17d3f1,_0x44b4c4=ig['system']['context'];
_0x33f40e=this['notificationPanelSizeX'];
if(0x0!=_0x33f40e){
_0x11f31f=this['notificationPanelSizeY'],_0x54d9e6=ig['system']['width']/0x2,_0x17d3f1=ig['system']['height']/0x2-_0x11f31f/0x2,_0x54d9e6-=_0x33f40e/0x2;
var _0x3089b8=ig['hexToRgb']('#231f20'),_0x10079c=_0x44b4c4['createLinearGradient'](_0x54d9e6,0x0,_0x54d9e6+_0x33f40e,0x0);
_0x10079c['addColorStop'](0x0,'rgba('+[_0x3089b8['r'],_0x3089b8['g'],_0x3089b8['b']]['join']()+',0)'),_0x10079c['addColorStop'](0.4,'#231f20'),_0x10079c['addColorStop'](0.6,'#231f20'),_0x10079c['addColorStop'](0x1,'rgba('+[_0x3089b8['r'],_0x3089b8['g'],_0x3089b8['b']]['join']()+',0)'),_0x44b4c4['fillStyle']=_0x10079c,_0x44b4c4['fillRect'](_0x54d9e6,_0x17d3f1,_0x33f40e,_0x11f31f),this['isNotifTextShown']&&(_0x44b4c4['fillStyle']='white',_0x44b4c4['font']='140px\x20rajdhani',_0x44b4c4['textAlign']='center',_0x44b4c4['textBaseline']='middle',_0x44b4c4['fillText'](this['notificationText'],_0x54d9e6+_0x33f40e/0x2,_0x17d3f1+_0x11f31f/0x2+0x9));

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

}catch(_0x39e4aa){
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
var _0x44e82a=this['pos']['x']+this['size']['x']-this['rvIcon']['width']-0x14;
y=this['pos']['y']+this['size']['y']/0x2-this['rvIcon']['height']/0x2,0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),this['rvIcon']['draw'](_0x44e82a,y),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.gameover')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupGameover=EntityPopup['extend']({
'titleText':_STRINGS['Game']['gameover'],'container':new ig['Image']('media/graphics/sprites/ui/container.png'),'containerScore':new ig['Image']('media/graphics/sprites/ui/container-score.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/gameover-coin.png'),'containerBestScore':new ig['Image']('media/graphics/sprites/ui/container-bestscore.png'),'score':0x0,'bestScore':-0x14,'coins':0x0,'bonusScorePosY':0x0,'bonusScoreAlpha':0x1,'bonusScore':0x0,'countSfx':'counting','isPlaySfx':!0x1,'initButtons':function(){
var _0x58f8d0=this['container']['height']/0x2+0x50;
this['spawnChild'](EntityButtonText,0x0,_0x58f8d0,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickRetry']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['retry']
}),this['spawnChild'](EntityButtonText,0x0,_0x58f8d0+0x78,{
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
var _0x1e63ee=this['score']+this['bonusScore'],_0x1193e8=!0x1;
_0x1e63ee>this['bestScore']&&(ig['game']['save']('best',_0x1e63ee),_0x1193e8=!0x0);
var _0x2e7169=this['tween']({
'bestScore':ig['game']['load']('best')
},0x1,{
'onComplete':function(){
this['stopSfx']();

}['bind'](this)
}),_0x57fedf=this['tween']({

},0.5,{
'onComplete':function(){
this['playSfx']();

}['bind'](this)
})['chain'](_0x2e7169),_0x1e63ee=this['tween']({
'score':_0x1e63ee,'coins':0x0
},1.5,{
'onComplete':function(){
_0x1193e8&&_0x57fedf['start'](),this['stopSfx']();

}['bind'](this)
}),_0x2e7169=this['tween']({
'bonusScoreAlpha':0x0
},0.5,{
'onComplete':function(){
this['playSfx']();

}['bind'](this)
})['chain'](_0x1e63ee),_0x2e7169=this['tween']({
'bonusScorePosY':0x0
},0.5,{

})['chain'](_0x2e7169);
0x0==this['bonusScore']?_0x1e63ee['start']():(this['isTweenBonusScore']=!0x0,_0x2e7169['start']());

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
var _0x1c4558,_0x211185,_0x256be7;
_0x1c4558=ig['system']['width'],_0x211185=ig['system']['height'],_0x1c4558/=0x2,_0x211185/=0x2;
var _0x2b2de3=ig['system']['context'];
_0x2b2de3['save'](),0x1!=this['alpha']&&(_0x2b2de3['globalAlpha']=this['alpha']),_0x256be7=_0x2b2de3['createRadialGradient'](_0x1c4558,_0x211185,0xc8,_0x1c4558,_0x211185,0x2bc),_0x256be7['addColorStop'](0x0,ig['hexToRgb']('#7e7e7e',0.7)['stringVer']()),_0x256be7['addColorStop'](0.5,ig['hexToRgb']('#424242',0.7)['stringVer']()),_0x256be7['addColorStop'](0x1,ig['hexToRgb']('#141414',0.7)['stringVer']()),_0x2b2de3['fillStyle']=_0x256be7,_0x2b2de3['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x256be7=_0x211185-this['container']['height']/0x2,_0x2b2de3['fillStyle']='#fff',_0x2b2de3['font']='60px\x20rajdhani',_0x2b2de3['textAlign']='center',_0x2b2de3['textBaseline']='middle',this['container']['draw'](_0x1c4558-this['container']['width']/0x2,_0x256be7),_0x256be7+=0x46,_0x2b2de3['fillText'](_STRINGS['Game']['Score'],_0x1c4558,_0x256be7-0x1e),this['containerScore']['draw'](_0x1c4558-this['containerScore']['width']/0x2,_0x256be7),_0x2b2de3['font']='100px\x20rajdhani',_0x2b2de3['fillText'](Math['floor'](this['score']),_0x1c4558,_0x256be7+this['containerScore']['height']/0x2+0x5),_0x256be7+=0xb4,_0x2b2de3['font']='40px\x20rajdhani',_0x2b2de3['fillText'](_STRINGS['Game']['bestscore'],_0x1c4558,_0x256be7-0x1e),this['containerBestScore']['draw'](_0x1c4558-this['containerBestScore']['width']/0x2,_0x256be7),_0x2b2de3['font']='70px\x20rajdhani',_0x2b2de3['fillText'](Math['floor'](this['bestScore']),_0x1c4558,_0x256be7+this['containerBestScore']['height']/0x2+0x5),_0x256be7+=this['containerBestScore']['height']+0x14,this['coinsIcon']['draw'](_0x1c4558-this['coinsIcon']['width']/0x2-0x28,_0x256be7),_0x2b2de3['font']='60px\x20rajdhani',_0x2b2de3['textAlign']='left',_0x2b2de3['fillText'](Math['floor'](this['coins']),_0x1c4558+0x14,_0x256be7+this['coinsIcon']['height']/0x2+0x5),this['isTweenBonusScore']&&(_0x2b2de3['globalAlpha']=this['bonusScoreAlpha'],0x0==this['bonusScoreAlpha']&&(this['isTweenBonusScore']=!0x1),_0x2b2de3['fillText']('+\x20'+this['bonusScore'],_0x1c4558+0xc8,_0x211185-this['bonusScorePosY']),_0x2b2de3['globalAlpha']=0x1),_0x256be7=_0x211185-this['container']['height']/0x2-0x64,_0x2b2de3['fillStyle']='#000',_0x2b2de3['font']='120px\x20rajdhani',_0x2b2de3['textAlign']='center',_0x2b2de3['fillText'](this['titleText'],_0x1c4558-0x3,_0x256be7-0x3),_0x2b2de3['fillStyle']='#fff',_0x2b2de3['fillText'](this['titleText'],_0x1c4558,_0x256be7),_0x2b2de3['restore']();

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
},'init':function(_0x165cfd,_0x35fb42,_0x3aa7f6){
this['parent'](_0x165cfd,_0x35fb42,_0x3aa7f6),this['initButtons'](),ig['game']['tutorialManager']=this,this['hand']=ig['game']['spawnEntity'](EntityTutorialHand,0x0,0x0),this['nextStep'](!0x0);

},'onResizeScreen':function(){
this['isCommentPanelShow']&&(this['commentPanelSize']['x']=ig['system']['width']);

},'nextStep':function(_0x11a27d){
this['step']=Math['floor'](this['step']),_0x11a27d?this['step']+=0.5:this['step']++,this['showCommentPanel'](),this['hand']['hide']();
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
for(var _0x478ee4=0x0;
_0x478ee4<this['buttons']['length'];
_0x478ee4++){
var _0x3c9e9c=this['buttons'][_0x478ee4];
_0x3c9e9c['disable']instanceof Function&&_0x3c9e9c['disable']();

}
},'enableButtons':function(){
for(var _0x262d62=0x0;
_0x262d62<this['buttons']['length'];
_0x262d62++){
var _0x347714=this['buttons'][_0x262d62];
_0x347714['enable']instanceof Function&&_0x347714['enable']();

}
},'showCommentPanel':function(_0x277b2d){
this['isCommentPanelShow']=!0x0,this['tween']({
'commentPanelSize':{
'x':ig['system']['width']
}
},0.5,{
'onComplete':function(){
this['isCommentTextShow']=!0x0,_0x277b2d&&_0x277b2d();

}['bind'](this)
})['start']();

},'hideCommentPanel':function(_0x23caed){
this['isCommentTextShow']=!0x1,this['tween']({
'commentPanelSize':{
'x':0x0
}
},0.5,{
'onComplete':function(){
this['isCommentPanelShow']=!0x1,_0x23caed&&_0x23caed();

}['bind'](this)
})['start']();

},'setState':function(_0x270fd6,_0x4dcd98){
this['state'][_0x270fd6]!=_0x4dcd98&&(this['state'][_0x270fd6]=_0x4dcd98,this['checkState'](_0x270fd6));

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
var _0x14bdfd,_0x4af212,_0x3ccc2f,_0x573f97,_0x3244a2=ig['system']['context'];
_0x14bdfd=this['commentPanelSize']['y'],fontSize=0x3c,spaceY=-0x7,_0x3ccc2f=ig['system']['width']/0x2,_0x4af212=ig['system']['height']-_0x14bdfd,_0x4af212+=_0x14bdfd/0x2,_0x3244a2['save'](),_0x14bdfd=this['commentText']['split']('\x0a'),_0x4af212-=(_0x14bdfd['length']-0x1)*((fontSize+spaceY)/0x2),_0x3244a2['fillStyle']='white',_0x3244a2['font']=fontSize+'px\x20rajdhani',_0x3244a2['textAlign']='center',_0x3244a2['textBaseline']='middle';
for(var _0x61fd66=0x0;
_0x61fd66<_0x14bdfd['length'];
_0x61fd66++)_0x573f97=_0x14bdfd[_0x61fd66],_0x3244a2['fillText'](_0x573f97,_0x3ccc2f,_0x4af212),_0x4af212+=fontSize+spaceY;
_0x3244a2['restore']();

}
},'drawTitle':function(){
var _0x62f3c0,_0xeb9660;
_0x62f3c0=ig['system']['width']/0x2,_0xeb9660=ig['system']['width']>ig['system']['height']?0x1e:0xa5;
var _0x198277=ig['system']['context'];
_0x198277['save']();
var _0x20a6c2=ig['hexToRgb']('#231f20'),_0x457d6c=_0x198277['createLinearGradient'](_0x62f3c0-0x12c,0x0,_0x62f3c0+0x12c,0x0);
_0x457d6c['addColorStop'](0x0,'rgba('+[_0x20a6c2['r'],_0x20a6c2['g'],_0x20a6c2['b']]['join']()+',0)'),_0x457d6c['addColorStop'](0.4,'#231f20'),_0x457d6c['addColorStop'](0.6,'#231f20'),_0x457d6c['addColorStop'](0x1,'rgba('+[_0x20a6c2['r'],_0x20a6c2['g'],_0x20a6c2['b']]['join']()+',0)'),_0x198277['fillStyle']=_0x457d6c,_0x198277['fillRect'](_0x62f3c0-0x12c,_0xeb9660,0x258,0x78),_0x198277['fillStyle']='white',_0x198277['font']='100px\x20rajdhani',_0x198277['textAlign']='center',_0x198277['textBaseline']='middle',_0x198277['fillText'](this['titleTutorial'],_0x62f3c0,_0xeb9660+0x3c+0x9),_0x198277['restore']();

},'drawCommentPanel':function(){
if(this['isCommentPanelShow']){
var _0x469e88,_0x5f597e,_0x11d5e0,_0x40f33f,_0x5d3ee6=ig['system']['context'];
_0x469e88=this['commentPanelSize']['x'],_0x5f597e=this['commentPanelSize']['y'],_0x11d5e0=ig['system']['width']/0x2,_0x40f33f=ig['system']['height']-_0x5f597e,_0x11d5e0-=_0x469e88/0x2,_0x5d3ee6['save']();
var _0x2250b3=ig['hexToRgb']('#000'),_0x1100ea=_0x5d3ee6['createLinearGradient'](0x0,0x0,ig['system']['width'],0x0);
_0x1100ea['addColorStop'](0x0,'rgba('+[_0x2250b3['r'],_0x2250b3['g'],_0x2250b3['b']]['join']()+',0)'),_0x1100ea['addColorStop'](0.4,'#000'),_0x1100ea['addColorStop'](0.6,'#000'),_0x1100ea['addColorStop'](0x1,'rgba('+[_0x2250b3['r'],_0x2250b3['g'],_0x2250b3['b']]['join']()+',0)'),_0x5d3ee6['fillStyle']=_0x1100ea,_0x5d3ee6['fillRect'](_0x11d5e0,_0x40f33f,_0x469e88,_0x5f597e),_0x5d3ee6['restore'](),this['drawCommentText']();

}
},'isHandSwipeControlLeft':!0x1,'drawHandControl':function(){
if(0x1==this['step']){
var _0x189d0d,_0x3bc8f7,_0x51d168,_0x2a649d=ig['system']['context'];
_0x189d0d=this['hand']['width'],_0x3bc8f7=this['hand']['height'],_0x51d168=ig['system']['width']/0x2,_0x3bc8f7=ig['system']['height']/0x2-_0x3bc8f7/0x2,_0x189d0d=_0x51d168-_0x189d0d/0x2,_0x2a649d['save'](),_0x189d0d=_0x189d0d+(this['isHandSwipeControlLeft']?-0x28:0x14)+this['handOffset']['x'],_0x51d168=_0x189d0d+0x21;
var _0x2d433f=_0x3bc8f7+0xe;
_0x2a649d['fillStyle']='#fff',_0x2a649d['beginPath'](),_0x2a649d['arc'](_0x51d168,_0x2d433f,0xd,0x0,0x2*Math['PI']),this['hand']['draw'](_0x189d0d,_0x3bc8f7),_0x2a649d['restore'](),this['handOffset']['x']=this['isHandSwipeControlLeft']?this['handOffset']['x']-0x5:this['handOffset']['x']+0x5,0x12c<this['handOffset']['x']?(this['isHandSwipeControlLeft']=!0x0,this['handOffset']['x']=0x0):-0x12c>this['handOffset']['x']&&(this['isHandSwipeControlLeft']=!0x1,this['handOffset']['x']=0x0);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.gameplay')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-sound','game.entities.buttons.button-text','game.entities.objects.car','game.entities.objects.road-item','game.entities.popup.paused','game.entities.popup.revive','game.entities.popup.gameover','game.entities.controller.tutorial','game.entities.controller.road')['defines'](function(){
EntityGameManager=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['BOTH'],'bg':new ig['Image']('media/graphics/backgrounds/game.png'),'livesIcon':new ig['Image']('media/graphics/sprites/ui/lives.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/coins-icon.png'),'btnPauseImg':new ig['Image']('media/graphics/sprites/ui/btn-pause.png'),'currentLaneIndex':0x1,'mouseSwipePosX':null,'initMouseSwipeSensitivity':0xc8,'mouseSwipeSensitivity':0x0,'normalSpeed':0x1388,'limitSpeed':0x1f40,'objectDistance':0x28,'lives':0x3,'currentLives':0x0,'numRevive':_SETTINGS['RewardedVideo']['limit'],'coins':0x0,'numBush':0x0,'numWheel':0x0,'isPaused':!0x1,'unReady':!0x1,'isGameOver':!0x1,'isGamePlay':!0x1,'gametimer':new ig['Timer'](),'shakeDelay':0.3,'toNormalSpeedDelay':0x3,'coinMultiply':0x64,'score':0x0,'offsetShake':{
'x':0x0,'y':0x0
},'buttons':[],'isStartingSFX':!0x1,'startSfx':'startengine','carloopSfx':'engineloop','sfxLoopType':'none','isSfxLoopPlay':!0x1,'init':function(_0x1d1922,_0x45f149,_0x25794d){
this['parent'](_0x1d1922,_0x45f149,_0x25794d),ig['game']['manager']=this,this['initButton'](),this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{

}),this['car']=ig['game']['spawnEntity'](EntityCar,0x0,0x0,{
'road':this['road']
}),this['onResizeScreen'](),this['stopSfxLoop'](),ig['getSound'](this['carloopSfx'])['loop'](!0x0),this['speed']=0.01*this['normalSpeed'],ig['game']['hud']['reload']('gameplay',function(){
this['startRunEffect'](this['start']['bind'](this));

}['bind'](this));

},'initButton':function(){
var _0x242892=ig['game']['spawnEntity'](EntityButton,-0x14,0x14,{
'zIndex':this['zIndex']+0x1,'anchor':'top-right','align':'top-right','image':this['btnPauseImg'],'scale':{
'x':1.5,'y':1.5
},'onClick':this['onClickPause']['bind'](this)
});
this['buttons']['push'](_0x242892),_0x242892=ig['game']['spawnEntity'](EntityButtonSound,-0x64,0x14,{
'zIndex':this['zIndex']+0x1,'anchor':'top-right','align':'top-right','scale':{
'x':1.5,'y':1.5
}
}),this['buttons']['push'](_0x242892);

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
for(var _0x4db1b7=0x0;
_0x4db1b7<this['buttons']['length'];
_0x4db1b7++){
var _0x514e6f=this['buttons'][_0x4db1b7];
_0x514e6f['disable']instanceof Function&&_0x514e6f['disable']();

}
},'enableButtons':function(){
for(var _0x42b6bb=0x0;
_0x42b6bb<this['buttons']['length'];
_0x42b6bb++){
var _0x591b68=this['buttons'][_0x42b6bb];
_0x591b68['enable']instanceof Function&&_0x591b68['enable']();

}
},'getScore':function(){
return(this['score']/0x3e8)['toFixed'](0x2);

},'updateSound':function(){
this['isSfxLoopPlay']&&(ig['getSound'](this['startSfx'])['_sounds'][0x0]['_ended']&&this['isStartingSFX']?this['playSfxLoop'](this['carloopSfx']):ig['getSound'](this['carloopSfx'])['_sounds'][0x0]['_ended']&&!this['isStartingSFX']&&console['log']('Ended'));

},'playSfxLoop':function(_0x7c8eca){
ig['game']['playSfx'](_0x7c8eca),this['sfxLoopType']=_0x7c8eca,this['isStartingSFX']=_0x7c8eca==this['startSfx'],this['isSfxLoopPlay']=!0x0;

},'pauseSfxLoop':function(){
this['isSfxLoopPlay']&&ig['getSound'](this['sfxLoopType'])['pause']();

},'resumeSfxLoop':function(){
this['isSfxLoopPlay']&&ig['getSound'](this['sfxLoopType'])['play']();

},'stopSfxLoop':function(){
ig['getSound'](this['startSfx'])['stop'](),ig['getSound'](this['carloopSfx'])['stop'](),this['isSfxLoopPlay']=!0x1;

},'spawnObstacleTimer':0x0,'spawnObstacleDelay':0.8,'spawnCollectableTimer':0x0,'spawnCollectableDelay':0x2,'updateSpawnTimer':function(){
var _0x57eb90=Math['floor'](this['score']/0x3e8),_0x57eb90=0x0<_0x57eb90?Math['floor'](_0x57eb90/0x64):0x0;
this['spawnObstacleTimer']+=ig['system']['tick']*(this['speed']/0x2710),this['spawnCollectableTimer']+=ig['system']['tick']*(this['speed']/0x2710),this['spawnObstacleTimer']>this['spawnObstacleDelay']&&(this['spawnObstacles'](),this['spawnObstacleTimer']=0x0,this['spawnObstacleDelay']=0.8-_0x57eb90/0xa,0.5>this['spawnObstacleDelay']&&(this['spawnObstacleDelay']=0.5)),this['spawnCollectableTimer']>this['spawnCollectableDelay']&&(this['spawnCollectables'](),this['spawnCollectableTimer']=0x0,this['spawnCollectableDelay']=0x2-_0x57eb90/0xa,0x1>this['spawnCollectableDelay']&&(this['spawnCollectableDelay']=0x1));

},'spawnObstacles':function(){
if(this['road']){
for(var _0x354f1e=0x0;
0x3>_0x354f1e;
_0x354f1e++){
var _0x4edd89=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']-_0x354f1e)),_0x14edfd=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+_0x354f1e));
if(0x0!=_0x4edd89['items']['length']||0x0!=_0x14edfd['items']['length'])return;

}var _0x354f1e=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*this['objectDistance']),_0x4edd89=[0x0,0x1,0x2],_0x487f17=_0x4edd89[ig['random'](0x0,_0x4edd89['length']-0x1)];
_0x4edd89['splice'](_0x487f17,0x1);
var _0x286533=this['road']['lanesPosX'][_0x487f17],_0x14edfd=_0x354f1e['index']*this['road']['segmentLength'],_0x487f17=ig['game']['spawnEntity'](EntityObstacle,-0x3e8,-0x3e8,{
'segment':_0x354f1e,'currentLaneIndex':_0x487f17,'offset':_0x286533,'z':_0x14edfd,'onHitCallback':this['onHitCallback']['bind'](this)
});
_0x354f1e['items']['push'](_0x487f17),_0x487f17=~~(this['score']/0x3e8),_0x487f17=(0.5<_0x487f17/0x3e8?0.51:_0x487f17/0x3e8)+0.2,Math['random']()>_0x487f17||(_0x487f17=_0x4edd89[ig['random'](0x0,_0x4edd89['length']-0x1)],_0x286533=this['road']['lanesPosX'][_0x487f17],_0x487f17=ig['game']['spawnEntity'](EntityObstacle,-0x3e8,-0x3e8,{
'segment':_0x354f1e,'currentLaneIndex':_0x487f17,'offset':_0x286533,'z':_0x14edfd,'onHitCallback':this['onHitCallback']['bind'](this)
}),_0x354f1e['items']['push'](_0x487f17));

}
},'spawnCollectables':function(){
if(this['road']){
var _0xfdc6d5=ig['randomInt'](0x2,0x3);
this['tutorial']&&(_0xfdc6d5=0x1);
for(var _0x35e985=-0x2;
_0x35e985<0x3*_0xfdc6d5;
_0x35e985++){
var _0x297f33=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+_0x35e985));
if(0x0!=_0x297f33['items']['length'])return;

}for(var _0x297f33=[0x0,0x1,0x2],_0x35e985=_0x297f33[ig['random'](0x0,_0x297f33['length']-0x1)],_0x5c5636=this['road']['lanesPosX'][_0x35e985],_0x13c5be=0x0;
_0x13c5be<_0xfdc6d5;
_0x13c5be++){
var _0x297f33=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+0x3*_0x13c5be)),_0x47d431=ig['game']['spawnEntity'](EntityCollectable,-0x3e8,-0x3e8,{
'currentLaneIndex':_0x35e985,'offset':_0x5c5636,'z':_0x297f33['index']*this['road']['segmentLength'],'segment':_0x297f33,'onHitCallback':this['onHitCallback']['bind'](this)
});
_0x297f33['items']['push'](_0x47d431);

}
}
},'clicked':function(){
if(!this['car']['isSwitchingLane']&&!this['isPaused']&&!this['isGameOver']){
var _0x15d265=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'];
null==this['mouseSwipePosX']&&(this['mouseSwipePosX']=_0x15d265);

}
},'clicking':function(){
if(null!=this['mouseSwipePosX']){
var _0x4ed04a=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'];
_0x4ed04a>this['mouseSwipePosX']+this['mouseSwipeSensitivity']?this['moveRight']():_0x4ed04a<this['mouseSwipePosX']-this['mouseSwipeSensitivity']&&this['moveLeft']();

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
var _0x18e39c=Math['floor'](this['score']/0x3e8);
0x64<=_0x18e39c&&0x0==_0x18e39c%0x64&&0x0>this['updaterSpeedCD']&&(this['speed']=this['normalSpeed']+=0x2bc,this['updaterSpeedCD']=0x3,ig['game']['hud']['showNotif'](_STRINGS['Game']['speedup'])),0x0>this['updaterSpeedCD']||(this['updaterSpeedCD']-=ig['system']['tick']);

}
}
},'onHitByObstacle':function(){
this['currentLives']--,0x0==this['currentLives']?0x0<this['numRevive']?(this['numRevive']--,this['startHitEffect'](this['showRevivePopup']['bind'](this))):this['startHitEffect'](this['gameover']['bind'](this)):this['startHitEffect'](this['startRunEffect']['bind'](this)),this['unReady']=!0x0;

},'onHitByCollectable':function(){
this['coins']++;

},'startHitEffect':function(_0x2c9744){
this['stopSfxLoop'](),this['speed']=0.1*this['normalSpeed'],this['stopTweens'](),this['tween']({

},this['shakeDelay'],{
'onUpdate':function(){
var _0xebaf7f={
'x':ig['randomInt'](0xa,0x14),'y':ig['randomInt'](0xa,0x14)
};
this['offsetShake']={
'x':_0xebaf7f['x']/0xa,'y':_0xebaf7f['y']/0xa
},this['road']['startShake'](_0xebaf7f),this['car']['startShake'](_0xebaf7f);

}['bind'](this),'onComplete':function(){
this['offsetShake']={
'x':0x0,'y':0x0
},this['unReady']&&(this['unReady']=!0x1),this['road']['stopShake'](),this['car']['stopShake'](),_0x2c9744&&_0x2c9744();

}['bind'](this)
})['start']();

},'startRunEffect':function(_0x28eb6e){
this['playSfxLoop'](this['startSfx']),this['stopTweens'](),this['tween']({
'speed':this['normalSpeed']
},this['toNormalSpeedDelay'],{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':function(){
this['speed']=this['normalSpeed'],_0x28eb6e&&_0x28eb6e();

}['bind'](this)
})['start']();

},'onHitCallback':function(_0x21886c,_0x5701bf){
var _0x2f9996=this['road']['findSegment'](_0x21886c['z']);
void 0x0!=_0x2f9996&&(_0x2f9996['items']['splice'](_0x2f9996['items']['indexOf'](_0x21886c),0x1),'obstacle'==_0x21886c['tag']?_0x5701bf?(ig['game']['playSfx']('bump'),this['unReady']||(this['onHitByObstacle'](),this['tutorial']&&this['tutorial']['hitByObstacleSection']())):this['tutorial']&&this['tutorial']['setState']('obstacle',!0x0):'collectable'==_0x21886c['tag']&&(_0x5701bf?(ig['game']['playSfx']('coin'),this['onHitByCollectable'](),this['tutorial']&&this['tutorial']['setState']('collectable',!0x0)):this['tutorial']&&this['spawnCollectables']()));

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
},null==this['mouseSwipePosX'],this['mouseSwipeSensitivity']=this['initMouseSwipeSensitivity']*(ig['responsive']['originalWidth']/ ig['system']['width']),this['road']['renderRoad'](this['car']['currentLanePosX']);

},'updateItemPos':function(){
var _0x9b8e25=ig['responsive']['toAnchor'](0x0,0x0,'middle-center');
Math['min'](Math['min'](ig['system']['width']/0x21c,ig['system']['height']/0x3c0),Math['min'](ig['system']['width']/0x3c0,ig['system']['height']/0x21c)),_0x9b8e25=_0x9b8e25['y']+0.5*ig['responsive']['originalHeight']-(this['road']['size']['y']+0xc8),_0x9b8e25=0xc8>=_0x9b8e25?0xc8:_0x9b8e25,this['road']['setAnchoredPosition'](0.5*-this['road']['size']['x'],-this['road']['size']['y']-_0x9b8e25,'bottom-center'),this['road']['scanEndView']=0x0,this['car']['scale']=0x1<_0x9b8e25/0xc8?0x1+(_0x9b8e25-0xc8)/this['car']['image']['width']:0x1;

},'draw':function(){
this['parent'](),this['road']['renderRoad'](this['car']['currentLanePosX']),this['drawScore']();

},'drawBackground':function(_0x1ceaa8){
var _0x474b6c,_0x57c57c=0x0,_0x1b8fae=_0x1ceaa8?_0x1ceaa8:ig['system']['context'];
_0x1b8fae['save']();
var _0x276777=ig['system']['width']/this['bg']['width'];
_0x1ceaa8=this['bg']['width']*_0x276777,_0x474b6c=this['bg']['height']*_0x276777,ig['system']['height']>ig['system']['width']&&this['bg']['height']*_0x276777-0x64<this['road']['endViewPosY']?(_0x474b6c=this['road']['endViewPosY']+0x64,_0x276777=_0x474b6c/this['bg']['height'],_0x1ceaa8=this['bg']['width']*_0x276777):_0x474b6c/0x2>this['road']['endViewPosY']&&(_0x57c57c=this['road']['endViewPosY']-_0x474b6c/0x2),this['bg']['drawImageCtx'](_0x1b8fae,0x0,0x0,this['bg']['width'],this['bg']['height'],ig['system']['width']/0x2-_0x1ceaa8/0x2+this['offsetShake']['x'],_0x57c57c+this['offsetShake']['y'],_0x1ceaa8,_0x474b6c),_0x1b8fae['restore']();

},'drawScore':function(){
if(!this['tutorial']){
var _0x21b9bd;
_0x21b9bd=ig['system']['width']/0x2;
var _0x28d3f6=ig['system']['context'];
_0x28d3f6['save']();
var _0x35e950=ig['hexToRgb']('#231f20'),_0xc62db0=_0x28d3f6['createLinearGradient'](_0x21b9bd-0xc8,0x0,_0x21b9bd+0xc8,0x0);
_0xc62db0['addColorStop'](0x0,'rgba('+[_0x35e950['r'],_0x35e950['g'],_0x35e950['b']]['join']()+',0)'),_0xc62db0['addColorStop'](0.4,'#231f20'),_0xc62db0['addColorStop'](0.6,'#231f20'),_0xc62db0['addColorStop'](0x1,'rgba('+[_0x35e950['r'],_0x35e950['g'],_0x35e950['b']]['join']()+',0)'),_0x28d3f6['fillStyle']=_0xc62db0,_0x28d3f6['fillRect'](_0x21b9bd-0xc8,0x1e,0x190,0x78),_0x28d3f6['fillStyle']='white',_0x28d3f6['font']='120px\x20rajdhani',_0x28d3f6['textAlign']='center',_0x28d3f6['textBaseline']='middle',_0x35e950=this['getScore']()['split']('.'),_0x28d3f6['fillText'](_0x35e950[0x0]+'.',_0x21b9bd,0x63),_0x21b9bd+=_0x28d3f6['measureText'](_0x35e950[0x0])['width']/0x2,_0x28d3f6['font']='60px\x20rajdhani',_0x28d3f6['textAlign']='left',_0x28d3f6['fillText'](_0x35e950[0x1],_0x21b9bd+0xf,0x6f),_0x28d3f6['restore']();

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
'name':'MJS-Countryside-Drive','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['loadAudio'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'tutorial':!![],'audio':!![],'sound':!![],'music':!![],'level':0x1,'coins':0x0,'score':0x0,'best':0x0
};

},'loadAudio':function(){
!this['sessionData']['sound']&&ig['soundHandler']['sfxPlayer']['mute'](),!this['sessionData']['music']&&ig['soundHandler']['bgmPlayer']['mute'](),!this['sessionData']['audio']&&ig['soundHandler']['muteAll']();

},'playSfx':function(_0x3114ab){
ig['soundHandler']['sfxPlayer']['play'](_0x3114ab);

},'stopSfx':function(_0x279df6){
ig['soundHandler']['sfxPlayer']['stop'](_0x279df6);

},'onResizeScreen':function(){
for(var _0x192697=0x0;
_0x192697<this['entities']['length'];
_0x192697++){
this['entities'][_0x192697]['onResizeScreen']instanceof Function&&this['entities'][_0x192697]['onResizeScreen']();

}
},'setupInput':function(){
ig['input']['bind'](ig['KEY']['A'],'LEFT'),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'LEFT'),ig['input']['bind'](ig['KEY']['D'],'RIGHT'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'RIGHT');

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3500ab=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x3500ab,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x3500ab);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x5ba3ad){
console['log'](_0x5ba3ad);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]):this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x34cdb1){
console['log'](_0x34cdb1),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'showOverlay':function(_0x1102d4){
for(i=0x0;
i<_0x1102d4['length'];
i++){
if($('#'+_0x1102d4[i]))$('#'+_0x1102d4[i])['show']();
if(document['getElementById'](_0x1102d4[i]))document['getElementById'](_0x1102d4[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x54ad51){
for(i=0x0;
i<_0x54ad51['length'];
i++){
if($('#'+_0x54ad51[i]))$('#'+_0x54ad51[i])['hide']();
if(document['getElementById'](_0x54ad51[i]))document['getElementById'](_0x54ad51[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':1.2,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x545b66=0x0;
_0x545b66<this['entities']['length'];
_0x545b66++){
this['entities'][_0x545b66]['ignorePause']&&this['entities'][_0x545b66]['update']();

}
},'checkWhilePaused':function(){
var _0x4d22eb={

};
for(var _0x4650ad=0x0;
_0x4650ad<this['entities']['length'];
_0x4650ad++){
var _0x2f6ef7=this['entities'][_0x4650ad];
if(_0x2f6ef7['ignorePause']){
if(_0x2f6ef7['type']==ig['Entity']['TYPE']['NONE']&&_0x2f6ef7['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2f6ef7['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x35310d={

},_0x112db1=Math['floor'](_0x2f6ef7['pos']['x']/this['cellSize']),_0x58d77c=Math['floor'](_0x2f6ef7['pos']['y']/this['cellSize']),_0x227f86=Math['floor']((_0x2f6ef7['pos']['x']+_0x2f6ef7['size']['x'])/this['cellSize'])+0x1,_0x12314b=Math['floor']((_0x2f6ef7['pos']['y']+_0x2f6ef7['size']['y'])/this['cellSize'])+0x1;
for(var _0x1f52b5=_0x112db1;
_0x1f52b5<_0x227f86;
_0x1f52b5++){
for(var _0x1f7e19=_0x58d77c;
_0x1f7e19<_0x12314b;
_0x1f7e19++){
if(!_0x4d22eb[_0x1f52b5])_0x4d22eb[_0x1f52b5]={

},_0x4d22eb[_0x1f52b5][_0x1f7e19]=[_0x2f6ef7];
else{
if(!_0x4d22eb[_0x1f52b5][_0x1f7e19])_0x4d22eb[_0x1f52b5][_0x1f7e19]=[_0x2f6ef7];
else{
var _0x67c33=_0x4d22eb[_0x1f52b5][_0x1f7e19];
for(var _0x82f199=0x0;
_0x82f199<_0x67c33['length'];
_0x82f199++){
_0x2f6ef7['touches'](_0x67c33[_0x82f199])&&!_0x35310d[_0x67c33[_0x82f199]['id']]&&(_0x35310d[_0x67c33[_0x82f199]['id']]=!![],ig['Entity']['checkPair'](_0x2f6ef7,_0x67c33[_0x82f199]));

}_0x67c33['push'](_0x2f6ef7);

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

},'clearCanvas':function(_0x72b723,_0x245647,_0x1e21db){
var _0x286238=_0x72b723['canvas'];
_0x72b723['clearRect'](0x0,0x0,_0x245647,_0x1e21db),_0x286238['style']['display']='none',_0x286238['offsetHeight'],_0x286238['style']['display']='inherit';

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
},'debugCL':function(_0x3ffa8d){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x3ffa8d)):(this['debug']['length']<0x32?this['debug']['push'](_0x3ffa8d):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x3ffa8d)),this['debugLine']++),console['log'](_0x3ffa8d);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x264304=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x264304['save'](),_0x264304['textBaseline']='bottom',_0x264304['textAlign']='left',_0x264304['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x264304['fillStyle']=fillStyle||'#ffffff',_0x264304['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x264304['restore']();

}
}
}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5c8e14=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x5c8e14,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x5c8e14,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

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
