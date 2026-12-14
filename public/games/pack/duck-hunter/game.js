var _STRINGS={
'fontStyles':['alternate-gothic-no2-bt'],'fontColors':['white','white','green'],'Ad':{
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
'Loading':'Loading...','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'BtnPlay':'Play','BtnSettings':'Settings','BtnMoreGames':'More\x20Games','Settings':'Settings','Pause':'Pause','TimeOut':'Time\x20Out!','Score':'Score','Kill':'Kills','TimeLeft':'Time\x20Left','labelNext':'Next','labelStartGame':'Start\x20Game','labelScore':'Score','labelHighscore':'Highscore','labelKill':'Kills','labelBestKill':'Best\x20Kills','labelAccuracy':'Accuracy','GameOver':'Game\x20Over!','SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time'
},'Tutorial':{
'line1':'We\x27re\x20out\x20of\x20ammo!\x20Let\x27s\x20reload.','line2':'then\x20point\x20Shotgun\x20down\x20and\x20bring\x20it\x20up\x20quickly.','line3':'The\x20shotgun\x20is\x20now\x20loaded!','line4a':'Tap\x20on\x20the\x20ducks\x20to\x20shoot\x20them.','line4b':'Click\x20on\x20the\x20ducks\x20to\x20shoot\x20them.','line5':'Shoot\x20as\x20many\x20ducks\x20as\x20possible.','reload':'Point\x20the\x20gun\x20down\x20and\x20up\x20to\x20reload!'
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
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'3','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'32px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x499153=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x346258=_0x499153['MobileAdInGamePreroll'],_0x2fcae3=_0x346258+_0x499153['MobileAdInGamePreroll2'],_0x499153=_0x2fcae3+_0x499153['MobileAdInGamePreroll3'],_0x385d29=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x385d29),_0x385d29<=_0x346258?this['selectedOverlayName']='MobileAdInGamePreroll':_0x385d29<=_0x2fcae3?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x385d29<=_0x499153&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x12aad1){
var _0x3f4bb1=_0x12aad1,_0x1e4b3e=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x3f4bb1+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x3f4bb1--,0x0>_0x3f4bb1&&(clearInterval(_0x1e4b3e),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x319ce2=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1b35e5=_0x319ce2['MobileAdInGameHeader'],_0x5115ad=_0x1b35e5+_0x319ce2['MobileAdInGameHeader2'],_0x319ce2=_0x5115ad+_0x319ce2['MobileAdInGameHeader3'],_0x5346cc=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5346cc),_0x5346cc<=_0x1b35e5?this['selectedOverlayName']='MobileAdInGameHeader':_0x5346cc<=_0x5115ad?this['selectedOverlayName']='MobileAdInGameHeader2':_0x5346cc<=_0x319ce2&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5247fa){
var _0xa5f9c7=setInterval(function(){
_0x5247fa--,0x0>_0x5247fa&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0xa5f9c7));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2c3e87=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x384ca5=_0x2c3e87['MobileAdInGameFooter'],_0x29bc70=_0x384ca5+_0x2c3e87['MobileAdInGameFooter2'],_0x2c3e87=_0x29bc70+_0x2c3e87['MobileAdInGameFooter3'],_0x8a34f3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x8a34f3),_0x8a34f3<=_0x384ca5?this['selectedOverlayName']='MobileAdInGameFooter':_0x8a34f3<=_0x29bc70?this['selectedOverlayName']='MobileAdInGameFooter2':_0x8a34f3<=_0x2c3e87&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x31e138){
var _0x10582b=setInterval(function(){
_0x31e138--,0x0>_0x31e138&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x10582b));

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
var _0x495731=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x263de1=_0x495731['MobileAdInGameEnd'],_0xf9f6a0=_0x263de1+_0x495731['MobileAdInGameEnd2'],_0x495731=_0xf9f6a0+_0x495731['MobileAdInGameEnd3'],_0x48c135=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x48c135),_0x48c135<=_0x263de1?this['selectedOverlayName']='MobileAdInGameEnd':_0x48c135<=_0xf9f6a0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x48c135<=_0x495731&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x15c15c){
var _0x2718f2=_0x15c15c,_0xee28be=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x2718f2+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x2718f2--,0x0>_0x2718f2&&(clearInterval(_0xee28be),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x244e05,_0x2be5ac){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x244e05['document']?_0x2be5ac(_0x244e05,!0x0):function(_0x547439){
if(!_0x547439['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2be5ac(_0x547439);

}:_0x2be5ac(_0x244e05);

}('undefined'!=typeof window?window:this,function(_0x3ac171,_0x288284){
function _0x466c12(_0xde988c,_0x4eb41c){
_0x4eb41c=_0x4eb41c||_0x3b86bb;
var _0xc7e973=_0x4eb41c['createElement']('script');
_0xc7e973['text']=_0xde988c,_0x4eb41c['head']['appendChild'](_0xc7e973)['parentNode']['removeChild'](_0xc7e973);

}function _0x4333d7(_0x165a49){
var _0x8ae3bc=!!_0x165a49&&'length'in _0x165a49&&_0x165a49['length'],_0x1da8ec=_0x303cd6['type'](_0x165a49);
return'function'!==_0x1da8ec&&!_0x303cd6['isWindow'](_0x165a49)&&('array'===_0x1da8ec||0x0===_0x8ae3bc||'number'==typeof _0x8ae3bc&&0x0<_0x8ae3bc&&_0x8ae3bc-0x1 in _0x165a49);

}function _0x16f7e1(_0x4d691f,_0x2d90d6){
return _0x4d691f['nodeName']&&_0x4d691f['nodeName']['toLowerCase']()===_0x2d90d6['toLowerCase']();

}function _0x4cc2a8(_0x16b4e2,_0x148ea2,_0x5ba131){
return _0x303cd6['isFunction'](_0x148ea2)?_0x303cd6['grep'](_0x16b4e2,function(_0x26139c,_0x3cd7d3){
return!!_0x148ea2['call'](_0x26139c,_0x3cd7d3,_0x26139c)!==_0x5ba131;

}):_0x148ea2['nodeType']?_0x303cd6['grep'](_0x16b4e2,function(_0x28029c){
return _0x28029c===_0x148ea2!==_0x5ba131;

}):'string'!=typeof _0x148ea2?_0x303cd6['grep'](_0x16b4e2,function(_0x70cf97){
return-0x1<_0x40efad['call'](_0x148ea2,_0x70cf97)!==_0x5ba131;

}):_0x494650['test'](_0x148ea2)?_0x303cd6['filter'](_0x148ea2,_0x16b4e2,_0x5ba131):(_0x148ea2=_0x303cd6['filter'](_0x148ea2,_0x16b4e2),_0x303cd6['grep'](_0x16b4e2,function(_0x1ccd33){
return-0x1<_0x40efad['call'](_0x148ea2,_0x1ccd33)!==_0x5ba131&&0x1===_0x1ccd33['nodeType'];

}));

}function _0x23cf09(_0x46ced1,_0x28c8f7){
for(;
(_0x46ced1=_0x46ced1[_0x28c8f7])&&0x1!==_0x46ced1['nodeType'];
);
return _0x46ced1;

}function _0x4bd53f(_0x503326){
return _0x503326;

}function _0x481e24(_0x2c816c){
throw _0x2c816c;

}function _0x1034af(_0x5e1312,_0x5017ee,_0x57e1a6,_0x497bd6){
var _0x39c910;
try{
_0x5e1312&&_0x303cd6['isFunction'](_0x39c910=_0x5e1312['promise'])?_0x39c910['call'](_0x5e1312)['done'](_0x5017ee)['fail'](_0x57e1a6):_0x5e1312&&_0x303cd6['isFunction'](_0x39c910=_0x5e1312['then'])?_0x39c910['call'](_0x5e1312,_0x5017ee,_0x57e1a6):_0x5017ee['apply'](void 0x0,[_0x5e1312]['slice'](_0x497bd6));

}catch(_0x4cd17c){
_0x57e1a6['apply'](void 0x0,[_0x4cd17c]);

}
}function _0x1ea5f4(){
_0x3b86bb['removeEventListener']('DOMContentLoaded',_0x1ea5f4),_0x3ac171['removeEventListener']('load',_0x1ea5f4),_0x303cd6['ready']();

}function _0x468d08(){
this['expando']=_0x303cd6['expando']+_0x468d08['uid']++;

}function _0x206ba1(_0x1d3e0e,_0x2ccc4b,_0x3b5b46){
var _0x27acf1;
if(void 0x0===_0x3b5b46&&0x1===_0x1d3e0e['nodeType']){
if(_0x27acf1='data-'+_0x2ccc4b['replace'](_0x128391,'-$&')['toLowerCase'](),_0x3b5b46=_0x1d3e0e['getAttribute'](_0x27acf1),'string'==typeof _0x3b5b46){
try{
_0x3b5b46='true'===_0x3b5b46||'false'!==_0x3b5b46&&('null'===_0x3b5b46?null:_0x3b5b46===+_0x3b5b46+''?+_0x3b5b46:_0x44e7f2['test'](_0x3b5b46)?JSON['parse'](_0x3b5b46):_0x3b5b46);

}catch(_0x6c5109){

}_0x437a6d['set'](_0x1d3e0e,_0x2ccc4b,_0x3b5b46);

}else _0x3b5b46=void 0x0;

}return _0x3b5b46;

}function _0x49bdbd(_0x1fa2c6,_0x2e0a56,_0x56e6c4,_0x46e2a2){
var _0x92dc0a,_0x142567=0x1,_0x1ad81a=0x14,_0x19e6c2=_0x46e2a2?function(){
return _0x46e2a2['cur']();

}:function(){
return _0x303cd6['css'](_0x1fa2c6,_0x2e0a56,'');

},_0x37258f=_0x19e6c2(),_0x4e9936=_0x56e6c4&&_0x56e6c4[0x3]||(_0x303cd6['cssNumber'][_0x2e0a56]?'':'px'),_0x862dac=(_0x303cd6['cssNumber'][_0x2e0a56]||'px'!==_0x4e9936&&+_0x37258f)&&_0x1d66a6['exec'](_0x303cd6['css'](_0x1fa2c6,_0x2e0a56));
if(_0x862dac&&_0x862dac[0x3]!==_0x4e9936){
_0x4e9936=_0x4e9936||_0x862dac[0x3],_0x56e6c4=_0x56e6c4||[],_0x862dac=+_0x37258f||0x1;
do _0x142567=_0x142567||'.5',_0x862dac/=_0x142567,_0x303cd6['style'](_0x1fa2c6,_0x2e0a56,_0x862dac+_0x4e9936);
while(_0x142567!==(_0x142567=_0x19e6c2()/_0x37258f)&&0x1!==_0x142567&&--_0x1ad81a);

}return _0x56e6c4&&(_0x862dac=+_0x862dac||+_0x37258f||0x0,_0x92dc0a=_0x56e6c4[0x1]?_0x862dac+(_0x56e6c4[0x1]+0x1)*_0x56e6c4[0x2]:+_0x56e6c4[0x2],_0x46e2a2&&(_0x46e2a2['unit']=_0x4e9936,_0x46e2a2['start']=_0x862dac,_0x46e2a2['end']=_0x92dc0a)),_0x92dc0a;

}function _0x26e46a(_0x4a5dab,_0x159c46){
for(var _0x4ca00c,_0x500336,_0x316a81=[],_0x2decc9=0x0,_0x23a5ff=_0x4a5dab['length'];
_0x2decc9<_0x23a5ff;
_0x2decc9++)if(_0x500336=_0x4a5dab[_0x2decc9],_0x500336['style']){
if(_0x4ca00c=_0x500336['style']['display'],_0x159c46){
if('none'===_0x4ca00c&&(_0x316a81[_0x2decc9]=_0x59610e['get'](_0x500336,'display')||null,_0x316a81[_0x2decc9]||(_0x500336['style']['display']='')),''===_0x500336['style']['display']&&_0x5949c7(_0x500336)){
_0x4ca00c=_0x316a81;
var _0x5d0b6d=_0x2decc9,_0x46c78d,_0x55fdac=void 0x0;
_0x46c78d=_0x500336['ownerDocument'];
var _0x383de5=_0x500336['nodeName'];
_0x46c78d=(_0x500336=_0x45176f[_0x383de5])?_0x500336:(_0x55fdac=_0x46c78d['body']['appendChild'](_0x46c78d['createElement'](_0x383de5)),_0x500336=_0x303cd6['css'](_0x55fdac,'display'),_0x55fdac['parentNode']['removeChild'](_0x55fdac),'none'===_0x500336&&(_0x500336='block'),_0x45176f[_0x383de5]=_0x500336,_0x500336),_0x4ca00c[_0x5d0b6d]=_0x46c78d;

}
}else'none'!==_0x4ca00c&&(_0x316a81[_0x2decc9]='none',_0x59610e['set'](_0x500336,'display',_0x4ca00c));

}for(_0x2decc9=0x0;
_0x2decc9<_0x23a5ff;
_0x2decc9++)null!=_0x316a81[_0x2decc9]&&(_0x4a5dab[_0x2decc9]['style']['display']=_0x316a81[_0x2decc9]);
return _0x4a5dab;

}function _0x46d69f(_0x4a5a55,_0x3e4885){
var _0x396796;
return _0x396796='undefined'!=typeof _0x4a5a55['getElementsByTagName']?_0x4a5a55['getElementsByTagName'](_0x3e4885||'*'):'undefined'!=typeof _0x4a5a55['querySelectorAll']?_0x4a5a55['querySelectorAll'](_0x3e4885||'*'):[],void 0x0===_0x3e4885||_0x3e4885&&_0x16f7e1(_0x4a5a55,_0x3e4885)?_0x303cd6['merge']([_0x4a5a55],_0x396796):_0x396796;

}function _0x4cd2ed(_0x54b6c0,_0xa90811){
for(var _0x266fa5=0x0,_0x3f5616=_0x54b6c0['length'];
_0x266fa5<_0x3f5616;
_0x266fa5++)_0x59610e['set'](_0x54b6c0[_0x266fa5],'globalEval',!_0xa90811||_0x59610e['get'](_0xa90811[_0x266fa5],'globalEval'));

}function _0xa2db6a(_0x41723a,_0x3e27cb,_0x20602e,_0x1080d0,_0x7e198d){
for(var _0x52a2b9,_0xfb791f,_0xe5897c,_0x278c44,_0x434e8a=_0x3e27cb['createDocumentFragment'](),_0x4ae105=[],_0x521193=0x0,_0x49543f=_0x41723a['length'];
_0x521193<_0x49543f;
_0x521193++)if(_0x52a2b9=_0x41723a[_0x521193],_0x52a2b9||0x0===_0x52a2b9){
if('object'===_0x303cd6['type'](_0x52a2b9))_0x303cd6['merge'](_0x4ae105,_0x52a2b9['nodeType']?[_0x52a2b9]:_0x52a2b9);
else{
if(_0x4c6add['test'](_0x52a2b9)){
_0xfb791f=_0xfb791f||_0x434e8a['appendChild'](_0x3e27cb['createElement']('div')),_0xe5897c=(_0x4c990a['exec'](_0x52a2b9)||['',''])[0x1]['toLowerCase'](),_0xe5897c=_0x59bcfa[_0xe5897c]||_0x59bcfa['_default'],_0xfb791f['innerHTML']=_0xe5897c[0x1]+_0x303cd6['htmlPrefilter'](_0x52a2b9)+_0xe5897c[0x2];
for(_0xe5897c=_0xe5897c[0x0];
_0xe5897c--;
)_0xfb791f=_0xfb791f['lastChild'];
_0x303cd6['merge'](_0x4ae105,_0xfb791f['childNodes']),_0xfb791f=_0x434e8a['firstChild'],_0xfb791f['textContent']='';

}else _0x4ae105['push'](_0x3e27cb['createTextNode'](_0x52a2b9));

}
}_0x434e8a['textContent']='';
for(_0x521193=0x0;
_0x52a2b9=_0x4ae105[_0x521193++];
)if(_0x1080d0&&-0x1<_0x303cd6['inArray'](_0x52a2b9,_0x1080d0))_0x7e198d&&_0x7e198d['push'](_0x52a2b9);
else{
if(_0x278c44=_0x303cd6['contains'](_0x52a2b9['ownerDocument'],_0x52a2b9),_0xfb791f=_0x46d69f(_0x434e8a['appendChild'](_0x52a2b9),'script'),_0x278c44&&_0x4cd2ed(_0xfb791f),_0x20602e){
for(_0xe5897c=0x0;
_0x52a2b9=_0xfb791f[_0xe5897c++];
)_0x537f4f['test'](_0x52a2b9['type']||'')&&_0x20602e['push'](_0x52a2b9);

}
}return _0x434e8a;

}function _0x5a9d77(){
return!0x0;

}function _0x4e9b69(){
return!0x1;

}function _0x23983c(){
try{
return _0x3b86bb['activeElement'];

}catch(_0x17349d){

}
}function _0x217fbe(_0x4ed6d1,_0x45ed75,_0x380f11,_0x117a4c,_0x534830,_0x17b3c7){
var _0x3a366b,_0x7fe238;
if('object'==typeof _0x45ed75){
'string'!=typeof _0x380f11&&(_0x117a4c=_0x117a4c||_0x380f11,_0x380f11=void 0x0);
for(_0x7fe238 in _0x45ed75)_0x217fbe(_0x4ed6d1,_0x7fe238,_0x380f11,_0x117a4c,_0x45ed75[_0x7fe238],_0x17b3c7);
return _0x4ed6d1;

}if(null==_0x117a4c&&null==_0x534830?(_0x534830=_0x380f11,_0x117a4c=_0x380f11=void 0x0):null==_0x534830&&('string'==typeof _0x380f11?(_0x534830=_0x117a4c,_0x117a4c=void 0x0):(_0x534830=_0x117a4c,_0x117a4c=_0x380f11,_0x380f11=void 0x0)),!0x1===_0x534830)_0x534830=_0x4e9b69;
else{
if(!_0x534830)return _0x4ed6d1;

}return 0x1===_0x17b3c7&&(_0x3a366b=_0x534830,_0x534830=function(_0x410e46){
return _0x303cd6()['off'](_0x410e46),_0x3a366b['apply'](this,arguments);

},_0x534830['guid']=_0x3a366b['guid']||(_0x3a366b['guid']=_0x303cd6['guid']++)),_0x4ed6d1['each'](function(){
_0x303cd6['event']['add'](this,_0x45ed75,_0x534830,_0x117a4c,_0x380f11);

});

}function _0x4813cc(_0x15bc73,_0x568e05){
return _0x16f7e1(_0x15bc73,'table')&&_0x16f7e1(0xb!==_0x568e05['nodeType']?_0x568e05:_0x568e05['firstChild'],'tr')?_0x303cd6('>tbody',_0x15bc73)[0x0]||_0x15bc73:_0x15bc73;

}function _0x30d6ce(_0x3e96e0){
return _0x3e96e0['type']=(null!==_0x3e96e0['getAttribute']('type'))+'/'+_0x3e96e0['type'],_0x3e96e0;

}function _0x2b276a(_0x49abc2){
var _0x1094a5=_0x504825['exec'](_0x49abc2['type']);
return _0x1094a5?_0x49abc2['type']=_0x1094a5[0x1]:_0x49abc2['removeAttribute']('type'),_0x49abc2;

}function _0x58667b(_0x508cb2,_0x170299){
var _0x2db06c,_0xed63e,_0x5b789c,_0x256981,_0x408d0f,_0x55cb45;
if(0x1===_0x170299['nodeType']){
if(_0x59610e['hasData'](_0x508cb2)&&(_0x2db06c=_0x59610e['access'](_0x508cb2),_0xed63e=_0x59610e['set'](_0x170299,_0x2db06c),_0x55cb45=_0x2db06c['events']))for(_0x5b789c in(delete _0xed63e['handle'],_0xed63e['events']={

},_0x55cb45)){
_0x2db06c=0x0;
for(_0xed63e=_0x55cb45[_0x5b789c]['length'];
_0x2db06c<_0xed63e;
_0x2db06c++)_0x303cd6['event']['add'](_0x170299,_0x5b789c,_0x55cb45[_0x5b789c][_0x2db06c]);

}_0x437a6d['hasData'](_0x508cb2)&&(_0x256981=_0x437a6d['access'](_0x508cb2),_0x408d0f=_0x303cd6['extend']({

},_0x256981),_0x437a6d['set'](_0x170299,_0x408d0f));

}
}function _0x3c1d8e(_0x18b765,_0x14d05e,_0x13538b,_0x138fb8){
_0x14d05e=_0x5b6f2a['apply']([],_0x14d05e);
var _0x2b2555,_0xecf2c9,_0x424c48,_0x1254b2,_0x420a3b=0x0,_0x454a5d=_0x18b765['length'],_0x166ec1=_0x454a5d-0x1,_0x1a3db9=_0x14d05e[0x0],_0xa52b32=_0x303cd6['isFunction'](_0x1a3db9);
if(_0xa52b32||0x1<_0x454a5d&&'string'==typeof _0x1a3db9&&!_0x3e3c0f['checkClone']&&_0x170d86['test'](_0x1a3db9))return _0x18b765['each'](function(_0x1e4275){
var _0x455f54=_0x18b765['eq'](_0x1e4275);
_0xa52b32&&(_0x14d05e[0x0]=_0x1a3db9['call'](this,_0x1e4275,_0x455f54['html']())),_0x3c1d8e(_0x455f54,_0x14d05e,_0x13538b,_0x138fb8);

});
if(_0x454a5d&&(_0x2b2555=_0xa2db6a(_0x14d05e,_0x18b765[0x0]['ownerDocument'],!0x1,_0x18b765,_0x138fb8),_0xecf2c9=_0x2b2555['firstChild'],0x1===_0x2b2555['childNodes']['length']&&(_0x2b2555=_0xecf2c9),_0xecf2c9||_0x138fb8)){
_0xecf2c9=_0x303cd6['map'](_0x46d69f(_0x2b2555,'script'),_0x30d6ce);
for(_0x424c48=_0xecf2c9['length'];
_0x420a3b<_0x454a5d;
_0x420a3b++)_0x1254b2=_0x2b2555,_0x420a3b!==_0x166ec1&&(_0x1254b2=_0x303cd6['clone'](_0x1254b2,!0x0,!0x0),_0x424c48&&_0x303cd6['merge'](_0xecf2c9,_0x46d69f(_0x1254b2,'script'))),_0x13538b['call'](_0x18b765[_0x420a3b],_0x1254b2,_0x420a3b);
if(_0x424c48){
_0x2b2555=_0xecf2c9[_0xecf2c9['length']-0x1]['ownerDocument'],_0x303cd6['map'](_0xecf2c9,_0x2b276a);
for(_0x420a3b=0x0;
_0x420a3b<_0x424c48;
_0x420a3b++)_0x1254b2=_0xecf2c9[_0x420a3b],_0x537f4f['test'](_0x1254b2['type']||'')&&!_0x59610e['access'](_0x1254b2,'globalEval')&&_0x303cd6['contains'](_0x2b2555,_0x1254b2)&&(_0x1254b2['src']?_0x303cd6['_evalUrl']&&_0x303cd6['_evalUrl'](_0x1254b2['src']):_0x466c12(_0x1254b2['textContent']['replace'](_0x34a97b,''),_0x2b2555));

}
}return _0x18b765;

}function _0x201295(_0x32e974,_0x125e51,_0x17c465){
for(var _0x1a6b0d=_0x125e51?_0x303cd6['filter'](_0x125e51,_0x32e974):_0x32e974,_0xc42a5d=0x0;
null!=(_0x125e51=_0x1a6b0d[_0xc42a5d]);
_0xc42a5d++)_0x17c465||0x1!==_0x125e51['nodeType']||_0x303cd6['cleanData'](_0x46d69f(_0x125e51)),_0x125e51['parentNode']&&(_0x17c465&&_0x303cd6['contains'](_0x125e51['ownerDocument'],_0x125e51)&&_0x4cd2ed(_0x46d69f(_0x125e51,'script')),_0x125e51['parentNode']['removeChild'](_0x125e51));
return _0x32e974;

}function _0x33abca(_0x365123,_0x5573cf,_0x32ca3d){
var _0x523284,_0x18d73f,_0x1b358f,_0x14adde,_0x43bb4d=_0x365123['style'];
return _0x32ca3d=_0x32ca3d||_0xe8a8ea(_0x365123),_0x32ca3d&&(_0x14adde=_0x32ca3d['getPropertyValue'](_0x5573cf)||_0x32ca3d[_0x5573cf],''!==_0x14adde||_0x303cd6['contains'](_0x365123['ownerDocument'],_0x365123)||(_0x14adde=_0x303cd6['style'](_0x365123,_0x5573cf)),!_0x3e3c0f['pixelMarginRight']()&&_0x1d30bd['test'](_0x14adde)&&_0x3a1d54['test'](_0x5573cf)&&(_0x523284=_0x43bb4d['width'],_0x18d73f=_0x43bb4d['minWidth'],_0x1b358f=_0x43bb4d['maxWidth'],_0x43bb4d['minWidth']=_0x43bb4d['maxWidth']=_0x43bb4d['width']=_0x14adde,_0x14adde=_0x32ca3d['width'],_0x43bb4d['width']=_0x523284,_0x43bb4d['minWidth']=_0x18d73f,_0x43bb4d['maxWidth']=_0x1b358f)),void 0x0!==_0x14adde?_0x14adde+'':_0x14adde;

}function _0x3b84f5(_0x38f7bc,_0x29e377){
return{
'get':function(){
return _0x38f7bc()?void delete this['get']:(this['get']=_0x29e377)['apply'](this,arguments);

}
};

}function _0x14b745(_0x25eb7e){
var _0xf8d934=_0x303cd6['cssProps'][_0x25eb7e];
if(!_0xf8d934){
var _0xf8d934=_0x303cd6['cssProps'],_0x4f0dad;
_0x1eca84:if(_0x4f0dad=_0x25eb7e,!(_0x4f0dad in _0x43cec5)){
for(var _0xa3a09b=_0x4f0dad[0x0]['toUpperCase']()+_0x4f0dad['slice'](0x1),_0x4e1a28=_0x10e2d8['length'];
_0x4e1a28--;
)if(_0x4f0dad=_0x10e2d8[_0x4e1a28]+_0xa3a09b,_0x4f0dad in _0x43cec5)break _0x1eca84;
_0x4f0dad=void 0x0;

}_0xf8d934=_0xf8d934[_0x25eb7e]=_0x4f0dad||_0x25eb7e;

}return _0xf8d934;

}function _0x32467a(_0x30166f,_0x1fa699,_0x543870){
return(_0x30166f=_0x1d66a6['exec'](_0x1fa699))?Math['max'](0x0,_0x30166f[0x2]-(_0x543870||0x0))+(_0x30166f[0x3]||'px'):_0x1fa699;

}function _0x442f2f(_0x43fa03,_0x4396bc,_0x3ab426,_0x22e668,_0xeab5e6){
var _0x1f62a0=0x0;
for(_0x4396bc=_0x3ab426===(_0x22e668?'border':'content')?0x4:'width'===_0x4396bc?0x1:0x0;
0x4>_0x4396bc;
_0x4396bc+=0x2)'margin'===_0x3ab426&&(_0x1f62a0+=_0x303cd6['css'](_0x43fa03,_0x3ab426+_0x49b77b[_0x4396bc],!0x0,_0xeab5e6)),_0x22e668?('content'===_0x3ab426&&(_0x1f62a0-=_0x303cd6['css'](_0x43fa03,'padding'+_0x49b77b[_0x4396bc],!0x0,_0xeab5e6)),'margin'!==_0x3ab426&&(_0x1f62a0-=_0x303cd6['css'](_0x43fa03,'border'+_0x49b77b[_0x4396bc]+'Width',!0x0,_0xeab5e6))):(_0x1f62a0+=_0x303cd6['css'](_0x43fa03,'padding'+_0x49b77b[_0x4396bc],!0x0,_0xeab5e6),'padding'!==_0x3ab426&&(_0x1f62a0+=_0x303cd6['css'](_0x43fa03,'border'+_0x49b77b[_0x4396bc]+'Width',!0x0,_0xeab5e6)));
return _0x1f62a0;

}function _0x19235a(_0x3669f1,_0x3c1ec0,_0x2cb8d5){
var _0x5b66a6,_0x57c40e=_0xe8a8ea(_0x3669f1),_0xf46c00=_0x33abca(_0x3669f1,_0x3c1ec0,_0x57c40e),_0x4fd1f7='border-box'===_0x303cd6['css'](_0x3669f1,'boxSizing',!0x1,_0x57c40e);
return _0x1d30bd['test'](_0xf46c00)?_0xf46c00:(_0x5b66a6=_0x4fd1f7&&(_0x3e3c0f['boxSizingReliable']()||_0xf46c00===_0x3669f1['style'][_0x3c1ec0]),'auto'===_0xf46c00&&(_0xf46c00=_0x3669f1['offset'+_0x3c1ec0[0x0]['toUpperCase']()+_0x3c1ec0['slice'](0x1)]),_0xf46c00=parseFloat(_0xf46c00)||0x0,_0xf46c00+_0x442f2f(_0x3669f1,_0x3c1ec0,_0x2cb8d5||(_0x4fd1f7?'border':'content'),_0x5b66a6,_0x57c40e)+'px');

}function _0x17e811(_0x4d5200,_0x480eb4,_0xb6d25c,_0x59a758,_0x3fc3f1){
return new _0x17e811['prototype']['init'](_0x4d5200,_0x480eb4,_0xb6d25c,_0x59a758,_0x3fc3f1);

}function _0x43f583(){
_0x783cd5&&(!0x1===_0x3b86bb['hidden']&&_0x3ac171['requestAnimationFrame']?_0x3ac171['requestAnimationFrame'](_0x43f583):_0x3ac171['setTimeout'](_0x43f583,_0x303cd6['fx']['interval']),_0x303cd6['fx']['tick']());

}function _0xfd46b4(){
return _0x3ac171['setTimeout'](function(){
_0x16b170=void 0x0;

}),_0x16b170=_0x303cd6['now']();

}function _0x1e77b6(_0x273000,_0x1fe3c7){
var _0x2f2a2d,_0xb827ee=0x0,_0x70b1de={
'height':_0x273000
};
for(_0x1fe3c7=_0x1fe3c7?0x1:0x0;
0x4>_0xb827ee;
_0xb827ee+=0x2-_0x1fe3c7)_0x2f2a2d=_0x49b77b[_0xb827ee],_0x70b1de['margin'+_0x2f2a2d]=_0x70b1de['padding'+_0x2f2a2d]=_0x273000;
return _0x1fe3c7&&(_0x70b1de['opacity']=_0x70b1de['width']=_0x273000),_0x70b1de;

}function _0x7e9fcb(_0x34ece8,_0x1407e2,_0x5271a1){
for(var _0x3a87f6,_0x44525d=(_0xe7843c['tweeners'][_0x1407e2]||[])['concat'](_0xe7843c['tweeners']['*']),_0x343c0c=0x0,_0x4d4f15=_0x44525d['length'];
_0x343c0c<_0x4d4f15;
_0x343c0c++)if(_0x3a87f6=_0x44525d[_0x343c0c]['call'](_0x5271a1,_0x1407e2,_0x34ece8))return _0x3a87f6;

}function _0xe7843c(_0x1fccb5,_0xa531,_0x3433e7){
var _0x5eda10,_0x43cc81,_0x414706=0x0,_0x35d550=_0xe7843c['prefilters']['length'],_0x1db2ea=_0x303cd6['Deferred']()['always'](function(){
delete _0x257a8d['elem'];

}),_0x257a8d=function(){
if(_0x43cc81)return!0x1;
for(var _0x22267a=_0x16b170||_0xfd46b4(),_0x22267a=Math['max'](0x0,_0x2d4c2f['startTime']+_0x2d4c2f['duration']-_0x22267a),_0x6939eb=0x1-(_0x22267a/_0x2d4c2f['duration']||0x0),_0x16d0c4=0x0,_0xedc1ce=_0x2d4c2f['tweens']['length'];
_0x16d0c4<_0xedc1ce;
_0x16d0c4++)_0x2d4c2f['tweens'][_0x16d0c4]['run'](_0x6939eb);
return _0x1db2ea['notifyWith'](_0x1fccb5,[_0x2d4c2f,_0x6939eb,_0x22267a]),0x1>_0x6939eb&&_0xedc1ce?_0x22267a:(_0xedc1ce||_0x1db2ea['notifyWith'](_0x1fccb5,[_0x2d4c2f,0x1,0x0]),_0x1db2ea['resolveWith'](_0x1fccb5,[_0x2d4c2f]),!0x1);

},_0x2d4c2f=_0x1db2ea['promise']({
'elem':_0x1fccb5,'props':_0x303cd6['extend']({

},_0xa531),'opts':_0x303cd6['extend'](!0x0,{
'specialEasing':{

},'easing':_0x303cd6['easing']['_default']
},_0x3433e7),'originalProperties':_0xa531,'originalOptions':_0x3433e7,'startTime':_0x16b170||_0xfd46b4(),'duration':_0x3433e7['duration'],'tweens':[],'createTween':function(_0x163220,_0x544a0){
var _0x15b57f=_0x303cd6['Tween'](_0x1fccb5,_0x2d4c2f['opts'],_0x163220,_0x544a0,_0x2d4c2f['opts']['specialEasing'][_0x163220]||_0x2d4c2f['opts']['easing']);
return _0x2d4c2f['tweens']['push'](_0x15b57f),_0x15b57f;

},'stop':function(_0x27cae2){
var _0x1ff7c9=0x0,_0x1bf918=_0x27cae2?_0x2d4c2f['tweens']['length']:0x0;
if(_0x43cc81)return this;
for(_0x43cc81=!0x0;
_0x1ff7c9<_0x1bf918;
_0x1ff7c9++)_0x2d4c2f['tweens'][_0x1ff7c9]['run'](0x1);
return _0x27cae2?(_0x1db2ea['notifyWith'](_0x1fccb5,[_0x2d4c2f,0x1,0x0]),_0x1db2ea['resolveWith'](_0x1fccb5,[_0x2d4c2f,_0x27cae2])):_0x1db2ea['rejectWith'](_0x1fccb5,[_0x2d4c2f,_0x27cae2]),this;

}
});
_0xa531=_0x2d4c2f['props'],_0x3433e7=_0x2d4c2f['opts']['specialEasing'];
var _0x1abf01,_0x14254b,_0x1fb03c,_0x545f70;
for(_0x5eda10 in _0xa531)if(_0x1abf01=_0x303cd6['camelCase'](_0x5eda10),_0x14254b=_0x3433e7[_0x1abf01],_0x1fb03c=_0xa531[_0x5eda10],Array['isArray'](_0x1fb03c)&&(_0x14254b=_0x1fb03c[0x1],_0x1fb03c=_0xa531[_0x5eda10]=_0x1fb03c[0x0]),_0x5eda10!==_0x1abf01&&(_0xa531[_0x1abf01]=_0x1fb03c,delete _0xa531[_0x5eda10]),_0x545f70=_0x303cd6['cssHooks'][_0x1abf01],_0x545f70&&'expand'in _0x545f70){
for(_0x5eda10 in(_0x1fb03c=_0x545f70['expand'](_0x1fb03c),delete _0xa531[_0x1abf01],_0x1fb03c))_0x5eda10 in _0xa531||(_0xa531[_0x5eda10]=_0x1fb03c[_0x5eda10],_0x3433e7[_0x5eda10]=_0x14254b);

}else _0x3433e7[_0x1abf01]=_0x14254b;
for(;
_0x414706<_0x35d550;
_0x414706++)if(_0x5eda10=_0xe7843c['prefilters'][_0x414706]['call'](_0x2d4c2f,_0x1fccb5,_0xa531,_0x2d4c2f['opts']))return _0x303cd6['isFunction'](_0x5eda10['stop'])&&(_0x303cd6['_queueHooks'](_0x2d4c2f['elem'],_0x2d4c2f['opts']['queue'])['stop']=_0x303cd6['proxy'](_0x5eda10['stop'],_0x5eda10)),_0x5eda10;
return _0x303cd6['map'](_0xa531,_0x7e9fcb,_0x2d4c2f),_0x303cd6['isFunction'](_0x2d4c2f['opts']['start'])&&_0x2d4c2f['opts']['start']['call'](_0x1fccb5,_0x2d4c2f),_0x2d4c2f['progress'](_0x2d4c2f['opts']['progress'])['done'](_0x2d4c2f['opts']['done'],_0x2d4c2f['opts']['complete'])['fail'](_0x2d4c2f['opts']['fail'])['always'](_0x2d4c2f['opts']['always']),_0x303cd6['fx']['timer'](_0x303cd6['extend'](_0x257a8d,{
'elem':_0x1fccb5,'anim':_0x2d4c2f,'queue':_0x2d4c2f['opts']['queue']
})),_0x2d4c2f;

}function _0x441455(_0x2a657d){
return(_0x2a657d['match'](_0x286b65)||[])['join']('\x20');

}function _0x44b768(_0x3e04b8){
return _0x3e04b8['getAttribute']&&_0x3e04b8['getAttribute']('class')||'';

}function _0x563399(_0x3305f7,_0x5aa8f3,_0x40d47b,_0x5daf54){
var _0x513615;
if(Array['isArray'](_0x5aa8f3))_0x303cd6['each'](_0x5aa8f3,function(_0x34d6f0,_0x9b7127){
_0x40d47b||_0x2e6df2['test'](_0x3305f7)?_0x5daf54(_0x3305f7,_0x9b7127):_0x563399(_0x3305f7+'['+('object'==typeof _0x9b7127&&null!=_0x9b7127?_0x34d6f0:'')+']',_0x9b7127,_0x40d47b,_0x5daf54);

});
else{
if(_0x40d47b||'object'!==_0x303cd6['type'](_0x5aa8f3))_0x5daf54(_0x3305f7,_0x5aa8f3);
else{
for(_0x513615 in _0x5aa8f3)_0x563399(_0x3305f7+'['+_0x513615+']',_0x5aa8f3[_0x513615],_0x40d47b,_0x5daf54);

}
}
}function _0x2f1bc5(_0x38f428){
return function(_0x383da6,_0x36c11d){
'string'!=typeof _0x383da6&&(_0x36c11d=_0x383da6,_0x383da6='*');
var _0xae94c4,_0x49d45b=0x0,_0x4e5f96=_0x383da6['toLowerCase']()['match'](_0x286b65)||[];
if(_0x303cd6['isFunction'](_0x36c11d)){
for(;
_0xae94c4=_0x4e5f96[_0x49d45b++];
)'+'===_0xae94c4[0x0]?(_0xae94c4=_0xae94c4['slice'](0x1)||'*',(_0x38f428[_0xae94c4]=_0x38f428[_0xae94c4]||[])['unshift'](_0x36c11d)):(_0x38f428[_0xae94c4]=_0x38f428[_0xae94c4]||[])['push'](_0x36c11d);

}
};

}function _0x4ec4ce(_0x83beac,_0x1b0ca3,_0x3e00d2,_0x29b1e6){
function _0x12878a(_0x2ed63b){
var _0x1e16a0;
return _0x5b6082[_0x2ed63b]=!0x0,_0x303cd6['each'](_0x83beac[_0x2ed63b]||[],function(_0x3e3580,_0x3c89f9){
var _0x4832fa=_0x3c89f9(_0x1b0ca3,_0x3e00d2,_0x29b1e6);
return'string'!=typeof _0x4832fa||_0x237c50||_0x5b6082[_0x4832fa]?_0x237c50?!(_0x1e16a0=_0x4832fa):void 0x0:(_0x1b0ca3['dataTypes']['unshift'](_0x4832fa),_0x12878a(_0x4832fa),!0x1);

}),_0x1e16a0;

}var _0x5b6082={

},_0x237c50=_0x83beac===_0x2631e8;
return _0x12878a(_0x1b0ca3['dataTypes'][0x0])||!_0x5b6082['*']&&_0x12878a('*');

}function _0x1cbdeb(_0x5db91c,_0x110c42){
var _0x4dc3be,_0x5cfaa8,_0x5f002b=_0x303cd6['ajaxSettings']['flatOptions']||{

};
for(_0x4dc3be in _0x110c42)void 0x0!==_0x110c42[_0x4dc3be]&&((_0x5f002b[_0x4dc3be]?_0x5db91c:_0x5cfaa8||(_0x5cfaa8={

}))[_0x4dc3be]=_0x110c42[_0x4dc3be]);
return _0x5cfaa8&&_0x303cd6['extend'](!0x0,_0x5db91c,_0x5cfaa8),_0x5db91c;

}var _0x191b09=[],_0x3b86bb=_0x3ac171['document'],_0x4dd9e4=Object['getPrototypeOf'],_0x10fc8d=_0x191b09['slice'],_0x5b6f2a=_0x191b09['concat'],_0x26530a=_0x191b09['push'],_0x40efad=_0x191b09['indexOf'],_0x82e561={

},_0x4e82c4=_0x82e561['toString'],_0x48e85d=_0x82e561['hasOwnProperty'],_0x5607c5=_0x48e85d['toString'],_0x44e211=_0x5607c5['call'](Object),_0x3e3c0f={

},_0x303cd6=function(_0x3e489c,_0x4071d0){
return new _0x303cd6['fn']['init'](_0x3e489c,_0x4071d0);

},_0x2c61ae=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0xe0ec02=/^-ms-/,_0x4ab99d=/-([a-z])/g,_0x40d963=function(_0x1fc0b3,_0x475cf6){
return _0x475cf6['toUpperCase']();

};
_0x303cd6['fn']=_0x303cd6['prototype']={
'jquery':'3.2.1','constructor':_0x303cd6,'length':0x0,'toArray':function(){
return _0x10fc8d['call'](this);

},'get':function(_0x107f56){
return null==_0x107f56?_0x10fc8d['call'](this):0x0>_0x107f56?this[_0x107f56+this['length']]:this[_0x107f56];

},'pushStack':function(_0x326db2){
return _0x326db2=_0x303cd6['merge'](this['constructor'](),_0x326db2),(_0x326db2['prevObject']=this,_0x326db2);

},'each':function(_0x2a66f0){
return _0x303cd6['each'](this,_0x2a66f0);

},'map':function(_0x48de93){
return this['pushStack'](_0x303cd6['map'](this,function(_0x1c5492,_0x49a2b0){
return _0x48de93['call'](_0x1c5492,_0x49a2b0,_0x1c5492);

}));

},'slice':function(){
return this['pushStack'](_0x10fc8d['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x28a1f2){
var _0x19d983=this['length'];
return _0x28a1f2=+_0x28a1f2+(0x0>_0x28a1f2?_0x19d983:0x0),this['pushStack'](0x0<=_0x28a1f2&&_0x28a1f2<_0x19d983?[this[_0x28a1f2]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x26530a,'sort':_0x191b09['sort'],'splice':_0x191b09['splice']
},_0x303cd6['extend']=_0x303cd6['fn']['extend']=function(){
var _0x210254,_0x45bcd3,_0x3df232,_0x3bddd8,_0x49a671,_0x15863d,_0x248ca0=arguments[0x0]||{

},_0x41fa3b=0x1,_0x4bffe6=arguments['length'],_0x557b7d=!0x1;
'boolean'==typeof _0x248ca0&&(_0x557b7d=_0x248ca0,_0x248ca0=arguments[_0x41fa3b]||{

},_0x41fa3b++),'object'==typeof _0x248ca0||_0x303cd6['isFunction'](_0x248ca0)||(_0x248ca0={

});
for(_0x41fa3b===_0x4bffe6&&(_0x248ca0=this,_0x41fa3b--);
_0x41fa3b<_0x4bffe6;
_0x41fa3b++)if(null!=(_0x210254=arguments[_0x41fa3b])){
for(_0x45bcd3 in _0x210254)_0x3df232=_0x248ca0[_0x45bcd3],_0x3bddd8=_0x210254[_0x45bcd3],_0x248ca0!==_0x3bddd8&&(_0x557b7d&&_0x3bddd8&&(_0x303cd6['isPlainObject'](_0x3bddd8)||(_0x49a671=Array['isArray'](_0x3bddd8)))?(_0x49a671?(_0x49a671=!0x1,_0x15863d=_0x3df232&&Array['isArray'](_0x3df232)?_0x3df232:[]):_0x15863d=_0x3df232&&_0x303cd6['isPlainObject'](_0x3df232)?_0x3df232:{

},_0x248ca0[_0x45bcd3]=_0x303cd6['extend'](_0x557b7d,_0x15863d,_0x3bddd8)):void 0x0!==_0x3bddd8&&(_0x248ca0[_0x45bcd3]=_0x3bddd8));

}return _0x248ca0;

},_0x303cd6['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x564cce){
throw Error(_0x564cce);

},'noop':function(){

},'isFunction':function(_0x4bb398){
return'function'===_0x303cd6['type'](_0x4bb398);

},'isWindow':function(_0x2c344f){
return null!=_0x2c344f&&_0x2c344f===_0x2c344f['window'];

},'isNumeric':function(_0x2eb5ef){
var _0x45a5b7=_0x303cd6['type'](_0x2eb5ef);
return('number'===_0x45a5b7||'string'===_0x45a5b7)&&!isNaN(_0x2eb5ef-parseFloat(_0x2eb5ef));

},'isPlainObject':function(_0x47706b){
var _0x386567,_0x34edb5;
return!(!_0x47706b||'[object\x20Object]'!==_0x4e82c4['call'](_0x47706b))&&(!(_0x386567=_0x4dd9e4(_0x47706b))||(_0x34edb5=_0x48e85d['call'](_0x386567,'constructor')&&_0x386567['constructor'],'function'==typeof _0x34edb5&&_0x5607c5['call'](_0x34edb5)===_0x44e211));

},'isEmptyObject':function(_0x4b4cda){
for(var _0x421c21 in _0x4b4cda)return!0x1;
return!0x0;

},'type':function(_0x2187dd){
return null==_0x2187dd?_0x2187dd+'':'object'==typeof _0x2187dd||'function'==typeof _0x2187dd?_0x82e561[_0x4e82c4['call'](_0x2187dd)]||'object':typeof _0x2187dd;

},'globalEval':function(_0x36d6b6){
_0x466c12(_0x36d6b6);

},'camelCase':function(_0xff3a4e){
return _0xff3a4e['replace'](_0xe0ec02,'ms-')['replace'](_0x4ab99d,_0x40d963);

},'each':function(_0x4ad2da,_0x19803d){
var _0x499032,_0x31b531=0x0;
if(_0x4333d7(_0x4ad2da)){
for(_0x499032=_0x4ad2da['length'];
_0x31b531<_0x499032&&!0x1!==_0x19803d['call'](_0x4ad2da[_0x31b531],_0x31b531,_0x4ad2da[_0x31b531]);
_0x31b531++);

}else{
for(_0x31b531 in _0x4ad2da)if(!0x1===_0x19803d['call'](_0x4ad2da[_0x31b531],_0x31b531,_0x4ad2da[_0x31b531]))break;

}return _0x4ad2da;

},'trim':function(_0x3cf3a9){
return null==_0x3cf3a9?'':(_0x3cf3a9+'')['replace'](_0x2c61ae,'');

},'makeArray':function(_0x1a4c9c,_0x37b5e7){
var _0x3502b5=_0x37b5e7||[];
return null!=_0x1a4c9c&&(_0x4333d7(Object(_0x1a4c9c))?_0x303cd6['merge'](_0x3502b5,'string'==typeof _0x1a4c9c?[_0x1a4c9c]:_0x1a4c9c):_0x26530a['call'](_0x3502b5,_0x1a4c9c)),_0x3502b5;

},'inArray':function(_0x4adb98,_0x5bc136,_0x23a308){
return null==_0x5bc136?-0x1:_0x40efad['call'](_0x5bc136,_0x4adb98,_0x23a308);

},'merge':function(_0x55d55c,_0x351b51){
for(var _0x26bd03=+_0x351b51['length'],_0x162c45=0x0,_0x2a0941=_0x55d55c['length'];
_0x162c45<_0x26bd03;
_0x162c45++)_0x55d55c[_0x2a0941++]=_0x351b51[_0x162c45];
return _0x55d55c['length']=_0x2a0941,_0x55d55c;

},'grep':function(_0x241377,_0x2eae29,_0x27f1e5){
for(var _0x80a0b4=[],_0x2df368=0x0,_0xdaf199=_0x241377['length'],_0x16317=!_0x27f1e5;
_0x2df368<_0xdaf199;
_0x2df368++)_0x27f1e5=!_0x2eae29(_0x241377[_0x2df368],_0x2df368),_0x27f1e5!==_0x16317&&_0x80a0b4['push'](_0x241377[_0x2df368]);
return _0x80a0b4;

},'map':function(_0x47ea1d,_0x168642,_0xbdc264){
var _0x31522e,_0x152b4e,_0x1f5653=0x0,_0x4d687f=[];
if(_0x4333d7(_0x47ea1d)){
for(_0x31522e=_0x47ea1d['length'];
_0x1f5653<_0x31522e;
_0x1f5653++)_0x152b4e=_0x168642(_0x47ea1d[_0x1f5653],_0x1f5653,_0xbdc264),null!=_0x152b4e&&_0x4d687f['push'](_0x152b4e);

}else{
for(_0x1f5653 in _0x47ea1d)_0x152b4e=_0x168642(_0x47ea1d[_0x1f5653],_0x1f5653,_0xbdc264),null!=_0x152b4e&&_0x4d687f['push'](_0x152b4e);

}return _0x5b6f2a['apply']([],_0x4d687f);

},'guid':0x1,'proxy':function(_0x2aa3f6,_0x2407fc){
var _0x38d465,_0xe239f6,_0x28e9fa;
if('string'==typeof _0x2407fc&&(_0x38d465=_0x2aa3f6[_0x2407fc],_0x2407fc=_0x2aa3f6,_0x2aa3f6=_0x38d465),_0x303cd6['isFunction'](_0x2aa3f6))return _0xe239f6=_0x10fc8d['call'](arguments,0x2),_0x28e9fa=function(){
return _0x2aa3f6['apply'](_0x2407fc||this,_0xe239f6['concat'](_0x10fc8d['call'](arguments)));

},_0x28e9fa['guid']=_0x2aa3f6['guid']=_0x2aa3f6['guid']||_0x303cd6['guid']++,_0x28e9fa;

},'now':Date['now'],'support':_0x3e3c0f
}),'function'==typeof Symbol&&(_0x303cd6['fn'][Symbol['iterator']]=_0x191b09[Symbol['iterator']]),_0x303cd6['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x2dfae3,_0x4fffc1){
_0x82e561['[object\x20'+_0x4fffc1+']']=_0x4fffc1['toLowerCase']();

});
var _0x554d49,_0x29e157=_0x3ac171,_0xa8bc1e=function(_0x583126,_0x20cdbe,_0x3a909d,_0x35c386){
var _0x4645d7,_0x3e91d3,_0x443802,_0x33cadf,_0x3a8fd2,_0x43bda2=_0x20cdbe&&_0x20cdbe['ownerDocument'],_0x918aaf=_0x20cdbe?_0x20cdbe['nodeType']:0x9;
if(_0x3a909d=_0x3a909d||[],'string'!=typeof _0x583126||!_0x583126||0x1!==_0x918aaf&&0x9!==_0x918aaf&&0xb!==_0x918aaf)return _0x3a909d;
if(!_0x35c386&&((_0x20cdbe?_0x20cdbe['ownerDocument']||_0x20cdbe:_0x58c885)!==_0x1965de&&_0x2ec942(_0x20cdbe),_0x20cdbe=_0x20cdbe||_0x1965de,_0x1cd3a7)){
if(0xb!==_0x918aaf&&(_0x33cadf=_0x284cf2['exec'](_0x583126))){
if(_0x4645d7=_0x33cadf[0x1]){
if(0x9===_0x918aaf){
if(!(_0x3e91d3=_0x20cdbe['getElementById'](_0x4645d7)))return _0x3a909d;
if(_0x3e91d3['id']===_0x4645d7)return _0x3a909d['push'](_0x3e91d3),_0x3a909d;

}else{
if(_0x43bda2&&(_0x3e91d3=_0x43bda2['getElementById'](_0x4645d7))&&_0x286256(_0x20cdbe,_0x3e91d3)&&_0x3e91d3['id']===_0x4645d7)return _0x3a909d['push'](_0x3e91d3),_0x3a909d;

}
}else{
if(_0x33cadf[0x2])return _0x1720b6['apply'](_0x3a909d,_0x20cdbe['getElementsByTagName'](_0x583126)),_0x3a909d;
if((_0x4645d7=_0x33cadf[0x3])&&_0x4dc92b['getElementsByClassName']&&_0x20cdbe['getElementsByClassName'])return _0x1720b6['apply'](_0x3a909d,_0x20cdbe['getElementsByClassName'](_0x4645d7)),_0x3a909d;

}
}if(_0x4dc92b['qsa']&&!_0x197aff[_0x583126+'\x20']&&(!_0x1ce1c5||!_0x1ce1c5['test'](_0x583126))){
if(0x1!==_0x918aaf)_0x43bda2=_0x20cdbe,_0x3a8fd2=_0x583126;
else{
if('object'!==_0x20cdbe['nodeName']['toLowerCase']()){
(_0x443802=_0x20cdbe['getAttribute']('id'))?_0x443802=_0x443802['replace'](_0x59e040,_0x37534b):_0x20cdbe['setAttribute']('id',_0x443802=_0x2011a5),_0x3e91d3=_0x14aa8e(_0x583126);
for(_0x4645d7=_0x3e91d3['length'];
_0x4645d7--;
)_0x3e91d3[_0x4645d7]='#'+_0x443802+'\x20'+_0x5ee0f2(_0x3e91d3[_0x4645d7]);
_0x3a8fd2=_0x3e91d3['join'](','),_0x43bda2=_0x59b427['test'](_0x583126)&&_0x28ba79(_0x20cdbe['parentNode'])||_0x20cdbe;

}
}if(_0x3a8fd2)try{
return _0x1720b6['apply'](_0x3a909d,_0x43bda2['querySelectorAll'](_0x3a8fd2)),_0x3a909d;

}catch(_0x5488d9){

}finally{
_0x443802===_0x2011a5&&_0x20cdbe['removeAttribute']('id');

}
}
}return _0x7b74f2(_0x583126['replace'](_0x2ec8a6,'$1'),_0x20cdbe,_0x3a909d,_0x35c386);

},_0x5de99a=function(){
function _0x41f0e1(_0x3c2d42,_0x45fc8e){
return _0x4866fb['push'](_0x3c2d42+'\x20')>_0x46b685['cacheLength']&&delete _0x41f0e1[_0x4866fb['shift']()],_0x41f0e1[_0x3c2d42+'\x20']=_0x45fc8e;

}var _0x4866fb=[];
return _0x41f0e1;

},_0x3ea9ee=function(_0x40eba5){
return _0x40eba5[_0x2011a5]=!0x0,_0x40eba5;

},_0x273c5b=function(_0x41d1c8){
var _0x3fa8bf=_0x1965de['createElement']('fieldset');
try{
return!!_0x41d1c8(_0x3fa8bf);

}catch(_0x42ce55){
return!0x1;

}finally{
_0x3fa8bf['parentNode']&&_0x3fa8bf['parentNode']['removeChild'](_0x3fa8bf);

}
},_0x30bcbc=function(_0x4e55bb,_0x237fb2){
for(var _0xf31e89=_0x4e55bb['split']('|'),_0x20c986=_0xf31e89['length'];
_0x20c986--;
)_0x46b685['attrHandle'][_0xf31e89[_0x20c986]]=_0x237fb2;

},_0x4da4d0=function(_0x21c5d0,_0x5f29a3){
var _0x1e4cf0=_0x5f29a3&&_0x21c5d0,_0x33abf5=_0x1e4cf0&&0x1===_0x21c5d0['nodeType']&&0x1===_0x5f29a3['nodeType']&&_0x21c5d0['sourceIndex']-_0x5f29a3['sourceIndex'];
if(_0x33abf5)return _0x33abf5;
if(_0x1e4cf0){
for(;
_0x1e4cf0=_0x1e4cf0['nextSibling'];
)if(_0x1e4cf0===_0x5f29a3)return-0x1;

}return _0x21c5d0?0x1:-0x1;

},_0x284895=function(_0x3b3e29){
return function(_0x54a62e){
return'input'===_0x54a62e['nodeName']['toLowerCase']()&&_0x54a62e['type']===_0x3b3e29;

};

},_0x24bfc9=function(_0x22cda0){
return function(_0x58a348){
var _0xdc210=_0x58a348['nodeName']['toLowerCase']();
return('input'===_0xdc210||'button'===_0xdc210)&&_0x58a348['type']===_0x22cda0;

};

},_0x5a66d2=function(_0x4f2a62){
return function(_0x590b64){
return'form'in _0x590b64?_0x590b64['parentNode']&&!0x1===_0x590b64['disabled']?'label'in _0x590b64?'label'in _0x590b64['parentNode']?_0x590b64['parentNode']['disabled']===_0x4f2a62:_0x590b64['disabled']===_0x4f2a62:_0x590b64['isDisabled']===_0x4f2a62||_0x590b64['isDisabled']!==!_0x4f2a62&&_0x37e02a(_0x590b64)===_0x4f2a62:_0x590b64['disabled']===_0x4f2a62:'label'in _0x590b64&&_0x590b64['disabled']===_0x4f2a62;

};

},_0x46f289=function(_0x20bda0){
return _0x3ea9ee(function(_0x31ad4c){
return _0x31ad4c=+_0x31ad4c,_0x3ea9ee(function(_0x38120c,_0xd70c2a){
for(var _0xb03f87,_0x4aa5a1=_0x20bda0([],_0x38120c['length'],_0x31ad4c),_0x4745b4=_0x4aa5a1['length'];
_0x4745b4--;
)_0x38120c[_0xb03f87=_0x4aa5a1[_0x4745b4]]&&(_0x38120c[_0xb03f87]=!(_0xd70c2a[_0xb03f87]=_0x38120c[_0xb03f87]));

});

});

},_0x28ba79=function(_0x4e5dd3){
return _0x4e5dd3&&'undefined'!=typeof _0x4e5dd3['getElementsByTagName']&&_0x4e5dd3;

},_0x1c4ae2=function(){

},_0x5ee0f2=function(_0x40e49f){
for(var _0x37b182=0x0,_0x26ce63=_0x40e49f['length'],_0x20e29='';
_0x37b182<_0x26ce63;
_0x37b182++)_0x20e29+=_0x40e49f[_0x37b182]['value'];
return _0x20e29;

},_0x21728d=function(_0x379c79,_0xd6cb10,_0x564349){
var _0x4dacf9=_0xd6cb10['dir'],_0x5ccfc2=_0xd6cb10['next'],_0x17ed69=_0x5ccfc2||_0x4dacf9,_0x45fd82=_0x564349&&'parentNode'===_0x17ed69,_0x208a75=_0xcf9402++;
return _0xd6cb10['first']?function(_0x220fda,_0xe908f1,_0x4630c2){
for(;
_0x220fda=_0x220fda[_0x4dacf9];
)if(0x1===_0x220fda['nodeType']||_0x45fd82)return _0x379c79(_0x220fda,_0xe908f1,_0x4630c2);
return!0x1;

}:function(_0x4d13b3,_0x23a602,_0x15f065){
var _0x195d27,_0x3fe855,_0x410366,_0x426695=[_0x50af16,_0x208a75];
if(_0x15f065)for(;
_0x4d13b3=_0x4d13b3[_0x4dacf9];
){
if((0x1===_0x4d13b3['nodeType']||_0x45fd82)&&_0x379c79(_0x4d13b3,_0x23a602,_0x15f065))return!0x0;

}else{
for(;
_0x4d13b3=_0x4d13b3[_0x4dacf9];
)if(0x1===_0x4d13b3['nodeType']||_0x45fd82){
if(_0x410366=_0x4d13b3[_0x2011a5]||(_0x4d13b3[_0x2011a5]={

}),_0x3fe855=_0x410366[_0x4d13b3['uniqueID']]||(_0x410366[_0x4d13b3['uniqueID']]={

}),_0x5ccfc2&&_0x5ccfc2===_0x4d13b3['nodeName']['toLowerCase']())_0x4d13b3=_0x4d13b3[_0x4dacf9]||_0x4d13b3;
else{
if((_0x195d27=_0x3fe855[_0x17ed69])&&_0x195d27[0x0]===_0x50af16&&_0x195d27[0x1]===_0x208a75)return _0x426695[0x2]=_0x195d27[0x2];
if(_0x3fe855[_0x17ed69]=_0x426695,_0x426695[0x2]=_0x379c79(_0x4d13b3,_0x23a602,_0x15f065))return!0x0;

}
}
}return!0x1;

};

},_0x2c1fca=function(_0x1457f6){
return 0x1<_0x1457f6['length']?function(_0x472efd,_0x4fe277,_0x2061f3){
for(var _0x1b4269=_0x1457f6['length'];
_0x1b4269--;
)if(!_0x1457f6[_0x1b4269](_0x472efd,_0x4fe277,_0x2061f3))return!0x1;
return!0x0;

}:_0x1457f6[0x0];

},_0x26f3a8=function(_0x5f249d,_0x26f257,_0x1b338d,_0x4c180f,_0x34af31){
for(var _0x3e8456,_0xc48f40=[],_0xa31357=0x0,_0x42a285=_0x5f249d['length'],_0x52da57=null!=_0x26f257;
_0xa31357<_0x42a285;
_0xa31357++)(_0x3e8456=_0x5f249d[_0xa31357])&&(_0x1b338d&&!_0x1b338d(_0x3e8456,_0x4c180f,_0x34af31)||(_0xc48f40['push'](_0x3e8456),_0x52da57&&_0x26f257['push'](_0xa31357)));
return _0xc48f40;

},_0x23c074=function(_0x527a93,_0x3ff952,_0x5f27ed,_0x4cce6f,_0xa40b0e,_0x475bb4){
return _0x4cce6f&&!_0x4cce6f[_0x2011a5]&&(_0x4cce6f=_0x23c074(_0x4cce6f)),_0xa40b0e&&!_0xa40b0e[_0x2011a5]&&(_0xa40b0e=_0x23c074(_0xa40b0e,_0x475bb4)),_0x3ea9ee(function(_0x1c7188,_0x2bc343,_0x911928,_0x27d944){
var _0x1c4d9f,_0x384e06,_0x23dbe8=[],_0x1d9d73=[],_0x560ded=_0x2bc343['length'],_0xbb5894;
if(!(_0xbb5894=_0x1c7188)){
_0xbb5894=_0x3ff952||'*';
for(var _0x4f2ca7=_0x911928['nodeType']?[_0x911928]:_0x911928,_0x5536fb=[],_0x458daa=0x0,_0x5b8e6e=_0x4f2ca7['length'];
_0x458daa<_0x5b8e6e;
_0x458daa++)_0xa8bc1e(_0xbb5894,_0x4f2ca7[_0x458daa],_0x5536fb);
_0xbb5894=_0x5536fb;

}_0xbb5894=!_0x527a93||!_0x1c7188&&_0x3ff952?_0xbb5894:_0x26f3a8(_0xbb5894,_0x23dbe8,_0x527a93,_0x911928,_0x27d944),_0x4f2ca7=_0x5f27ed?_0xa40b0e||(_0x1c7188?_0x527a93:_0x560ded||_0x4cce6f)?[]:_0x2bc343:_0xbb5894;
if(_0x5f27ed&&_0x5f27ed(_0xbb5894,_0x4f2ca7,_0x911928,_0x27d944),_0x4cce6f){
_0x1c4d9f=_0x26f3a8(_0x4f2ca7,_0x1d9d73),_0x4cce6f(_0x1c4d9f,[],_0x911928,_0x27d944);
for(_0x911928=_0x1c4d9f['length'];
_0x911928--;
)(_0x384e06=_0x1c4d9f[_0x911928])&&(_0x4f2ca7[_0x1d9d73[_0x911928]]=!(_0xbb5894[_0x1d9d73[_0x911928]]=_0x384e06));

}if(_0x1c7188){
if(_0xa40b0e||_0x527a93){
if(_0xa40b0e){
_0x1c4d9f=[];
for(_0x911928=_0x4f2ca7['length'];
_0x911928--;
)(_0x384e06=_0x4f2ca7[_0x911928])&&_0x1c4d9f['push'](_0xbb5894[_0x911928]=_0x384e06);
_0xa40b0e(null,_0x4f2ca7=[],_0x1c4d9f,_0x27d944);

}for(_0x911928=_0x4f2ca7['length'];
_0x911928--;
)(_0x384e06=_0x4f2ca7[_0x911928])&&-0x1<(_0x1c4d9f=_0xa40b0e?_0x34f125(_0x1c7188,_0x384e06):_0x23dbe8[_0x911928])&&(_0x1c7188[_0x1c4d9f]=!(_0x2bc343[_0x1c4d9f]=_0x384e06));

}
}else _0x4f2ca7=_0x26f3a8(_0x4f2ca7===_0x2bc343?_0x4f2ca7['splice'](_0x560ded,_0x4f2ca7['length']):_0x4f2ca7),_0xa40b0e?_0xa40b0e(null,_0x2bc343,_0x4f2ca7,_0x27d944):_0x1720b6['apply'](_0x2bc343,_0x4f2ca7);

});

},_0x59f00e=function(_0x271a28){
var _0x5aeb4c,_0x27ec7f,_0x21d7c3,_0x49f0c3=_0x271a28['length'],_0x4e83c9=_0x46b685['relative'][_0x271a28[0x0]['type']];
_0x27ec7f=_0x4e83c9||_0x46b685['relative']['\x20'];
for(var _0xeaf4ec=_0x4e83c9?0x1:0x0,_0x22fcbc=_0x21728d(function(_0x16816a){
return _0x16816a===_0x5aeb4c;

},_0x27ec7f,!0x0),_0x44b3cb=_0x21728d(function(_0x16922c){
return-0x1<_0x34f125(_0x5aeb4c,_0x16922c);

},_0x27ec7f,!0x0),_0x2cea9c=[function(_0x192637,_0x72b456,_0x57906e){
return _0x192637=!_0x4e83c9&&(_0x57906e||_0x72b456!==_0x587ee2)||((_0x5aeb4c=_0x72b456)['nodeType']?_0x22fcbc(_0x192637,_0x72b456,_0x57906e):_0x44b3cb(_0x192637,_0x72b456,_0x57906e)),(_0x5aeb4c=null,_0x192637);

}];
_0xeaf4ec<_0x49f0c3;
_0xeaf4ec++)if(_0x27ec7f=_0x46b685['relative'][_0x271a28[_0xeaf4ec]['type']])_0x2cea9c=[_0x21728d(_0x2c1fca(_0x2cea9c),_0x27ec7f)];
else{
if(_0x27ec7f=_0x46b685['filter'][_0x271a28[_0xeaf4ec]['type']]['apply'](null,_0x271a28[_0xeaf4ec]['matches']),_0x27ec7f[_0x2011a5]){
for(_0x21d7c3=++_0xeaf4ec;
_0x21d7c3<_0x49f0c3&&!_0x46b685['relative'][_0x271a28[_0x21d7c3]['type']];
_0x21d7c3++);
return _0x23c074(0x1<_0xeaf4ec&&_0x2c1fca(_0x2cea9c),0x1<_0xeaf4ec&&_0x5ee0f2(_0x271a28['slice'](0x0,_0xeaf4ec-0x1)['concat']({
'value':'\x20'===_0x271a28[_0xeaf4ec-0x2]['type']?'*':''
}))['replace'](_0x2ec8a6,'$1'),_0x27ec7f,_0xeaf4ec<_0x21d7c3&&_0x59f00e(_0x271a28['slice'](_0xeaf4ec,_0x21d7c3)),_0x21d7c3<_0x49f0c3&&_0x59f00e(_0x271a28=_0x271a28['slice'](_0x21d7c3)),_0x21d7c3<_0x49f0c3&&_0x5ee0f2(_0x271a28));

}_0x2cea9c['push'](_0x27ec7f);

}return _0x2c1fca(_0x2cea9c);

},_0x4772ed,_0x4dc92b,_0x46b685,_0x1bf0af,_0x313b22,_0x14aa8e,_0x80669e,_0x7b74f2,_0x587ee2,_0x410de7,_0x799c9c,_0x2ec942,_0x1965de,_0x3be979,_0x1cd3a7,_0x1ce1c5,_0x1004f3,_0x53f2c4,_0x286256,_0x2011a5='sizzle'+0x1*new Date(),_0x58c885=_0x29e157['document'],_0x50af16=0x0,_0xcf9402=0x0,_0x151cd8=_0x5de99a(),_0x125ffe=_0x5de99a(),_0x197aff=_0x5de99a(),_0x52c96a=function(_0x368f4b,_0x489505){
return _0x368f4b===_0x489505&&(_0x799c9c=!0x0),0x0;

},_0x57c7de={

}['hasOwnProperty'],_0x38f7d9=[],_0x5a8373=_0x38f7d9['pop'],_0x196252=_0x38f7d9['push'],_0x1720b6=_0x38f7d9['push'],_0x473485=_0x38f7d9['slice'],_0x34f125=function(_0x3f2f01,_0xa1666e){
for(var _0x1fef8b=0x0,_0x49758f=_0x3f2f01['length'];
_0x1fef8b<_0x49758f;
_0x1fef8b++)if(_0x3f2f01[_0x1fef8b]===_0xa1666e)return _0x1fef8b;
return-0x1;

},_0x3f665d=/[\x20\t\r\n\f]+/g,_0x2ec8a6=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x404fc4=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5550a7=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x3127f1=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xf36a62=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5c8c7f=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x39f673={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x31403a=/^(?:input|select|textarea|button)$/i,_0x1c46d3=/^h\d$/i,_0x3e81aa=/^[^{
]+\{
\s*\[native \w/,_0x284cf2=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x59b427=/[+~]/,_0x3a9d06=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3f8760=function(_0x4d2d64,_0xd665a6,_0x2c2f81){
return _0x4d2d64='0x'+_0xd665a6-0x10000,_0x4d2d64!==_0x4d2d64||_0x2c2f81?_0xd665a6:0x0>_0x4d2d64?String['fromCharCode'](_0x4d2d64+0x10000):String['fromCharCode'](_0x4d2d64>>0xa|0xd800,0x3ff&_0x4d2d64|0xdc00);

},_0x59e040=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x37534b=function(_0x22aa4f,_0x4fd54b){
return _0x4fd54b?'\x00'===_0x22aa4f?'�':_0x22aa4f['slice'](0x0,-0x1)+'\x5c'+_0x22aa4f['charCodeAt'](_0x22aa4f['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x22aa4f;

},_0x1d075a=function(){
_0x2ec942();

},_0x37e02a=_0x21728d(function(_0x27fa88){
return!0x0===_0x27fa88['disabled']&&('form'in _0x27fa88||'label'in _0x27fa88);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1720b6['apply'](_0x38f7d9=_0x473485['call'](_0x58c885['childNodes']),_0x58c885['childNodes']),_0x38f7d9[_0x58c885['childNodes']['length']]['nodeType'];

}catch(_0x478197){
_0x1720b6={
'apply':_0x38f7d9['length']?function(_0x1ab24c,_0x184863){
_0x196252['apply'](_0x1ab24c,_0x473485['call'](_0x184863));

}:function(_0x2b7c28,_0x1e2d01){
for(var _0x26ae19=_0x2b7c28['length'],_0x40d696=0x0;
_0x2b7c28[_0x26ae19++]=_0x1e2d01[_0x40d696++];
);
_0x2b7c28['length']=_0x26ae19-0x1;

}
};

}_0x4dc92b=_0xa8bc1e['support']={

},_0x313b22=_0xa8bc1e['isXML']=function(_0x317727){
return _0x317727=_0x317727&&(_0x317727['ownerDocument']||_0x317727)['documentElement'],!!_0x317727&&'HTML'!==_0x317727['nodeName'];

},_0x2ec942=_0xa8bc1e['setDocument']=function(_0x230e01){
var _0x217deb,_0x26b8ec;
return _0x230e01=_0x230e01?_0x230e01['ownerDocument']||_0x230e01:_0x58c885,_0x230e01!==_0x1965de&&0x9===_0x230e01['nodeType']&&_0x230e01['documentElement']?(_0x1965de=_0x230e01,_0x3be979=_0x1965de['documentElement'],_0x1cd3a7=!_0x313b22(_0x1965de),_0x58c885!==_0x1965de&&(_0x26b8ec=_0x1965de['defaultView'])&&_0x26b8ec['top']!==_0x26b8ec&&(_0x26b8ec['addEventListener']?_0x26b8ec['addEventListener']('unload',_0x1d075a,!0x1):_0x26b8ec['attachEvent']&&_0x26b8ec['attachEvent']('onunload',_0x1d075a)),_0x4dc92b['attributes']=_0x273c5b(function(_0x58a061){
return _0x58a061['className']='i',!_0x58a061['getAttribute']('className');

}),_0x4dc92b['getElementsByTagName']=_0x273c5b(function(_0x48df4c){
return _0x48df4c['appendChild'](_0x1965de['createComment']('')),!_0x48df4c['getElementsByTagName']('*')['length'];

}),_0x4dc92b['getElementsByClassName']=_0x3e81aa['test'](_0x1965de['getElementsByClassName']),_0x4dc92b['getById']=_0x273c5b(function(_0x4a0ac6){
return _0x3be979['appendChild'](_0x4a0ac6)['id']=_0x2011a5,!_0x1965de['getElementsByName']||!_0x1965de['getElementsByName'](_0x2011a5)['length'];

}),_0x4dc92b['getById']?(_0x46b685['filter']['ID']=function(_0x35a677){
var _0x24c372=_0x35a677['replace'](_0x3a9d06,_0x3f8760);
return function(_0x1ee2fb){
return _0x1ee2fb['getAttribute']('id')===_0x24c372;

};

},_0x46b685['find']['ID']=function(_0x458487,_0x5392a9){
if('undefined'!=typeof _0x5392a9['getElementById']&&_0x1cd3a7){
var _0xb85cec=_0x5392a9['getElementById'](_0x458487);
return _0xb85cec?[_0xb85cec]:[];

}
}):(_0x46b685['filter']['ID']=function(_0x1a8fb4){
var _0x203aaa=_0x1a8fb4['replace'](_0x3a9d06,_0x3f8760);
return function(_0x341072){
return(_0x341072='undefined'!=typeof _0x341072['getAttributeNode']&&_0x341072['getAttributeNode']('id'))&&_0x341072['value']===_0x203aaa;

};

},_0x46b685['find']['ID']=function(_0x18fc13,_0x5947c2){
if('undefined'!=typeof _0x5947c2['getElementById']&&_0x1cd3a7){
var _0x518a2f,_0x1272d0,_0x1dc93c,_0x3a4571=_0x5947c2['getElementById'](_0x18fc13);
if(_0x3a4571){
if(_0x518a2f=_0x3a4571['getAttributeNode']('id'),_0x518a2f&&_0x518a2f['value']===_0x18fc13)return[_0x3a4571];
_0x1dc93c=_0x5947c2['getElementsByName'](_0x18fc13);
for(_0x1272d0=0x0;
_0x3a4571=_0x1dc93c[_0x1272d0++];
)if(_0x518a2f=_0x3a4571['getAttributeNode']('id'),_0x518a2f&&_0x518a2f['value']===_0x18fc13)return[_0x3a4571];

}return[];

}
}),_0x46b685['find']['TAG']=_0x4dc92b['getElementsByTagName']?function(_0x5048e2,_0x4d48de){
return'undefined'!=typeof _0x4d48de['getElementsByTagName']?_0x4d48de['getElementsByTagName'](_0x5048e2):_0x4dc92b['qsa']?_0x4d48de['querySelectorAll'](_0x5048e2):void 0x0;

}:function(_0x21b69e,_0x1fbda6){
var _0x48879a,_0x5e6a77=[],_0x28fd95=0x0,_0x1dd750=_0x1fbda6['getElementsByTagName'](_0x21b69e);
if('*'===_0x21b69e){
for(;
_0x48879a=_0x1dd750[_0x28fd95++];
)0x1===_0x48879a['nodeType']&&_0x5e6a77['push'](_0x48879a);
return _0x5e6a77;

}return _0x1dd750;

},_0x46b685['find']['CLASS']=_0x4dc92b['getElementsByClassName']&&function(_0x5153e7,_0x261306){
if('undefined'!=typeof _0x261306['getElementsByClassName']&&_0x1cd3a7)return _0x261306['getElementsByClassName'](_0x5153e7);

},_0x1004f3=[],_0x1ce1c5=[],(_0x4dc92b['qsa']=_0x3e81aa['test'](_0x1965de['querySelectorAll']))&&(_0x273c5b(function(_0x4cf488){
_0x3be979['appendChild'](_0x4cf488)['innerHTML']='<a\x20id=\x27'+_0x2011a5+'\x27></a><select\x20id=\x27'+_0x2011a5+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x4cf488['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x1ce1c5['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x4cf488['querySelectorAll']('[selected]')['length']||_0x1ce1c5['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x4cf488['querySelectorAll']('[id~='+_0x2011a5+'-]')['length']||_0x1ce1c5['push']('~='),_0x4cf488['querySelectorAll'](':checked')['length']||_0x1ce1c5['push'](':checked'),_0x4cf488['querySelectorAll']('a#'+_0x2011a5+'+*')['length']||_0x1ce1c5['push']('.#.+[+~]');

}),_0x273c5b(function(_0x2af4dd){
_0x2af4dd['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2c8c28=_0x1965de['createElement']('input');
_0x2c8c28['setAttribute']('type','hidden'),_0x2af4dd['appendChild'](_0x2c8c28)['setAttribute']('name','D'),_0x2af4dd['querySelectorAll']('[name=d]')['length']&&_0x1ce1c5['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x2af4dd['querySelectorAll'](':enabled')['length']&&_0x1ce1c5['push'](':enabled',':disabled'),_0x3be979['appendChild'](_0x2af4dd)['disabled']=!0x0,0x2!==_0x2af4dd['querySelectorAll'](':disabled')['length']&&_0x1ce1c5['push'](':enabled',':disabled'),_0x2af4dd['querySelectorAll']('*,:x'),_0x1ce1c5['push'](',.*:');

})),(_0x4dc92b['matchesSelector']=_0x3e81aa['test'](_0x53f2c4=_0x3be979['matches']||_0x3be979['webkitMatchesSelector']||_0x3be979['mozMatchesSelector']||_0x3be979['oMatchesSelector']||_0x3be979['msMatchesSelector']))&&_0x273c5b(function(_0x5c8373){
_0x4dc92b['disconnectedMatch']=_0x53f2c4['call'](_0x5c8373,'*'),_0x53f2c4['call'](_0x5c8373,'[s!=\x27\x27]:x'),_0x1004f3['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x1ce1c5=_0x1ce1c5['length']&&RegExp(_0x1ce1c5['join']('|')),_0x1004f3=_0x1004f3['length']&&RegExp(_0x1004f3['join']('|')),_0x217deb=_0x3e81aa['test'](_0x3be979['compareDocumentPosition']),_0x286256=_0x217deb||_0x3e81aa['test'](_0x3be979['contains'])?function(_0x1f7381,_0xefe662){
var _0x146e48=0x9===_0x1f7381['nodeType']?_0x1f7381['documentElement']:_0x1f7381,_0x48977e=_0xefe662&&_0xefe662['parentNode'];
return _0x1f7381===_0x48977e||!(!_0x48977e||0x1!==_0x48977e['nodeType']||!(_0x146e48['contains']?_0x146e48['contains'](_0x48977e):_0x1f7381['compareDocumentPosition']&&0x10&_0x1f7381['compareDocumentPosition'](_0x48977e)));

}:function(_0x34be11,_0x4ceabd){
if(_0x4ceabd){
for(;
_0x4ceabd=_0x4ceabd['parentNode'];
)if(_0x4ceabd===_0x34be11)return!0x0;

}return!0x1;

},_0x52c96a=_0x217deb?function(_0x1764e3,_0x52446e){
if(_0x1764e3===_0x52446e)return _0x799c9c=!0x0,0x0;
var _0x1d8c13=!_0x1764e3['compareDocumentPosition']-!_0x52446e['compareDocumentPosition'];
return _0x1d8c13?_0x1d8c13:(_0x1d8c13=(_0x1764e3['ownerDocument']||_0x1764e3)===(_0x52446e['ownerDocument']||_0x52446e)?_0x1764e3['compareDocumentPosition'](_0x52446e):0x1,0x1&_0x1d8c13||!_0x4dc92b['sortDetached']&&_0x52446e['compareDocumentPosition'](_0x1764e3)===_0x1d8c13?_0x1764e3===_0x1965de||_0x1764e3['ownerDocument']===_0x58c885&&_0x286256(_0x58c885,_0x1764e3)?-0x1:_0x52446e===_0x1965de||_0x52446e['ownerDocument']===_0x58c885&&_0x286256(_0x58c885,_0x52446e)?0x1:_0x410de7?_0x34f125(_0x410de7,_0x1764e3)-_0x34f125(_0x410de7,_0x52446e):0x0:0x4&_0x1d8c13?-0x1:0x1);

}:function(_0x37fe77,_0x515ac5){
if(_0x37fe77===_0x515ac5)return _0x799c9c=!0x0,0x0;
var _0x42e49e,_0x5e0473=0x0;
_0x42e49e=_0x37fe77['parentNode'];
var _0xe79e24=_0x515ac5['parentNode'],_0x4a6898=[_0x37fe77],_0x37eb58=[_0x515ac5];
if(!_0x42e49e||!_0xe79e24)return _0x37fe77===_0x1965de?-0x1:_0x515ac5===_0x1965de?0x1:_0x42e49e?-0x1:_0xe79e24?0x1:_0x410de7?_0x34f125(_0x410de7,_0x37fe77)-_0x34f125(_0x410de7,_0x515ac5):0x0;
if(_0x42e49e===_0xe79e24)return _0x4da4d0(_0x37fe77,_0x515ac5);
for(_0x42e49e=_0x37fe77;
_0x42e49e=_0x42e49e['parentNode'];
)_0x4a6898['unshift'](_0x42e49e);
for(_0x42e49e=_0x515ac5;
_0x42e49e=_0x42e49e['parentNode'];
)_0x37eb58['unshift'](_0x42e49e);
for(;
_0x4a6898[_0x5e0473]===_0x37eb58[_0x5e0473];
)_0x5e0473++;
return _0x5e0473?_0x4da4d0(_0x4a6898[_0x5e0473],_0x37eb58[_0x5e0473]):_0x4a6898[_0x5e0473]===_0x58c885?-0x1:_0x37eb58[_0x5e0473]===_0x58c885?0x1:0x0;

},_0x1965de):_0x1965de;

},_0xa8bc1e['matches']=function(_0x274f81,_0x376f54){
return _0xa8bc1e(_0x274f81,null,null,_0x376f54);

},_0xa8bc1e['matchesSelector']=function(_0x3f01a1,_0x3fbc17){
if((_0x3f01a1['ownerDocument']||_0x3f01a1)!==_0x1965de&&_0x2ec942(_0x3f01a1),_0x3fbc17=_0x3fbc17['replace'](_0x3127f1,'=\x27$1\x27]'),_0x4dc92b['matchesSelector']&&_0x1cd3a7&&!_0x197aff[_0x3fbc17+'\x20']&&(!_0x1004f3||!_0x1004f3['test'](_0x3fbc17))&&(!_0x1ce1c5||!_0x1ce1c5['test'](_0x3fbc17)))try{
var _0x4b5b5d=_0x53f2c4['call'](_0x3f01a1,_0x3fbc17);
if(_0x4b5b5d||_0x4dc92b['disconnectedMatch']||_0x3f01a1['document']&&0xb!==_0x3f01a1['document']['nodeType'])return _0x4b5b5d;

}catch(_0x11f9fd){

}return 0x0<_0xa8bc1e(_0x3fbc17,_0x1965de,null,[_0x3f01a1])['length'];

},_0xa8bc1e['contains']=function(_0x118d81,_0xba6697){
return(_0x118d81['ownerDocument']||_0x118d81)!==_0x1965de&&_0x2ec942(_0x118d81),_0x286256(_0x118d81,_0xba6697);

},_0xa8bc1e['attr']=function(_0x498e1a,_0x18953e){
(_0x498e1a['ownerDocument']||_0x498e1a)!==_0x1965de&&_0x2ec942(_0x498e1a);
var _0x2910ef=_0x46b685['attrHandle'][_0x18953e['toLowerCase']()],_0x2910ef=_0x2910ef&&_0x57c7de['call'](_0x46b685['attrHandle'],_0x18953e['toLowerCase']())?_0x2910ef(_0x498e1a,_0x18953e,!_0x1cd3a7):void 0x0;
return void 0x0!==_0x2910ef?_0x2910ef:_0x4dc92b['attributes']||!_0x1cd3a7?_0x498e1a['getAttribute'](_0x18953e):(_0x2910ef=_0x498e1a['getAttributeNode'](_0x18953e))&&_0x2910ef['specified']?_0x2910ef['value']:null;

},_0xa8bc1e['escape']=function(_0x1d8be4){
return(_0x1d8be4+'')['replace'](_0x59e040,_0x37534b);

},_0xa8bc1e['error']=function(_0x37eccf){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x37eccf);

},_0xa8bc1e['uniqueSort']=function(_0x53be10){
var _0x5c90d1,_0x1eeb86=[],_0x43d4ce=0x0,_0x461a58=0x0;
if(_0x799c9c=!_0x4dc92b['detectDuplicates'],_0x410de7=!_0x4dc92b['sortStable']&&_0x53be10['slice'](0x0),_0x53be10['sort'](_0x52c96a),_0x799c9c){
for(;
_0x5c90d1=_0x53be10[_0x461a58++];
)_0x5c90d1===_0x53be10[_0x461a58]&&(_0x43d4ce=_0x1eeb86['push'](_0x461a58));
for(;
_0x43d4ce--;
)_0x53be10['splice'](_0x1eeb86[_0x43d4ce],0x1);

}return _0x410de7=null,_0x53be10;

},_0x1bf0af=_0xa8bc1e['getText']=function(_0x47180b){
var _0x37a4e0,_0x38689b='',_0x55b15d=0x0;
if(_0x37a4e0=_0x47180b['nodeType']){
if(0x1===_0x37a4e0||0x9===_0x37a4e0||0xb===_0x37a4e0){
if('string'==typeof _0x47180b['textContent'])return _0x47180b['textContent'];
for(_0x47180b=_0x47180b['firstChild'];
_0x47180b;
_0x47180b=_0x47180b['nextSibling'])_0x38689b+=_0x1bf0af(_0x47180b);

}else{
if(0x3===_0x37a4e0||0x4===_0x37a4e0)return _0x47180b['nodeValue'];

}
}else{
for(;
_0x37a4e0=_0x47180b[_0x55b15d++];
)_0x38689b+=_0x1bf0af(_0x37a4e0);

}return _0x38689b;

},_0x46b685=_0xa8bc1e['selectors']={
'cacheLength':0x32,'createPseudo':_0x3ea9ee,'match':_0x39f673,'attrHandle':{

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
'ATTR':function(_0x18a580){
return _0x18a580[0x1]=_0x18a580[0x1]['replace'](_0x3a9d06,_0x3f8760),_0x18a580[0x3]=(_0x18a580[0x3]||_0x18a580[0x4]||_0x18a580[0x5]||'')['replace'](_0x3a9d06,_0x3f8760),'~='===_0x18a580[0x2]&&(_0x18a580[0x3]='\x20'+_0x18a580[0x3]+'\x20'),_0x18a580['slice'](0x0,0x4);

},'CHILD':function(_0x3711b1){
return _0x3711b1[0x1]=_0x3711b1[0x1]['toLowerCase'](),'nth'===_0x3711b1[0x1]['slice'](0x0,0x3)?(_0x3711b1[0x3]||_0xa8bc1e['error'](_0x3711b1[0x0]),_0x3711b1[0x4]=+(_0x3711b1[0x4]?_0x3711b1[0x5]+(_0x3711b1[0x6]||0x1):0x2*('even'===_0x3711b1[0x3]||'odd'===_0x3711b1[0x3])),_0x3711b1[0x5]=+(_0x3711b1[0x7]+_0x3711b1[0x8]||'odd'===_0x3711b1[0x3])):_0x3711b1[0x3]&&_0xa8bc1e['error'](_0x3711b1[0x0]),_0x3711b1;

},'PSEUDO':function(_0x51414c){
var _0x105d87,_0x354cde=!_0x51414c[0x6]&&_0x51414c[0x2];
return _0x39f673['CHILD']['test'](_0x51414c[0x0])?null:(_0x51414c[0x3]?_0x51414c[0x2]=_0x51414c[0x4]||_0x51414c[0x5]||'':_0x354cde&&_0xf36a62['test'](_0x354cde)&&(_0x105d87=_0x14aa8e(_0x354cde,!0x0))&&(_0x105d87=_0x354cde['indexOf'](')',_0x354cde['length']-_0x105d87)-_0x354cde['length'])&&(_0x51414c[0x0]=_0x51414c[0x0]['slice'](0x0,_0x105d87),_0x51414c[0x2]=_0x354cde['slice'](0x0,_0x105d87)),_0x51414c['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4d29bc){
var _0x27b743=_0x4d29bc['replace'](_0x3a9d06,_0x3f8760)['toLowerCase']();
return'*'===_0x4d29bc?function(){
return!0x0;

}:function(_0x5f2ba0){
return _0x5f2ba0['nodeName']&&_0x5f2ba0['nodeName']['toLowerCase']()===_0x27b743;

};

},'CLASS':function(_0x1d68bb){
var _0x418f82=_0x151cd8[_0x1d68bb+'\x20'];
return _0x418f82||(_0x418f82=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1d68bb+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x151cd8(_0x1d68bb,function(_0x27fc40){
return _0x418f82['test']('string'==typeof _0x27fc40['className']&&_0x27fc40['className']||'undefined'!=typeof _0x27fc40['getAttribute']&&_0x27fc40['getAttribute']('class')||'');

});

},'ATTR':function(_0x364ec3,_0x516f0a,_0x5166b7){
return function(_0x3dd350){
return _0x3dd350=_0xa8bc1e['attr'](_0x3dd350,_0x364ec3),null==_0x3dd350?'!='===_0x516f0a:!_0x516f0a||(_0x3dd350+='','='===_0x516f0a?_0x3dd350===_0x5166b7:'!='===_0x516f0a?_0x3dd350!==_0x5166b7:'^='===_0x516f0a?_0x5166b7&&0x0===_0x3dd350['indexOf'](_0x5166b7):'*='===_0x516f0a?_0x5166b7&&-0x1<_0x3dd350['indexOf'](_0x5166b7):'$='===_0x516f0a?_0x5166b7&&_0x3dd350['slice'](-_0x5166b7['length'])===_0x5166b7:'~='===_0x516f0a?-0x1<('\x20'+_0x3dd350['replace'](_0x3f665d,'\x20')+'\x20')['indexOf'](_0x5166b7):'|='===_0x516f0a&&(_0x3dd350===_0x5166b7||_0x3dd350['slice'](0x0,_0x5166b7['length']+0x1)===_0x5166b7+'-'));

};

},'CHILD':function(_0x600317,_0x1e30d0,_0x568987,_0x5f3e80,_0x340514){
var _0x28a6bb='nth'!==_0x600317['slice'](0x0,0x3),_0x409bff='last'!==_0x600317['slice'](-0x4),_0x31506b='of-type'===_0x1e30d0;
return 0x1===_0x5f3e80&&0x0===_0x340514?function(_0x1c63f3){
return!!_0x1c63f3['parentNode'];

}:function(_0x317683,_0x1d988a,_0x244f36){
var _0x5a931e,_0x35924e,_0x55a913,_0x4a089c,_0x3c13a1,_0x3a55f7;
_0x1d988a=_0x28a6bb!==_0x409bff?'nextSibling':'previousSibling';
var _0x4e4923=_0x317683['parentNode'],_0x56d837=_0x31506b&&_0x317683['nodeName']['toLowerCase']();
_0x244f36=!_0x244f36&&!_0x31506b;
var _0x3bd948=!0x1;
if(_0x4e4923){
if(_0x28a6bb){
for(;
_0x1d988a;
){
for(_0x4a089c=_0x317683;
_0x4a089c=_0x4a089c[_0x1d988a];
)if(_0x31506b?_0x4a089c['nodeName']['toLowerCase']()===_0x56d837:0x1===_0x4a089c['nodeType'])return!0x1;
_0x3a55f7=_0x1d988a='only'===_0x600317&&!_0x3a55f7&&'nextSibling';

}return!0x0;

}if(_0x3a55f7=[_0x409bff?_0x4e4923['firstChild']:_0x4e4923['lastChild']],_0x409bff&&_0x244f36){
_0x4a089c=_0x4e4923,_0x55a913=_0x4a089c[_0x2011a5]||(_0x4a089c[_0x2011a5]={

}),_0x35924e=_0x55a913[_0x4a089c['uniqueID']]||(_0x55a913[_0x4a089c['uniqueID']]={

}),_0x5a931e=_0x35924e[_0x600317]||[],_0x3bd948=(_0x3c13a1=_0x5a931e[0x0]===_0x50af16&&_0x5a931e[0x1])&&_0x5a931e[0x2];
for(_0x4a089c=_0x3c13a1&&_0x4e4923['childNodes'][_0x3c13a1];
_0x4a089c=++_0x3c13a1&&_0x4a089c&&_0x4a089c[_0x1d988a]||(_0x3bd948=_0x3c13a1=0x0)||_0x3a55f7['pop']();
)if(0x1===_0x4a089c['nodeType']&&++_0x3bd948&&_0x4a089c===_0x317683){
_0x35924e[_0x600317]=[_0x50af16,_0x3c13a1,_0x3bd948];
break;

}
}else{
if(_0x244f36&&(_0x4a089c=_0x317683,_0x55a913=_0x4a089c[_0x2011a5]||(_0x4a089c[_0x2011a5]={

}),_0x35924e=_0x55a913[_0x4a089c['uniqueID']]||(_0x55a913[_0x4a089c['uniqueID']]={

}),_0x5a931e=_0x35924e[_0x600317]||[],_0x3c13a1=_0x5a931e[0x0]===_0x50af16&&_0x5a931e[0x1],_0x3bd948=_0x3c13a1),!0x1===_0x3bd948){
for(;
(_0x4a089c=++_0x3c13a1&&_0x4a089c&&_0x4a089c[_0x1d988a]||(_0x3bd948=_0x3c13a1=0x0)||_0x3a55f7['pop']())&&(!(_0x31506b?_0x4a089c['nodeName']['toLowerCase']()===_0x56d837:0x1===_0x4a089c['nodeType'])||!++_0x3bd948||!(_0x244f36&&(_0x55a913=_0x4a089c[_0x2011a5]||(_0x4a089c[_0x2011a5]={

}),_0x35924e=_0x55a913[_0x4a089c['uniqueID']]||(_0x55a913[_0x4a089c['uniqueID']]={

}),_0x35924e[_0x600317]=[_0x50af16,_0x3bd948]),_0x4a089c===_0x317683));
);

}
}return _0x3bd948-=_0x340514,_0x3bd948===_0x5f3e80||0x0===_0x3bd948%_0x5f3e80&&0x0<=_0x3bd948/_0x5f3e80;

}
};

},'PSEUDO':function(_0x172e92,_0x42b804){
var _0x28c072,_0x344dbd=_0x46b685['pseudos'][_0x172e92]||_0x46b685['setFilters'][_0x172e92['toLowerCase']()]||_0xa8bc1e['error']('unsupported\x20pseudo:\x20'+_0x172e92);
return _0x344dbd[_0x2011a5]?_0x344dbd(_0x42b804):0x1<_0x344dbd['length']?(_0x28c072=[_0x172e92,_0x172e92,'',_0x42b804],_0x46b685['setFilters']['hasOwnProperty'](_0x172e92['toLowerCase']())?_0x3ea9ee(function(_0x510d00,_0x18136b){
for(var _0x184783,_0x5685c2=_0x344dbd(_0x510d00,_0x42b804),_0x12cb85=_0x5685c2['length'];
_0x12cb85--;
)_0x184783=_0x34f125(_0x510d00,_0x5685c2[_0x12cb85]),_0x510d00[_0x184783]=!(_0x18136b[_0x184783]=_0x5685c2[_0x12cb85]);

}):function(_0x3b5a48){
return _0x344dbd(_0x3b5a48,0x0,_0x28c072);

}):_0x344dbd;

}
},'pseudos':{
'not':_0x3ea9ee(function(_0x55bb2b){
var _0x1ba44f=[],_0x34d293=[],_0x4301ee=_0x80669e(_0x55bb2b['replace'](_0x2ec8a6,'$1'));
return _0x4301ee[_0x2011a5]?_0x3ea9ee(function(_0x21c06a,_0x475a50,_0x4bc7e7,_0x4c7b93){
var _0x56048e;
_0x4bc7e7=_0x4301ee(_0x21c06a,null,_0x4c7b93,[]);
for(_0x4c7b93=_0x21c06a['length'];
_0x4c7b93--;
)(_0x56048e=_0x4bc7e7[_0x4c7b93])&&(_0x21c06a[_0x4c7b93]=!(_0x475a50[_0x4c7b93]=_0x56048e));

}):function(_0x120304,_0x2174dc,_0x190306){
return _0x1ba44f[0x0]=_0x120304,_0x4301ee(_0x1ba44f,null,_0x190306,_0x34d293),_0x1ba44f[0x0]=null,!_0x34d293['pop']();

};

}),'has':_0x3ea9ee(function(_0x10a3f3){
return function(_0x200d07){
return 0x0<_0xa8bc1e(_0x10a3f3,_0x200d07)['length'];

};

}),'contains':_0x3ea9ee(function(_0x3e2a06){
return _0x3e2a06=_0x3e2a06['replace'](_0x3a9d06,_0x3f8760),function(_0x1f9195){
return-0x1<(_0x1f9195['textContent']||_0x1f9195['innerText']||_0x1bf0af(_0x1f9195))['indexOf'](_0x3e2a06);

};

}),'lang':_0x3ea9ee(function(_0x1e7731){
return _0x5c8c7f['test'](_0x1e7731||'')||_0xa8bc1e['error']('unsupported\x20lang:\x20'+_0x1e7731),_0x1e7731=_0x1e7731['replace'](_0x3a9d06,_0x3f8760)['toLowerCase'](),function(_0x51293c){
var _0x3dd463;
do if(_0x3dd463=_0x1cd3a7?_0x51293c['lang']:_0x51293c['getAttribute']('xml:lang')||_0x51293c['getAttribute']('lang'))return _0x3dd463=_0x3dd463['toLowerCase'](),_0x3dd463===_0x1e7731||0x0===_0x3dd463['indexOf'](_0x1e7731+'-');
while((_0x51293c=_0x51293c['parentNode'])&&0x1===_0x51293c['nodeType']);
return!0x1;

};

}),'target':function(_0x2eb9e3){
var _0x1f4882=_0x29e157['location']&&_0x29e157['location']['hash'];
return _0x1f4882&&_0x1f4882['slice'](0x1)===_0x2eb9e3['id'];

},'root':function(_0xf35d57){
return _0xf35d57===_0x3be979;

},'focus':function(_0x53a141){
return _0x53a141===_0x1965de['activeElement']&&(!_0x1965de['hasFocus']||_0x1965de['hasFocus']())&&!(!_0x53a141['type']&&!_0x53a141['href']&&!~_0x53a141['tabIndex']);

},'enabled':_0x5a66d2(!0x1),'disabled':_0x5a66d2(!0x0),'checked':function(_0x5b8f5d){
var _0xe0b76d=_0x5b8f5d['nodeName']['toLowerCase']();
return'input'===_0xe0b76d&&!!_0x5b8f5d['checked']||'option'===_0xe0b76d&&!!_0x5b8f5d['selected'];

},'selected':function(_0x202034){
return _0x202034['parentNode']&&_0x202034['parentNode']['selectedIndex'],!0x0===_0x202034['selected'];

},'empty':function(_0x2b665a){
for(_0x2b665a=_0x2b665a['firstChild'];
_0x2b665a;
_0x2b665a=_0x2b665a['nextSibling'])if(0x6>_0x2b665a['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x308e23){
return!_0x46b685['pseudos']['empty'](_0x308e23);

},'header':function(_0xf1f08c){
return _0x1c46d3['test'](_0xf1f08c['nodeName']);

},'input':function(_0x3d6335){
return _0x31403a['test'](_0x3d6335['nodeName']);

},'button':function(_0x57c0c1){
var _0x52a9cf=_0x57c0c1['nodeName']['toLowerCase']();
return'input'===_0x52a9cf&&'button'===_0x57c0c1['type']||'button'===_0x52a9cf;

},'text':function(_0x99f496){
var _0xa5a4d9;
return'input'===_0x99f496['nodeName']['toLowerCase']()&&'text'===_0x99f496['type']&&(null==(_0xa5a4d9=_0x99f496['getAttribute']('type'))||'text'===_0xa5a4d9['toLowerCase']());

},'first':_0x46f289(function(){
return[0x0];

}),'last':_0x46f289(function(_0x19f770,_0x14a884){
return[_0x14a884-0x1];

}),'eq':_0x46f289(function(_0x3c7c63,_0x1529a2,_0x279ad5){
return[0x0>_0x279ad5?_0x279ad5+_0x1529a2:_0x279ad5];

}),'even':_0x46f289(function(_0x3965e3,_0x58d75f){
for(var _0x375106=0x0;
_0x375106<_0x58d75f;
_0x375106+=0x2)_0x3965e3['push'](_0x375106);
return _0x3965e3;

}),'odd':_0x46f289(function(_0x399c11,_0x82431){
for(var _0xa079a8=0x1;
_0xa079a8<_0x82431;
_0xa079a8+=0x2)_0x399c11['push'](_0xa079a8);
return _0x399c11;

}),'lt':_0x46f289(function(_0x221399,_0x2b56fe,_0x31913e){
for(_0x2b56fe=0x0>_0x31913e?_0x31913e+_0x2b56fe:_0x31913e;
0x0<=--_0x2b56fe;
)_0x221399['push'](_0x2b56fe);
return _0x221399;

}),'gt':_0x46f289(function(_0x7025b3,_0x122cbf,_0x248837){
for(_0x248837=0x0>_0x248837?_0x248837+_0x122cbf:_0x248837;
++_0x248837<_0x122cbf;
)_0x7025b3['push'](_0x248837);
return _0x7025b3;

})
}
},_0x46b685['pseudos']['nth']=_0x46b685['pseudos']['eq'];
for(_0x4772ed in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x46b685['pseudos'][_0x4772ed]=_0x284895(_0x4772ed);
for(_0x4772ed in{
'submit':!0x0,'reset':!0x0
})_0x46b685['pseudos'][_0x4772ed]=_0x24bfc9(_0x4772ed);
_0x1c4ae2['prototype']=_0x46b685['filters']=_0x46b685['pseudos'],_0x46b685['setFilters']=new _0x1c4ae2(),_0x14aa8e=_0xa8bc1e['tokenize']=function(_0x5d3c8d,_0x56b631){
var _0x3b85e7,_0x4c5196,_0x6379a1,_0xe16e9b,_0x49ddec,_0x193537,_0x4db1a7;
if(_0x49ddec=_0x125ffe[_0x5d3c8d+'\x20'])return _0x56b631?0x0:_0x49ddec['slice'](0x0);
_0x49ddec=_0x5d3c8d,_0x193537=[];
for(_0x4db1a7=_0x46b685['preFilter'];
_0x49ddec;
){
_0x3b85e7&&!(_0x4c5196=_0x404fc4['exec'](_0x49ddec))||(_0x4c5196&&(_0x49ddec=_0x49ddec['slice'](_0x4c5196[0x0]['length'])||_0x49ddec),_0x193537['push'](_0x6379a1=[])),_0x3b85e7=!0x1,(_0x4c5196=_0x5550a7['exec'](_0x49ddec))&&(_0x3b85e7=_0x4c5196['shift'](),_0x6379a1['push']({
'value':_0x3b85e7,'type':_0x4c5196[0x0]['replace'](_0x2ec8a6,'\x20')
}),_0x49ddec=_0x49ddec['slice'](_0x3b85e7['length']));
for(_0xe16e9b in _0x46b685['filter'])!(_0x4c5196=_0x39f673[_0xe16e9b]['exec'](_0x49ddec))||_0x4db1a7[_0xe16e9b]&&!(_0x4c5196=_0x4db1a7[_0xe16e9b](_0x4c5196))||(_0x3b85e7=_0x4c5196['shift'](),_0x6379a1['push']({
'value':_0x3b85e7,'type':_0xe16e9b,'matches':_0x4c5196
}),_0x49ddec=_0x49ddec['slice'](_0x3b85e7['length']));
if(!_0x3b85e7)break;

}return _0x56b631?_0x49ddec['length']:_0x49ddec?_0xa8bc1e['error'](_0x5d3c8d):_0x125ffe(_0x5d3c8d,_0x193537)['slice'](0x0);

},_0x554d49=(_0x80669e=_0xa8bc1e['compile']=function(_0x49c498,_0x313078){
var _0x4b72c1,_0x52ceb6=[],_0x3ac7b1=[],_0x2bdc0c=_0x197aff[_0x49c498+'\x20'];
if(!_0x2bdc0c){
_0x313078||(_0x313078=_0x14aa8e(_0x49c498));
for(_0x4b72c1=_0x313078['length'];
_0x4b72c1--;
)_0x2bdc0c=_0x59f00e(_0x313078[_0x4b72c1]),_0x2bdc0c[_0x2011a5]?_0x52ceb6['push'](_0x2bdc0c):_0x3ac7b1['push'](_0x2bdc0c);
_0x4b72c1=_0x197aff;
var _0xfa89ae=0x0<_0x52ceb6['length'],_0x716bc0=0x0<_0x3ac7b1['length'],_0x2bdc0c=function(_0x535861,_0x1ede28,_0x355227,_0x13c287,_0x2a0f61){
var _0x2e4c4f,_0x4acc3a,_0x395ae6,_0x80065a=0x0,_0x3f5854='0',_0x19e2d3=_0x535861&&[],_0x183aa6=[],_0x31ffaa=_0x587ee2,_0x351274=_0x535861||_0x716bc0&&_0x46b685['find']['TAG']('*',_0x2a0f61),_0x3c1719=_0x50af16+=null==_0x31ffaa?0x1:Math['random']()||0.1,_0x1195b7=_0x351274['length'];
for(_0x2a0f61&&(_0x587ee2=_0x1ede28===_0x1965de||_0x1ede28||_0x2a0f61);
_0x3f5854!==_0x1195b7&&null!=(_0x2e4c4f=_0x351274[_0x3f5854]);
_0x3f5854++){
if(_0x716bc0&&_0x2e4c4f){
_0x4acc3a=0x0;
for(_0x1ede28||_0x2e4c4f['ownerDocument']===_0x1965de||(_0x2ec942(_0x2e4c4f),_0x355227=!_0x1cd3a7);
_0x395ae6=_0x3ac7b1[_0x4acc3a++];
)if(_0x395ae6(_0x2e4c4f,_0x1ede28||_0x1965de,_0x355227)){
_0x13c287['push'](_0x2e4c4f);
break;

}_0x2a0f61&&(_0x50af16=_0x3c1719);

}_0xfa89ae&&((_0x2e4c4f=!_0x395ae6&&_0x2e4c4f)&&_0x80065a--,_0x535861&&_0x19e2d3['push'](_0x2e4c4f));

}if(_0x80065a+=_0x3f5854,_0xfa89ae&&_0x3f5854!==_0x80065a){
for(_0x4acc3a=0x0;
_0x395ae6=_0x52ceb6[_0x4acc3a++];
)_0x395ae6(_0x19e2d3,_0x183aa6,_0x1ede28,_0x355227);
if(_0x535861){
if(0x0<_0x80065a){
for(;
_0x3f5854--;
)_0x19e2d3[_0x3f5854]||_0x183aa6[_0x3f5854]||(_0x183aa6[_0x3f5854]=_0x5a8373['call'](_0x13c287));

}_0x183aa6=_0x26f3a8(_0x183aa6);

}_0x1720b6['apply'](_0x13c287,_0x183aa6),_0x2a0f61&&!_0x535861&&0x0<_0x183aa6['length']&&0x1<_0x80065a+_0x52ceb6['length']&&_0xa8bc1e['uniqueSort'](_0x13c287);

}return _0x2a0f61&&(_0x50af16=_0x3c1719,_0x587ee2=_0x31ffaa),_0x19e2d3;

},_0x2bdc0c=_0xfa89ae?_0x3ea9ee(_0x2bdc0c):_0x2bdc0c,_0x2bdc0c=_0x4b72c1(_0x49c498,_0x2bdc0c);
_0x2bdc0c['selector']=_0x49c498;

}return _0x2bdc0c;

},_0x7b74f2=_0xa8bc1e['select']=function(_0x155fae,_0x5cbc6d,_0x333792,_0x35fc6a){
var _0x411284,_0x460e6,_0x52255e,_0x1c107c,_0x3e08c5,_0x4bb4c6='function'==typeof _0x155fae&&_0x155fae,_0x436b97=!_0x35fc6a&&_0x14aa8e(_0x155fae=_0x4bb4c6['selector']||_0x155fae);
if(_0x333792=_0x333792||[],0x1===_0x436b97['length']){
if(_0x460e6=_0x436b97[0x0]=_0x436b97[0x0]['slice'](0x0),0x2<_0x460e6['length']&&'ID'===(_0x52255e=_0x460e6[0x0])['type']&&0x9===_0x5cbc6d['nodeType']&&_0x1cd3a7&&_0x46b685['relative'][_0x460e6[0x1]['type']]){
if(_0x5cbc6d=(_0x46b685['find']['ID'](_0x52255e['matches'][0x0]['replace'](_0x3a9d06,_0x3f8760),_0x5cbc6d)||[])[0x0],!_0x5cbc6d)return _0x333792;
_0x4bb4c6&&(_0x5cbc6d=_0x5cbc6d['parentNode']),_0x155fae=_0x155fae['slice'](_0x460e6['shift']()['value']['length']);

}for(_0x411284=_0x39f673['needsContext']['test'](_0x155fae)?0x0:_0x460e6['length'];
_0x411284--&&!(_0x52255e=_0x460e6[_0x411284],_0x46b685['relative'][_0x1c107c=_0x52255e['type']]);
)if((_0x3e08c5=_0x46b685['find'][_0x1c107c])&&(_0x35fc6a=_0x3e08c5(_0x52255e['matches'][0x0]['replace'](_0x3a9d06,_0x3f8760),_0x59b427['test'](_0x460e6[0x0]['type'])&&_0x28ba79(_0x5cbc6d['parentNode'])||_0x5cbc6d))){
if(_0x460e6['splice'](_0x411284,0x1),_0x155fae=_0x35fc6a['length']&&_0x5ee0f2(_0x460e6),!_0x155fae)return _0x1720b6['apply'](_0x333792,_0x35fc6a),_0x333792;
break;

}
}return(_0x4bb4c6||_0x80669e(_0x155fae,_0x436b97))(_0x35fc6a,_0x5cbc6d,!_0x1cd3a7,_0x333792,!_0x5cbc6d||_0x59b427['test'](_0x155fae)&&_0x28ba79(_0x5cbc6d['parentNode'])||_0x5cbc6d),_0x333792;

},_0x4dc92b['sortStable']=_0x2011a5['split']('')['sort'](_0x52c96a)['join']('')===_0x2011a5,_0x4dc92b['detectDuplicates']=!!_0x799c9c,_0x2ec942(),_0x4dc92b['sortDetached']=_0x273c5b(function(_0x13d699){
return 0x1&_0x13d699['compareDocumentPosition'](_0x1965de['createElement']('fieldset'));

}),_0x273c5b(function(_0x1b40d5){
return _0x1b40d5['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1b40d5['firstChild']['getAttribute']('href');

})||_0x30bcbc('type|href|height|width',function(_0x18f6c7,_0x4f100a,_0x46a820){
if(!_0x46a820)return _0x18f6c7['getAttribute'](_0x4f100a,'type'===_0x4f100a['toLowerCase']()?0x1:0x2);

}),_0x4dc92b['attributes']&&_0x273c5b(function(_0x32eb00){
return _0x32eb00['innerHTML']='<input/>',_0x32eb00['firstChild']['setAttribute']('value',''),''===_0x32eb00['firstChild']['getAttribute']('value');

})||_0x30bcbc('value',function(_0x1effbf,_0x365da2,_0x3a5c6c){
if(!_0x3a5c6c&&'input'===_0x1effbf['nodeName']['toLowerCase']())return _0x1effbf['defaultValue'];

}),_0x273c5b(function(_0x5a483b){
return null==_0x5a483b['getAttribute']('disabled');

})||_0x30bcbc('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x103887,_0x41238e,_0x1f1c1b){
var _0x15f3d2;
if(!_0x1f1c1b)return!0x0===_0x103887[_0x41238e]?_0x41238e['toLowerCase']():(_0x15f3d2=_0x103887['getAttributeNode'](_0x41238e))&&_0x15f3d2['specified']?_0x15f3d2['value']:null;

}),_0xa8bc1e),_0x303cd6['find']=_0x554d49,_0x303cd6['expr']=_0x554d49['selectors'],_0x303cd6['expr'][':']=_0x303cd6['expr']['pseudos'],_0x303cd6['uniqueSort']=_0x303cd6['unique']=_0x554d49['uniqueSort'],_0x303cd6['text']=_0x554d49['getText'],_0x303cd6['isXMLDoc']=_0x554d49['isXML'],_0x303cd6['contains']=_0x554d49['contains'],_0x303cd6['escapeSelector']=_0x554d49['escape'];
var _0x51e88f=function(_0x402536,_0x1ae510,_0x382b18){
for(var _0x373997=[],_0x46997e=void 0x0!==_0x382b18;
(_0x402536=_0x402536[_0x1ae510])&&0x9!==_0x402536['nodeType'];
)if(0x1===_0x402536['nodeType']){
if(_0x46997e&&_0x303cd6(_0x402536)['is'](_0x382b18))break;
_0x373997['push'](_0x402536);

}return _0x373997;

},_0x2054eb=function(_0x47bd42,_0x2ad4b1){
for(var _0x53130f=[];
_0x47bd42;
_0x47bd42=_0x47bd42['nextSibling'])0x1===_0x47bd42['nodeType']&&_0x47bd42!==_0x2ad4b1&&_0x53130f['push'](_0x47bd42);
return _0x53130f;

},_0xda3300=_0x303cd6['expr']['match']['needsContext'],_0x250067=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x494650=/^.[^:#\[\.,]*$/;
_0x303cd6['filter']=function(_0x4c5775,_0x2c4418,_0xd0398b){
var _0x1cb9fd=_0x2c4418[0x0];
return _0xd0398b&&(_0x4c5775=':not('+_0x4c5775+')'),0x1===_0x2c4418['length']&&0x1===_0x1cb9fd['nodeType']?_0x303cd6['find']['matchesSelector'](_0x1cb9fd,_0x4c5775)?[_0x1cb9fd]:[]:_0x303cd6['find']['matches'](_0x4c5775,_0x303cd6['grep'](_0x2c4418,function(_0x32c683){
return 0x1===_0x32c683['nodeType'];

}));

},_0x303cd6['fn']['extend']({
'find':function(_0x50df1f){
var _0x3a4eb4,_0x18dfb9,_0x3cf560=this['length'],_0x50654f=this;
if('string'!=typeof _0x50df1f)return this['pushStack'](_0x303cd6(_0x50df1f)['filter'](function(){
for(_0x3a4eb4=0x0;
_0x3a4eb4<_0x3cf560;
_0x3a4eb4++)if(_0x303cd6['contains'](_0x50654f[_0x3a4eb4],this))return!0x0;

}));
_0x18dfb9=this['pushStack']([]);
for(_0x3a4eb4=0x0;
_0x3a4eb4<_0x3cf560;
_0x3a4eb4++)_0x303cd6['find'](_0x50df1f,_0x50654f[_0x3a4eb4],_0x18dfb9);
return 0x1<_0x3cf560?_0x303cd6['uniqueSort'](_0x18dfb9):_0x18dfb9;

},'filter':function(_0x33a169){
return this['pushStack'](_0x4cc2a8(this,_0x33a169||[],!0x1));

},'not':function(_0x502988){
return this['pushStack'](_0x4cc2a8(this,_0x502988||[],!0x0));

},'is':function(_0x58a2e6){
return!!_0x4cc2a8(this,'string'==typeof _0x58a2e6&&_0xda3300['test'](_0x58a2e6)?_0x303cd6(_0x58a2e6):_0x58a2e6||[],!0x1)['length'];

}
});
var _0x31e987,_0x5d669a=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x303cd6['fn']['init']=function(_0x5c086d,_0x2ebee4,_0x2d120c){
var _0x43d372,_0xd55608;
if(!_0x5c086d)return this;
if(_0x2d120c=_0x2d120c||_0x31e987,'string'==typeof _0x5c086d){
if(_0x43d372='<'===_0x5c086d[0x0]&&'>'===_0x5c086d[_0x5c086d['length']-0x1]&&0x3<=_0x5c086d['length']?[null,_0x5c086d,null]:_0x5d669a['exec'](_0x5c086d),!_0x43d372||!_0x43d372[0x1]&&_0x2ebee4)return!_0x2ebee4||_0x2ebee4['jquery']?(_0x2ebee4||_0x2d120c)['find'](_0x5c086d):this['constructor'](_0x2ebee4)['find'](_0x5c086d);
if(_0x43d372[0x1]){
if(_0x2ebee4=_0x2ebee4 instanceof _0x303cd6?_0x2ebee4[0x0]:_0x2ebee4,_0x303cd6['merge'](this,_0x303cd6['parseHTML'](_0x43d372[0x1],_0x2ebee4&&_0x2ebee4['nodeType']?_0x2ebee4['ownerDocument']||_0x2ebee4:_0x3b86bb,!0x0)),_0x250067['test'](_0x43d372[0x1])&&_0x303cd6['isPlainObject'](_0x2ebee4)){
for(_0x43d372 in _0x2ebee4)_0x303cd6['isFunction'](this[_0x43d372])?this[_0x43d372](_0x2ebee4[_0x43d372]):this['attr'](_0x43d372,_0x2ebee4[_0x43d372]);

}return this;

}return _0xd55608=_0x3b86bb['getElementById'](_0x43d372[0x2]),_0xd55608&&(this[0x0]=_0xd55608,this['length']=0x1),this;

}return _0x5c086d['nodeType']?(this[0x0]=_0x5c086d,this['length']=0x1,this):_0x303cd6['isFunction'](_0x5c086d)?void 0x0!==_0x2d120c['ready']?_0x2d120c['ready'](_0x5c086d):_0x5c086d(_0x303cd6):_0x303cd6['makeArray'](_0x5c086d,this);

})['prototype']=_0x303cd6['fn'],_0x31e987=_0x303cd6(_0x3b86bb);
var _0x483bea=/^(?:parents|prev(?:Until|All))/,_0x2af73a={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x303cd6['fn']['extend']({
'has':function(_0x2c0c8a){
var _0x3d47b1=_0x303cd6(_0x2c0c8a,this),_0xc3b884=_0x3d47b1['length'];
return this['filter'](function(){
for(var _0x167fc5=0x0;
_0x167fc5<_0xc3b884;
_0x167fc5++)if(_0x303cd6['contains'](this,_0x3d47b1[_0x167fc5]))return!0x0;

});

},'closest':function(_0x40e93f,_0x5bec1c){
var _0xf91914,_0x398fc8=0x0,_0x324c54=this['length'],_0x3ab141=[],_0x8824ef='string'!=typeof _0x40e93f&&_0x303cd6(_0x40e93f);
if(!_0xda3300['test'](_0x40e93f)){
for(;
_0x398fc8<_0x324c54;
_0x398fc8++)for(_0xf91914=this[_0x398fc8];
_0xf91914&&_0xf91914!==_0x5bec1c;
_0xf91914=_0xf91914['parentNode'])if(0xb>_0xf91914['nodeType']&&(_0x8824ef?-0x1<_0x8824ef['index'](_0xf91914):0x1===_0xf91914['nodeType']&&_0x303cd6['find']['matchesSelector'](_0xf91914,_0x40e93f))){
_0x3ab141['push'](_0xf91914);
break;

}
}return this['pushStack'](0x1<_0x3ab141['length']?_0x303cd6['uniqueSort'](_0x3ab141):_0x3ab141);

},'index':function(_0x1aa8e9){
return _0x1aa8e9?'string'==typeof _0x1aa8e9?_0x40efad['call'](_0x303cd6(_0x1aa8e9),this[0x0]):_0x40efad['call'](this,_0x1aa8e9['jquery']?_0x1aa8e9[0x0]:_0x1aa8e9):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1787ad,_0x2f37a7){
return this['pushStack'](_0x303cd6['uniqueSort'](_0x303cd6['merge'](this['get'](),_0x303cd6(_0x1787ad,_0x2f37a7))));

},'addBack':function(_0x37992c){
return this['add'](null==_0x37992c?this['prevObject']:this['prevObject']['filter'](_0x37992c));

}
}),_0x303cd6['each']({
'parent':function(_0x217d20){
return(_0x217d20=_0x217d20['parentNode'])&&0xb!==_0x217d20['nodeType']?_0x217d20:null;

},'parents':function(_0x43bd50){
return _0x51e88f(_0x43bd50,'parentNode');

},'parentsUntil':function(_0x472790,_0x1dea5a,_0x9bf812){
return _0x51e88f(_0x472790,'parentNode',_0x9bf812);

},'next':function(_0x542fcb){
return _0x23cf09(_0x542fcb,'nextSibling');

},'prev':function(_0x2df9ee){
return _0x23cf09(_0x2df9ee,'previousSibling');

},'nextAll':function(_0x163803){
return _0x51e88f(_0x163803,'nextSibling');

},'prevAll':function(_0x2afff1){
return _0x51e88f(_0x2afff1,'previousSibling');

},'nextUntil':function(_0x28adee,_0x446715,_0x39796a){
return _0x51e88f(_0x28adee,'nextSibling',_0x39796a);

},'prevUntil':function(_0x421152,_0x26eece,_0x54f03a){
return _0x51e88f(_0x421152,'previousSibling',_0x54f03a);

},'siblings':function(_0xd8a1be){
return _0x2054eb((_0xd8a1be['parentNode']||{

})['firstChild'],_0xd8a1be);

},'children':function(_0x829e97){
return _0x2054eb(_0x829e97['firstChild']);

},'contents':function(_0x320ede){
return _0x16f7e1(_0x320ede,'iframe')?_0x320ede['contentDocument']:(_0x16f7e1(_0x320ede,'template')&&(_0x320ede=_0x320ede['content']||_0x320ede),_0x303cd6['merge']([],_0x320ede['childNodes']));

}
},function(_0x328a3c,_0x510ea3){
_0x303cd6['fn'][_0x328a3c]=function(_0x6c7bf2,_0xb8a759){
var _0x16aa3c=_0x303cd6['map'](this,_0x510ea3,_0x6c7bf2);
return'Until'!==_0x328a3c['slice'](-0x5)&&(_0xb8a759=_0x6c7bf2),_0xb8a759&&'string'==typeof _0xb8a759&&(_0x16aa3c=_0x303cd6['filter'](_0xb8a759,_0x16aa3c)),0x1<this['length']&&(_0x2af73a[_0x328a3c]||_0x303cd6['uniqueSort'](_0x16aa3c),_0x483bea['test'](_0x328a3c)&&_0x16aa3c['reverse']()),this['pushStack'](_0x16aa3c);

};

});
var _0x286b65=/[^\x20\t\r\n\f]+/g;
_0x303cd6['Callbacks']=function(_0x64f470){
var _0x48fe24;
if('string'==typeof _0x64f470){
var _0x549cca={

};
_0x48fe24=(_0x303cd6['each'](_0x64f470['match'](_0x286b65)||[],function(_0x5ac8fd,_0x9e47f){
_0x549cca[_0x9e47f]=!0x0;

}),_0x549cca);

}else _0x48fe24=_0x303cd6['extend']({

},_0x64f470);
_0x64f470=_0x48fe24;
var _0x27e900,_0x3e6529,_0x1e4830,_0x173b0c,_0x19aaad=[],_0xbea615=[],_0x5f2aed=-0x1,_0x27037a=function(){
_0x173b0c=_0x173b0c||_0x64f470['once'];
for(_0x1e4830=_0x27e900=!0x0;
_0xbea615['length'];
_0x5f2aed=-0x1)for(_0x3e6529=_0xbea615['shift']();
++_0x5f2aed<_0x19aaad['length'];
)!0x1===_0x19aaad[_0x5f2aed]['apply'](_0x3e6529[0x0],_0x3e6529[0x1])&&_0x64f470['stopOnFalse']&&(_0x5f2aed=_0x19aaad['length'],_0x3e6529=!0x1);
_0x64f470['memory']||(_0x3e6529=!0x1),_0x27e900=!0x1,_0x173b0c&&(_0x19aaad=_0x3e6529?[]:'');

},_0x51a1e7={
'add':function(){
return _0x19aaad&&(_0x3e6529&&!_0x27e900&&(_0x5f2aed=_0x19aaad['length']-0x1,_0xbea615['push'](_0x3e6529)),function _0x51692c(_0x42d449){
_0x303cd6['each'](_0x42d449,function(_0x58d5cb,_0x5d9ad0){
_0x303cd6['isFunction'](_0x5d9ad0)?_0x64f470['unique']&&_0x51a1e7['has'](_0x5d9ad0)||_0x19aaad['push'](_0x5d9ad0):_0x5d9ad0&&_0x5d9ad0['length']&&'string'!==_0x303cd6['type'](_0x5d9ad0)&&_0x51692c(_0x5d9ad0);

});

}(arguments),_0x3e6529&&!_0x27e900&&_0x27037a()),this;

},'remove':function(){
return _0x303cd6['each'](arguments,function(_0x1c2b27,_0x208432){
for(var _0x83e7fe;
-0x1<(_0x83e7fe=_0x303cd6['inArray'](_0x208432,_0x19aaad,_0x83e7fe));
)_0x19aaad['splice'](_0x83e7fe,0x1),_0x83e7fe<=_0x5f2aed&&_0x5f2aed--;

}),this;

},'has':function(_0x12a3d4){
return _0x12a3d4?-0x1<_0x303cd6['inArray'](_0x12a3d4,_0x19aaad):0x0<_0x19aaad['length'];

},'empty':function(){
return _0x19aaad&&(_0x19aaad=[]),this;

},'disable':function(){
return _0x173b0c=_0xbea615=[],_0x19aaad=_0x3e6529='',this;

},'disabled':function(){
return!_0x19aaad;

},'lock':function(){
return _0x173b0c=_0xbea615=[],_0x3e6529||_0x27e900||(_0x19aaad=_0x3e6529=''),this;

},'locked':function(){
return!!_0x173b0c;

},'fireWith':function(_0x374ebd,_0x341005){
return _0x173b0c||(_0x341005=_0x341005||[],_0x341005=[_0x374ebd,_0x341005['slice']?_0x341005['slice']():_0x341005],_0xbea615['push'](_0x341005),_0x27e900||_0x27037a()),this;

},'fire':function(){
return _0x51a1e7['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1e4830;

}
};
return _0x51a1e7;

},_0x303cd6['extend']({
'Deferred':function(_0x36d6fc){
var _0x28da8e=[['notify','progress',_0x303cd6['Callbacks']('memory'),_0x303cd6['Callbacks']('memory'),0x2],['resolve','done',_0x303cd6['Callbacks']('once\x20memory'),_0x303cd6['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x303cd6['Callbacks']('once\x20memory'),_0x303cd6['Callbacks']('once\x20memory'),0x1,'rejected']],_0x398df3='pending',_0x2085cb={
'state':function(){
return _0x398df3;

},'always':function(){
return _0x2c012f['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4f6c98){
return _0x2085cb['then'](null,_0x4f6c98);

},'pipe':function(){
var _0x5dacbc=arguments;
return _0x303cd6['Deferred'](function(_0x93a72b){
_0x303cd6['each'](_0x28da8e,function(_0x401a0e,_0x3894b3){
var _0xa90bbe=_0x303cd6['isFunction'](_0x5dacbc[_0x3894b3[0x4]])&&_0x5dacbc[_0x3894b3[0x4]];
_0x2c012f[_0x3894b3[0x1]](function(){
var _0x553dbb=_0xa90bbe&&_0xa90bbe['apply'](this,arguments);
_0x553dbb&&_0x303cd6['isFunction'](_0x553dbb['promise'])?_0x553dbb['promise']()['progress'](_0x93a72b['notify'])['done'](_0x93a72b['resolve'])['fail'](_0x93a72b['reject']):_0x93a72b[_0x3894b3[0x0]+'With'](this,_0xa90bbe?[_0x553dbb]:arguments);

});

}),_0x5dacbc=null;

})['promise']();

},'then':function(_0x22039c,_0x4c5ba7,_0x396147){
function _0x23ad4d(_0x318528,_0x3922f0,_0x4debe1,_0x5efb9a){
return function(){
var _0xa29c1=this,_0x3a0ac4=arguments,_0xdffa70=function(){
var _0xff8e00,_0x413515;
if(!(_0x318528<_0x55d904)){
if(_0xff8e00=_0x4debe1['apply'](_0xa29c1,_0x3a0ac4),_0xff8e00===_0x3922f0['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x413515=_0xff8e00&&('object'==typeof _0xff8e00||'function'==typeof _0xff8e00)&&_0xff8e00['then'],_0x303cd6['isFunction'](_0x413515)?_0x5efb9a?_0x413515['call'](_0xff8e00,_0x23ad4d(_0x55d904,_0x3922f0,_0x4bd53f,_0x5efb9a),_0x23ad4d(_0x55d904,_0x3922f0,_0x481e24,_0x5efb9a)):(_0x55d904++,_0x413515['call'](_0xff8e00,_0x23ad4d(_0x55d904,_0x3922f0,_0x4bd53f,_0x5efb9a),_0x23ad4d(_0x55d904,_0x3922f0,_0x481e24,_0x5efb9a),_0x23ad4d(_0x55d904,_0x3922f0,_0x4bd53f,_0x3922f0['notifyWith']))):(_0x4debe1!==_0x4bd53f&&(_0xa29c1=void 0x0,_0x3a0ac4=[_0xff8e00]),(_0x5efb9a||_0x3922f0['resolveWith'])(_0xa29c1,_0x3a0ac4));

}
},_0x22f1ac=_0x5efb9a?_0xdffa70:function(){
try{
_0xdffa70();

}catch(_0x35895d){
_0x303cd6['Deferred']['exceptionHook']&&_0x303cd6['Deferred']['exceptionHook'](_0x35895d,_0x22f1ac['stackTrace']),_0x318528+0x1>=_0x55d904&&(_0x4debe1!==_0x481e24&&(_0xa29c1=void 0x0,_0x3a0ac4=[_0x35895d]),_0x3922f0['rejectWith'](_0xa29c1,_0x3a0ac4));

}
};
_0x318528?_0x22f1ac():(_0x303cd6['Deferred']['getStackHook']&&(_0x22f1ac['stackTrace']=_0x303cd6['Deferred']['getStackHook']()),_0x3ac171['setTimeout'](_0x22f1ac));

};

}var _0x55d904=0x0;
return _0x303cd6['Deferred'](function(_0x27dce0){
_0x28da8e[0x0][0x3]['add'](_0x23ad4d(0x0,_0x27dce0,_0x303cd6['isFunction'](_0x396147)?_0x396147:_0x4bd53f,_0x27dce0['notifyWith'])),_0x28da8e[0x1][0x3]['add'](_0x23ad4d(0x0,_0x27dce0,_0x303cd6['isFunction'](_0x22039c)?_0x22039c:_0x4bd53f)),_0x28da8e[0x2][0x3]['add'](_0x23ad4d(0x0,_0x27dce0,_0x303cd6['isFunction'](_0x4c5ba7)?_0x4c5ba7:_0x481e24));

})['promise']();

},'promise':function(_0x4f3adc){
return null!=_0x4f3adc?_0x303cd6['extend'](_0x4f3adc,_0x2085cb):_0x2085cb;

}
},_0x2c012f={

};
return _0x303cd6['each'](_0x28da8e,function(_0x2b898b,_0x25ec34){
var _0x15cf24=_0x25ec34[0x2],_0xdd145=_0x25ec34[0x5];
_0x2085cb[_0x25ec34[0x1]]=_0x15cf24['add'],_0xdd145&&_0x15cf24['add'](function(){
_0x398df3=_0xdd145;

},_0x28da8e[0x3-_0x2b898b][0x2]['disable'],_0x28da8e[0x0][0x2]['lock']),_0x15cf24['add'](_0x25ec34[0x3]['fire']),_0x2c012f[_0x25ec34[0x0]]=function(){
return _0x2c012f[_0x25ec34[0x0]+'With'](this===_0x2c012f?void 0x0:this,arguments),this;

},_0x2c012f[_0x25ec34[0x0]+'With']=_0x15cf24['fireWith'];

}),_0x2085cb['promise'](_0x2c012f),_0x36d6fc&&_0x36d6fc['call'](_0x2c012f,_0x2c012f),_0x2c012f;

},'when':function(_0x288c50){
var _0x16856c=arguments['length'],_0x4a1abf=_0x16856c,_0x1bdfe3=Array(_0x4a1abf),_0x36e267=_0x10fc8d['call'](arguments),_0x4c44e0=_0x303cd6['Deferred'](),_0x5cc99b=function(_0x2f2f27){
return function(_0x32bdbf){
_0x1bdfe3[_0x2f2f27]=this,_0x36e267[_0x2f2f27]=0x1<arguments['length']?_0x10fc8d['call'](arguments):_0x32bdbf,--_0x16856c||_0x4c44e0['resolveWith'](_0x1bdfe3,_0x36e267);

};

};
if(0x1>=_0x16856c&&(_0x1034af(_0x288c50,_0x4c44e0['done'](_0x5cc99b(_0x4a1abf))['resolve'],_0x4c44e0['reject'],!_0x16856c),'pending'===_0x4c44e0['state']()||_0x303cd6['isFunction'](_0x36e267[_0x4a1abf]&&_0x36e267[_0x4a1abf]['then'])))return _0x4c44e0['then']();
for(;
_0x4a1abf--;
)_0x1034af(_0x36e267[_0x4a1abf],_0x5cc99b(_0x4a1abf),_0x4c44e0['reject']);
return _0x4c44e0['promise']();

}
});
var _0x1e6727=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x303cd6['Deferred']['exceptionHook']=function(_0x4db587,_0x5c16c9){
_0x3ac171['console']&&_0x3ac171['console']['warn']&&_0x4db587&&_0x1e6727['test'](_0x4db587['name'])&&_0x3ac171['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4db587['message'],_0x4db587['stack'],_0x5c16c9);

},_0x303cd6['readyException']=function(_0x21edbc){
_0x3ac171['setTimeout'](function(){
throw _0x21edbc;

});

};
var _0x2885e6=_0x303cd6['Deferred']();
_0x303cd6['fn']['ready']=function(_0x304d5b){
return _0x2885e6['then'](_0x304d5b)['catch'](function(_0xdeb06){
_0x303cd6['readyException'](_0xdeb06);

}),this;

},_0x303cd6['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x57aad8){
(!0x0===_0x57aad8?--_0x303cd6['readyWait']:_0x303cd6['isReady'])||(_0x303cd6['isReady']=!0x0,!0x0!==_0x57aad8&&0x0<--_0x303cd6['readyWait']||_0x2885e6['resolveWith'](_0x3b86bb,[_0x303cd6]));

}
}),_0x303cd6['ready']['then']=_0x2885e6['then'],'complete'===_0x3b86bb['readyState']||'loading'!==_0x3b86bb['readyState']&&!_0x3b86bb['documentElement']['doScroll']?_0x3ac171['setTimeout'](_0x303cd6['ready']):(_0x3b86bb['addEventListener']('DOMContentLoaded',_0x1ea5f4),_0x3ac171['addEventListener']('load',_0x1ea5f4));
var _0x563797=function(_0x6cd698,_0x3350ae,_0x3a891a,_0x26d00f,_0x55cc4e,_0x4cbaf8,_0x1b3f63){
var _0x5c07f7=0x0,_0x41cf18=_0x6cd698['length'],_0x5a712f=null==_0x3a891a;
if('object'===_0x303cd6['type'](_0x3a891a)){
for(_0x5c07f7 in(_0x55cc4e=!0x0,_0x3a891a))_0x563797(_0x6cd698,_0x3350ae,_0x5c07f7,_0x3a891a[_0x5c07f7],!0x0,_0x4cbaf8,_0x1b3f63);

}else{
if(void 0x0!==_0x26d00f&&(_0x55cc4e=!0x0,_0x303cd6['isFunction'](_0x26d00f)||(_0x1b3f63=!0x0),_0x5a712f&&(_0x1b3f63?(_0x3350ae['call'](_0x6cd698,_0x26d00f),_0x3350ae=null):(_0x5a712f=_0x3350ae,_0x3350ae=function(_0xe50815,_0x340638,_0x38cc37){
return _0x5a712f['call'](_0x303cd6(_0xe50815),_0x38cc37);

})),_0x3350ae)){
for(;
_0x5c07f7<_0x41cf18;
_0x5c07f7++)_0x3350ae(_0x6cd698[_0x5c07f7],_0x3a891a,_0x1b3f63?_0x26d00f:_0x26d00f['call'](_0x6cd698[_0x5c07f7],_0x5c07f7,_0x3350ae(_0x6cd698[_0x5c07f7],_0x3a891a)));

}
}return _0x55cc4e?_0x6cd698:_0x5a712f?_0x3350ae['call'](_0x6cd698):_0x41cf18?_0x3350ae(_0x6cd698[0x0],_0x3a891a):_0x4cbaf8;

},_0x4c8b78=function(_0x3e272c){
return 0x1===_0x3e272c['nodeType']||0x9===_0x3e272c['nodeType']||!+_0x3e272c['nodeType'];

};
_0x468d08['uid']=0x1,_0x468d08['prototype']={
'cache':function(_0x2542fd){
var _0x141e2a=_0x2542fd[this['expando']];
return _0x141e2a||(_0x141e2a={

},_0x4c8b78(_0x2542fd)&&(_0x2542fd['nodeType']?_0x2542fd[this['expando']]=_0x141e2a:Object['defineProperty'](_0x2542fd,this['expando'],{
'value':_0x141e2a,'configurable':!0x0
}))),_0x141e2a;

},'set':function(_0x467c5f,_0x2701a5,_0x175ba1){
var _0x350b08;
_0x467c5f=this['cache'](_0x467c5f);
if('string'==typeof _0x2701a5)_0x467c5f[_0x303cd6['camelCase'](_0x2701a5)]=_0x175ba1;
else{
for(_0x350b08 in _0x2701a5)_0x467c5f[_0x303cd6['camelCase'](_0x350b08)]=_0x2701a5[_0x350b08];

}return _0x467c5f;

},'get':function(_0x147c8a,_0x483caa){
return void 0x0===_0x483caa?this['cache'](_0x147c8a):_0x147c8a[this['expando']]&&_0x147c8a[this['expando']][_0x303cd6['camelCase'](_0x483caa)];

},'access':function(_0x96b47a,_0xe38e97,_0x49415d){
return void 0x0===_0xe38e97||_0xe38e97&&'string'==typeof _0xe38e97&&void 0x0===_0x49415d?this['get'](_0x96b47a,_0xe38e97):(this['set'](_0x96b47a,_0xe38e97,_0x49415d),void 0x0!==_0x49415d?_0x49415d:_0xe38e97);

},'remove':function(_0x4c4f53,_0x4608c6){
var _0x2cd56c,_0x4ec33f=_0x4c4f53[this['expando']];
if(void 0x0!==_0x4ec33f){
if(void 0x0!==_0x4608c6){
Array['isArray'](_0x4608c6)?_0x4608c6=_0x4608c6['map'](_0x303cd6['camelCase']):(_0x4608c6=_0x303cd6['camelCase'](_0x4608c6),_0x4608c6=_0x4608c6 in _0x4ec33f?[_0x4608c6]:_0x4608c6['match'](_0x286b65)||[]);
for(_0x2cd56c=_0x4608c6['length'];
_0x2cd56c--;
)delete _0x4ec33f[_0x4608c6[_0x2cd56c]];

}(void 0x0===_0x4608c6||_0x303cd6['isEmptyObject'](_0x4ec33f))&&(_0x4c4f53['nodeType']?_0x4c4f53[this['expando']]=void 0x0:delete _0x4c4f53[this['expando']]);

}
},'hasData':function(_0x2b9052){
return _0x2b9052=_0x2b9052[this['expando']],void 0x0!==_0x2b9052&&!_0x303cd6['isEmptyObject'](_0x2b9052);

}
};
var _0x59610e=new _0x468d08(),_0x437a6d=new _0x468d08(),_0x44e7f2=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x128391=/[A-Z]/g;
_0x303cd6['extend']({
'hasData':function(_0x5d1564){
return _0x437a6d['hasData'](_0x5d1564)||_0x59610e['hasData'](_0x5d1564);

},'data':function(_0x32ad13,_0x3d9cb1,_0x5df66f){
return _0x437a6d['access'](_0x32ad13,_0x3d9cb1,_0x5df66f);

},'removeData':function(_0x36201a,_0x36ac2d){
_0x437a6d['remove'](_0x36201a,_0x36ac2d);

},'_data':function(_0x2b0637,_0x8d671e,_0x483d07){
return _0x59610e['access'](_0x2b0637,_0x8d671e,_0x483d07);

},'_removeData':function(_0x27c107,_0x52c946){
_0x59610e['remove'](_0x27c107,_0x52c946);

}
}),_0x303cd6['fn']['extend']({
'data':function(_0x233970,_0x95eb6e){
var _0x34f31e,_0x30678c,_0x11630c,_0x38e7ec=this[0x0],_0x422e1a=_0x38e7ec&&_0x38e7ec['attributes'];
if(void 0x0===_0x233970){
if(this['length']&&(_0x11630c=_0x437a6d['get'](_0x38e7ec),0x1===_0x38e7ec['nodeType']&&!_0x59610e['get'](_0x38e7ec,'hasDataAttrs'))){
for(_0x34f31e=_0x422e1a['length'];
_0x34f31e--;
)_0x422e1a[_0x34f31e]&&(_0x30678c=_0x422e1a[_0x34f31e]['name'],0x0===_0x30678c['indexOf']('data-')&&(_0x30678c=_0x303cd6['camelCase'](_0x30678c['slice'](0x5)),_0x206ba1(_0x38e7ec,_0x30678c,_0x11630c[_0x30678c])));
_0x59610e['set'](_0x38e7ec,'hasDataAttrs',!0x0);

}return _0x11630c;

}return'object'==typeof _0x233970?this['each'](function(){
_0x437a6d['set'](this,_0x233970);

}):_0x563797(this,function(_0x37abfc){
var _0x5a8c8d;
if(_0x38e7ec&&void 0x0===_0x37abfc){
if((_0x5a8c8d=_0x437a6d['get'](_0x38e7ec,_0x233970),void 0x0!==_0x5a8c8d)||(_0x5a8c8d=_0x206ba1(_0x38e7ec,_0x233970),void 0x0!==_0x5a8c8d))return _0x5a8c8d;

}else this['each'](function(){
_0x437a6d['set'](this,_0x233970,_0x37abfc);

});

},null,_0x95eb6e,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x40a8aa){
return this['each'](function(){
_0x437a6d['remove'](this,_0x40a8aa);

});

}
}),_0x303cd6['extend']({
'queue':function(_0x5963a3,_0x1cdd8a,_0x33d7fd){
var _0x27c916;
if(_0x5963a3)return _0x1cdd8a=(_0x1cdd8a||'fx')+'queue',_0x27c916=_0x59610e['get'](_0x5963a3,_0x1cdd8a),_0x33d7fd&&(!_0x27c916||Array['isArray'](_0x33d7fd)?_0x27c916=_0x59610e['access'](_0x5963a3,_0x1cdd8a,_0x303cd6['makeArray'](_0x33d7fd)):_0x27c916['push'](_0x33d7fd)),_0x27c916||[];

},'dequeue':function(_0x5bed1f,_0xa2fd46){
_0xa2fd46=_0xa2fd46||'fx';
var _0x3e9af9=_0x303cd6['queue'](_0x5bed1f,_0xa2fd46),_0x5a9029=_0x3e9af9['length'],_0x3e1f01=_0x3e9af9['shift'](),_0x233817=_0x303cd6['_queueHooks'](_0x5bed1f,_0xa2fd46),_0x47cd90=function(){
_0x303cd6['dequeue'](_0x5bed1f,_0xa2fd46);

};
'inprogress'===_0x3e1f01&&(_0x3e1f01=_0x3e9af9['shift'](),_0x5a9029--),_0x3e1f01&&('fx'===_0xa2fd46&&_0x3e9af9['unshift']('inprogress'),delete _0x233817['stop'],_0x3e1f01['call'](_0x5bed1f,_0x47cd90,_0x233817)),!_0x5a9029&&_0x233817&&_0x233817['empty']['fire']();

},'_queueHooks':function(_0x38f94d,_0x1d0ab9){
var _0x164b28=_0x1d0ab9+'queueHooks';
return _0x59610e['get'](_0x38f94d,_0x164b28)||_0x59610e['access'](_0x38f94d,_0x164b28,{
'empty':_0x303cd6['Callbacks']('once\x20memory')['add'](function(){
_0x59610e['remove'](_0x38f94d,[_0x1d0ab9+'queue',_0x164b28]);

})
});

}
}),_0x303cd6['fn']['extend']({
'queue':function(_0xffb8f4,_0x13007d){
var _0x39257a=0x2;
return'string'!=typeof _0xffb8f4&&(_0x13007d=_0xffb8f4,_0xffb8f4='fx',_0x39257a--),arguments['length']<_0x39257a?_0x303cd6['queue'](this[0x0],_0xffb8f4):void 0x0===_0x13007d?this:this['each'](function(){
var _0x1471c2=_0x303cd6['queue'](this,_0xffb8f4,_0x13007d);
_0x303cd6['_queueHooks'](this,_0xffb8f4),'fx'===_0xffb8f4&&'inprogress'!==_0x1471c2[0x0]&&_0x303cd6['dequeue'](this,_0xffb8f4);

});

},'dequeue':function(_0x43436b){
return this['each'](function(){
_0x303cd6['dequeue'](this,_0x43436b);

});

},'clearQueue':function(_0x5e5b4c){
return this['queue'](_0x5e5b4c||'fx',[]);

},'promise':function(_0x53ec04,_0x191196){
var _0x41140c,_0x528b80=0x1,_0x56e1f2=_0x303cd6['Deferred'](),_0x30aa1c=this,_0x5339f2=this['length'],_0x154eda=function(){
--_0x528b80||_0x56e1f2['resolveWith'](_0x30aa1c,[_0x30aa1c]);

};
'string'!=typeof _0x53ec04&&(_0x191196=_0x53ec04,_0x53ec04=void 0x0);
for(_0x53ec04=_0x53ec04||'fx';
_0x5339f2--;
)(_0x41140c=_0x59610e['get'](_0x30aa1c[_0x5339f2],_0x53ec04+'queueHooks'))&&_0x41140c['empty']&&(_0x528b80++,_0x41140c['empty']['add'](_0x154eda));
return _0x154eda(),_0x56e1f2['promise'](_0x191196);

}
});
var _0x3b42e5=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1d66a6=RegExp('^(?:([+-])=|)('+_0x3b42e5+')([a-z%]*)$','i'),_0x49b77b=['Top','Right','Bottom','Left'],_0x5949c7=function(_0xb7fbbf,_0x14b9e6){
return _0xb7fbbf=_0x14b9e6||_0xb7fbbf,'none'===_0xb7fbbf['style']['display']||''===_0xb7fbbf['style']['display']&&_0x303cd6['contains'](_0xb7fbbf['ownerDocument'],_0xb7fbbf)&&'none'===_0x303cd6['css'](_0xb7fbbf,'display');

},_0x3eab94=function(_0xa2a1fc,_0x4dbeeb,_0x47e21d,_0x21eaca){
var _0x141cfd,_0x311f27={

};
for(_0x141cfd in _0x4dbeeb)_0x311f27[_0x141cfd]=_0xa2a1fc['style'][_0x141cfd],_0xa2a1fc['style'][_0x141cfd]=_0x4dbeeb[_0x141cfd];
_0x47e21d=_0x47e21d['apply'](_0xa2a1fc,_0x21eaca||[]);
for(_0x141cfd in _0x4dbeeb)_0xa2a1fc['style'][_0x141cfd]=_0x311f27[_0x141cfd];
return _0x47e21d;

},_0x45176f={

};
_0x303cd6['fn']['extend']({
'show':function(){
return _0x26e46a(this,!0x0);

},'hide':function(){
return _0x26e46a(this);

},'toggle':function(_0x55da4b){
return'boolean'==typeof _0x55da4b?_0x55da4b?this['show']():this['hide']():this['each'](function(){
_0x5949c7(this)?_0x303cd6(this)['show']():_0x303cd6(this)['hide']();

});

}
});
var _0xf654e5=/^(?:checkbox|radio)$/i,_0x4c990a=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x537f4f=/^$|\/(?:java|ecma)script/i,_0x59bcfa={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x59bcfa['optgroup']=_0x59bcfa['option'],_0x59bcfa['tbody']=_0x59bcfa['tfoot']=_0x59bcfa['colgroup']=_0x59bcfa['caption']=_0x59bcfa['thead'],_0x59bcfa['th']=_0x59bcfa['td'];
var _0x4c6add=/<|&#?\w+;
/,_0x246192=_0x3b86bb['createDocumentFragment']()['appendChild'](_0x3b86bb['createElement']('div')),_0x1fa88e=_0x3b86bb['createElement']('input');
_0x1fa88e['setAttribute']('type','radio'),_0x1fa88e['setAttribute']('checked','checked'),_0x1fa88e['setAttribute']('name','t'),_0x246192['appendChild'](_0x1fa88e),_0x3e3c0f['checkClone']=_0x246192['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x246192['innerHTML']='<textarea>x</textarea>',_0x3e3c0f['noCloneChecked']=!!_0x246192['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x469982=_0x3b86bb['documentElement'],_0xb9c6b3=/^key/,_0x2440b1=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1c33c0=/^([^.]*)(?:\.(.+)|)/;
_0x303cd6['event']={
'global':{

},'add':function(_0x248545,_0x24a7ee,_0x3af532,_0x1310b9,_0x1acb3a){
var _0x20f7c3,_0x1a80e4,_0x471ada,_0xeb21d8,_0x93c907,_0x248115,_0x5e4f8c,_0x36f0af,_0x113c63,_0x564dd3;
if(_0x93c907=_0x59610e['get'](_0x248545)){
_0x3af532['handler']&&(_0x20f7c3=_0x3af532,_0x3af532=_0x20f7c3['handler'],_0x1acb3a=_0x20f7c3['selector']),_0x1acb3a&&_0x303cd6['find']['matchesSelector'](_0x469982,_0x1acb3a),_0x3af532['guid']||(_0x3af532['guid']=_0x303cd6['guid']++),(_0xeb21d8=_0x93c907['events'])||(_0xeb21d8=_0x93c907['events']={

}),(_0x1a80e4=_0x93c907['handle'])||(_0x1a80e4=_0x93c907['handle']=function(_0x572556){
return'undefined'!=typeof _0x303cd6&&_0x303cd6['event']['triggered']!==_0x572556['type']?_0x303cd6['event']['dispatch']['apply'](_0x248545,arguments):void 0x0;

}),_0x24a7ee=(_0x24a7ee||'')['match'](_0x286b65)||[''];
for(_0x93c907=_0x24a7ee['length'];
_0x93c907--;
)_0x471ada=_0x1c33c0['exec'](_0x24a7ee[_0x93c907])||[],_0x113c63=_0x564dd3=_0x471ada[0x1],_0x471ada=(_0x471ada[0x2]||'')['split']('.')['sort'](),_0x113c63&&(_0x5e4f8c=_0x303cd6['event']['special'][_0x113c63]||{

},_0x113c63=(_0x1acb3a?_0x5e4f8c['delegateType']:_0x5e4f8c['bindType'])||_0x113c63,_0x5e4f8c=_0x303cd6['event']['special'][_0x113c63]||{

},_0x248115=_0x303cd6['extend']({
'type':_0x113c63,'origType':_0x564dd3,'data':_0x1310b9,'handler':_0x3af532,'guid':_0x3af532['guid'],'selector':_0x1acb3a,'needsContext':_0x1acb3a&&_0x303cd6['expr']['match']['needsContext']['test'](_0x1acb3a),'namespace':_0x471ada['join']('.')
},_0x20f7c3),(_0x36f0af=_0xeb21d8[_0x113c63])||(_0x36f0af=_0xeb21d8[_0x113c63]=[],_0x36f0af['delegateCount']=0x0,_0x5e4f8c['setup']&&!0x1!==_0x5e4f8c['setup']['call'](_0x248545,_0x1310b9,_0x471ada,_0x1a80e4)||_0x248545['addEventListener']&&_0x248545['addEventListener'](_0x113c63,_0x1a80e4)),_0x5e4f8c['add']&&(_0x5e4f8c['add']['call'](_0x248545,_0x248115),_0x248115['handler']['guid']||(_0x248115['handler']['guid']=_0x3af532['guid'])),_0x1acb3a?_0x36f0af['splice'](_0x36f0af['delegateCount']++,0x0,_0x248115):_0x36f0af['push'](_0x248115),_0x303cd6['event']['global'][_0x113c63]=!0x0);

}
},'remove':function(_0x3e61ee,_0x2c2bbf,_0x481853,_0x269b94,_0x9494d4){
var _0x248c3c,_0x51ca73,_0x2495c2,_0x446616,_0x3e4490,_0x49366e,_0x96acc0,_0x224046,_0x1ce6c4,_0x517b45,_0x4060f7,_0x4fc3c8=_0x59610e['hasData'](_0x3e61ee)&&_0x59610e['get'](_0x3e61ee);
if(_0x4fc3c8&&(_0x446616=_0x4fc3c8['events'])){
_0x2c2bbf=(_0x2c2bbf||'')['match'](_0x286b65)||[''];
for(_0x3e4490=_0x2c2bbf['length'];
_0x3e4490--;
)if(_0x2495c2=_0x1c33c0['exec'](_0x2c2bbf[_0x3e4490])||[],_0x1ce6c4=_0x4060f7=_0x2495c2[0x1],_0x517b45=(_0x2495c2[0x2]||'')['split']('.')['sort'](),_0x1ce6c4){
_0x96acc0=_0x303cd6['event']['special'][_0x1ce6c4]||{

},_0x1ce6c4=(_0x269b94?_0x96acc0['delegateType']:_0x96acc0['bindType'])||_0x1ce6c4,_0x224046=_0x446616[_0x1ce6c4]||[],_0x2495c2=_0x2495c2[0x2]&&RegExp('(^|\x5c.)'+_0x517b45['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x51ca73=_0x248c3c=_0x224046['length'];
_0x248c3c--;
)_0x49366e=_0x224046[_0x248c3c],!_0x9494d4&&_0x4060f7!==_0x49366e['origType']||_0x481853&&_0x481853['guid']!==_0x49366e['guid']||_0x2495c2&&!_0x2495c2['test'](_0x49366e['namespace'])||_0x269b94&&_0x269b94!==_0x49366e['selector']&&('**'!==_0x269b94||!_0x49366e['selector'])||(_0x224046['splice'](_0x248c3c,0x1),_0x49366e['selector']&&_0x224046['delegateCount']--,_0x96acc0['remove']&&_0x96acc0['remove']['call'](_0x3e61ee,_0x49366e));
_0x51ca73&&!_0x224046['length']&&(_0x96acc0['teardown']&&!0x1!==_0x96acc0['teardown']['call'](_0x3e61ee,_0x517b45,_0x4fc3c8['handle'])||_0x303cd6['removeEvent'](_0x3e61ee,_0x1ce6c4,_0x4fc3c8['handle']),delete _0x446616[_0x1ce6c4]);

}else{
for(_0x1ce6c4 in _0x446616)_0x303cd6['event']['remove'](_0x3e61ee,_0x1ce6c4+_0x2c2bbf[_0x3e4490],_0x481853,_0x269b94,!0x0);

}_0x303cd6['isEmptyObject'](_0x446616)&&_0x59610e['remove'](_0x3e61ee,'handle\x20events');

}
},'dispatch':function(_0x553404){
var _0x409e3f=_0x303cd6['event']['fix'](_0x553404),_0x5d8fac,_0x304ad4,_0x3930f3,_0x16a967,_0x36ce09,_0x9bff4f,_0x28faa2=Array(arguments['length']);
_0x304ad4=(_0x59610e['get'](this,'events')||{

})[_0x409e3f['type']]||[];
var _0x496bb3=_0x303cd6['event']['special'][_0x409e3f['type']]||{

};
_0x28faa2[0x0]=_0x409e3f;
for(_0x5d8fac=0x1;
_0x5d8fac<arguments['length'];
_0x5d8fac++)_0x28faa2[_0x5d8fac]=arguments[_0x5d8fac];
if(_0x409e3f['delegateTarget']=this,!_0x496bb3['preDispatch']||!0x1!==_0x496bb3['preDispatch']['call'](this,_0x409e3f)){
_0x9bff4f=_0x303cd6['event']['handlers']['call'](this,_0x409e3f,_0x304ad4);
for(_0x5d8fac=0x0;
(_0x16a967=_0x9bff4f[_0x5d8fac++])&&!_0x409e3f['isPropagationStopped']();
){
_0x409e3f['currentTarget']=_0x16a967['elem'];
for(_0x304ad4=0x0;
(_0x36ce09=_0x16a967['handlers'][_0x304ad4++])&&!_0x409e3f['isImmediatePropagationStopped']();
)_0x409e3f['rnamespace']&&!_0x409e3f['rnamespace']['test'](_0x36ce09['namespace'])||(_0x409e3f['handleObj']=_0x36ce09,_0x409e3f['data']=_0x36ce09['data'],_0x3930f3=((_0x303cd6['event']['special'][_0x36ce09['origType']]||{

})['handle']||_0x36ce09['handler'])['apply'](_0x16a967['elem'],_0x28faa2),void 0x0!==_0x3930f3&&!0x1===(_0x409e3f['result']=_0x3930f3)&&(_0x409e3f['preventDefault'](),_0x409e3f['stopPropagation']()));

}return _0x496bb3['postDispatch']&&_0x496bb3['postDispatch']['call'](this,_0x409e3f),_0x409e3f['result'];

}
},'handlers':function(_0x21508e,_0x439d13){
var _0x3f85fd,_0x2534fc,_0x4861fb,_0x1856ef,_0x1abcb9,_0x3a9cd1=[],_0x20d886=_0x439d13['delegateCount'],_0x535101=_0x21508e['target'];
if(_0x20d886&&_0x535101['nodeType']&&!('click'===_0x21508e['type']&&0x1<=_0x21508e['button'])){
for(;
_0x535101!==this;
_0x535101=_0x535101['parentNode']||this)if(0x1===_0x535101['nodeType']&&('click'!==_0x21508e['type']||!0x0!==_0x535101['disabled'])){
_0x1856ef=[],_0x1abcb9={

};
for(_0x3f85fd=0x0;
_0x3f85fd<_0x20d886;
_0x3f85fd++)_0x2534fc=_0x439d13[_0x3f85fd],_0x4861fb=_0x2534fc['selector']+'\x20',void 0x0===_0x1abcb9[_0x4861fb]&&(_0x1abcb9[_0x4861fb]=_0x2534fc['needsContext']?-0x1<_0x303cd6(_0x4861fb,this)['index'](_0x535101):_0x303cd6['find'](_0x4861fb,this,null,[_0x535101])['length']),_0x1abcb9[_0x4861fb]&&_0x1856ef['push'](_0x2534fc);
_0x1856ef['length']&&_0x3a9cd1['push']({
'elem':_0x535101,'handlers':_0x1856ef
});

}
}return _0x535101=this,_0x20d886<_0x439d13['length']&&_0x3a9cd1['push']({
'elem':_0x535101,'handlers':_0x439d13['slice'](_0x20d886)
}),_0x3a9cd1;

},'addProp':function(_0x5691e1,_0xc6bf04){
Object['defineProperty'](_0x303cd6['Event']['prototype'],_0x5691e1,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x303cd6['isFunction'](_0xc6bf04)?function(){
if(this['originalEvent'])return _0xc6bf04(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x5691e1];

},'set':function(_0x12f21a){
Object['defineProperty'](this,_0x5691e1,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x12f21a
});

}
});

},'fix':function(_0x469c4a){
return _0x469c4a[_0x303cd6['expando']]?_0x469c4a:new _0x303cd6['Event'](_0x469c4a);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x23983c()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x23983c()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x16f7e1(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4ae0e2){
return _0x16f7e1(_0x4ae0e2['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x74a26f){
void 0x0!==_0x74a26f['result']&&_0x74a26f['originalEvent']&&(_0x74a26f['originalEvent']['returnValue']=_0x74a26f['result']);

}
}
}
},_0x303cd6['removeEvent']=function(_0x39bd3a,_0x53f20e,_0x1075f4){
_0x39bd3a['removeEventListener']&&_0x39bd3a['removeEventListener'](_0x53f20e,_0x1075f4);

},_0x303cd6['Event']=function(_0x34d7f4,_0xe19741){
return this instanceof _0x303cd6['Event']?(_0x34d7f4&&_0x34d7f4['type']?(this['originalEvent']=_0x34d7f4,this['type']=_0x34d7f4['type'],this['isDefaultPrevented']=_0x34d7f4['defaultPrevented']||void 0x0===_0x34d7f4['defaultPrevented']&&!0x1===_0x34d7f4['returnValue']?_0x5a9d77:_0x4e9b69,this['target']=_0x34d7f4['target']&&0x3===_0x34d7f4['target']['nodeType']?_0x34d7f4['target']['parentNode']:_0x34d7f4['target'],this['currentTarget']=_0x34d7f4['currentTarget'],this['relatedTarget']=_0x34d7f4['relatedTarget']):this['type']=_0x34d7f4,_0xe19741&&_0x303cd6['extend'](this,_0xe19741),this['timeStamp']=_0x34d7f4&&_0x34d7f4['timeStamp']||_0x303cd6['now'](),void(this[_0x303cd6['expando']]=!0x0)):new _0x303cd6['Event'](_0x34d7f4,_0xe19741);

},_0x303cd6['Event']['prototype']={
'constructor':_0x303cd6['Event'],'isDefaultPrevented':_0x4e9b69,'isPropagationStopped':_0x4e9b69,'isImmediatePropagationStopped':_0x4e9b69,'isSimulated':!0x1,'preventDefault':function(){
var _0x1ffe31=this['originalEvent'];
this['isDefaultPrevented']=_0x5a9d77,_0x1ffe31&&!this['isSimulated']&&_0x1ffe31['preventDefault']();

},'stopPropagation':function(){
var _0x19c0bd=this['originalEvent'];
this['isPropagationStopped']=_0x5a9d77,_0x19c0bd&&!this['isSimulated']&&_0x19c0bd['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x1a1317=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x5a9d77,_0x1a1317&&!this['isSimulated']&&_0x1a1317['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x303cd6['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x346045){
var _0x89e7b9=_0x346045['button'];
return null==_0x346045['which']&&_0xb9c6b3['test'](_0x346045['type'])?null!=_0x346045['charCode']?_0x346045['charCode']:_0x346045['keyCode']:!_0x346045['which']&&void 0x0!==_0x89e7b9&&_0x2440b1['test'](_0x346045['type'])?0x1&_0x89e7b9?0x1:0x2&_0x89e7b9?0x3:0x4&_0x89e7b9?0x2:0x0:_0x346045['which'];

}
},_0x303cd6['event']['addProp']),_0x303cd6['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x56119f,_0xc5fa81){
_0x303cd6['event']['special'][_0x56119f]={
'delegateType':_0xc5fa81,'bindType':_0xc5fa81,'handle':function(_0x177d15){
var _0x10e735,_0x780245=_0x177d15['relatedTarget'],_0xe9308b=_0x177d15['handleObj'];
return _0x780245&&(_0x780245===this||_0x303cd6['contains'](this,_0x780245))||(_0x177d15['type']=_0xe9308b['origType'],_0x10e735=_0xe9308b['handler']['apply'](this,arguments),_0x177d15['type']=_0xc5fa81),_0x10e735;

}
};

}),_0x303cd6['fn']['extend']({
'on':function(_0x2d087a,_0x48428d,_0x31bd0f,_0x58c9b7){
return _0x217fbe(this,_0x2d087a,_0x48428d,_0x31bd0f,_0x58c9b7);

},'one':function(_0x25df13,_0x8348c8,_0x1b7f75,_0x255cf3){
return _0x217fbe(this,_0x25df13,_0x8348c8,_0x1b7f75,_0x255cf3,0x1);

},'off':function(_0x119f01,_0x6bfd4d,_0x540af3){
var _0x207f07,_0x2ed669;
if(_0x119f01&&_0x119f01['preventDefault']&&_0x119f01['handleObj'])return _0x207f07=_0x119f01['handleObj'],_0x303cd6(_0x119f01['delegateTarget'])['off'](_0x207f07['namespace']?_0x207f07['origType']+'.'+_0x207f07['namespace']:_0x207f07['origType'],_0x207f07['selector'],_0x207f07['handler']),this;
if('object'==typeof _0x119f01){
for(_0x2ed669 in _0x119f01)this['off'](_0x2ed669,_0x6bfd4d,_0x119f01[_0x2ed669]);
return this;

}return!0x1!==_0x6bfd4d&&'function'!=typeof _0x6bfd4d||(_0x540af3=_0x6bfd4d,_0x6bfd4d=void 0x0),!0x1===_0x540af3&&(_0x540af3=_0x4e9b69),this['each'](function(){
_0x303cd6['event']['remove'](this,_0x119f01,_0x540af3,_0x6bfd4d);

});

}
});
var _0x1603b5=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0xd8dccc=/<script|<style|<link/i,_0x170d86=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x504825=/^true\/(.*)/,_0x34a97b=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x303cd6['extend']({
'htmlPrefilter':function(_0x479b33){
return _0x479b33['replace'](_0x1603b5,'<$1></$2>');

},'clone':function(_0x1b7464,_0x553e40,_0x3c7e71){
var _0x480f70,_0x324d14,_0x45558a,_0x8feaf,_0x105a96=_0x1b7464['cloneNode'](!0x0),_0x157894=_0x303cd6['contains'](_0x1b7464['ownerDocument'],_0x1b7464);
if(!_0x3e3c0f['noCloneChecked']&&!(0x1!==_0x1b7464['nodeType']&&0xb!==_0x1b7464['nodeType']||_0x303cd6['isXMLDoc'](_0x1b7464))){
_0x8feaf=_0x46d69f(_0x105a96),_0x45558a=_0x46d69f(_0x1b7464),_0x480f70=0x0;
for(_0x324d14=_0x45558a['length'];
_0x480f70<_0x324d14;
_0x480f70++){
var _0x4a57b3=_0x45558a[_0x480f70],_0x3be3ad=_0x8feaf[_0x480f70],_0x52cc97=_0x3be3ad['nodeName']['toLowerCase']();
'input'===_0x52cc97&&_0xf654e5['test'](_0x4a57b3['type'])?_0x3be3ad['checked']=_0x4a57b3['checked']:'input'!==_0x52cc97&&'textarea'!==_0x52cc97||(_0x3be3ad['defaultValue']=_0x4a57b3['defaultValue']);

}
}if(_0x553e40){
if(_0x3c7e71){
_0x45558a=_0x45558a||_0x46d69f(_0x1b7464),_0x8feaf=_0x8feaf||_0x46d69f(_0x105a96),_0x480f70=0x0;
for(_0x324d14=_0x45558a['length'];
_0x480f70<_0x324d14;
_0x480f70++)_0x58667b(_0x45558a[_0x480f70],_0x8feaf[_0x480f70]);

}else _0x58667b(_0x1b7464,_0x105a96);

}return _0x8feaf=_0x46d69f(_0x105a96,'script'),0x0<_0x8feaf['length']&&_0x4cd2ed(_0x8feaf,!_0x157894&&_0x46d69f(_0x1b7464,'script')),_0x105a96;

},'cleanData':function(_0x460e07){
for(var _0x13507e,_0x49c35a,_0xf73e19,_0x29736b=_0x303cd6['event']['special'],_0x522205=0x0;
void 0x0!==(_0x49c35a=_0x460e07[_0x522205]);
_0x522205++)if(_0x4c8b78(_0x49c35a)){
if(_0x13507e=_0x49c35a[_0x59610e['expando']]){
if(_0x13507e['events']){
for(_0xf73e19 in _0x13507e['events'])_0x29736b[_0xf73e19]?_0x303cd6['event']['remove'](_0x49c35a,_0xf73e19):_0x303cd6['removeEvent'](_0x49c35a,_0xf73e19,_0x13507e['handle']);

}_0x49c35a[_0x59610e['expando']]=void 0x0;

}_0x49c35a[_0x437a6d['expando']]&&(_0x49c35a[_0x437a6d['expando']]=void 0x0);

}
}
}),_0x303cd6['fn']['extend']({
'detach':function(_0x3337a3){
return _0x201295(this,_0x3337a3,!0x0);

},'remove':function(_0x2a62ff){
return _0x201295(this,_0x2a62ff);

},'text':function(_0x55479c){
return _0x563797(this,function(_0x5cac98){
return void 0x0===_0x5cac98?_0x303cd6['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x5cac98);

});

},null,_0x55479c,arguments['length']);

},'append':function(){
return _0x3c1d8e(this,arguments,function(_0x1fbba7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4813cc(this,_0x1fbba7)['appendChild'](_0x1fbba7);

});

},'prepend':function(){
return _0x3c1d8e(this,arguments,function(_0x371512){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x160881=_0x4813cc(this,_0x371512);
_0x160881['insertBefore'](_0x371512,_0x160881['firstChild']);

}
});

},'before':function(){
return _0x3c1d8e(this,arguments,function(_0x27709a){
this['parentNode']&&this['parentNode']['insertBefore'](_0x27709a,this);

});

},'after':function(){
return _0x3c1d8e(this,arguments,function(_0x33b731){
this['parentNode']&&this['parentNode']['insertBefore'](_0x33b731,this['nextSibling']);

});

},'empty':function(){
for(var _0xa32336,_0x5ab498=0x0;
null!=(_0xa32336=this[_0x5ab498]);
_0x5ab498++)0x1===_0xa32336['nodeType']&&(_0x303cd6['cleanData'](_0x46d69f(_0xa32336,!0x1)),_0xa32336['textContent']='');
return this;

},'clone':function(_0x3b15e7,_0x11e9ae){
return _0x3b15e7=null!=_0x3b15e7&&_0x3b15e7,_0x11e9ae=null==_0x11e9ae?_0x3b15e7:_0x11e9ae,this['map'](function(){
return _0x303cd6['clone'](this,_0x3b15e7,_0x11e9ae);

});

},'html':function(_0x314a24){
return _0x563797(this,function(_0x53d2d9){
var _0x3dbc52=this[0x0]||{

},_0x48093b=0x0,_0x4b945e=this['length'];
if(void 0x0===_0x53d2d9&&0x1===_0x3dbc52['nodeType'])return _0x3dbc52['innerHTML'];
if('string'==typeof _0x53d2d9&&!_0xd8dccc['test'](_0x53d2d9)&&!_0x59bcfa[(_0x4c990a['exec'](_0x53d2d9)||['',''])[0x1]['toLowerCase']()]){
_0x53d2d9=_0x303cd6['htmlPrefilter'](_0x53d2d9);
try{
for(;
_0x48093b<_0x4b945e;
_0x48093b++)_0x3dbc52=this[_0x48093b]||{

},0x1===_0x3dbc52['nodeType']&&(_0x303cd6['cleanData'](_0x46d69f(_0x3dbc52,!0x1)),_0x3dbc52['innerHTML']=_0x53d2d9);
_0x3dbc52=0x0;

}catch(_0x45277c){

}
}_0x3dbc52&&this['empty']()['append'](_0x53d2d9);

},null,_0x314a24,arguments['length']);

},'replaceWith':function(){
var _0x4f2b52=[];
return _0x3c1d8e(this,arguments,function(_0x4cd2d3){
var _0x91516e=this['parentNode'];
0x0>_0x303cd6['inArray'](this,_0x4f2b52)&&(_0x303cd6['cleanData'](_0x46d69f(this)),_0x91516e&&_0x91516e['replaceChild'](_0x4cd2d3,this));

},_0x4f2b52);

}
}),_0x303cd6['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2fc0df,_0x464f32){
_0x303cd6['fn'][_0x2fc0df]=function(_0x207a8d){
for(var _0x5bca59=[],_0x1ebe23=_0x303cd6(_0x207a8d),_0x2979d6=_0x1ebe23['length']-0x1,_0x4020e4=0x0;
_0x4020e4<=_0x2979d6;
_0x4020e4++)_0x207a8d=_0x4020e4===_0x2979d6?this:this['clone'](!0x0),_0x303cd6(_0x1ebe23[_0x4020e4])[_0x464f32](_0x207a8d),_0x26530a['apply'](_0x5bca59,_0x207a8d['get']());
return this['pushStack'](_0x5bca59);

};

});
var _0x3a1d54=/^margin/,_0x1d30bd=RegExp('^('+_0x3b42e5+')(?!px)[a-z%]+$','i'),_0xe8a8ea=function(_0x209731){
var _0x2fa5a4=_0x209731['ownerDocument']['defaultView'];
return _0x2fa5a4&&_0x2fa5a4['opener']||(_0x2fa5a4=_0x3ac171),_0x2fa5a4['getComputedStyle'](_0x209731);

},_0x5c6d9d=function(){
if(_0x2ba8be){
_0x2ba8be['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x2ba8be['innerHTML']='',_0x469982['appendChild'](_0x253598);
var _0x2349ba=_0x3ac171['getComputedStyle'](_0x2ba8be);
_0x194ffe='1%'!==_0x2349ba['top'],_0x4c8f9b='2px'===_0x2349ba['marginLeft'],_0x15ced1='4px'===_0x2349ba['width'],_0x2ba8be['style']['marginRight']='50%',_0x574e80='4px'===_0x2349ba['marginRight'],_0x469982['removeChild'](_0x253598),_0x2ba8be=null;

}
},_0x194ffe,_0x15ced1,_0x574e80,_0x4c8f9b,_0x253598=_0x3b86bb['createElement']('div'),_0x2ba8be=_0x3b86bb['createElement']('div');
_0x2ba8be['style']&&(_0x2ba8be['style']['backgroundClip']='content-box',_0x2ba8be['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3e3c0f['clearCloneStyle']='content-box'===_0x2ba8be['style']['backgroundClip'],_0x253598['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x253598['appendChild'](_0x2ba8be),_0x303cd6['extend'](_0x3e3c0f,{
'pixelPosition':function(){
return _0x5c6d9d(),_0x194ffe;

},'boxSizingReliable':function(){
return _0x5c6d9d(),_0x15ced1;

},'pixelMarginRight':function(){
return _0x5c6d9d(),_0x574e80;

},'reliableMarginLeft':function(){
return _0x5c6d9d(),_0x4c8f9b;

}
})),!0x0;
var _0x4e5a5d=/^(none|table(?!-c[ea]).+)/,_0x57234c=/^--/,_0x1833ef={
'position':'absolute','visibility':'hidden','display':'block'
},_0x99163c={
'letterSpacing':'0','fontWeight':'400'
},_0x10e2d8=['Webkit','Moz','ms'],_0x43cec5=_0x3b86bb['createElement']('div')['style'];
_0x303cd6['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5b26ae,_0x28555a){
if(_0x28555a){
var _0x28af0e=_0x33abca(_0x5b26ae,'opacity');
return''===_0x28af0e?'1':_0x28af0e;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x286449,_0x29ca20,_0x30b252,_0x1d808e){
if(_0x286449&&0x3!==_0x286449['nodeType']&&0x8!==_0x286449['nodeType']&&_0x286449['style']){
var _0x1307a3,_0x17585a,_0x3bdbfa,_0x34158c=_0x303cd6['camelCase'](_0x29ca20),_0xc44036=_0x57234c['test'](_0x29ca20),_0x2f0987=_0x286449['style'];
return _0xc44036||(_0x29ca20=_0x14b745(_0x34158c)),_0x3bdbfa=_0x303cd6['cssHooks'][_0x29ca20]||_0x303cd6['cssHooks'][_0x34158c],void 0x0===_0x30b252?_0x3bdbfa&&'get'in _0x3bdbfa&&void 0x0!==(_0x1307a3=_0x3bdbfa['get'](_0x286449,!0x1,_0x1d808e))?_0x1307a3:_0x2f0987[_0x29ca20]:(_0x17585a=typeof _0x30b252,'string'===_0x17585a&&(_0x1307a3=_0x1d66a6['exec'](_0x30b252))&&_0x1307a3[0x1]&&(_0x30b252=_0x49bdbd(_0x286449,_0x29ca20,_0x1307a3),_0x17585a='number'),null!=_0x30b252&&_0x30b252===_0x30b252&&('number'===_0x17585a&&(_0x30b252+=_0x1307a3&&_0x1307a3[0x3]||(_0x303cd6['cssNumber'][_0x34158c]?'':'px')),_0x3e3c0f['clearCloneStyle']||''!==_0x30b252||0x0!==_0x29ca20['indexOf']('background')||(_0x2f0987[_0x29ca20]='inherit'),_0x3bdbfa&&'set'in _0x3bdbfa&&void 0x0===(_0x30b252=_0x3bdbfa['set'](_0x286449,_0x30b252,_0x1d808e))||(_0xc44036?_0x2f0987['setProperty'](_0x29ca20,_0x30b252):_0x2f0987[_0x29ca20]=_0x30b252)),void 0x0);

}
},'css':function(_0x2ae024,_0xf66bdd,_0x17f5c3,_0xd3be09){
var _0xd5a338,_0x184cde,_0x4f0412,_0x257a27=_0x303cd6['camelCase'](_0xf66bdd);
return _0x57234c['test'](_0xf66bdd)||(_0xf66bdd=_0x14b745(_0x257a27)),_0x4f0412=_0x303cd6['cssHooks'][_0xf66bdd]||_0x303cd6['cssHooks'][_0x257a27],_0x4f0412&&'get'in _0x4f0412&&(_0xd5a338=_0x4f0412['get'](_0x2ae024,!0x0,_0x17f5c3)),void 0x0===_0xd5a338&&(_0xd5a338=_0x33abca(_0x2ae024,_0xf66bdd,_0xd3be09)),'normal'===_0xd5a338&&_0xf66bdd in _0x99163c&&(_0xd5a338=_0x99163c[_0xf66bdd]),''===_0x17f5c3||_0x17f5c3?(_0x184cde=parseFloat(_0xd5a338),!0x0===_0x17f5c3||isFinite(_0x184cde)?_0x184cde||0x0:_0xd5a338):_0xd5a338;

}
}),_0x303cd6['each'](['height','width'],function(_0x175ab9,_0x38680a){
_0x303cd6['cssHooks'][_0x38680a]={
'get':function(_0x325c6b,_0xfb8064,_0x3ae152){
if(_0xfb8064)return!_0x4e5a5d['test'](_0x303cd6['css'](_0x325c6b,'display'))||_0x325c6b['getClientRects']()['length']&&_0x325c6b['getBoundingClientRect']()['width']?_0x19235a(_0x325c6b,_0x38680a,_0x3ae152):_0x3eab94(_0x325c6b,_0x1833ef,function(){
return _0x19235a(_0x325c6b,_0x38680a,_0x3ae152);

});

},'set':function(_0x45a170,_0x16d659,_0x44f8fc){
var _0x1fd0e9,_0x5a1d48=_0x44f8fc&&_0xe8a8ea(_0x45a170);
return _0x44f8fc=_0x44f8fc&&_0x442f2f(_0x45a170,_0x38680a,_0x44f8fc,'border-box'===_0x303cd6['css'](_0x45a170,'boxSizing',!0x1,_0x5a1d48),_0x5a1d48),(_0x44f8fc&&(_0x1fd0e9=_0x1d66a6['exec'](_0x16d659))&&'px'!==(_0x1fd0e9[0x3]||'px')&&(_0x45a170['style'][_0x38680a]=_0x16d659,_0x16d659=_0x303cd6['css'](_0x45a170,_0x38680a)),_0x32467a(_0x45a170,_0x16d659,_0x44f8fc));

}
};

}),_0x303cd6['cssHooks']['marginLeft']=_0x3b84f5(_0x3e3c0f['reliableMarginLeft'],function(_0x315cdf,_0x258c73){
if(_0x258c73)return(parseFloat(_0x33abca(_0x315cdf,'marginLeft'))||_0x315cdf['getBoundingClientRect']()['left']-_0x3eab94(_0x315cdf,{
'marginLeft':0x0
},function(){
return _0x315cdf['getBoundingClientRect']()['left'];

}))+'px';

}),_0x303cd6['each']({
'margin':'','padding':'','border':'Width'
},function(_0x400cf3,_0x248ca9){
_0x303cd6['cssHooks'][_0x400cf3+_0x248ca9]={
'expand':function(_0x94a5e5){
var _0x404996=0x0,_0x4ed567={

};
for(_0x94a5e5='string'==typeof _0x94a5e5?_0x94a5e5['split']('\x20'):[_0x94a5e5];
0x4>_0x404996;
_0x404996++)_0x4ed567[_0x400cf3+_0x49b77b[_0x404996]+_0x248ca9]=_0x94a5e5[_0x404996]||_0x94a5e5[_0x404996-0x2]||_0x94a5e5[0x0];
return _0x4ed567;

}
},_0x3a1d54['test'](_0x400cf3)||(_0x303cd6['cssHooks'][_0x400cf3+_0x248ca9]['set']=_0x32467a);

}),_0x303cd6['fn']['extend']({
'css':function(_0x5d1add,_0x52d3f8){
return _0x563797(this,function(_0x12486c,_0x3b6b78,_0x4eb761){
var _0x3d5d2e,_0x1fffb0={

},_0x8b3362=0x0;
if(Array['isArray'](_0x3b6b78)){
_0x4eb761=_0xe8a8ea(_0x12486c);
for(_0x3d5d2e=_0x3b6b78['length'];
_0x8b3362<_0x3d5d2e;
_0x8b3362++)_0x1fffb0[_0x3b6b78[_0x8b3362]]=_0x303cd6['css'](_0x12486c,_0x3b6b78[_0x8b3362],!0x1,_0x4eb761);
return _0x1fffb0;

}return void 0x0!==_0x4eb761?_0x303cd6['style'](_0x12486c,_0x3b6b78,_0x4eb761):_0x303cd6['css'](_0x12486c,_0x3b6b78);

},_0x5d1add,_0x52d3f8,0x1<arguments['length']);

}
}),_0x303cd6['Tween']=_0x17e811,_0x17e811['prototype']={
'constructor':_0x17e811,'init':function(_0x402af3,_0x5b5e0a,_0x45907,_0x5bcb2e,_0x564774,_0xfdb91){
this['elem']=_0x402af3,this['prop']=_0x45907,this['easing']=_0x564774||_0x303cd6['easing']['_default'],this['options']=_0x5b5e0a,this['start']=this['now']=this['cur'](),this['end']=_0x5bcb2e,this['unit']=_0xfdb91||(_0x303cd6['cssNumber'][_0x45907]?'':'px');

},'cur':function(){
var _0x268cdb=_0x17e811['propHooks'][this['prop']];
return _0x268cdb&&_0x268cdb['get']?_0x268cdb['get'](this):_0x17e811['propHooks']['_default']['get'](this);

},'run':function(_0x52b587){
var _0x4cb1b3,_0x463ca6=_0x17e811['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4cb1b3=_0x303cd6['easing'][this['easing']](_0x52b587,this['options']['duration']*_0x52b587,0x0,0x1,this['options']['duration']):this['pos']=_0x4cb1b3=_0x52b587,this['now']=(this['end']-this['start'])*_0x4cb1b3+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x463ca6&&_0x463ca6['set']?_0x463ca6['set'](this):_0x17e811['propHooks']['_default']['set'](this),this;

}
},_0x17e811['prototype']['init']['prototype']=_0x17e811['prototype'],_0x17e811['propHooks']={
'_default':{
'get':function(_0x5b731f){
var _0x296400;
return 0x1!==_0x5b731f['elem']['nodeType']||null!=_0x5b731f['elem'][_0x5b731f['prop']]&&null==_0x5b731f['elem']['style'][_0x5b731f['prop']]?_0x5b731f['elem'][_0x5b731f['prop']]:(_0x296400=_0x303cd6['css'](_0x5b731f['elem'],_0x5b731f['prop'],''),_0x296400&&'auto'!==_0x296400?_0x296400:0x0);

},'set':function(_0x498303){
_0x303cd6['fx']['step'][_0x498303['prop']]?_0x303cd6['fx']['step'][_0x498303['prop']](_0x498303):0x1!==_0x498303['elem']['nodeType']||null==_0x498303['elem']['style'][_0x303cd6['cssProps'][_0x498303['prop']]]&&!_0x303cd6['cssHooks'][_0x498303['prop']]?_0x498303['elem'][_0x498303['prop']]=_0x498303['now']:_0x303cd6['style'](_0x498303['elem'],_0x498303['prop'],_0x498303['now']+_0x498303['unit']);

}
}
},_0x17e811['propHooks']['scrollTop']=_0x17e811['propHooks']['scrollLeft']={
'set':function(_0x11606a){
_0x11606a['elem']['nodeType']&&_0x11606a['elem']['parentNode']&&(_0x11606a['elem'][_0x11606a['prop']]=_0x11606a['now']);

}
},_0x303cd6['easing']={
'linear':function(_0x110d38){
return _0x110d38;

},'swing':function(_0x5c9d1c){
return 0.5-Math['cos'](_0x5c9d1c*Math['PI'])/0x2;

},'_default':'swing'
},_0x303cd6['fx']=_0x17e811['prototype']['init'],_0x303cd6['fx']['step']={

};
var _0x16b170,_0x783cd5,_0x5e5d64=/^(?:toggle|show|hide)$/,_0x536db0=/queueHooks$/;
_0x303cd6['Animation']=_0x303cd6['extend'](_0xe7843c,{
'tweeners':{
'*':[function(_0x2d1bd5,_0x58338c){
var _0x1ef123=this['createTween'](_0x2d1bd5,_0x58338c);
return _0x49bdbd(_0x1ef123['elem'],_0x2d1bd5,_0x1d66a6['exec'](_0x58338c),_0x1ef123),_0x1ef123;

}]
},'tweener':function(_0x3f6461,_0x303314){
_0x303cd6['isFunction'](_0x3f6461)?(_0x303314=_0x3f6461,_0x3f6461=['*']):_0x3f6461=_0x3f6461['match'](_0x286b65);
for(var _0x4658d4,_0x29491f=0x0,_0x1fa2f1=_0x3f6461['length'];
_0x29491f<_0x1fa2f1;
_0x29491f++)_0x4658d4=_0x3f6461[_0x29491f],_0xe7843c['tweeners'][_0x4658d4]=_0xe7843c['tweeners'][_0x4658d4]||[],_0xe7843c['tweeners'][_0x4658d4]['unshift'](_0x303314);

},'prefilters':[function(_0x1db9bb,_0x5df71f,_0x581148){
var _0x31e503,_0x24ef61,_0x44a9ec,_0x3d975b,_0xf6aba1,_0x5de5cd,_0x39b940,_0xb15916,_0x729b8c='width'in _0x5df71f||'height'in _0x5df71f,_0x4ba8ec=this,_0x222e88={

},_0xdb9a27=_0x1db9bb['style'],_0x19e88d=_0x1db9bb['nodeType']&&_0x5949c7(_0x1db9bb),_0x512b8e=_0x59610e['get'](_0x1db9bb,'fxshow');
_0x581148['queue']||(_0x3d975b=_0x303cd6['_queueHooks'](_0x1db9bb,'fx'),null==_0x3d975b['unqueued']&&(_0x3d975b['unqueued']=0x0,_0xf6aba1=_0x3d975b['empty']['fire'],_0x3d975b['empty']['fire']=function(){
_0x3d975b['unqueued']||_0xf6aba1();

}),_0x3d975b['unqueued']++,_0x4ba8ec['always'](function(){
_0x4ba8ec['always'](function(){
_0x3d975b['unqueued']--,_0x303cd6['queue'](_0x1db9bb,'fx')['length']||_0x3d975b['empty']['fire']();

});

}));
for(_0x31e503 in _0x5df71f)if(_0x24ef61=_0x5df71f[_0x31e503],_0x5e5d64['test'](_0x24ef61)){
if(delete _0x5df71f[_0x31e503],_0x44a9ec=_0x44a9ec||'toggle'===_0x24ef61,_0x24ef61===(_0x19e88d?'hide':'show')){
if('show'!==_0x24ef61||!_0x512b8e||void 0x0===_0x512b8e[_0x31e503])continue;
_0x19e88d=!0x0;

}_0x222e88[_0x31e503]=_0x512b8e&&_0x512b8e[_0x31e503]||_0x303cd6['style'](_0x1db9bb,_0x31e503);

}if(_0x5de5cd=!_0x303cd6['isEmptyObject'](_0x5df71f),_0x5de5cd||!_0x303cd6['isEmptyObject'](_0x222e88)){
for(_0x31e503 in(_0x729b8c&&0x1===_0x1db9bb['nodeType']&&(_0x581148['overflow']=[_0xdb9a27['overflow'],_0xdb9a27['overflowX'],_0xdb9a27['overflowY']],_0x39b940=_0x512b8e&&_0x512b8e['display'],null==_0x39b940&&(_0x39b940=_0x59610e['get'](_0x1db9bb,'display')),_0xb15916=_0x303cd6['css'](_0x1db9bb,'display'),'none'===_0xb15916&&(_0x39b940?_0xb15916=_0x39b940:(_0x26e46a([_0x1db9bb],!0x0),_0x39b940=_0x1db9bb['style']['display']||_0x39b940,_0xb15916=_0x303cd6['css'](_0x1db9bb,'display'),_0x26e46a([_0x1db9bb]))),('inline'===_0xb15916||'inline-block'===_0xb15916&&null!=_0x39b940)&&'none'===_0x303cd6['css'](_0x1db9bb,'float')&&(_0x5de5cd||(_0x4ba8ec['done'](function(){
_0xdb9a27['display']=_0x39b940;

}),null==_0x39b940&&(_0xb15916=_0xdb9a27['display'],_0x39b940='none'===_0xb15916?'':_0xb15916)),_0xdb9a27['display']='inline-block')),_0x581148['overflow']&&(_0xdb9a27['overflow']='hidden',_0x4ba8ec['always'](function(){
_0xdb9a27['overflow']=_0x581148['overflow'][0x0],_0xdb9a27['overflowX']=_0x581148['overflow'][0x1],_0xdb9a27['overflowY']=_0x581148['overflow'][0x2];

})),_0x5de5cd=!0x1,_0x222e88))_0x5de5cd||(_0x512b8e?'hidden'in _0x512b8e&&(_0x19e88d=_0x512b8e['hidden']):_0x512b8e=_0x59610e['access'](_0x1db9bb,'fxshow',{
'display':_0x39b940
}),_0x44a9ec&&(_0x512b8e['hidden']=!_0x19e88d),_0x19e88d&&_0x26e46a([_0x1db9bb],!0x0),_0x4ba8ec['done'](function(){
_0x19e88d||_0x26e46a([_0x1db9bb]),_0x59610e['remove'](_0x1db9bb,'fxshow');
for(_0x31e503 in _0x222e88)_0x303cd6['style'](_0x1db9bb,_0x31e503,_0x222e88[_0x31e503]);

})),_0x5de5cd=_0x7e9fcb(_0x19e88d?_0x512b8e[_0x31e503]:0x0,_0x31e503,_0x4ba8ec),_0x31e503 in _0x512b8e||(_0x512b8e[_0x31e503]=_0x5de5cd['start'],_0x19e88d&&(_0x5de5cd['end']=_0x5de5cd['start'],_0x5de5cd['start']=0x0));

}
}],'prefilter':function(_0x36f3bd,_0x494473){
_0x494473?_0xe7843c['prefilters']['unshift'](_0x36f3bd):_0xe7843c['prefilters']['push'](_0x36f3bd);

}
}),_0x303cd6['speed']=function(_0x3dd96f,_0x5417cb,_0x555123){
var _0x2a723b=_0x3dd96f&&'object'==typeof _0x3dd96f?_0x303cd6['extend']({

},_0x3dd96f):{
'complete':_0x555123||!_0x555123&&_0x5417cb||_0x303cd6['isFunction'](_0x3dd96f)&&_0x3dd96f,'duration':_0x3dd96f,'easing':_0x555123&&_0x5417cb||_0x5417cb&&!_0x303cd6['isFunction'](_0x5417cb)&&_0x5417cb
};
return _0x303cd6['fx']['off']?_0x2a723b['duration']=0x0:'number'!=typeof _0x2a723b['duration']&&(_0x2a723b['duration']in _0x303cd6['fx']['speeds']?_0x2a723b['duration']=_0x303cd6['fx']['speeds'][_0x2a723b['duration']]:_0x2a723b['duration']=_0x303cd6['fx']['speeds']['_default']),null!=_0x2a723b['queue']&&!0x0!==_0x2a723b['queue']||(_0x2a723b['queue']='fx'),_0x2a723b['old']=_0x2a723b['complete'],_0x2a723b['complete']=function(){
_0x303cd6['isFunction'](_0x2a723b['old'])&&_0x2a723b['old']['call'](this),_0x2a723b['queue']&&_0x303cd6['dequeue'](this,_0x2a723b['queue']);

},_0x2a723b;

},_0x303cd6['fn']['extend']({
'fadeTo':function(_0x252ddc,_0x11408f,_0x42406e,_0x11ff3d){
return this['filter'](_0x5949c7)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x11408f
},_0x252ddc,_0x42406e,_0x11ff3d);

},'animate':function(_0x219659,_0x7ed668,_0x39b206,_0x31f31d){
var _0x9ee3f=_0x303cd6['isEmptyObject'](_0x219659),_0x55742e=_0x303cd6['speed'](_0x7ed668,_0x39b206,_0x31f31d);
return _0x7ed668=function(){
var _0x3a57d3=_0xe7843c(this,_0x303cd6['extend']({

},_0x219659),_0x55742e);
(_0x9ee3f||_0x59610e['get'](this,'finish'))&&_0x3a57d3['stop'](!0x0);

},(_0x7ed668['finish']=_0x7ed668,_0x9ee3f||!0x1===_0x55742e['queue']?this['each'](_0x7ed668):this['queue'](_0x55742e['queue'],_0x7ed668));

},'stop':function(_0x149c20,_0x2e8342,_0x10135c){
var _0x3d4365=function(_0x344768){
var _0x1aa3d6=_0x344768['stop'];
delete _0x344768['stop'],_0x1aa3d6(_0x10135c);

};
return'string'!=typeof _0x149c20&&(_0x10135c=_0x2e8342,_0x2e8342=_0x149c20,_0x149c20=void 0x0),_0x2e8342&&!0x1!==_0x149c20&&this['queue'](_0x149c20||'fx',[]),this['each'](function(){
var _0x162fac=!0x0,_0x2a8efc=null!=_0x149c20&&_0x149c20+'queueHooks',_0x216ac8=_0x303cd6['timers'],_0x1ac931=_0x59610e['get'](this);
if(_0x2a8efc)_0x1ac931[_0x2a8efc]&&_0x1ac931[_0x2a8efc]['stop']&&_0x3d4365(_0x1ac931[_0x2a8efc]);
else{
for(_0x2a8efc in _0x1ac931)_0x1ac931[_0x2a8efc]&&_0x1ac931[_0x2a8efc]['stop']&&_0x536db0['test'](_0x2a8efc)&&_0x3d4365(_0x1ac931[_0x2a8efc]);

}for(_0x2a8efc=_0x216ac8['length'];
_0x2a8efc--;
)_0x216ac8[_0x2a8efc]['elem']!==this||null!=_0x149c20&&_0x216ac8[_0x2a8efc]['queue']!==_0x149c20||(_0x216ac8[_0x2a8efc]['anim']['stop'](_0x10135c),_0x162fac=!0x1,_0x216ac8['splice'](_0x2a8efc,0x1));
!_0x162fac&&_0x10135c||_0x303cd6['dequeue'](this,_0x149c20);

});

},'finish':function(_0x282ab3){
return!0x1!==_0x282ab3&&(_0x282ab3=_0x282ab3||'fx'),this['each'](function(){
var _0xa42ae1,_0x535e0a=_0x59610e['get'](this),_0x4659f4=_0x535e0a[_0x282ab3+'queue'];
_0xa42ae1=_0x535e0a[_0x282ab3+'queueHooks'];
var _0x1a36ee=_0x303cd6['timers'],_0xef2046=_0x4659f4?_0x4659f4['length']:0x0;
_0x535e0a['finish']=!0x0,_0x303cd6['queue'](this,_0x282ab3,[]),_0xa42ae1&&_0xa42ae1['stop']&&_0xa42ae1['stop']['call'](this,!0x0);
for(_0xa42ae1=_0x1a36ee['length'];
_0xa42ae1--;
)_0x1a36ee[_0xa42ae1]['elem']===this&&_0x1a36ee[_0xa42ae1]['queue']===_0x282ab3&&(_0x1a36ee[_0xa42ae1]['anim']['stop'](!0x0),_0x1a36ee['splice'](_0xa42ae1,0x1));
for(_0xa42ae1=0x0;
_0xa42ae1<_0xef2046;
_0xa42ae1++)_0x4659f4[_0xa42ae1]&&_0x4659f4[_0xa42ae1]['finish']&&_0x4659f4[_0xa42ae1]['finish']['call'](this);
delete _0x535e0a['finish'];

});

}
}),_0x303cd6['each'](['toggle','show','hide'],function(_0x4ac0a4,_0x3726af){
var _0x2d303b=_0x303cd6['fn'][_0x3726af];
_0x303cd6['fn'][_0x3726af]=function(_0x31bc5d,_0x2c3ad8,_0x41db74){
return null==_0x31bc5d||'boolean'==typeof _0x31bc5d?_0x2d303b['apply'](this,arguments):this['animate'](_0x1e77b6(_0x3726af,!0x0),_0x31bc5d,_0x2c3ad8,_0x41db74);

};

}),_0x303cd6['each']({
'slideDown':_0x1e77b6('show'),'slideUp':_0x1e77b6('hide'),'slideToggle':_0x1e77b6('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3adb75,_0x36ba3e){
_0x303cd6['fn'][_0x3adb75]=function(_0x1109e9,_0x179fb4,_0x5f2512){
return this['animate'](_0x36ba3e,_0x1109e9,_0x179fb4,_0x5f2512);

};

}),_0x303cd6['timers']=[],_0x303cd6['fx']['tick']=function(){
var _0x485b1d,_0x336ce6=0x0,_0x376e52=_0x303cd6['timers'];
for(_0x16b170=_0x303cd6['now']();
_0x336ce6<_0x376e52['length'];
_0x336ce6++)_0x485b1d=_0x376e52[_0x336ce6],_0x485b1d()||_0x376e52[_0x336ce6]!==_0x485b1d||_0x376e52['splice'](_0x336ce6--,0x1);
_0x376e52['length']||_0x303cd6['fx']['stop'](),_0x16b170=void 0x0;

},_0x303cd6['fx']['timer']=function(_0x37cd35){
_0x303cd6['timers']['push'](_0x37cd35),_0x303cd6['fx']['start']();

},_0x303cd6['fx']['interval']=0xd,_0x303cd6['fx']['start']=function(){
_0x783cd5||(_0x783cd5=!0x0,_0x43f583());

},_0x303cd6['fx']['stop']=function(){
_0x783cd5=null;

},_0x303cd6['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x303cd6['fn']['delay']=function(_0x528089,_0x9af43a){
return _0x528089=_0x303cd6['fx']?_0x303cd6['fx']['speeds'][_0x528089]||_0x528089:_0x528089,_0x9af43a=_0x9af43a||'fx',this['queue'](_0x9af43a,function(_0x3d39b7,_0x11cd64){
var _0x40ce69=_0x3ac171['setTimeout'](_0x3d39b7,_0x528089);
_0x11cd64['stop']=function(){
_0x3ac171['clearTimeout'](_0x40ce69);

};

});

};
var _0x3c323e=_0x3b86bb['createElement']('input'),_0x1083af=_0x3b86bb['createElement']('select')['appendChild'](_0x3b86bb['createElement']('option'));
_0x3c323e['type']='checkbox',_0x3e3c0f['checkOn']=''!==_0x3c323e['value'],_0x3e3c0f['optSelected']=_0x1083af['selected'],_0x3c323e=_0x3b86bb['createElement']('input'),_0x3c323e['value']='t',_0x3c323e['type']='radio',_0x3e3c0f['radioValue']='t'===_0x3c323e['value'];
var _0x2c5e64,_0x43385e=_0x303cd6['expr']['attrHandle'];
_0x303cd6['fn']['extend']({
'attr':function(_0x699e91,_0xb5b664){
return _0x563797(this,_0x303cd6['attr'],_0x699e91,_0xb5b664,0x1<arguments['length']);

},'removeAttr':function(_0x28a29){
return this['each'](function(){
_0x303cd6['removeAttr'](this,_0x28a29);

});

}
}),_0x303cd6['extend']({
'attr':function(_0x305fb7,_0x1c6b5f,_0x562324){
var _0x1ccd0e,_0x36b2c7,_0x4a0ba6=_0x305fb7['nodeType'];
if(0x3!==_0x4a0ba6&&0x8!==_0x4a0ba6&&0x2!==_0x4a0ba6)return'undefined'==typeof _0x305fb7['getAttribute']?_0x303cd6['prop'](_0x305fb7,_0x1c6b5f,_0x562324):(0x1===_0x4a0ba6&&_0x303cd6['isXMLDoc'](_0x305fb7)||(_0x36b2c7=_0x303cd6['attrHooks'][_0x1c6b5f['toLowerCase']()]||(_0x303cd6['expr']['match']['bool']['test'](_0x1c6b5f)?_0x2c5e64:void 0x0)),void 0x0!==_0x562324?null===_0x562324?void _0x303cd6['removeAttr'](_0x305fb7,_0x1c6b5f):_0x36b2c7&&'set'in _0x36b2c7&&void 0x0!==(_0x1ccd0e=_0x36b2c7['set'](_0x305fb7,_0x562324,_0x1c6b5f))?_0x1ccd0e:(_0x305fb7['setAttribute'](_0x1c6b5f,_0x562324+''),_0x562324):_0x36b2c7&&'get'in _0x36b2c7&&null!==(_0x1ccd0e=_0x36b2c7['get'](_0x305fb7,_0x1c6b5f))?_0x1ccd0e:(_0x1ccd0e=_0x303cd6['find']['attr'](_0x305fb7,_0x1c6b5f),null==_0x1ccd0e?void 0x0:_0x1ccd0e));

},'attrHooks':{
'type':{
'set':function(_0x2bb801,_0x27a33e){
if(!_0x3e3c0f['radioValue']&&'radio'===_0x27a33e&&_0x16f7e1(_0x2bb801,'input')){
var _0x1d0394=_0x2bb801['value'];
return _0x2bb801['setAttribute']('type',_0x27a33e),_0x1d0394&&(_0x2bb801['value']=_0x1d0394),_0x27a33e;

}
}
}
},'removeAttr':function(_0x2ae749,_0x410157){
var _0x3158cd,_0x66127f=0x0,_0x12a56a=_0x410157&&_0x410157['match'](_0x286b65);
if(_0x12a56a&&0x1===_0x2ae749['nodeType']){
for(;
_0x3158cd=_0x12a56a[_0x66127f++];
)_0x2ae749['removeAttribute'](_0x3158cd);

}
}
}),_0x2c5e64={
'set':function(_0x58bb2b,_0x555acc,_0x421bc0){
return!0x1===_0x555acc?_0x303cd6['removeAttr'](_0x58bb2b,_0x421bc0):_0x58bb2b['setAttribute'](_0x421bc0,_0x421bc0),_0x421bc0;

}
},_0x303cd6['each'](_0x303cd6['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x289494,_0x2684cb){
var _0x734f70=_0x43385e[_0x2684cb]||_0x303cd6['find']['attr'];
_0x43385e[_0x2684cb]=function(_0x227e3b,_0x11db15,_0x3d9436){
var _0x9f538c,_0x106fa9,_0x1520d5=_0x11db15['toLowerCase']();
return _0x3d9436||(_0x106fa9=_0x43385e[_0x1520d5],_0x43385e[_0x1520d5]=_0x9f538c,_0x9f538c=null!=_0x734f70(_0x227e3b,_0x11db15,_0x3d9436)?_0x1520d5:null,_0x43385e[_0x1520d5]=_0x106fa9),_0x9f538c;

};

});
var _0xf877d5=/^(?:input|select|textarea|button)$/i,_0x36e3ab=/^(?:a|area)$/i;
_0x303cd6['fn']['extend']({
'prop':function(_0x466c93,_0x248a85){
return _0x563797(this,_0x303cd6['prop'],_0x466c93,_0x248a85,0x1<arguments['length']);

},'removeProp':function(_0x355fb1){
return this['each'](function(){
delete this[_0x303cd6['propFix'][_0x355fb1]||_0x355fb1];

});

}
}),_0x303cd6['extend']({
'prop':function(_0x585603,_0x511997,_0x3e5672){
var _0x240bac,_0x56e019,_0x42f9a4=_0x585603['nodeType'];
if(0x3!==_0x42f9a4&&0x8!==_0x42f9a4&&0x2!==_0x42f9a4)return 0x1===_0x42f9a4&&_0x303cd6['isXMLDoc'](_0x585603)||(_0x511997=_0x303cd6['propFix'][_0x511997]||_0x511997,_0x56e019=_0x303cd6['propHooks'][_0x511997]),void 0x0!==_0x3e5672?_0x56e019&&'set'in _0x56e019&&void 0x0!==(_0x240bac=_0x56e019['set'](_0x585603,_0x3e5672,_0x511997))?_0x240bac:_0x585603[_0x511997]=_0x3e5672:_0x56e019&&'get'in _0x56e019&&null!==(_0x240bac=_0x56e019['get'](_0x585603,_0x511997))?_0x240bac:_0x585603[_0x511997];

},'propHooks':{
'tabIndex':{
'get':function(_0x5dd2c6){
var _0x1fc899=_0x303cd6['find']['attr'](_0x5dd2c6,'tabindex');
return _0x1fc899?parseInt(_0x1fc899,0xa):_0xf877d5['test'](_0x5dd2c6['nodeName'])||_0x36e3ab['test'](_0x5dd2c6['nodeName'])&&_0x5dd2c6['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x3e3c0f['optSelected']||(_0x303cd6['propHooks']['selected']={
'get':function(_0x49dbd5){
return _0x49dbd5=_0x49dbd5['parentNode'],(_0x49dbd5&&_0x49dbd5['parentNode']&&_0x49dbd5['parentNode']['selectedIndex'],null);

},'set':function(_0x406173){
_0x406173=_0x406173['parentNode'],_0x406173&&(_0x406173['selectedIndex'],_0x406173['parentNode']&&_0x406173['parentNode']['selectedIndex']);

}
}),_0x303cd6['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x303cd6['propFix'][this['toLowerCase']()]=this;

}),_0x303cd6['fn']['extend']({
'addClass':function(_0xfe958d){
var _0x11aab9,_0x34948e,_0x972030,_0x3c2ee2,_0x5cb4af,_0x2bf46f,_0x13417d=0x0;
if(_0x303cd6['isFunction'](_0xfe958d))return this['each'](function(_0x559343){
_0x303cd6(this)['addClass'](_0xfe958d['call'](this,_0x559343,_0x44b768(this)));

});
if('string'==typeof _0xfe958d&&_0xfe958d){
for(_0x11aab9=_0xfe958d['match'](_0x286b65)||[];
_0x34948e=this[_0x13417d++];
)if(_0x3c2ee2=_0x44b768(_0x34948e),_0x972030=0x1===_0x34948e['nodeType']&&'\x20'+_0x441455(_0x3c2ee2)+'\x20'){
for(_0x2bf46f=0x0;
_0x5cb4af=_0x11aab9[_0x2bf46f++];
)0x0>_0x972030['indexOf']('\x20'+_0x5cb4af+'\x20')&&(_0x972030+=_0x5cb4af+'\x20');
_0x972030=_0x441455(_0x972030),_0x3c2ee2!==_0x972030&&_0x34948e['setAttribute']('class',_0x972030);

}
}return this;

},'removeClass':function(_0x1e0817){
var _0x3e0f86,_0x3f01ad,_0x5daf5a,_0x319301,_0x360f51,_0x226484,_0x30283a=0x0;
if(_0x303cd6['isFunction'](_0x1e0817))return this['each'](function(_0xfc66ab){
_0x303cd6(this)['removeClass'](_0x1e0817['call'](this,_0xfc66ab,_0x44b768(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1e0817&&_0x1e0817){
for(_0x3e0f86=_0x1e0817['match'](_0x286b65)||[];
_0x3f01ad=this[_0x30283a++];
)if(_0x319301=_0x44b768(_0x3f01ad),_0x5daf5a=0x1===_0x3f01ad['nodeType']&&'\x20'+_0x441455(_0x319301)+'\x20'){
for(_0x226484=0x0;
_0x360f51=_0x3e0f86[_0x226484++];
)for(;
-0x1<_0x5daf5a['indexOf']('\x20'+_0x360f51+'\x20');
)_0x5daf5a=_0x5daf5a['replace']('\x20'+_0x360f51+'\x20','\x20');
_0x5daf5a=_0x441455(_0x5daf5a),_0x319301!==_0x5daf5a&&_0x3f01ad['setAttribute']('class',_0x5daf5a);

}
}return this;

},'toggleClass':function(_0x4d3eba,_0x4e3063){
var _0x2bfc9e=typeof _0x4d3eba;
return'boolean'==typeof _0x4e3063&&'string'===_0x2bfc9e?_0x4e3063?this['addClass'](_0x4d3eba):this['removeClass'](_0x4d3eba):_0x303cd6['isFunction'](_0x4d3eba)?this['each'](function(_0x3454e2){
_0x303cd6(this)['toggleClass'](_0x4d3eba['call'](this,_0x3454e2,_0x44b768(this),_0x4e3063),_0x4e3063);

}):this['each'](function(){
var _0x18d54a,_0x2721cf,_0x2a14c3,_0x1f4c11;
if('string'===_0x2bfc9e){
_0x2721cf=0x0,_0x2a14c3=_0x303cd6(this);
for(_0x1f4c11=_0x4d3eba['match'](_0x286b65)||[];
_0x18d54a=_0x1f4c11[_0x2721cf++];
)_0x2a14c3['hasClass'](_0x18d54a)?_0x2a14c3['removeClass'](_0x18d54a):_0x2a14c3['addClass'](_0x18d54a);

}else void 0x0!==_0x4d3eba&&'boolean'!==_0x2bfc9e||(_0x18d54a=_0x44b768(this),_0x18d54a&&_0x59610e['set'](this,'__className__',_0x18d54a),this['setAttribute']&&this['setAttribute']('class',_0x18d54a||!0x1===_0x4d3eba?'':_0x59610e['get'](this,'__className__')||''));

});

},'hasClass':function(_0x189d12){
var _0x3e6d58,_0x36d0fa=0x0;
for(_0x189d12='\x20'+_0x189d12+'\x20';
_0x3e6d58=this[_0x36d0fa++];
)if(0x1===_0x3e6d58['nodeType']&&-0x1<('\x20'+_0x441455(_0x44b768(_0x3e6d58))+'\x20')['indexOf'](_0x189d12))return!0x0;
return!0x1;

}
});
var _0x1914cc=/\r/g;
_0x303cd6['fn']['extend']({
'val':function(_0x46940d){
var _0x5e65cf,_0x461d7e,_0x278225,_0x5677c3=this[0x0];
if(arguments['length'])return _0x278225=_0x303cd6['isFunction'](_0x46940d),this['each'](function(_0x94d85b){
var _0x23aa6c;
0x1===this['nodeType']&&(_0x23aa6c=_0x278225?_0x46940d['call'](this,_0x94d85b,_0x303cd6(this)['val']()):_0x46940d,null==_0x23aa6c?_0x23aa6c='':'number'==typeof _0x23aa6c?_0x23aa6c+='':Array['isArray'](_0x23aa6c)&&(_0x23aa6c=_0x303cd6['map'](_0x23aa6c,function(_0x1ea988){
return null==_0x1ea988?'':_0x1ea988+'';

})),_0x5e65cf=_0x303cd6['valHooks'][this['type']]||_0x303cd6['valHooks'][this['nodeName']['toLowerCase']()],_0x5e65cf&&'set'in _0x5e65cf&&void 0x0!==_0x5e65cf['set'](this,_0x23aa6c,'value')||(this['value']=_0x23aa6c));

});
if(_0x5677c3)return _0x5e65cf=_0x303cd6['valHooks'][_0x5677c3['type']]||_0x303cd6['valHooks'][_0x5677c3['nodeName']['toLowerCase']()],_0x5e65cf&&'get'in _0x5e65cf&&void 0x0!==(_0x461d7e=_0x5e65cf['get'](_0x5677c3,'value'))?_0x461d7e:(_0x461d7e=_0x5677c3['value'],'string'==typeof _0x461d7e?_0x461d7e['replace'](_0x1914cc,''):null==_0x461d7e?'':_0x461d7e);

}
}),_0x303cd6['extend']({
'valHooks':{
'option':{
'get':function(_0x3042c1){
var _0x547660=_0x303cd6['find']['attr'](_0x3042c1,'value');
return null!=_0x547660?_0x547660:_0x441455(_0x303cd6['text'](_0x3042c1));

}
},'select':{
'get':function(_0x36ac18){
var _0x5c37f7,_0x25761c,_0x567ddc=_0x36ac18['options'],_0x1009a3=_0x36ac18['selectedIndex'],_0x151784='select-one'===_0x36ac18['type'],_0x1a903f=_0x151784?null:[],_0x5bcce6=_0x151784?_0x1009a3+0x1:_0x567ddc['length'];
for(_0x25761c=0x0>_0x1009a3?_0x5bcce6:_0x151784?_0x1009a3:0x0;
_0x25761c<_0x5bcce6;
_0x25761c++)if(_0x5c37f7=_0x567ddc[_0x25761c],(_0x5c37f7['selected']||_0x25761c===_0x1009a3)&&!_0x5c37f7['disabled']&&(!_0x5c37f7['parentNode']['disabled']||!_0x16f7e1(_0x5c37f7['parentNode'],'optgroup'))){
if(_0x36ac18=_0x303cd6(_0x5c37f7)['val'](),_0x151784)return _0x36ac18;
_0x1a903f['push'](_0x36ac18);

}return _0x1a903f;

},'set':function(_0x1067d3,_0xd0237){
for(var _0x3f4544,_0x3147b3,_0x4337ed=_0x1067d3['options'],_0x26d87b=_0x303cd6['makeArray'](_0xd0237),_0x461851=_0x4337ed['length'];
_0x461851--;
)_0x3147b3=_0x4337ed[_0x461851],(_0x3147b3['selected']=-0x1<_0x303cd6['inArray'](_0x303cd6['valHooks']['option']['get'](_0x3147b3),_0x26d87b))&&(_0x3f4544=!0x0);
return _0x3f4544||(_0x1067d3['selectedIndex']=-0x1),_0x26d87b;

}
}
}
}),_0x303cd6['each'](['radio','checkbox'],function(){
_0x303cd6['valHooks'][this]={
'set':function(_0x4c265a,_0x13bd47){
if(Array['isArray'](_0x13bd47))return _0x4c265a['checked']=-0x1<_0x303cd6['inArray'](_0x303cd6(_0x4c265a)['val'](),_0x13bd47);

}
},_0x3e3c0f['checkOn']||(_0x303cd6['valHooks'][this]['get']=function(_0x13b491){
return null===_0x13b491['getAttribute']('value')?'on':_0x13b491['value'];

});

});
var _0x53c208=/^(?:focusinfocus|focusoutblur)$/;
_0x303cd6['extend'](_0x303cd6['event'],{
'trigger':function(_0x532923,_0x54f044,_0xc9a45d,_0x4cf0d2){
var _0x46fdb8,_0x54af92,_0x370677,_0x97ddee,_0xb3abc7,_0x370405,_0x2f0537,_0x1717b3=[_0xc9a45d||_0x3b86bb],_0x3f5fe4=_0x48e85d['call'](_0x532923,'type')?_0x532923['type']:_0x532923;
_0x46fdb8=_0x48e85d['call'](_0x532923,'namespace')?_0x532923['namespace']['split']('.'):[];
if(_0x54af92=_0x370677=_0xc9a45d=_0xc9a45d||_0x3b86bb,0x3!==_0xc9a45d['nodeType']&&0x8!==_0xc9a45d['nodeType']&&!_0x53c208['test'](_0x3f5fe4+_0x303cd6['event']['triggered'])&&(-0x1<_0x3f5fe4['indexOf']('.')&&(_0x46fdb8=_0x3f5fe4['split']('.'),_0x3f5fe4=_0x46fdb8['shift'](),_0x46fdb8['sort']()),_0xb3abc7=0x0>_0x3f5fe4['indexOf'](':')&&'on'+_0x3f5fe4,_0x532923=_0x532923[_0x303cd6['expando']]?_0x532923:new _0x303cd6['Event'](_0x3f5fe4,'object'==typeof _0x532923&&_0x532923),_0x532923['isTrigger']=_0x4cf0d2?0x2:0x3,_0x532923['namespace']=_0x46fdb8['join']('.'),_0x532923['rnamespace']=_0x532923['namespace']?RegExp('(^|\x5c.)'+_0x46fdb8['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x532923['result']=void 0x0,_0x532923['target']||(_0x532923['target']=_0xc9a45d),_0x54f044=null==_0x54f044?[_0x532923]:_0x303cd6['makeArray'](_0x54f044,[_0x532923]),_0x2f0537=_0x303cd6['event']['special'][_0x3f5fe4]||{

},_0x4cf0d2||!_0x2f0537['trigger']||!0x1!==_0x2f0537['trigger']['apply'](_0xc9a45d,_0x54f044))){
if(!_0x4cf0d2&&!_0x2f0537['noBubble']&&!_0x303cd6['isWindow'](_0xc9a45d)){
_0x97ddee=_0x2f0537['delegateType']||_0x3f5fe4;
for(_0x53c208['test'](_0x97ddee+_0x3f5fe4)||(_0x54af92=_0x54af92['parentNode']);
_0x54af92;
_0x54af92=_0x54af92['parentNode'])_0x1717b3['push'](_0x54af92),_0x370677=_0x54af92;
_0x370677===(_0xc9a45d['ownerDocument']||_0x3b86bb)&&_0x1717b3['push'](_0x370677['defaultView']||_0x370677['parentWindow']||_0x3ac171);

}for(_0x46fdb8=0x0;
(_0x54af92=_0x1717b3[_0x46fdb8++])&&!_0x532923['isPropagationStopped']();
)_0x532923['type']=0x1<_0x46fdb8?_0x97ddee:_0x2f0537['bindType']||_0x3f5fe4,(_0x370405=(_0x59610e['get'](_0x54af92,'events')||{

})[_0x532923['type']]&&_0x59610e['get'](_0x54af92,'handle'))&&_0x370405['apply'](_0x54af92,_0x54f044),(_0x370405=_0xb3abc7&&_0x54af92[_0xb3abc7])&&_0x370405['apply']&&_0x4c8b78(_0x54af92)&&(_0x532923['result']=_0x370405['apply'](_0x54af92,_0x54f044),!0x1===_0x532923['result']&&_0x532923['preventDefault']());
return _0x532923['type']=_0x3f5fe4,_0x4cf0d2||_0x532923['isDefaultPrevented']()||_0x2f0537['_default']&&!0x1!==_0x2f0537['_default']['apply'](_0x1717b3['pop'](),_0x54f044)||!_0x4c8b78(_0xc9a45d)||_0xb3abc7&&_0x303cd6['isFunction'](_0xc9a45d[_0x3f5fe4])&&!_0x303cd6['isWindow'](_0xc9a45d)&&(_0x370677=_0xc9a45d[_0xb3abc7],_0x370677&&(_0xc9a45d[_0xb3abc7]=null),_0x303cd6['event']['triggered']=_0x3f5fe4,_0xc9a45d[_0x3f5fe4](),_0x303cd6['event']['triggered']=void 0x0,_0x370677&&(_0xc9a45d[_0xb3abc7]=_0x370677)),_0x532923['result'];

}
},'simulate':function(_0x5053b3,_0x2ea72d,_0x2e4128){
_0x5053b3=_0x303cd6['extend'](new _0x303cd6['Event'](),_0x2e4128,{
'type':_0x5053b3,'isSimulated':!0x0
}),_0x303cd6['event']['trigger'](_0x5053b3,null,_0x2ea72d);

}
}),_0x303cd6['fn']['extend']({
'trigger':function(_0x3aa24e,_0x4e6c05){
return this['each'](function(){
_0x303cd6['event']['trigger'](_0x3aa24e,_0x4e6c05,this);

});

},'triggerHandler':function(_0x355253,_0xcfe98c){
var _0x2d0921=this[0x0];
if(_0x2d0921)return _0x303cd6['event']['trigger'](_0x355253,_0xcfe98c,_0x2d0921,!0x0);

}
}),_0x303cd6['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x15e56a,_0x431758){
_0x303cd6['fn'][_0x431758]=function(_0x157bd2,_0x4bd142){
return 0x0<arguments['length']?this['on'](_0x431758,null,_0x157bd2,_0x4bd142):this['trigger'](_0x431758);

};

}),_0x303cd6['fn']['extend']({
'hover':function(_0x28fd9a,_0x56e280){
return this['mouseenter'](_0x28fd9a)['mouseleave'](_0x56e280||_0x28fd9a);

}
}),_0x3e3c0f['focusin']='onfocusin'in _0x3ac171,_0x3e3c0f['focusin']||_0x303cd6['each']({
'focus':'focusin','blur':'focusout'
},function(_0x589a96,_0x455eb8){
var _0x2a0b85=function(_0x245ebe){
_0x303cd6['event']['simulate'](_0x455eb8,_0x245ebe['target'],_0x303cd6['event']['fix'](_0x245ebe));

};
_0x303cd6['event']['special'][_0x455eb8]={
'setup':function(){
var _0x6d5ff9=this['ownerDocument']||this,_0x2efc20=_0x59610e['access'](_0x6d5ff9,_0x455eb8);
_0x2efc20||_0x6d5ff9['addEventListener'](_0x589a96,_0x2a0b85,!0x0),_0x59610e['access'](_0x6d5ff9,_0x455eb8,(_0x2efc20||0x0)+0x1);

},'teardown':function(){
var _0xce4c77=this['ownerDocument']||this,_0x299cfb=_0x59610e['access'](_0xce4c77,_0x455eb8)-0x1;
_0x299cfb?_0x59610e['access'](_0xce4c77,_0x455eb8,_0x299cfb):(_0xce4c77['removeEventListener'](_0x589a96,_0x2a0b85,!0x0),_0x59610e['remove'](_0xce4c77,_0x455eb8));

}
};

});
var _0x190a3c=_0x3ac171['location'],_0x588ff7=_0x303cd6['now'](),_0xaec1c4=/\?/;
_0x303cd6['parseXML']=function(_0x45d3f4){
var _0x13b573;
if(!_0x45d3f4||'string'!=typeof _0x45d3f4)return null;
try{
_0x13b573=new _0x3ac171['DOMParser']()['parseFromString'](_0x45d3f4,'text/xml');

}catch(_0x52d6bb){
_0x13b573=void 0x0;

}return _0x13b573&&!_0x13b573['getElementsByTagName']('parsererror')['length']||_0x303cd6['error']('Invalid\x20XML:\x20'+_0x45d3f4),_0x13b573;

};
var _0x2e6df2=/\[\]$/,_0x259bf0=/\r?\n/g,_0x3fb8f7=/^(?:submit|button|image|reset|file)$/i,_0x5db0d7=/^(?:input|select|textarea|keygen)/i;
_0x303cd6['param']=function(_0x3f3ecb,_0x248aae){
var _0x4edc56,_0x4f291d=[],_0x3ec49e=function(_0x59c81e,_0x53924b){
var _0x5df324=_0x303cd6['isFunction'](_0x53924b)?_0x53924b():_0x53924b;
_0x4f291d[_0x4f291d['length']]=encodeURIComponent(_0x59c81e)+'='+encodeURIComponent(null==_0x5df324?'':_0x5df324);

};
if(Array['isArray'](_0x3f3ecb)||_0x3f3ecb['jquery']&&!_0x303cd6['isPlainObject'](_0x3f3ecb))_0x303cd6['each'](_0x3f3ecb,function(){
_0x3ec49e(this['name'],this['value']);

});
else{
for(_0x4edc56 in _0x3f3ecb)_0x563399(_0x4edc56,_0x3f3ecb[_0x4edc56],_0x248aae,_0x3ec49e);

}return _0x4f291d['join']('&');

},_0x303cd6['fn']['extend']({
'serialize':function(){
return _0x303cd6['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x14ff1e=_0x303cd6['prop'](this,'elements');
return _0x14ff1e?_0x303cd6['makeArray'](_0x14ff1e):this;

})['filter'](function(){
var _0x478860=this['type'];
return this['name']&&!_0x303cd6(this)['is'](':disabled')&&_0x5db0d7['test'](this['nodeName'])&&!_0x3fb8f7['test'](_0x478860)&&(this['checked']||!_0xf654e5['test'](_0x478860));

})['map'](function(_0x2a1b4d,_0x3f0178){
var _0xc27d6f=_0x303cd6(this)['val']();
return null==_0xc27d6f?null:Array['isArray'](_0xc27d6f)?_0x303cd6['map'](_0xc27d6f,function(_0x8f633b){
return{
'name':_0x3f0178['name'],'value':_0x8f633b['replace'](_0x259bf0,'\x0d\x0a')
};

}):{
'name':_0x3f0178['name'],'value':_0xc27d6f['replace'](_0x259bf0,'\x0d\x0a')
};

})['get']();

}
});
var _0x2c2716=/%20/g,_0x53f294=/#.*$/,_0x5781ef=/([?&])_=[^&]*/,_0x3a293e=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x3f5e46=/^(?:GET|HEAD)$/,_0x588f9c=/^\/\//,_0x406e80={

},_0x2631e8={

},_0x5e653a='*/'['concat']('*'),_0xb4aa25=_0x3b86bb['createElement']('a');
_0xb4aa25['href']=_0x190a3c['href'],_0x303cd6['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x190a3c['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x190a3c['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5e653a,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x303cd6['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1342a8,_0x3691ea){
return _0x3691ea?_0x1cbdeb(_0x1cbdeb(_0x1342a8,_0x303cd6['ajaxSettings']),_0x3691ea):_0x1cbdeb(_0x303cd6['ajaxSettings'],_0x1342a8);

},'ajaxPrefilter':_0x2f1bc5(_0x406e80),'ajaxTransport':_0x2f1bc5(_0x2631e8),'ajax':function(_0x19b75c,_0x48ef80){
function _0x3aae37(_0x3abee1,_0x296f28,_0xe6dad,_0x3b4c33){
var _0x2eb611,_0x2fb736,_0x10535a,_0x385996,_0x268570=_0x296f28;
if(!_0x502b60){
_0x502b60=!0x0,_0x4328c7&&_0x3ac171['clearTimeout'](_0x4328c7),_0x3bb05b=void 0x0,_0x4aceaf=_0x3b4c33||'',_0x529290['readyState']=0x0<_0x3abee1?0x4:0x0,_0x3b4c33=0xc8<=_0x3abee1&&0x12c>_0x3abee1||0x130===_0x3abee1;
if(_0xe6dad){
_0x10535a=_0x258fd7;
for(var _0x3d1efb=_0x529290,_0x21ee3e,_0x4439e2,_0x2a77c5,_0x56b62e,_0x1252d7=_0x10535a['contents'],_0x352601=_0x10535a['dataTypes'];
'*'===_0x352601[0x0];
)_0x352601['shift'](),void 0x0===_0x21ee3e&&(_0x21ee3e=_0x10535a['mimeType']||_0x3d1efb['getResponseHeader']('Content-Type'));
if(_0x21ee3e){
for(_0x4439e2 in _0x1252d7)if(_0x1252d7[_0x4439e2]&&_0x1252d7[_0x4439e2]['test'](_0x21ee3e)){
_0x352601['unshift'](_0x4439e2);
break;

}
}if(_0x352601[0x0]in _0xe6dad)_0x2a77c5=_0x352601[0x0];
else{
for(_0x4439e2 in _0xe6dad){
if(!_0x352601[0x0]||_0x10535a['converters'][_0x4439e2+'\x20'+_0x352601[0x0]]){
_0x2a77c5=_0x4439e2;
break;

}_0x56b62e||(_0x56b62e=_0x4439e2);

}_0x2a77c5=_0x2a77c5||_0x56b62e;

}_0x10535a=_0xe6dad=_0x2a77c5?(_0x2a77c5!==_0x352601[0x0]&&_0x352601['unshift'](_0x2a77c5),_0xe6dad[_0x2a77c5]):void 0x0;

}var _0xe31a9;
_0x2d7661:{
_0xe6dad=_0x258fd7,_0x21ee3e=_0x10535a,_0x4439e2=_0x529290,_0x2a77c5=_0x3b4c33;
var _0x88ebc1,_0x4a58cd,_0x41103b;
_0x10535a={

},_0x3d1efb=_0xe6dad['dataTypes']['slice']();
if(_0x3d1efb[0x1]){
for(_0x88ebc1 in _0xe6dad['converters'])_0x10535a[_0x88ebc1['toLowerCase']()]=_0xe6dad['converters'][_0x88ebc1];

}for(_0x56b62e=_0x3d1efb['shift']();
_0x56b62e;
)if(_0xe6dad['responseFields'][_0x56b62e]&&(_0x4439e2[_0xe6dad['responseFields'][_0x56b62e]]=_0x21ee3e),!_0x41103b&&_0x2a77c5&&_0xe6dad['dataFilter']&&(_0x21ee3e=_0xe6dad['dataFilter'](_0x21ee3e,_0xe6dad['dataType'])),_0x41103b=_0x56b62e,_0x56b62e=_0x3d1efb['shift']()){
if('*'===_0x56b62e)_0x56b62e=_0x41103b;
else{
if('*'!==_0x41103b&&_0x41103b!==_0x56b62e){
if(_0x88ebc1=_0x10535a[_0x41103b+'\x20'+_0x56b62e]||_0x10535a['*\x20'+_0x56b62e],!_0x88ebc1){
for(_0xe31a9 in _0x10535a)if(_0x4a58cd=_0xe31a9['split']('\x20'),_0x4a58cd[0x1]===_0x56b62e&&(_0x88ebc1=_0x10535a[_0x41103b+'\x20'+_0x4a58cd[0x0]]||_0x10535a['*\x20'+_0x4a58cd[0x0]])){
!0x0===_0x88ebc1?_0x88ebc1=_0x10535a[_0xe31a9]:!0x0!==_0x10535a[_0xe31a9]&&(_0x56b62e=_0x4a58cd[0x0],_0x3d1efb['unshift'](_0x4a58cd[0x1]));
break;

}
}if(!0x0!==_0x88ebc1){
if(_0x88ebc1&&_0xe6dad['throws'])_0x21ee3e=_0x88ebc1(_0x21ee3e);
else try{
_0x21ee3e=_0x88ebc1(_0x21ee3e);

}catch(_0x5e2d2b){
_0xe31a9={
'state':'parsererror','error':_0x88ebc1?_0x5e2d2b:'No\x20conversion\x20from\x20'+_0x41103b+'\x20to\x20'+_0x56b62e
};
break _0x2d7661;

}
}
}
}
}_0xe31a9={
'state':'success','data':_0x21ee3e
};

}_0x10535a=_0xe31a9,_0x3b4c33?(_0x258fd7['ifModified']&&(_0x385996=_0x529290['getResponseHeader']('Last-Modified'),_0x385996&&(_0x303cd6['lastModified'][_0x5b50e6]=_0x385996),_0x385996=_0x529290['getResponseHeader']('etag'),_0x385996&&(_0x303cd6['etag'][_0x5b50e6]=_0x385996)),0xcc===_0x3abee1||'HEAD'===_0x258fd7['type']?_0x268570='nocontent':0x130===_0x3abee1?_0x268570='notmodified':(_0x268570=_0x10535a['state'],_0x2eb611=_0x10535a['data'],_0x2fb736=_0x10535a['error'],_0x3b4c33=!_0x2fb736)):(_0x2fb736=_0x268570,!_0x3abee1&&_0x268570||(_0x268570='error',0x0>_0x3abee1&&(_0x3abee1=0x0))),_0x529290['status']=_0x3abee1,_0x529290['statusText']=(_0x296f28||_0x268570)+'',_0x3b4c33?_0x511afa['resolveWith'](_0x43d508,[_0x2eb611,_0x268570,_0x529290]):_0x511afa['rejectWith'](_0x43d508,[_0x529290,_0x268570,_0x2fb736]),_0x529290['statusCode'](_0x1ef99e),_0x1ef99e=void 0x0,_0x139802&&_0xc7b17c['trigger'](_0x3b4c33?'ajaxSuccess':'ajaxError',[_0x529290,_0x258fd7,_0x3b4c33?_0x2eb611:_0x2fb736]),_0x472212['fireWith'](_0x43d508,[_0x529290,_0x268570]),_0x139802&&(_0xc7b17c['trigger']('ajaxComplete',[_0x529290,_0x258fd7]),--_0x303cd6['active']||_0x303cd6['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x19b75c&&(_0x48ef80=_0x19b75c,_0x19b75c=void 0x0),_0x48ef80=_0x48ef80||{

};
var _0x3bb05b,_0x5b50e6,_0x4aceaf,_0x4702ef,_0x4328c7,_0xbbdf3e,_0x502b60,_0x139802,_0x17664a,_0x3b4a87,_0x258fd7=_0x303cd6['ajaxSetup']({

},_0x48ef80),_0x43d508=_0x258fd7['context']||_0x258fd7,_0xc7b17c=_0x258fd7['context']&&(_0x43d508['nodeType']||_0x43d508['jquery'])?_0x303cd6(_0x43d508):_0x303cd6['event'],_0x511afa=_0x303cd6['Deferred'](),_0x472212=_0x303cd6['Callbacks']('once\x20memory'),_0x1ef99e=_0x258fd7['statusCode']||{

},_0xe96248={

},_0x1a724d={

},_0xbbad84='canceled',_0x529290={
'readyState':0x0,'getResponseHeader':function(_0x13cd62){
var _0xc3013b;
if(_0x502b60){
if(!_0x4702ef){
for(_0x4702ef={

};
_0xc3013b=_0x3a293e['exec'](_0x4aceaf);
)_0x4702ef[_0xc3013b[0x1]['toLowerCase']()]=_0xc3013b[0x2];

}_0xc3013b=_0x4702ef[_0x13cd62['toLowerCase']()];

}return null==_0xc3013b?null:_0xc3013b;

},'getAllResponseHeaders':function(){
return _0x502b60?_0x4aceaf:null;

},'setRequestHeader':function(_0x2b6868,_0x3955de){
return null==_0x502b60&&(_0x2b6868=_0x1a724d[_0x2b6868['toLowerCase']()]=_0x1a724d[_0x2b6868['toLowerCase']()]||_0x2b6868,_0xe96248[_0x2b6868]=_0x3955de),this;

},'overrideMimeType':function(_0x4caf13){
return null==_0x502b60&&(_0x258fd7['mimeType']=_0x4caf13),this;

},'statusCode':function(_0x192756){
var _0xf2945d;
if(_0x192756){
if(_0x502b60)_0x529290['always'](_0x192756[_0x529290['status']]);
else{
for(_0xf2945d in _0x192756)_0x1ef99e[_0xf2945d]=[_0x1ef99e[_0xf2945d],_0x192756[_0xf2945d]];

}
}return this;

},'abort':function(_0x17b680){
return _0x17b680=_0x17b680||_0xbbad84,(_0x3bb05b&&_0x3bb05b['abort'](_0x17b680),_0x3aae37(0x0,_0x17b680),this);

}
};
if(_0x511afa['promise'](_0x529290),_0x258fd7['url']=((_0x19b75c||_0x258fd7['url']||_0x190a3c['href'])+'')['replace'](_0x588f9c,_0x190a3c['protocol']+'//'),_0x258fd7['type']=_0x48ef80['method']||_0x48ef80['type']||_0x258fd7['method']||_0x258fd7['type'],_0x258fd7['dataTypes']=(_0x258fd7['dataType']||'*')['toLowerCase']()['match'](_0x286b65)||[''],null==_0x258fd7['crossDomain']){
_0xbbdf3e=_0x3b86bb['createElement']('a');
try{
_0xbbdf3e['href']=_0x258fd7['url'],_0xbbdf3e['href']=_0xbbdf3e['href'],_0x258fd7['crossDomain']=_0xb4aa25['protocol']+'//'+_0xb4aa25['host']!=_0xbbdf3e['protocol']+'//'+_0xbbdf3e['host'];

}catch(_0x8ec18f){
_0x258fd7['crossDomain']=!0x0;

}
}if(_0x258fd7['data']&&_0x258fd7['processData']&&'string'!=typeof _0x258fd7['data']&&(_0x258fd7['data']=_0x303cd6['param'](_0x258fd7['data'],_0x258fd7['traditional'])),_0x4ec4ce(_0x406e80,_0x258fd7,_0x48ef80,_0x529290),_0x502b60)return _0x529290;
(_0x139802=_0x303cd6['event']&&_0x258fd7['global'])&&0x0===_0x303cd6['active']++&&_0x303cd6['event']['trigger']('ajaxStart'),_0x258fd7['type']=_0x258fd7['type']['toUpperCase'](),_0x258fd7['hasContent']=!_0x3f5e46['test'](_0x258fd7['type']),_0x5b50e6=_0x258fd7['url']['replace'](_0x53f294,''),_0x258fd7['hasContent']?_0x258fd7['data']&&_0x258fd7['processData']&&0x0===(_0x258fd7['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x258fd7['data']=_0x258fd7['data']['replace'](_0x2c2716,'+')):(_0x3b4a87=_0x258fd7['url']['slice'](_0x5b50e6['length']),_0x258fd7['data']&&(_0x5b50e6+=(_0xaec1c4['test'](_0x5b50e6)?'&':'?')+_0x258fd7['data'],delete _0x258fd7['data']),!0x1===_0x258fd7['cache']&&(_0x5b50e6=_0x5b50e6['replace'](_0x5781ef,'$1'),_0x3b4a87=(_0xaec1c4['test'](_0x5b50e6)?'&':'?')+'_='+_0x588ff7++ +_0x3b4a87),_0x258fd7['url']=_0x5b50e6+_0x3b4a87),_0x258fd7['ifModified']&&(_0x303cd6['lastModified'][_0x5b50e6]&&_0x529290['setRequestHeader']('If-Modified-Since',_0x303cd6['lastModified'][_0x5b50e6]),_0x303cd6['etag'][_0x5b50e6]&&_0x529290['setRequestHeader']('If-None-Match',_0x303cd6['etag'][_0x5b50e6])),(_0x258fd7['data']&&_0x258fd7['hasContent']&&!0x1!==_0x258fd7['contentType']||_0x48ef80['contentType'])&&_0x529290['setRequestHeader']('Content-Type',_0x258fd7['contentType']),_0x529290['setRequestHeader']('Accept',_0x258fd7['dataTypes'][0x0]&&_0x258fd7['accepts'][_0x258fd7['dataTypes'][0x0]]?_0x258fd7['accepts'][_0x258fd7['dataTypes'][0x0]]+('*'!==_0x258fd7['dataTypes'][0x0]?',\x20'+_0x5e653a+';
\x20q=0.01':''):_0x258fd7['accepts']['*']);
for(_0x17664a in _0x258fd7['headers'])_0x529290['setRequestHeader'](_0x17664a,_0x258fd7['headers'][_0x17664a]);
if(_0x258fd7['beforeSend']&&(!0x1===_0x258fd7['beforeSend']['call'](_0x43d508,_0x529290,_0x258fd7)||_0x502b60))return _0x529290['abort']();
if(_0xbbad84='abort',_0x472212['add'](_0x258fd7['complete']),_0x529290['done'](_0x258fd7['success']),_0x529290['fail'](_0x258fd7['error']),_0x3bb05b=_0x4ec4ce(_0x2631e8,_0x258fd7,_0x48ef80,_0x529290)){
if(_0x529290['readyState']=0x1,_0x139802&&_0xc7b17c['trigger']('ajaxSend',[_0x529290,_0x258fd7]),_0x502b60)return _0x529290;
_0x258fd7['async']&&0x0<_0x258fd7['timeout']&&(_0x4328c7=_0x3ac171['setTimeout'](function(){
_0x529290['abort']('timeout');

},_0x258fd7['timeout']));
try{
_0x502b60=!0x1,_0x3bb05b['send'](_0xe96248,_0x3aae37);

}catch(_0x1e5cc7){
if(_0x502b60)throw _0x1e5cc7;
_0x3aae37(-0x1,_0x1e5cc7);

}
}else _0x3aae37(-0x1,'No\x20Transport');
return _0x529290;

},'getJSON':function(_0x1b1460,_0x4e1df8,_0x4fe7ed){
return _0x303cd6['get'](_0x1b1460,_0x4e1df8,_0x4fe7ed,'json');

},'getScript':function(_0x3e391a,_0x8e5ff2){
return _0x303cd6['get'](_0x3e391a,void 0x0,_0x8e5ff2,'script');

}
}),_0x303cd6['each'](['get','post'],function(_0x510626,_0x3f3851){
_0x303cd6[_0x3f3851]=function(_0x31b3e9,_0x423e8b,_0x2ef9b2,_0x4fd050){
return _0x303cd6['isFunction'](_0x423e8b)&&(_0x4fd050=_0x4fd050||_0x2ef9b2,_0x2ef9b2=_0x423e8b,_0x423e8b=void 0x0),_0x303cd6['ajax'](_0x303cd6['extend']({
'url':_0x31b3e9,'type':_0x3f3851,'dataType':_0x4fd050,'data':_0x423e8b,'success':_0x2ef9b2
},_0x303cd6['isPlainObject'](_0x31b3e9)&&_0x31b3e9));

};

}),_0x303cd6['_evalUrl']=function(_0x562430){
return _0x303cd6['ajax']({
'url':_0x562430,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x303cd6['fn']['extend']({
'wrapAll':function(_0x34eb26){
var _0x239269;
return this[0x0]&&(_0x303cd6['isFunction'](_0x34eb26)&&(_0x34eb26=_0x34eb26['call'](this[0x0])),_0x239269=_0x303cd6(_0x34eb26,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x239269['insertBefore'](this[0x0]),_0x239269['map'](function(){
for(var _0x207295=this;
_0x207295['firstElementChild'];
)_0x207295=_0x207295['firstElementChild'];
return _0x207295;

})['append'](this)),this;

},'wrapInner':function(_0x524a26){
return _0x303cd6['isFunction'](_0x524a26)?this['each'](function(_0x328433){
_0x303cd6(this)['wrapInner'](_0x524a26['call'](this,_0x328433));

}):this['each'](function(){
var _0x55e0bd=_0x303cd6(this),_0x5ce059=_0x55e0bd['contents']();
_0x5ce059['length']?_0x5ce059['wrapAll'](_0x524a26):_0x55e0bd['append'](_0x524a26);

});

},'wrap':function(_0x4bd445){
var _0x46a9d=_0x303cd6['isFunction'](_0x4bd445);
return this['each'](function(_0x4482a1){
_0x303cd6(this)['wrapAll'](_0x46a9d?_0x4bd445['call'](this,_0x4482a1):_0x4bd445);

});

},'unwrap':function(_0x20e134){
return this['parent'](_0x20e134)['not']('body')['each'](function(){
_0x303cd6(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x303cd6['expr']['pseudos']['hidden']=function(_0x1acd8d){
return!_0x303cd6['expr']['pseudos']['visible'](_0x1acd8d);

},_0x303cd6['expr']['pseudos']['visible']=function(_0x529adc){
return!(!_0x529adc['offsetWidth']&&!_0x529adc['offsetHeight']&&!_0x529adc['getClientRects']()['length']);

},_0x303cd6['ajaxSettings']['xhr']=function(){
try{
return new _0x3ac171['XMLHttpRequest']();

}catch(_0x5320a1){

}
};
var _0x515366={
'0':0xc8,0x4c7:0xcc
},_0x55ceda=_0x303cd6['ajaxSettings']['xhr']();
_0x3e3c0f['cors']=!!_0x55ceda&&'withCredentials'in _0x55ceda,_0x3e3c0f['ajax']=_0x55ceda=!!_0x55ceda,_0x303cd6['ajaxTransport'](function(_0x39523e){
var _0x283b00,_0x2c191e;
if(_0x3e3c0f['cors']||_0x55ceda&&!_0x39523e['crossDomain'])return{
'send':function(_0x442081,_0x5c032b){
var _0x209c44,_0x44ff54=_0x39523e['xhr']();
if(_0x44ff54['open'](_0x39523e['type'],_0x39523e['url'],_0x39523e['async'],_0x39523e['username'],_0x39523e['password']),_0x39523e['xhrFields']){
for(_0x209c44 in _0x39523e['xhrFields'])_0x44ff54[_0x209c44]=_0x39523e['xhrFields'][_0x209c44];

}_0x39523e['mimeType']&&_0x44ff54['overrideMimeType']&&_0x44ff54['overrideMimeType'](_0x39523e['mimeType']),_0x39523e['crossDomain']||_0x442081['X-Requested-With']||(_0x442081['X-Requested-With']='XMLHttpRequest');
for(_0x209c44 in _0x442081)_0x44ff54['setRequestHeader'](_0x209c44,_0x442081[_0x209c44]);
_0x283b00=function(_0x2c6a7d){
return function(){
_0x283b00&&(_0x283b00=_0x2c191e=_0x44ff54['onload']=_0x44ff54['onerror']=_0x44ff54['onabort']=_0x44ff54['onreadystatechange']=null,'abort'===_0x2c6a7d?_0x44ff54['abort']():'error'===_0x2c6a7d?'number'!=typeof _0x44ff54['status']?_0x5c032b(0x0,'error'):_0x5c032b(_0x44ff54['status'],_0x44ff54['statusText']):_0x5c032b(_0x515366[_0x44ff54['status']]||_0x44ff54['status'],_0x44ff54['statusText'],'text'!==(_0x44ff54['responseType']||'text')||'string'!=typeof _0x44ff54['responseText']?{
'binary':_0x44ff54['response']
}:{
'text':_0x44ff54['responseText']
},_0x44ff54['getAllResponseHeaders']()));

};

},_0x44ff54['onload']=_0x283b00(),_0x2c191e=_0x44ff54['onerror']=_0x283b00('error'),void 0x0!==_0x44ff54['onabort']?_0x44ff54['onabort']=_0x2c191e:_0x44ff54['onreadystatechange']=function(){
0x4===_0x44ff54['readyState']&&_0x3ac171['setTimeout'](function(){
_0x283b00&&_0x2c191e();

});

},_0x283b00=_0x283b00('abort');
try{
_0x44ff54['send'](_0x39523e['hasContent']&&_0x39523e['data']||null);

}catch(_0x1ecaac){
if(_0x283b00)throw _0x1ecaac;

}
},'abort':function(){
_0x283b00&&_0x283b00();

}
};

}),_0x303cd6['ajaxPrefilter'](function(_0x5a590d){
_0x5a590d['crossDomain']&&(_0x5a590d['contents']['script']=!0x1);

}),_0x303cd6['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x2e1615){
return _0x303cd6['globalEval'](_0x2e1615),_0x2e1615;

}
}
}),_0x303cd6['ajaxPrefilter']('script',function(_0x3d9fdf){
void 0x0===_0x3d9fdf['cache']&&(_0x3d9fdf['cache']=!0x1),_0x3d9fdf['crossDomain']&&(_0x3d9fdf['type']='GET');

}),_0x303cd6['ajaxTransport']('script',function(_0x7a9de4){
if(_0x7a9de4['crossDomain']){
var _0x4a0623,_0x2994de;
return{
'send':function(_0x25c914,_0x16df9b){
_0x4a0623=_0x303cd6('<script>')['prop']({
'charset':_0x7a9de4['scriptCharset'],'src':_0x7a9de4['url']
})['on']('load\x20error',_0x2994de=function(_0xfe9e1f){
_0x4a0623['remove'](),_0x2994de=null,_0xfe9e1f&&_0x16df9b('error'===_0xfe9e1f['type']?0x194:0xc8,_0xfe9e1f['type']);

}),_0x3b86bb['head']['appendChild'](_0x4a0623[0x0]);

},'abort':function(){
_0x2994de&&_0x2994de();

}
};

}
});
var _0xc0d2d4=[],_0x365780=/(=)\?(?=&|$)|\?\?/;
_0x303cd6['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x4b7209=_0xc0d2d4['pop']()||_0x303cd6['expando']+'_'+_0x588ff7++;
return this[_0x4b7209]=!0x0,_0x4b7209;

}
}),_0x303cd6['ajaxPrefilter']('json\x20jsonp',function(_0x9f45ff,_0x28bfae,_0x33e69e){
var _0x182896,_0x3af0bb,_0x4ea6e1,_0x4cfbe0=!0x1!==_0x9f45ff['jsonp']&&(_0x365780['test'](_0x9f45ff['url'])?'url':'string'==typeof _0x9f45ff['data']&&0x0===(_0x9f45ff['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x365780['test'](_0x9f45ff['data'])&&'data');
if(_0x4cfbe0||'jsonp'===_0x9f45ff['dataTypes'][0x0])return _0x182896=_0x9f45ff['jsonpCallback']=_0x303cd6['isFunction'](_0x9f45ff['jsonpCallback'])?_0x9f45ff['jsonpCallback']():_0x9f45ff['jsonpCallback'],_0x4cfbe0?_0x9f45ff[_0x4cfbe0]=_0x9f45ff[_0x4cfbe0]['replace'](_0x365780,'$1'+_0x182896):!0x1!==_0x9f45ff['jsonp']&&(_0x9f45ff['url']+=(_0xaec1c4['test'](_0x9f45ff['url'])?'&':'?')+_0x9f45ff['jsonp']+'='+_0x182896),_0x9f45ff['converters']['script\x20json']=function(){
return _0x4ea6e1||_0x303cd6['error'](_0x182896+'\x20was\x20not\x20called'),_0x4ea6e1[0x0];

},_0x9f45ff['dataTypes'][0x0]='json',_0x3af0bb=_0x3ac171[_0x182896],_0x3ac171[_0x182896]=function(){
_0x4ea6e1=arguments;

},_0x33e69e['always'](function(){
void 0x0===_0x3af0bb?_0x303cd6(_0x3ac171)['removeProp'](_0x182896):_0x3ac171[_0x182896]=_0x3af0bb,_0x9f45ff[_0x182896]&&(_0x9f45ff['jsonpCallback']=_0x28bfae['jsonpCallback'],_0xc0d2d4['push'](_0x182896)),_0x4ea6e1&&_0x303cd6['isFunction'](_0x3af0bb)&&_0x3af0bb(_0x4ea6e1[0x0]),_0x4ea6e1=_0x3af0bb=void 0x0;

}),'script';

});
var _0x2969aa=_0x3e3c0f,_0x5d6b45,_0x59e968=_0x3b86bb['implementation']['createHTMLDocument']('')['body'];
_0x5d6b45=(_0x59e968['innerHTML']='<form></form><form></form>',0x2===_0x59e968['childNodes']['length']),_0x2969aa['createHTMLDocument']=_0x5d6b45,_0x303cd6['parseHTML']=function(_0x54bff8,_0x7b03f,_0x5bfff3){
if('string'!=typeof _0x54bff8)return[];
'boolean'==typeof _0x7b03f&&(_0x5bfff3=_0x7b03f,_0x7b03f=!0x1);
var _0x29200e,_0x340aa6,_0x3dbabd;
return _0x7b03f||(_0x3e3c0f['createHTMLDocument']?(_0x7b03f=_0x3b86bb['implementation']['createHTMLDocument'](''),_0x29200e=_0x7b03f['createElement']('base'),_0x29200e['href']=_0x3b86bb['location']['href'],_0x7b03f['head']['appendChild'](_0x29200e)):_0x7b03f=_0x3b86bb),_0x340aa6=_0x250067['exec'](_0x54bff8),_0x3dbabd=!_0x5bfff3&&[],_0x340aa6?[_0x7b03f['createElement'](_0x340aa6[0x1])]:(_0x340aa6=_0xa2db6a([_0x54bff8],_0x7b03f,_0x3dbabd),_0x3dbabd&&_0x3dbabd['length']&&_0x303cd6(_0x3dbabd)['remove'](),_0x303cd6['merge']([],_0x340aa6['childNodes']));

},_0x303cd6['fn']['load']=function(_0x5415a3,_0x3bf457,_0x265b07){
var _0x8c18b9,_0x4b0786,_0x474451,_0x58d5bd=this,_0x3e7e46=_0x5415a3['indexOf']('\x20');
return-0x1<_0x3e7e46&&(_0x8c18b9=_0x441455(_0x5415a3['slice'](_0x3e7e46)),_0x5415a3=_0x5415a3['slice'](0x0,_0x3e7e46)),_0x303cd6['isFunction'](_0x3bf457)?(_0x265b07=_0x3bf457,_0x3bf457=void 0x0):_0x3bf457&&'object'==typeof _0x3bf457&&(_0x4b0786='POST'),0x0<_0x58d5bd['length']&&_0x303cd6['ajax']({
'url':_0x5415a3,'type':_0x4b0786||'GET','dataType':'html','data':_0x3bf457
})['done'](function(_0x2b009a){
_0x474451=arguments,_0x58d5bd['html'](_0x8c18b9?_0x303cd6('<div>')['append'](_0x303cd6['parseHTML'](_0x2b009a))['find'](_0x8c18b9):_0x2b009a);

})['always'](_0x265b07&&function(_0x34b72d,_0x152239){
_0x58d5bd['each'](function(){
_0x265b07['apply'](this,_0x474451||[_0x34b72d['responseText'],_0x152239,_0x34b72d]);

});

}),this;

},_0x303cd6['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0xc426e8,_0x1e1203){
_0x303cd6['fn'][_0x1e1203]=function(_0x14a9d8){
return this['on'](_0x1e1203,_0x14a9d8);

};

}),_0x303cd6['expr']['pseudos']['animated']=function(_0x245e46){
return _0x303cd6['grep'](_0x303cd6['timers'],function(_0x50dfe6){
return _0x245e46===_0x50dfe6['elem'];

})['length'];

},_0x303cd6['offset']={
'setOffset':function(_0x22d603,_0x313551,_0x158e20){
var _0x3f9998,_0x278bfc,_0x1a164d,_0x561913,_0x573826,_0x334ed8,_0x526f52=_0x303cd6['css'](_0x22d603,'position'),_0x1cc31a=_0x303cd6(_0x22d603),_0x2f6f20={

};
'static'===_0x526f52&&(_0x22d603['style']['position']='relative'),_0x573826=_0x1cc31a['offset'](),_0x1a164d=_0x303cd6['css'](_0x22d603,'top'),_0x334ed8=_0x303cd6['css'](_0x22d603,'left'),('absolute'===_0x526f52||'fixed'===_0x526f52)&&-0x1<(_0x1a164d+_0x334ed8)['indexOf']('auto')?(_0x3f9998=_0x1cc31a['position'](),_0x561913=_0x3f9998['top'],_0x278bfc=_0x3f9998['left']):(_0x561913=parseFloat(_0x1a164d)||0x0,_0x278bfc=parseFloat(_0x334ed8)||0x0),_0x303cd6['isFunction'](_0x313551)&&(_0x313551=_0x313551['call'](_0x22d603,_0x158e20,_0x303cd6['extend']({

},_0x573826))),null!=_0x313551['top']&&(_0x2f6f20['top']=_0x313551['top']-_0x573826['top']+_0x561913),null!=_0x313551['left']&&(_0x2f6f20['left']=_0x313551['left']-_0x573826['left']+_0x278bfc),'using'in _0x313551?_0x313551['using']['call'](_0x22d603,_0x2f6f20):_0x1cc31a['css'](_0x2f6f20);

}
},_0x303cd6['fn']['extend']({
'offset':function(_0x66c630){
if(arguments['length'])return void 0x0===_0x66c630?this:this['each'](function(_0x291280){
_0x303cd6['offset']['setOffset'](this,_0x66c630,_0x291280);

});
var _0x307c42,_0x21f85e,_0x1af643,_0x374c12,_0x90adff=this[0x0];
if(_0x90adff)return _0x90adff['getClientRects']()['length']?(_0x1af643=_0x90adff['getBoundingClientRect'](),_0x307c42=_0x90adff['ownerDocument'],_0x21f85e=_0x307c42['documentElement'],_0x374c12=_0x307c42['defaultView'],{
'top':_0x1af643['top']+_0x374c12['pageYOffset']-_0x21f85e['clientTop'],'left':_0x1af643['left']+_0x374c12['pageXOffset']-_0x21f85e['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xa93799,_0x56eb51,_0x4e3931=this[0x0],_0x254002={
'top':0x0,'left':0x0
};
return'fixed'===_0x303cd6['css'](_0x4e3931,'position')?_0x56eb51=_0x4e3931['getBoundingClientRect']():(_0xa93799=this['offsetParent'](),_0x56eb51=this['offset'](),_0x16f7e1(_0xa93799[0x0],'html')||(_0x254002=_0xa93799['offset']()),_0x254002={
'top':_0x254002['top']+_0x303cd6['css'](_0xa93799[0x0],'borderTopWidth',!0x0),'left':_0x254002['left']+_0x303cd6['css'](_0xa93799[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x56eb51['top']-_0x254002['top']-_0x303cd6['css'](_0x4e3931,'marginTop',!0x0),'left':_0x56eb51['left']-_0x254002['left']-_0x303cd6['css'](_0x4e3931,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x419a4d=this['offsetParent'];
_0x419a4d&&'static'===_0x303cd6['css'](_0x419a4d,'position');
)_0x419a4d=_0x419a4d['offsetParent'];
return _0x419a4d||_0x469982;

});

}
}),_0x303cd6['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x121bfc,_0x27981a){
var _0x2482bc='pageYOffset'===_0x27981a;
_0x303cd6['fn'][_0x121bfc]=function(_0x553395){
return _0x563797(this,function(_0x1280dc,_0x305a92,_0xc74f92){
var _0x49b732;
return _0x303cd6['isWindow'](_0x1280dc)?_0x49b732=_0x1280dc:0x9===_0x1280dc['nodeType']&&(_0x49b732=_0x1280dc['defaultView']),void 0x0===_0xc74f92?_0x49b732?_0x49b732[_0x27981a]:_0x1280dc[_0x305a92]:void(_0x49b732?_0x49b732['scrollTo'](_0x2482bc?_0x49b732['pageXOffset']:_0xc74f92,_0x2482bc?_0xc74f92:_0x49b732['pageYOffset']):_0x1280dc[_0x305a92]=_0xc74f92);

},_0x121bfc,_0x553395,arguments['length']);

};

}),_0x303cd6['each'](['top','left'],function(_0x47b5c1,_0x125e00){
_0x303cd6['cssHooks'][_0x125e00]=_0x3b84f5(_0x3e3c0f['pixelPosition'],function(_0x22cef0,_0x52228d){
if(_0x52228d)return _0x52228d=_0x33abca(_0x22cef0,_0x125e00),_0x1d30bd['test'](_0x52228d)?_0x303cd6(_0x22cef0)['position']()[_0x125e00]+'px':_0x52228d;

});

}),_0x303cd6['each']({
'Height':'height','Width':'width'
},function(_0x4d57cc,_0x3a0cc1){
_0x303cd6['each']({
'padding':'inner'+_0x4d57cc,'content':_0x3a0cc1,'':'outer'+_0x4d57cc
},function(_0x350f9a,_0x142172){
_0x303cd6['fn'][_0x142172]=function(_0x4b5e3b,_0x471c9d){
var _0x35b2a2=arguments['length']&&(_0x350f9a||'boolean'!=typeof _0x4b5e3b),_0x5548d9=_0x350f9a||(!0x0===_0x4b5e3b||!0x0===_0x471c9d?'margin':'border');
return _0x563797(this,function(_0xabc6ed,_0x12a36e,_0x3c4aa8){
var _0x2eb898;
return _0x303cd6['isWindow'](_0xabc6ed)?0x0===_0x142172['indexOf']('outer')?_0xabc6ed['inner'+_0x4d57cc]:_0xabc6ed['document']['documentElement']['client'+_0x4d57cc]:0x9===_0xabc6ed['nodeType']?(_0x2eb898=_0xabc6ed['documentElement'],Math['max'](_0xabc6ed['body']['scroll'+_0x4d57cc],_0x2eb898['scroll'+_0x4d57cc],_0xabc6ed['body']['offset'+_0x4d57cc],_0x2eb898['offset'+_0x4d57cc],_0x2eb898['client'+_0x4d57cc])):void 0x0===_0x3c4aa8?_0x303cd6['css'](_0xabc6ed,_0x12a36e,_0x5548d9):_0x303cd6['style'](_0xabc6ed,_0x12a36e,_0x3c4aa8,_0x5548d9);

},_0x3a0cc1,_0x35b2a2?_0x4b5e3b:void 0x0,_0x35b2a2);

};

});

}),_0x303cd6['fn']['extend']({
'bind':function(_0x4aa29d,_0x3b3a17,_0x12381d){
return this['on'](_0x4aa29d,null,_0x3b3a17,_0x12381d);

},'unbind':function(_0xcb1904,_0x114757){
return this['off'](_0xcb1904,null,_0x114757);

},'delegate':function(_0x2783a8,_0x3b40d1,_0xd2580c,_0x797f7a){
return this['on'](_0x3b40d1,_0x2783a8,_0xd2580c,_0x797f7a);

},'undelegate':function(_0x1380fa,_0x44f949,_0x5d79da){
return 0x1===arguments['length']?this['off'](_0x1380fa,'**'):this['off'](_0x44f949,_0x1380fa||'**',_0x5d79da);

}
}),_0x303cd6['holdReady']=function(_0x23d278){
_0x23d278?_0x303cd6['readyWait']++:_0x303cd6['ready'](!0x0);

},_0x303cd6['isArray']=Array['isArray'],_0x303cd6['parseJSON']=JSON['parse'],_0x303cd6['nodeName']=_0x16f7e1,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x303cd6;

});
var _0x16af14=_0x3ac171['jQuery'],_0x5102df=_0x3ac171['$'];
return _0x303cd6['noConflict']=function(_0x4514ff){
return _0x3ac171['$']===_0x303cd6&&(_0x3ac171['$']=_0x5102df),_0x4514ff&&_0x3ac171['jQuery']===_0x303cd6&&(_0x3ac171['jQuery']=_0x16af14),_0x303cd6;

},_0x288284||(_0x3ac171['jQuery']=_0x3ac171['$']=_0x303cd6),_0x303cd6;

});
function getInternetExplorerVersion(){
var _0x24c469=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x24c469=parseFloat(RegExp['$1'])),_0x24c469;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4547b6){
for(var _0x3830ac=window['location']['search']['substring'](0x1)['split']('&'),_0x3083fb=0x0;
_0x3083fb<_0x3830ac['length'];
_0x3083fb++){
var _0x163dd8=_0x3830ac[_0x3083fb]['split']('=');
if(decodeURIComponent(_0x163dd8[0x0])==_0x4547b6)return decodeURIComponent(_0x163dd8[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x358f26,_0x3269da){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x3269da||null,this['settings']={

};
for(var _0x4ce7bd in this['defaults'])this['settings'][_0x4ce7bd]=this['defaults'][_0x4ce7bd];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x358f26)){
for(var _0x492f14 in _0x358f26)this['settings'][_0x492f14]=_0x358f26[_0x492f14];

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
var _0x28fe78=this,_0x37822f=this['settings'],_0x47ad71={

},_0x3fafd6;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x47ad71=jukebox['Manager']['features']);
if(!0x0===_0x47ad71['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x51f843=function(_0x5adb81){
_0x28fe78['__addToManager'](_0x5adb81);

};
this['context']['addEventListener']('canplaythrough',_0x51f843,!0x0),window['setTimeout'](function(){
_0x28fe78['context']['removeEventListener']('canplaythrough',_0x51f843,!0x0),_0x51f843('timeout');

},_0x37822f['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x3fafd6 in this['HTML5API'])this[_0x3fafd6]=this['HTML5API'][_0x3fafd6];
0x1<_0x47ad71['channels']?!0x0===_0x37822f['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x37822f['spritemap'][_0x37822f['autoplay']]&&this['play'](_0x37822f['autoplay']):0x1===_0x47ad71['channels']&&void 0x0!==_0x37822f['spritemap'][_0x37822f['autoplay']]&&(this['backgroundMusic']=_0x37822f['spritemap'][_0x37822f['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x37822f['autoplay'])),0x1==_0x47ad71['channels']&&!0x0!==_0x37822f['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x28fe78['isPlaying']&&(_0x28fe78['pause'](),_0x28fe78['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x28fe78['__wasAutoPaused']&&(_0x28fe78['resume'](),delete _0x28fe78['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x47ad71['flashaudio']){
for(_0x3fafd6 in this['FLASHAPI'])this[_0x3fafd6]=this['FLASHAPI'][_0x3fafd6];
_0x47ad71=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x37822f['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x47ad71),!0x0===_0x37822f['autoplay']?this['play'](0x0):_0x37822f['spritemap'][_0x37822f['autoplay']]&&this['play'](_0x37822f['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x562928){
var _0x219c72,_0x347cef=this['settings']['flashMediaElement'],_0x3462e2,_0x4b9070={
'flashvars':_0x562928['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x219c72=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x219c72);
var _0x39efa5=document['createElement']('object');
_0x39efa5['id']='jukebox-flashstream-'+this['id'],_0x39efa5['setAttribute']('type','application/x-shockwave-flash'),_0x39efa5['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x39efa5['setAttribute']('width','0'),_0x39efa5['setAttribute']('height','0'),_0x4b9070['movie']=_0x347cef+'?x='+(Date['now']?Date['now']():+new Date()),_0x4b9070['flashvars']=_0x562928['join']('&amp;
');
for(_0x3462e2 in _0x4b9070)_0x562928=document['createElement']('param'),_0x562928['setAttribute']('name',_0x3462e2),_0x562928['setAttribute']('value',_0x4b9070[_0x3462e2]),_0x39efa5['appendChild'](_0x562928);
_0x219c72['outerHTML']=_0x39efa5['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x219c72=document['createElement']('embed'),_0x219c72['id']='jukebox-flashstream-'+this['id'],_0x219c72['setAttribute']('type','application/x-shockwave-flash'),_0x219c72['setAttribute']('width','100'),_0x219c72['setAttribute']('height','100'),_0x4b9070['play']=!0x1,_0x4b9070['loop']=!0x1,_0x4b9070['src']=_0x347cef+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x3462e2 in _0x4b9070)_0x219c72['setAttribute'](_0x3462e2,_0x4b9070[_0x3462e2]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x219c72),this['context']=_0x219c72;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x1cbfd8=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x1cbfd8,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x1cbfd8-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2ad984,_0x3f81e4){
if(null!==this['isPlaying']&&!0x0!==_0x3f81e4)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2ad984,this['id']);
else{
var _0x2ad558=this['settings']['spritemap'],_0x37f2d8;
if(void 0x0!==_0x2ad558[_0x2ad984])_0x37f2d8=_0x2ad558[_0x2ad984]['start'];
else{
if('number'===typeof _0x2ad984){
_0x37f2d8=_0x2ad984;
for(var _0x176971 in _0x2ad558)if(_0x37f2d8>=_0x2ad558[_0x176971]['start']&&_0x37f2d8<=_0x2ad558[_0x176971]['end']){
_0x2ad984=_0x176971;
break;

}
}
}void 0x0!==_0x37f2d8&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2ad558[_0x2ad984])&&(this['isPlaying']=this['settings']['spritemap'][_0x2ad984],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x37f2d8));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x195680){
_0x195680='number'===typeof _0x195680?_0x195680:this['__lastPosition'];
if(null!==_0x195680)return this['play'](_0x195680),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x441593){
return this['context']['volume']=_0x441593,0.0001>Math['abs'](this['context']['volume']-_0x441593)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x55cc31){
try{
return this['context']['currentTime']=_0x55cc31,!0x0;

}catch(_0x4677f3){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x3eb330){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x3eb330),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x31bb57){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x31bb57):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x5c03b5){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x23f164 in this['defaults'])this['settings'][_0x23f164]=this['defaults'][_0x23f164];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5c03b5)){
for(var _0x21a01f in _0x5c03b5)this['settings'][_0x21a01f]=_0x5c03b5[_0x21a01f];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x13c325=window['Audio']&&new Audio();
if(_0x13c325&&_0x13c325['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x213779=[{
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
}],_0x2f5bff,_0x357af0,_0x30249d=0x0,_0x3d54f3=_0x213779['length'];
_0x30249d<_0x3d54f3;
_0x30249d++)if(_0x357af0=_0x213779[_0x30249d]['e'],_0x213779[_0x30249d]['m']['length']&&'object'===typeof _0x213779[_0x30249d]['m']){
for(var _0x48ef14=0x0,_0x57394e=_0x213779[_0x30249d]['m']['length'];
_0x48ef14<_0x57394e;
_0x48ef14++)if(_0x2f5bff=_0x213779[_0x30249d]['m'][_0x48ef14],''!==_0x13c325['canPlayType'](_0x2f5bff)){
this['codecs'][_0x357af0]=_0x2f5bff;
break;

}else this['codecs'][_0x357af0]||(this['codecs'][_0x357af0]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x13c325['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x13c325['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x24f975){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1bceba){
return this['__players']&&void 0x0!==this['__players'][_0x1bceba]?this['__players'][_0x1bceba]:null;

},'__getClone':function(_0x502ce6,_0x2bd605){
for(var _0x22924c in this['__clones']){
var _0x44d464=this['__clones'][_0x22924c];
if(null===_0x44d464['isPlaying']&&_0x44d464['origin']===_0x502ce6)return _0x44d464;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2bd605)){
_0x22924c={

};
for(var _0x744d0d in _0x2bd605)_0x22924c[_0x744d0d]=_0x2bd605[_0x744d0d];
return _0x22924c['autoplay']=!0x1,_0x744d0d=new jukebox['Player'](_0x22924c,_0x502ce6),_0x744d0d['isClone']=!0x0,_0x744d0d['wasReady']=!0x1,this['__clones'][_0x744d0d['id']]=_0x744d0d;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2b8706=this['__queue'][0x0],_0x239c0f=this['__getPlayerById'](_0x2b8706['origin']);
if(null!==_0x239c0f){
var _0x54122a=this['__getClone'](_0x2b8706['origin'],_0x239c0f['settings']);
null!==_0x54122a&&(!0x0===this['features']['volume']&&(_0x239c0f=this['__players'][_0x2b8706['origin']])&&_0x54122a['setVolume'](_0x239c0f['getVolume']()),this['add'](_0x54122a),_0x54122a['play'](_0x2b8706['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x54122a in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2b8706=this['__queue'][0x0],_0x239c0f=this['__getPlayerById'](_0x2b8706['origin']),null!==_0x239c0f&&_0x239c0f['play'](_0x2b8706['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2b8706=this['__players'][_0x54122a],_0x239c0f=_0x2b8706['getCurrentTime']()||0x0,_0x2b8706['isPlaying']&&!0x1===_0x2b8706['wasReady']?_0x2b8706['wasReady']=_0x2b8706['setCurrentTime'](_0x2b8706['isPlaying']['start']):_0x2b8706['isPlaying']&&!0x0===_0x2b8706['wasReady']?_0x239c0f>_0x2b8706['isPlaying']['end']&&(!0x0===_0x2b8706['isPlaying']['loop']?_0x2b8706['play'](_0x2b8706['isPlaying']['start'],!0x0):_0x2b8706['stop']()):_0x2b8706['isClone']&&null===_0x2b8706['isPlaying']?this['remove'](_0x2b8706):void 0x0!==_0x2b8706['backgroundMusic']&&null===_0x2b8706['isPlaying']&&_0x239c0f>_0x2b8706['backgroundMusic']['end']&&_0x2b8706['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x4893e3){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x4893e3)&&(_0x4893e3=[_0x4893e3]);
for(var _0x2ec17c=0x0,_0x87b8c=_0x4893e3['length'];
_0x2ec17c<_0x87b8c;
_0x2ec17c++){
var _0xd59ec9=_0x4893e3[_0x2ec17c],_0x46fd8f=_0xd59ec9['match'](/\.([^\.]*)$/)[0x1];
if(_0x46fd8f&&this['codecs'][_0x46fd8f])return _0xd59ec9;

}return null;

},'add':function(_0x3757f7){
return _0x3757f7 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3757f7['id']]?(this['__playersLength']++,this['__players'][_0x3757f7['id']]=_0x3757f7,!0x0):!0x1;

},'remove':function(_0x1dbf1b){
return _0x1dbf1b instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1dbf1b['id']]?(this['__playersLength']--,delete this['__players'][_0x1dbf1b['id']],!0x0):!0x1;

},'addToQueue':function(_0x5cb1f4,_0x116938){
return('string'===typeof _0x5cb1f4||'number'===typeof _0x5cb1f4)&&void 0x0!==this['__players'][_0x116938]?(this['__queue']['push']({
'pointer':_0x5cb1f4,'origin':_0x116938
}),!0x0):!0x1;

}
},(function(){
var _0x54cd7a=(function(){
var _0x2d0711=!![];
return function(_0x364377,_0x2a00ed){
var _0x740c61=_0x2d0711?function(){
if(_0x2a00ed){
var _0x49e4d7=_0x2a00ed['apply'](_0x364377,arguments);
return _0x2a00ed=null,_0x49e4d7;

}
}:function(){

};
return _0x2d0711=![],_0x740c61;

};

}()),_0x45c1be=_0x54cd7a(this,function(){
var _0x50fb8a;
try{
var _0x71bbd1=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x50fb8a=_0x71bbd1();

}catch(_0x342bab){
_0x50fb8a=window;

}var _0x315c96=new RegExp('[iCYSgONVMxvIpKgDVDALwpFHlXYFPbJgpJXNbUOlxzwNqPGlvURTiSuYP]','g'),_0x257a21='iCYScgdn-OfaNVMxvIcpKtgory.mDVaDALrwkepFHltXYjFs.cPobJgmpJXNbUOlxzwNqPGlvURTiSuYP'['replace'](_0x315c96,'')['split'](';
'),_0x151201,_0xb953b0,_0x35b109,_0x308bf7,_0x3995d9=function(_0x14c41c,_0x31f2e0,_0x47f5c0){
if(_0x14c41c['length']!=_0x31f2e0)return![];
for(var _0x31b20c=0x0;
_0x31b20c<_0x31f2e0;
_0x31b20c++){
for(var _0x118795=0x0;
_0x118795<_0x47f5c0['length'];
_0x118795+=0x2){
if(_0x31b20c==_0x47f5c0[_0x118795]&&_0x14c41c['charCodeAt'](_0x31b20c)!=_0x47f5c0[_0x118795+0x1])return![];

}
}return!![];

},_0xc9616f=function(_0x49448c,_0x3e4f8e,_0x2a4566){
return _0x3995d9(_0x3e4f8e,_0x2a4566,_0x49448c);

},_0x217c83=function(_0x59ddab,_0x2b3932,_0x180be1){
return _0xc9616f(_0x2b3932,_0x59ddab,_0x180be1);

},_0x182b22=function(_0x414515,_0x25c20e,_0x33eb68){
return _0x217c83(_0x25c20e,_0x33eb68,_0x414515);

};
for(var _0x3e3683 in _0x50fb8a){
if(_0x3995d9(_0x3e3683,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x151201=_0x3e3683;
break;

}
}for(var _0x5941a1 in _0x50fb8a[_0x151201]){
if(_0x182b22(0x6,_0x5941a1,[0x5,0x6e,0x0,0x64])){
_0xb953b0=_0x5941a1;
break;

}
}for(var _0x598914 in _0x50fb8a[_0x151201]){
if(_0x217c83(_0x598914,[0x7,0x6e,0x0,0x6c],0x8)){
_0x35b109=_0x598914;
break;

}
}if(!('~'>_0xb953b0))for(var _0x4dcdc5 in _0x50fb8a[_0x151201][_0x35b109]){
if(_0xc9616f([0x7,0x65,0x0,0x68],_0x4dcdc5,0x8)){
_0x308bf7=_0x4dcdc5;
break;

}
}if(!_0x151201||!_0x50fb8a[_0x151201])return;
var _0x5617c8=_0x50fb8a[_0x151201][_0xb953b0],_0x37a933=!!_0x50fb8a[_0x151201][_0x35b109]&&_0x50fb8a[_0x151201][_0x35b109][_0x308bf7],_0x1494e3=_0x5617c8||_0x37a933;
if(!_0x1494e3)return;
var _0x3b7940=![];
for(var _0x2fa1a3=0x0;
_0x2fa1a3<_0x257a21['length'];
_0x2fa1a3++){
var _0xb953b0=_0x257a21[_0x2fa1a3],_0x8db78d=_0xb953b0[0x0]===String['fromCharCode'](0x2e)?_0xb953b0['slice'](0x1):_0xb953b0,_0x534a4a=_0x1494e3['length']-_0x8db78d['length'],_0x49628a=_0x1494e3['indexOf'](_0x8db78d,_0x534a4a),_0x475e3e=_0x49628a!==-0x1&&_0x49628a===_0x534a4a;
_0x475e3e&&((_0x1494e3['length']==_0xb953b0['length']||_0xb953b0['indexOf']('.')===0x0)&&(_0x3b7940=!![]));

}if(!_0x3b7940){
var _0x35a097=new RegExp('[UYedIRyDdELMvsRGGhPrpAxzdLjRSVY]','g'),_0x182ab5='aUboYeduIRyt:bDdlELMavnksRGGhPrpAxzdLjRSVY'['replace'](_0x35a097,'');
_0x50fb8a[_0x151201][_0x35b109]=_0x182ab5;

}
});
_0x45c1be();
var _0xdfad1f=(function(){
var _0x5eed5c=!![];
return function(_0x24ad8f,_0x42b078){
var _0x3d9503=_0x5eed5c?function(){
if(_0x42b078){
var _0x15db55=_0x42b078['apply'](_0x24ad8f,arguments);
return _0x42b078=null,_0x15db55;

}
}:function(){

};
return _0x5eed5c=![],_0x3d9503;

};

}()),_0x14dee9=_0xdfad1f(this,function(){
var _0x3f38b6;
try{
var _0x57fa86=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3f38b6=_0x57fa86();

}catch(_0x107a43){
_0x3f38b6=window;

}var _0x31283d=_0x3f38b6['console']=_0x3f38b6['console']||{

},_0x5b0379=['log','warn','info','error','exception','table','trace'];
for(var _0xc30a68=0x0;
_0xc30a68<_0x5b0379['length'];
_0xc30a68++){
var _0x12d55e=_0xdfad1f['constructor']['prototype']['bind'](_0xdfad1f),_0x56b4d3=_0x5b0379[_0xc30a68],_0x427ab8=_0x31283d[_0x56b4d3]||_0x12d55e;
_0x12d55e['__proto__']=_0xdfad1f['bind'](_0xdfad1f),_0x12d55e['toString']=_0x427ab8['toString']['bind'](_0x427ab8),_0x31283d[_0x56b4d3]=_0x12d55e;

}
});
_0x14dee9();
var _0x3bde33=function(){
this['init']();

};
_0x3bde33['prototype']={
'init':function(){
var _0x310ce8=this||_0x4ec9fb;
return _0x310ce8['_codecs']={

},_0x310ce8['_howls']=[],_0x310ce8['_muted']=!0x1,_0x310ce8['_volume']=0x1,_0x310ce8['_canPlayEvent']='canplaythrough',_0x310ce8['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x310ce8['masterGain']=null,_0x310ce8['noAudio']=!0x1,_0x310ce8['usingWebAudio']=!0x0,_0x310ce8['autoSuspend']=!0x0,_0x310ce8['ctx']=null,_0x310ce8['mobileAutoEnable']=!0x0,_0x310ce8['_setup'](),_0x310ce8;

},'volume':function(_0x2900a8){
var _0x27e5e4=this||_0x4ec9fb;
_0x2900a8=parseFloat(_0x2900a8),_0x27e5e4['ctx']||_0x45c811();
if('undefined'!==typeof _0x2900a8&&0x0<=_0x2900a8&&0x1>=_0x2900a8){
_0x27e5e4['_volume']=_0x2900a8;
if(_0x27e5e4['_muted'])return _0x27e5e4;
_0x27e5e4['usingWebAudio']&&(_0x27e5e4['masterGain']['gain']['value']=_0x2900a8);
for(var _0x21d924=0x0;
_0x21d924<_0x27e5e4['_howls']['length'];
_0x21d924++)if(!_0x27e5e4['_howls'][_0x21d924]['_webAudio'])for(var _0x593d23=_0x27e5e4['_howls'][_0x21d924]['_getSoundIds'](),_0x311e88=0x0;
_0x311e88<_0x593d23['length'];
_0x311e88++){
var _0x28bb1b=_0x27e5e4['_howls'][_0x21d924]['_soundById'](_0x593d23[_0x311e88]);
_0x28bb1b&&_0x28bb1b['_node']&&(_0x28bb1b['_node']['volume']=_0x28bb1b['_volume']*_0x2900a8);

}return _0x27e5e4;

}return _0x27e5e4['_volume'];

},'mute':function(_0x48a8c4){
var _0x81bee7=this||_0x4ec9fb;
_0x81bee7['ctx']||_0x45c811(),_0x81bee7['_muted']=_0x48a8c4,_0x81bee7['usingWebAudio']&&(_0x81bee7['masterGain']['gain']['value']=_0x48a8c4?0x0:_0x81bee7['_volume']);
for(var _0x4cf947=0x0;
_0x4cf947<_0x81bee7['_howls']['length'];
_0x4cf947++)if(!_0x81bee7['_howls'][_0x4cf947]['_webAudio'])for(var _0x205b9a=_0x81bee7['_howls'][_0x4cf947]['_getSoundIds'](),_0x10d50d=0x0;
_0x10d50d<_0x205b9a['length'];
_0x10d50d++){
var _0x3a58ec=_0x81bee7['_howls'][_0x4cf947]['_soundById'](_0x205b9a[_0x10d50d]);
_0x3a58ec&&_0x3a58ec['_node']&&(_0x3a58ec['_node']['muted']=_0x48a8c4?!0x0:_0x3a58ec['_muted']);

}return _0x81bee7;

},'unload':function(){
for(var _0x550c76=this||_0x4ec9fb,_0x49edb1=_0x550c76['_howls']['length']-0x1;
0x0<=_0x49edb1;
_0x49edb1--)_0x550c76['_howls'][_0x49edb1]['unload']();
return _0x550c76['usingWebAudio']&&_0x550c76['ctx']&&'undefined'!==typeof _0x550c76['ctx']['close']&&(_0x550c76['ctx']['close'](),_0x550c76['ctx']=null,_0x45c811()),_0x550c76;

},'codecs':function(_0x49bcd5){
return(this||_0x4ec9fb)['_codecs'][_0x49bcd5['replace'](/^x-/,'')];

},'_setup':function(){
var _0x54ebd2=this||_0x4ec9fb;
_0x54ebd2['state']=_0x54ebd2['ctx']?_0x54ebd2['ctx']['state']||'running':'running',_0x54ebd2['_autoSuspend']();
if(!_0x54ebd2['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x589e9f=new Audio();
'undefined'===typeof _0x589e9f['oncanplaythrough']&&(_0x54ebd2['_canPlayEvent']='canplay');

}catch(_0x5a3aac){
_0x54ebd2['noAudio']=!0x0;

}else _0x54ebd2['noAudio']=!0x0;

}try{
_0x589e9f=new Audio(),_0x589e9f['muted']&&(_0x54ebd2['noAudio']=!0x0);

}catch(_0x5165cc){

}return _0x54ebd2['noAudio']||_0x54ebd2['_setupCodecs'](),_0x54ebd2;

},'_setupCodecs':function(){
var _0x45cd9c=this||_0x4ec9fb,_0x1341b2=null;
try{
_0x1341b2='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4117a1){
return _0x45cd9c;

}if(!_0x1341b2||'function'!==typeof _0x1341b2['canPlayType'])return _0x45cd9c;
var _0x2306ad=_0x1341b2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x17a567=_0x45cd9c['_navigator']&&_0x45cd9c['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x17a567=_0x17a567&&0x21>parseInt(_0x17a567[0x0]['split']('/')[0x1],0xa);
return _0x45cd9c['_codecs']={
'mp3':!(_0x17a567||!_0x2306ad&&!_0x1341b2['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2306ad,'opus':!!_0x1341b2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1341b2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x1341b2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1341b2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1341b2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x1341b2['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x1341b2['canPlayType']('audio/x-m4a;
')||_0x1341b2['canPlayType']('audio/m4a;
')||_0x1341b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1341b2['canPlayType']('audio/x-mp4;
')||_0x1341b2['canPlayType']('audio/mp4;
')||_0x1341b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1341b2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x1341b2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x1341b2['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x1341b2['canPlayType']('audio/x-flac;
')||_0x1341b2['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x45cd9c;

},'_enableMobileAudio':function(){
var _0x3cdab0=this||_0x4ec9fb,_0x8f906f=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i['test'](_0x3cdab0['_navigator']&&_0x3cdab0['_navigator']['userAgent']),_0xa238f5=!!('ontouchend'in window||_0x3cdab0['_navigator']&&0x0<_0x3cdab0['_navigator']['maxTouchPoints']||_0x3cdab0['_navigator']&&0x0<_0x3cdab0['_navigator']['msMaxTouchPoints']);
if(!_0x3cdab0['_mobileEnabled']&&_0x3cdab0['ctx']&&(_0x8f906f||_0xa238f5)){
_0x3cdab0['_mobileEnabled']=!0x1,!_0x3cdab0['_mobileUnloaded']&&0xac44!==_0x3cdab0['ctx']['sampleRate']&&(_0x3cdab0['_mobileUnloaded']=!0x0,_0x3cdab0['unload']()),_0x3cdab0['_scratchBuffer']=_0x3cdab0['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x591e90=function(){
var _0x1bf9eb=_0x3cdab0['ctx']['createBufferSource']();
_0x1bf9eb['buffer']=_0x3cdab0['_scratchBuffer'],_0x1bf9eb['connect'](_0x3cdab0['ctx']['destination']),'undefined'===typeof _0x1bf9eb['start']?_0x1bf9eb['noteOn'](0x0):_0x1bf9eb['start'](0x0),_0x1bf9eb['onended']=function(){
_0x1bf9eb['disconnect'](0x0),_0x3cdab0['_mobileEnabled']=!0x0,_0x3cdab0['mobileAutoEnable']=!0x1,document['removeEventListener']('touchend',_0x591e90,!0x0);

};

};
return document['addEventListener']('touchend',_0x591e90,!0x0),_0x3cdab0;

}
},'_autoSuspend':function(){
var _0x59ed6e=this;
if(_0x59ed6e['autoSuspend']&&_0x59ed6e['ctx']&&'undefined'!==typeof _0x59ed6e['ctx']['suspend']&&_0x4ec9fb['usingWebAudio']){
for(var _0x3e8a63=0x0;
_0x3e8a63<_0x59ed6e['_howls']['length'];
_0x3e8a63++)if(_0x59ed6e['_howls'][_0x3e8a63]['_webAudio']){
for(var _0x177980=0x0;
_0x177980<_0x59ed6e['_howls'][_0x3e8a63]['_sounds']['length'];
_0x177980++)if(!_0x59ed6e['_howls'][_0x3e8a63]['_sounds'][_0x177980]['_paused'])return _0x59ed6e;

}return _0x59ed6e['_suspendTimer']&&clearTimeout(_0x59ed6e['_suspendTimer']),_0x59ed6e['_suspendTimer']=setTimeout(function(){
_0x59ed6e['autoSuspend']&&(_0x59ed6e['_suspendTimer']=null,_0x59ed6e['state']='suspending',_0x59ed6e['ctx']['suspend']()['then'](function(){
_0x59ed6e['state']='suspended',_0x59ed6e['_resumeAfterSuspend']&&(delete _0x59ed6e['_resumeAfterSuspend'],_0x59ed6e['_autoResume']());

}));

},0x7530),_0x59ed6e;

}
},'_autoResume':function(){
var _0x300dfa=this;
if(_0x300dfa['ctx']&&'undefined'!==typeof _0x300dfa['ctx']['resume']&&_0x4ec9fb['usingWebAudio'])return'running'===_0x300dfa['state']&&_0x300dfa['_suspendTimer']?(clearTimeout(_0x300dfa['_suspendTimer']),_0x300dfa['_suspendTimer']=null):'suspended'===_0x300dfa['state']?(_0x300dfa['state']='resuming',_0x300dfa['ctx']['resume']()['then'](function(){
_0x300dfa['state']='running';
for(var _0x551600=0x0;
_0x551600<_0x300dfa['_howls']['length'];
_0x551600++)_0x300dfa['_howls'][_0x551600]['_emit']('resume');

}),_0x300dfa['_suspendTimer']&&(clearTimeout(_0x300dfa['_suspendTimer']),_0x300dfa['_suspendTimer']=null)):'suspending'===_0x300dfa['state']&&(_0x300dfa['_resumeAfterSuspend']=!0x0),_0x300dfa;

}
};
var _0x4ec9fb=new _0x3bde33(),_0x2b2c74=function(_0x4492b7){
!_0x4492b7['src']||0x0===_0x4492b7['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4492b7);

};
_0x2b2c74['prototype']={
'init':function(_0x2daee9){
var _0x39b6dc=this;
return _0x4ec9fb['ctx']||_0x45c811(),_0x39b6dc['_autoplay']=_0x2daee9['autoplay']||!0x1,_0x39b6dc['_format']='string'!==typeof _0x2daee9['format']?_0x2daee9['format']:[_0x2daee9['format']],_0x39b6dc['_html5']=_0x2daee9['html5']||!0x1,_0x39b6dc['_muted']=_0x2daee9['mute']||!0x1,_0x39b6dc['_loop']=_0x2daee9['loop']||!0x1,_0x39b6dc['_pool']=_0x2daee9['pool']||0x5,_0x39b6dc['_preload']='boolean'===typeof _0x2daee9['preload']?_0x2daee9['preload']:!0x0,_0x39b6dc['_rate']=_0x2daee9['rate']||0x1,_0x39b6dc['_sprite']=_0x2daee9['sprite']||{

},_0x39b6dc['_src']='string'!==typeof _0x2daee9['src']?_0x2daee9['src']:[_0x2daee9['src']],_0x39b6dc['_volume']=void 0x0!==_0x2daee9['volume']?_0x2daee9['volume']:0x1,_0x39b6dc['_duration']=0x0,_0x39b6dc['_state']='unloaded',_0x39b6dc['_sounds']=[],_0x39b6dc['_endTimers']={

},_0x39b6dc['_queue']=[],_0x39b6dc['_onend']=_0x2daee9['onend']?[{
'fn':_0x2daee9['onend']
}]:[],_0x39b6dc['_onfade']=_0x2daee9['onfade']?[{
'fn':_0x2daee9['onfade']
}]:[],_0x39b6dc['_onload']=_0x2daee9['onload']?[{
'fn':_0x2daee9['onload']
}]:[],_0x39b6dc['_onloaderror']=_0x2daee9['onloaderror']?[{
'fn':_0x2daee9['onloaderror']
}]:[],_0x39b6dc['_onpause']=_0x2daee9['onpause']?[{
'fn':_0x2daee9['onpause']
}]:[],_0x39b6dc['_onplay']=_0x2daee9['onplay']?[{
'fn':_0x2daee9['onplay']
}]:[],_0x39b6dc['_onstop']=_0x2daee9['onstop']?[{
'fn':_0x2daee9['onstop']
}]:[],_0x39b6dc['_onmute']=_0x2daee9['onmute']?[{
'fn':_0x2daee9['onmute']
}]:[],_0x39b6dc['_onvolume']=_0x2daee9['onvolume']?[{
'fn':_0x2daee9['onvolume']
}]:[],_0x39b6dc['_onrate']=_0x2daee9['onrate']?[{
'fn':_0x2daee9['onrate']
}]:[],_0x39b6dc['_onseek']=_0x2daee9['onseek']?[{
'fn':_0x2daee9['onseek']
}]:[],_0x39b6dc['_onresume']=[],_0x39b6dc['_webAudio']=_0x4ec9fb['usingWebAudio']&&!_0x39b6dc['_html5'],'undefined'!==typeof _0x4ec9fb['ctx']&&_0x4ec9fb['ctx']&&_0x4ec9fb['mobileAutoEnable']&&_0x4ec9fb['_enableMobileAudio'](),_0x4ec9fb['_howls']['push'](_0x39b6dc),_0x39b6dc['_autoplay']&&_0x39b6dc['_queue']['push']({
'event':'play','action':function(){
_0x39b6dc['play']();

}
}),_0x39b6dc['_preload']&&_0x39b6dc['load'](),_0x39b6dc;

},'load':function(){
var _0x133d5c=null;
if(_0x4ec9fb['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x334541=0x0;
_0x334541<this['_src']['length'];
_0x334541++){
var _0x4dab29,_0x5645c5;
if(this['_format']&&this['_format'][_0x334541])_0x4dab29=this['_format'][_0x334541];
else{
_0x5645c5=this['_src'][_0x334541];
if('string'!==typeof _0x5645c5){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4dab29=/^data:audio\/([^;
,]+);
/i['exec'](_0x5645c5))||(_0x4dab29=/\.([^.]+)$/['exec'](_0x5645c5['split']('?',0x1)[0x0])),_0x4dab29&&(_0x4dab29=_0x4dab29[0x1]['toLowerCase']());

}if(_0x4ec9fb['codecs'](_0x4dab29)){
_0x133d5c=this['_src'][_0x334541];
break;

}
}if(_0x133d5c){
this['_src']=_0x133d5c,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x133d5c['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x590580(this);
if(this['_webAudio']){
var _0x27318c=this,_0x3e46a8=_0x27318c['_src'];
if(_0x10b071[_0x3e46a8])_0x27318c['_duration']=_0x10b071[_0x3e46a8]['duration'],_0x71b70b(_0x27318c);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x3e46a8)){
_0x133d5c=atob(_0x3e46a8['split'](',')[0x1]),_0x334541=new Uint8Array(_0x133d5c['length']);
for(_0x4dab29=0x0;
_0x4dab29<_0x133d5c['length'];
++_0x4dab29)_0x334541[_0x4dab29]=_0x133d5c['charCodeAt'](_0x4dab29);
_0x194c4a(_0x334541['buffer'],_0x27318c);

}else{
var _0x2741d7=new XMLHttpRequest();
_0x2741d7['open']('GET',_0x3e46a8,!0x0),_0x2741d7['responseType']='arraybuffer',_0x2741d7['onload']=function(){
var _0x294801=(_0x2741d7['status']+'')[0x0];
'0'!==_0x294801&&'2'!==_0x294801&&'3'!==_0x294801?_0x27318c['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x2741d7['status']+'.'):_0x194c4a(_0x2741d7['response'],_0x27318c);

},_0x2741d7['onerror']=function(){
_0x27318c['_webAudio']&&(_0x27318c['_html5']=!0x0,_0x27318c['_webAudio']=!0x1,_0x27318c['_sounds']=[],delete _0x10b071[_0x3e46a8],_0x27318c['load']());

};
try{
_0x2741d7['send']();

}catch(_0x5141f8){
_0x2741d7['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x51c981,_0x5bfbf7){
var _0x504363=this,_0x4995f8=null;
if('number'===typeof _0x51c981)_0x4995f8=_0x51c981,_0x51c981=null;
else{
if('string'===typeof _0x51c981&&'loaded'===_0x504363['_state']&&!_0x504363['_sprite'][_0x51c981])return null;
if('undefined'===typeof _0x51c981){
_0x51c981='__default';
for(var _0x472bc8=0x0,_0x3c39b3=0x0;
_0x3c39b3<_0x504363['_sounds']['length'];
_0x3c39b3++)_0x504363['_sounds'][_0x3c39b3]['_paused']&&!_0x504363['_sounds'][_0x3c39b3]['_ended']&&(_0x472bc8++,_0x4995f8=_0x504363['_sounds'][_0x3c39b3]['_id']);
0x1===_0x472bc8?_0x51c981=null:_0x4995f8=null;

}
}var _0x504493=_0x4995f8?_0x504363['_soundById'](_0x4995f8):_0x504363['_inactiveSound']();
if(!_0x504493)return null;
_0x4995f8&&!_0x51c981&&(_0x51c981=_0x504493['_sprite']||'__default');
if('loaded'!==_0x504363['_state']&&!_0x504363['_sprite'][_0x51c981])return _0x504363['_queue']['push']({
'event':'play','action':function(){
_0x504363['play'](_0x504363['_soundById'](_0x504493['_id'])?_0x504493['_id']:void 0x0);

}
}),_0x504493['_id'];
if(_0x4995f8&&!_0x504493['_paused'])return _0x5bfbf7||setTimeout(function(){
_0x504363['_emit']('play',_0x504493['_id']);

},0x0),_0x504493['_id'];
_0x504363['_webAudio']&&_0x4ec9fb['_autoResume']();
var _0x4980c0=Math['max'](0x0,0x0<_0x504493['_seek']?_0x504493['_seek']:_0x504363['_sprite'][_0x51c981][0x0]/0x3e8),_0x5394bd=Math['max'](0x0,(_0x504363['_sprite'][_0x51c981][0x0]+_0x504363['_sprite'][_0x51c981][0x1])/0x3e8-_0x4980c0),_0x447ff7=0x3e8*_0x5394bd/Math['abs'](_0x504493['_rate']);
_0x504493['_paused']=!0x1,_0x504493['_ended']=!0x1,_0x504493['_sprite']=_0x51c981,_0x504493['_seek']=_0x4980c0,_0x504493['_start']=_0x504363['_sprite'][_0x51c981][0x0]/0x3e8,_0x504493['_stop']=(_0x504363['_sprite'][_0x51c981][0x0]+_0x504363['_sprite'][_0x51c981][0x1])/0x3e8,_0x504493['_loop']=!(!_0x504493['_loop']&&!_0x504363['_sprite'][_0x51c981][0x2]);
var _0x3f987a=_0x504493['_node'];
if(_0x504363['_webAudio'])_0x4995f8=function(){
_0x504363['_refreshBuffer'](_0x504493),_0x3f987a['gain']['setValueAtTime'](_0x504493['_muted']||_0x504363['_muted']?0x0:_0x504493['_volume'],_0x4ec9fb['ctx']['currentTime']),_0x504493['_playStart']=_0x4ec9fb['ctx']['currentTime'],'undefined'===typeof _0x3f987a['bufferSource']['start']?_0x504493['_loop']?_0x3f987a['bufferSource']['noteGrainOn'](0x0,_0x4980c0,0x15180):_0x3f987a['bufferSource']['noteGrainOn'](0x0,_0x4980c0,_0x5394bd):_0x504493['_loop']?_0x3f987a['bufferSource']['start'](0x0,_0x4980c0,0x15180):_0x3f987a['bufferSource']['start'](0x0,_0x4980c0,_0x5394bd),Infinity!==_0x447ff7&&(_0x504363['_endTimers'][_0x504493['_id']]=setTimeout(_0x504363['_ended']['bind'](_0x504363,_0x504493),_0x447ff7)),_0x5bfbf7||setTimeout(function(){
_0x504363['_emit']('play',_0x504493['_id']);

},0x0);

},_0x472bc8='running'===_0x4ec9fb['state'],'loaded'===_0x504363['_state']&&_0x472bc8?_0x4995f8():(_0x504363['once'](_0x472bc8?'load':'resume',_0x4995f8,_0x472bc8?_0x504493['_id']:null),_0x504363['_clearTimer'](_0x504493['_id']));
else{
var _0x428c4=function(){
_0x3f987a['currentTime']=_0x4980c0,_0x3f987a['muted']=_0x504493['_muted']||_0x504363['_muted']||_0x4ec9fb['_muted']||_0x3f987a['muted'],_0x3f987a['volume']=_0x504493['_volume']*_0x4ec9fb['volume'](),_0x3f987a['playbackRate']=_0x504493['_rate'],setTimeout(function(){
_0x3f987a['play'](),Infinity!==_0x447ff7&&(_0x504363['_endTimers'][_0x504493['_id']]=setTimeout(_0x504363['_ended']['bind'](_0x504363,_0x504493),_0x447ff7)),_0x5bfbf7||_0x504363['_emit']('play',_0x504493['_id']);

},0x0);

},_0x4995f8='loaded'===_0x504363['_state']&&(window&&window['ejecta']||!_0x3f987a['readyState']&&_0x4ec9fb['_navigator']['isCocoonJS']);
if(0x4===_0x3f987a['readyState']||_0x4995f8)_0x428c4();
else{
var _0x4dc28c=function(){
_0x428c4(),_0x3f987a['removeEventListener'](_0x4ec9fb['_canPlayEvent'],_0x4dc28c,!0x1);

};
_0x3f987a['addEventListener'](_0x4ec9fb['_canPlayEvent'],_0x4dc28c,!0x1),_0x504363['_clearTimer'](_0x504493['_id']);

}
}return _0x504493['_id'];

},'pause':function(_0x477fac,_0x40a8c2){
var _0x21be2a=this;
if('loaded'!==_0x21be2a['_state'])return _0x21be2a['_queue']['push']({
'event':'pause','action':function(){
_0x21be2a['pause'](_0x477fac);

}
}),_0x21be2a;
for(var _0x429cff=_0x21be2a['_getSoundIds'](_0x477fac),_0x13a750=0x0;
_0x13a750<_0x429cff['length'];
_0x13a750++){
_0x21be2a['_clearTimer'](_0x429cff[_0x13a750]);
var _0x582c3d=_0x21be2a['_soundById'](_0x429cff[_0x13a750]);
if(_0x582c3d&&!_0x582c3d['_paused']&&(_0x582c3d['_seek']=_0x21be2a['seek'](_0x429cff[_0x13a750]),_0x582c3d['_rateSeek']=0x0,_0x582c3d['_paused']=!0x0,_0x21be2a['_stopFade'](_0x429cff[_0x13a750]),_0x582c3d['_node'])){
if(_0x21be2a['_webAudio']){
if(!_0x582c3d['_node']['bufferSource'])break;
'undefined'===typeof _0x582c3d['_node']['bufferSource']['stop']?_0x582c3d['_node']['bufferSource']['noteOff'](0x0):_0x582c3d['_node']['bufferSource']['stop'](0x0),_0x21be2a['_cleanBuffer'](_0x582c3d['_node']);

}else(!isNaN(_0x582c3d['_node']['duration'])||Infinity===_0x582c3d['_node']['duration'])&&_0x582c3d['_node']['pause']();

}_0x40a8c2||_0x21be2a['_emit']('pause',_0x582c3d?_0x582c3d['_id']:null);

}return _0x21be2a;

},'stop':function(_0x2c7006,_0x3f1d33){
var _0x220f6c=this;
if('loaded'!==_0x220f6c['_state'])return _0x220f6c['_queue']['push']({
'event':'stop','action':function(){
_0x220f6c['stop'](_0x2c7006);

}
}),_0x220f6c;
for(var _0x38b521=_0x220f6c['_getSoundIds'](_0x2c7006),_0x4c28fd=0x0;
_0x4c28fd<_0x38b521['length'];
_0x4c28fd++){
_0x220f6c['_clearTimer'](_0x38b521[_0x4c28fd]);
var _0x267c16=_0x220f6c['_soundById'](_0x38b521[_0x4c28fd]);
if(_0x267c16&&(_0x267c16['_seek']=_0x267c16['_start']||0x0,_0x267c16['_rateSeek']=0x0,_0x267c16['_paused']=!0x0,_0x267c16['_ended']=!0x0,_0x220f6c['_stopFade'](_0x38b521[_0x4c28fd]),_0x267c16['_node'])){
if(_0x220f6c['_webAudio']){
if(!_0x267c16['_node']['bufferSource']){
_0x3f1d33||_0x220f6c['_emit']('stop',_0x267c16['_id']);
break;

}'undefined'===typeof _0x267c16['_node']['bufferSource']['stop']?_0x267c16['_node']['bufferSource']['noteOff'](0x0):_0x267c16['_node']['bufferSource']['stop'](0x0),_0x220f6c['_cleanBuffer'](_0x267c16['_node']);

}else{
if(!isNaN(_0x267c16['_node']['duration'])||Infinity===_0x267c16['_node']['duration'])_0x267c16['_node']['currentTime']=_0x267c16['_start']||0x0,_0x267c16['_node']['pause']();

}
}_0x267c16&&!_0x3f1d33&&_0x220f6c['_emit']('stop',_0x267c16['_id']);

}return _0x220f6c;

},'mute':function(_0x44733f,_0x576f8a){
var _0x221e76=this;
if('loaded'!==_0x221e76['_state'])return _0x221e76['_queue']['push']({
'event':'mute','action':function(){
_0x221e76['mute'](_0x44733f,_0x576f8a);

}
}),_0x221e76;
if('undefined'===typeof _0x576f8a){
if('boolean'===typeof _0x44733f)_0x221e76['_muted']=_0x44733f;
else return _0x221e76['_muted'];

}for(var _0x4f99fc=_0x221e76['_getSoundIds'](_0x576f8a),_0x582857=0x0;
_0x582857<_0x4f99fc['length'];
_0x582857++){
var _0x503073=_0x221e76['_soundById'](_0x4f99fc[_0x582857]);
_0x503073&&(_0x503073['_muted']=_0x44733f,_0x221e76['_webAudio']&&_0x503073['_node']?_0x503073['_node']['gain']['setValueAtTime'](_0x44733f?0x0:_0x503073['_volume'],_0x4ec9fb['ctx']['currentTime']):_0x503073['_node']&&(_0x503073['_node']['muted']=_0x4ec9fb['_muted']?!0x0:_0x44733f),_0x221e76['_emit']('mute',_0x503073['_id']));

}return _0x221e76;

},'volume':function(){
var _0xc0f77b=this,_0x1f8393=arguments,_0x27b206,_0x2bac64;
if(0x0===_0x1f8393['length'])return _0xc0f77b['_volume'];
0x1===_0x1f8393['length']||0x2===_0x1f8393['length']&&'undefined'===typeof _0x1f8393[0x1]?0x0<=_0xc0f77b['_getSoundIds']()['indexOf'](_0x1f8393[0x0])?_0x2bac64=parseInt(_0x1f8393[0x0],0xa):_0x27b206=parseFloat(_0x1f8393[0x0]):0x2<=_0x1f8393['length']&&(_0x27b206=parseFloat(_0x1f8393[0x0]),_0x2bac64=parseInt(_0x1f8393[0x1],0xa));
var _0x5e8024;
if('undefined'!==typeof _0x27b206&&0x0<=_0x27b206&&0x1>=_0x27b206){
if('loaded'!==_0xc0f77b['_state'])return _0xc0f77b['_queue']['push']({
'event':'volume','action':function(){
_0xc0f77b['volume']['apply'](_0xc0f77b,_0x1f8393);

}
}),_0xc0f77b;
'undefined'===typeof _0x2bac64&&(_0xc0f77b['_volume']=_0x27b206),_0x2bac64=_0xc0f77b['_getSoundIds'](_0x2bac64);
for(var _0x1d1434=0x0;
_0x1d1434<_0x2bac64['length'];
_0x1d1434++)if(_0x5e8024=_0xc0f77b['_soundById'](_0x2bac64[_0x1d1434]))_0x5e8024['_volume']=_0x27b206,_0x1f8393[0x2]||_0xc0f77b['_stopFade'](_0x2bac64[_0x1d1434]),_0xc0f77b['_webAudio']&&_0x5e8024['_node']&&!_0x5e8024['_muted']?_0x5e8024['_node']['gain']['setValueAtTime'](_0x27b206,_0x4ec9fb['ctx']['currentTime']):_0x5e8024['_node']&&!_0x5e8024['_muted']&&(_0x5e8024['_node']['volume']=_0x27b206*_0x4ec9fb['volume']()),_0xc0f77b['_emit']('volume',_0x5e8024['_id']);

}else return(_0x5e8024=_0x2bac64?_0xc0f77b['_soundById'](_0x2bac64):_0xc0f77b['_sounds'][0x0])?_0x5e8024['_volume']:0x0;
return _0xc0f77b;

},'fade':function(_0x2090b9,_0x37622a,_0x2b2b20,_0x271f60){
var _0x43b3ba=this,_0x3cbd3e=Math['abs'](_0x2090b9-_0x37622a),_0x2c71a1=_0x2090b9>_0x37622a?'out':'in',_0x360632=_0x3cbd3e/0.01,_0x3cbd3e=0x0<_0x360632?_0x2b2b20/_0x360632:_0x2b2b20;
0x4>_0x3cbd3e&&(_0x360632=Math['ceil'](_0x360632/(0x4/_0x3cbd3e)),_0x3cbd3e=0x4);
if('loaded'!==_0x43b3ba['_state'])return _0x43b3ba['_queue']['push']({
'event':'fade','action':function(){
_0x43b3ba['fade'](_0x2090b9,_0x37622a,_0x2b2b20,_0x271f60);

}
}),_0x43b3ba;
_0x43b3ba['volume'](_0x2090b9,_0x271f60);
for(var _0x71eb4d=_0x43b3ba['_getSoundIds'](_0x271f60),_0x3c7d22=0x0;
_0x3c7d22<_0x71eb4d['length'];
_0x3c7d22++){
var _0x96cb0a=_0x43b3ba['_soundById'](_0x71eb4d[_0x3c7d22]);
if(_0x96cb0a){
_0x271f60||_0x43b3ba['_stopFade'](_0x71eb4d[_0x3c7d22]);
if(_0x43b3ba['_webAudio']&&!_0x96cb0a['_muted']){
var _0x1b97ca=_0x4ec9fb['ctx']['currentTime'],_0x3ea6fa=_0x1b97ca+_0x2b2b20/0x3e8;
_0x96cb0a['_volume']=_0x2090b9,_0x96cb0a['_node']['gain']['setValueAtTime'](_0x2090b9,_0x1b97ca),_0x96cb0a['_node']['gain']['linearRampToValueAtTime'](_0x37622a,_0x3ea6fa);

}var _0x358f59=_0x2090b9;
_0x96cb0a['_interval']=setInterval(function(_0x502e01,_0x25d7d9){
0x0<_0x360632&&(_0x358f59+='in'===_0x2c71a1?0.01:-0.01),_0x358f59=Math['max'](0x0,_0x358f59),_0x358f59=Math['min'](0x1,_0x358f59),_0x358f59=Math['round'](0x64*_0x358f59)/0x64,_0x43b3ba['_webAudio']?('undefined'===typeof _0x271f60&&(_0x43b3ba['_volume']=_0x358f59),_0x25d7d9['_volume']=_0x358f59):_0x43b3ba['volume'](_0x358f59,_0x502e01,!0x0),_0x358f59===_0x37622a&&(clearInterval(_0x25d7d9['_interval']),_0x25d7d9['_interval']=null,_0x43b3ba['volume'](_0x358f59,_0x502e01),_0x43b3ba['_emit']('fade',_0x502e01));

}['bind'](_0x43b3ba,_0x71eb4d[_0x3c7d22],_0x96cb0a),_0x3cbd3e);

}
}return _0x43b3ba;

},'_stopFade':function(_0x3c36b0){
var _0x431c1b=this['_soundById'](_0x3c36b0);
return _0x431c1b&&_0x431c1b['_interval']&&(this['_webAudio']&&_0x431c1b['_node']['gain']['cancelScheduledValues'](_0x4ec9fb['ctx']['currentTime']),clearInterval(_0x431c1b['_interval']),_0x431c1b['_interval']=null,this['_emit']('fade',_0x3c36b0)),this;

},'loop':function(){
var _0x10d466=arguments,_0x82ad4d,_0x388a97;
if(0x0===_0x10d466['length'])return this['_loop'];
if(0x1===_0x10d466['length']){
if('boolean'===typeof _0x10d466[0x0])this['_loop']=_0x82ad4d=_0x10d466[0x0];
else return(_0x10d466=this['_soundById'](parseInt(_0x10d466[0x0],0xa)))?_0x10d466['_loop']:!0x1;

}else 0x2===_0x10d466['length']&&(_0x82ad4d=_0x10d466[0x0],_0x388a97=parseInt(_0x10d466[0x1],0xa));
_0x388a97=this['_getSoundIds'](_0x388a97);
for(var _0x441cd4=0x0;
_0x441cd4<_0x388a97['length'];
_0x441cd4++)if(_0x10d466=this['_soundById'](_0x388a97[_0x441cd4])){
if(_0x10d466['_loop']=_0x82ad4d,this['_webAudio']&&_0x10d466['_node']&&_0x10d466['_node']['bufferSource']&&(_0x10d466['_node']['bufferSource']['loop']=_0x82ad4d))_0x10d466['_node']['bufferSource']['loopStart']=_0x10d466['_start']||0x0,_0x10d466['_node']['bufferSource']['loopEnd']=_0x10d466['_stop'];

}return this;

},'rate':function(){
var _0x1c0d93=this,_0x150aa4=arguments,_0x18b073,_0x5e5cda;
0x0===_0x150aa4['length']?_0x5e5cda=_0x1c0d93['_sounds'][0x0]['_id']:0x1===_0x150aa4['length']?0x0<=_0x1c0d93['_getSoundIds']()['indexOf'](_0x150aa4[0x0])?_0x5e5cda=parseInt(_0x150aa4[0x0],0xa):_0x18b073=parseFloat(_0x150aa4[0x0]):0x2===_0x150aa4['length']&&(_0x18b073=parseFloat(_0x150aa4[0x0]),_0x5e5cda=parseInt(_0x150aa4[0x1],0xa));
var _0x50c87b;
if('number'===typeof _0x18b073){
if('loaded'!==_0x1c0d93['_state'])return _0x1c0d93['_queue']['push']({
'event':'rate','action':function(){
_0x1c0d93['rate']['apply'](_0x1c0d93,_0x150aa4);

}
}),_0x1c0d93;
'undefined'===typeof _0x5e5cda&&(_0x1c0d93['_rate']=_0x18b073),_0x5e5cda=_0x1c0d93['_getSoundIds'](_0x5e5cda);
for(var _0x293be5=0x0;
_0x293be5<_0x5e5cda['length'];
_0x293be5++)if(_0x50c87b=_0x1c0d93['_soundById'](_0x5e5cda[_0x293be5])){
_0x50c87b['_rateSeek']=_0x1c0d93['seek'](_0x5e5cda[_0x293be5]),_0x50c87b['_playStart']=_0x1c0d93['_webAudio']?_0x4ec9fb['ctx']['currentTime']:_0x50c87b['_playStart'],_0x50c87b['_rate']=_0x18b073,_0x1c0d93['_webAudio']&&_0x50c87b['_node']&&_0x50c87b['_node']['bufferSource']?_0x50c87b['_node']['bufferSource']['playbackRate']['value']=_0x18b073:_0x50c87b['_node']&&(_0x50c87b['_node']['playbackRate']=_0x18b073);
var _0x233ddb=_0x1c0d93['seek'](_0x5e5cda[_0x293be5]),_0x233ddb=0x3e8*((_0x1c0d93['_sprite'][_0x50c87b['_sprite']][0x0]+_0x1c0d93['_sprite'][_0x50c87b['_sprite']][0x1])/0x3e8-_0x233ddb)/Math['abs'](_0x50c87b['_rate']);
if(_0x1c0d93['_endTimers'][_0x5e5cda[_0x293be5]]||!_0x50c87b['_paused'])_0x1c0d93['_clearTimer'](_0x5e5cda[_0x293be5]),_0x1c0d93['_endTimers'][_0x5e5cda[_0x293be5]]=setTimeout(_0x1c0d93['_ended']['bind'](_0x1c0d93,_0x50c87b),_0x233ddb);
_0x1c0d93['_emit']('rate',_0x50c87b['_id']);

}
}else return(_0x50c87b=_0x1c0d93['_soundById'](_0x5e5cda))?_0x50c87b['_rate']:_0x1c0d93['_rate'];
return _0x1c0d93;

},'seek':function(){
var _0x1f9e34=this,_0xd46f79=arguments,_0x2b6a83,_0x98110c;
0x0===_0xd46f79['length']?_0x98110c=_0x1f9e34['_sounds'][0x0]['_id']:0x1===_0xd46f79['length']?0x0<=_0x1f9e34['_getSoundIds']()['indexOf'](_0xd46f79[0x0])?_0x98110c=parseInt(_0xd46f79[0x0],0xa):(_0x98110c=_0x1f9e34['_sounds'][0x0]['_id'],_0x2b6a83=parseFloat(_0xd46f79[0x0])):0x2===_0xd46f79['length']&&(_0x2b6a83=parseFloat(_0xd46f79[0x0]),_0x98110c=parseInt(_0xd46f79[0x1],0xa));
if('undefined'===typeof _0x98110c)return _0x1f9e34;
if('loaded'!==_0x1f9e34['_state'])return _0x1f9e34['_queue']['push']({
'event':'seek','action':function(){
_0x1f9e34['seek']['apply'](_0x1f9e34,_0xd46f79);

}
}),_0x1f9e34;
var _0x2811f5=_0x1f9e34['_soundById'](_0x98110c);
if(_0x2811f5){
if('number'===typeof _0x2b6a83&&0x0<=_0x2b6a83){
var _0x599013=_0x1f9e34['playing'](_0x98110c);
_0x599013&&_0x1f9e34['pause'](_0x98110c,!0x0),_0x2811f5['_seek']=_0x2b6a83,_0x2811f5['_ended']=!0x1,_0x1f9e34['_clearTimer'](_0x98110c),_0x599013&&_0x1f9e34['play'](_0x98110c,!0x0),!_0x1f9e34['_webAudio']&&_0x2811f5['_node']&&(_0x2811f5['_node']['currentTime']=_0x2b6a83),_0x1f9e34['_emit']('seek',_0x98110c);

}else return _0x1f9e34['_webAudio']?(_0x2b6a83=_0x1f9e34['playing'](_0x98110c)?_0x4ec9fb['ctx']['currentTime']-_0x2811f5['_playStart']:0x0,_0x2811f5['_seek']+((_0x2811f5['_rateSeek']?_0x2811f5['_rateSeek']-_0x2811f5['_seek']:0x0)+_0x2b6a83*Math['abs'](_0x2811f5['_rate']))):_0x2811f5['_node']['currentTime'];

}return _0x1f9e34;

},'playing':function(_0x5c5a69){
if('number'===typeof _0x5c5a69)return(_0x5c5a69=this['_soundById'](_0x5c5a69))?!_0x5c5a69['_paused']:!0x1;
for(_0x5c5a69=0x0;
_0x5c5a69<this['_sounds']['length'];
_0x5c5a69++)if(!this['_sounds'][_0x5c5a69]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x456e47){
var _0x55062a=this['_duration'];
return(_0x456e47=this['_soundById'](_0x456e47))&&(_0x55062a=this['_sprite'][_0x456e47['_sprite']][0x1]/0x3e8),_0x55062a;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x1b92fb=this['_sounds'],_0x18d50d=0x0;
_0x18d50d<_0x1b92fb['length'];
_0x18d50d++){
_0x1b92fb[_0x18d50d]['_paused']||(this['stop'](_0x1b92fb[_0x18d50d]['_id']),this['_emit']('end',_0x1b92fb[_0x18d50d]['_id'])),this['_webAudio']||(_0x1b92fb[_0x18d50d]['_node']['src']='data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',_0x1b92fb[_0x18d50d]['_node']['removeEventListener']('error',_0x1b92fb[_0x18d50d]['_errorFn'],!0x1),_0x1b92fb[_0x18d50d]['_node']['removeEventListener'](_0x4ec9fb['_canPlayEvent'],_0x1b92fb[_0x18d50d]['_loadFn'],!0x1)),delete _0x1b92fb[_0x18d50d]['_node'],this['_clearTimer'](_0x1b92fb[_0x18d50d]['_id']);
var _0xd36f0c=_0x4ec9fb['_howls']['indexOf'](this);
0x0<=_0xd36f0c&&_0x4ec9fb['_howls']['splice'](_0xd36f0c,0x1);

}_0x1b92fb=!0x0;
for(_0x18d50d=0x0;
_0x18d50d<_0x4ec9fb['_howls']['length'];
_0x18d50d++)if(_0x4ec9fb['_howls'][_0x18d50d]['_src']===this['_src']){
_0x1b92fb=!0x1;
break;

}return _0x10b071&&_0x1b92fb&&delete _0x10b071[this['_src']],_0x4ec9fb['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x136fae,_0x302dd1,_0xd07961,_0x4b227c){
return _0x136fae=this['_on'+_0x136fae],'function'===typeof _0x302dd1&&_0x136fae['push'](_0x4b227c?{
'id':_0xd07961,'fn':_0x302dd1,'once':_0x4b227c
}:{
'id':_0xd07961,'fn':_0x302dd1
}),this;

},'off':function(_0x57ee58,_0x329cd9,_0x227031){
var _0x12ccbb=this['_on'+_0x57ee58],_0x2857bf=0x0;
if(_0x329cd9)for(_0x2857bf=0x0;
_0x2857bf<_0x12ccbb['length'];
_0x2857bf++){
if(_0x329cd9===_0x12ccbb[_0x2857bf]['fn']&&_0x227031===_0x12ccbb[_0x2857bf]['id']){
_0x12ccbb['splice'](_0x2857bf,0x1);
break;

}
}else{
if(_0x57ee58)this['_on'+_0x57ee58]=[];
else{
_0x57ee58=Object['keys'](this);
for(_0x2857bf=0x0;
_0x2857bf<_0x57ee58['length'];
_0x2857bf++)0x0===_0x57ee58[_0x2857bf]['indexOf']('_on')&&Array['isArray'](this[_0x57ee58[_0x2857bf]])&&(this[_0x57ee58[_0x2857bf]]=[]);

}
}return this;

},'once':function(_0x4f0d92,_0x485c57,_0x3dcd85){
return this['on'](_0x4f0d92,_0x485c57,_0x3dcd85,0x1),this;

},'_emit':function(_0x2787ae,_0x201e12,_0x503fca){
for(var _0x43546c=this['_on'+_0x2787ae],_0x245b3a=_0x43546c['length']-0x1;
0x0<=_0x245b3a;
_0x245b3a--)if(!_0x43546c[_0x245b3a]['id']||_0x43546c[_0x245b3a]['id']===_0x201e12||'load'===_0x2787ae)setTimeout(function(_0x274153){
_0x274153['call'](this,_0x201e12,_0x503fca);

}['bind'](this,_0x43546c[_0x245b3a]['fn']),0x0),_0x43546c[_0x245b3a]['once']&&this['off'](_0x2787ae,_0x43546c[_0x245b3a]['fn'],_0x43546c[_0x245b3a]['id']);
return this;

},'_loadQueue':function(){
var _0x44f78c=this;
if(0x0<_0x44f78c['_queue']['length']){
var _0x38907a=_0x44f78c['_queue'][0x0];
_0x44f78c['once'](_0x38907a['event'],function(){
_0x44f78c['_queue']['shift'](),_0x44f78c['_loadQueue']();

}),_0x38907a['action']();

}return _0x44f78c;

},'_ended':function(_0x3d079b){
var _0x1d0a09=_0x3d079b['_sprite'],_0x1d0a09=!(!_0x3d079b['_loop']&&!this['_sprite'][_0x1d0a09][0x2]);
this['_emit']('end',_0x3d079b['_id']),!this['_webAudio']&&_0x1d0a09&&this['stop'](_0x3d079b['_id'],!0x0)['play'](_0x3d079b['_id']);
if(this['_webAudio']&&_0x1d0a09){
this['_emit']('play',_0x3d079b['_id']),_0x3d079b['_seek']=_0x3d079b['_start']||0x0,_0x3d079b['_rateSeek']=0x0,_0x3d079b['_playStart']=_0x4ec9fb['ctx']['currentTime'];
var _0x545588=0x3e8*(_0x3d079b['_stop']-_0x3d079b['_start'])/Math['abs'](_0x3d079b['_rate']);
this['_endTimers'][_0x3d079b['_id']]=setTimeout(this['_ended']['bind'](this,_0x3d079b),_0x545588);

}return this['_webAudio']&&!_0x1d0a09&&(_0x3d079b['_paused']=!0x0,_0x3d079b['_ended']=!0x0,_0x3d079b['_seek']=_0x3d079b['_start']||0x0,_0x3d079b['_rateSeek']=0x0,this['_clearTimer'](_0x3d079b['_id']),this['_cleanBuffer'](_0x3d079b['_node']),_0x4ec9fb['_autoSuspend']()),!this['_webAudio']&&!_0x1d0a09&&this['stop'](_0x3d079b['_id']),this;

},'_clearTimer':function(_0xb8eac3){
return this['_endTimers'][_0xb8eac3]&&(clearTimeout(this['_endTimers'][_0xb8eac3]),delete this['_endTimers'][_0xb8eac3]),this;

},'_soundById':function(_0x23c116){
for(var _0x102e50=0x0;
_0x102e50<this['_sounds']['length'];
_0x102e50++)if(_0x23c116===this['_sounds'][_0x102e50]['_id'])return this['_sounds'][_0x102e50];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3db5d8=0x0;
_0x3db5d8<this['_sounds']['length'];
_0x3db5d8++)if(this['_sounds'][_0x3db5d8]['_ended'])return this['_sounds'][_0x3db5d8]['reset']();
return new _0x590580(this);

},'_drain':function(){
var _0x4378b7=this['_pool'],_0x1a40f3=0x0,_0xc504b7=0x0;
if(!(this['_sounds']['length']<_0x4378b7)){
for(_0xc504b7=0x0;
_0xc504b7<this['_sounds']['length'];
_0xc504b7++)this['_sounds'][_0xc504b7]['_ended']&&_0x1a40f3++;
for(_0xc504b7=this['_sounds']['length']-0x1;
0x0<=_0xc504b7&&!(_0x1a40f3<=_0x4378b7);
_0xc504b7--)this['_sounds'][_0xc504b7]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xc504b7]['_node']&&this['_sounds'][_0xc504b7]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xc504b7,0x1),_0x1a40f3--);

}
},'_getSoundIds':function(_0x2d39fc){
if('undefined'===typeof _0x2d39fc){
_0x2d39fc=[];
for(var _0x294755=0x0;
_0x294755<this['_sounds']['length'];
_0x294755++)_0x2d39fc['push'](this['_sounds'][_0x294755]['_id']);
return _0x2d39fc;

}return[_0x2d39fc];

},'_refreshBuffer':function(_0x297094){
_0x297094['_node']['bufferSource']=_0x4ec9fb['ctx']['createBufferSource'](),_0x297094['_node']['bufferSource']['buffer']=_0x10b071[this['_src']],_0x297094['_panner']?_0x297094['_node']['bufferSource']['connect'](_0x297094['_panner']):_0x297094['_node']['bufferSource']['connect'](_0x297094['_node']);
if(_0x297094['_node']['bufferSource']['loop']=_0x297094['_loop'])_0x297094['_node']['bufferSource']['loopStart']=_0x297094['_start']||0x0,_0x297094['_node']['bufferSource']['loopEnd']=_0x297094['_stop'];
return _0x297094['_node']['bufferSource']['playbackRate']['value']=_0x297094['_rate'],this;

},'_cleanBuffer':function(_0x34b576){
if(this['_scratchBuffer']){
_0x34b576['bufferSource']['onended']=null,_0x34b576['bufferSource']['disconnect'](0x0);
try{
_0x34b576['bufferSource']['buffer']=this['_scratchBuffer'];

}catch(_0x1fedb6){

}
}return _0x34b576['bufferSource']=null,this;

}
};
var _0x590580=function(_0x2b3b2e){
this['_parent']=_0x2b3b2e,this['init']();

};
_0x590580['prototype']={
'init':function(){
var _0x176a20=this['_parent'];
return this['_muted']=_0x176a20['_muted'],this['_loop']=_0x176a20['_loop'],this['_volume']=_0x176a20['_volume'],this['_muted']=_0x176a20['_muted'],this['_rate']=_0x176a20['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=Math['round'](Date['now']()*Math['random']()),_0x176a20['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x1b58b2=this['_parent'],_0x52c3e7=_0x4ec9fb['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x1b58b2['_webAudio']?(this['_node']='undefined'===typeof _0x4ec9fb['ctx']['createGain']?_0x4ec9fb['ctx']['createGainNode']():_0x4ec9fb['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x52c3e7,_0x4ec9fb['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x4ec9fb['masterGain'])):(this['_node']=new Audio(),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x4ec9fb['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x1b58b2['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x52c3e7*_0x4ec9fb['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x19f094=this['_parent'];
return this['_muted']=_0x19f094['_muted'],this['_loop']=_0x19f094['_loop'],this['_volume']=_0x19f094['_volume'],this['_muted']=_0x19f094['_muted'],this['_rate']=_0x19f094['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=Math['round'](Date['now']()*Math['random']()),this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorListener'],!0x1);

},'_loadListener':function(){
var _0x5b4803=this['_parent'];
_0x5b4803['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x5b4803['_sprite'])['length']&&(_0x5b4803['_sprite']={
'__default':[0x0,0x3e8*_0x5b4803['_duration']]
}),'loaded'!==_0x5b4803['_state']&&(_0x5b4803['_state']='loaded',_0x5b4803['_emit']('load'),_0x5b4803['_loadQueue']()),this['_node']['removeEventListener'](_0x4ec9fb['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x10b071={

},_0x194c4a=function(_0x169f8d,_0x1e20dc){
_0x4ec9fb['ctx']['decodeAudioData'](_0x169f8d,function(_0x887a9){
_0x887a9&&0x0<_0x1e20dc['_sounds']['length']&&(_0x10b071[_0x1e20dc['_src']]=_0x887a9,_0x71b70b(_0x1e20dc,_0x887a9));

},function(){
_0x1e20dc['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

});

},_0x71b70b=function(_0x397100,_0x4ac1c3){
_0x4ac1c3&&!_0x397100['_duration']&&(_0x397100['_duration']=_0x4ac1c3['duration']),0x0===Object['keys'](_0x397100['_sprite'])['length']&&(_0x397100['_sprite']={
'__default':[0x0,0x3e8*_0x397100['_duration']]
}),'loaded'!==_0x397100['_state']&&(_0x397100['_state']='loaded',_0x397100['_emit']('load'),_0x397100['_loadQueue']());

},_0x45c811=function(){
try{
'undefined'!==typeof AudioContext?_0x4ec9fb['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x4ec9fb['ctx']=new webkitAudioContext():_0x4ec9fb['usingWebAudio']=!0x1;

}catch(_0x2a9f6c){
_0x4ec9fb['usingWebAudio']=!0x1;

}var _0x3d20ac=/iP(hone|od|ad)/['test'](_0x4ec9fb['_navigator']&&_0x4ec9fb['_navigator']['platform']),_0x180630=_0x4ec9fb['_navigator']&&_0x4ec9fb['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x180630=_0x180630?parseInt(_0x180630[0x1],0xa):null;
if(_0x3d20ac&&_0x180630&&0x9>_0x180630&&(_0x3d20ac=/safari/['test'](_0x4ec9fb['_navigator']&&_0x4ec9fb['_navigator']['userAgent']['toLowerCase']()),_0x4ec9fb['_navigator']&&_0x4ec9fb['_navigator']['standalone']&&!_0x3d20ac||_0x4ec9fb['_navigator']&&!_0x4ec9fb['_navigator']['standalone']&&!_0x3d20ac))_0x4ec9fb['usingWebAudio']=!0x1;
_0x4ec9fb['usingWebAudio']&&(_0x4ec9fb['masterGain']='undefined'===typeof _0x4ec9fb['ctx']['createGain']?_0x4ec9fb['ctx']['createGainNode']():_0x4ec9fb['ctx']['createGain'](),_0x4ec9fb['masterGain']['gain']['value']=0x1,_0x4ec9fb['masterGain']['connect'](_0x4ec9fb['ctx']['destination'])),_0x4ec9fb['_setup']();

};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x4ec9fb,'Howl':_0x2b2c74
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x4ec9fb,exports['Howl']=_0x2b2c74),'undefined'!==typeof window?(window['HowlerGlobal']=_0x3bde33,window['Howler']=_0x4ec9fb,window['Howl']=_0x2b2c74,window['Sound']=_0x590580):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x3bde33,global['Howler']=_0x4ec9fb,global['Howl']=_0x2b2c74,global['Sound']=_0x590580);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x5581a4){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x468134=this['_howls']['length']-0x1;
0x0<=_0x468134;
_0x468134--)this['_howls'][_0x468134]['stereo'](_0x5581a4);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x41eba4,_0x3f3f2c,_0xf4e3c6){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x3f3f2c='number'!==typeof _0x3f3f2c?this['_pos'][0x1]:_0x3f3f2c,_0xf4e3c6='number'!==typeof _0xf4e3c6?this['_pos'][0x2]:_0xf4e3c6;
if('number'===typeof _0x41eba4)this['_pos']=[_0x41eba4,_0x3f3f2c,_0xf4e3c6],this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x510598,_0x18a5a1,_0x395cbd,_0x24fa8c,_0x28818f,_0x48b2d1){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x4ef7cf=this['_orientation'];
_0x18a5a1='number'!==typeof _0x18a5a1?_0x4ef7cf[0x1]:_0x18a5a1,_0x395cbd='number'!==typeof _0x395cbd?_0x4ef7cf[0x2]:_0x395cbd,_0x24fa8c='number'!==typeof _0x24fa8c?_0x4ef7cf[0x3]:_0x24fa8c,_0x28818f='number'!==typeof _0x28818f?_0x4ef7cf[0x4]:_0x28818f,_0x48b2d1='number'!==typeof _0x48b2d1?_0x4ef7cf[0x5]:_0x48b2d1;
if('number'===typeof _0x510598)this['_orientation']=[_0x510598,_0x18a5a1,_0x395cbd,_0x24fa8c,_0x28818f,_0x48b2d1],this['ctx']['listener']['setOrientation'](_0x510598,_0x18a5a1,_0x395cbd,_0x24fa8c,_0x28818f,_0x48b2d1);
else return _0x4ef7cf;
return this;

};
var _0x2c935a=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2427ca){
return this['_orientation']=_0x2427ca['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2427ca['stereo']||null,this['_pos']=_0x2427ca['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2427ca['coneInnerAngle']?_0x2427ca['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2427ca['coneOuterAngle']?_0x2427ca['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2427ca['coneOuterGain']?_0x2427ca['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2427ca['distanceModel']?_0x2427ca['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2427ca['maxDistance']?_0x2427ca['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2427ca['panningModel']?_0x2427ca['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2427ca['refDistance']?_0x2427ca['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2427ca['rolloffFactor']?_0x2427ca['rolloffFactor']:0x1
},this['_onstereo']=_0x2427ca['onstereo']?[{
'fn':_0x2427ca['onstereo']
}]:[],this['_onpos']=_0x2427ca['onpos']?[{
'fn':_0x2427ca['onpos']
}]:[],this['_onorientation']=_0x2427ca['onorientation']?[{
'fn':_0x2427ca['onorientation']
}]:[],_0x2c935a['call'](this,_0x2427ca);

},Howl['prototype']['stereo']=function(_0x22f19f,_0x29ba0f){
var _0x50e5fd=this;
if(!_0x50e5fd['_webAudio'])return _0x50e5fd;
if('loaded'!==_0x50e5fd['_state'])return _0x50e5fd['_queue']['push']({
'event':'stereo','action':function(){
_0x50e5fd['stereo'](_0x22f19f,_0x29ba0f);

}
}),_0x50e5fd;
var _0x2d718d='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x29ba0f){
if('number'===typeof _0x22f19f)_0x50e5fd['_stereo']=_0x22f19f,_0x50e5fd['_pos']=[_0x22f19f,0x0,0x0];
else return _0x50e5fd['_stereo'];

}for(var _0x22bba6=_0x50e5fd['_getSoundIds'](_0x29ba0f),_0x3a0cc4=0x0;
_0x3a0cc4<_0x22bba6['length'];
_0x3a0cc4++){
var _0x216ff9=_0x50e5fd['_soundById'](_0x22bba6[_0x3a0cc4]);
if(_0x216ff9){
if('number'===typeof _0x22f19f)_0x216ff9['_stereo']=_0x22f19f,_0x216ff9['_pos']=[_0x22f19f,0x0,0x0],_0x216ff9['_node']&&(_0x216ff9['_pannerAttr']['panningModel']='equalpower',(!_0x216ff9['_panner']||!_0x216ff9['_panner']['pan'])&&_0x3a664b(_0x216ff9,_0x2d718d),'spatial'===_0x2d718d?_0x216ff9['_panner']['setPosition'](_0x22f19f,0x0,0x0):_0x216ff9['_panner']['pan']['value']=_0x22f19f),_0x50e5fd['_emit']('stereo',_0x216ff9['_id']);
else return _0x216ff9['_stereo'];

}
}return _0x50e5fd;

},Howl['prototype']['pos']=function(_0x1ffdfd,_0x52ec22,_0x2ebe44,_0x2cb885){
var _0x44e593=this;
if(!_0x44e593['_webAudio'])return _0x44e593;
if('loaded'!==_0x44e593['_state'])return _0x44e593['_queue']['push']({
'event':'pos','action':function(){
_0x44e593['pos'](_0x1ffdfd,_0x52ec22,_0x2ebe44,_0x2cb885);

}
}),_0x44e593;
_0x52ec22='number'!==typeof _0x52ec22?0x0:_0x52ec22,_0x2ebe44='number'!==typeof _0x2ebe44?-0.5:_0x2ebe44;
if('undefined'===typeof _0x2cb885){
if('number'===typeof _0x1ffdfd)_0x44e593['_pos']=[_0x1ffdfd,_0x52ec22,_0x2ebe44];
else return _0x44e593['_pos'];

}for(var _0x40b14c=_0x44e593['_getSoundIds'](_0x2cb885),_0xec2973=0x0;
_0xec2973<_0x40b14c['length'];
_0xec2973++){
var _0x5409c8=_0x44e593['_soundById'](_0x40b14c[_0xec2973]);
if(_0x5409c8){
if('number'===typeof _0x1ffdfd)_0x5409c8['_pos']=[_0x1ffdfd,_0x52ec22,_0x2ebe44],_0x5409c8['_node']&&((!_0x5409c8['_panner']||_0x5409c8['_panner']['pan'])&&_0x3a664b(_0x5409c8,'spatial'),_0x5409c8['_panner']['setPosition'](_0x1ffdfd,_0x52ec22,_0x2ebe44)),_0x44e593['_emit']('pos',_0x5409c8['_id']);
else return _0x5409c8['_pos'];

}
}return _0x44e593;

},Howl['prototype']['orientation']=function(_0x1a2149,_0x23ef91,_0x344bb9,_0x22c89a){
var _0xb65378=this;
if(!_0xb65378['_webAudio'])return _0xb65378;
if('loaded'!==_0xb65378['_state'])return _0xb65378['_queue']['push']({
'event':'orientation','action':function(){
_0xb65378['orientation'](_0x1a2149,_0x23ef91,_0x344bb9,_0x22c89a);

}
}),_0xb65378;
_0x23ef91='number'!==typeof _0x23ef91?_0xb65378['_orientation'][0x1]:_0x23ef91,_0x344bb9='number'!==typeof _0x344bb9?_0xb65378['_orientation'][0x2]:_0x344bb9;
if('undefined'===typeof _0x22c89a){
if('number'===typeof _0x1a2149)_0xb65378['_orientation']=[_0x1a2149,_0x23ef91,_0x344bb9];
else return _0xb65378['_orientation'];

}for(var _0x4b96c1=_0xb65378['_getSoundIds'](_0x22c89a),_0x1d7d81=0x0;
_0x1d7d81<_0x4b96c1['length'];
_0x1d7d81++){
var _0xfd3b7b=_0xb65378['_soundById'](_0x4b96c1[_0x1d7d81]);
if(_0xfd3b7b){
if('number'===typeof _0x1a2149)_0xfd3b7b['_orientation']=[_0x1a2149,_0x23ef91,_0x344bb9],_0xfd3b7b['_node']&&(_0xfd3b7b['_panner']||(_0xfd3b7b['_pos']||(_0xfd3b7b['_pos']=_0xb65378['_pos']||[0x0,0x0,-0.5]),_0x3a664b(_0xfd3b7b,'spatial')),_0xfd3b7b['_panner']['setOrientation'](_0x1a2149,_0x23ef91,_0x344bb9)),_0xb65378['_emit']('orientation',_0xfd3b7b['_id']);
else return _0xfd3b7b['_orientation'];

}
}return _0xb65378;

},Howl['prototype']['pannerAttr']=function(){
var _0x36f915=arguments,_0xc5fecb,_0x59e48f;
if(!this['_webAudio'])return this;
if(0x0===_0x36f915['length'])return this['_pannerAttr'];
if(0x1===_0x36f915['length']){
if('object'===typeof _0x36f915[0x0])_0xc5fecb=_0x36f915[0x0],'undefined'===typeof _0x59e48f&&(this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xc5fecb['coneInnerAngle']?_0xc5fecb['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xc5fecb['coneOuterAngle']?_0xc5fecb['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xc5fecb['coneOuterGain']?_0xc5fecb['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xc5fecb['distanceModel']?_0xc5fecb['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xc5fecb['maxDistance']?_0xc5fecb['maxDistance']:this['_maxDistance'],'panningModel':'undefined'!==typeof _0xc5fecb['panningModel']?_0xc5fecb['panningModel']:this['_panningModel'],'refDistance':'undefined'!==typeof _0xc5fecb['refDistance']?_0xc5fecb['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xc5fecb['rolloffFactor']?_0xc5fecb['rolloffFactor']:this['_rolloffFactor']
});
else return(_0x36f915=this['_soundById'](parseInt(_0x36f915[0x0],0xa)))?_0x36f915['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x36f915['length']&&(_0xc5fecb=_0x36f915[0x0],_0x59e48f=parseInt(_0x36f915[0x1],0xa));
_0x59e48f=this['_getSoundIds'](_0x59e48f);
for(var _0x1ed681=0x0;
_0x1ed681<_0x59e48f['length'];
_0x1ed681++)if(_0x36f915=this['_soundById'](_0x59e48f[_0x1ed681])){
var _0x3677d3=_0x36f915['_pannerAttr'],_0x3677d3={
'coneInnerAngle':'undefined'!==typeof _0xc5fecb['coneInnerAngle']?_0xc5fecb['coneInnerAngle']:_0x3677d3['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xc5fecb['coneOuterAngle']?_0xc5fecb['coneOuterAngle']:_0x3677d3['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xc5fecb['coneOuterGain']?_0xc5fecb['coneOuterGain']:_0x3677d3['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xc5fecb['distanceModel']?_0xc5fecb['distanceModel']:_0x3677d3['distanceModel'],'maxDistance':'undefined'!==typeof _0xc5fecb['maxDistance']?_0xc5fecb['maxDistance']:_0x3677d3['maxDistance'],'panningModel':'undefined'!==typeof _0xc5fecb['panningModel']?_0xc5fecb['panningModel']:_0x3677d3['panningModel'],'refDistance':'undefined'!==typeof _0xc5fecb['refDistance']?_0xc5fecb['refDistance']:_0x3677d3['refDistance'],'rolloffFactor':'undefined'!==typeof _0xc5fecb['rolloffFactor']?_0xc5fecb['rolloffFactor']:_0x3677d3['rolloffFactor']
},_0x41cb4b=_0x36f915['_panner'];
_0x41cb4b?(_0x41cb4b['coneInnerAngle']=_0x3677d3['coneInnerAngle'],_0x41cb4b['coneOuterAngle']=_0x3677d3['coneOuterAngle'],_0x41cb4b['coneOuterGain']=_0x3677d3['coneOuterGain'],_0x41cb4b['distanceModel']=_0x3677d3['distanceModel'],_0x41cb4b['maxDistance']=_0x3677d3['maxDistance'],_0x41cb4b['panningModel']=_0x3677d3['panningModel'],_0x41cb4b['refDistance']=_0x3677d3['refDistance'],_0x41cb4b['rolloffFactor']=_0x3677d3['rolloffFactor']):(_0x36f915['_pos']||(_0x36f915['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x3a664b(_0x36f915,'spatial'));

}return this;

};
var _0x2244a4=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x36beb9=this['_parent'];
this['_orientation']=_0x36beb9['_orientation'],this['_stereo']=_0x36beb9['_stereo'],this['_pos']=_0x36beb9['_pos'],this['_pannerAttr']=_0x36beb9['_pannerAttr'],_0x2244a4['call'](this),this['_stereo']?_0x36beb9['stereo'](this['_stereo']):this['_pos']&&_0x36beb9['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4ede5f=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3cc1d6=this['_parent'];
return this['_orientation']=_0x3cc1d6['_orientation'],this['_pos']=_0x3cc1d6['_pos'],this['_pannerAttr']=_0x3cc1d6['_pannerAttr'],_0x4ede5f['call'](this);

};
var _0x3a664b=function(_0x7b225,_0xd3f3bd){
'spatial'===(_0xd3f3bd||'spatial')?(_0x7b225['_panner']=Howler['ctx']['createPanner'](),_0x7b225['_panner']['coneInnerAngle']=_0x7b225['_pannerAttr']['coneInnerAngle'],_0x7b225['_panner']['coneOuterAngle']=_0x7b225['_pannerAttr']['coneOuterAngle'],_0x7b225['_panner']['coneOuterGain']=_0x7b225['_pannerAttr']['coneOuterGain'],_0x7b225['_panner']['distanceModel']=_0x7b225['_pannerAttr']['distanceModel'],_0x7b225['_panner']['maxDistance']=_0x7b225['_pannerAttr']['maxDistance'],_0x7b225['_panner']['panningModel']=_0x7b225['_pannerAttr']['panningModel'],_0x7b225['_panner']['refDistance']=_0x7b225['_pannerAttr']['refDistance'],_0x7b225['_panner']['rolloffFactor']=_0x7b225['_pannerAttr']['rolloffFactor'],_0x7b225['_panner']['setPosition'](_0x7b225['_pos'][0x0],_0x7b225['_pos'][0x1],_0x7b225['_pos'][0x2]),_0x7b225['_panner']['setOrientation'](_0x7b225['_orientation'][0x0],_0x7b225['_orientation'][0x1],_0x7b225['_orientation'][0x2])):(_0x7b225['_panner']=Howler['ctx']['createStereoPanner'](),_0x7b225['_panner']['pan']['value']=_0x7b225['_stereo']),_0x7b225['_panner']['connect'](_0x7b225['_node']),_0x7b225['_paused']||_0x7b225['_parent']['pause'](_0x7b225['_id'],!0x0)['play'](_0x7b225['_id']);

};

}()),function(_0x576961){
Number['prototype']['map']=function(_0x44a98f,_0x24304b,_0x74296e,_0x5204eb){
return _0x74296e+(_0x5204eb-_0x74296e)*((this-_0x44a98f)/(_0x24304b-_0x44a98f));

},Number['prototype']['limit']=function(_0x1032eb,_0x3d0215){
return Math['min'](_0x3d0215,Math['max'](_0x1032eb,this));

},Number['prototype']['round']=function(_0x26df91){
return _0x26df91=Math['pow'](0xa,_0x26df91||0x0),Math['round'](this*_0x26df91)/_0x26df91;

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

},Array['prototype']['erase']=function(_0xc8d36a){
for(var _0x31f0dd=this['length'];
_0x31f0dd--;
)this[_0x31f0dd]===_0xc8d36a&&this['splice'](_0x31f0dd,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x442f7b){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x4b253a=Array['prototype']['slice']['call'](arguments,0x1),_0x372a84=this,_0x4809b2=function(){

},_0x2f9b23=function(){
return _0x372a84['apply'](this instanceof _0x4809b2&&_0x442f7b?this:_0x442f7b,_0x4b253a['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x4809b2['prototype']=this['prototype'],_0x2f9b23['prototype']=new _0x4809b2(),_0x2f9b23;

},_0x576961['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x576961,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x576961['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x3ae206){
return'#'==_0x3ae206['charAt'](0x0)?document['getElementById'](_0x3ae206['substr'](0x1)):document['getElementsByTagName'](_0x3ae206);

},'$new':function(_0x4c6ae5){
return document['createElement'](_0x4c6ae5);

},'copy':function(_0x1fa7e7){
if(!_0x1fa7e7||'object'!=typeof _0x1fa7e7||_0x1fa7e7 instanceof HTMLElement||_0x1fa7e7 instanceof ig['Class'])return _0x1fa7e7;
if(_0x1fa7e7 instanceof Array){
for(var _0xa5b6cf=[],_0x35de9a=0x0,_0x126803=_0x1fa7e7['length'];
_0x35de9a<_0x126803;
_0x35de9a++)_0xa5b6cf[_0x35de9a]=ig['copy'](_0x1fa7e7[_0x35de9a]);

}else{
for(_0x35de9a in(_0xa5b6cf={

},_0x1fa7e7))_0xa5b6cf[_0x35de9a]=ig['copy'](_0x1fa7e7[_0x35de9a]);

}return _0xa5b6cf;

},'merge':function(_0x4672fc,_0x77323b){
for(var _0x1f3782 in _0x77323b){
var _0x39ce36=_0x77323b[_0x1f3782];
if('object'!=typeof _0x39ce36||_0x39ce36 instanceof HTMLElement||_0x39ce36 instanceof ig['Class']||null===_0x39ce36)_0x4672fc[_0x1f3782]=_0x39ce36;
else{
if(!_0x4672fc[_0x1f3782]||'object'!=typeof _0x4672fc[_0x1f3782])_0x4672fc[_0x1f3782]=_0x39ce36 instanceof Array?[]:{

};
ig['merge'](_0x4672fc[_0x1f3782],_0x39ce36);

}
}return _0x4672fc;

},'ksort':function(_0x31d91c){
if(!_0x31d91c||'object'!=typeof _0x31d91c)return[];
var _0x5028e4=[],_0x22ad60=[],_0x19d40b;
for(_0x19d40b in _0x31d91c)_0x5028e4['push'](_0x19d40b);
_0x5028e4['sort']();
for(_0x19d40b=0x0;
_0x19d40b<_0x5028e4['length'];
_0x19d40b++)_0x22ad60['push'](_0x31d91c[_0x5028e4[_0x19d40b]]);
return _0x22ad60;

},'setVendorAttribute':function(_0x283f88,_0x4ff617,_0x3bdd32){
var _0xb764c=_0x4ff617['charAt'](0x0)['toUpperCase']()+_0x4ff617['substr'](0x1);
_0x283f88[_0x4ff617]='undefined'!==typeof _0x283f88['imageSmoothingEnabled']?_0x283f88['ms'+_0xb764c]=_0x283f88['moz'+_0xb764c]=_0x283f88['o'+_0xb764c]=_0x3bdd32:_0x283f88['ms'+_0xb764c]=_0x283f88['moz'+_0xb764c]=_0x283f88['webkit'+_0xb764c]=_0x283f88['o'+_0xb764c]=_0x3bdd32;

},'getVendorAttribute':function(_0x5e9c46,_0x48b3b3){
var _0xba66f7=_0x48b3b3['charAt'](0x0)['toUpperCase']()+_0x48b3b3['substr'](0x1);
return'undefined'!==typeof _0x5e9c46['imageSmoothingEnabled']?_0x5e9c46[_0x48b3b3]||_0x5e9c46['ms'+_0xba66f7]||_0x5e9c46['moz'+_0xba66f7]||_0x5e9c46['o'+_0xba66f7]:_0x5e9c46[_0x48b3b3]||_0x5e9c46['ms'+_0xba66f7]||_0x5e9c46['moz'+_0xba66f7]||_0x5e9c46['webkit'+_0xba66f7]||_0x5e9c46['o'+_0xba66f7];

},'normalizeVendorAttribute':function(_0x428e4b,_0x555677){
var _0x565150=ig['getVendorAttribute'](_0x428e4b,_0x555677);
!_0x428e4b[_0x555677]&&_0x565150&&(_0x428e4b[_0x555677]=_0x565150);

},'getImagePixels':function(_0x1d894e,_0x5dd8ed,_0x34cfeb,_0x388846,_0xec87dc){
var _0x5025cf=ig['$new']('canvas');
_0x5025cf['width']=_0x1d894e['width'],_0x5025cf['height']=_0x1d894e['height'];
var _0x34c13b=_0x5025cf['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5025cf,_0x34c13b);
var _0x3c3841=ig['getVendorAttribute'](_0x34c13b,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x34c13b,'getImageDataHD');
var _0x451e25=_0x1d894e['width']/_0x3c3841,_0x17f074=_0x1d894e['height']/_0x3c3841;
return _0x5025cf['width']=Math['ceil'](_0x451e25),_0x5025cf['height']=Math['ceil'](_0x17f074),_0x34c13b['drawImage'](_0x1d894e,0x0,0x0,_0x451e25,_0x17f074),0x1===_0x3c3841?_0x34c13b['getImageData'](_0x5dd8ed,_0x34cfeb,_0x388846,_0xec87dc):_0x34c13b['getImageDataHD'](_0x5dd8ed,_0x34cfeb,_0x388846,_0xec87dc);

},'module':function(_0x263bc2){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x263bc2]&&ig['modules'][_0x263bc2]['body'])throw'Module\x20\x27'+_0x263bc2+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x263bc2,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x263bc2]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x5ef5b4){
ig['_current']['body']=_0x5ef5b4,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x33d5d5){
ig['resources']['push'](_0x33d5d5);

},'setNocache':function(_0x20948a){
ig['nocache']=_0x20948a?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0xab3417,_0xe05ddb){
ig['modules'][_0xab3417]={
'name':_0xab3417,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x61b81e=ig['prefix']+ig['lib']+_0xab3417['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3377f6=ig['$new']('script');
_0x3377f6['type']='text/javascript',_0x3377f6['src']=_0x61b81e,_0x3377f6['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x3377f6['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0xab3417+'\x20at\x20'+_0x61b81e+'\x20required\x20from\x20'+_0xe05ddb;

},ig['$']('head')[0x0]['appendChild'](_0x3377f6);

},'_execModules':function(){
for(var _0x3304a0=!0x1,_0x3d854b=0x0;
_0x3d854b<ig['_loadQueue']['length'];
_0x3d854b++){
for(var _0x1a6766=ig['_loadQueue'][_0x3d854b],_0xfcaae6=!0x0,_0x3e995f=0x0;
_0x3e995f<_0x1a6766['requires']['length'];
_0x3e995f++){
var _0x4f7d0e=_0x1a6766['requires'][_0x3e995f];
ig['modules'][_0x4f7d0e]?ig['modules'][_0x4f7d0e]['loaded']||(_0xfcaae6=!0x1):(_0xfcaae6=!0x1,ig['_loadScript'](_0x4f7d0e,_0x1a6766['name']));

}_0xfcaae6&&_0x1a6766['body']&&(ig['_loadQueue']['splice'](_0x3d854b,0x1),_0x1a6766['loaded']=!0x0,_0x1a6766['body'](),_0x3304a0=!0x0,_0x3d854b--);

}if(_0x3304a0)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3304a0=[];
for(_0x3d854b=0x0;
_0x3d854b<ig['_loadQueue']['length'];
_0x3d854b++){
_0xfcaae6=[],_0x4f7d0e=ig['_loadQueue'][_0x3d854b]['requires'];
for(_0x3e995f=0x0;
_0x3e995f<_0x4f7d0e['length'];
_0x3e995f++)_0x1a6766=ig['modules'][_0x4f7d0e[_0x3e995f]],(!_0x1a6766||!_0x1a6766['loaded'])&&_0xfcaae6['push'](_0x4f7d0e[_0x3e995f]);
_0x3304a0['push'](ig['_loadQueue'][_0x3d854b]['name']+'\x20(requires:\x20'+_0xfcaae6['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3304a0['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x576961['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x576961['innerWidth'],'height':_0x576961['innerHeight']
},ig['ua']['screen']={
'width':_0x576961['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x576961['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x576961||_0x576961['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x576961['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x576961,'requestAnimationFrame');
if(_0x576961['requestAnimationFrame']){
var _0x49e48f=0x1,_0x4b9be0={

};
_0x576961['ig']['setAnimation']=function(_0x99a008,_0x42e01f){
var _0x2bc5bb=_0x49e48f++;
_0x4b9be0[_0x2bc5bb]=!0x0;
var _0x107606=function(){
_0x4b9be0[_0x2bc5bb]&&(_0x576961['requestAnimationFrame'](_0x107606,_0x42e01f),_0x99a008());

};
return _0x576961['requestAnimationFrame'](_0x107606,_0x42e01f),_0x2bc5bb;

},_0x576961['ig']['clearAnimation']=function(_0x1c51c9){
delete _0x4b9be0[_0x1c51c9];

};

}else _0x576961['ig']['setAnimation']=function(_0x29fa96){
return _0x576961['setInterval'](_0x29fa96,0x3e8/0x3c);

},_0x576961['ig']['clearAnimation']=function(_0x2cee7a){
_0x576961['clearInterval'](_0x2cee7a);

};
var _0x4b2aeb=!0x1,_0x550a94=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x18a36b=0x0;
_0x576961['ig']['Class']=function(){

};
var _0xf7c2d=function(_0x34162d){
var _0x42056b=this['prototype'],_0x2a59af={

},_0x4aef02;
for(_0x4aef02 in _0x34162d)'function'==typeof _0x34162d[_0x4aef02]&&'function'==typeof _0x42056b[_0x4aef02]&&_0x550a94['test'](_0x34162d[_0x4aef02])?(_0x2a59af[_0x4aef02]=_0x42056b[_0x4aef02],_0x42056b[_0x4aef02]=function(_0x28a098,_0xd8127f){
return function(){
var _0x5db136=this['parent'];
this['parent']=_0x2a59af[_0x28a098];
var _0x8dd43d=_0xd8127f['apply'](this,arguments);
return this['parent']=_0x5db136,_0x8dd43d;

};

}(_0x4aef02,_0x34162d[_0x4aef02])):_0x42056b[_0x4aef02]=_0x34162d[_0x4aef02];

};
_0x576961['ig']['Class']['extend']=function(_0x67b39){
function _0x3fef95(){
if(!_0x4b2aeb){
if(this['staticInstantiate']){
var _0x241b26=this['staticInstantiate']['apply'](this,arguments);
if(_0x241b26)return _0x241b26;

}for(var _0x27feaf in this)'object'==typeof this[_0x27feaf]&&(this[_0x27feaf]=ig['copy'](this[_0x27feaf]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x24267d=this['prototype'];
_0x4b2aeb=!0x0;
var _0xb8beae=new this();
_0x4b2aeb=!0x1;
for(var _0x2da2bd in _0x67b39)_0xb8beae[_0x2da2bd]='function'==typeof _0x67b39[_0x2da2bd]&&'function'==typeof _0x24267d[_0x2da2bd]&&_0x550a94['test'](_0x67b39[_0x2da2bd])?function(_0x40e043,_0x157e42){
return function(){
var _0xa7b799=this['parent'];
this['parent']=_0x24267d[_0x40e043];
var _0x83c350=_0x157e42['apply'](this,arguments);
return this['parent']=_0xa7b799,_0x83c350;

};

}(_0x2da2bd,_0x67b39[_0x2da2bd]):_0x67b39[_0x2da2bd];
return _0x3fef95['prototype']=_0xb8beae,_0x3fef95['prototype']['constructor']=_0x3fef95,_0x3fef95['extend']=_0x576961['ig']['Class']['extend'],_0x3fef95['inject']=_0xf7c2d,_0x3fef95['classId']=_0xb8beae['classId']=++_0x18a36b,_0x3fef95;

},_0x576961['ImpactMixin']&&ig['merge'](ig,_0x576961['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x45b9f3){
return ig['Image']['cache'][_0x45b9f3]||null;

},'init':function(_0x2443b5){
this['path']=_0x2443b5,this['load']();

},'load':function(_0x2af06a){
this['loaded']?_0x2af06a&&_0x2af06a(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2af06a||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x53dce0){
var _0x1233fe=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1c6a0e=this['width']*_0x53dce0,_0x5b4b67=this['height']*_0x53dce0,_0x273f80=ig['$new']('canvas');
_0x273f80['width']=_0x1c6a0e,_0x273f80['height']=_0x5b4b67;
for(var _0x8a592c=_0x273f80['getContext']('2d'),_0x2a458e=_0x8a592c['getImageData'](0x0,0x0,_0x1c6a0e,_0x5b4b67),_0x2f7e29=0x0;
_0x2f7e29<_0x5b4b67;
_0x2f7e29++)for(var _0x1c89ec=0x0;
_0x1c89ec<_0x1c6a0e;
_0x1c89ec++){
var _0x117643=0x4*(Math['floor'](_0x2f7e29/_0x53dce0)*this['width']+Math['floor'](_0x1c89ec/_0x53dce0)),_0x407a4d=0x4*(_0x2f7e29*_0x1c6a0e+_0x1c89ec);
_0x2a458e['data'][_0x407a4d]=_0x1233fe['data'][_0x117643],_0x2a458e['data'][_0x407a4d+0x1]=_0x1233fe['data'][_0x117643+0x1],_0x2a458e['data'][_0x407a4d+0x2]=_0x1233fe['data'][_0x117643+0x2],_0x2a458e['data'][_0x407a4d+0x3]=_0x1233fe['data'][_0x117643+0x3];

}_0x8a592c['putImageData'](_0x2a458e,0x0,0x0),this['data']=_0x273f80;

},'draw':function(_0x38ad58,_0x969008,_0x4039b5,_0xe3144,_0x449b16,_0x201bdb){
if(this['loaded']){
var _0x5deaa1=ig['system']['scale'];
_0x449b16=(_0x449b16?_0x449b16:this['width'])*_0x5deaa1,_0x201bdb=(_0x201bdb?_0x201bdb:this['height'])*_0x5deaa1,ig['system']['context']['drawImage'](this['data'],_0x4039b5?_0x4039b5*_0x5deaa1:0x0,_0xe3144?_0xe3144*_0x5deaa1:0x0,_0x449b16,_0x201bdb,ig['system']['getDrawPos'](_0x38ad58),ig['system']['getDrawPos'](_0x969008),_0x449b16,_0x201bdb),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x3507af,_0x3c3a0e,_0x4d6726,_0x412a61,_0x21d3f3,_0x138144,_0x53997f){
_0x21d3f3=_0x21d3f3?_0x21d3f3:_0x412a61;
if(this['loaded']&&!(_0x412a61>this['width']||_0x21d3f3>this['height'])){
var _0x15d581=ig['system']['scale'],_0x486d97=Math['floor'](_0x412a61*_0x15d581),_0x705625=Math['floor'](_0x21d3f3*_0x15d581),_0x232f97=_0x138144?-0x1:0x1,_0x131408=_0x53997f?-0x1:0x1;
if(_0x138144||_0x53997f)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x232f97,_0x131408);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4d6726*_0x412a61)%this['width']*_0x15d581,Math['floor'](_0x4d6726*_0x412a61/this['width'])*_0x21d3f3*_0x15d581,_0x486d97,_0x705625,ig['system']['getDrawPos'](_0x3507af)*_0x232f97-(_0x138144?_0x486d97:0x0),ig['system']['getDrawPos'](_0x3c3a0e)*_0x131408-(_0x53997f?_0x705625:0x0),_0x486d97,_0x705625),(_0x138144||_0x53997f)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x99e257 in ig['Image']['cache'])ig['Image']['cache'][_0x99e257]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x478b1b){
this['_loadMetrics'](this['data']),this['parent'](_0x478b1b);

},'widthForString':function(_0x59d734){
if(-0x1!==_0x59d734['indexOf']('\x0a')){
_0x59d734=_0x59d734['split']('\x0a');
for(var _0x414879=0x0,_0x6d0450=0x0;
_0x6d0450<_0x59d734['length'];
_0x6d0450++)_0x414879=Math['max'](_0x414879,this['_widthForLine'](_0x59d734[_0x6d0450]));
return _0x414879;

}return this['_widthForLine'](_0x59d734);

},'_widthForLine':function(_0x242865){
for(var _0x531e05=0x0,_0x177035=0x0;
_0x177035<_0x242865['length'];
_0x177035++)_0x531e05+=this['widthMap'][_0x242865['charCodeAt'](_0x177035)-this['firstChar']]+this['letterSpacing'];
return _0x531e05;

},'heightForString':function(_0x525a9f){
return _0x525a9f['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1ccb26,_0x33fad0,_0x135182,_0x5807bb){
'string'!=typeof _0x1ccb26&&(_0x1ccb26=_0x1ccb26['toString']());
if(-0x1!==_0x1ccb26['indexOf']('\x0a')){
_0x1ccb26=_0x1ccb26['split']('\x0a');
for(var _0x2ce2fa=this['height']+this['lineSpacing'],_0x505233=0x0;
_0x505233<_0x1ccb26['length'];
_0x505233++)this['draw'](_0x1ccb26[_0x505233],_0x33fad0,_0x135182+_0x505233*_0x2ce2fa,_0x5807bb);

}else{
if(_0x5807bb==ig['Font']['ALIGN']['RIGHT']||_0x5807bb==ig['Font']['ALIGN']['CENTER'])_0x505233=this['_widthForLine'](_0x1ccb26),_0x33fad0-=_0x5807bb==ig['Font']['ALIGN']['CENTER']?_0x505233/0x2:_0x505233;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x505233=0x0;
_0x505233<_0x1ccb26['length'];
_0x505233++)_0x5807bb=_0x1ccb26['charCodeAt'](_0x505233),_0x33fad0+=this['_drawChar'](_0x5807bb-this['firstChar'],_0x33fad0,_0x135182);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1ccb26['length'];

}
},'_drawChar':function(_0x504c2a,_0x304795,_0x57df83){
if(!this['loaded']||0x0>_0x504c2a||_0x504c2a>=this['indices']['length'])return 0x0;
var _0x27db52=ig['system']['scale'],_0x11d05d=this['widthMap'][_0x504c2a]*_0x27db52,_0x559261=(this['height']-0x2)*_0x27db52;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x504c2a]*_0x27db52,0x0,_0x11d05d,_0x559261,ig['system']['getDrawPos'](_0x304795),ig['system']['getDrawPos'](_0x57df83),_0x11d05d,_0x559261),this['widthMap'][_0x504c2a]+this['letterSpacing'];

},'_loadMetrics':function(_0x346f3d){
this['height']=_0x346f3d['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x4f796a=ig['getImagePixels'](_0x346f3d,0x0,_0x346f3d['height']-0x1,_0x346f3d['width'],0x1),_0x3e928d=0x0,_0x3c47c5=0x0,_0x4728c2=0x0;
_0x4728c2<_0x346f3d['width'];
_0x4728c2++){
var _0x3e3132=0x4*_0x4728c2+0x3;
0x7f<_0x4f796a['data'][_0x3e3132]?_0x3c47c5++:0x80>_0x4f796a['data'][_0x3e3132]&&_0x3c47c5&&(this['widthMap']['push'](_0x3c47c5),this['indices']['push'](_0x4728c2-_0x3c47c5),_0x3e928d++,_0x3c47c5=0x0);

}this['widthMap']['push'](_0x3c47c5),this['indices']['push'](_0x4728c2-_0x3c47c5);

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
for(var _0x3cacb0=new Audio(),_0x5b2d4a=0x0;
_0x5b2d4a<ig['Sound']['use']['length'];
_0x5b2d4a++){
var _0x260c68=ig['Sound']['use'][_0x5b2d4a];
if(_0x3cacb0['canPlayType'](_0x260c68['mime'])){
this['format']=_0x260c68;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x42dd86,_0x5a2591,_0x595622){
var _0x21f100=ig['prefix']+_0x42dd86['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x42dd86]){
if(_0x5a2591&&this['clips'][_0x42dd86]['length']<ig['Sound']['channels'])for(_0x5a2591=this['clips'][_0x42dd86]['length'];
_0x5a2591<ig['Sound']['channels'];
_0x5a2591++){
var _0x5802b5=new Audio(_0x21f100);
_0x5802b5['load'](),this['clips'][_0x42dd86]['push'](_0x5802b5);

}return this['clips'][_0x42dd86][0x0];

}var _0xe2e67a=new Audio(_0x21f100);
_0x595622&&(_0xe2e67a['addEventListener']('canplaythrough',function _0x436c02(_0xbf8a2b){
_0xe2e67a['removeEventListener']('canplaythrough',_0x436c02,!0x1),_0x595622(_0x42dd86,!0x0,_0xbf8a2b);

},!0x1),_0xe2e67a['addEventListener']('error',function(_0xb20ab2){
_0x595622(_0x42dd86,!0x1,_0xb20ab2);

},!0x1)),_0xe2e67a['preload']='auto',_0xe2e67a['load'](),this['clips'][_0x42dd86]=[_0xe2e67a];
if(_0x5a2591){
for(_0x5a2591=0x1;
_0x5a2591<ig['Sound']['channels'];
_0x5a2591++)_0x5802b5=new Audio(_0x21f100),_0x5802b5['load'](),this['clips'][_0x42dd86]['push'](_0x5802b5);

}return _0xe2e67a;

},'get':function(_0x59f4d4){
_0x59f4d4=this['clips'][_0x59f4d4];
for(var _0xb41a79=0x0,_0x136ea9;
_0x136ea9=_0x59f4d4[_0xb41a79++];
)if(_0x136ea9['paused']||_0x136ea9['ended'])return _0x136ea9['ended']&&(_0x136ea9['currentTime']=0x0),_0x136ea9;
return _0x59f4d4[0x0]['pause'](),_0x59f4d4[0x0]['currentTime']=0x0,_0x59f4d4[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x50d60d,_0x1993eb){
if(ig['Sound']['enabled']){
var _0x5c460f=ig['soundManager']['load'](_0x50d60d instanceof ig['Sound']?_0x50d60d['path']:_0x50d60d,!0x1);
_0x5c460f['loop']=this['_loop'],_0x5c460f['volume']=this['_volume'],_0x5c460f['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x5c460f),_0x1993eb&&(this['namedTracks'][_0x1993eb]=_0x5c460f),this['currentTrack']||(this['currentTrack']=_0x5c460f);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0xf418be){
if(_0xf418be&&this['namedTracks'][_0xf418be])_0xf418be=this['namedTracks'][_0xf418be],_0xf418be!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0xf418be);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2d3982){
this['_loop']=_0x2d3982;
for(var _0x1eddca in this['tracks'])this['tracks'][_0x1eddca]['loop']=_0x2d3982;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x1a0bed){
this['_volume']=_0x1a0bed['limit'](0x0,0x1);
for(var _0x3cdcc8 in this['tracks'])this['tracks'][_0x3cdcc8]['volume']=this['_volume'];

},'fadeOut':function(_0xd2cb40){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0xd2cb40),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x265c19=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x265c19?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x265c19;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x33bc6c,_0x2b753a){
this['path']=_0x33bc6c,this['multiChannel']=!0x1!==_0x2b753a,this['load']();

},'load':function(_0x12a797){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x12a797):ig['addResource'](this):_0x12a797&&_0x12a797(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x4266a5,_0x5777cb){
this['gameClass']=_0x4266a5,this['resources']=_0x5777cb,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x301ef5=0x0;
_0x301ef5<this['resources']['length'];
_0x301ef5++)this['_unloaded']['push'](this['resources'][_0x301ef5]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x5f5dff=0x0;
_0x5f5dff<this['resources']['length'];
_0x5f5dff++)this['loadResource'](this['resources'][_0x5f5dff]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3866b9){
_0x3866b9['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x1aa0ec,_0x26e06b){
if(_0x26e06b)this['_unloaded']['erase'](_0x1aa0ec);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x1aa0ec;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x2aceef){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x2aceef||0x0;

},'set':function(_0x5e28a1){
this['target']=_0x5e28a1||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x118104=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x118104;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x3bfdb0=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3bfdb0-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x3bfdb0;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x2dc08a,_0x1dc08e,_0x2f9bc3,_0x5f52f9,_0x4439ff){
this['fps']=_0x1dc08e,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x2dc08a),this['resize'](_0x2f9bc3,_0x5f52f9,_0x4439ff),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x40d441,_0x4bbbd9,_0x15c304){
this['width']=_0x40d441,this['height']=_0x4bbbd9,this['scale']=_0x15c304||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x440c63){
this['running']?this['newGameClass']=_0x440c63:this['setGameNow'](_0x440c63);

},'setGameNow':function(_0x42d671){
ig['game']=new _0x42d671(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5c7acf){
if('function'==typeof _0x5c7acf['run'])this['delegate']=_0x5c7acf,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x3d481a){
this['context']['fillStyle']=_0x3d481a,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x3a6438){
return Math['round'](_0x3a6438)*this['scale'];

},'SMOOTH':function(_0x1bcc7f){
return Math['round'](_0x1bcc7f*this['scale']);

},'SUBPIXEL':function(_0x5eea0b){
return _0x5eea0b*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x5135a5,_0x542551){
ig['setVendorAttribute'](_0x542551,'imageSmoothingEnabled',!0x1),_0x5135a5['style']['imageRendering']='-moz-crisp-edges',_0x5135a5['style']['imageRendering']='-o-crisp-edges',_0x5135a5['style']['imageRendering']='-webkit-optimize-contrast',_0x5135a5['style']['imageRendering']='crisp-edges',_0x5135a5['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x21c1cd,_0x3cf461){
ig['setVendorAttribute'](_0x3cf461,'imageSmoothingEnabled',!0x0),_0x21c1cd['style']['imageRendering']='',_0x21c1cd['style']['msInterpolationMode']='';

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
var _0x30b953=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x30b953,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x30b953,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x4352a6){
var _0x43ec7b=this['bindings'][0x0<(_0x4352a6['wheelDelta']?_0x4352a6['wheelDelta']:-0x1*_0x4352a6['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x43ec7b&&(this['actions'][_0x43ec7b]=!0x0,this['presses'][_0x43ec7b]=!0x0,this['delayedKeyup'][_0x43ec7b]=!0x0,_0x4352a6['stopPropagation'](),_0x4352a6['preventDefault']());

},'mousemove':function(_0x53993a){
var _0x44685d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
ig['ua']['mobile']&&(_0x44685d=ig['system']['realWidth']);
var _0x44685d=ig['system']['scale']*(_0x44685d/ ig['system']['realWidth']),_0xd3f452={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xd3f452=ig['system']['canvas']['getBoundingClientRect']()),_0x53993a=_0x53993a['touches']?_0x53993a['touches'][0x0]:_0x53993a,this['mouse']['x']=(_0x53993a['clientX']-_0xd3f452['left'])/_0x44685d,this['mouse']['y']=(_0x53993a['clientY']-_0xd3f452['top'])/_0x44685d;

},'contextmenu':function(_0x5a9352){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5a9352['stopPropagation'](),_0x5a9352['preventDefault']());

},'keydown':function(_0x253f16){
var _0x47a6fa=_0x253f16['target']['tagName'];
if(!('INPUT'==_0x47a6fa||'TEXTAREA'==_0x47a6fa)){
if(_0x47a6fa='keydown'==_0x253f16['type']?_0x253f16['keyCode']:0x2==_0x253f16['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x253f16['type']||'mousedown'==_0x253f16['type'])&&this['mousemove'](_0x253f16),_0x47a6fa=this['bindings'][_0x47a6fa])this['actions'][_0x47a6fa]=!0x0,this['locks'][_0x47a6fa]||(this['presses'][_0x47a6fa]=!0x0,this['locks'][_0x47a6fa]=!0x0),_0x253f16['stopPropagation'](),_0x253f16['preventDefault']();

}
},'keyup':function(_0x44fc5c){
var _0x3252a0=_0x44fc5c['target']['tagName'];
if(!('INPUT'==_0x3252a0||'TEXTAREA'==_0x3252a0)){
if(_0x3252a0=this['bindings']['keyup'==_0x44fc5c['type']?_0x44fc5c['keyCode']:0x2==_0x44fc5c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x3252a0]=!0x0,_0x44fc5c['stopPropagation'](),_0x44fc5c['preventDefault']();

}
},'devicemotion':function(_0x3431da){
this['accel']=_0x3431da['accelerationIncludingGravity'];

},'bind':function(_0x6eeb8,_0x18b681){
0x0>_0x6eeb8?this['initMouse']():0x0<_0x6eeb8&&this['initKeyboard'](),this['bindings'][_0x6eeb8]=_0x18b681;

},'bindTouch':function(_0xae78df,_0x16318e){
var _0x2f5c31=ig['$'](_0xae78df),_0x29019a=this;
_0x2f5c31['addEventListener']('touchstart',function(_0x5cefc6){
_0x29019a['touchStart'](_0x5cefc6,_0x16318e);

},!0x1),_0x2f5c31['addEventListener']('touchend',function(_0x5a1fb9){
_0x29019a['touchEnd'](_0x5a1fb9,_0x16318e);

},!0x1),_0x2f5c31['addEventListener']('MSPointerDown',function(_0x4d99da){
_0x29019a['touchStart'](_0x4d99da,_0x16318e);

},!0x1),_0x2f5c31['addEventListener']('MSPointerUp',function(_0x4cc726){
_0x29019a['touchEnd'](_0x4cc726,_0x16318e);

},!0x1);

},'unbind':function(_0x228d02){
this['delayedKeyup'][this['bindings'][_0x228d02]]=!0x0,this['bindings'][_0x228d02]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x3a3d24){
return this['actions'][_0x3a3d24];

},'pressed':function(_0x3f3b00){
return this['presses'][_0x3f3b00];

},'released':function(_0x4aff2c){
return!!this['delayedKeyup'][_0x4aff2c];

},'clearPressed':function(){
for(var _0x47e84d in this['delayedKeyup'])this['actions'][_0x47e84d]=!0x1,this['locks'][_0x47e84d]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x31f124,_0x1c976a){
return this['actions'][_0x1c976a]=!0x0,this['presses'][_0x1c976a]=!0x0,_0x31f124['stopPropagation'](),_0x31f124['preventDefault'](),!0x1;

},'touchEnd':function(_0x1f8e55,_0x3479c8){
return this['delayedKeyup'][_0x3479c8]=!0x0,_0x1f8e55['stopPropagation'](),_0x1f8e55['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5d39ce,_0xdd3af0,_0xbc48f1,_0x35ebd1,_0x2b6eee,_0x4087fc,_0x2b9d07){
ig['system']=new ig['System'](_0x5d39ce,_0xbc48f1,_0x35ebd1,_0x2b6eee,_0x4087fc||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x2b9d07||ig['Loader'])(_0xdd3af0,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3381fd,_0xf0126f,_0x5c7953){
this['width']=_0xf0126f,this['height']=_0x5c7953,this['image']=new ig['Image'](_0x3381fd);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x1a8c5b,_0x588835,_0x28ed82,_0x5b3e00){
this['sheet']=_0x1a8c5b,this['pivot']={
'x':_0x1a8c5b['width']/0x2,'y':_0x1a8c5b['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x588835,this['sequence']=_0x28ed82,this['stop']=!!_0x5b3e00,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x329694){
this['timer']['set'](this['frameTime']*-_0x329694-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1d9e1b=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1d9e1b/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1d9e1b%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x27f783,_0x462d1a){
var _0xf13996=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x27f783>ig['system']['width']||_0x462d1a>ig['system']['height']||(0x0>_0x27f783+_0xf13996||0x0>_0x462d1a+_0xf13996)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x27f783,_0x462d1a,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x27f783+this['pivot']['x']),ig['system']['getDrawPos'](_0x462d1a+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x48d2ec,_0x173bb8,_0x562462){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x48d2ec,this['pos']['y']=this['last']['y']=_0x173bb8,ig['merge'](this,_0x562462);

},'reset':function(_0x25e263,_0x5135b4,_0x51c014){
var _0x411505=this['constructor']['prototype'];
this['pos']['x']=_0x25e263,this['pos']['y']=_0x5135b4,this['last']['x']=_0x25e263,this['last']['y']=_0x5135b4,this['vel']['x']=_0x411505['vel']['x'],this['vel']['y']=_0x411505['vel']['y'],this['accel']['x']=_0x411505['accel']['x'],this['accel']['y']=_0x411505['accel']['y'],this['health']=_0x411505['health'],this['_killed']=_0x411505['_killed'],this['standing']=_0x411505['standing'],this['type']=_0x411505['type'],this['checkAgainst']=_0x411505['checkAgainst'],this['collides']=_0x411505['collides'],ig['merge'](this,_0x51c014);

},'addAnim':function(_0x20fa62,_0xab36ca,_0x49cf24,_0x29ea39){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x20fa62+'\x20to.';
return _0xab36ca=new ig['Animation'](this['animSheet'],_0xab36ca,_0x49cf24,_0x29ea39),this['anims'][_0x20fa62]=_0xab36ca,this['currentAnim']||(this['currentAnim']=_0xab36ca),_0xab36ca;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x369e29=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x369e29),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x58c0cf,_0x5584b0,_0x12014d,_0x578d41){
return _0x5584b0?(_0x58c0cf+_0x5584b0*ig['system']['tick'])['limit'](-_0x578d41,_0x578d41):_0x12014d?(_0x5584b0=_0x12014d*ig['system']['tick'],0x0<_0x58c0cf-_0x5584b0?_0x58c0cf-_0x5584b0:0x0>_0x58c0cf+_0x5584b0?_0x58c0cf+_0x5584b0:0x0):_0x58c0cf['limit'](-_0x578d41,_0x578d41);

},'handleMovementTrace':function(_0xf467e2){
this['standing']=!0x1,_0xf467e2['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0xf467e2['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0xf467e2['collision']['slope']){
var _0x4a207d=_0xf467e2['collision']['slope'];
if(0x0<this['bounciness']){
var _0xba630=this['vel']['x']*_0x4a207d['nx']+this['vel']['y']*_0x4a207d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4a207d['nx']*_0xba630)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x4a207d['ny']*_0xba630)*this['bounciness'];

}else _0xba630=(this['vel']['x']*_0x4a207d['x']+this['vel']['y']*_0x4a207d['y'])/(_0x4a207d['x']*_0x4a207d['x']+_0x4a207d['y']*_0x4a207d['y']),this['vel']['x']=_0x4a207d['x']*_0xba630,this['vel']['y']=_0x4a207d['y']*_0xba630,_0x4a207d=Math['atan2'](_0x4a207d['x'],_0x4a207d['y']),_0x4a207d>this['slopeStanding']['min']&&_0x4a207d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0xf467e2['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x5382e8){
this['health']-=_0x5382e8,0x0>=this['health']&&this['kill']();

},'touches':function(_0x5e0347){
return!(this['pos']['x']>=_0x5e0347['pos']['x']+_0x5e0347['size']['x']||this['pos']['x']+this['size']['x']<=_0x5e0347['pos']['x']||this['pos']['y']>=_0x5e0347['pos']['y']+_0x5e0347['size']['y']||this['pos']['y']+this['size']['y']<=_0x5e0347['pos']['y']);

},'distanceTo':function(_0x3909ac){
var _0x537638=this['pos']['x']+this['size']['x']/0x2-(_0x3909ac['pos']['x']+_0x3909ac['size']['x']/0x2);
return _0x3909ac=this['pos']['y']+this['size']['y']/0x2-(_0x3909ac['pos']['y']+_0x3909ac['size']['y']/0x2),Math['sqrt'](_0x537638*_0x537638+_0x3909ac*_0x3909ac);

},'angleTo':function(_0x2fffa9){
return Math['atan2'](_0x2fffa9['pos']['y']+_0x2fffa9['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2fffa9['pos']['x']+_0x2fffa9['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x3e19ff,_0x19ee6a){
_0x3e19ff['checkAgainst']&_0x19ee6a['type']&&_0x3e19ff['check'](_0x19ee6a),_0x19ee6a['checkAgainst']&_0x3e19ff['type']&&_0x19ee6a['check'](_0x3e19ff),_0x3e19ff['collides']&&_0x19ee6a['collides']&&_0x3e19ff['collides']+_0x19ee6a['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x3e19ff,_0x19ee6a);

},ig['Entity']['solveCollision']=function(_0x2c4ecf,_0x5308ab){
var _0x23b940=null;
if(_0x2c4ecf['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5308ab['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x23b940=_0x2c4ecf;
else{
if(_0x5308ab['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2c4ecf['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x23b940=_0x5308ab;

}_0x2c4ecf['last']['x']+_0x2c4ecf['size']['x']>_0x5308ab['last']['x']&&_0x2c4ecf['last']['x']<_0x5308ab['last']['x']+_0x5308ab['size']['x']?(_0x2c4ecf['last']['y']<_0x5308ab['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2c4ecf,_0x5308ab,_0x23b940):ig['Entity']['seperateOnYAxis'](_0x5308ab,_0x2c4ecf,_0x23b940),_0x2c4ecf['collideWith'](_0x5308ab,'y'),_0x5308ab['collideWith'](_0x2c4ecf,'y')):_0x2c4ecf['last']['y']+_0x2c4ecf['size']['y']>_0x5308ab['last']['y']&&_0x2c4ecf['last']['y']<_0x5308ab['last']['y']+_0x5308ab['size']['y']&&(_0x2c4ecf['last']['x']<_0x5308ab['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2c4ecf,_0x5308ab,_0x23b940):ig['Entity']['seperateOnXAxis'](_0x5308ab,_0x2c4ecf,_0x23b940),_0x2c4ecf['collideWith'](_0x5308ab,'x'),_0x5308ab['collideWith'](_0x2c4ecf,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x2473c9,_0x58bd1b,_0x24b19d){
var _0x38e84c=_0x2473c9['pos']['x']+_0x2473c9['size']['x']-_0x58bd1b['pos']['x'];
_0x24b19d?(_0x24b19d['vel']['x']=-_0x24b19d['vel']['x']*_0x24b19d['bounciness']+(_0x2473c9===_0x24b19d?_0x58bd1b:_0x2473c9)['vel']['x'],_0x58bd1b=ig['game']['collisionMap']['trace'](_0x24b19d['pos']['x'],_0x24b19d['pos']['y'],_0x24b19d==_0x2473c9?-_0x38e84c:_0x38e84c,0x0,_0x24b19d['size']['x'],_0x24b19d['size']['y']),_0x24b19d['pos']['x']=_0x58bd1b['pos']['x']):(_0x24b19d=(_0x2473c9['vel']['x']-_0x58bd1b['vel']['x'])/0x2,_0x2473c9['vel']['x']=-_0x24b19d,_0x58bd1b['vel']['x']=_0x24b19d,_0x24b19d=ig['game']['collisionMap']['trace'](_0x2473c9['pos']['x'],_0x2473c9['pos']['y'],-_0x38e84c/0x2,0x0,_0x2473c9['size']['x'],_0x2473c9['size']['y']),_0x2473c9['pos']['x']=Math['floor'](_0x24b19d['pos']['x']),_0x2473c9=ig['game']['collisionMap']['trace'](_0x58bd1b['pos']['x'],_0x58bd1b['pos']['y'],_0x38e84c/0x2,0x0,_0x58bd1b['size']['x'],_0x58bd1b['size']['y']),_0x58bd1b['pos']['x']=Math['ceil'](_0x2473c9['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x2f5093,_0xab346d,_0x50121d){
var _0x227915=_0x2f5093['pos']['y']+_0x2f5093['size']['y']-_0xab346d['pos']['y'];
if(_0x50121d){
_0xab346d=_0x2f5093===_0x50121d?_0xab346d:_0x2f5093,_0x50121d['vel']['y']=-_0x50121d['vel']['y']*_0x50121d['bounciness']+_0xab346d['vel']['y'];
var _0x59b924=0x0;
_0x50121d==_0x2f5093&&Math['abs'](_0x50121d['vel']['y']-_0xab346d['vel']['y'])<_0x50121d['minBounceVelocity']&&(_0x50121d['standing']=!0x0,_0x59b924=_0xab346d['vel']['x']*ig['system']['tick']),_0x2f5093=ig['game']['collisionMap']['trace'](_0x50121d['pos']['x'],_0x50121d['pos']['y'],_0x59b924,_0x50121d==_0x2f5093?-_0x227915:_0x227915,_0x50121d['size']['x'],_0x50121d['size']['y']),_0x50121d['pos']['y']=_0x2f5093['pos']['y'],_0x50121d['pos']['x']=_0x2f5093['pos']['x'];

}else ig['game']['gravity']&&(_0xab346d['standing']||0x0<_0x2f5093['vel']['y'])?(_0x50121d=ig['game']['collisionMap']['trace'](_0x2f5093['pos']['x'],_0x2f5093['pos']['y'],0x0,-(_0x2f5093['pos']['y']+_0x2f5093['size']['y']-_0xab346d['pos']['y']),_0x2f5093['size']['x'],_0x2f5093['size']['y']),_0x2f5093['pos']['y']=_0x50121d['pos']['y'],0x0<_0x2f5093['bounciness']&&_0x2f5093['vel']['y']>_0x2f5093['minBounceVelocity']?_0x2f5093['vel']['y']*=-_0x2f5093['bounciness']:(_0x2f5093['standing']=!0x0,_0x2f5093['vel']['y']=0x0)):(_0x50121d=(_0x2f5093['vel']['y']-_0xab346d['vel']['y'])/0x2,_0x2f5093['vel']['y']=-_0x50121d,_0xab346d['vel']['y']=_0x50121d,_0x59b924=_0xab346d['vel']['x']*ig['system']['tick'],_0x50121d=ig['game']['collisionMap']['trace'](_0x2f5093['pos']['x'],_0x2f5093['pos']['y'],_0x59b924,-_0x227915/0x2,_0x2f5093['size']['x'],_0x2f5093['size']['y']),_0x2f5093['pos']['y']=_0x50121d['pos']['y'],_0x2f5093=ig['game']['collisionMap']['trace'](_0xab346d['pos']['x'],_0xab346d['pos']['y'],0x0,_0x227915/0x2,_0xab346d['size']['x'],_0xab346d['size']['y']),_0xab346d['pos']['y']=_0x2f5093['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x570861,_0x10e14a){
this['tilesize']=_0x570861,this['data']=_0x10e14a,this['height']=_0x10e14a['length'],this['width']=_0x10e14a[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0xc1f325,_0x1d3327){
var _0x51a4a9=Math['floor'](_0xc1f325/this['tilesize']),_0x53c4ef=Math['floor'](_0x1d3327/this['tilesize']);
return 0x0<=_0x51a4a9&&_0x51a4a9<this['width']&&0x0<=_0x53c4ef&&_0x53c4ef<this['height']?this['data'][_0x53c4ef][_0x51a4a9]:0x0;

},'setTile':function(_0xe30fe7,_0x277c30,_0x527e76){
_0xe30fe7=Math['floor'](_0xe30fe7/this['tilesize']),_0x277c30=Math['floor'](_0x277c30/this['tilesize']),0x0<=_0xe30fe7&&_0xe30fe7<this['width']&&0x0<=_0x277c30&&_0x277c30<this['height']&&(this['data'][_0x277c30][_0xe30fe7]=_0x527e76);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3f344d,_0x491b58,_0xd9cd1a){
this['parent'](_0x3f344d,_0x491b58),this['tiledef']=_0xd9cd1a||ig['CollisionMap']['defaultTileDef'];
for(var _0x3fa83f in this['tiledef'])_0x3fa83f|0x0>this['lastSlope']&&(this['lastSlope']=_0x3fa83f|0x0);

},'trace':function(_0x275db9,_0x1a98a7,_0x3dea27,_0x2115e2,_0x2224a7,_0x455ea0){
var _0x28fe36={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x275db9,'y':_0x1a98a7
},'tile':{
'x':0x0,'y':0x0
}
},_0x417ae4=Math['ceil'](Math['max'](Math['abs'](_0x3dea27),Math['abs'](_0x2115e2))/this['tilesize']);
if(0x1<_0x417ae4){
for(var _0x4cd361=_0x3dea27/_0x417ae4,_0x4b55da=_0x2115e2/_0x417ae4,_0x18507e=0x0;
_0x18507e<_0x417ae4&&(_0x4cd361||_0x4b55da)&&!(this['_traceStep'](_0x28fe36,_0x275db9,_0x1a98a7,_0x4cd361,_0x4b55da,_0x2224a7,_0x455ea0,_0x3dea27,_0x2115e2,_0x18507e),_0x275db9=_0x28fe36['pos']['x'],_0x1a98a7=_0x28fe36['pos']['y'],_0x28fe36['collision']['x']&&(_0x3dea27=_0x4cd361=0x0),_0x28fe36['collision']['y']&&(_0x2115e2=_0x4b55da=0x0),_0x28fe36['collision']['slope']);
_0x18507e++);

}else this['_traceStep'](_0x28fe36,_0x275db9,_0x1a98a7,_0x3dea27,_0x2115e2,_0x2224a7,_0x455ea0,_0x3dea27,_0x2115e2,0x0);
return _0x28fe36;

},'_traceStep':function(_0x2b9d09,_0x299c0f,_0xac6af8,_0x38ee59,_0x87e4c7,_0x308fa3,_0x471a17,_0x353db3,_0x2d4009,_0x149f0f){
_0x2b9d09['pos']['x']+=_0x38ee59,_0x2b9d09['pos']['y']+=_0x87e4c7;
var _0x726025=0x0;
if(_0x38ee59){
var _0x93c993=0x0<_0x38ee59?_0x308fa3:0x0,_0x4f66f6=0x0>_0x38ee59?this['tilesize']:0x0,_0x726025=Math['max'](Math['floor'](_0xac6af8/this['tilesize']),0x0),_0xe15e12=Math['min'](Math['ceil']((_0xac6af8+_0x471a17)/this['tilesize']),this['height']);
_0x38ee59=Math['floor']((_0x2b9d09['pos']['x']+_0x93c993)/this['tilesize']);
var _0x413619=Math['floor']((_0x299c0f+_0x93c993)/this['tilesize']);
if(0x0<_0x149f0f||_0x38ee59==_0x413619||0x0>_0x413619||_0x413619>=this['width'])_0x413619=-0x1;
if(0x0<=_0x38ee59&&_0x38ee59<this['width']){
for(var _0x59b660=_0x726025;
_0x59b660<_0xe15e12&&!(-0x1!=_0x413619&&(_0x726025=this['data'][_0x59b660][_0x413619],0x1<_0x726025&&_0x726025<=this['lastSlope']&&this['_checkTileDef'](_0x2b9d09,_0x726025,_0x299c0f,_0xac6af8,_0x353db3,_0x2d4009,_0x308fa3,_0x471a17,_0x413619,_0x59b660)));
_0x59b660++)if(_0x726025=this['data'][_0x59b660][_0x38ee59],0x1==_0x726025||_0x726025>this['lastSlope']||0x1<_0x726025&&this['_checkTileDef'](_0x2b9d09,_0x726025,_0x299c0f,_0xac6af8,_0x353db3,_0x2d4009,_0x308fa3,_0x471a17,_0x38ee59,_0x59b660)){
if(0x1<_0x726025&&_0x726025<=this['lastSlope']&&_0x2b9d09['collision']['slope'])break;
_0x2b9d09['collision']['x']=!0x0,_0x2b9d09['tile']['x']=_0x726025,_0x299c0f=_0x2b9d09['pos']['x']=_0x38ee59*this['tilesize']-_0x93c993+_0x4f66f6,_0x353db3=0x0;
break;

}
}
}if(_0x87e4c7){
_0x93c993=0x0<_0x87e4c7?_0x471a17:0x0,_0x87e4c7=0x0>_0x87e4c7?this['tilesize']:0x0,_0x726025=Math['max'](Math['floor'](_0x2b9d09['pos']['x']/this['tilesize']),0x0),_0x4f66f6=Math['min'](Math['ceil']((_0x2b9d09['pos']['x']+_0x308fa3)/this['tilesize']),this['width']),_0x59b660=Math['floor']((_0x2b9d09['pos']['y']+_0x93c993)/this['tilesize']),_0xe15e12=Math['floor']((_0xac6af8+_0x93c993)/this['tilesize']);
if(0x0<_0x149f0f||_0x59b660==_0xe15e12||0x0>_0xe15e12||_0xe15e12>=this['height'])_0xe15e12=-0x1;
if(0x0<=_0x59b660&&_0x59b660<this['height']){
for(_0x38ee59=_0x726025;
_0x38ee59<_0x4f66f6&&!(-0x1!=_0xe15e12&&(_0x726025=this['data'][_0xe15e12][_0x38ee59],0x1<_0x726025&&_0x726025<=this['lastSlope']&&this['_checkTileDef'](_0x2b9d09,_0x726025,_0x299c0f,_0xac6af8,_0x353db3,_0x2d4009,_0x308fa3,_0x471a17,_0x38ee59,_0xe15e12)));
_0x38ee59++)if(_0x726025=this['data'][_0x59b660][_0x38ee59],0x1==_0x726025||_0x726025>this['lastSlope']||0x1<_0x726025&&this['_checkTileDef'](_0x2b9d09,_0x726025,_0x299c0f,_0xac6af8,_0x353db3,_0x2d4009,_0x308fa3,_0x471a17,_0x38ee59,_0x59b660)){
if(0x1<_0x726025&&_0x726025<=this['lastSlope']&&_0x2b9d09['collision']['slope'])break;
_0x2b9d09['collision']['y']=!0x0,_0x2b9d09['tile']['y']=_0x726025,_0x2b9d09['pos']['y']=_0x59b660*this['tilesize']-_0x93c993+_0x87e4c7;
break;

}
}
}
},'_checkTileDef':function(_0x4efbe2,_0x3d0115,_0x2dc404,_0x3e912d,_0x49949e,_0x44bbac,_0x5ec6a2,_0x261a6e,_0x2bdc72,_0x1cf1f2){
var _0x3b39bd=this['tiledef'][_0x3d0115];
if(!_0x3b39bd)return!0x1;
_0x3d0115=(_0x3b39bd[0x2]-_0x3b39bd[0x0])*this['tilesize'];
var _0x532304=(_0x3b39bd[0x3]-_0x3b39bd[0x1])*this['tilesize'],_0x41eb25=_0x3b39bd[0x4];
_0x5ec6a2=_0x2dc404+_0x49949e+(0x0>_0x532304?_0x5ec6a2:0x0)-(_0x2bdc72+_0x3b39bd[0x0])*this['tilesize'],_0x261a6e=_0x3e912d+_0x44bbac+(0x0<_0x3d0115?_0x261a6e:0x0)-(_0x1cf1f2+_0x3b39bd[0x1])*this['tilesize'];
if(0x0<_0x3d0115*_0x261a6e-_0x532304*_0x5ec6a2){
if(0x0>_0x49949e*-_0x532304+_0x44bbac*_0x3d0115)return _0x41eb25;
_0x2bdc72=Math['sqrt'](_0x3d0115*_0x3d0115+_0x532304*_0x532304),_0x1cf1f2=_0x532304/_0x2bdc72,_0x2bdc72=-_0x3d0115/_0x2bdc72;
var _0x3c5631=_0x5ec6a2*_0x1cf1f2+_0x261a6e*_0x2bdc72,_0x3b39bd=_0x1cf1f2*_0x3c5631,_0x3c5631=_0x2bdc72*_0x3c5631;
if(_0x3b39bd*_0x3b39bd+_0x3c5631*_0x3c5631>=_0x49949e*_0x49949e+_0x44bbac*_0x44bbac)return _0x41eb25||0.5>_0x3d0115*(_0x261a6e-_0x44bbac)-_0x532304*(_0x5ec6a2-_0x49949e);
return _0x4efbe2['pos']['x']=_0x2dc404+_0x49949e-_0x3b39bd,_0x4efbe2['pos']['y']=_0x3e912d+_0x44bbac-_0x3c5631,_0x4efbe2['collision']['slope']={
'x':_0x3d0115,'y':_0x532304,'nx':_0x1cf1f2,'ny':_0x2bdc72
},!0x0;

}return!0x1;

}
});
var _0x89400b=0x1/0x3,_0x4cbe97=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x4cbe97,!0x0],0x6:[0x0,_0x4cbe97,0x1,_0x89400b,!0x0],0x7:[0x0,_0x89400b,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x4cbe97,0x1,0x1,0x0,!0x0],0x2b:[_0x89400b,0x1,_0x4cbe97,0x0,!0x0],0x36:[0x0,0x1,_0x89400b,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x89400b,!0x0],0x1c:[0x0,_0x89400b,0x1,_0x4cbe97,!0x0],0x1d:[0x0,_0x4cbe97,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x89400b,0x1,!0x0],0x2c:[_0x89400b,0x0,_0x4cbe97,0x1,!0x0],0x37:[_0x4cbe97,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x89400b,0x0,0x0,!0x0],0x11:[0x1,_0x4cbe97,0x0,_0x89400b,!0x0],0x12:[0x1,0x1,0x0,_0x4cbe97,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x89400b,0x1,0x0,0x0,!0x0],0x29:[_0x4cbe97,0x1,_0x89400b,0x0,!0x0],0x34:[0x1,0x1,_0x4cbe97,0x0,!0x0],0x26:[0x1,_0x4cbe97,0x0,0x1,!0x0],0x27:[0x1,_0x89400b,0x0,_0x4cbe97,!0x0],0x28:[0x1,0x0,0x0,_0x89400b,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x4cbe97,0x1,!0x0],0x2a:[_0x4cbe97,0x0,_0x89400b,0x1,!0x0],0x35:[_0x89400b,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x47edf5,_0x53e2ac,_0x351847,_0x3dcb00){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x47edf5+_0x351847,'y':_0x53e2ac+_0x3dcb00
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

},'init':function(_0x30d1b3,_0x23e6fc,_0xdfb7ba){
this['parent'](_0x30d1b3,_0x23e6fc),this['setTileset'](_0xdfb7ba);

},'setTileset':function(_0x396347){
this['tilesetName']=_0x396347 instanceof ig['Image']?_0x396347['path']:_0x396347,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x1aeb57,_0x4ba537){
this['scroll']['x']=_0x1aeb57/this['distance'],this['scroll']['y']=_0x4ba537/this['distance'];

},'preRenderMapToChunks':function(){
var _0xebbab1=this['width']*this['tilesize']*ig['system']['scale'],_0x23ddca=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xebbab1,_0x23ddca),this['chunkSize']);
var _0x45b94f=Math['ceil'](_0xebbab1/this['chunkSize']),_0x231f78=Math['ceil'](_0x23ddca/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x3e4ada=0x0;
_0x3e4ada<_0x231f78;
_0x3e4ada++){
this['preRenderedChunks'][_0x3e4ada]=[];
for(var _0xc77d40=0x0;
_0xc77d40<_0x45b94f;
_0xc77d40++)this['preRenderedChunks'][_0x3e4ada][_0xc77d40]=this['preRenderChunk'](_0xc77d40,_0x3e4ada,_0xc77d40==_0x45b94f-0x1?_0xebbab1-_0xc77d40*this['chunkSize']:this['chunkSize'],_0x3e4ada==_0x231f78-0x1?_0x23ddca-_0x3e4ada*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1ae483,_0x54862e,_0x2efec2,_0x16e0f4){
var _0x1412a4=_0x2efec2/this['tilesize']/ ig['system']['scale']+0x1,_0x2d054e=_0x16e0f4/this['tilesize']/ ig['system']['scale']+0x1,_0x29ed8d=_0x1ae483*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2eda3d=_0x54862e*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1ae483=Math['floor'](_0x1ae483*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x54862e=Math['floor'](_0x54862e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x43a902=ig['$new']('canvas');
_0x43a902['width']=_0x2efec2,_0x43a902['height']=_0x16e0f4,_0x43a902['retinaResolutionEnabled']=!0x1,_0x16e0f4=_0x43a902['getContext']('2d'),ig['System']['scaleMode'](_0x43a902,_0x16e0f4),_0x2efec2=ig['system']['context'],ig['system']['context']=_0x16e0f4;
for(_0x16e0f4=0x0;
_0x16e0f4<_0x1412a4;
_0x16e0f4++)for(var _0x33c221=0x0;
_0x33c221<_0x2d054e;
_0x33c221++)if(_0x16e0f4+_0x1ae483<this['width']&&_0x33c221+_0x54862e<this['height']){
var _0x3d2ca0=this['data'][_0x33c221+_0x54862e][_0x16e0f4+_0x1ae483];
_0x3d2ca0&&this['tiles']['drawTile'](_0x16e0f4*this['tilesize']-_0x29ed8d,_0x33c221*this['tilesize']-_0x2eda3d,_0x3d2ca0-0x1,this['tilesize']);

}return ig['system']['context']=_0x2efec2,_0x43a902;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5a4cad=ig['system']['getDrawPos'](this['scroll']['x']),_0xc2f10a=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1ddc64=this['width']*this['tilesize']*ig['system']['scale'],_0x5a4cad=(_0x5a4cad%_0x1ddc64+_0x1ddc64)%_0x1ddc64,_0x1ddc64=this['height']*this['tilesize']*ig['system']['scale'],_0xc2f10a=(_0xc2f10a%_0x1ddc64+_0x1ddc64)%_0x1ddc64;
var _0x1ddc64=Math['max'](Math['floor'](_0x5a4cad/this['chunkSize']),0x0),_0x464e5d=Math['max'](Math['floor'](_0xc2f10a/this['chunkSize']),0x0),_0x4db1f4=Math['ceil']((_0x5a4cad+ig['system']['realWidth'])/this['chunkSize']),_0x5e6fe7=Math['ceil']((_0xc2f10a+ig['system']['realHeight'])/this['chunkSize']),_0x2601b3=this['preRenderedChunks'][0x0]['length'],_0x140a0d=this['preRenderedChunks']['length'];
this['repeat']||(_0x4db1f4=Math['min'](_0x4db1f4,_0x2601b3),_0x5e6fe7=Math['min'](_0x5e6fe7,_0x140a0d));
for(var _0x3fb8a5=0x0;
_0x464e5d<_0x5e6fe7;
_0x464e5d++){
for(var _0x336ee4=0x0,_0x5cef57=_0x1ddc64;
_0x5cef57<_0x4db1f4;
_0x5cef57++){
var _0x4a6a96=this['preRenderedChunks'][_0x464e5d%_0x140a0d][_0x5cef57%_0x2601b3],_0x329e9a=-_0x5a4cad+_0x5cef57*this['chunkSize']-_0x336ee4,_0x33015d=-_0xc2f10a+_0x464e5d*this['chunkSize']-_0x3fb8a5;
ig['system']['context']['drawImage'](_0x4a6a96,_0x329e9a,_0x33015d),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x329e9a,_0x33015d,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x4a6a96['width']<this['chunkSize']&&_0x329e9a+_0x4a6a96['width']<ig['system']['realWidth']&&(_0x336ee4+=this['chunkSize']-_0x4a6a96['width'],_0x4db1f4++);

}this['repeat']&&_0x4a6a96['height']<this['chunkSize']&&_0x33015d+_0x4a6a96['height']<ig['system']['realHeight']&&(_0x3fb8a5+=this['chunkSize']-_0x4a6a96['height'],_0x5e6fe7++);

}
},'drawTiled':function(){
for(var _0xd9aa9f=0x0,_0xecab7d=null,_0x2b2004=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x370fcb=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x1c69da=this['scroll']['x']%this['tilesize'],_0x1c570c=this['scroll']['y']%this['tilesize'],_0xdf720a=-_0x1c69da-this['tilesize'],_0x1c69da=ig['system']['width']+this['tilesize']-_0x1c69da,_0x2b2af6=ig['system']['height']+this['tilesize']-_0x1c570c,_0x518789=-0x1,_0x1c570c=-_0x1c570c-this['tilesize'];
_0x1c570c<_0x2b2af6;
_0x518789++,_0x1c570c+=this['tilesize']){
var _0xfb1893=_0x518789+_0x370fcb;
if(_0xfb1893>=this['height']||0x0>_0xfb1893){
if(!this['repeat'])continue;
_0xfb1893=(_0xfb1893%this['height']+this['height'])%this['height'];

}for(var _0x2c70a7=-0x1,_0xcf2854=_0xdf720a;
_0xcf2854<_0x1c69da;
_0x2c70a7++,_0xcf2854+=this['tilesize']){
_0xd9aa9f=_0x2c70a7+_0x2b2004;
if(_0xd9aa9f>=this['width']||0x0>_0xd9aa9f){
if(!this['repeat'])continue;
_0xd9aa9f=(_0xd9aa9f%this['width']+this['width'])%this['width'];

}if(_0xd9aa9f=this['data'][_0xfb1893][_0xd9aa9f])(_0xecab7d=this['anims'][_0xd9aa9f-0x1])?_0xecab7d['draw'](_0xcf2854,_0x1c570c):this['tiles']['drawTile'](_0xcf2854,_0x1c570c,_0xd9aa9f-0x1,this['tilesize']);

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

},'loadLevel':function(_0x2f3477){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x3b6828=0x0;
_0x3b6828<_0x2f3477['entities']['length'];
_0x3b6828++){
var _0xfcf578=_0x2f3477['entities'][_0x3b6828];
this['spawnEntity'](_0xfcf578['type'],_0xfcf578['x'],_0xfcf578['y'],_0xfcf578['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x3b6828=0x0;
_0x3b6828<_0x2f3477['layer']['length'];
_0x3b6828++)if(_0xfcf578=_0x2f3477['layer'][_0x3b6828],'collision'==_0xfcf578['name'])this['collisionMap']=new ig['CollisionMap'](_0xfcf578['tilesize'],_0xfcf578['data']);
else{
var _0x5118bd=new ig['BackgroundMap'](_0xfcf578['tilesize'],_0xfcf578['data'],_0xfcf578['tilesetName']);
_0x5118bd['anims']=this['backgroundAnims'][_0xfcf578['tilesetName']]||{

},_0x5118bd['repeat']=_0xfcf578['repeat'],_0x5118bd['distance']=_0xfcf578['distance'],_0x5118bd['foreground']=!!_0xfcf578['foreground'],_0x5118bd['preRender']=!!_0xfcf578['preRender'],_0x5118bd['name']=_0xfcf578['name'],this['backgroundMaps']['push'](_0x5118bd);

}for(_0x3b6828=0x0;
_0x3b6828<this['entities']['length'];
_0x3b6828++)this['entities'][_0x3b6828]['ready']();

},'loadLevelDeferred':function(_0x1889b1){
this['_levelToLoad']=_0x1889b1;

},'getMapByName':function(_0x8a697a){
if('collision'==_0x8a697a)return this['collisionMap'];
for(var _0x1a6968=0x0;
_0x1a6968<this['backgroundMaps']['length'];
_0x1a6968++)if(this['backgroundMaps'][_0x1a6968]['name']==_0x8a697a)return this['backgroundMaps'][_0x1a6968];
return null;

},'getEntityByName':function(_0x14798a){
return this['namedEntities'][_0x14798a];

},'getEntitiesByType':function(_0x2eed75){
_0x2eed75='string'===typeof _0x2eed75?ig['global'][_0x2eed75]:_0x2eed75;
for(var _0x47e7fc=[],_0x141f27=0x0;
_0x141f27<this['entities']['length'];
_0x141f27++){
var _0x5c01df=this['entities'][_0x141f27];
_0x5c01df instanceof _0x2eed75&&!_0x5c01df['_killed']&&_0x47e7fc['push'](_0x5c01df);

}return _0x47e7fc;

},'spawnEntity':function(_0x33161e,_0x88a043,_0x1c3137,_0x38cdb5){
var _0x131114='string'===typeof _0x33161e?ig['global'][_0x33161e]:_0x33161e;
if(!_0x131114)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x33161e;
return _0x33161e=new _0x131114(_0x88a043,_0x1c3137,_0x38cdb5||{

}),this['entities']['push'](_0x33161e),_0x33161e['name']&&(this['namedEntities'][_0x33161e['name']]=_0x33161e),_0x33161e;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3f3977){
_0x3f3977['name']&&delete this['namedEntities'][_0x3f3977['name']],_0x3f3977['_killed']=!0x0,_0x3f3977['type']=ig['Entity']['TYPE']['NONE'],_0x3f3977['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x3f3977['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x3f3977);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x34e142=0x0;
_0x34e142<this['_deferredKill']['length'];
_0x34e142++)this['_deferredKill'][_0x34e142]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x34e142]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x4cbe98 in this['backgroundAnims']){
var _0x34e142=this['backgroundAnims'][_0x4cbe98],_0x23741c;
for(_0x23741c in _0x34e142)_0x34e142[_0x23741c]['update']();

}
},'updateEntities':function(){
for(var _0x41d134=0x0;
_0x41d134<this['entities']['length'];
_0x41d134++){
var _0x2ccf99=this['entities'][_0x41d134];
_0x2ccf99['_killed']||_0x2ccf99['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x5d54fd;
for(_0x5d54fd=0x0;
_0x5d54fd<this['backgroundMaps']['length'];
_0x5d54fd++){
var _0x2a3091=this['backgroundMaps'][_0x5d54fd];
if(_0x2a3091['foreground'])break;
_0x2a3091['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2a3091['draw']();

}this['drawEntities']();
for(_0x5d54fd;
_0x5d54fd<this['backgroundMaps']['length'];
_0x5d54fd++)_0x2a3091=this['backgroundMaps'][_0x5d54fd],_0x2a3091['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2a3091['draw']();

},'drawEntities':function(){
for(var _0x44868a=0x0;
_0x44868a<this['entities']['length'];
_0x44868a++)this['entities'][_0x44868a]['draw']();

},'checkEntities':function(){
for(var _0x2bf87f={

},_0xbfe406=0x0;
_0xbfe406<this['entities']['length'];
_0xbfe406++){
var _0x72675c=this['entities'][_0xbfe406];
if(!(_0x72675c['type']==ig['Entity']['TYPE']['NONE']&&_0x72675c['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x72675c['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x5d9ef0={

},_0x4ac4a0=Math['floor'](_0x72675c['pos']['y']/this['cellSize']),_0x355e2b=Math['floor']((_0x72675c['pos']['x']+_0x72675c['size']['x'])/this['cellSize'])+0x1,_0x2b4e9b=Math['floor']((_0x72675c['pos']['y']+_0x72675c['size']['y'])/this['cellSize'])+0x1,_0x573215=Math['floor'](_0x72675c['pos']['x']/this['cellSize']);
_0x573215<_0x355e2b;
_0x573215++)for(var _0xae2347=_0x4ac4a0;
_0xae2347<_0x2b4e9b;
_0xae2347++)if(_0x2bf87f[_0x573215]){
if(_0x2bf87f[_0x573215][_0xae2347]){
for(var _0x2be7d9=_0x2bf87f[_0x573215][_0xae2347],_0x2a6abf=0x0;
_0x2a6abf<_0x2be7d9['length'];
_0x2a6abf++)_0x72675c['touches'](_0x2be7d9[_0x2a6abf])&&!_0x5d9ef0[_0x2be7d9[_0x2a6abf]['id']]&&(_0x5d9ef0[_0x2be7d9[_0x2a6abf]['id']]=!0x0,ig['Entity']['checkPair'](_0x72675c,_0x2be7d9[_0x2a6abf]));
_0x2be7d9['push'](_0x72675c);

}else _0x2bf87f[_0x573215][_0xae2347]=[_0x72675c];

}else _0x2bf87f[_0x573215]={

},_0x2bf87f[_0x573215][_0xae2347]=[_0x72675c];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x19a3af,_0xa2da2d){
return _0x19a3af['zIndex']-_0xa2da2d['zIndex'];

},'POS_X':function(_0x20c35b,_0x183aa8){
return _0x20c35b['pos']['x']+_0x20c35b['size']['x']-(_0x183aa8['pos']['x']+_0x183aa8['size']['x']);

},'POS_Y':function(_0x23ad9e,_0x4267ba){
return _0x23ad9e['pos']['y']+_0x23ad9e['size']['y']-(_0x4267ba['pos']['y']+_0x4267ba['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0xc6fb82,_0x2a2143){
_0x2a2143['imageSmoothingEnabled']=_0x2a2143['msImageSmoothingEnabled']=_0x2a2143['mozImageSmoothingEnabled']=_0x2a2143['oImageSmoothingEnabled']=!0x1,_0xc6fb82['style']['imageRendering']='-moz-crisp-edges',_0xc6fb82['style']['imageRendering']='-o-crisp-edges',_0xc6fb82['style']['imageRendering']='-webkit-optimize-contrast',_0xc6fb82['style']['imageRendering']='crisp-edges',_0xc6fb82['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xaefc92,_0x36de94){
_0x36de94['imageSmoothingEnabled']=_0x36de94['msImageSmoothingEnabled']=_0x36de94['mozImageSmoothingEnabled']=_0x36de94['oImageSmoothingEnabled']=!0x0,_0xaefc92['style']['imageRendering']='',_0xaefc92['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['defines'](function(){
var _0x402cce=!0x1;
try{
_0x402cce=window['self']!==window['top'],!0x1===_0x402cce&&(_0x402cce=0x0<window['frames']['length']);

}catch(_0x2e33a2){
_0x402cce=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x29b9ab){
var _0xbea20d=_0x29b9ab['target']['tagName'];
if(!('INPUT'==_0xbea20d||'TEXTAREA'==_0xbea20d)){
if(_0xbea20d='keydown'==_0x29b9ab['type']?_0x29b9ab['keyCode']:0x2==_0x29b9ab['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x402cce&&0x0>_0xbea20d&&window['focus'](),('touchstart'==_0x29b9ab['type']||'mousedown'==_0x29b9ab['type'])&&this['mousemove'](_0x29b9ab),_0xbea20d=this['bindings'][_0xbea20d])this['actions'][_0xbea20d]=!0x0,this['locks'][_0xbea20d]||(this['presses'][_0xbea20d]=!0x0,this['locks'][_0xbea20d]=!0x0),_0x29b9ab['stopPropagation'](),_0x29b9ab['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x46ee93){
this['parent'](_0x46ee93);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2e7edb){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x528074){
this['parent'](_0x528074);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x20c24c){

}
},'clearState':function(_0x2e7d54){
this['actions'][_0x2e7d54]=!0x1;

},'clearAllState':function(){
for(var _0x56489c in this['actions'])this['clearState'](_0x56489c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'version':'1.1.2','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x288f87,_0x530761,_0x5159e6,_0x54caa9){
if(this['JQUERYAVAILABLE'])_0x288f87['on'](_0x530761,_0x5159e6);
else _0x288f87['addEventListener'](_0x530761,_0x5159e6,_0x54caa9);

},'create':function(_0x3a14cd){
return this['JQUERYAVAILABLE']?$('<'+_0x3a14cd+'>'):ig['$new'](_0x3a14cd);

},'getElementByClass':function(_0x258c91){
return this['JQUERYAVAILABLE']?$('.'+_0x258c91):document['getElementsByClassName'](_0x258c91);

},'getElementById':function(_0x35bd5b){
return this['JQUERYAVAILABLE']?0x0<$(_0x35bd5b)['length']?$(_0x35bd5b):null:ig['$'](_0x35bd5b);

},'appendChild':function(_0x1da605,_0x3594c9){
this['JQUERYAVAILABLE']?_0x1da605['append'](_0x3594c9):_0x1da605['appendChild'](_0x3594c9);

},'appendToBody':function(_0xa5dc2d){
this['JQUERYAVAILABLE']?$('body')['append'](_0xa5dc2d):document['body']['appendChild'](_0xa5dc2d);

},'appendToHead':function(_0x287f91){
this['JQUERYAVAILABLE']?$('head')['append'](_0x287f91):document['head']['appendChild'](_0x287f91);

},'removeChild':function(_0x23f6c6,_0x425318){
this['JQUERYAVAILABLE']?_0x23f6c6['remove'](_0x425318):_0x23f6c6['removeChild'](_0x425318);

},'removeFromBody':function(_0xea0d10){
this['JQUERYAVAILABLE']?$(_0xea0d10)['remove']():document['body']['removeChild'](_0xea0d10);

},'removeFromHead':function(_0x3f2609){
this['JQUERYAVAILABLE']?$(_0x3f2609)['remove']():document['head']['removeChild'](_0x3f2609);

},'text':function(_0x563136,_0xba28db){
this['JQUERYAVAILABLE']?_0x563136['text'](_0xba28db):_0x563136['innerText']=_0xba28db;

},'val':function(_0x7a0dc2,_0x407eeb){
this['JQUERYAVAILABLE']?_0x7a0dc2['val'](_0x407eeb):_0x7a0dc2['value']=_0x407eeb;

},'getVal':function(_0x3b5d27){
return this['JQUERYAVAILABLE']?_0x3b5d27['val']():_0x3b5d27['value'];

},'getAttr':function(_0x149491,_0x2d6bc0){
return this['JQUERYAVAILABLE']?_0x149491['attr'](_0x2d6bc0):_0x149491['getAttribute'](_0x2d6bc0);

},'getText':function(_0x5b7f2e){
return this['JQUERYAVAILABLE']?_0x5b7f2e['text']():_0x5b7f2e['innerText'];

},'html':function(_0xca18bc,_0x8586f6){
this['JQUERYAVAILABLE']?_0xca18bc['html'](_0x8586f6):_0xca18bc['innerHTML']=_0x8586f6;

},'resize':function(_0x36fb73,_0x44b67b,_0x43692f){
if(this['JQUERYAVAILABLE'])_0x36fb73['width'](_0x44b67b['toFixed'](0x2)),_0x36fb73['height'](_0x43692f['toFixed'](0x2));
else{
var _0x481af4=_0x36fb73['style']['visibility'];
_0x44b67b='width:'+_0x44b67b['toFixed'](0x2)+'px;
\x20height:'+_0x43692f['toFixed'](0x2)+'px;
',this['attr'](_0x36fb73,'style',_0x44b67b),_0x36fb73['style']['visibility']=_0x481af4;

}
},'resizeOffsetLeft':function(_0x43a412,_0x23df11,_0x2d4f7f,_0x354f4d){
if(this['JQUERYAVAILABLE'])_0x43a412['width'](_0x23df11['toFixed'](0x2)),_0x43a412['height'](_0x2d4f7f['toFixed'](0x2)),_0x43a412['css']('left',_0x354f4d);
else{
var _0xd37768=_0x43a412['style']['visibility'];
_0x23df11='width:'+_0x23df11['toFixed'](0x2)+'px;
\x20height:'+_0x2d4f7f['toFixed'](0x2)+'px;
\x20left:\x20'+_0x354f4d['toFixed'](0x2)+'px;
',this['attr'](_0x43a412,'style',_0x23df11),_0x43a412['style']['visibility']=_0xd37768;

}
},'resizeOffset':function(_0x469153,_0x50fd9a,_0x71372,_0x5f50c8,_0x5a1a34){
if(this['JQUERYAVAILABLE'])_0x469153['width'](_0x50fd9a['toFixed'](0x2)),_0x469153['height'](_0x71372['toFixed'](0x2)),_0x469153['css']('left',_0x5f50c8),_0x469153['css']('top',_0x5a1a34);
else{
var _0x10f46c=_0x469153['style']['visibility'];
_0x50fd9a='width:'+_0x50fd9a['toFixed'](0x2)+'px;
\x20height:'+_0x71372['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5f50c8['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5a1a34['toFixed'](0x2)+'px;
',this['attr'](_0x469153,'style',_0x50fd9a),_0x469153['style']['visibility']=_0x10f46c;

}
},'css':function(_0x71920,_0x129a1d){
if(this['JQUERYAVAILABLE'])_0x71920['css'](_0x129a1d);
else{
var _0x304c63='',_0x5bc97d;
for(_0x5bc97d in _0x129a1d)_0x304c63+=_0x5bc97d+':'+_0x129a1d[_0x5bc97d]+';
';
this['attr'](_0x71920,'style',_0x304c63);

}
},'getOffsets':function(_0xb3cedc){
return this['JQUERYAVAILABLE']?(_0xb3cedc=_0xb3cedc['offset'](),{
'left':_0xb3cedc['left'],'top':_0xb3cedc['top']
}):{
'left':_0xb3cedc['offsetLeft'],'top':_0xb3cedc['offsetTop']
};

},'attr':function(_0xf27735,_0x1ff1ed,_0x26d2b5){
if('undefined'===typeof _0x26d2b5)return this['JQUERYAVAILABLE']?_0xf27735['attr'](_0x1ff1ed):_0xf27735['getAttribute'](_0x1ff1ed);
this['JQUERYAVAILABLE']?_0xf27735['attr'](_0x1ff1ed,_0x26d2b5):_0xf27735['setAttribute'](_0x1ff1ed,_0x26d2b5);

},'show':function(_0x557d20){
_0x557d20&&'undefined'!==typeof _0x557d20&&(this['JQUERYAVAILABLE']?(_0x557d20['show'](),_0x557d20['css']('visibility','visible')):_0x557d20&&(_0x557d20['style']?_0x557d20['style']['visibility']='visible':_0x557d20[0x0]&&(_0x557d20[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4a5c1d){
_0x4a5c1d&&'undefined'!==typeof _0x4a5c1d&&(this['JQUERYAVAILABLE']?(_0x4a5c1d['hide'](),_0x4a5c1d['css']('visibility','hidden')):_0x4a5c1d&&(_0x4a5c1d['style']?_0x4a5c1d['style']['visibility']='hidden':_0x4a5c1d[0x0]&&(_0x4a5c1d[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x4b59ef){
for(var _0x11ca27=window['location']['search']['substring'](0x1)['split']('&'),_0x570047=0x0;
_0x570047<_0x11ca27['length'];
_0x570047++){
var _0x34dd5f=_0x11ca27[_0x570047]['match'](/([^=]+?)=(.+)/);
if(_0x34dd5f&&decodeURIComponent(_0x34dd5f[0x1])==_0x4b59ef)return decodeURIComponent(_0x34dd5f[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x5623f4=this['getQueryVariable']('device');
if(_0x5623f4)switch(_0x5623f4){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x57c57b=this['getQueryVariable']('force-rotate');
if(_0x57c57b)switch(_0x57c57b){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x5d992c,_0x5bb5de){
this['JQUERYAVAILABLE']?_0x5d992c['css']('zIndex',_0x5bb5de):_0x5d992c&&(_0x5d992c['style']?_0x5d992c['style']['zIndex']=_0x5bb5de:_0x5d992c[0x0]&&(_0x5d992c[0x0]['style']['zIndex']=_0x5bb5de));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5d98ac,_0x9aa079){
this['x']=_0x5d98ac||0x0,this['y']=_0x9aa079||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x148dd4){
return typeof _0x148dd4===this['valType']&&(this['y']=_0x148dd4),this['y'];

},'col':function(_0x25ac94){
return typeof _0x25ac94===this['valType']&&(this['x']=_0x25ac94),this['x'];

},'add':function(_0x35512e){
return _0x35512e instanceof Vector2?(this['x']+=_0x35512e['x'],this['y']+=_0x35512e['y']):(this['x']+=_0x35512e,this['y']+=_0x35512e),this;

},'sub':function(_0x55b596){
return _0x55b596 instanceof Vector2?(this['x']-=_0x55b596['x'],this['y']-=_0x55b596['y']):(this['x']-=_0x55b596,this['y']-=_0x55b596),this;

},'mul':function(_0x175fb3){
return _0x175fb3 instanceof Vector2?(this['x']*=_0x175fb3['x'],this['y']*=_0x175fb3['y']):(this['x']*=_0x175fb3,this['y']*=_0x175fb3),this;

},'div':function(_0x4354fb){
return _0x4354fb instanceof Vector2?(0x0!=_0x4354fb['x']&&(this['x']/=_0x4354fb['x']),0x0!=_0x4354fb['y']&&(this['y']/=_0x4354fb['y'])):0x0!=_0x4354fb&&(this['x']/=_0x4354fb,this['y']/=_0x4354fb),this;

},'equals':function(_0x1ea954){
return this['x']==_0x1ea954['x']&&this['y']==_0x1ea954['y'];

},'dot':function(_0x3b4290){
return this['x']*_0x3b4290['x']+this['y']*_0x3b4290['y'];

},'cross':function(_0x482d12){
return this['x']*_0x482d12['y']-this['y']*_0x482d12['x'];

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

},'angleTo':function(_0xf114e6){
return Math['acos'](this['dot'](_0xf114e6)/(this['length']()*_0xf114e6['length']()));

},'toArray':function(_0x8d0b67){
return[this['x'],this['y']]['slice'](0x0,_0x8d0b67||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xe52669,_0x586050){
return this['x']=_0xe52669,this['y']=_0x586050,this;

},'unit':function(){
var _0x4ae678=this['length']();
if(0x0<_0x4ae678)return new Vector2(this['x']/_0x4ae678,this['y']/_0x4ae678);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x19e2fa=this['x'];
return this['x']=-this['y'],this['y']=_0x19e2fa,this;

},'turnLeft':function(){
var _0x5bd1d6=this['x'];
return this['x']=this['y'],this['y']=-_0x5bd1d6,this;

},'rotate':function(_0x13723b){
var _0x5f1e3d=this['clone']();
return this['x']=_0x5f1e3d['x']*Math['cos'](_0x13723b)-_0x5f1e3d['y']*Math['sin'](_0x13723b),this['y']=_0x5f1e3d['x']*Math['sin'](_0x13723b)+_0x5f1e3d['y']*Math['cos'](_0x13723b),this;

}
},Vector2['negative']=function(_0x463ade){
return new Vector2(-_0x463ade['x'],-_0x463ade['y']);

},Vector2['add']=function(_0x53c333,_0x5340c7){
return _0x5340c7 instanceof Vector2?new Vector2(_0x53c333['x']+_0x5340c7['x'],_0x53c333['y']+_0x5340c7['y']):new Vector2(_0x53c333['x']+v,_0x53c333['y']+v);

},Vector2['subtract']=function(_0x4dc6ab,_0x13690e){
return _0x13690e instanceof Vector2?new Vector2(_0x4dc6ab['x']-_0x13690e['x'],_0x4dc6ab['y']-_0x13690e['y']):new Vector2(_0x4dc6ab['x']-v,_0x4dc6ab['y']-v);

},Vector2['multiply']=function(_0x34c857,_0x14dbec){
return _0x14dbec instanceof Vector2?new Vector2(_0x34c857['x']*_0x14dbec['x'],_0x34c857['y']*_0x14dbec['y']):new Vector2(_0x34c857['x']*v,_0x34c857['y']*v);

},Vector2['divide']=function(_0x153be8,_0x337d52){
return _0x337d52 instanceof Vector2?new Vector2(_0x153be8['x']/_0x337d52['x'],_0x153be8['y']/_0x337d52['y']):new Vector2(_0x153be8['x']/v,_0x153be8['y']/v);

},Vector2['equals']=function(_0x3e41a3,_0x2ee407){
return _0x3e41a3['x']==_0x2ee407['x']&&_0x3e41a3['y']==_0x2ee407['y'];

},Vector2['dot']=function(_0x147078,_0x13de8b){
return _0x147078['x']*_0x13de8b['x']+_0x147078['y']*_0x13de8b['y'];

},Vector2['cross']=function(_0x5b4e6e,_0x3fb5f5){
return _0x5b4e6e['x']*_0x3fb5f5['y']-_0x5b4e6e['y']*_0x3fb5f5['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x780,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x780,0x438)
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
},'init':function(_0x5d4d16){
this['domHandler']=_0x5d4d16;
if('undefined'===typeof _0x5d4d16)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1fb1d4=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1fb1d4['x'],this['mobile']['actualSize']['y']/_0x1fb1d4['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4c6cf0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4c6cf0=_0x4c6cf0['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x1fb1d4['x']*_0x4c6cf0,this['mobile']['actualSize']['y']=_0x1fb1d4['y']*_0x4c6cf0,this['scaleRatioMultiplier']['x']=_0x4c6cf0,this['scaleRatioMultiplier']['y']=_0x4c6cf0;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1fb1d4=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1fb1d4['x'],this['desktop']['actualSize']['y']/_0x1fb1d4['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4c6cf0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4c6cf0=_0x4c6cf0['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1fb1d4['x']*_0x4c6cf0,this['desktop']['actualSize']['y']=_0x1fb1d4['y']*_0x4c6cf0,this['scaleRatioMultiplier']['x']=_0x4c6cf0,this['scaleRatioMultiplier']['y']=_0x4c6cf0);

},'resizeLayers':function(){
for(var _0x182f4d=0x0;
_0x182f4d<this['coreDivsToResize']['length'];
_0x182f4d++){
var _0x167fe8=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x182f4d]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x3db176=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x5bb9b4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x3db176&&(_0x3db176=0x0),0x0>_0x5bb9b4&&(_0x5bb9b4=0x0),ig['domHandler']['resizeOffset'](_0x167fe8,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x3db176,_0x5bb9b4);
var _0x1ca477=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x167fe8,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1ca477=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x3db176=Math['min'](_0x1ca477['x'],_0x1ca477['y']),_0x1ca477=this['mobile']['actualResolution']['y']*_0x3db176,_0x359359=this['mobile']['actualResolution']['x']*_0x3db176,_0x3db176=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1ca477/0x2),_0x5bb9b4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x359359/0x2);
0x0>_0x3db176&&(_0x3db176=0x0),0x0>_0x5bb9b4&&(_0x5bb9b4=0x0),ig['domHandler']['resizeOffset'](_0x167fe8,Math['floor'](_0x1ca477),Math['floor'](_0x359359),_0x3db176,_0x5bb9b4);

}
}
}else ig['domHandler']['resize'](_0x167fe8,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x167fe8,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x3db176=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5bb9b4=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x3db176&&(_0x3db176=0x0),0x0>_0x5bb9b4&&(_0x5bb9b4=0x0),ig['domHandler']['resizeOffset'](_0x167fe8,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3db176,_0x5bb9b4));

}for(var _0x29d6fd in this['adsToResize'])_0x182f4d=ig['domHandler']['getElementById']('#'+_0x29d6fd),_0x167fe8=ig['domHandler']['getElementById']('#'+_0x29d6fd+'-Box'),_0x1ca477=(window['innerWidth']-this['adsToResize'][_0x29d6fd]['box-width'])/0x2+'px',_0x3db176=(window['innerHeight']-this['adsToResize'][_0x29d6fd]['box-height'])/0x2+'px',_0x182f4d&&ig['domHandler']['css'](_0x182f4d,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x167fe8&&ig['domHandler']['css'](_0x167fe8,{
'left':_0x1ca477,'top':_0x3db176
});
_0x182f4d=ig['domHandler']['getElementById']('#canvas'),_0x167fe8=ig['domHandler']['getOffsets'](_0x182f4d),_0x182f4d=_0x167fe8['left'],_0x167fe8=_0x167fe8['top'],_0x1ca477=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x29d6fd in this['dynamicClickableEntityDivs']){
_0x3db176=ig['domHandler']['getElementById']('#'+_0x29d6fd);
if(ig['ua']['mobile']){
var _0x359359=this['dynamicClickableEntityDivs'][_0x29d6fd]['entity_pos_x'],_0xbc2f3a=this['dynamicClickableEntityDivs'][_0x29d6fd]['entity_pos_y'],_0x2188fd=this['dynamicClickableEntityDivs'][_0x29d6fd]['width'],_0x5bb9b4=this['dynamicClickableEntityDivs'][_0x29d6fd]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x359359=Math['floor'](_0x182f4d+_0x359359*this['scaleRatioMultiplier']['x'])+'px',_0xbc2f3a=Math['floor'](_0x167fe8+_0xbc2f3a*this['scaleRatioMultiplier']['y'])+'px',_0x2188fd=Math['floor'](_0x2188fd*this['scaleRatioMultiplier']['x'])+'px',_0x5bb9b4=Math['floor'](_0x5bb9b4*this['scaleRatioMultiplier']['y'])+'px'):(_0x359359=Math['floor'](_0x359359*this['sizeRatio']['x'])+'px',_0xbc2f3a=Math['floor'](_0xbc2f3a*this['sizeRatio']['y'])+'px',_0x2188fd=Math['floor'](_0x2188fd*this['sizeRatio']['x'])+'px',_0x5bb9b4=Math['floor'](_0x5bb9b4*this['sizeRatio']['y'])+'px');

}else _0x359359=this['dynamicClickableEntityDivs'][_0x29d6fd]['entity_pos_x'],_0xbc2f3a=this['dynamicClickableEntityDivs'][_0x29d6fd]['entity_pos_y'],_0x2188fd=this['dynamicClickableEntityDivs'][_0x29d6fd]['width'],_0x5bb9b4=this['dynamicClickableEntityDivs'][_0x29d6fd]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x359359=Math['floor'](_0x359359*this['sizeRatio']['x'])+'px',_0xbc2f3a=Math['floor'](_0xbc2f3a*this['sizeRatio']['y'])+'px',_0x2188fd=Math['floor'](_0x2188fd*this['sizeRatio']['x'])+'px',_0x5bb9b4=Math['floor'](_0x5bb9b4*this['sizeRatio']['y'])+'px'):(_0x359359=Math['floor'](_0x182f4d+_0x359359*this['scaleRatioMultiplier']['x'])+'px',_0xbc2f3a=Math['floor'](_0x167fe8+_0xbc2f3a*this['scaleRatioMultiplier']['y'])+'px',_0x2188fd=Math['floor'](_0x2188fd*this['scaleRatioMultiplier']['x'])+'px',_0x5bb9b4=Math['floor'](_0x5bb9b4*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x3db176,{
'float':'left','position':'absolute','left':_0x359359,'top':_0xbc2f3a,'width':_0x2188fd,'height':_0x5bb9b4,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x29d6fd]['font-size']&&ig['domHandler']['css'](_0x3db176,{
'font-size':this['dynamicClickableEntityDivs'][_0x29d6fd]['font-size']*_0x1ca477+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2e8952=!0x1,_0x2e8952=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x53ba2f=this['domHandler']['getElementById']('#orientate'),_0x983f1=this['domHandler']['getElementById']('#game');
_0x2e8952?(this['domHandler']['show'](_0x53ba2f),this['domHandler']['hide'](_0x983f1)):(this['domHandler']['show'](_0x983f1),this['domHandler']['hide'](_0x53ba2f));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0xed3304 in this['adsToResize']){
var _0x5f45c0=ig['domHandler']['getElementById']('#'+_0xed3304),_0xf7d4db=ig['domHandler']['getElementById']('#'+_0xed3304+'-Box'),_0x4c91ec=(window['innerWidth']-this['adsToResize'][_0xed3304]['box-width'])/0x2+'px',_0x13ad3b=(window['innerHeight']-this['adsToResize'][_0xed3304]['box-height'])/0x2+'px';
_0x5f45c0&&ig['domHandler']['css'](_0x5f45c0,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xf7d4db&&ig['domHandler']['css'](_0xf7d4db,{
'left':_0x4c91ec,'top':_0x13ad3b
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x1af706){
return _0x1af706['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x3460ef){
return _0x3460ef['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x3441b6){
return _0x3441b6['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x12215e){
window['scrollTo'](0x0,0x1),_0x12215e['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x41df80=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x251a21='ontouchstart'in document['documentElement'];
if(_0x41df80&&_0x251a21){
var _0x399c1f=_0x41df80=!0x1,_0x35b565=0x0,_0xc6c358=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x41df80=!0x0);

}catch(_0x33d016){

}try{
if(_0x41df80)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xe8809c){

}_0x41df80=document['head']||document['body'],_0x251a21=document['createElement']('style'),_0x251a21['type']='text/css',_0x251a21['styleSheet']?_0x251a21['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x251a21['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x41df80['appendChild'](_0x251a21);
try{
addEventListener('test',null,{
get 'passive'(){
_0x399c1f=!0x0;

}
});

}catch(_0x309f2b){

}document['addEventListener']('touchstart',function(_0x4bf03a){
0x1===_0x4bf03a['touches']['length']&&(_0x35b565=_0x4bf03a['touches'][0x0]['clientY'],_0xc6c358=0x0===window['pageYOffset']);

},!!_0x399c1f&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x4694ff){
var _0x34a372;
if(_0x34a372=_0xc6c358){
_0xc6c358=!0x1,_0x34a372=_0x4694ff['touches'][0x0]['clientY'];
var _0x4e382b=_0x34a372-_0x35b565;
_0x34a372=(_0x35b565=_0x34a372,0x0<_0x4e382b);

}if(_0x34a372)return _0x4694ff['preventDefault']();

},!!_0x399c1f&&{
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
},'run':function(_0x16015a,_0x110da6){
if(this['apiAvailable'][_0x16015a])this['apiAvailable'][_0x16015a](_0x110da6);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4f7143){
this['debug']&&console['log']('play\x20sound\x20',_0x4f7143);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1cfc9d){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x1cfc9d?this['stayMuteFlag']=!0x0:_0x1cfc9d&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x15fb2d){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x15fb2d?this['stayMuteFlag']=!0x1:_0x15fb2d&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1d1c5f,_0x2fb388){
this['parent'](_0x1d1c5f,_0x2fb388);
for(var _0xdb631d in _0x1d1c5f)this['soundList'][_0xdb631d]=_0xdb631d,ig['music']['add'](_0x1d1c5f[_0xdb631d]['path']+'.*',_0xdb631d);
_0x2fb388&&_0x2fb388['loop']&&(ig['music']['loop']=_0x2fb388['loop']);

},'play':function(_0x3a2b56){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x3a2b56?ig['music']['play'](_0x3a2b56):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0xc4fe92){
console['log']('impactmusic:',_0xc4fe92),ig['music']['volume']=0x0>_0xc4fe92?0x0:isNaN(_0xc4fe92)?0x1:0x1<_0xc4fe92?0x1:_0xc4fe92;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4da681){
this['parent'](_0x4da681),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x9d6afa){
this['parent'](_0x9d6afa),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x32a853,_0x53c9b7){
this['parent'](_0x32a853,_0x53c9b7);
for(var _0x58a6d1 in _0x32a853){
var _0x1dd50a=new ig['Sound'](_0x32a853[_0x58a6d1]['path']+'.*');
this['soundList'][_0x58a6d1]=_0x1dd50a;

}
},'play':function(_0x25f98c){
this['stayMuteFlag']||('object'===typeof _0x25f98c?(console['log'](_0x25f98c+'\x20exists'),_0x25f98c['play']()):'string'===typeof _0x25f98c&&this['soundList'][_0x25f98c]['play']());

},'stop':function(_0x9b44aa){
this['parent'](_0x9b44aa),_0x9b44aa['stop']();

},'volume':function(_0x401af3){
ig['soundManager']['volume']=0x0>_0x401af3?0x0:isNaN(_0x401af3)?0x1:0x1<_0x401af3?0x1:_0x401af3;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x448daa){
this['parent'](_0x448daa),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x509eea){
this['parent'](_0x509eea),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x549a64,_0x2b2f99){
this['parent'](_0x549a64,_0x2b2f99);
for(var _0x38de3f in _0x549a64){
var _0x511d4b=_0x549a64[_0x38de3f]['path'],_0x511d4b=new Howl({
'src':[_0x511d4b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x511d4b+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x38de3f]=_0x511d4b;

}
},'play':function(_0x28aa71){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x28aa71?_0x28aa71['play']():'string'===typeof _0x28aa71&&this['soundList'][_0x28aa71]['play']());

},'stop':function(_0x407a55){
this['parent'](_0x407a55),'object'===typeof _0x407a55?_0x407a55['stop']():'string'===typeof _0x407a55&&this['soundList'][_0x407a55]['stop']();

},'volume':function(_0x1dbb54){
for(var _0x245623 in this['soundList']){
if(0x0>_0x1dbb54){
this['soundList'][_0x245623]['volume'](0x0);
break;

}isNaN(_0x1dbb54)?this['soundList'][_0x245623]['volume'](0x1):0x1<_0x1dbb54?this['soundList'][_0x245623]['volume'](0x1):this['soundList'][_0x245623]['volume'](_0x1dbb54);

}
},'getVolume':function(){
for(var _0x9c1de8 in this['soundList'])return this['soundList'][_0x9c1de8]['volume']();

},'mute':function(_0x344aba){
this['parent'](_0x344aba),Howler['mute'](!0x0);

},'unmute':function(_0x129a79){
this['parent'](_0x129a79),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3c5233,_0x44bd89){
this['parent'](_0x3c5233,_0x44bd89);
for(var _0x460e35 in _0x3c5233){
var _0x5d598b=_0x3c5233[_0x460e35]['path'],_0x5d598b=new Howl({
'src':[_0x5d598b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5d598b+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x460e35]=_0x5d598b;

}
},'play':function(_0x361579){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x361579)this['bgmPlaying']=!0x0,_0x361579['play']();
else{
if('string'===typeof _0x361579)this['bgmPlaying']=!0x0,this['soundList'][_0x361579]['play']();
else for(var _0x2baccb in this['soundList']){
this['soundList'][_0x2baccb]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x20d8f3){
this['parent'](_0x20d8f3);
if(this['bgmPlaying']){
for(var _0x508c4b in this['soundList'])this['soundList'][_0x508c4b]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x4d90f9){
console['log']('howler',_0x4d90f9);
for(var _0x514235 in this['soundList']){
if(0x0>_0x4d90f9){
this['soundList'][_0x514235]['volume'](0x0);
break;

}isNaN(_0x4d90f9)?this['soundList'][_0x514235]['volume'](0x1):0x1<_0x4d90f9?this['soundList'][_0x514235]['volume'](0x1):this['soundList'][_0x514235]['volume'](_0x4d90f9);

}
},'getVolume':function(){
for(var _0xa0ba34 in this['soundList'])return this['soundList'][_0xa0ba34]['volume']();

},'mute':function(_0x494321){
this['parent'](_0x494321),Howler['mute'](!0x0);

},'unmute':function(_0x157bae){
this['parent'](_0x157bae),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3049b7,_0x75a165){
this['parent'](_0x3049b7,_0x75a165);
for(var _0x29d0a3 in _0x3049b7){
this['soundList'][_0x29d0a3]=_0x29d0a3;
var _0x5b70cf=_0x3049b7[_0x29d0a3]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5b70cf+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5b70cf+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3049b7[_0x29d0a3]['startMp3'],'end':_0x3049b7[_0x29d0a3]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x447112){
console['log']('jukebox:',_0x447112),0x0>=_0x447112?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x447112)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x447112?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x447112);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x366c3a){
this['parent'](_0x366c3a),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x338294){
this['parent'](_0x338294),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x49ed22){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x24a0d5){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2c97ae){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x49ed22));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x49ed22,this['initWebAudio'](_0x49ed22));

},'initWebAudio':function(_0x256374){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2766f3='start',_0x3a77eb='stop',_0x1d8325=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1d8325['start']&&(_0x2766f3='noteOn'),this['webaudio']['compatibility']['start']=_0x2766f3,'function'!==typeof _0x1d8325['stop']&&(_0x3a77eb='noteOff'),this['webaudio']['compatibility']['stop']=_0x3a77eb;
for(var _0x479299 in _0x256374){
this['soundList'][_0x479299]=_0x479299;
var _0x3a77eb=_0x256374[_0x479299]['path'],_0x2766f3=_0x3a77eb+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2742f5=_0x3a77eb+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2742f5=_0x2766f3):(_0x3a77eb=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3a77eb['indexOf']('safari')&&-0x1>=_0x3a77eb['indexOf']('chrome')&&(_0x2742f5=_0x2766f3),_0x3a77eb['indexOf']('win64')&&(_0x2742f5=_0x2766f3));
var _0x2af06b=new XMLHttpRequest();
_0x2af06b['open']('GET',_0x2742f5,!0x0),_0x2af06b['responseType']='arraybuffer',_0x2af06b['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x2af06b['response'],function(_0x17f623){
this['webaudio']['buffer']=_0x17f623,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2742f5+'\x22.');

});

}['bind'](this),_0x2af06b['send']();
if(0x4==_0x2af06b['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5b7b22){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x256374));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x568bf3=function(){
var _0x18cf4a=webaudio['context'],_0x574e84=_0x18cf4a['createBuffer'](0x1,0x1,0x5622),_0x58d351=_0x18cf4a['createBufferSource']();
_0x58d351['buffer']=_0x574e84,_0x58d351['connect'](_0x18cf4a['destination']),'undefined'===typeof _0x58d351['start']?_0x58d351['noteOn'](0x0):_0x58d351['start'](0x0),setTimeout(function(){
(_0x58d351['playbackState']===_0x58d351['PLAYING_STATE']||_0x58d351['playbackState']===_0x58d351['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x568bf3,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x568bf3,!0x1);

}
},'initHTML5Audio':function(_0x4da2ef){
if(this['useHTML5Audio']&&this['audio']){
var _0x1a7c73=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x1a7c73['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x1a7c73['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1a7c73['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1a7c73['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1a7c73['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x1a7c73['canPlayType']('audio/x-m4a;
')||_0x1a7c73['canPlayType']('audio/m4a;
')||_0x1a7c73['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1a7c73['canPlayType']('audio/x-mp4;
')||_0x1a7c73['canPlayType']('audio/mp4;
')||_0x1a7c73['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1a7c73['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x41e3ce in _0x4da2ef){
this['soundList'][_0x41e3ce]=_0x41e3ce;
var _0x5112c9=_0x4da2ef[_0x41e3ce]['path'],_0x1a7c73=_0x5112c9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5112c9=_0x5112c9+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xe16d02=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xe16d02=_0x1a7c73:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xe16d02=_0x5112c9);
if(_0xe16d02){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xe16d02=_0x5112c9):(_0x4da2ef=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4da2ef['indexOf']('safari')&&-0x1>=_0x4da2ef['indexOf']('chrome')&&(_0xe16d02=_0x5112c9)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0xe16d02,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0xe16d02,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x213d8e=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x213d8e,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x213d8e,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x58c359,_0xb947a8){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0xb947a8&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x455293='start',_0x4c726e='stop',_0x748674=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x748674['start']&&(_0x455293='noteOn'),this['webaudio']['compatibility']['start']=_0x455293,'function'!==typeof _0x748674['stop']&&(_0x4c726e='noteOff'),this['webaudio']['compatibility']['stop']=_0x4c726e,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x350df0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x58c359||isNaN(_0x58c359))_0x58c359=0x0,this['pausedTime']&&(_0x58c359=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x58c359,this['webaudio']['buffer']['duration']-_0x58c359),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x58c359));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x58c359);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x3c8c53=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x58c359)&&(_0x58c359=0x0,this['pausedTime']&&(_0x58c359=this['pausedTime'])),_0x455293=this['_duration']-_0x58c359,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x48c2b8=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x48c2b8;

}this['play']();

}['bind'](this),0x3e8*_0x455293+this['playDelay']),0x4===_0x3c8c53['readyState']||!_0x3c8c53['readyState']&&navigator['isCocoonJS'])_0x3c8c53['readyState']=0x4,_0x3c8c53['currentTime']=_0x58c359,_0x3c8c53['muted']=this['muteFlag']||_0x3c8c53['muted'],_0x3c8c53['volume']=this['_volume'],setTimeout(function(){
_0x3c8c53['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x73103d=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3c8c53['removeEventListener']('canplaythrough',_0x73103d,!0x1));

}['bind'](this);
_0x3c8c53['addEventListener']('canplaythrough',_0x73103d,!0x1);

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
var _0x4e3a24=this['audio'];
0x4==_0x4e3a24['readyState']&&(this['pausedTime']=_0x4e3a24['currentTime'],_0x4e3a24['currentTime']=0x0,_0x4e3a24['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x5420dc){
if(isNaN(_0x5420dc)||null==_0x5420dc)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5420dc,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x5a0e18){
this['parent'](_0x5a0e18),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x2b0b7f){
this['parent'](_0x2b0b7f),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'shotgun':{
'path':'media/audio/shotgun'
},'shotgunReload':{
'path':'media/audio/shotgun-reload'
},'shotgunEmpty':{
'path':'media/audio/shotgun-empty'
},'btnClick':{
'path':'media/audio/shotgun-empty'
},'quack':{
'path':'media/audio/quack2'
},'duckDies':{
'path':'media/audio/duck-dies'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':6.024,'startMp3':0x0,'endMp3':6.024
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

},'muteSFX':function(_0x3f07e9){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3f07e9);

},'muteBGM':function(_0x3f65ff){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3f65ff);

},'unmuteSFX':function(_0x1e3901){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1e3901);

},'unmuteBGM':function(_0x487db8){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x487db8);

},'muteAll':function(_0x3552fc){
this['muteSFX'](_0x3552fc),this['muteBGM'](_0x3552fc);

},'unmuteAll':function(_0x485233){
this['unlockWebAudio'](),this['unmuteSFX'](_0x485233),this['unmuteBGM'](_0x485233);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0xa50222;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x136925=this['bgmPlayer']['jukeboxPlayer'];
if(_0x136925){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0xa50222=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3c379e=0.1;
ig['ua']['mobile']&&(_0x3c379e=0.115,ig['ua']['android']&&(_0x3c379e=0.45,_0xa50222&&(_0x3c379e=0.3))),_0x136925['settings']['spritemap']['music']&&(_0xa50222=_0x136925['settings']['spritemap']['music']['end']-_0x3c379e,_0x136925['getCurrentTime']()>=_0xa50222&&(_0xa50222=_0x136925['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x136925['play'](_0xa50222,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3c379e)):_0x136925['setCurrentTime'](_0xa50222)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0xa50222=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3c379e=0.1,ig['ua']['mobile']&&(_0x3c379e=0.115,ig['ua']['android']&&(_0x3c379e=0.45,_0xa50222&&(_0x3c379e=0.3))),_0x136925=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x136925=0.05),ig['music']['currentTrack']&&(_0xa50222=ig['music']['currentTrack']['duration']-_0x3c379e,ig['music']['currentTrack']['currentTime']>=_0xa50222&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x136925,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3c379e)):ig['music']['currentTrack']['currentTime']=_0x136925)));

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
var _0xe74482=null;
return this['browserPrefixes']['forEach'](function(_0x4f332b){
if(this['getHiddenPropertyName'](_0x4f332b)in document)return _0xe74482=_0x4f332b;

}['bind'](this)),_0xe74482;

},'getHiddenPropertyName':function(_0x429c62){
return _0x429c62?_0x429c62+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1668a8){
return(_0x1668a8?_0x1668a8:'')+'visibilitychange';

},'getVisibilityStateName':function(_0xa106c6){
return _0xa106c6?_0xa106c6+'VisibilityState':'visibilityState';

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

},'focus':function(_0x52b9d7){
window['focus']&&_0x52b9d7&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x5493ca){
if(!this['hasView']()||'pause'===_0x5493ca['type']||'pageHide'===_0x5493ca['type']||'blur'===_0x5493ca['type']||'focusout'===_0x5493ca['type']){
if('blur'===_0x5493ca['type']||'focusout'===_0x5493ca['type']){
var _0x52c408=_0x5493ca['path']||_0x5493ca['composedPath']&&_0x5493ca['composedPath']();
if(_0x52c408&&0x2<_0x52c408['length']||_0x5493ca['srcElement']&&('INPUT'===_0x5493ca['srcElement']['tagName']||'TEXTAREA'===_0x5493ca['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x5493ca);

}if('focus'===_0x5493ca['type']||'focusin'===_0x5493ca['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x5493ca);

},'startDelayedEventHandler':function(_0x2b9182){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x1c654d){
this['handleDelayedEvent'](_0x1c654d);

}['bind'](this,_0x2b9182),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2b9182):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x535dca){
this['handleDelayedEvent'](_0x535dca);

}['bind'](this,_0x2b9182),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2b9182):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x3aaa83){
this['handleDelayedEvent'](_0x3aaa83);

}['bind'](this,_0x2b9182),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2b9182);

},'onChange':function(_0x4984e7){
this['startDelayedEventHandler'](_0x4984e7);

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

},'isSet':function(_0x4cd306){
return null!==this['get'](_0x4cd306);

},'initUnset':function(_0x13defe,_0x354923){
null===this['get'](_0x13defe)&&this['set'](_0x13defe,_0x354923);

},'get':function(_0x39360e){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x39360e));

}catch(_0x3a6bd9){
return window['localStorage']['getItem'](_0x39360e);

}
},'getInt':function(_0x21e04f){
return~~this['get'](_0x21e04f);

},'getFloat':function(_0x5f38b7){
return parseFloat(this['get'](_0x5f38b7));

},'getBool':function(_0x325e08){
return!!this['get'](_0x325e08);

},'key':function(_0xaff75e){
return this['isCapable']()?window['localStorage']['key'](_0xaff75e):null;

},'set':function(_0x73e08,_0x101a08){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x73e08,JSON['stringify'](_0x101a08));

}catch(_0x3f9c58){
console['log'](_0x3f9c58);

}
},'setHighest':function(_0x4c599a,_0x4234b7){
_0x4234b7>this['getFloat'](_0x4c599a)&&this['set'](_0x4c599a,_0x4234b7);

},'remove':function(_0x1a1c85){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1a1c85);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x1a6135 in this['bindings']){
this[_0x1a6135]=_0x1a6135;
for(var _0x159d31=0x0;
_0x159d31<this['bindings'][_0x1a6135]['length'];
_0x159d31++)ig['input']['bind'](this['bindings'][_0x1a6135][_0x159d31],_0x1a6135);

}
},'getPos':function(){
if(ig['ua']['mobile']){
var _0xe115b=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x'],_0x4791c8=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'];
return new Vector2(_0xe115b/ ig['sizeHandler']['scaleRatioMultiplier']['x'],_0x4791c8/ ig['sizeHandler']['scaleRatioMultiplier']['y']);

}return _0xe115b=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x'],_0x4791c8=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'],new Vector2(_0xe115b,_0x4791c8);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x49f27c in this['bindings']){
this[_0x49f27c]=_0x49f27c;
for(var _0x141ea8=0x0;
_0x141ea8<this['bindings'][_0x49f27c]['length'];
_0x141ea8++)ig['input']['bind'](this['bindings'][_0x49f27c][_0x141ea8],_0x49f27c);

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
var _0x19a822=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x19a822&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x19a822;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x131351){
return'object'==typeof _0x131351?_0x131351['pressed']:0x1==_0x131351;

},'buttonDown':function(_0x4b7941){
if(_0x4b7941=this['bindings'][_0x4b7941])this['states'][_0x4b7941]=!0x0,this['downLocks'][_0x4b7941]||(this['presses'][_0x4b7941]=!0x0,this['downLocks'][_0x4b7941]=!0x0);

},'buttonUp':function(_0x2f7a0f){
if((_0x2f7a0f=this['bindings'][_0x2f7a0f])&&this['downLocks'][_0x2f7a0f]&&!this['upLocks'][_0x2f7a0f])this['states'][_0x2f7a0f]=!0x1,this['releases'][_0x2f7a0f]=!0x0,this['upLocks'][_0x2f7a0f]=!0x0;

},'clearPressed':function(){
for(var _0x112527 in this['releases'])this['states'][_0x112527]=!0x1,this['downLocks'][_0x112527]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x35faeb,_0x34b8aa){
this['bindings'][_0x35faeb]=_0x34b8aa;

},'unbind':function(_0x589ee4){
this['releases'][this['bindings'][_0x589ee4]]=!0x0,this['bindings'][_0x589ee4]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x510439){
return this['states'][_0x510439];

},'pressed':function(_0x2c4d1b){
return this['presses'][_0x2c4d1b];

},'released':function(_0x3491e5){
return this['releases'][_0x3491e5];

},'clamp':function(_0x195183,_0x3fc0e7,_0x55f725){
return _0x195183<_0x3fc0e7?_0x3fc0e7:_0x195183>_0x55f725?_0x55f725:_0x195183;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x5cb418 in this['bindings']){
for(var _0x384f88=!0x1,_0x324d01=0x0;
_0x324d01<this['list']['length'];
_0x324d01++){
var _0x224b2a=this['list'][_0x324d01];
if(_0x224b2a&&_0x224b2a['buttons']&&this['buttonPressed'](_0x224b2a['buttons'][_0x5cb418])){
_0x384f88=!0x0;
break;

}
}_0x384f88?this['buttonDown'](_0x5cb418):this['buttonUp'](_0x5cb418);

}for(_0x324d01=0x0;
_0x324d01<this['list']['length'];
_0x324d01++)if((_0x224b2a=this['list'][_0x324d01])&&_0x224b2a['axes']){
_0x5cb418=_0x224b2a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x384f88=_0x224b2a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4eadf9=_0x224b2a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x224b2a=_0x224b2a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x5cb418)?0x0:_0x5cb418,this['leftStick']['y']+=isNaN(_0x384f88)?0x0:_0x384f88,this['rightStick']['x']+=isNaN(_0x4eadf9)?0x0:_0x4eadf9,this['rightStick']['y']+=isNaN(_0x224b2a)?0x0:_0x224b2a;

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
for(var _0x64fcc8 in this['bindings'])for(var _0x5730ab=0x0;
_0x5730ab<this['bindings'][_0x64fcc8]['length'];
_0x5730ab++)ig['gamepadInput']['bind'](this['bindings'][_0x64fcc8][_0x5730ab],_0x64fcc8);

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
for(var _0x2abc9c=[],_0x5c8660=0x0;
_0x5c8660<ig['multitouchInput']['touches']['length'];
_0x5c8660++){
var _0x587521=ig['multitouchInput']['touches'][_0x5c8660];
_0x2abc9c['push']({
'x':_0x587521['x'],'y':_0x587521['y']
});

}return _0x2abc9c;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x731ec0){
if(ig['ua']['touchDevice']){
var _0x4fc733=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x35b290=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4fc733=ig['system']['scale']*(_0x4fc733/ ig['system']['realWidth']),_0x35b290=ig['system']['scale']*(_0x35b290/ ig['system']['realHeight']);
if(_0x731ec0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x731ec0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x32ebfc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x32ebfc=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1a75f7=0x0;
_0x1a75f7<_0x731ec0['touches']['length'];
_0x1a75f7++){
var _0x4ba87e=_0x731ec0['touches'][_0x1a75f7];
_0x4ba87e&&this['touches']['push']({
'x':(_0x4ba87e['clientX']-_0x32ebfc['left'])/_0x4fc733,'y':(_0x4ba87e['clientY']-_0x32ebfc['top'])/_0x35b290
});

}
}else this['windowMove'](_0x731ec0);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x18817a){

}
},'touchdown':function(_0x8d941d){
var _0x559981=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xd1ee1b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x559981=ig['system']['scale']*(_0x559981/ ig['system']['realWidth']),_0xd1ee1b=ig['system']['scale']*(_0xd1ee1b/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x8d941d);
else{
if(ig['ua']['touchDevice']&&_0x8d941d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x8d941d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x434083={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x434083=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x23ddfb=0x0;
_0x23ddfb<_0x8d941d['touches']['length'];
_0x23ddfb++){
var _0x1be4cd=_0x8d941d['touches'][_0x23ddfb];
_0x1be4cd&&this['touches']['push']({
'x':(_0x1be4cd['clientX']-_0x434083['left'])/_0x559981,'y':(_0x1be4cd['clientY']-_0x434083['top'])/_0xd1ee1b
});

}
}
}
},'touchup':function(_0x1a8cf5){
var _0x160023=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x160023=ig['system']['scale']*(_0x160023/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1a8cf5);
else{
this['lastEventUp']=_0x1a8cf5;
var _0x257b06={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x257b06=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1a8cf5=(_0x1a8cf5['changedTouches'][0x0]['clientX']-_0x257b06['left'])/_0x160023;
for(_0x160023=0x0;
_0x160023<this['touches']['length'];
_0x160023++)this['touches'][_0x160023]['x']>=_0x1a8cf5-0x28&&this['touches'][_0x160023]['x']<=_0x1a8cf5+0x28&&this['touches']['splice'](_0x160023,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xa929d9){

}
},'windowKeyDown':function(_0x590239){
var _0x7a9fa1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x290d39=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x7a9fa1=ig['system']['scale']*(_0x7a9fa1/ ig['system']['realWidth']),_0x290d39=ig['system']['scale']*(_0x290d39/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x402e28={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x402e28=ig['system']['canvas']['getBoundingClientRect']()),_0x590239=_0x590239['changedTouches']?_0x590239['changedTouches']:[_0x590239];
for(var _0x162800=0x0;
_0x162800<_0x590239['length'];
++_0x162800){
for(var _0x57ca29=_0x590239[_0x162800],_0xfac777='undefined'!=typeof _0x57ca29['identifier']?_0x57ca29['identifier']:'undefined'!=typeof _0x57ca29['pointerId']?_0x57ca29['pointerId']:0x1,_0x2eccb9=(_0x57ca29['clientX']-_0x402e28['left'])/_0x7a9fa1,_0x57ca29=(_0x57ca29['clientY']-_0x402e28['top'])/_0x290d39,_0x4540ca=0x0;
_0x4540ca<this['touches']['length'];
++_0x4540ca)this['touches'][_0x4540ca]['identifier']==_0xfac777&&this['touches']['splice'](_0x4540ca,0x1);
this['touches']['push']({
'x':_0x2eccb9,'y':_0x57ca29,'identifier':_0xfac777
});

}for(_0x7a9fa1=0x0;
_0x7a9fa1<this['touches']['length'];
_0x7a9fa1++);

}
},'windowKeyUp':function(_0x568c2a){
_0x568c2a='undefined'!=typeof _0x568c2a['identifier']?_0x568c2a['identifier']:'undefined'!=typeof _0x568c2a['pointerId']?_0x568c2a['pointerId']:0x1;
for(var _0x1f85b6=0x0;
_0x1f85b6<this['touches']['length'];
++_0x1f85b6)this['touches'][_0x1f85b6]['identifier']==_0x568c2a&&this['touches']['splice'](_0x1f85b6,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x29e6f1){

}
},'windowMove':function(_0x58bc7f){
var _0x295568=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3cb0fb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x295568=ig['system']['scale']*(_0x295568/ ig['system']['realWidth']),_0x3cb0fb=ig['system']['scale']*(_0x3cb0fb/ ig['system']['realHeight']),_0x408659={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x408659=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x590699='undefined'!=typeof _0x58bc7f['identifier']?_0x58bc7f['identifier']:'undefined'!=typeof _0x58bc7f['pointerId']?_0x58bc7f['pointerId']:0x1,_0x184e29=0x0;
_0x184e29<this['touches']['length'];
++_0x184e29)if(this['touches'][_0x184e29]['identifier']==_0x590699){
var _0x4839c3=(_0x58bc7f['clientY']-_0x408659['top'])/_0x3cb0fb;
this['touches'][_0x184e29]['x']=(_0x58bc7f['clientX']-_0x408659['left'])/_0x295568,this['touches'][_0x184e29]['y']=_0x4839c3;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x50c74d){

}
},'clear':function(){
for(var _0xecc562=0x0;
_0xecc562<this['released']['length'];
++_0xecc562)this['released'][_0xecc562]&&(this['released']['splice'](_0xecc562,0x1),_0xecc562--);

},'pollMultitouch':function(_0xc47cc){
!this['multitouchCapable']&&0x1<_0xc47cc&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x1d4fe6,_0x1536b0){
for(var _0x2c726d=0x0;
_0x2c726d<_0x1536b0['length'];
_0x2c726d++)for(var _0xeb9370=0x0;
_0xeb9370<_0x1d4fe6['length'];
_0xeb9370++)_0x1d4fe6[_0xeb9370]['identifier']===_0x1536b0[_0x2c726d]['identifier']&&(_0x1d4fe6['splice'](_0xeb9370,0x1),_0xeb9370--);

},'updateSizeProperties':function(){
var _0x38054f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x59289e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x38054f/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x59289e/ ig['system']['realHeight']);

},'upgrade':function(_0x516045,_0x27bfd5,_0x3df290){
var _0x29a5d7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x29a5d7=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3266ae=(_0x3df290['clientX']-_0x29a5d7['left'])/this['scaleX'],_0x29a5d7=(_0x3df290['clientY']-_0x29a5d7['top'])/this['scaleY'],_0x77060=0x0;
_0x77060<_0x516045['length'];
_0x77060++)if(void 0x0!==typeof _0x516045[_0x77060]['identifier']&&void 0x0!==typeof _0x3df290['identifier']&&_0x3df290['identifier']===_0x516045[_0x77060]['identifier']){
_0x516045['splice'](_0x77060,0x1),_0x27bfd5['push']({
'identifier':_0x3df290['identifier'],'x':_0x3266ae,'y':_0x29a5d7
});
break;

}
},'updateArray':function(_0x6ed4eb,_0x1cda15){
var _0xc5b82b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xc5b82b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3f4ab0=(_0x1cda15['clientX']-_0xc5b82b['left'])/this['scaleX'],_0xc5b82b=(_0x1cda15['clientY']-_0xc5b82b['top'])/this['scaleY'],_0x6ccca8=0x0;
_0x6ccca8<_0x6ed4eb['length'];
_0x6ccca8++)if(void 0x0!==typeof _0x6ed4eb[_0x6ccca8]['identifier']&&void 0x0!==typeof _0x1cda15['identifier']&&_0x1cda15['identifier']===_0x6ed4eb[_0x6ccca8]['identifier']){
_0x6ed4eb[_0x6ccca8]['x']=_0x3f4ab0,_0x6ed4eb[_0x6ccca8]['y']=_0xc5b82b;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x1e3ebe,_0x3783f9){
null===this['get'](_0x1e3ebe)&&this['set'](_0x1e3ebe,_0x3783f9);

},'set':function(_0x327dce,_0x3450d7){
this['tempData'][_0x327dce]=JSON['stringify'](_0x3450d7);

},'setHighest':function(_0x4df894,_0x6b8afe){
_0x6b8afe>this['getFloat'](_0x4df894)&&this['set'](_0x4df894,_0x6b8afe);

},'get':function(_0x46f95a){
return'undefined'==typeof this['tempData'][_0x46f95a]?null:JSON['parse'](this['tempData'][_0x46f95a]);

},'getInt':function(_0x27c61e){
return~~this['get'](_0x27c61e);

},'getFloat':function(_0x26f7da){
return parseFloat(this['get'](_0x26f7da));

},'getBool':function(_0x4042f6){
return!!this['get'](_0x4042f6);

},'isSet':function(_0x26b449){
return null!==this['get'](_0x26b449);

},'remove':function(_0x43c96c){
delete this['tempData'][_0x43c96c];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x36611e){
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

},'press':function(_0x2f2d5b){
return ig['input']['pressed'](_0x2f2d5b)||this['gamepad']&&this['gamepad']['press'](_0x2f2d5b)?!0x0:!0x1;

},'held':function(_0xffbdc2){
return ig['input']['state'](_0xffbdc2)||this['gamepad']&&this['gamepad']['state'](_0xffbdc2)?!0x0:!0x1;

},'release':function(_0x5a6e91){
return ig['input']['released'](_0x5a6e91)||this['gamepad']&&this['gamepad']['released'](_0x5a6e91)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1264db,_0x2998f3,_0x24050d,_0x503c85,_0x9b2106){
return _0x1264db['x']>_0x2998f3+_0x503c85||_0x1264db['x']<_0x2998f3||_0x1264db['y']>_0x24050d+_0x9b2106||_0x1264db['y']<_0x24050d?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x530a66){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0xe9dd49){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0xe9dd49);

},'storageGet':function(_0xb44ca0){
return!this['localStorageSupport']?null:this['storage']['get'](_0xb44ca0);

},'storageSet':function(_0x1c8a9d,_0x4b275f){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x1c8a9d,_0x4b275f);

},'assert':function(_0xbe2d9e,_0xe6234a,_0x20d8fb){
if(_0xe6234a!==_0x20d8fb)throw'actualValue:'+_0xe6234a+'\x20not\x20equal\x20to\x20testValue:'+_0x20d8fb+'\x20at\x20'+_0xbe2d9e;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x120338=this['storage']['get'](this['storageName']);
if(null===_0x120338||'undefined'===typeof _0x120338)_0x120338=this['initData']();
for(var _0x615230 in _0x120338)this['sessionData'][_0x615230]=_0x120338[_0x615230];
this['storage']['set'](this['storageName'],_0x120338);

},ig['Game']['prototype']['saveAll']=function(){
var _0x20044d=this['storage']['get'](this['storageName']),_0x23ea89;
for(_0x23ea89 in _0x20044d)_0x20044d[_0x23ea89]=this['sessionData'][_0x23ea89];
this['storage']['set'](this['storageName'],_0x20044d);

},ig['Game']['prototype']['load']=function(_0x16b9d7){
return this['storage']['get'](this['storageName'])[_0x16b9d7];

},ig['Game']['prototype']['save']=function(_0x8f1af1,_0x59b064){
var _0x57d389=this['storage']['get'](this['storageName']);
_0x57d389[_0x8f1af1]=_0x59b064,this['storage']['set'](this['storageName'],_0x57d389);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.jpg'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.jpg'),'progressBar1':new ig['Image']('media/graphics/game/loadingbar1.png'),'progressBar2':new ig['Image']('media/graphics/game/loadingbar2.png'),'logoImage':new ig['Image']('media/graphics/game/menu/title.png'),'customAnim':new ig['AnimationSheet']('media/graphics/game/loading-duck.png',0x10e,0x116),'init':function(_0x1356c1,_0x4a8ab1){
this['parent'](_0x1356c1,_0x4a8ab1),this['setupCustomAnimation'](),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.08,[0x0,0x1],!0x1);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'tapToStartDiv':function(_0x47b475){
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

}catch(_0x2db04a){
console['log'](_0x2db04a);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x47b475&&_0x47b475();

});

}
},'draw':function(){
ig['system']['context']['font']='1px\x20alternate-gothic-no2-bt',ig['system']['context']['fillText']('alternate-gothic-no2-bt',-0x64,-0x64),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
if(!(0.2>this['_drawStatus'])){
var _0x5077af=ig['system']['context'],_0x574f3d=ig['system']['scale'],_0x31347f=ig['system']['realWidth'],_0x597885=ig['system']['realHeight'],_0x462a62=0x0,_0x3629a6=0x0;
_0x5077af['save'](),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0),this['logoImage']['draw'](ig['system']['width']/0x2-this['logoImage']['width']/0x2,0x19),_0x462a62=_0x31347f/0x2-0.5*this['progressBar1']['width'],_0x3629a6=0.65*_0x597885,this['progressBar2']['draw'](_0x462a62,_0x3629a6*_0x574f3d,0x0,0x0,0x29c*this['_drawStatus'],0x1f),this['animate'](),this['customAnim']['draw'](_0x462a62+0x23-this['animWidth']+0x32+0x29c*this['_drawStatus'],_0x3629a6+0xa-0.52*this['animHeight']),_0x5077af['textAlign']='center',_0x5077af['fillStyle']=_0x5077af['strokeStyle']='#ffd685',_0x5077af['font']='25px\x20alternate-gothic-no2-bt',_0x5077af['restore'](),this['drawVersion']();

}
},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x5c0886=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x5c0886['save'](),_0x5c0886['textBaseline']='bottom',_0x5c0886['textAlign']='left',_0x5c0886['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x5c0886['fillStyle']=fillStyle||'#ffffff',_0x5c0886['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x5c0886['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x52e62a){
for(var _0x16b780=0x0;
_0x16b780<this['length'];
++_0x16b780)if(this[_0x16b780]===_0x52e62a)return _0x16b780;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x215de8=[],_0x17c609=0x0;
_0x17c609<this['tweens']['length'];
_0x17c609++)this['tweens'][_0x17c609]['update'](),this['tweens'][_0x17c609]['complete']||_0x215de8['push'](this['tweens'][_0x17c609]);
this['tweens']=_0x215de8;

}
},ig['Entity']['prototype']['tween']=function(_0x2fd45e,_0x2906e2,_0x4b6c22){
return _0x2fd45e=new ig['Tween'](this,_0x2fd45e,_0x2906e2,_0x4b6c22),this['tweens']['push'](_0x2fd45e),_0x2fd45e;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x311822=0x0;
_0x311822<this['tweens']['length'];
_0x311822++)this['tweens'][_0x311822]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x1f7ec8=0x0;
_0x1f7ec8<this['tweens']['length'];
_0x1f7ec8++)this['tweens'][_0x1f7ec8]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x367751){
for(var _0x433218=0x0;
_0x433218<this['tweens']['length'];
_0x433218++)this['tweens'][_0x433218]['stop'](_0x367751);

},ig['Tween']=function(_0x3a4e67,_0x1366fe,_0x522452,_0x1cb3b3){
var _0x321d72={

},_0xe5f688={

},_0x23a847={

},_0x278779=0x0,_0xbd568b=!0x1,_0x540813=!0x1,_0x4dbeb5=!0x1;
this['duration']=_0x522452,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x1cb3b3),this['loopNum']=this['loopCount'],this['chain']=function(_0x2bad0d){
_0x4dbeb5=_0x2bad0d;

},this['initEnd']=function(_0x151d7c,_0x291a74,_0x30199f){
if('object'!==typeof _0x291a74[_0x151d7c])_0x30199f[_0x151d7c]=_0x291a74[_0x151d7c];
else{
for(subprop in _0x291a74[_0x151d7c])_0x30199f[_0x151d7c]||(_0x30199f[_0x151d7c]={

}),this['initEnd'](subprop,_0x291a74[_0x151d7c],_0x30199f[_0x151d7c]);

}
},this['initStart']=function(_0x4dea0d,_0x382a18,_0x20530b,_0x145b38){
if('object'!==typeof _0x20530b[_0x4dea0d])'undefined'!==typeof _0x382a18[_0x4dea0d]&&(_0x145b38[_0x4dea0d]=_0x20530b[_0x4dea0d]);
else{
for(subprop in _0x20530b[_0x4dea0d])_0x145b38[_0x4dea0d]||(_0x145b38[_0x4dea0d]={

}),'undefined'!==typeof _0x382a18[_0x4dea0d]&&this['initStart'](subprop,_0x382a18[_0x4dea0d],_0x20530b[_0x4dea0d],_0x145b38[_0x4dea0d]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x278779=0x0,-0x1==_0x3a4e67['tweens']['indexOf'](this)&&_0x3a4e67['tweens']['push'](this),_0x540813=!0x0,_0xbd568b=new ig['Timer']();
for(var _0x559a57 in _0x1366fe)this['initEnd'](_0x559a57,_0x1366fe,_0xe5f688);
for(_0x559a57 in _0xe5f688)this['initStart'](_0x559a57,_0xe5f688,_0x3a4e67,_0x321d72),this['initDelta'](_0x559a57,_0x23a847,_0x3a4e67,_0xe5f688);

},this['initDelta']=function(_0x186a6d,_0x59dbdf,_0x202fe3,_0x39351f){
if('object'!==typeof _0x39351f[_0x186a6d])_0x59dbdf[_0x186a6d]=_0x39351f[_0x186a6d]-_0x202fe3[_0x186a6d];
else{
for(subprop in _0x39351f[_0x186a6d])_0x59dbdf[_0x186a6d]||(_0x59dbdf[_0x186a6d]={

}),this['initDelta'](subprop,_0x59dbdf[_0x186a6d],_0x202fe3[_0x186a6d],_0x39351f[_0x186a6d]);

}
},this['propUpdate']=function(_0x2d4d33,_0xafd3ae,_0x298453,_0x29e1e8,_0x1be8fc){
if('object'!==typeof _0x298453[_0x2d4d33])_0xafd3ae[_0x2d4d33]='undefined'!=typeof _0x298453[_0x2d4d33]?_0x298453[_0x2d4d33]+_0x29e1e8[_0x2d4d33]*_0x1be8fc:_0xafd3ae[_0x2d4d33];
else{
for(subprop in _0x298453[_0x2d4d33])this['propUpdate'](subprop,_0xafd3ae[_0x2d4d33],_0x298453[_0x2d4d33],_0x29e1e8[_0x2d4d33],_0x1be8fc);

}
},this['propSet']=function(_0x2ae0f0,_0x54eea1,_0x1363fa){
if('object'!==typeof _0x54eea1[_0x2ae0f0])_0x1363fa[_0x2ae0f0]=_0x54eea1[_0x2ae0f0];
else{
for(subprop in _0x54eea1[_0x2ae0f0])_0x1363fa[_0x2ae0f0]||(_0x1363fa[_0x2ae0f0]={

}),this['propSet'](subprop,_0x54eea1[_0x2ae0f0],_0x1363fa[_0x2ae0f0]);

}
},this['update']=function(){
if(!_0x540813)return!0x1;
if(this['delay']){
if(_0xbd568b['delta']()<this['delay'])return;
this['delay']=0x0,_0xbd568b['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x15c124=(_0xbd568b['delta']()+_0x278779)/this['duration'],_0x15c124=0x1<_0x15c124?0x1:_0x15c124,_0x31e18d=this['easing'](_0x15c124);
for(property in _0x23a847)this['propUpdate'](property,_0x3a4e67,_0x321d72,_0x23a847,_0x31e18d);
if(0x1<=_0x15c124){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x4dbeb5&&_0x4dbeb5['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x321d72)this['propSet'](property,_0x321d72,_0x3a4e67);
_0x278779=0x0,_0xbd568b['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x15c124={

},_0x31e18d={

},ig['merge'](_0x15c124,_0xe5f688),ig['merge'](_0x31e18d,_0x321d72),ig['merge'](_0x321d72,_0x15c124),ig['merge'](_0xe5f688,_0x31e18d);
for(property in _0xe5f688)this['initDelta'](property,_0x23a847,_0x3a4e67,_0xe5f688);
_0x278779=0x0,_0xbd568b['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0xbd568b&&_0xbd568b['delta']&&(_0x278779+=_0xbd568b['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0xbd568b&&_0xbd568b['reset']&&_0xbd568b['reset']();

},this['stop']=function(_0x5dcc0d){
_0x5dcc0d&&(this['loop']=this['complete']=this['paused']=!0x1,_0x278779+=_0x522452,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1b867a){
return _0x1b867a;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x299d30){
return _0x299d30*_0x299d30;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x2d4458){
return-_0x2d4458*(_0x2d4458-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2b95e5){
return 0x1>(_0x2b95e5*=0x2)?0.5*_0x2b95e5*_0x2b95e5:-0.5*(--_0x2b95e5*(_0x2b95e5-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x45655c){
return _0x45655c*_0x45655c*_0x45655c;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3ecbf2){
return--_0x3ecbf2*_0x3ecbf2*_0x3ecbf2+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3c2b4b){
return 0x1>(_0x3c2b4b*=0x2)?0.5*_0x3c2b4b*_0x3c2b4b*_0x3c2b4b:0.5*((_0x3c2b4b-=0x2)*_0x3c2b4b*_0x3c2b4b+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x655458){
return _0x655458*_0x655458*_0x655458*_0x655458;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1d4d1b){
return-(--_0x1d4d1b*_0x1d4d1b*_0x1d4d1b*_0x1d4d1b-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3d4f38){
return 0x1>(_0x3d4f38*=0x2)?0.5*_0x3d4f38*_0x3d4f38*_0x3d4f38*_0x3d4f38:-0.5*((_0x3d4f38-=0x2)*_0x3d4f38*_0x3d4f38*_0x3d4f38-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1ae11b){
return _0x1ae11b*_0x1ae11b*_0x1ae11b*_0x1ae11b*_0x1ae11b;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x509add){
return(_0x509add-=0x1)*_0x509add*_0x509add*_0x509add*_0x509add+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x49cb28){
return 0x1>(_0x49cb28*=0x2)?0.5*_0x49cb28*_0x49cb28*_0x49cb28*_0x49cb28*_0x49cb28:0.5*((_0x49cb28-=0x2)*_0x49cb28*_0x49cb28*_0x49cb28*_0x49cb28+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x335ca1){
return-Math['cos'](_0x335ca1*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0xe9a8b6){
return Math['sin'](_0xe9a8b6*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0xb23590){
return-0.5*(Math['cos'](Math['PI']*_0xb23590)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x392ba0){
return 0x0==_0x392ba0?0x0:Math['pow'](0x2,0xa*(_0x392ba0-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1cb7c0){
return 0x1==_0x1cb7c0?0x1:-Math['pow'](0x2,-0xa*_0x1cb7c0)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x317d6c){
return 0x0==_0x317d6c?0x0:0x1==_0x317d6c?0x1:0x1>(_0x317d6c*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x317d6c-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x317d6c-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x4a2ec1){
return-(Math['sqrt'](0x1-_0x4a2ec1*_0x4a2ec1)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x43ed39){
return Math['sqrt'](0x1- --_0x43ed39*_0x43ed39);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x49f82a){
return 0x1>(_0x49f82a/=0.5)?-0.5*(Math['sqrt'](0x1-_0x49f82a*_0x49f82a)-0x1):0.5*(Math['sqrt'](0x1-(_0x49f82a-=0x2)*_0x49f82a)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1565d6){
var _0x5263b6,_0x3915df=0.1,_0x2736cb=0.4;
if(0x0==_0x1565d6)return 0x0;
if(0x1==_0x1565d6)return 0x1;
return _0x2736cb||(_0x2736cb=0.3),!_0x3915df||0x1>_0x3915df?(_0x3915df=0x1,_0x5263b6=_0x2736cb/0x4):_0x5263b6=_0x2736cb/(0x2*Math['PI'])*Math['asin'](0x1/_0x3915df),-(_0x3915df*Math['pow'](0x2,0xa*(_0x1565d6-=0x1))*Math['sin'](0x2*(_0x1565d6-_0x5263b6)*Math['PI']/_0x2736cb));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x2dcee6){
var _0x1ab76e,_0x2d2ca9=0.1,_0x20e7cc=0.4;
if(0x0==_0x2dcee6)return 0x0;
if(0x1==_0x2dcee6)return 0x1;
return _0x20e7cc||(_0x20e7cc=0.3),!_0x2d2ca9||0x1>_0x2d2ca9?(_0x2d2ca9=0x1,_0x1ab76e=_0x20e7cc/0x4):_0x1ab76e=_0x20e7cc/(0x2*Math['PI'])*Math['asin'](0x1/_0x2d2ca9),_0x2d2ca9*Math['pow'](0x2,-0xa*_0x2dcee6)*Math['sin'](0x2*(_0x2dcee6-_0x1ab76e)*Math['PI']/_0x20e7cc)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x2a3e43){
var _0x33cb20,_0x431947=0.1,_0x3c010f=0.4;
if(0x0==_0x2a3e43)return 0x0;
if(0x1==_0x2a3e43)return 0x1;
return _0x3c010f||(_0x3c010f=0.3),!_0x431947||0x1>_0x431947?(_0x431947=0x1,_0x33cb20=_0x3c010f/0x4):_0x33cb20=_0x3c010f/(0x2*Math['PI'])*Math['asin'](0x1/_0x431947),0x1>(_0x2a3e43*=0x2)?-0.5*_0x431947*Math['pow'](0x2,0xa*(_0x2a3e43-=0x1))*Math['sin'](0x2*(_0x2a3e43-_0x33cb20)*Math['PI']/_0x3c010f):0.5*_0x431947*Math['pow'](0x2,-0xa*(_0x2a3e43-=0x1))*Math['sin'](0x2*(_0x2a3e43-_0x33cb20)*Math['PI']/_0x3c010f)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x42a225){
return _0x42a225*_0x42a225*(2.70158*_0x42a225-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x52581c){
return(_0x52581c-=0x1)*_0x52581c*(2.70158*_0x52581c+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x1a11f5){
return 0x1>(_0x1a11f5*=0x2)?0.5*_0x1a11f5*_0x1a11f5*(3.5949095*_0x1a11f5-2.5949095):0.5*((_0x1a11f5-=0x2)*_0x1a11f5*(3.5949095*_0x1a11f5+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x3a5d24){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x3a5d24);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x1a5382){
return(_0x1a5382/=0x1)<0x1/2.75?7.5625*_0x1a5382*_0x1a5382:_0x1a5382<0x2/2.75?7.5625*(_0x1a5382-=1.5/2.75)*_0x1a5382+0.75:_0x1a5382<2.5/2.75?7.5625*(_0x1a5382-=2.25/2.75)*_0x1a5382+0.9375:7.5625*(_0x1a5382-=2.625/2.75)*_0x1a5382+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x267e02){
return 0.5>_0x267e02?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x267e02):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x267e02-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5bcf3e,_0x48a7ef){
var _0x4bdbf9=_0x5bcf3e['length']-0x1,_0x3fcaa8=_0x4bdbf9*_0x48a7ef,_0x267427=Math['floor'](_0x3fcaa8),_0x31e119=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x48a7ef?_0x31e119(_0x5bcf3e[0x0],_0x5bcf3e[0x1],_0x3fcaa8):0x1<_0x48a7ef?_0x31e119(_0x5bcf3e[_0x4bdbf9],_0x5bcf3e[_0x4bdbf9-0x1],_0x4bdbf9-_0x3fcaa8):_0x31e119(_0x5bcf3e[_0x267427],_0x5bcf3e[_0x267427+0x1>_0x4bdbf9?_0x4bdbf9:_0x267427+0x1],_0x3fcaa8-_0x267427);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x57ce4f){
this['standing']=!0x1,_0x57ce4f['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x57ce4f['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x57ce4f['collision']['slope']){
var _0x282a9c=_0x57ce4f['collision']['slope'];
if(0x0<this['bounciness']){
var _0x43f3a1=this['vel']['x']*_0x282a9c['nx']+this['vel']['y']*_0x282a9c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x282a9c['nx']*_0x43f3a1)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x282a9c['ny']*_0x43f3a1)*this['bounciness'];

}else _0x43f3a1=(this['vel']['x']*_0x282a9c['x']+this['vel']['y']*_0x282a9c['y'])/(_0x282a9c['x']*_0x282a9c['x']+_0x282a9c['y']*_0x282a9c['y']),this['vel']['x']=_0x282a9c['x']*_0x43f3a1,this['vel']['y']=_0x282a9c['y']*_0x43f3a1,_0x282a9c=Math['atan2'](_0x282a9c['x'],_0x282a9c['y']),_0x282a9c>this['slopeStanding']['min']&&_0x282a9c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x57ce4f['pos']['x'],this['pos']['y']=_0x57ce4f['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xe0432f){
for(var _0x4e1aea=0x0;
_0x4e1aea<this['length'];
++_0x4e1aea)if(this[_0x4e1aea]===_0xe0432f)return _0x4e1aea;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x50142e){
this['_tweens']['push'](_0x50142e);

},'remove':function(_0x3d216c){
_0x3d216c=this['_tweens']['indexOf'](_0x3d216c),-0x1!==_0x3d216c&&this['_tweens']['splice'](_0x3d216c,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2d38c4=0x0,_0x12dbbf=null;
_0x2d38c4<this['_tweens']['length'];
)_0x12dbbf=this['_tweens'][_0x2d38c4],_0x12dbbf['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x12dbbf),_0x12dbbf['pause']()),_0x2d38c4++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4945a9=0x0;
_0x4945a9<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4945a9]['resume'](),_0x4945a9++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x53dbe3,_0x239631){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x3144d3=0x0;
for(_0x53dbe3=void 0x0!==_0x53dbe3?_0x53dbe3:ig['game']['tweens']['now']();
_0x3144d3<this['_tweens']['length'];
)this['_tweens'][_0x3144d3]['update'](_0x53dbe3)||_0x239631?_0x3144d3++:this['_tweens']['splice'](_0x3144d3,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x3320a6){
this['_object']=_0x3320a6;

},'to':function(_0x46696e,_0x3c2ad8){
return this['_valuesEnd']=_0x46696e,void 0x0!==_0x3c2ad8&&(this['_duration']=_0x3c2ad8),this;

},'start':function(_0x25e3c4){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x25e3c4?_0x25e3c4:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x46455e in this['_valuesEnd']){
if(this['_valuesEnd'][_0x46455e]instanceof Array){
if(0x0===this['_valuesEnd'][_0x46455e]['length'])continue;
this['_valuesEnd'][_0x46455e]=[this['_object'][_0x46455e]]['concat'](this['_valuesEnd'][_0x46455e]);

}void 0x0!==this['_object'][_0x46455e]&&(this['_valuesStart'][_0x46455e]=this['_object'][_0x46455e],!0x1===this['_valuesStart'][_0x46455e]instanceof Array&&(this['_valuesStart'][_0x46455e]*=0x1),this['_valuesStartRepeat'][_0x46455e]=this['_valuesStart'][_0x46455e]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x5008d7=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x5008d7,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x7b5fba=0x0,_0x1d3d69=this['_chainedTweens']['length'];
_0x7b5fba<_0x1d3d69;
_0x7b5fba++)this['_chainedTweens'][_0x7b5fba]['stop']();

},'delay':function(_0x48e33d){
return this['_delayTime']=_0x48e33d,this;

},'repeat':function(_0x424e34){
return this['_repeat']=_0x424e34,this;

},'repeatDelay':function(_0x1f5a7a){
return this['_repeatDelayTime']=_0x1f5a7a,this;

},'yoyo':function(_0xb83037){
return this['_yoyo']=_0xb83037,this;

},'easing':function(_0x236a73){
return this['_easingFunction']=_0x236a73,this;

},'interpolation':function(_0x5b0a4c){
return this['_interpolationFunction']=_0x5b0a4c,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x57b94a){
return this['_onStartCallback']=_0x57b94a,this;

},'onUpdate':function(_0x4f3505){
return this['_onUpdateCallback']=_0x4f3505,this;

},'onComplete':function(_0x478608){
return this['_onCompleteCallback']=_0x478608,this;

},'onStop':function(_0x3beece){
return this['_onStopCallback']=_0x3beece,this;

},'onPause':function(_0x2b9a74){
return this['_onPauseCallback']=_0x2b9a74,this;

},'onResume':function(_0x254739){
return this['_onResumeCallback']=_0x254739,this;

},'update':function(_0x86946c){
var _0x25ba70,_0x3df05d,_0x44267a;
if(_0x86946c<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x3df05d=(_0x86946c-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x3df05d=0x1<_0x3df05d?0x1:_0x3df05d,_0x44267a=this['_easingFunction'](_0x3df05d);
for(_0x25ba70 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x25ba70]){
var _0x516c1b=this['_valuesStart'][_0x25ba70]||0x0,_0x35141f=this['_valuesEnd'][_0x25ba70];
_0x35141f instanceof Array?this['_object'][_0x25ba70]=this['_interpolationFunction'](_0x35141f,_0x44267a):('string'===typeof _0x35141f&&(_0x35141f='+'===_0x35141f['charAt'](0x0)||'-'===_0x35141f['charAt'](0x0)?_0x516c1b+parseFloat(_0x35141f):parseFloat(_0x35141f)),'number'===typeof _0x35141f&&(this['_object'][_0x25ba70]=_0x516c1b+(_0x35141f-_0x516c1b)*_0x44267a));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x44267a);
if(0x1===_0x3df05d){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x25ba70 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x25ba70]&&(this['_valuesStartRepeat'][_0x25ba70]=_valuesStartRepeat[_0x25ba70]+parseFloat(_valuesEnd[_0x25ba70])),this['_yoyo']&&(_0x3df05d=this['_valuesStartRepeat'][_0x25ba70],this['_valuesStartRepeat'][_0x25ba70]=this['_valuesEnd'][_0x25ba70],this['_valuesEnd'][_0x25ba70]=_0x3df05d),this['_valuesStart'][_0x25ba70]=this['_valuesStartRepeat'][_0x25ba70];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x86946c+this['_repeatDelayTime']:_0x86946c+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x86946c=0x0;
for(_0x25ba70=this['_chainedTweens']['length'];
_0x86946c<_0x25ba70;
_0x86946c++)this['_chainedTweens'][_0x86946c]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x3bb0d4=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x2b790b,_0x2c7947){
var _0x5f4ebf=_0x2b790b['length']-0x1,_0x20de64=_0x5f4ebf*_0x2c7947,_0x51008e=Math['floor'](_0x20de64),_0x568fc4=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x2c7947?_0x568fc4(_0x2b790b[0x0],_0x2b790b[0x1],_0x20de64):0x1<_0x2c7947?_0x568fc4(_0x2b790b[_0x5f4ebf],_0x2b790b[_0x5f4ebf-0x1],_0x5f4ebf-_0x20de64):_0x568fc4(_0x2b790b[_0x51008e],_0x2b790b[_0x51008e+0x1>_0x5f4ebf?_0x5f4ebf:_0x51008e+0x1],_0x20de64-_0x51008e);

},'Bezier':function(_0x7fb6c9,_0x381af9){
for(var _0x163c8a=0x0,_0x507fee=_0x7fb6c9['length']-0x1,_0x56fe37=Math['pow'],_0x3136e7=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x170eb0=0x0;
_0x170eb0<=_0x507fee;
_0x170eb0++)_0x163c8a+=_0x56fe37(0x1-_0x381af9,_0x507fee-_0x170eb0)*_0x56fe37(_0x381af9,_0x170eb0)*_0x7fb6c9[_0x170eb0]*_0x3136e7(_0x507fee,_0x170eb0);
return _0x163c8a;

},'CatmullRom':function(_0x3624d0,_0x465eb6){
var _0x2178e5=_0x3624d0['length']-0x1,_0x2669ab=_0x2178e5*_0x465eb6,_0x427969=Math['floor'](_0x2669ab),_0x116592=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x3624d0[0x0]===_0x3624d0[_0x2178e5]?(0x0>_0x465eb6&&(_0x427969=Math['floor'](_0x2669ab=_0x2178e5*(0x1+_0x465eb6))),_0x116592(_0x3624d0[(_0x427969-0x1+_0x2178e5)%_0x2178e5],_0x3624d0[_0x427969],_0x3624d0[(_0x427969+0x1)%_0x2178e5],_0x3624d0[(_0x427969+0x2)%_0x2178e5],_0x2669ab-_0x427969)):0x0>_0x465eb6?_0x3624d0[0x0]-(_0x116592(_0x3624d0[0x0],_0x3624d0[0x0],_0x3624d0[0x1],_0x3624d0[0x1],-_0x2669ab)-_0x3624d0[0x0]):0x1<_0x465eb6?_0x3624d0[_0x2178e5]-(_0x116592(_0x3624d0[_0x2178e5],_0x3624d0[_0x2178e5],_0x3624d0[_0x2178e5-0x1],_0x3624d0[_0x2178e5-0x1],_0x2669ab-_0x2178e5)-_0x3624d0[_0x2178e5]):_0x116592(_0x3624d0[_0x427969?_0x427969-0x1:0x0],_0x3624d0[_0x427969],_0x3624d0[_0x2178e5<_0x427969+0x1?_0x2178e5:_0x427969+0x1],_0x3624d0[_0x2178e5<_0x427969+0x2?_0x2178e5:_0x427969+0x2],_0x2669ab-_0x427969);

},'Utils':{
'Linear':function(_0x555343,_0x7fc46a,_0x27b1e6){
return(_0x7fc46a-_0x555343)*_0x27b1e6+_0x555343;

},'Bernstein':function(_0x1fc446,_0x5ed5e3){
var _0x573494=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x573494(_0x1fc446)/_0x573494(_0x5ed5e3)/_0x573494(_0x1fc446-_0x5ed5e3);

},'Factorial':function(_0x204948){
var _0x3f8263=0x1;
if(_0x3bb0d4[_0x204948])return _0x3bb0d4[_0x204948];
for(var _0x5bc687=_0x204948;
0x1<_0x5bc687;
_0x5bc687--)_0x3f8263*=_0x5bc687;
return _0x3bb0d4[_0x204948]=_0x3f8263;

},'CatmullRom':function(_0x49d354,_0x11649e,_0x455939,_0x2282eb,_0x4c42c4){
_0x49d354=0.5*(_0x455939-_0x49d354),_0x2282eb=0.5*(_0x2282eb-_0x11649e);
var _0x3107bc=_0x4c42c4*_0x4c42c4;
return(0x2*_0x11649e-0x2*_0x455939+_0x49d354+_0x2282eb)*_0x4c42c4*_0x3107bc+(-0x3*_0x11649e+0x3*_0x455939-0x2*_0x49d354-_0x2282eb)*_0x3107bc+_0x49d354*_0x4c42c4+_0x11649e;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x12884b=getQueryVariable('webview');
if(_0x12884b)switch(_0x12884b){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x12884b=getQueryVariable('debug'))switch(_0x12884b){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x5ecf52,_0x10dc33){
this['game']=_0x5ecf52,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x10dc33);

},'loadLevel':function(_0x17f93e){
for(var _0x384fc3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1989a2=ig['domHandler']['getElementById']('#'+_0x384fc3);
ig['domHandler']['hide'](_0x1989a2);

}return this['currentLevel']=_0x17f93e,this['game']['loadLevel'](this['levels'][_0x17f93e]),!0x0;

},'loadLevelWithoutEntities':function(_0x38cc6c){
return this['currentLevel']=_0x38cc6c,this['game']['loadLevelWithoutEntities'](this['levels'][_0x38cc6c]),!0x0;

},'append':function(_0x2bbe74){
return newLevels=[],'object'===typeof _0x2bbe74?(_0x2bbe74['constructor']===[]['constructor']?newLevels=_0x2bbe74:newLevels[0x0]=_0x2bbe74,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x374c3d){
var _0x523e4f=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x374c3d&&(_0x523e4f=i);
return 0x0<=_0x523e4f?this['loadLevel'](_0x523e4f):!0x1;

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

},'isSet':function(_0x5b723c){
return null!==this['get'](_0x5b723c);

},'initUnset':function(_0x48cfd1,_0x21ce78){
null===this['get'](_0x48cfd1)&&this['set'](_0x48cfd1,_0x21ce78);

},'get':function(_0x58abbe){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x58abbe));

}catch(_0x488cd5){
return window['localStorage']['getItem'](_0x58abbe);

}
},'getInt':function(_0x5d8104){
return~~this['get'](_0x5d8104);

},'getFloat':function(_0x44f3f0){
return parseFloat(this['get'](_0x44f3f0));

},'getBool':function(_0x557fe1){
return!!this['get'](_0x557fe1);

},'key':function(_0x332991){
return this['isCapable']()?window['localStorage']['key'](_0x332991):null;

},'set':function(_0x3caef9,_0x22eceb){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3caef9,JSON['stringify'](_0x22eceb));

}catch(_0x1c8363){
console['log'](_0x1c8363);

}
},'setHighest':function(_0x1bceb2,_0x856a20){
_0x856a20>this['getFloat'](_0x1bceb2)&&this['set'](_0x1bceb2,_0x856a20);

},'remove':function(_0x41c0b2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x41c0b2);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'init':function(_0x6eead5,_0x54d2e3,_0x4b8b8f){
this['parent'](_0x6eead5,_0x54d2e3,_0x4b8b8f),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x34eb71=ig['system']['context'];
_0x34eb71['save'](),_0x34eb71['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x34eb71['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x34eb71['restore']();

},'setScale':function(_0x2dd389,_0x1e0b66){
var _0x3097b1=this['size']['x'],_0xa59e64=this['size']['y'];
this['scale']['x']=_0x2dd389||this['scale']['x'],this['scale']['y']=_0x1e0b66||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x3097b1-this['size']['x'])/0x2,this['pos']['y']+=(_0xa59e64-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5cd1f6,_0x28dcb5,_0x532e75,_0x5b847f){
this['r']=_0x5cd1f6||0x0,this['g']=_0x28dcb5||0x0,this['b']=_0x532e75||0x0,this['a']=_0x5b847f||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1adb67=this['r']['toString'](0x10),_0x186fc4=this['g']['toString'](0x10),_0x1740bc=this['b']['toString'](0x10);
0x2>_0x1adb67['length'];
)_0x1adb67='0'+_0x1adb67;
for(;
0x2>_0x186fc4['length'];
)_0x186fc4='0'+_0x186fc4;
for(;
0x2>_0x1740bc['length'];
)_0x1740bc='0'+_0x1740bc;
return'#'+_0x1adb67+_0x186fc4+_0x1740bc;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x6169e2,_0x14f8d3,_0xde1950){
this['parent'](_0x6169e2,_0x14f8d3,_0xde1950),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x6169e2=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x14f8d3=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x6169e2['chain'](_0x14f8d3),_0x6169e2['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x3dcd7f){
for(k in dynamicClickableEntityDivs)if(k==_0x3dcd7f)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1b9f37,_0x33de77,_0x527496){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1b9f37)?(ig['game']['showOverlay']([_0x1b9f37]),$('#'+_0x1b9f37)['find']('[href]')['attr']('href',_0x33de77)):this['createClickableOutboundLayer'](_0x1b9f37,_0x33de77,'media/graphics/misc/invisible.png',_0x527496));

},'createClickableOutboundLayer':function(_0x2a23ea,_0x55234d,_0x5d2250,_0x92ce59){
var _0x4f9945=ig['$new']('div');
_0x4f9945['id']=_0x2a23ea,document['body']['appendChild'](_0x4f9945),_0x4f9945=$('#'+_0x4f9945['id']),_0x4f9945['css']('float','left'),_0x4f9945['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xbf6c4f=window['innerHeight']/mobileHeight,_0x97a094=window['innerWidth']/mobileWidth;
_0x4f9945['css']('left',this['pos']['x']*_0x97a094),_0x4f9945['css']('top',this['pos']['y']*_0xbf6c4f),_0x4f9945['css']('width',this['size']['x']*_0x97a094),_0x4f9945['css']('height',this['size']['y']*_0xbf6c4f);

}else _0xbf6c4f=w/0x2-destW/0x2,_0x97a094=h/0x2-destH/0x2,console['log'](_0xbf6c4f,_0x97a094),_0x4f9945['css']('left',_0xbf6c4f+this['pos']['x']*multiplier),_0x4f9945['css']('top',_0x97a094+this['pos']['y']*multiplier),_0x4f9945['css']('width',this['size']['x']*multiplier),_0x4f9945['css']('height',this['size']['y']*multiplier);
_0x92ce59?_0x4f9945['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x55234d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5d2250+'\x27></a>'):_0x4f9945['html']('<a\x20href=\x27'+_0x55234d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5d2250+'\x27></a>'),dynamicClickableEntityDivs[_0x2a23ea]={

},dynamicClickableEntityDivs[_0x2a23ea]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x2a23ea]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x2a23ea]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x2a23ea]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.paul-custom')['requires']('impact.entity')['defines'](function(){
ig['Entity']['prototype']['fadeIn']=function(_0x37f024){
this['___isFading']||(_0x37f024=_0x37f024||{

},this['___isFading']=this['_isTweening']=!0x0,this['opacity']=0x0,this['pos']=_0x37f024['pos']||this['_____tempPos']||{
'x':0x0,'y':0x0
},new ig['TweenDef'](this)['to']({
'opacity':0x1
},0x1f4)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
delete this['___isFading'],delete this['_isTweening'],_0x37f024['callback']?_0x37f024['callback']():'';

}['bind'](this))['start']());

},ig['Entity']['prototype']['fadeOut']=function(_0x593342){
this['___isFading']||(_0x593342=_0x593342||{

},this['_____tempPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['___isFading']=this['_isTweening']=!0x0,this['opacity']=0x1,new ig['TweenDef'](this)['to']({
'opacity':0x0
},0x1f4)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
this['pos']={
'x':-0x3e7,'y':-0x3e7
},delete this['___isFading'],delete this['_isTweening'],_0x593342['callback']?_0x593342['callback']():'';

}['bind'](this))['start']());

},ig['Entity']['prototype']['shake']=function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.03
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.03
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x48af2b,_0x14490b,_0xff409){
this['parent'](_0x48af2b,_0x14490b,_0xff409),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0xa),this['imageFile1']&&(this['size']={
'x':this['imageFile1']['width'],'y':this['imageFile1']['height']
},_0x48af2b=new ig['AnimationSheet'](this['imageFile1']['path'],this['size']['x'],this['size']['y']),this['currentAnim']=this['_unpushedImage']=new ig['Animation'](_0x48af2b,0x0,[0x0],!0x0),this['imageFile2']&&(_0x48af2b=new ig['AnimationSheet'](this['imageFile2']['path'],this['size']['x'],this['size']['y']),this['_pushedImage']=new ig['Animation'](_0x48af2b,0x0,[0x0],!0x0)));

},'initMoreGamesButton':function(){
ig['global']['wm']||(this['div_layer_name']=this['div_layer_name']?this['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill'](),this['enableMoreGames']=function(_0x516cdb){
_0x516cdb?(_0x516cdb=ig['domHandler']['getElementById']('#'+this['div_layer_name']),ig['domHandler']['show'](_0x516cdb)):(_0x516cdb=ig['domHandler']['getElementById']('#'+this['div_layer_name']),ig['domHandler']['hide'](_0x516cdb));

}['bind'](this));

},'update':function(){
var _0x17d0c2=ig['game']['io']['getClickPos']()['x'],_0x3afc5d=ig['game']['io']['getClickPos']()['y'];
this['_unpushedImage']&&!this['disable']&&(this['currentAnim']=this['_unpushedImage']),!this['disable']&&this['_pushedImage']&&(_0x17d0c2>=this['pos']['x']&&_0x17d0c2<=this['pos']['x']+this['size']['x']&&_0x3afc5d>=this['pos']['y']&&_0x3afc5d<=this['pos']['y']+this['size']['y'])&&(this['currentAnim']=this['_pushedImage']);

},'draw':function(){
var _0x21b856=ig['system']['context'],_0x59a1e5=0x14,_0x2698f5=_STRINGS['fontStyles'][0x0],_0x4f69ba=_STRINGS['fontColors'][0x0];
_0x21b856['save'](),_0x21b856['globalAlpha']=this['opacity'],this['parent'](),this['btnText']&&(_0x59a1e5=this['btnTextSize']||0x64,posX=this['pos']['x']+this['size']['x']/0x2+(this['btnTextAdjustX']||0x0),posY=this['pos']['y']+this['size']['y']/0x2+0.3*_0x59a1e5+(this['btnTextAdjustY']||0x0),_0x21b856['textAlign']='center',_0x21b856['font']=_0x59a1e5+'px\x20'+_0x2698f5,_0x21b856['fillStyle']=_0x4f69ba,_0x21b856['fillText'](this['btnText'],posX,posY),this['subText']&&(_0x59a1e5=this['subTextSize']||0x14,posX=this['pos']['x']+this['size']['x']/0x2+(this['btnTextAdjustX']||0x0),posY=this['pos']['y']+this['size']['y']/0x2+0.3*_0x59a1e5+(this['btnTextAdjustY']||0x0)+1.2*_0x59a1e5,_0x4f69ba='rgba(124,\x20171,\x20216,\x20'+this['opacity']+')',_0x21b856['textAlign']='center',_0x21b856['font']=_0x59a1e5+'px\x20'+_0x2698f5,_0x21b856['fillStyle']=_0x4f69ba,_0x21b856['fillText']('('+this['subText']+')',posX,posY))),this['enableHitBoxDisplay']&&(_0x21b856['fillStyle']='red',_0x21b856['rect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x21b856['stroke']()),_0x21b856['restore']();

},'clicked':function(){
!this['_isTweening']&&!this['disable']&&(this['disableButtonSound']||ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['btnClick']),this['onClicked']?this['onClicked']():'');

},'clicking':function(){
this['_pushedImage']&&!this['disable']&&(this['currentAnim']=this['_pushedImage']);
if(this['onClicking'])this['onClicking']();

},'released':function(){
this['_isTweening']||this['disable']||(this['onReleased']?this['onReleased']():'');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5c6bb1){
this['pos']=new Vector2(_0x5c6bb1['pos']['x'],_0x5c6bb1['pos']['y']),this['size']=new Vector2(_0x5c6bb1['size']['x'],_0x5c6bb1['size']['y']);
var _0x3cd0be='more-games',_0x177dcb='www.google.com',_0xea169f=!0x1;
_0x5c6bb1['div_layer_name']&&(_0x3cd0be=_0x5c6bb1['div_layer_name']),_0x5c6bb1['link']&&(_0x177dcb=_0x5c6bb1['link']),_0x5c6bb1['newWindow']&&(_0xea169f=_0x5c6bb1['newWindow']),this['createClickableLayer'](_0x3cd0be,_0x177dcb,_0xea169f);

},'createClickableLayer':function(_0x2c928a,_0x109721,_0x50cc0e){
this['identifier']=_0x2c928a;
var _0x3f7521=ig['domHandler']['getElementById']('#'+_0x2c928a);
_0x3f7521?(ig['domHandler']['show'](_0x3f7521),ig['domHandler']['attr'](_0x3f7521,'href',_0x109721)):this['createClickableOutboundLayer'](_0x2c928a,_0x109721,this['invisImagePath'],_0x50cc0e);

},'update':function(_0x17f09b,_0x2f49cd){
this['pos']['x']===_0x17f09b&&this['pos']['y']===_0x2f49cd||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x2e831b,_0x36331a,_0x2b146d,_0x7c5767){
var _0x1e24ca=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1e24ca,'id',_0x2e831b);
var _0x24814c=ig['domHandler']['create']('a');
_0x7c5767?(ig['domHandler']['attr'](_0x24814c,'href',_0x36331a),ig['domHandler']['attr'](_0x24814c,'target','_blank')):ig['domHandler']['attr'](_0x24814c,'href',_0x36331a),_0x36331a=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x36331a,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x36331a,'src',_0x2b146d),_0x2b146d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x7c5767=ig['domHandler']['getElementById']('#canvas'),_0x7c5767=ig['domHandler']['getOffsets'](_0x7c5767);
var _0x27cecf=_0x7c5767['left'],_0x58d1da=_0x7c5767['top'];
console['log'](_0x7c5767['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x7c5767=Math['floor'](_0x27cecf+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x58d1da=Math['floor'](_0x58d1da+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x27cecf=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2b146d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x7c5767=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x58d1da=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x27cecf=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2b146d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x7c5767=ig['domHandler']['getElementById']('#canvas'),_0x7c5767=ig['domHandler']['getOffsets'](_0x7c5767),_0x27cecf=_0x7c5767['left'],_0x58d1da=_0x7c5767['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x7c5767=Math['floor'](_0x27cecf+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x58d1da=Math['floor'](_0x58d1da+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x27cecf=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2b146d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x7c5767=Math['floor'](_0x27cecf+this['pos']['x']*_0x2b146d)+'px',_0x58d1da=Math['floor'](_0x58d1da+this['pos']['y']*_0x2b146d)+'px',_0x27cecf=Math['floor'](this['size']['x']*_0x2b146d)+'px',_0x2b146d=Math['floor'](this['size']['y']*_0x2b146d)+'px');
ig['domHandler']['css'](_0x1e24ca,{
'float':'left','position':'absolute','left':_0x7c5767,'top':_0x58d1da,'width':_0x27cecf,'height':_0x2b146d,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x1e24ca,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x24814c,_0x36331a),ig['domHandler']['appendChild'](_0x1e24ca,_0x24814c),ig['domHandler']['appendToBody'](_0x1e24ca),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e831b]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e831b]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e831b]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e831b]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e831b]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x40e3d6,_0x1caddc,_0x3cd02d){
this['parent'](_0x40e3d6,_0x1caddc,_0x3cd02d);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3cd02d&&_0x3cd02d['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x3cd02d['div_layer_name']?_0x3cd02d['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1d9dcd=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1d9dcd);

},'hide':function(){
var _0x41e54e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x41e54e);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3a1a79,_0x1d1cef,_0x5a0dcf){
this['parent'](_0x3a1a79,_0x1d1cef,_0x5a0dcf);
if(_0x5a0dcf)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3a1a79=_0x5a0dcf['div_layer_name'],console['log']('settings.centralize:',_0x5a0dcf['centralize']),_0x5a0dcf['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3a1a79='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3a1a79,'centralize':centralize
});

}catch(_0x29fbd3){
console['log'](_0x29fbd3);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3bb3df,_0x4480dc,_0x24bc6b){
this['parent'](_0x3bb3df,_0x4480dc,_0x24bc6b),ig['global']['wm']||(this['div_layer_name']=_0x24bc6b['div_layer_name']?_0x24bc6b['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x210ad8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x210ad8);

},'hide':function(){
var _0x14f97d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x14f97d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x584c1b){
this['objectArray']['push'](_0x584c1b);

},'clickObject':function(_0x76d96e){
this['isFirstPressed']&&'function'==typeof _0x76d96e['clicked']&&(_0x76d96e['clicked'](),this['addToClickedObjectList'](_0x76d96e)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x76d96e['clicking']&&_0x76d96e['clicking'](),this['isReleased']&&'function'==typeof _0x76d96e['released']&&(_0x76d96e['released'](),this['removeFromClickedObjectList'](_0x76d96e));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x585ac0=null,_0x3daf52=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3daf52&&(_0x3daf52=this['objectArray'][a]['zIndex'],_0x585ac0=this['objectArray'][a]);
if(null!=_0x585ac0)null!=this['hoveringItem']?this['hoveringItem']!=_0x585ac0&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x585ac0['over']&&_0x585ac0['over']()):'function'==typeof _0x585ac0['over']&&_0x585ac0['over'](),this['hoveringItem']=_0x585ac0,this['clickObject'](_0x585ac0),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x585ac0=0x0;
_0x585ac0<this['clickedObjectList']['length'];
_0x585ac0++)_0x3daf52=this['clickedObjectList'][_0x585ac0],'function'==typeof _0x3daf52['releasedOutside']&&_0x3daf52['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x22bc58){
this['clickedObjectList']['push'](_0x22bc58);

},'removeFromClickedObjectList':function(_0x2b0cf6){
for(var _0x4afd56=[],_0x1b5966=0x0;
_0x1b5966<this['clickedObjectList']['length'];
_0x1b5966++){
var _0x3118b5=this['clickedObjectList'][_0x1b5966];
_0x3118b5!=_0x2b0cf6&&_0x4afd56['push'](_0x3118b5);

}this['clickedObjectList']=_0x4afd56;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x5c67d1,_0x56a510,_0x508874){
this['parent'](_0x5c67d1,_0x56a510,_0x508874);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x565ff5,_0x43603b,_0x124d99){
this['parent'](_0x565ff5,_0x43603b,_0x124d99),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x17b79a){
for(k in dynamicClickableEntityDivs)if(k==_0x17b79a)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2cf067,_0x4bc065,_0x3ffbce){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2cf067)?(ig['game']['showOverlay']([_0x2cf067]),$('#'+_0x2cf067)['find']('[href]')['attr']('href',_0x4bc065)):this['createClickableOutboundLayer'](_0x2cf067,_0x4bc065,'media/graphics/misc/invisible.png',_0x3ffbce));

},'createClickableOutboundLayer':function(_0x462b24,_0x2c3815,_0x2f1f8f,_0x165614){
var _0x15fb49=ig['$new']('div');
_0x15fb49['id']=_0x462b24,document['body']['appendChild'](_0x15fb49),$('#'+_0x15fb49['id'])['css']('float','left'),$('#'+_0x15fb49['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x15fb49['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x15fb49['id'])['css']('position','absolute');
var _0x1557e4=w/0x2-destW/0x2,_0x127e20=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x15fb49['id'])['css']('left',this['pos']['x']),$('#'+_0x15fb49['id'])['css']('top',this['pos']['y'])):($('#'+_0x15fb49['id'])['css']('left',_0x1557e4+this['pos']['x']*multiplier),$('#'+_0x15fb49['id'])['css']('top',_0x127e20+this['pos']['y']*multiplier)),_0x165614?$('#'+_0x15fb49['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2c3815+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2f1f8f+'\x27></a>'):$('#'+_0x15fb49['id'])['html']('<a\x20href=\x27'+_0x2c3815+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2f1f8f+'\x27></a>'),dynamicClickableEntityDivs[_0x462b24]={

},dynamicClickableEntityDivs[_0x462b24]['width']=$('#'+_0x15fb49['id'])['width'](),dynamicClickableEntityDivs[_0x462b24]['height']=$('#'+_0x15fb49['id'])['height'](),dynamicClickableEntityDivs[_0x462b24]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x462b24]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1ad490=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1ad490['length'];
i++)_0x1ad490[i]!=this&&(_0x1ad490[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x46fb16=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x46fb16['length'];
i++)_0x46fb16[i]!=this&&(_0x46fb16[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0xa0ad3b,_0x1c42d1,_0x4cb4a1){
this['parent'](_0xa0ad3b,_0x1c42d1,_0x4cb4a1),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x504a6b,_0x56bfe3,_0x294b27,_0x403e26,_0x3fb270){
return _0x504a6b={
'x':_0x56bfe3,'y':_0x294b27,'width':_0x403e26,'height':_0x3fb270,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x504a6b
},this['objects']['push'](_0x504a6b),_0x504a6b;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x170921=ig['system']['tick'];
_0x170921>0x1/0x3c&&(_0x170921=0x1/0x3c),this['updateLocalTween'](_0x170921),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x11217e){

}
},'addLocalDelayedCall':function(_0x276e8a,_0x170f86){
this['addLocalTweenTo'](null,{

},_0x276e8a,this['easeNone'],0x0,_0x170f86);

},'addLocalTweenTo':function(_0xec97e6,_0x5e1acd,_0xea5134,_0x5ec425,_0x33fee9,_0x1a0212){
'undefined'==typeof _0x33fee9&&(_0x33fee9=0x0),'undefined'==typeof _0x5ec425&&(_0x5ec425=this['easeNone']),'undefined'==typeof _0x1a0212&&(_0x1a0212=null),_0xea5134={
'obj':_0xec97e6,'endProperties':_0x5e1acd,'duration':_0xea5134,'easing':_0x5ec425,'delay':_0x33fee9,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x1a0212
};
for(var _0x4d5179 in _0x5e1acd)Object['hasOwnProperty']['call'](_0x5e1acd,_0x4d5179)&&(_0xea5134['startProperties'][_0x4d5179]=_0xec97e6[_0x4d5179],_0xea5134['deltaProperties'][_0x4d5179]=_0x5e1acd[_0x4d5179]-_0xec97e6[_0x4d5179]);
this['localTweens']['push'](_0xea5134);

},'updateLocalTween':function(_0x65e9f2){
for(var _0x175bea=0x0;
_0x175bea<this['localTweens']['length'];
_0x175bea++){
var _0x2d90ad=this['localTweens'][_0x175bea];
if(0x0<_0x2d90ad['delay'])_0x2d90ad['delay']-=_0x65e9f2;
else{
_0x2d90ad['elapsed']+=_0x65e9f2;
for(var _0x26f37a in _0x2d90ad['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x2d90ad['deltaProperties'],_0x26f37a)){
var _0x326048=_0x2d90ad['deltaProperties'][_0x26f37a],_0x13812f=_0x2d90ad['startProperties'][_0x26f37a],_0xcf7b4a=_0x2d90ad['easing'],_0x2c1a93=_0x2d90ad['elapsed']/_0x2d90ad['duration'];
0x1<_0x2c1a93&&(_0x2c1a93=0x1),_0x2c1a93=_0xcf7b4a(_0x2c1a93),_0x2d90ad['obj'][_0x26f37a]=_0x13812f+_0x326048*_0x2c1a93;

}if(_0x2d90ad['elapsed']>=_0x2d90ad['duration']&&(this['localTweens']['splice'](_0x175bea,0x1),_0x175bea--,_0x2d90ad['onComplete']))_0x2d90ad['onComplete']();

}
}
},'quadOut':function(_0x264ed4){
return-_0x264ed4*(_0x264ed4-0x2);

},'quartOut':function(_0x4bddf3){
return-(--_0x4bddf3*_0x4bddf3*_0x4bddf3*_0x4bddf3-0x1);

},'backOut':function(_0x2e307d){
return(_0x2e307d-=0x1)*_0x2e307d*(2.70158*_0x2e307d+1.70158)+0x1;

},'easeNone':function(_0x392bc7){
return _0x392bc7;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x127d8f=ig['system']['context'];
_0x127d8f['fillStyle']='#ffffff',_0x127d8f['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x127d8f=0x0;
_0x127d8f<this['objects']['length'];
_0x127d8f++){
var _0x633fce=this['objects'][_0x127d8f];
0x1<_0x633fce['alpha']&&(_0x633fce['alpha']=0x1);
if(0x0!=_0x633fce['scaleX']&&0x0!=_0x633fce['scaleY']&&0x0<_0x633fce['alpha'])this[_0x633fce['drawFunctionName']](_0x633fce);

}
}
},'drawLogoShield':function(_0x12a2e0){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x4d75a1=this['logoCanvas']['getContext']('2d'),_0x1de251=this['logoCacheSize'],_0x1c7b4c=this['logoCacheSize'],_0x2338ee=0x0,_0x59fdd6=0x0;
_0x4d75a1['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x4d75a1['save'](),_0x4d75a1['fillStyle']='#e35026',_0x4d75a1['beginPath'](),_0x4d75a1['moveTo'](_0x2338ee+0.06*_0x1de251,_0x59fdd6),_0x4d75a1['lineTo'](_0x2338ee+0.94*_0x1de251,_0x59fdd6),_0x4d75a1['lineTo'](_0x2338ee+0.86*_0x1de251,_0x59fdd6+0.89*_0x1c7b4c),_0x4d75a1['lineTo'](_0x2338ee+0.5*_0x1de251,_0x59fdd6+_0x1c7b4c),_0x4d75a1['lineTo'](_0x2338ee+0.14*_0x1de251,_0x59fdd6+0.89*_0x1c7b4c),_0x4d75a1['closePath'](),_0x4d75a1['fill'](),_0x4d75a1['fillStyle']='#ee652b',_0x4d75a1['beginPath'](),_0x4d75a1['moveTo'](_0x2338ee+0.5*_0x1de251,_0x59fdd6+0.07*_0x1c7b4c),_0x4d75a1['lineTo'](_0x2338ee+0.86*_0x1de251,_0x59fdd6+0.07*_0x1c7b4c),_0x4d75a1['lineTo'](_0x2338ee+0.79*_0x1de251,_0x59fdd6+0.84*_0x1c7b4c),_0x4d75a1['lineTo'](_0x2338ee+0.5*_0x1de251,_0x59fdd6+0.92*_0x1c7b4c),_0x4d75a1['closePath'](),_0x4d75a1['fill'](),_0x4d75a1['restore']();

}_0x1de251=_0x12a2e0['width']*_0x12a2e0['scaleX'],_0x1c7b4c=_0x12a2e0['height']*_0x12a2e0['scaleY'],_0x2338ee=ig['system']['width']/0x2+_0x12a2e0['x']-_0x1de251/0x2,_0x59fdd6=ig['system']['height']/0x2+_0x12a2e0['y']-_0x1c7b4c/0x2,_0x4d75a1=ig['system']['context'],_0x4d75a1['globalAlpha']=_0x12a2e0['alpha'],_0x4d75a1['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x2338ee,_0x59fdd6,_0x1de251,_0x1c7b4c),_0x4d75a1['globalAlpha']=0x1;

},'drawLetterM':function(_0xa79c0){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x37a7ba=this['mCanvas']['getContext']('2d'),_0x3fc08=this['logoCacheSize'],_0x14928b=this['logoCacheSize'],_0xf3e0dc=0x0,_0x4e8426=0x0;
_0x37a7ba['save'](),_0x37a7ba['fillStyle']='#ffffff',_0x37a7ba['beginPath'](),_0x37a7ba['moveTo'](_0xf3e0dc+0.25*_0x3fc08,_0x4e8426+0.2*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.4*_0x3fc08,_0x4e8426+0.2*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.5*_0x3fc08,_0x4e8426+0.37*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.6*_0x3fc08,_0x4e8426+0.2*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.75*_0x3fc08,_0x4e8426+0.2*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.75*_0x3fc08,_0x4e8426+0.7*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.6*_0x3fc08,_0x4e8426+0.7*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.6*_0x3fc08,_0x4e8426+0.45*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.5*_0x3fc08,_0x4e8426+0.63*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.4*_0x3fc08,_0x4e8426+0.45*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.4*_0x3fc08,_0x4e8426+0.7*_0x14928b),_0x37a7ba['lineTo'](_0xf3e0dc+0.25*_0x3fc08,_0x4e8426+0.7*_0x14928b),_0x37a7ba['closePath'](),_0x37a7ba['fill'](),_0x37a7ba['restore']();

}_0x37a7ba=ig['system']['context'],_0x3fc08=_0xa79c0['width']*_0xa79c0['scaleX'],_0x14928b=_0xa79c0['height']*_0xa79c0['scaleY'],_0xf3e0dc=ig['system']['width']/0x2+_0xa79c0['x']-_0x3fc08/0x2,_0x4e8426=ig['system']['height']/0x2+_0xa79c0['y']-_0x14928b/0x2,_0x37a7ba['globalAlpha']=_0xa79c0['alpha'],_0x37a7ba['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0xf3e0dc,_0x4e8426,_0x3fc08,_0x14928b),_0x37a7ba['globalAlpha']=0x1;

},'drawText':function(_0x12edec){
if(ig['splashLogoFontLoaded']){
var _0x13e77f=ig['system']['context'],_0x1bca50=_0x12edec['height']*_0x12edec['scaleY'],_0x3b0440=ig['system']['width']/0x2+_0x12edec['x'],_0x14737b=ig['system']['height']/0x2+_0x12edec['y'];
_0x13e77f['save'](),_0x13e77f['globalAlpha']=_0x12edec['alpha'],_0x12edec=Math['round'](0x73/0x98*_0x1bca50);
var _0x1421a4=Math['round'](0x3e/0x98*_0x1bca50);
_0x13e77f['textAlign']='left',_0x13e77f['fillStyle']='#316198',_0x13e77f['font']=_0x12edec+'px\x20logofont',_0x13e77f_0x13e77f['font']=_0x1421a4+'px\x20logofont',_0x13e77f['fillText']('HTML5\x20gaming\x20solutions',_0x3b0440-0.02*_0x1421a4,_0x14737b+_0x1bca50-0.1*_0x1421a4),_0x13e77f['globalAlpha']=0x1,_0x13e77f['restore']();

}
},'drawCover':function(_0x307077){
var _0x35cd53=ig['system']['context'],_0x4ebf02=ig['system']['width']/0x2+_0x307077['x'],_0x4ab7b8=ig['system']['height']/0x2+_0x307077['y'];
_0x35cd53['save'](),_0x35cd53['globalAlpha']=_0x307077['alpha'],_0x35cd53['fillStyle']='#ffffff',_0x35cd53['fillRect'](_0x4ebf02-ig['system']['width']/0x2,_0x4ab7b8-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x35cd53['globalAlpha']=0x1,_0x35cd53['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0xcc170=function(_0x13c82d,_0x2388ee){
document['addEventListener']?_0x13c82d['addEventListener']('scroll',_0x2388ee,!0x1):_0x13c82d['attachEvent']('scroll',_0x2388ee);

},_0x238d67=function(_0x35423f){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x35423f)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x1ba21f=function(_0x1dda4d,_0x1496d9){
_0x1dda4d['a']['style']['cssText']='max-width:none;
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
font:'+_0x1496d9+';
';

},_0x256c7b=function(_0x813334){
var _0x4deb88=_0x813334['a']['offsetWidth'],_0x4953d3=_0x4deb88+0x64;
return _0x813334['f']['style']['width']=_0x4953d3+'px',_0x813334['c']['scrollLeft']=_0x4953d3,_0x813334['b']['scrollLeft']=_0x813334['b']['scrollWidth']+0x64,_0x813334['g']!==_0x4deb88?(_0x813334['g']=_0x4deb88,!0x0):!0x1;

},_0x4d416a=function(_0x5e92db,_0x438b11){
function _0x1e2941(){
var _0x3f7049=_0x3762a2;
_0x256c7b(_0x3f7049)&&_0x3f7049['a']['parentNode']&&_0x438b11(_0x3f7049['g']);

}var _0x3762a2=_0x5e92db;
_0xcc170(_0x5e92db['b'],_0x1e2941),_0xcc170(_0x5e92db['c'],_0x1e2941),_0x256c7b(_0x5e92db);

},_0xf23484=function(_0x143e25,_0x5f18e0){
var _0xf687ef=_0x5f18e0||{

};
this['family']=_0x143e25,this['style']=_0xf687ef['style']||'normal',this['weight']=_0xf687ef['weight']||'normal',this['stretch']=_0xf687ef['stretch']||'normal';

},_0x222e3d=function(){
return null===_0x3950c3&&(_0x3950c3=!!document['fonts']),_0x3950c3;

},_0x2b0bee=function(){
if(null===_0xbb2288){
var _0x59ad3c=document['createElement']('div');
try{
_0x59ad3c['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3da706){

}_0xbb2288=''!==_0x59ad3c['style']['font'];

}return _0xbb2288;

},_0x3a5984=function(_0x31318f,_0x4f2666){
return[_0x31318f['style'],_0x31318f['weight'],_0x2b0bee()?_0x31318f['stretch']:'','100px',_0x4f2666]['join']('\x20');

},_0x270755=null,_0x71b912=null,_0xbb2288=null,_0x3950c3=null;
_0xf23484['prototype']['load']=function(_0x176af0,_0x5ac0a9){
var _0x4d9ebf=this,_0x5cf6b2=_0x176af0||'BESbswy',_0x5ab270=0x0,_0x17679d=_0x5ac0a9||0xbb8,_0x159fd9=new Date()['getTime']();
return new Promise(function(_0x48587c,_0x200145){
var _0x506199;
if(_0x506199=_0x222e3d())null===_0x71b912&&(_0x222e3d()&&/Apple/['test'](window['navigator']['vendor'])?(_0x506199=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x71b912=!!_0x506199&&0x25b>parseInt(_0x506199[0x1],0xa)):_0x71b912=!0x1),_0x506199=!_0x71b912;
if(_0x506199){
_0x506199=new Promise(function(_0x479646,_0x24ee56){
function _0x4b13a6(){
new Date()['getTime']()-_0x159fd9>=_0x17679d?_0x24ee56(Error(''+_0x17679d+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3a5984(_0x4d9ebf,'\x22'+_0x4d9ebf['family']+'\x22'),_0x5cf6b2)['then'](function(_0x4d4af1){
0x1<=_0x4d4af1['length']?_0x479646():setTimeout(_0x4b13a6,0x19);

},_0x24ee56);

}_0x4b13a6();

});
var _0x3e98bb=new Promise(function(_0x33ed94,_0x57b12d){
_0x5ab270=setTimeout(function(){
_0x57b12d(Error(''+_0x17679d+'ms\x20timeout\x20exceeded'));

},_0x17679d);

});
Promise['race']([_0x3e98bb,_0x506199])['then'](function(){
clearTimeout(_0x5ab270),_0x48587c(_0x4d9ebf);

},_0x200145);

}else{
var _0x1fa9ed=function(){
function _0x28b184(){
var _0x1f5551;
if(_0x1f5551=-0x1!=_0x7ad494&&-0x1!=_0x540421||-0x1!=_0x7ad494&&-0x1!=_0x2338b7||-0x1!=_0x540421&&-0x1!=_0x2338b7)(_0x1f5551=_0x7ad494!=_0x540421&&_0x7ad494!=_0x2338b7&&_0x540421!=_0x2338b7)||(null===_0x270755&&(_0x1f5551=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x270755=!!_0x1f5551&&(0x218>parseInt(_0x1f5551[0x1],0xa)||0x218===parseInt(_0x1f5551[0x1],0xa)&&0xb>=parseInt(_0x1f5551[0x2],0xa))),_0x1f5551=_0x270755&&(_0x7ad494==_0x149c09&&_0x540421==_0x149c09&&_0x2338b7==_0x149c09||_0x7ad494==_0x40fe28&&_0x540421==_0x40fe28&&_0x2338b7==_0x40fe28||_0x7ad494==_0x21270e&&_0x540421==_0x21270e&&_0x2338b7==_0x21270e)),_0x1f5551=!_0x1f5551;
_0x1f5551&&(_0xb32a05['parentNode']&&_0xb32a05['parentNode']['removeChild'](_0xb32a05),clearTimeout(_0x5ab270),_0x48587c(_0x4d9ebf));

}function _0xf1f4fe(){
if(new Date()['getTime']()-_0x159fd9>=_0x17679d)_0xb32a05['parentNode']&&_0xb32a05['parentNode']['removeChild'](_0xb32a05),_0x200145(Error(''+_0x17679d+'ms\x20timeout\x20exceeded'));
else{
var _0x3ccb0d=document['hidden'];
if(!0x0===_0x3ccb0d||void 0x0===_0x3ccb0d)_0x7ad494=_0x7791c['a']['offsetWidth'],_0x540421=_0x249300['a']['offsetWidth'],_0x2338b7=_0x148f58['a']['offsetWidth'],_0x28b184();
_0x5ab270=setTimeout(_0xf1f4fe,0x32);

}
}var _0x7791c=new _0x238d67(_0x5cf6b2),_0x249300=new _0x238d67(_0x5cf6b2),_0x148f58=new _0x238d67(_0x5cf6b2),_0x7ad494=-0x1,_0x540421=-0x1,_0x2338b7=-0x1,_0x149c09=-0x1,_0x40fe28=-0x1,_0x21270e=-0x1,_0xb32a05=document['createElement']('div');
_0xb32a05['dir']='ltr',_0x1ba21f(_0x7791c,_0x3a5984(_0x4d9ebf,'sans-serif')),_0x1ba21f(_0x249300,_0x3a5984(_0x4d9ebf,'serif')),_0x1ba21f(_0x148f58,_0x3a5984(_0x4d9ebf,'monospace')),_0xb32a05['appendChild'](_0x7791c['a']),_0xb32a05['appendChild'](_0x249300['a']),_0xb32a05['appendChild'](_0x148f58['a']),document['body']['appendChild'](_0xb32a05),_0x149c09=_0x7791c['a']['offsetWidth'],_0x40fe28=_0x249300['a']['offsetWidth'],_0x21270e=_0x148f58['a']['offsetWidth'],_0xf1f4fe(),_0x4d416a(_0x7791c,function(_0x3f02df){
_0x7ad494=_0x3f02df,_0x28b184();

}),_0x1ba21f(_0x7791c,_0x3a5984(_0x4d9ebf,'\x22'+_0x4d9ebf['family']+'\x22,sans-serif')),_0x4d416a(_0x249300,function(_0x5e1ca6){
_0x540421=_0x5e1ca6,_0x28b184();

}),_0x1ba21f(_0x249300,_0x3a5984(_0x4d9ebf,'\x22'+_0x4d9ebf['family']+'\x22,serif')),_0x4d416a(_0x148f58,function(_0x1298cb){
_0x2338b7=_0x1298cb,_0x28b184();

}),_0x1ba21f(_0x148f58,_0x3a5984(_0x4d9ebf,'\x22'+_0x4d9ebf['family']+'\x22,monospace'));

};
document['body']?_0x1fa9ed():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x204c1d(){
document['removeEventListener']('DOMContentLoaded',_0x204c1d),_0x1fa9ed();

}):document['attachEvent']('onreadystatechange',function _0x3dd25f(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3dd25f),_0x1fa9ed();

});

}
});

},'object'===typeof module?module['exports']=_0xf23484:(window['FontFaceObserver']=_0xf23484,window['FontFaceObserver']['prototype']['load']=_0xf23484['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0xf23484=document['createElement']('style'),_0xf23484['type']='text/css',_0xf23484['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0xf23484),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.background-animated')['requires']('impact.entity')['defines'](function(){
new ig['Timer'](),EntityBackgroundAnimated=ig['Entity']['extend']({
'zIndex':0x5,'gameIsPause':!0x1,'backgroundImage':new ig['Image']('media/graphics/game/background.png'),'sunlightImage':new ig['Image']('media/graphics/game/background-sunlight.png'),'init':function(_0x375493,_0x1d2f4e,_0x46d4de){
this['parent'](_0x375493,_0x1d2f4e,_0x46d4de),this['size']={
'x':this['backgroundImage']['width'],'y':this['backgroundImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['backgroundImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0),this['sunlightAnim']=new ig['Animation'](new ig['AnimationSheet'](this['sunlightImage']['path'],this['sunlightImage']['width'],this['sunlightImage']['height']),0x0,[0x0],!0x0),this['sunlightAnim']['angle']=0x6*Math['random'](),ig['game']['DuckHunterInGame']=this;

},'update':function(){
this['parent'](),this['sunlightAnim']['angle']+=0.0002,this['sunlightAnim']['update']();

},'draw':function(){
this['parent'](),this['sunlightAnim']['draw'](ig['system']['realWidth']/0x2-this['sunlightImage']['width']/0x2,ig['system']['realHeight']/0x2-this['sunlightImage']['height']/0x2);

},'initializeUI':function(){

}
});

});
function _SHUFFLE_ARRAY_(_0x48ffff){
for(var _0x4c102b=_0x48ffff['length'],_0x3e63c4,_0x493b2d;
0x0!==_0x4c102b;
)_0x493b2d=Math['floor'](Math['random']()*_0x4c102b),_0x4c102b-=0x1,_0x3e63c4=_0x48ffff[_0x4c102b],_0x48ffff[_0x4c102b]=_0x48ffff[_0x493b2d],_0x48ffff[_0x493b2d]=_0x3e63c4;
return _0x48ffff;

}function _FITSTRING(_0x5cedf5,_0x4a4fbf){
return _0x4a4fbf=_0x4a4fbf||0x14,_0x5cedf5['split'](/\s+/)['reduce'](function(_0x84ba94,_0x2243c8){
return _0x84ba94['length']&&(_0x84ba94[_0x84ba94['length']-0x1]+'\x20'+_0x2243c8)['length']<=_0x4a4fbf?_0x84ba94[_0x84ba94['length']-0x1]+='\x20'+_0x2243c8:_0x84ba94['push'](_0x2243c8),_0x84ba94;

},[]);

}ig['baked']=!0x0,ig['module']('game.entities.panels.panel-settings')['requires']('impact.entity')['defines'](function(){
var _0x447f76=0x0;
EntitySettingsPanel=ig['Entity']['extend']({
'zIndex':0x64,'buttons':{

},'otherEntities':{

},'buttonImages':[new ig['Image']('media/graphics/game/ingame/btn-home.png'),new ig['Image']('media/graphics/game/ingame/btn-replay.png'),new ig['Image']('media/graphics/game/ingame/btn-resume.png'),new ig['Image']('media/graphics/game/button-idle.png')],'opacity':0x0,'backgroundImage':new ig['Image']('media/graphics/game/menu/panel-settings.png'),'init':function(_0x3e333d,_0x44a01d,_0x293e9a){
this['parent'](_0x3e333d,_0x44a01d,_0x293e9a),_0x447f76=ig['system']['realWidth'],this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0x64),this['size']={
'x':this['backgroundImage']['width'],'y':this['backgroundImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['backgroundImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0),this['spawnAndSetupEntities'](),ig['game']['settingsPanel']=this;

},'spawnAndSetupEntities':function(){
var _0x5e16ab=this;
this['buttons']={

},this['isPauseGame']?(this['buttons']['menuBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'onReleased':function(){
_0x5e16ab['fadeOut']({
'callback':function(){
ig['game']['director']['jumpTo'](LevelMenu);

}
});

}
}),this['buttons']['retryBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x1],'onReleased':function(){
_0x5e16ab['fadeOut']({
'callback':function(){
ig['game']['director']['jumpTo'](LevelInGame);

}
});

}
}),this['buttons']['resumeBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x2],'onReleased':function(){
_0x5e16ab['fadeOut']({
'callback':function(){
ig['game']['DuckHunterInGame']['pauseGame'](!0x1);

}
});

}
})):this['buttons']['homeBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'onReleased':function(){
_0x5e16ab['fadeOut']({
'callback':function(){
ig['game']['DuckHunterMenu']['goToState']('HERE');

}
});

}
}),this['otherEntities']={
'bgmVolume':ig['game']['spawnEntity'](EntityVolumeSlider,-_0x447f76,0x0,{
'isBgm':!0x0,'_parent':this
}),'sfxVolume':ig['game']['spawnEntity'](EntityVolumeSlider,-_0x447f76,0x0,{
'isBgm':!0x1,'_parent':this
})
};

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'],this['otherEntities']['bgmVolume']['opacity']=this['opacity'],this['otherEntities']['sfxVolume']['opacity']=this['opacity'],this['isPauseGame']?(this['buttons']['menuBtn']['opacity']=this['opacity'],this['buttons']['retryBtn']['opacity']=this['opacity'],this['buttons']['resumeBtn']['opacity']=this['opacity']):this['buttons']['homeBtn']['opacity']=this['opacity'];

},'draw':function(){
var _0xbbbaf7=ig['system']['context'],_0x14a727=0x14,_0x4c7a97=_STRINGS['fontStyles'][0x0],_0x15fd3e=_STRINGS['fontColors'][0x1],_0x32a32d=0x0,_0x517101=0x0;
this['parent'](),_0xbbbaf7['save'](),_0xbbbaf7['globalAlpha']=this['opacity'];
var _0x5e2b85=this['isPauseGame']?_STRINGS['Game']['Pause']:_STRINGS['Game']['Settings'],_0x14a727=0x96,_0x32a32d=this['pos']['x']+this['size']['x']/0x2,_0x517101=this['pos']['y']+_0x14a727-0x14;
_0xbbbaf7['textAlign']='center',_0xbbbaf7['font']=_0x14a727+'px\x20'+_0x4c7a97,_0xbbbaf7['fillStyle']=_STRINGS['fontColors'][0x0],_0xbbbaf7['font']=_0x14a727+'px\x20'+_0x4c7a97,_0xbbbaf7['fillStyle']=_0x15fd3e,_0xbbbaf7['fillText'](_0x5e2b85,_0x32a32d,_0x517101),_0xbbbaf7['restore']();

},'fadeIn':function(_0xf92699){
this['_isTweening']||(_0xf92699=_0xf92699||{

},this['_isTweening']=!0x0,this['opacity']=0x0,this['pos']=this['isPauseGame']?{
'x':ig['system']['realWidth']/0x2-this['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['size']['y']/0x2+0x14
}:{
'x':ig['system']['realWidth']/0x2-this['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['size']['y']/0x2
},new ig['TweenDef'](this)['to']({
'opacity':0x1
},0x1f4)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
delete this['_isTweening'],_0xf92699['callback']?_0xf92699['callback']():'';

}['bind'](this))['start'](),this['otherEntities']['bgmVolume']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.43*this['otherEntities']['bgmVolume']['size']['x']+0x28,'y':this['pos']['y']+this['size']['y']/0x2-this['otherEntities']['bgmVolume']['size']['y']/0x2-0x32
},this['otherEntities']['sfxVolume']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-0.43*this['otherEntities']['sfxVolume']['size']['x']+0x28,'y':this['pos']['y']+this['size']['y']/0x2-this['otherEntities']['sfxVolume']['size']['y']/0x2+0x82
},this['isPauseGame']?(this['buttons']['menuBtn']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['buttons']['menuBtn']['size']['x']/0x2-0xdc,'y':this['pos']['y']+this['size']['y']-0.6*this['buttons']['menuBtn']['size']['y']
},this['buttons']['resumeBtn']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['buttons']['resumeBtn']['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']-0.6*this['buttons']['resumeBtn']['size']['y']
},this['buttons']['retryBtn']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['buttons']['retryBtn']['size']['x']/0x2+0xdc,'y':this['pos']['y']+this['size']['y']-0.6*this['buttons']['retryBtn']['size']['y']
}):this['buttons']['homeBtn']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['buttons']['homeBtn']['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']-0.6*this['buttons']['homeBtn']['size']['y']
});

},'fadeOut':function(_0x180bce){
if(!this['_isTweening']){
_0x180bce=_0x180bce||{

},this['_isTweening']=!0x0,this['opacity']=0x1;
var _0x1cf389=this;
new ig['TweenDef'](this)['to']({
'opacity':0x0
},0x1f4)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
delete this['_isTweening'],_0x180bce['callback']?_0x180bce['callback']():'',this['pos']=this['otherEntities']['bgmVolume']['pos']=this['otherEntities']['sfxVolume']['pos']={
'x':-0x3e7,'y':-0x3e7
},_0x1cf389['isPauseGame']?this['buttons']['menuBtn']['pos']=this['buttons']['retryBtn']['pos']=this['buttons']['resumeBtn']['pos']={
'x':-0x3e7,'y':-0x3e7
}:this['buttons']['homeBtn']['pos']={
'x':-0x3e7,'y':-0x3e7
};

}['bind'](this))['start']();

}
}
}),EntityVolumeSlider=EntityButton['extend']({
'zIndex':0x64,'size':{
'x':0x1e4,'y':0x22
},'animSheet':new ig['AnimationSheet']('media/graphics/game/menu/volume-bar01.png',0x1e4,0x22),'sliderBarImage':new ig['Image']('media/graphics/game/menu/volume-bar02.png'),'sliderImage':new ig['Image']('media/graphics/game/menu/volume-draggable.png'),'sfxImage':new ig['Image']('media/graphics/game/menu/icon-sound-sfx.png'),'bgmImage':new ig['Image']('media/graphics/game/menu/icon-sound-bg.png'),'value':0x1,'init':function(_0x4b2979,_0xddaf6f,_0x25e97c){
this['parent'](_0x4b2979,_0xddaf6f,_0x25e97c),this['addAnim']('idle',0x1,[0x0]),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0x21e19e0c9bab2400000),_0x4b2979=ig['game']['io']['storage']['get']('duck-hunter-sfxVolume')||0x1,_0xddaf6f=ig['game']['io']['storage']['get']('duck-hunter-bgmVolume')||0x1,this['value']=this['isBgm']?_0xddaf6f:_0x4b2979,_0x4b2979=new ig['AnimationSheet'](this['sliderImage']['path'],this['sliderImage']['width'],this['sliderImage']['height']),this['sliderImageAnim']=new ig['Animation'](_0x4b2979,0x0,[0x0]);

},'clicking':function(){
var _0x379121=ig['game']['io']['getClickPos']()['x'],_0x5919d3=ig['game']['io']['getClickPos']()['y'];
_0x379121>=this['pos']['x']&&_0x379121<=this['pos']['x']+this['size']['x']&&(_0x5919d3>=this['pos']['y']&&_0x5919d3<=this['pos']['y']+this['size']['y'])&&(this['value']=(_0x379121-this['pos']['x'])/this['size']['x'],_0x379121=Math['round'](0x64*this['value'])/0x64,0.0001>_0x379121&&(_0x379121=0.0001),this['isBgm']?(ig['game']['io']['storage']['set']('duck-hunter-bgmVolume',_0x379121),ig['soundHandler']['bgmPlayer']['volume'](_0x379121)):(ig['game']['io']['storage']['set']('duck-hunter-sfxVolume',_0x379121),ig['soundHandler']['sfxPlayer']['volume'](_0x379121)));

},'released':function(){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['quack']);

},'clicked':function(){

},'update':function(){
this['parent']();

},'draw':function(){
var _0x4174a2=ig['system']['context'],_0x51ccaf=0x0,_0x3887b6=0x0;
this['parent'](),_0x4174a2['save'](),_0x4174a2['globalAlpha']=this['_parent']['opacity'];
var _0x51ccaf=this['pos']['x'],_0x3887b6=this['pos']['y'],_0xaddf6=this['sliderBarImage'];
_0x4174a2['drawImage'](_0xaddf6['data'],0x0,0x0,_0xaddf6['width']*this['value'],_0xaddf6['height'],_0x51ccaf,_0x3887b6,_0xaddf6['width']*this['value'],_0xaddf6['height']),_0x51ccaf=this['pos']['x']-1.4*this['bgmImage']['width'],_0x3887b6=this['pos']['y'],this['isBgm']?(_0xaddf6=new ig['AnimationSheet'](this['bgmImage']['path'],this['bgmImage']['width'],this['bgmImage']['height']),_0xaddf6=new ig['Animation'](_0xaddf6,0x0,[0x0]),_0xaddf6['alpha']=this['opacity'],_0xaddf6['draw'](_0x51ccaf-0x0,_0x3887b6-0.35*this['bgmImage']['height'])):(_0xaddf6=new ig['AnimationSheet'](this['sfxImage']['path'],this['sfxImage']['width'],this['sfxImage']['height']),_0xaddf6=new ig['Animation'](_0xaddf6,0x0,[0x0]),_0xaddf6['alpha']=this['opacity'],_0xaddf6['draw'](_0x51ccaf,_0x3887b6+this['size']['y']/0x2-0.4*this['sfxImage']['height'])),_0x51ccaf=this['pos']['x'],_0x3887b6=this['pos']['y'],this['sliderImageAnim']['alpha']=this['_parent']['opacity'],this['sliderImageAnim']['draw'](_0x51ccaf+this['sliderBarImage']['width']*this['value']-0.5*this['sliderImage']['width'],_0x3887b6+this['size']['y']/0x2-0.3*this['sfxImage']['height']),_0x4174a2['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.logo')['requires']('impact.entity')['defines'](function(){
EntityMenuLogo=ig['Entity']['extend']({
'zIndex':0x7,'opacity':0x1,'logoImage':new ig['Image']('media/graphics/game/menu/title.png'),'init':function(_0x1a5df0,_0x5b8e6b,_0xbae6c1){
this['parent'](_0x1a5df0,_0x5b8e6b,_0xbae6c1),this['size']={
'x':this['logoImage']['width'],'y':this['logoImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['logoImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0);

},'update':function(){
this['parent']();

},'draw':function(){
var _0x10d999=ig['system']['context'];
_0x10d999['save'](),_0x10d999['globalAlpha']=this['opacity'],this['parent'](),_0x10d999['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.menu')['requires']('impact.entity','game.entities.panels.panel-settings','game.entities.menu.logo')['defines'](function(){
EntityMenu=ig['Entity']['extend']({
'zIndex':0x5,'buttonImages':[new ig['Image']('media/graphics/game/button-idle.png')],'init':function(_0x3f5450,_0x20341e,_0x443910){
this['parent'](_0x3f5450,_0x20341e,_0x443910),this['initializeUI'](),ig['game']['DuckHunterMenu']=this;

},'initializeUI':function(){
this['otherChilds']={

},this['otherChilds']['logo']=ig['game']['spawnEntity'](EntityMenuLogo,-0x3e7,-0x3e7,{
'_parent':this
}),this['otherChilds']['logo']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['otherChilds']['logo']['size']['x']/0x2,'y':0x19
}
}),this['buttons']={

},this['buttons']['btnPlay']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'btnText':_STRINGS['Game']['BtnPlay'],'onReleased':function(){
!this['panels']['panelSettings']['_isTweening']&&!this['buttons']['btnPlay']['_isTweening']&&this['goToState']('GAME');

}['bind'](this)
}),this['buttons']['btnPlay']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['buttons']['btnPlay']['size']['x']/0x2-1.3*this['buttons']['btnPlay']['size']['x'],'y':ig['system']['realHeight']-this['buttons']['btnPlay']['size']['y']-0x64
}
}),this['buttons']['btnSettings']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'btnText':_STRINGS['Game']['BtnSettings'],'onReleased':function(){
!this['panels']['panelSettings']['_isTweening']&&!this['buttons']['btnSettings']['_isTweening']&&this['goToState']('SETTINGS');

}['bind'](this)
}),this['buttons']['btnSettings']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['buttons']['btnSettings']['size']['x']/0x2,'y':ig['system']['realHeight']-this['buttons']['btnSettings']['size']['y']-0x64
}
}),this['buttons']['btnMoreGames']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'btnText':_STRINGS['Game']['BtnMoreGames'],'onReleased':function(){

}['bind'](this)
}),this['buttons']['btnMoreGames']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['buttons']['btnMoreGames']['size']['x']/0x2+1.3*this['buttons']['btnMoreGames']['size']['x'],'y':ig['system']['realHeight']-this['buttons']['btnMoreGames']['size']['y']-0x64
}
}),this['buttons']['btnMoreGames']['initMoreGamesButton'](),this['panels']={

},this['panels']['panelSettings']=ig['game']['spawnEntity'](EntitySettingsPanel,-0x3e7,-0x3e7,{
'_parent':this
});

},'goToState':function(_0x519234){
switch(_0x519234){
case'HERE':this['disableAllButtons'](!0x1),this['fadeInOutAllChildren'](!0x0);
break;
case'SETTINGS':this['disableAllButtons'](!0x0),this['fadeInOutAllChildren'](!0x1,function(){
this['panels']['panelSettings']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['panels']['panelSettings']['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['panels']['panelSettings']['size']['y']/0x2+0x2*this['panels']['panelSettings']['size']['y']+0xf
}
});

}['bind'](this));
break;
case'GAME':ig['game']['director']['jumpTo'](LevelInGame);
break;
default:console['error']('STATE\x20IS\x20INVALID,\x20CHECK\x20CODES!');

}
},'disableAllButtons':function(_0x4db849){
_0x4db849=_0x4db849?!0x0:!0x1;
for(var _0x3f70da in this['buttons'])this['buttons'][_0x3f70da]['disable']=_0x4db849;
_SETTINGS['MoreGames']['Enabled']&&this['buttons']['btnMoreGames']['enableMoreGames'](!_0x4db849);

},'fadeInOutAllChildren':function(_0x5b5954,_0x32d3c5){
if(_0x5b5954){
this['otherChilds']['logo']['fadeIn']();
for(var _0xfe9ba4 in this['buttons'])this['buttons'][_0xfe9ba4]['fadeIn']();

}else{
for(_0xfe9ba4 in(this['otherChilds']['logo']['fadeOut']({
'callback':_0x32d3c5
}),this['buttons']))this['buttons'][_0xfe9ba4]['fadeOut']();

}
},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.background-animated','game.entities.menu.menu','game.entities.pointer')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityPointerSelector','x':0x32,'y':0x32
},{
'type':'EntityBackgroundAnimated','x':0x0,'y':0x0,'settings':{

}
},{
'type':'EntityMenu','x':0x0,'y':0x0,'settings':{

}
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.duck')['requires']('impact.entity')['defines'](function(){
new ig['Timer'](),EntityDuck=ig['Entity']['extend']({
'zIndex':0x6,'gameIsPause':!0x1,'imgWidth':0x27f,'imgHeight':0x22b,'duckAddScore':0x0,'moveX':0x0,'moveY':0x0,'DUCK_SCORE':0xa,'DUCK_PER_10_DIS':0x5,'DUCK_MIN_SPEED':0x5,'DUCK_MAX_SPEED':0xa,'duckImage':new ig['Image']('media/graphics/game/ingame/duck.png'),'duckReverseImage':new ig['Image']('media/graphics/game/ingame/duck-reverse.png'),'init':function(_0x510189,_0x251999,_0x208ce6){
this['parent'](_0x510189,_0x251999,_0x208ce6),this['_duckid']=_MAKE_UNIQUE_ID(),this['size']={
'x':0x27f,'y':0x22b
},this['flyToLeft']?(this['animSheet']=new ig['AnimationSheet'](this['duckReverseImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('fly',0.2,[0x5,0x4],!0x1),this['addAnim']('hit',0.065,[0x3,0x2,0x1,0x0],!0x0)):(this['animSheet']=new ig['AnimationSheet'](this['duckImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('fly',0.2,[0x0,0x1],!0x1),this['addAnim']('hit',0.065,[0x2,0x3,0x4,0x5],!0x0)),this['duckDistance']=this['duckDistance']||0x14,_0x510189=0.8*ig['system']['realHeight']-0.2*ig['system']['realHeight'],_0x251999=this['duckDistance']-ig['game']['DuckHunterInGame']['MIN_DUCK_DISTANCE'],_0x208ce6=ig['game']['DuckHunterInGame']['MAX_DUCK_DISTANCE']-ig['game']['DuckHunterInGame']['MIN_DUCK_DISTANCE'],maxScale=0.85,scale=maxScale*(_0x251999/_0x208ce6),this['setScale'](scale,scale),this['imgWidth']*=scale,this['imgHeight']*=scale,this['duckAddScore']=this['DUCK_SCORE']+this['DUCK_PER_10_DIS']*parseInt((ig['game']['DuckHunterInGame']['MAX_DUCK_DISTANCE']-_0x251999)/0x10),this['flyToLeft']?(this['pos']={
'x':ig['system']['realWidth']+this['imgWidth'],'y':Math['random']()*_0x510189+0.2*ig['system']['realHeight']
},this['flyToLeftAnim']()):(this['pos']={
'x':-this['imgWidth'],'y':Math['random']()*_0x510189+0.2*ig['system']['realHeight']
},this['flyToRightAnim']());

},'update':function(){
this['parent'](),!this['isHit']&&'PAUSE'!=ig['game']['DuckHunterInGame']['gameStatus']&&(this['pos']['x']+=this['moveX'],this['pos']['y']+=this['moveY']);

},'draw':function(){
var _0x32e589=ig['system']['context'];
_0x32e589['save'](),this['parent'](),_0x32e589['restore']();

},'flyToLeftAnim':function(){
this['moveX']=-(Math['random']()*(this['DUCK_MAX_SPEED']-this['DUCK_MIN_SPEED'])+this['DUCK_MIN_SPEED']),this['moveY']=-0x1,setTimeout(this['duckDies']['bind'](this),0x2ee0);

},'flyToRightAnim':function(){
this['moveX']=Math['random']()*(this['DUCK_MAX_SPEED']-this['DUCK_MIN_SPEED'])+this['DUCK_MIN_SPEED'],this['moveY']=-0x1,setTimeout(this['duckDies']['bind'](this),0x2ee0);

},'isWithinHitRange':function(_0x59d6a1,_0x5371ae){
return _0x59d6a1>=this['pos']['x']+0.2*this['imgWidth']&&_0x59d6a1<=this['pos']['x']+0.2*this['imgWidth']+0.6*this['imgWidth']&&_0x5371ae>=this['pos']['y']+0.2*this['imgHeight']&&_0x5371ae<=this['pos']['y']+0.2*this['imgHeight']+0.6*this['imgHeight']?!0x0:!0x1;

},'bulletHit':function(){
this['isHit']||(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['duckDies']),this['isHit']=!0x0,this['currentAnim']=this['anims']['hit'],this['currentAnim']['rewind'](),ig['game']['DuckHunterInGameHud']['displayMessage']('+'+this['duckAddScore'],0x2,{
'x':this['pos']['x']+this['imgWidth']/0x2,'y':this['pos']['y']+this['imgHeight']/0x2
}),ig['game']['DuckHunterInGame']['duckKilled'](this['duckAddScore']),setTimeout(function(){
this['duckDies']();

}['bind'](this),0x1f4));

},'duckDies':function(){
if(!this['isDead']){
var _0x3b30f6=ig['game']['DuckHunterInGame']['ducks'];
if(_0x3b30f6){
for(var _0x22cd77=_0x3b30f6['length']-0x1;
0x0<=_0x22cd77;
_0x22cd77--)this['_duckid']===_0x3b30f6[_0x22cd77]['_duckid']&&_0x3b30f6['splice'](_0x22cd77,0x1);
this['isDead']=!0x0,this['kill'](),this['pos']={
'x':-0x270f
};

}
}
}
});

});
function _MAKE_UNIQUE_ID(){
for(var _0x15ef4f='',_0x280627=0x0;
0x16>_0x280627;
_0x280627++)_0x15ef4f+='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'['charAt'](Math['floor'](0x3e*Math['random']()));
return _0x15ef4f;

}ig['baked']=!0x0,ig['module']('game.entities.panels.panel-score')['requires']('impact.entity')['defines'](function(){
EntityScorePanel=ig['Entity']['extend']({
'zIndex':0x64,'buttons':{

},'otherEntities':{

},'buttonImages':[new ig['Image']('media/graphics/game/ingame/btn-home.png'),new ig['Image']('media/graphics/game/ingame/btn-replay.png'),new ig['Image']('media/graphics/game/ingame/btn-resume.png'),new ig['Image']('media/graphics/game/button-idle.png')],'opacity':0x0,'backgroundImage':new ig['Image']('media/graphics/game/menu/panel-settings.png'),'init':function(_0x127eaf,_0x3c83be,_0x408e83){
this['parent'](_0x127eaf,_0x3c83be,_0x408e83),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0x64),this['size']={
'x':this['backgroundImage']['width'],'y':this['backgroundImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['backgroundImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0),this['spawnAndSetupEntities'](),ig['game']['scorePanel']=this;

},'spawnAndSetupEntities':function(){
var _0x401531=this;
this['buttons']={

},this['buttons']['menuBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'onReleased':function(){
_0x401531['fadeOut']({
'callback':function(){
ig['game']['director']['jumpTo'](LevelMenu);

}
});

}
}),this['buttons']['retryBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x1],'onReleased':function(){
_0x401531['fadeOut']({
'callback':function(){
ig['game']['director']['jumpTo'](LevelInGame);

}
});

}
}),this['buttons']['resumeBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x2],'onReleased':function(){
_0x401531['fadeOut']({
'callback':function(){
ig['game']['DuckHunterInGame']['pauseGame'](!0x1);

}
});

}
});

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'],this['buttons']['menuBtn']['opacity']=this['opacity'],this['buttons']['retryBtn']['opacity']=this['opacity'],this['buttons']['resumeBtn']['opacity']=this['opacity'];

},'draw':function(){
var _0x39a6cc=ig['system']['context'],_0x16eaec=0x14,_0x42ac81=_STRINGS['fontStyles'][0x0],_0xe1b4e0=_STRINGS['fontColors'][0x1],_0x429734=0x0,_0x144a5f=0x0;
this['parent'](),_0x39a6cc['save'](),_0x39a6cc['globalAlpha']=this['opacity'];
var _0x347fac=_STRINGS['Game']['TimeOut'],_0x16eaec=0x82,_0x429734=this['pos']['x']+this['size']['x']/0x2,_0x144a5f=this['pos']['y']+_0x16eaec-0x5;
_0x39a6cc['textAlign']='center',_0x39a6cc['font']=_0x16eaec+'px\x20'+_0x42ac81,_0x39a6cc['fillStyle']=_STRINGS['fontColors'][0x0],_0x39a6cc['font']=_0x16eaec+'px\x20'+_0x42ac81,_0x39a6cc['fillStyle']=_0xe1b4e0,_0x39a6cc['fillText'](_0x347fac,_0x429734,_0x144a5f),_0x144a5f=this['pos']['y']+this['size']['y']/0x2-0x78,_0x39a6cc['font']='90px\x20'+_0x42ac81,_0x39a6cc['fillStyle']=_STRINGS['fontColors'][0x1],_0x39a6cc['textAlign']='left',_0x429734=this['pos']['x']+0x3c,_0x16eaec=parseInt(0x64*(ig['game']['DuckHunterInGame']['playerKill']/ ig['game']['DuckHunterInGame']['playerBulletsFired']))||0x0,_0x39a6cc['fillText'](_STRINGS['Game']['labelAccuracy'],_0x429734,_0x144a5f),_0x39a6cc['textAlign']='right',_0x429734=this['pos']['x']+this['size']['x']-0x41,_0x39a6cc['fillText'](_0x16eaec+'%',_0x429734,_0x144a5f),_0x16eaec=0x5a,_0x144a5f=this['pos']['y']+this['size']['y']/0x2-0x1e,_0x39a6cc['font']=_0x16eaec+'px\x20'+_0x42ac81,_0x39a6cc['fillStyle']=_STRINGS['fontColors'][0x1],_0x39a6cc['textAlign']='left',_0x429734=this['pos']['x']+0x3c,_0x39a6cc['fillText'](_STRINGS['Game']['labelScore'],_0x429734,_0x144a5f),_0x39a6cc['fillText'](_STRINGS['Game']['labelHighscore'],_0x429734,_0x144a5f+_0x16eaec+0x2),_0x39a6cc['textAlign']='right',_0x429734=this['pos']['x']+this['size']['x']-0x41,_0x39a6cc['fillText'](ig['game']['DuckHunterInGame']['playerScore'],_0x429734,_0x144a5f),_0x39a6cc['fillText'](ig['game']['DuckHunterInGame']['currentHighscore'],_0x429734,_0x144a5f+_0x16eaec+0x2),_0x16eaec=0x5a,_0x144a5f=this['pos']['y']+this['size']['y']/0x2+0xb4,_0x39a6cc['font']=_0x16eaec+'px\x20'+_0x42ac81,_0x39a6cc['fillStyle']=_STRINGS['fontColors'][0x1],_0x39a6cc['textAlign']='left',_0x429734=this['pos']['x']+0x3c,_0x39a6cc['fillText'](_STRINGS['Game']['labelKill'],_0x429734,_0x144a5f),_0x39a6cc['fillText'](_STRINGS['Game']['labelBestKill'],_0x429734,_0x144a5f+_0x16eaec+0x2),_0x39a6cc['textAlign']='right',_0x429734=this['pos']['x']+this['size']['x']-0x41,_0x39a6cc['fillText'](ig['game']['DuckHunterInGame']['playerKill'],_0x429734,_0x144a5f),_0x39a6cc['fillText'](ig['game']['DuckHunterInGame']['currentmostKills'],_0x429734,_0x144a5f+_0x16eaec+0x2),_0x39a6cc['restore']();

},'fadeIn':function(_0x42171a){
this['_isTweening']||(_0x42171a=_0x42171a||{

},this['_isTweening']=!0x0,this['opacity']=0x0,this['pos']={
'x':ig['system']['realWidth']/0x2-this['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['size']['y']/0x2
},new ig['TweenDef'](this)['to']({
'opacity':0x1
},0x1f4)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
delete this['_isTweening'],_0x42171a['callback']?_0x42171a['callback']():'';

}['bind'](this))['start'](),this['buttons']['menuBtn']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['buttons']['menuBtn']['size']['x']/0x2-0xc8,'y':this['pos']['y']+this['size']['y']-0.6*this['buttons']['menuBtn']['size']['y']
},this['buttons']['retryBtn']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2-this['buttons']['retryBtn']['size']['x']/0x2+0xc8,'y':this['pos']['y']+this['size']['y']-0.6*this['buttons']['retryBtn']['size']['y']
});

},'fadeOut':function(_0x29988d){
this['_isTweening']||(_0x29988d=_0x29988d||{

},this['_isTweening']=!0x0,this['opacity']=0x1,new ig['TweenDef'](this)['to']({
'opacity':0x0
},0x1f4)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
delete this['_isTweening'],_0x29988d['callback']?_0x29988d['callback']():'',this['buttons']['menuBtn']['pos']=this['buttons']['retryBtn']['pos']=this['buttons']['resumeBtn']['pos']={
'x':-0x3e7,'y':-0x3e7
};

}['bind'](this))['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.game')['requires']('impact.entity','game.entities.buttons.button','game.entities.ingame.duck','game.entities.panels.panel-score')['defines'](function(){
var _0x4f797a=new ig['Timer'](),_0x2b07ae=new ig['Timer']();
EntityGame=ig['Entity']['extend']({
'zIndex':0x7,'gameIsPause':!0x1,'currentBullets':0x0,'chanceSpawnDuck':0x0,'killStreak':0x0,'ducks':[],'MAX_BULLET_COUNT':0x8,'MIN_DUCK_DISTANCE':0x14,'MAX_DUCK_DISTANCE':0x64,'GAME_TIME':0x3c,'DUCK_MIN_SPAWN_CHANCE':0.005,'DUCK_MAX_SPAWN_CHANCE':0.02,'HIGHSCORE_STORAGE_NAME':'DuckHunter-Highscore','MOSTKILL_STORAGE_NAME':'DuckHunter-MostKill','buttonImages':[new ig['Image']('media/graphics/game/ingame/btn-pause.png'),new ig['Image']('media/graphics/game/button-idle.png')],'crosshairImage':new ig['Image']('media/graphics/game/ingame/crosshair.png'),'crosshair2Image':new ig['Image']('media/graphics/game/ingame/crosshair2.png'),'playerScore':0x0,'playerKill':0x0,'playerTimeLeft':0x0,'playerBulletsFired':0x0,'init':function(_0x26cb07,_0x21e8fb,_0x138486){
this['parent'](_0x26cb07,_0x21e8fb,_0x138486),this['clickTime']=new ig['Timer'](),ig['game']['DuckHunterInGame']=this;

},'ready':function(){
this['initializeUI'](),this['startNewGame'](!0x0);

},'update':function(){
this['parent'](),'START'===this['gameStatus']&&(this['playerTimeLeft']-=ig['system']['tick']),0x0>this['playerTimeLeft']&&(this['playerTimeLeft']=0x0),this['gameHasStarted']&&0x1>=this['playerTimeLeft']&&this['gameOver'](),'START'===this['gameStatus']||0x2==this['currentTutorialStep']?ig['domHandler']['getElementById']('#canvas')['css']('cursor','none'):ig['domHandler']['getElementById']('#canvas')['css']('cursor','default');
var _0x41f7aa=(this['DUCK_MAX_SPAWN_CHANCE']-this['DUCK_MIN_SPAWN_CHANCE'])/this['GAME_TIME'];
this['chanceSpawnDuck']<=this['DUCK_MAX_SPAWN_CHANCE']&&(this['chanceSpawnDuck']+=_0x41f7aa*ig['system']['tick']),this['startDuckSpawning']&&(0x3<=_0x2b07ae['delta']()&&(this['spawnDuckAtRandom'](),_0x2b07ae['reset']()),Math['random']()<=this['chanceSpawnDuck']&&(this['spawnDuckAtRandom'](),_0x2b07ae['reset']())),'PAUSE'!=this['gameStatus']&&this['detectGesture']();

},'draw':function(){
var _0x5399d4=ig['system']['context'];
_0x5399d4['save'](),this['parent']();
if(!ig['ua']['mobile']&&'PAUSE'!=ig['game']['DuckHunterInGame']['gameStatus']){
var _0x2a022f=ig['game']['io']['getClickPos']()['x'],_0x40b76b=ig['game']['io']['getClickPos']()['y'];
ig['game']['DuckHunterInGame']['___fired']?this['crosshair2Image']['draw'](_0x2a022f-this['crosshair2Image']['width']/0x2,_0x40b76b-this['crosshair2Image']['height']/0x2):this['crosshairImage']['draw'](_0x2a022f-this['crosshairImage']['width']/0x2,_0x40b76b-this['crosshairImage']['height']/0x2);

}_0x5399d4['restore']();

},'initializeUI':function(){
this['buttons']={

},this['panels']={

},this['buttons']['btnGunShoot']=ig['game']['spawnEntity'](EntityGunShootClick,0x0,0x0,{
'_parent':this,'disableShake':!0x0,'disableButtonSound':!0x0
}),this['buttons']['pauseBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x0],'onReleased':function(){
this['panels']['panelPause']['_isTweening']||this['goToState']('PAUSE');

}['bind'](this)
}),this['buttons']['nextBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x1],'btnText':'','onClicked':function(){
this['buttons']['nextBtn']['_isTweening']||this['startTutorial']();

}['bind'](this)
}),this['buttons']['startBtn']=ig['game']['spawnEntity'](EntityButton,-0x3e7,-0x3e7,{
'_parent':this,'imageFile1':this['buttonImages'][0x1],'btnText':'','onClicked':function(){
this['buttons']['startBtn']['_isTweening']||this['startTutorial']();

}['bind'](this)
}),this['panels']['panelPause']=ig['game']['spawnEntity'](EntitySettingsPanel,-0x3e7,-0x3e7,{
'_parent':this,'isPauseGame':!0x0
}),this['panels']['panelScore']=ig['game']['spawnEntity'](EntityScorePanel,-0x3e7,-0x3e7,{
'_parent':this
});

},'goToState':function(_0x1550fe){
switch(_0x1550fe){
case'PAUSE':'PAUSE'!=this['gameStatus']?(this['pauseGame'](!0x0),this['panels']['panelPause']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['panels']['panelPause']['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['panels']['panelPause']['size']['y']/0x2+0x2*this['panels']['panelPause']['size']['y']+0xf
}
})):(this['pauseGame'](!0x1),this['panels']['panelPause']['fadeOut']());
break;
case'SCORE':this['disableAllButtons'](!0x0),this['fadeAllChildren'](!0x1),this['killAllDucks'](),this['pauseGame'](!0x0),this['panels']['panelScore']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['panels']['panelScore']['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['panels']['panelScore']['size']['y']/0x2+0x2*this['panels']['panelScore']['size']['y']+0xf
}
});
break;
case'GAME':break;
default:console['error']('STATE\x20IS\x20INVALID,\x20CHECK\x20CODES!');

}
},'startNewGame':function(_0xbce634){
_0xbce634?(this['playerTimeLeft']=this['GAME_TIME'],this['currentBullets']=0x0,this['startTutorial']()):(delete this['____doneFirstReload'],_0x4f797a['reset'](),this['gameHasStarted']=!0x0,this['chanceSpawnDuck']=this['DUCK_MIN_SPAWN_CHANCE'],this['gameStatus']='START',this['startDuckSpawning']=!0x0,this['playerTimeLeft']=this['GAME_TIME'],this['currentBullets']=this['MAX_BULLET_COUNT'],this['playerBulletsFired']=0x0);

},'startTutorial':function(){
this['currentTutorialStep']?this['currentTutorialStep']++:this['currentTutorialStep']=0x1;
switch(this['currentTutorialStep']){
case 0x1:this['tutorialHasStarted']=!0x0,this['showReloadMessage']=!0x1,this['notYetFirstReload']=!0x0,this['buttons']['nextBtn']['btnText']=_STRINGS['Game']['labelNext'],this['buttons']['nextBtn']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['buttons']['nextBtn']['size']['x']/0x2,'y':0.8*ig['system']['realHeight']-this['buttons']['nextBtn']['size']['y']/0x2
}
}),ig['game']['DuckHunterInGameHud']['displayTutorialMessage']([_STRINGS['Tutorial']['line1']],0x21e19e0c9bab2400000);
break;
case 0x2:this['showReloadMessage']=!0x0,this['buttons']['nextBtn']['fadeOut'](),ig['game']['DuckHunterInGameHud']['displayTutorialMessage']([],0x0);
break;
case 0x3:ig['game']['DuckHunterInGame']['hasStillShootFirst']=!0x0,this['buttons']['startBtn']['btnText']=_STRINGS['Game']['labelStartGame'],this['buttons']['startBtn']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']/0x2-this['buttons']['startBtn']['size']['x']/0x2,'y':0.8*ig['system']['realHeight']-this['buttons']['startBtn']['size']['y']/0x2
}
}),ig['game']['DuckHunterInGameHud']['displayTutorialMessage']([_STRINGS['Tutorial']['line3'],ig['ua']['mobile']?_STRINGS['Tutorial']['line4a']:_STRINGS['Tutorial']['line4b']],0x33b2e3c9fd0804000000000);
break;
case 0x4:delete ig['game']['DuckHunterInGame']['tutorialHasStarted'],this['buttons']['startBtn']['fadeOut'](),ig['game']['DuckHunterInGameHud']['displayTutorialMessage']([],0x0),ig['game']['DuckHunterInGame']['showPauseButton'](),this['startNewGame']();

}console['log']('CURRENT\x20TUTORIAL',this['currentTutorialStep']);

},'gameOver':function(){
if(!this['isGameOver']){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['quack']),this['isGameOver']=!0x0;
var _0x3cf4fa=ig['game']['io']['storage']['get'](this['HIGHSCORE_STORAGE_NAME'])||0x0,_0x458b4a=ig['game']['io']['storage']['get'](this['MOSTKILL_STORAGE_NAME'])||0x0;
_0x3cf4fa<this['playerScore']&&(_0x3cf4fa=this['playerScore']),_0x458b4a<this['playerKill']&&(_0x458b4a=this['playerKill']),ig['game']['io']['storage']['set'](this['HIGHSCORE_STORAGE_NAME'],_0x3cf4fa),ig['game']['io']['storage']['set'](this['MOSTKILL_STORAGE_NAME'],_0x458b4a),this['currentHighscore']=_0x3cf4fa,this['currentmostKills']=_0x458b4a,this['goToState']('SCORE');

}
},'pauseGame':function(_0x21afd8){
_0x21afd8?(this['gameStatus']='PAUSE',this['startDuckSpawning']=!0x1):(this['gameStatus']='START',this['startDuckSpawning']=!0x0);

},'disableAllButtons':function(_0x4dd246){
_0x4dd246=_0x4dd246?!0x0:!0x1;
for(var _0x5df48d in this['buttons'])this['buttons'][_0x5df48d]['disable']=_0x4dd246;

},'spawnDuckAtRandom':function(){
var _0x3eedbe=0x1==parseInt(0x2*Math['random']())?!0x0:!0x1,_0x16e6b1=this['MAX_DUCK_DISTANCE']-this['MIN_DUCK_DISTANCE'],_0x16e6b1=parseInt(Math['random']()*_0x16e6b1)+this['MIN_DUCK_DISTANCE'];
0x1e>_0x16e6b1&&(_0x16e6b1+=0xa),_0x3eedbe=ig['game']['spawnEntity'](EntityDuck,-0x3e7,-0x3e7,{
'_parent':this,'flyToLeft':_0x3eedbe,'duckDistance':_0x16e6b1
}),this['ducks']['push'](_0x3eedbe);

},'duckKilled':function(_0x313ba6){
this['playerKill']++,this['playerScore']+=_0x313ba6||0x0;

},'killAllDucks':function(){
for(var _0x315ec3=this['ducks'],_0x89b83d=_0x315ec3['length']-0x1;
0x0<=_0x89b83d;
_0x89b83d--)_0x315ec3[_0x89b83d]['duckDies']();

},'detectGesture':function(){
if(0.4<=this['clickTime']['delta']())this['clickTime']['reset'](),this['gestureStartX']=ig['game']['io']['getClickPos']()['x'],this['gestureStartY']=ig['game']['io']['getClickPos']()['y'],delete this['___lastTrigger'];
else{
this['gestureEndX']=ig['game']['io']['getClickPos']()['x'],this['gestureEndY']=ig['game']['io']['getClickPos']()['y'],Math['abs'](this['gestureStartX']-this['gestureEndX']);
var _0x31e443=this['gestureStartY']-this['gestureEndY'];
Math['abs'](_0x31e443);
var _0x306dc4=0xa,_0x306dc4=this['____doneFirstReload']?-ig['system']['height']/0x3:0.15*-ig['system']['height'];
_0x31e443<=_0x306dc4&&!this['___lastTrigger']&&ig['game']['io']['getClickPos']()['y']>=0.6*ig['system']['height']&&(this['____doneFirstReload']=!0x0,this['executeGesture']('SWIPE\x20DOWN'),this['___lastTrigger']='SWIPE\x20DOWN');

}
},'clearGesture':function(){
this['gestureEndY']=this['gestureStartY']=this['gestureStartX']=this['gestureEndX']=null,this['gesturesReady']=!0x1;

},'executeGesture':function(_0x2ec500){
switch(_0x2ec500){
case'SWIPE\x20DOWN':if(this['tutorialHasStarted']&&0x2==this['currentTutorialStep'])delete this['notYetFirstReload'],this['startTutorial']();
else{
if(this['tutorialHasStarted']&&0x2!=this['currentTutorialStep'])break;

}if(ig['game']['DuckHunterInGame']['currentBullets']>=this['MAX_BULLET_COUNT'])break;
ig['game']['DuckHunterInGame']['currentBullets']=this['MAX_BULLET_COUNT'],ig['game']['DuckHunterGun']['reload'](),delete ig['game']['DuckHunterInGame']['currentBulletSlide'];

}
},'showPauseButton':function(){
this['buttons']['pauseBtn']['fadeIn']({
'pos':{
'x':ig['system']['realWidth']-0x32-this['buttons']['pauseBtn']['size']['x'],'y':0x28
}
});

},'fadeAllChildren':function(_0x422e3a){
if(_0x422e3a){
for(var _0x16c91f in this['buttons'])this['buttons'][_0x16c91f]['fadeIn']();

}else{
for(_0x16c91f in this['buttons'])this['buttons'][_0x16c91f]['fadeOut']();

}ig['game']['DuckHunterInGameHud']['fadeOut']();

}
}),EntityGunShootClick=EntityButton['extend']({
'zIndex':0xa,'init':function(_0x117d1e,_0x5686ca,_0xd7b99f){
this['parent'](_0x117d1e,_0x5686ca,_0xd7b99f),this['size']={
'x':ig['system']['realWidth'],'y':ig['system']['realHeight']
};

},'draw':function(){
var _0x185038=ig['system']['context'];
_0x185038['save'](),this['parent'](),_0x185038['restore']();

},'onClicked':function(){
if('PAUSE'!==ig['game']['DuckHunterInGame']['gameStatus']){
if(!ig['game']['DuckHunterInGame']['tutorialHasStarted']&&0x0>=ig['game']['DuckHunterInGame']['currentBullets'])ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['shotgunEmpty']);
else{
ig['game']['DuckHunterInGame']['tutorialHasStarted']||(ig['game']['DuckHunterInGame']['currentBullets']--,ig['game']['DuckHunterInGame']['currentBulletSlide']=0x32,ig['game']['DuckHunterGun']['fire'](),ig['game']['DuckHunterInGame']['playerBulletsFired']++);
for(var _0x3769aa=0x0;
_0x3769aa<ig['game']['DuckHunterInGame']['ducks']['length'];
_0x3769aa++){
var _0x517982=ig['game']['DuckHunterInGame']['ducks'][_0x3769aa],_0x1a770e=ig['game']['io']['getClickPos']()['x'],_0x53b6aa=ig['game']['io']['getClickPos']()['y'];
if(_0x517982['isWithinHitRange'](_0x1a770e,_0x53b6aa))return _0x517982['bulletHit']();

}
}
}
}
});

});
function _SHUFFLE_ARRAY_(_0x83e72c){
for(var _0x5ed94b=_0x83e72c['length'],_0x2c86d2,_0x2322ee;
0x0!==_0x5ed94b;
)_0x2322ee=Math['floor'](Math['random']()*_0x5ed94b),_0x5ed94b-=0x1,_0x2c86d2=_0x83e72c[_0x5ed94b],_0x83e72c[_0x5ed94b]=_0x83e72c[_0x2322ee],_0x83e72c[_0x2322ee]=_0x2c86d2;
return _0x83e72c;

}function _FITSTRING(_0x46716c,_0x52343f){
return _0x52343f=_0x52343f||0x14,_0x46716c['split'](/\s+/)['reduce'](function(_0x1980ef,_0x127b1a){
return _0x1980ef['length']&&(_0x1980ef[_0x1980ef['length']-0x1]+'\x20'+_0x127b1a)['length']<=_0x52343f?_0x1980ef[_0x1980ef['length']-0x1]+='\x20'+_0x127b1a:_0x1980ef['push'](_0x127b1a),_0x1980ef;

},[]);

}ig['baked']=!0x0,ig['module']('game.entities.ingame.game-hud')['requires']('impact.entity')['defines'](function(){
new ig['Timer'](),EntityGameHud=ig['Entity']['extend']({
'zIndex':0x9,'gameIsPause':!0x1,'messageText':[],'messageTextPos':{
'x':0x0,'y':0x0
},'messageTextDuration':0x0,'tutorialMessages':[],'tutorialMessageDuration':0x0,'reloadMessageOpacity':0x1,'reloadMessageOpacityIncrement':!0x1,'tutorialMessageImage':new ig['Image']('media/graphics/game/ingame/tutorial-message.png'),'shotgunShellImage':new ig['Image']('media/graphics/game/ingame/shotgun-shell.png'),'scorePanelImage':new ig['Image']('media/graphics/game/ingame/score-panel.png'),'init':function(_0xeeeae2,_0x412cb8,_0x57ca8b){
this['parent'](_0xeeeae2,_0x412cb8,_0x57ca8b),ig['game']['DuckHunterInGameHud']=this,this['fadeIn']();

},'update':function(){
this['parent']();
for(var _0x56da19=this['messageText']['length']-0x1;
0x0<=_0x56da19;
_0x56da19--)0x0>=this['messageText'][_0x56da19]['duration']&&this['messageText']['splice'](_0x56da19,0x1);

},'draw':function(){
var _0x48287f=ig['system']['context'],_0x38148b=0x48,_0x4eacc3=this['pos']['x'],_0x5a6eca=this['pos']['y'],_0x220029=_STRINGS['fontStyles'][0x0],_0x6b8179=_STRINGS['fontColors'][0x1];
_0x48287f['save'](),_0x48287f['globalAlpha']=this['opacity'],this['parent'](),_0x38148b=0x48,_0x4eacc3=0x32,_0x5a6eca=0x28,this['scorePanelImage']['draw'](_0x4eacc3,_0x5a6eca),_0x48287f['textAlign']='left',_0x48287f['font']=_0x38148b+'px\x20'+_0x220029,_0x48287f['fillStyle']=_0x6b8179,_0x5a6eca+=this['scorePanelImage']['height']/0x2+0.35*_0x38148b,_0x48287f['fillText'](_STRINGS['Game']['Score'],_0x4eacc3+0x32,_0x5a6eca),_0x48287f['textAlign']='right',_0x4eacc3+=this['scorePanelImage']['width'],_0x48287f['fillText'](ig['game']['DuckHunterInGame']['playerScore'],_0x4eacc3-0x32,_0x5a6eca),_0x4eacc3=ig['system']['realWidth']-this['scorePanelImage']['width']-0xc8,_0x5a6eca=0x28,this['scorePanelImage']['draw'](_0x4eacc3,_0x5a6eca),_0x38148b=0x48,_0x48287f['textAlign']='left',_0x48287f['font']=_0x38148b+'px\x20'+_0x220029,_0x48287f['fillStyle']=_0x6b8179,_0x5a6eca+=this['scorePanelImage']['height']/0x2+0.35*_0x38148b,_0x48287f['fillText'](_STRINGS['Game']['Kill'],_0x4eacc3+0x32,_0x5a6eca),_0x4eacc3+=this['scorePanelImage']['width'],_0x48287f['textAlign']='right',_0x48287f['fillText'](ig['game']['DuckHunterInGame']['playerKill'],_0x4eacc3-0x32,_0x5a6eca),_0x4eacc3=ig['system']['realWidth']/0x2-this['scorePanelImage']['width']/0x2-0x4b,_0x5a6eca=0x28,this['scorePanelImage']['draw'](_0x4eacc3,_0x5a6eca),_0x38148b=0x48,_0x48287f['textAlign']='left',_0x48287f['font']=_0x38148b+'px\x20'+_0x220029,_0x48287f['fillStyle']=_0x6b8179,_0x5a6eca+=this['scorePanelImage']['height']/0x2+0.35*_0x38148b,_0x48287f['fillText'](_STRINGS['Game']['TimeLeft'],_0x4eacc3+0x32,_0x5a6eca),_0x4eacc3+=this['scorePanelImage']['width'],_0x48287f['textAlign']='right';
var _0x38148b=0x3e8*ig['game']['DuckHunterInGame']['playerTimeLeft'],_0x519ab5=Math['floor'](_0x38148b/0x3e8);
parseInt(0x3c*(_0x38148b%0x3e8/0x3e8)),_0x48287f['fillText'](_0x519ab5,_0x4eacc3-0x32,_0x5a6eca);
if(0x0<ig['game']['DuckHunterInGame']['currentBullets']||0x0<ig['game']['DuckHunterInGame']['currentBulletSlide']){
_0x4eacc3=ig['system']['realWidth']-this['shotgunShellImage']['width']-0xa,_0x5a6eca=ig['system']['realHeight']-this['shotgunShellImage']['height']-0xa;
for(_0x519ab5=0x0;
_0x519ab5<ig['game']['DuckHunterInGame']['currentBullets'];
_0x519ab5++)this['shotgunShellImage']['draw'](_0x4eacc3,_0x5a6eca-_0x519ab5*(this['shotgunShellImage']['height']+0x5));
0x0<ig['game']['DuckHunterInGame']['currentBulletSlide']&&(ig['game']['DuckHunterInGame']['currentBulletSlide']-=0x1f4*ig['system']['tick'],this['shotgunShellImage']['draw'](_0x4eacc3-0x32+ig['game']['DuckHunterInGame']['currentBulletSlide'],_0x5a6eca-ig['game']['DuckHunterInGame']['currentBullets']*(this['shotgunShellImage']['height']+0x5)));

}else{
if(ig['game']['DuckHunterInGame']['showReloadMessage']){
this['_____TEMPALPHA']=_0x48287f['globalAlpha'],this['reloadMessageOpacity']=this['reloadMessageOpacityIncrement']?this['reloadMessageOpacity']+0x3*ig['system']['tick']:this['reloadMessageOpacity']-0x3*ig['system']['tick'],this['reloadMessageOpacityIncrement']&&0x1<=this['reloadMessageOpacity']?(this['reloadMessageOpacity']=0.95,this['reloadMessageOpacityIncrement']=!0x1):!this['reloadMessageOpacityIncrement']&&0x0>=this['reloadMessageOpacity']&&(this['reloadMessageOpacity']=0.1,this['reloadMessageOpacityIncrement']=!0x0),_0x48287f['globalAlpha']=this['reloadMessageOpacity'];
var _0x38148b=0x32,_0x4eacc3=ig['system']['realWidth']-0x64,_0x5a6eca=ig['system']['realHeight']-0x4*_0x38148b,_0x2ba98b=_STRINGS['Tutorial']['reload']['split']('\x20');
_0x48287f['textAlign']='center',_0x48287f['font']=_0x38148b+'px\x20'+_0x220029,_0x48287f['fillStyle']=_0x6b8179,_0x5a6eca-=_0x2ba98b['length']*_0x38148b/0x2;
for(_0x519ab5=0x0;
_0x519ab5<_0x2ba98b['length'];
_0x519ab5++)_0x48287f['fillText'](_0x2ba98b[_0x519ab5]['toUpperCase'](),_0x4eacc3,_0x5a6eca+_0x38148b*_0x519ab5-0xa);
_0x48287f['globalAlpha']=this['_____TEMPALPHA'];

}
}if(0x0<this['tutorialMessageDuration']){
_0x5a6eca=ig['system']['realHeight']/0x2-0.65*this['tutorialMessageImage']['height'],this['tutorialMessageImage']['draw'](0x1,_0x5a6eca),_0x38148b=0x64,_0x6b8179=_STRINGS['fontColors'][0x1],_0x4eacc3=this['tutorialMessageImage']['width']/0x2,_0x5a6eca=ig['system']['realHeight']/0x2-0.7*this['tutorialMessageImage']['height']+this['tutorialMessageImage']['height']/0x2+_0x38148b,_0x48287f['textAlign']='center',_0x48287f['font']=_0x38148b+'px\x20'+_0x220029,_0x48287f['fillStyle']=_0x6b8179,_0x5a6eca-=this['tutorialMessages']['length']*_0x38148b/0x2;
for(_0x519ab5=0x0;
_0x519ab5<this['tutorialMessages']['length'];
_0x519ab5++)_0x48287f['fillText'](this['tutorialMessages'][_0x519ab5],_0x4eacc3,_0x5a6eca+_0x38148b*_0x519ab5);
this['tutorialMessageDuration']-=ig['system']['tick'];

}else this['tutorialMessageCallback']&&(this['tutorialMessageCallback'](),delete this['tutorialMessageCallback']);
if(0x0<this['messageText']['length']){
for(_0x519ab5=0x0;
_0x519ab5<this['messageText']['length'];
_0x519ab5++)_0x2ba98b=this['messageText'][_0x519ab5],_0x38148b=0x48,_0x6b8179=_STRINGS['fontColors'][0x1],_0x4eacc3=_0x2ba98b['pos']['x'],_0x5a6eca=_0x2ba98b['pos']['y']+0xa*_0x2ba98b['duration'],_0x48287f['textAlign']='center',_0x48287f['font']=_0x38148b+'px\x20'+_0x220029,_0x48287f['fillStyle']=_0x6b8179,_0x48287f['fillText'](_0x2ba98b['message'],_0x4eacc3,_0x5a6eca),_0x2ba98b['duration']-=ig['system']['tick'];

}_0x48287f['restore']();

},'displayMessage':function(_0x58e24b,_0x3d5b0a,_0x172356){
_0x172356=_0x172356||{
'x':0x0,'y':0x0
},this['messageText']['push']({
'message':_0x58e24b,'pos':_0x172356,'duration':_0x3d5b0a||0x2
});

},'displayTutorialMessage':function(_0x448819,_0x451510,_0x4627b3){
this['tutorialMessages']=_0x448819,this['tutorialMessageDuration']=_0x451510,this['tutorialMessageCallback']=_0x4627b3;

},'endDisplayTutorialMessage':function(){
this['displayTutorialMessage']([],0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.gun')['requires']('impact.entity')['defines'](function(){
new ig['Timer'](),EntityGun=ig['Entity']['extend']({
'zIndex':0x8,'gameIsPause':!0x1,'shotgunImage1':new ig['Image']('media/graphics/game/ingame/shotgun.png'),'shotgunImage2':new ig['Image']('media/graphics/game/ingame/shotgun2.png'),'init':function(_0x1ac3e9,_0xe990fb,_0x253793){
this['parent'](_0x1ac3e9,_0xe990fb,_0x253793),this['size']={
'x':0x3e9,'y':0x311
},this['animSheet']=new ig['AnimationSheet'](this['shotgunImage1']['path'],this['size']['x'],this['size']['y']),this['addAnim']('left',0.5,[0x0],!0x0),this['addAnim']('left-fire',0.022,[0x0,0x2,0x2,0x1,0x1,0x1,0x3,0x3,0x0],!0x0),this['addAnim']('right',0.5,[0x0],!0x0),this['addAnim']('right-fire',0.022,[0x0,0x2,0x2,0x1,0x1,0x1,0x3,0x3,0x0],!0x0),ig['game']['DuckHunterGun']=this;

},'update':function(){
this['parent']();
if('PAUSE'!=ig['game']['DuckHunterInGame']['gameStatus']){
var _0x51fd94=ig['game']['io']['getClickPos']()['x'],_0x1dd24e=ig['game']['io']['getClickPos']()['y'];
_0x51fd94>=0.65*ig['system']['realWidth']?(console['log']('on\x20right'),'RIGHT'!=this['currentAnimsTEXT']&&(this['currentAnimsTEXT']='RIGHT',this['animSheet']['image']=this['shotgunImage1'],this['currentAnim']=this['anims']['right']),_0x1dd24e>=0.3*ig['system']['realHeight']?(this['currentAnim']['angle']=0.5,this['pos']['x']=0.25*-this['shotgunImage1']['width'],this['pos']['y']=_0x1dd24e-0.275*this['shotgunImage1']['height']):(this['currentAnim']['angle']=0x0,this['pos']['x']=_0x51fd94-0x1*this['shotgunImage1']['width'],this['pos']['y']=_0x1dd24e+0.2*this['shotgunImage1']['height'])):(console['log']('on\x20left'),'LEFT'!=this['currentAnimsTEXT']&&(this['currentAnimsTEXT']='LEFT',this['animSheet']['image']=this['shotgunImage2'],this['currentAnim']=this['anims']['left']),_0x1dd24e>=0.3*ig['system']['realHeight']?(this['currentAnim']['angle']=-0.5,this['pos']['x']=ig['system']['realWidth']-0.25*this['shotgunImage2']['width'],this['pos']['y']=_0x1dd24e-0.24*this['shotgunImage2']['height']):(this['currentAnim']['angle']=0x0,this['pos']['x']=_0x51fd94+0.2*this['shotgunImage2']['width'],this['pos']['y']=_0x1dd24e+0.2*this['shotgunImage2']['height']));

}
},'draw':function(){
this['parent']();

},'fire':function(){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['shotgun']),ig['game']['DuckHunterInGame']['___fired']=!0x0,ig['game']['DuckHunterInGame']['___firedInterv']=setTimeout(function(){
delete ig['game']['DuckHunterInGame']['___fired'];

}['bind'](this),0x64);
var _0x1124df=ig['game']['io']['getClickPos']()['x'];
ig['game']['io']['getClickPos'](),this['currentAnim']=_0x1124df>=0.75*ig['system']['realWidth']?this['anims']['right-fire']:this['anims']['left-fire'],this['currentAnim']['rewind']();

},'reload':function(){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['shotgunReload']);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.ingame')['requires']('impact.image','game.entities.background-animated','game.entities.ingame.game','game.entities.ingame.game-hud','game.entities.ingame.gun','game.entities.pointer')['defines'](function(){
LevelInGame={
'entities':[{
'type':'EntityPointerSelector','x':0x32,'y':0x32
},{
'type':'EntityBackgroundAnimated','x':0x0,'y':0x0,'settings':{

}
},{
'type':'EntityGame','x':0x0,'y':0x0,'settings':{

}
},{
'type':'EntityGun','x':-0x3e7,'y':-0x3e7,'settings':{

}
},{
'type':'EntityGameHud','x':0x0,'y':0x0,'settings':{

}
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.user-agent-patch','plugins.patches.input-patch','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.handlers.visibility-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.scale','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','plugins.paul-custom','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.menu','game.levels.ingame')['defines'](function(){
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
}'+'\x22')())();
var _0x17685e='004',_0x504784='duck-hunter-sfxVolume',_0x752823='duck-hunter-bgmVolume';
MyGame=ig['Game']['extend']({
'name':'MJS-Game','version':'1.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),ig['soundHandler']['unmuteBGM'](),this['finalize'](),this['checkVersion']();

},'checkVersion':function(){
var _0x8d5881=ig['game']['io']['storage']['get']('DUCK_HUNTER_VERSION');
_0x8d5881!=_0x17685e&&(ig['game']['io']['storage']['clear'](),ig['game']['io']['storage']['set']('DUCK_HUNTER_VERSION',_0x17685e));

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x1966db=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x1966db,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x1966db);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient'](),ig['visibilityHandler']['systemResumed']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x115db0){
console['log'](_0x115db0);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelInGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5aaf21){
console['log'](_0x5aaf21),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
var _0x154eca=ig['game']['io']['storage']['get'](_0x752823)||0x1,_0x24c8ff=ig['game']['io']['storage']['get'](_0x504784)||0x1;
ig['soundHandler']['bgmPlayer']['volume'](_0x154eca),ig['soundHandler']['sfxPlayer']['volume'](_0x24c8ff);

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'splashClick':function(){
var _0x52a7e1=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x52a7e1),ig['apiHandler']['run']('MJSFooter'),ig['apiHandler']['run']('MJSHeader'),ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x479207){
for(i=0x0;
i<_0x479207['length'];
i++){
if($('#'+_0x479207[i]))$('#'+_0x479207[i])['show']();
if(document['getElementById'](_0x479207[i]))document['getElementById'](_0x479207[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x424833){
for(i=0x0;
i<_0x424833['length'];
i++){
if($('#'+_0x424833[i]))$('#'+_0x424833[i])['hide']();
if(document['getElementById'](_0x424833[i]))document['getElementById'](_0x424833[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
ig['game']['sortEntities'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x2c5c00=0x0;
_0x2c5c00<this['entities']['length'];
_0x2c5c00++){
this['entities'][_0x2c5c00]['ignorePause']&&this['entities'][_0x2c5c00]['update']();

}
},'checkWhilePaused':function(){
var _0x2948a0={

};
for(var _0x2209d0=0x0;
_0x2209d0<this['entities']['length'];
_0x2209d0++){
var _0x3bcf0d=this['entities'][_0x2209d0];
if(_0x3bcf0d['ignorePause']){
if(_0x3bcf0d['type']==ig['Entity']['TYPE']['NONE']&&_0x3bcf0d['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3bcf0d['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x4184f2={

},_0x4d7723=Math['floor'](_0x3bcf0d['pos']['x']/this['cellSize']),_0x287d9b=Math['floor'](_0x3bcf0d['pos']['y']/this['cellSize']),_0x1287a2=Math['floor']((_0x3bcf0d['pos']['x']+_0x3bcf0d['size']['x'])/this['cellSize'])+0x1,_0x4a224f=Math['floor']((_0x3bcf0d['pos']['y']+_0x3bcf0d['size']['y'])/this['cellSize'])+0x1;
for(var _0x4f8f79=_0x4d7723;
_0x4f8f79<_0x1287a2;
_0x4f8f79++){
for(var _0x161605=_0x287d9b;
_0x161605<_0x4a224f;
_0x161605++){
if(!_0x2948a0[_0x4f8f79])_0x2948a0[_0x4f8f79]={

},_0x2948a0[_0x4f8f79][_0x161605]=[_0x3bcf0d];
else{
if(!_0x2948a0[_0x4f8f79][_0x161605])_0x2948a0[_0x4f8f79][_0x161605]=[_0x3bcf0d];
else{
var _0x4c7e52=_0x2948a0[_0x4f8f79][_0x161605];
for(var _0x586378=0x0;
_0x586378<_0x4c7e52['length'];
_0x586378++){
_0x3bcf0d['touches'](_0x4c7e52[_0x586378])&&!_0x4184f2[_0x4c7e52[_0x586378]['id']]&&(_0x4184f2[_0x4c7e52[_0x586378]['id']]=!![],ig['Entity']['checkPair'](_0x3bcf0d,_0x4c7e52[_0x586378]));

}_0x4c7e52['push'](_0x3bcf0d);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x266c05,_0x205a2f,_0x384c66){
var _0x19fbd1=_0x266c05['canvas'];
_0x266c05['clearRect'](0x0,0x0,_0x205a2f,_0x384c66),_0x19fbd1['style']['display']='none',_0x19fbd1['offsetHeight'],_0x19fbd1['style']['display']='inherit';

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
},'debugCL':function(_0x13d7aa){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x13d7aa)):(this['debug']['length']<0x32?this['debug']['push'](_0x13d7aa):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x13d7aa)),this['debugLine']++),console['log'](_0x13d7aa);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x255d27=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x255d27,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x255d27,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
