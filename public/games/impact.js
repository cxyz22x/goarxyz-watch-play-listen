(function(_0xdf8dfa){
Number['prototype']['map']=function(_0x409349,_0x5dab1d,_0x33fe39,_0x3765b2){
return _0x33fe39+(_0x3765b2-_0x33fe39)*((this-_0x409349)/(_0x5dab1d-_0x409349));

},Number['prototype']['limit']=function(_0x317c5a,_0x4867d9){
return Math['min'](_0x4867d9,Math['max'](_0x317c5a,this));

},Number['prototype']['round']=function(_0x2f8663){
return _0x2f8663=Math['pow'](0xa,_0x2f8663||0x0),Math['round'](this*_0x2f8663)/_0x2f8663;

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

},Array['prototype']['erase']=function(_0x164a0c){
for(var _0x3d6b7c=this['length'];
_0x3d6b7c--;
)this[_0x3d6b7c]===_0x164a0c&&this['splice'](_0x3d6b7c,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x411340){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x485663=Array['prototype']['slice']['call'](arguments,0x1),_0x10bb69=this,_0x29e11f=function(){

},_0x159219=function(){
return _0x10bb69['apply'](this instanceof _0x29e11f&&_0x411340?this:_0x411340,_0x485663['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x29e11f['prototype']=this['prototype'],_0x159219['prototype']=new _0x29e11f(),_0x159219;

},_0xdf8dfa['ig']={
'game':null,'debug':null,'version':'1.23','global':_0xdf8dfa,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xdf8dfa['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1caa27){
return'#'==_0x1caa27['charAt'](0x0)?document['getElementById'](_0x1caa27['substr'](0x1)):document['getElementsByTagName'](_0x1caa27);

},'$new':function(_0xc73a6c){
return document['createElement'](_0xc73a6c);

},'copy':function(_0x3621c3){
if(!_0x3621c3||'object'!=typeof _0x3621c3||_0x3621c3 instanceof HTMLElement||_0x3621c3 instanceof ig['Class'])return _0x3621c3;
if(_0x3621c3 instanceof Array){
for(var _0xc4e3f1=[],_0x3399b2=0x0,_0x324219=_0x3621c3['length'];
_0x3399b2<_0x324219;
_0x3399b2++)_0xc4e3f1[_0x3399b2]=ig['copy'](_0x3621c3[_0x3399b2]);

}else{
for(_0x3399b2 in(_0xc4e3f1={

},_0x3621c3))_0xc4e3f1[_0x3399b2]=ig['copy'](_0x3621c3[_0x3399b2]);

}return _0xc4e3f1;

},'merge':function(_0x6006fe,_0x56d1f2){
for(var _0xa8a7ca in _0x56d1f2){
var _0x37586b=_0x56d1f2[_0xa8a7ca];
if('object'!=typeof _0x37586b||_0x37586b instanceof HTMLElement||_0x37586b instanceof ig['Class']||null===_0x37586b)_0x6006fe[_0xa8a7ca]=_0x37586b;
else{
if(!_0x6006fe[_0xa8a7ca]||'object'!=typeof _0x6006fe[_0xa8a7ca])_0x6006fe[_0xa8a7ca]=_0x37586b instanceof Array?[]:{

};
ig['merge'](_0x6006fe[_0xa8a7ca],_0x37586b);

}
}return _0x6006fe;

},'ksort':function(_0x487c6e){
if(!_0x487c6e||'object'!=typeof _0x487c6e)return[];
var _0x46249e=[],_0x473790=[],_0x1176cf;
for(_0x1176cf in _0x487c6e)_0x46249e['push'](_0x1176cf);
_0x46249e['sort']();
for(_0x1176cf=0x0;
_0x1176cf<_0x46249e['length'];
_0x1176cf++)_0x473790['push'](_0x487c6e[_0x46249e[_0x1176cf]]);
return _0x473790;

},'setVendorAttribute':function(_0xc3d84b,_0x35f00c,_0x4f6871){
var _0x5f9298=_0x35f00c['charAt'](0x0)['toUpperCase']()+_0x35f00c['substr'](0x1);
_0xc3d84b[_0x35f00c]='undefined'!==typeof _0xc3d84b['imageSmoothingEnabled']?_0xc3d84b['ms'+_0x5f9298]=_0xc3d84b['moz'+_0x5f9298]=_0xc3d84b['o'+_0x5f9298]=_0x4f6871:_0xc3d84b['ms'+_0x5f9298]=_0xc3d84b['moz'+_0x5f9298]=_0xc3d84b['webkit'+_0x5f9298]=_0xc3d84b['o'+_0x5f9298]=_0x4f6871;

},'getVendorAttribute':function(_0x3b5338,_0x56e784){
var _0x158dbd=_0x56e784['charAt'](0x0)['toUpperCase']()+_0x56e784['substr'](0x1);
return'undefined'!==typeof _0x3b5338['imageSmoothingEnabled']?_0x3b5338[_0x56e784]||_0x3b5338['ms'+_0x158dbd]||_0x3b5338['moz'+_0x158dbd]||_0x3b5338['o'+_0x158dbd]:_0x3b5338[_0x56e784]||_0x3b5338['ms'+_0x158dbd]||_0x3b5338['moz'+_0x158dbd]||_0x3b5338['webkit'+_0x158dbd]||_0x3b5338['o'+_0x158dbd];

},'normalizeVendorAttribute':function(_0x1d3c73,_0x2bb8fe){
var _0x331203=ig['getVendorAttribute'](_0x1d3c73,_0x2bb8fe);
!_0x1d3c73[_0x2bb8fe]&&_0x331203&&(_0x1d3c73[_0x2bb8fe]=_0x331203);

},'getImagePixels':function(_0x3076d3,_0x1d13a9,_0x768694,_0x3a4853,_0x52d47d){
var _0x3267a3=ig['$new']('canvas');
_0x3267a3['width']=_0x3076d3['width'],_0x3267a3['height']=_0x3076d3['height'];
var _0x27ca01=_0x3267a3['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3267a3,_0x27ca01);
var _0x4062aa=ig['getVendorAttribute'](_0x27ca01,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x27ca01,'getImageDataHD');
var _0x46892d=_0x3076d3['width']/_0x4062aa,_0x545bff=_0x3076d3['height']/_0x4062aa;
return _0x3267a3['width']=Math['ceil'](_0x46892d),_0x3267a3['height']=Math['ceil'](_0x545bff),_0x27ca01['drawImage'](_0x3076d3,0x0,0x0,_0x46892d,_0x545bff),0x1===_0x4062aa?_0x27ca01['getImageData'](_0x1d13a9,_0x768694,_0x3a4853,_0x52d47d):_0x27ca01['getImageDataHD'](_0x1d13a9,_0x768694,_0x3a4853,_0x52d47d);

},'module':function(_0x59f50e){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x59f50e]&&ig['modules'][_0x59f50e]['body'])throw'Module\x20\x27'+_0x59f50e+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x59f50e,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x59f50e]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x1fde89){
ig['_current']['body']=_0x1fde89,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0xc48e47){
ig['resources']['push'](_0xc48e47);

},'setNocache':function(_0x43eac9){
ig['nocache']=_0x43eac9?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x55cb47,_0x116bf4){
ig['modules'][_0x55cb47]={
'name':_0x55cb47,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x3b26a6=ig['prefix']+ig['lib']+_0x55cb47['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x38674d=ig['$new']('script');
_0x38674d['type']='text/javascript',_0x38674d['src']=_0x3b26a6,_0x38674d['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x38674d['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x55cb47+'\x20at\x20'+_0x3b26a6+'\x20required\x20from\x20'+_0x116bf4;

},ig['$']('head')[0x0]['appendChild'](_0x38674d);

},'_execModules':function(){
for(var _0x57ecf6=!0x1,_0x1b20cb=0x0;
_0x1b20cb<ig['_loadQueue']['length'];
_0x1b20cb++){
for(var _0x525109=ig['_loadQueue'][_0x1b20cb],_0x3aed42=!0x0,_0x2e9a70=0x0;
_0x2e9a70<_0x525109['requires']['length'];
_0x2e9a70++){
var _0x1309aa=_0x525109['requires'][_0x2e9a70];
ig['modules'][_0x1309aa]?ig['modules'][_0x1309aa]['loaded']||(_0x3aed42=!0x1):(_0x3aed42=!0x1,ig['_loadScript'](_0x1309aa,_0x525109['name']));

}_0x3aed42&&_0x525109['body']&&(ig['_loadQueue']['splice'](_0x1b20cb,0x1),_0x525109['loaded']=!0x0,_0x525109['body'](),_0x57ecf6=!0x0,_0x1b20cb--);

}if(_0x57ecf6)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x57ecf6=[];
for(_0x1b20cb=0x0;
_0x1b20cb<ig['_loadQueue']['length'];
_0x1b20cb++){
_0x3aed42=[],_0x1309aa=ig['_loadQueue'][_0x1b20cb]['requires'];
for(_0x2e9a70=0x0;
_0x2e9a70<_0x1309aa['length'];
_0x2e9a70++)_0x525109=ig['modules'][_0x1309aa[_0x2e9a70]],(!_0x525109||!_0x525109['loaded'])&&_0x3aed42['push'](_0x1309aa[_0x2e9a70]);
_0x57ecf6['push'](ig['_loadQueue'][_0x1b20cb]['name']+'\x20(requires:\x20'+_0x3aed42['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x57ecf6['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0xdf8dfa['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0xdf8dfa['innerWidth'],'height':_0xdf8dfa['innerHeight']
},ig['ua']['screen']={
'width':_0xdf8dfa['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xdf8dfa['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0xdf8dfa||_0xdf8dfa['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xdf8dfa['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0xdf8dfa,'requestAnimationFrame');
if(_0xdf8dfa['requestAnimationFrame']){
var _0x5d89a8=0x1,_0x265c99={

};
_0xdf8dfa['ig']['setAnimation']=function(_0x514a18){
var _0x4297ac=_0x5d89a8++;
_0x265c99[_0x4297ac]=!0x0;
var _0x9e5a94=function(){
_0x265c99[_0x4297ac]&&(_0xdf8dfa['requestAnimationFrame'](_0x9e5a94),_0x514a18());

};
return _0xdf8dfa['requestAnimationFrame'](_0x9e5a94),_0x4297ac;

},_0xdf8dfa['ig']['clearAnimation']=function(_0x2e95d2){
delete _0x265c99[_0x2e95d2];

};

}else _0xdf8dfa['ig']['setAnimation']=function(_0x8b6672){
return _0xdf8dfa['setInterval'](_0x8b6672,0x3e8/0x3c);

},_0xdf8dfa['ig']['clearAnimation']=function(_0x44df52){
_0xdf8dfa['clearInterval'](_0x44df52);

};
var _0x41e043=!0x1,_0x4e29ff=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1d55e7=0x0;
_0xdf8dfa['ig']['Class']=function(){

};
var _0x473328=function(_0xa36215){
var _0x4b938b=this['prototype'],_0x8925f8={

},_0x171a73;
for(_0x171a73 in _0xa36215)'function'==typeof _0xa36215[_0x171a73]&&'function'==typeof _0x4b938b[_0x171a73]&&_0x4e29ff['test'](_0xa36215[_0x171a73])?(_0x8925f8[_0x171a73]=_0x4b938b[_0x171a73],_0x4b938b[_0x171a73]=function(_0x500b15,_0x2d824){
return function(){
var _0x45010e=this['parent'];
this['parent']=_0x8925f8[_0x500b15];
var _0x30df45=_0x2d824['apply'](this,arguments);
return this['parent']=_0x45010e,_0x30df45;

};

}(_0x171a73,_0xa36215[_0x171a73])):_0x4b938b[_0x171a73]=_0xa36215[_0x171a73];

};
_0xdf8dfa['ig']['Class']['extend']=function(_0x5d7b6a){
function _0x319b51(){
if(!_0x41e043){
if(this['staticInstantiate']){
var _0x226513=this['staticInstantiate']['apply'](this,arguments);
if(_0x226513)return _0x226513;

}for(var _0x29e941 in this)'object'==typeof this[_0x29e941]&&(this[_0x29e941]=ig['copy'](this[_0x29e941]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x1d0c83=this['prototype'];
_0x41e043=!0x0;
var _0xbfa2ab=new this();
_0x41e043=!0x1;
for(var _0x416f6e in _0x5d7b6a)_0xbfa2ab[_0x416f6e]='function'==typeof _0x5d7b6a[_0x416f6e]&&'function'==typeof _0x1d0c83[_0x416f6e]&&_0x4e29ff['test'](_0x5d7b6a[_0x416f6e])?function(_0x60238d,_0x2a0c90){
return function(){
var _0x89a727=this['parent'];
this['parent']=_0x1d0c83[_0x60238d];
var _0x52833c=_0x2a0c90['apply'](this,arguments);
return this['parent']=_0x89a727,_0x52833c;

};

}(_0x416f6e,_0x5d7b6a[_0x416f6e]):_0x5d7b6a[_0x416f6e];
return _0x319b51['prototype']=_0xbfa2ab,_0x319b51['prototype']['constructor']=_0x319b51,_0x319b51['extend']=_0xdf8dfa['ig']['Class']['extend'],_0x319b51['inject']=_0x473328,_0x319b51['classId']=_0xbfa2ab['classId']=++_0x1d55e7,_0x319b51;

},_0xdf8dfa['ImpactMixin']&&ig['merge'](ig,_0xdf8dfa['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5876d7){
return ig['Image']['cache'][_0x5876d7]||null;

},'init':function(_0x37bc9b){
this['path']=_0x37bc9b,this['load']();

},'load':function(_0x5c4389){
this['loaded']?_0x5c4389&&_0x5c4389(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5c4389||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2c7bae){
var _0x23ba0c=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x203cd4=this['width']*_0x2c7bae,_0x23d13a=this['height']*_0x2c7bae,_0x341404=ig['$new']('canvas');
_0x341404['width']=_0x203cd4,_0x341404['height']=_0x23d13a;
for(var _0x95618a=_0x341404['getContext']('2d'),_0x504205=_0x95618a['getImageData'](0x0,0x0,_0x203cd4,_0x23d13a),_0x23f0fc=0x0;
_0x23f0fc<_0x23d13a;
_0x23f0fc++)for(var _0x43e391=0x0;
_0x43e391<_0x203cd4;
_0x43e391++){
var _0x2f461a=0x4*(Math['floor'](_0x23f0fc/_0x2c7bae)*this['width']+Math['floor'](_0x43e391/_0x2c7bae)),_0x5bf338=0x4*(_0x23f0fc*_0x203cd4+_0x43e391);
_0x504205['data'][_0x5bf338]=_0x23ba0c['data'][_0x2f461a],_0x504205['data'][_0x5bf338+0x1]=_0x23ba0c['data'][_0x2f461a+0x1],_0x504205['data'][_0x5bf338+0x2]=_0x23ba0c['data'][_0x2f461a+0x2],_0x504205['data'][_0x5bf338+0x3]=_0x23ba0c['data'][_0x2f461a+0x3];

}_0x95618a['putImageData'](_0x504205,0x0,0x0),this['data']=_0x341404;

},'draw':function(_0x56f916,_0x537671,_0x37bbfd,_0x18f724,_0x462843,_0x5f2f4c){
if(this['loaded']){
var _0x4dd4b9=ig['system']['scale'];
_0x462843=(_0x462843?_0x462843:this['width'])*_0x4dd4b9,_0x5f2f4c=(_0x5f2f4c?_0x5f2f4c:this['height'])*_0x4dd4b9,ig['system']['context']['drawImage'](this['data'],_0x37bbfd?_0x37bbfd*_0x4dd4b9:0x0,_0x18f724?_0x18f724*_0x4dd4b9:0x0,_0x462843,_0x5f2f4c,ig['system']['getDrawPos'](_0x56f916),ig['system']['getDrawPos'](_0x537671),_0x462843,_0x5f2f4c),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1f6096,_0x315663,_0x379adf,_0x8b0014,_0x1e08a0,_0xa9c265,_0x237ee0){
_0x1e08a0=_0x1e08a0?_0x1e08a0:_0x8b0014;
if(this['loaded']&&!(_0x8b0014>this['width']||_0x1e08a0>this['height'])){
var _0x4db471=ig['system']['scale'],_0x4271f9=Math['floor'](_0x8b0014*_0x4db471),_0x113427=Math['floor'](_0x1e08a0*_0x4db471),_0x548873=_0xa9c265?-0x1:0x1,_0x3108f2=_0x237ee0?-0x1:0x1;
if(_0xa9c265||_0x237ee0)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x548873,_0x3108f2);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x379adf*_0x8b0014)%this['width']*_0x4db471,Math['floor'](_0x379adf*_0x8b0014/this['width'])*_0x1e08a0*_0x4db471,_0x4271f9,_0x113427,ig['system']['getDrawPos'](_0x1f6096)*_0x548873-(_0xa9c265?_0x4271f9:0x0),ig['system']['getDrawPos'](_0x315663)*_0x3108f2-(_0x237ee0?_0x113427:0x0),_0x4271f9,_0x113427),(_0xa9c265||_0x237ee0)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x19627d in ig['Image']['cache'])ig['Image']['cache'][_0x19627d]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4d1e15){
this['_loadMetrics'](this['data']),this['parent'](_0x4d1e15);

},'widthForString':function(_0x114660){
if(-0x1!==_0x114660['indexOf']('\x0a')){
_0x114660=_0x114660['split']('\x0a');
for(var _0x39b993=0x0,_0x387647=0x0;
_0x387647<_0x114660['length'];
_0x387647++)_0x39b993=Math['max'](_0x39b993,this['_widthForLine'](_0x114660[_0x387647]));
return _0x39b993;

}return this['_widthForLine'](_0x114660);

},'_widthForLine':function(_0x23fac1){
for(var _0x1dd28e=0x0,_0x505375=0x0;
_0x505375<_0x23fac1['length'];
_0x505375++)_0x1dd28e+=this['widthMap'][_0x23fac1['charCodeAt'](_0x505375)-this['firstChar']]+this['letterSpacing'];
return _0x1dd28e;

},'heightForString':function(_0x1a6120){
return _0x1a6120['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5677bc,_0xd175a6,_0x4ddc04,_0x534b6c){
'string'!=typeof _0x5677bc&&(_0x5677bc=_0x5677bc['toString']());
if(-0x1!==_0x5677bc['indexOf']('\x0a')){
_0x5677bc=_0x5677bc['split']('\x0a');
for(var _0x3b9fed=this['height']+this['lineSpacing'],_0x2064ad=0x0;
_0x2064ad<_0x5677bc['length'];
_0x2064ad++)this['draw'](_0x5677bc[_0x2064ad],_0xd175a6,_0x4ddc04+_0x2064ad*_0x3b9fed,_0x534b6c);

}else{
if(_0x534b6c==ig['Font']['ALIGN']['RIGHT']||_0x534b6c==ig['Font']['ALIGN']['CENTER'])_0x2064ad=this['_widthForLine'](_0x5677bc),_0xd175a6-=_0x534b6c==ig['Font']['ALIGN']['CENTER']?_0x2064ad/0x2:_0x2064ad;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2064ad=0x0;
_0x2064ad<_0x5677bc['length'];
_0x2064ad++)_0x534b6c=_0x5677bc['charCodeAt'](_0x2064ad),_0xd175a6+=this['_drawChar'](_0x534b6c-this['firstChar'],_0xd175a6,_0x4ddc04);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x5677bc['length'];

}
},'_drawChar':function(_0x534132,_0x4821ac,_0x3d68e4){
if(!this['loaded']||0x0>_0x534132||_0x534132>=this['indices']['length'])return 0x0;
var _0x15ce4e=ig['system']['scale'],_0x14d53c=this['widthMap'][_0x534132]*_0x15ce4e,_0x53fddf=(this['height']-0x2)*_0x15ce4e;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x534132]*_0x15ce4e,0x0,_0x14d53c,_0x53fddf,ig['system']['getDrawPos'](_0x4821ac),ig['system']['getDrawPos'](_0x3d68e4),_0x14d53c,_0x53fddf),this['widthMap'][_0x534132]+this['letterSpacing'];

},'_loadMetrics':function(_0x5c3f78){
this['height']=_0x5c3f78['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x4182b5=ig['getImagePixels'](_0x5c3f78,0x0,_0x5c3f78['height']-0x1,_0x5c3f78['width'],0x1),_0x2fb73e=0x0,_0x58b77b=0x0,_0x26c1b4=0x0;
_0x26c1b4<_0x5c3f78['width'];
_0x26c1b4++){
var _0x20e503=0x4*_0x26c1b4+0x3;
0x7f<_0x4182b5['data'][_0x20e503]?_0x58b77b++:0x80>_0x4182b5['data'][_0x20e503]&&_0x58b77b&&(this['widthMap']['push'](_0x58b77b),this['indices']['push'](_0x26c1b4-_0x58b77b),_0x2fb73e++,_0x58b77b=0x0);

}this['widthMap']['push'](_0x58b77b),this['indices']['push'](_0x26c1b4-_0x58b77b);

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
for(var _0x4e3695=new Audio(),_0x44efb2=0x0;
_0x44efb2<ig['Sound']['use']['length'];
_0x44efb2++){
var _0x30ee=ig['Sound']['use'][_0x44efb2];
if(_0x4e3695['canPlayType'](_0x30ee['mime'])){
this['format']=_0x30ee;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0xd33955,_0x3a862f,_0x576ca9){
var _0x3e266b=ig['prefix']+_0xd33955['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0xd33955]){
if(_0x3a862f&&this['clips'][_0xd33955]['length']<ig['Sound']['channels'])for(_0x3a862f=this['clips'][_0xd33955]['length'];
_0x3a862f<ig['Sound']['channels'];
_0x3a862f++){
var _0x1da78c=new Audio(_0x3e266b);
_0x1da78c['load'](),this['clips'][_0xd33955]['push'](_0x1da78c);

}return this['clips'][_0xd33955][0x0];

}var _0x31be74=new Audio(_0x3e266b);
_0x576ca9&&(_0x31be74['addEventListener']('canplaythrough',function _0x1e95c7(_0x19b1ab){
_0x31be74['removeEventListener']('canplaythrough',_0x1e95c7,!0x1),_0x576ca9(_0xd33955,!0x0,_0x19b1ab);

},!0x1),_0x31be74['addEventListener']('error',function(_0x37e6c2){
_0x576ca9(_0xd33955,!0x1,_0x37e6c2);

},!0x1)),_0x31be74['preload']='auto',_0x31be74['load'](),this['clips'][_0xd33955]=[_0x31be74];
if(_0x3a862f){
for(_0x3a862f=0x1;
_0x3a862f<ig['Sound']['channels'];
_0x3a862f++)_0x1da78c=new Audio(_0x3e266b),_0x1da78c['load'](),this['clips'][_0xd33955]['push'](_0x1da78c);

}return _0x31be74;

},'get':function(_0x5c7a40){
_0x5c7a40=this['clips'][_0x5c7a40];
for(var _0x120dae=0x0,_0x1a95af;
_0x1a95af=_0x5c7a40[_0x120dae++];
)if(_0x1a95af['paused']||_0x1a95af['ended'])return _0x1a95af['ended']&&(_0x1a95af['currentTime']=0x0),_0x1a95af;
return _0x5c7a40[0x0]['pause'](),_0x5c7a40[0x0]['currentTime']=0x0,_0x5c7a40[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x32de52,_0x602fe2){
if(ig['Sound']['enabled']){
var _0x1ab6d7=ig['soundManager']['load'](_0x32de52 instanceof ig['Sound']?_0x32de52['path']:_0x32de52,!0x1);
_0x1ab6d7['loop']=this['_loop'],_0x1ab6d7['volume']=this['_volume'],_0x1ab6d7['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1ab6d7),_0x602fe2&&(this['namedTracks'][_0x602fe2]=_0x1ab6d7),this['currentTrack']||(this['currentTrack']=_0x1ab6d7);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x56d5d2){
if(_0x56d5d2&&this['namedTracks'][_0x56d5d2])_0x56d5d2=this['namedTracks'][_0x56d5d2],_0x56d5d2!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x56d5d2);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2abcf5){
this['_loop']=_0x2abcf5;
for(var _0xfb3c57 in this['tracks'])this['tracks'][_0xfb3c57]['loop']=_0x2abcf5;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x38638e){
this['_volume']=_0x38638e['limit'](0x0,0x1);
for(var _0x49e6b7 in this['tracks'])this['tracks'][_0x49e6b7]['volume']=this['_volume'];

},'fadeOut':function(_0x3dfcd7){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3dfcd7),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x513474=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x513474?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x513474;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x5212d8,_0x3930cf){
this['path']=_0x5212d8,this['multiChannel']=!0x1!==_0x3930cf,this['load']();

},'load':function(_0x4dfce3){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4dfce3):ig['addResource'](this):_0x4dfce3&&_0x4dfce3(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
}),ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;\x20codecs=mp4a'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
},ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']],ig['Sound']['channels']=0x4,ig['Sound']['enabled']=!0x0;

}),ig['baked']=!0x0,ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1edf99,_0x8ded9c){
this['gameClass']=_0x1edf99,this['resources']=_0x8ded9c,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x34b3b1=0x0;
_0x34b3b1<this['resources']['length'];
_0x34b3b1++)this['_unloaded']['push'](this['resources'][_0x34b3b1]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2fcc6f=0x0;
_0x2fcc6f<this['resources']['length'];
_0x2fcc6f++)this['loadResource'](this['resources'][_0x2fcc6f]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x4acf1e){
_0x4acf1e['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x171b47,_0x306e79){
if(_0x306e79)this['_unloaded']['erase'](_0x171b47);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x171b47;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4e7685){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x4e7685||0x0;

},'set':function(_0xc1d3bc){
this['target']=_0xc1d3bc||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x2a1ee5=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x2a1ee5;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x703eb=Date['now']();
ig['Timer']['time']+=Math['min']((_0x703eb-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x703eb;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4797f0,_0x51a322,_0x337e02,_0x172ab3,_0x77cd75){
this['fps']=_0x51a322,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x4797f0),this['resize'](_0x337e02,_0x172ab3,_0x77cd75),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x271e5e,_0x59af84,_0x19d4c3){
this['width']=_0x271e5e,this['height']=_0x59af84,this['scale']=_0x19d4c3||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x47ed7b){
this['running']?this['newGameClass']=_0x47ed7b:this['setGameNow'](_0x47ed7b);

},'setGameNow':function(_0x1611e9){
ig['game']=new _0x1611e9(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5f55ed){
if('function'==typeof _0x5f55ed['run'])this['delegate']=_0x5f55ed,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4245ce){
this['context']['fillStyle']=_0x4245ce,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x210228){
return Math['round'](_0x210228)*this['scale'];

},'SMOOTH':function(_0x5ce163){
return Math['round'](_0x5ce163*this['scale']);

},'SUBPIXEL':function(_0xc022ce){
return _0xc022ce*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x1a711c,_0xa170d0){
ig['setVendorAttribute'](_0xa170d0,'imageSmoothingEnabled',!0x1),_0x1a711c['style']['imageRendering']='-moz-crisp-edges',_0x1a711c['style']['imageRendering']='-o-crisp-edges',_0x1a711c['style']['imageRendering']='-webkit-optimize-contrast',_0x1a711c['style']['imageRendering']='crisp-edges',_0x1a711c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x36db9c,_0xcd55da){
ig['setVendorAttribute'](_0xcd55da,'imageSmoothingEnabled',!0x0),_0x36db9c['style']['imageRendering']='',_0x36db9c['style']['msInterpolationMode']='';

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
var _0x4b6a99=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x4b6a99,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x4b6a99,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x4b6a99,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x5f1846){
var _0x340299=this['bindings'][0x0<(_0x5f1846['wheelDelta']?_0x5f1846['wheelDelta']:-0x1*_0x5f1846['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x340299&&(this['actions'][_0x340299]=!0x0,this['presses'][_0x340299]=!0x0,this['delayedKeyup'][_0x340299]=!0x0,_0x5f1846['stopPropagation'](),_0x5f1846['preventDefault']());

},'mousemove':function(_0x3cf979){
var _0x3f6dd8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3f6dd8=ig['system']['scale']*(_0x3f6dd8/ ig['system']['realWidth']),_0x16c99d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x16c99d=ig['system']['canvas']['getBoundingClientRect']()),_0x3cf979=_0x3cf979['touches']?_0x3cf979['touches'][0x0]:_0x3cf979,this['mouse']['x']=(_0x3cf979['clientX']-_0x16c99d['left'])/_0x3f6dd8,this['mouse']['y']=(_0x3cf979['clientY']-_0x16c99d['top'])/_0x3f6dd8;

},'contextmenu':function(_0x4a0020){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x4a0020['stopPropagation'](),_0x4a0020['preventDefault']());

},'keydown':function(_0x286944){
var _0x22a926=_0x286944['target']['tagName'];
if(!('INPUT'==_0x22a926||'TEXTAREA'==_0x22a926)){
if(_0x22a926='keydown'==_0x286944['type']?_0x286944['keyCode']:0x2==_0x286944['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x286944['type']||'mousedown'==_0x286944['type'])&&this['mousemove'](_0x286944),_0x22a926=this['bindings'][_0x22a926])this['actions'][_0x22a926]=!0x0,this['locks'][_0x22a926]||(this['presses'][_0x22a926]=!0x0,this['locks'][_0x22a926]=!0x0),_0x286944['stopPropagation'](),_0x286944['preventDefault']();

}
},'keyup':function(_0x3290ad){
var _0x378fe6=_0x3290ad['target']['tagName'];
if(!('INPUT'==_0x378fe6||'TEXTAREA'==_0x378fe6)){
if(_0x378fe6=this['bindings']['keyup'==_0x3290ad['type']?_0x3290ad['keyCode']:0x2==_0x3290ad['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x378fe6]=!0x0,_0x3290ad['stopPropagation'](),_0x3290ad['preventDefault']();

}
},'devicemotion':function(_0x1fdced){
this['accel']=_0x1fdced['accelerationIncludingGravity'];

},'bind':function(_0x7d7306,_0x275a75){
0x0>_0x7d7306?this['initMouse']():0x0<_0x7d7306&&this['initKeyboard'](),this['bindings'][_0x7d7306]=_0x275a75;

},'bindTouch':function(_0x423a1d,_0x2360b7){
var _0x26258e=ig['$'](_0x423a1d),_0xbffede=this;
_0x26258e['addEventListener']('touchstart',function(_0x157e32){
_0xbffede['touchStart'](_0x157e32,_0x2360b7);

},!0x1),_0x26258e['addEventListener']('touchend',function(_0x1f7fbe){
_0xbffede['touchEnd'](_0x1f7fbe,_0x2360b7);

},!0x1),_0x26258e['addEventListener']('MSPointerDown',function(_0x4c011d){
_0xbffede['touchStart'](_0x4c011d,_0x2360b7);

},!0x1),_0x26258e['addEventListener']('MSPointerUp',function(_0x135c13){
_0xbffede['touchEnd'](_0x135c13,_0x2360b7);

},!0x1);

},'unbind':function(_0x1d8258){
this['delayedKeyup'][this['bindings'][_0x1d8258]]=!0x0,this['bindings'][_0x1d8258]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x2381f0){
return this['actions'][_0x2381f0];

},'pressed':function(_0x1987a5){
return this['presses'][_0x1987a5];

},'released':function(_0x145a4d){
return!!this['delayedKeyup'][_0x145a4d];

},'clearPressed':function(){
for(var _0x2853dd in this['delayedKeyup'])this['actions'][_0x2853dd]=!0x1,this['locks'][_0x2853dd]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x3256c6,_0x1d12f0){
return this['actions'][_0x1d12f0]=!0x0,this['presses'][_0x1d12f0]=!0x0,_0x3256c6['stopPropagation'](),_0x3256c6['preventDefault'](),!0x1;

},'touchEnd':function(_0x4a5511,_0x25dd48){
return this['delayedKeyup'][_0x25dd48]=!0x0,_0x4a5511['stopPropagation'](),_0x4a5511['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x524bb6,_0x615e03,_0x3316ef,_0x1b8806,_0x4efabd,_0x250b4f,_0x52c88d){
ig['system']=new ig['System'](_0x524bb6,_0x3316ef,_0x1b8806,_0x4efabd,_0x250b4f||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x52c88d||ig['Loader'])(_0x615e03,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x34a583,_0x2fbe54,_0x51520d){
this['width']=_0x2fbe54,this['height']=_0x51520d,this['image']=new ig['Image'](_0x34a583);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0xaf49e0,_0x9675ee,_0xdf310a,_0x3552cb){
this['sheet']=_0xaf49e0,this['pivot']={
'x':_0xaf49e0['width']/0x2,'y':_0xaf49e0['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x9675ee,this['sequence']=_0xdf310a,this['stop']=!!_0x3552cb,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x1c1593){
this['timer']['set'](this['frameTime']*-_0x1c1593-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x580815=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x580815/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x580815%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x3b1dbd,_0x3358d7){
var _0x36a806=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x3b1dbd>ig['system']['width']||_0x3358d7>ig['system']['height']||(0x0>_0x3b1dbd+_0x36a806||0x0>_0x3358d7+_0x36a806)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x3b1dbd,_0x3358d7,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x3b1dbd+this['pivot']['x']),ig['system']['getDrawPos'](_0x3358d7+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x51a57c,_0x262ee4,_0x4d62f7){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x51a57c,this['pos']['y']=this['last']['y']=_0x262ee4,ig['merge'](this,_0x4d62f7);

},'reset':function(_0x51fb9a,_0x357ece,_0x3a0c8a){
var _0x34bcbf=this['constructor']['prototype'];
this['pos']['x']=_0x51fb9a,this['pos']['y']=_0x357ece,this['last']['x']=_0x51fb9a,this['last']['y']=_0x357ece,this['vel']['x']=_0x34bcbf['vel']['x'],this['vel']['y']=_0x34bcbf['vel']['y'],this['accel']['x']=_0x34bcbf['accel']['x'],this['accel']['y']=_0x34bcbf['accel']['y'],this['health']=_0x34bcbf['health'],this['_killed']=_0x34bcbf['_killed'],this['standing']=_0x34bcbf['standing'],this['type']=_0x34bcbf['type'],this['checkAgainst']=_0x34bcbf['checkAgainst'],this['collides']=_0x34bcbf['collides'],ig['merge'](this,_0x3a0c8a);

},'addAnim':function(_0x509c87,_0x1f7840,_0x1dee73,_0x6a5d0a){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x509c87+'\x20to.';
return _0x1f7840=new ig['Animation'](this['animSheet'],_0x1f7840,_0x1dee73,_0x6a5d0a),this['anims'][_0x509c87]=_0x1f7840,this['currentAnim']||(this['currentAnim']=_0x1f7840),_0x1f7840;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x384173=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x384173),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x282fe4,_0x1b4bf6,_0x37326f,_0x14c198){
return _0x1b4bf6?(_0x282fe4+_0x1b4bf6*ig['system']['tick'])['limit'](-_0x14c198,_0x14c198):_0x37326f?(_0x1b4bf6=_0x37326f*ig['system']['tick'],0x0<_0x282fe4-_0x1b4bf6?_0x282fe4-_0x1b4bf6:0x0>_0x282fe4+_0x1b4bf6?_0x282fe4+_0x1b4bf6:0x0):_0x282fe4['limit'](-_0x14c198,_0x14c198);

},'handleMovementTrace':function(_0x290227){
this['standing']=!0x1,_0x290227['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x290227['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x290227['collision']['slope']){
var _0x33152c=_0x290227['collision']['slope'];
if(0x0<this['bounciness']){
var _0x272966=this['vel']['x']*_0x33152c['nx']+this['vel']['y']*_0x33152c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x33152c['nx']*_0x272966)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x33152c['ny']*_0x272966)*this['bounciness'];

}else _0x272966=(this['vel']['x']*_0x33152c['x']+this['vel']['y']*_0x33152c['y'])/(_0x33152c['x']*_0x33152c['x']+_0x33152c['y']*_0x33152c['y']),this['vel']['x']=_0x33152c['x']*_0x272966,this['vel']['y']=_0x33152c['y']*_0x272966,_0x33152c=Math['atan2'](_0x33152c['x'],_0x33152c['y']),_0x33152c>this['slopeStanding']['min']&&_0x33152c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x290227['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x33a643){
this['health']-=_0x33a643,0x0>=this['health']&&this['kill']();

},'touches':function(_0xe302){
return!(this['pos']['x']>=_0xe302['pos']['x']+_0xe302['size']['x']||this['pos']['x']+this['size']['x']<=_0xe302['pos']['x']||this['pos']['y']>=_0xe302['pos']['y']+_0xe302['size']['y']||this['pos']['y']+this['size']['y']<=_0xe302['pos']['y']);

},'distanceTo':function(_0x186351){
var _0xad80a3=this['pos']['x']+this['size']['x']/0x2-(_0x186351['pos']['x']+_0x186351['size']['x']/0x2);
return _0x186351=this['pos']['y']+this['size']['y']/0x2-(_0x186351['pos']['y']+_0x186351['size']['y']/0x2),Math['sqrt'](_0xad80a3*_0xad80a3+_0x186351*_0x186351);

},'angleTo':function(_0xb24f8e){
return Math['atan2'](_0xb24f8e['pos']['y']+_0xb24f8e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xb24f8e['pos']['x']+_0xb24f8e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x344792,_0x48fc4c){
_0x344792['checkAgainst']&_0x48fc4c['type']&&_0x344792['check'](_0x48fc4c),_0x48fc4c['checkAgainst']&_0x344792['type']&&_0x48fc4c['check'](_0x344792),_0x344792['collides']&&_0x48fc4c['collides']&&_0x344792['collides']+_0x48fc4c['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x344792,_0x48fc4c);

},ig['Entity']['solveCollision']=function(_0x2f127b,_0x5ab6ca){
var _0x4176b9=null;
if(_0x2f127b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5ab6ca['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4176b9=_0x2f127b;
else{
if(_0x5ab6ca['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2f127b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4176b9=_0x5ab6ca;

}_0x2f127b['last']['x']+_0x2f127b['size']['x']>_0x5ab6ca['last']['x']&&_0x2f127b['last']['x']<_0x5ab6ca['last']['x']+_0x5ab6ca['size']['x']?(_0x2f127b['last']['y']<_0x5ab6ca['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2f127b,_0x5ab6ca,_0x4176b9):ig['Entity']['seperateOnYAxis'](_0x5ab6ca,_0x2f127b,_0x4176b9),_0x2f127b['collideWith'](_0x5ab6ca,'y'),_0x5ab6ca['collideWith'](_0x2f127b,'y')):_0x2f127b['last']['y']+_0x2f127b['size']['y']>_0x5ab6ca['last']['y']&&_0x2f127b['last']['y']<_0x5ab6ca['last']['y']+_0x5ab6ca['size']['y']&&(_0x2f127b['last']['x']<_0x5ab6ca['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2f127b,_0x5ab6ca,_0x4176b9):ig['Entity']['seperateOnXAxis'](_0x5ab6ca,_0x2f127b,_0x4176b9),_0x2f127b['collideWith'](_0x5ab6ca,'x'),_0x5ab6ca['collideWith'](_0x2f127b,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x1bee7f,_0x373c59,_0x32ad37){
var _0x55078a=_0x1bee7f['pos']['x']+_0x1bee7f['size']['x']-_0x373c59['pos']['x'];
_0x32ad37?(_0x32ad37['vel']['x']=-_0x32ad37['vel']['x']*_0x32ad37['bounciness']+(_0x1bee7f===_0x32ad37?_0x373c59:_0x1bee7f)['vel']['x'],_0x373c59=ig['game']['collisionMap']['trace'](_0x32ad37['pos']['x'],_0x32ad37['pos']['y'],_0x32ad37==_0x1bee7f?-_0x55078a:_0x55078a,0x0,_0x32ad37['size']['x'],_0x32ad37['size']['y']),_0x32ad37['pos']['x']=_0x373c59['pos']['x']):(_0x32ad37=(_0x1bee7f['vel']['x']-_0x373c59['vel']['x'])/0x2,_0x1bee7f['vel']['x']=-_0x32ad37,_0x373c59['vel']['x']=_0x32ad37,_0x32ad37=ig['game']['collisionMap']['trace'](_0x1bee7f['pos']['x'],_0x1bee7f['pos']['y'],-_0x55078a/0x2,0x0,_0x1bee7f['size']['x'],_0x1bee7f['size']['y']),_0x1bee7f['pos']['x']=Math['floor'](_0x32ad37['pos']['x']),_0x1bee7f=ig['game']['collisionMap']['trace'](_0x373c59['pos']['x'],_0x373c59['pos']['y'],_0x55078a/0x2,0x0,_0x373c59['size']['x'],_0x373c59['size']['y']),_0x373c59['pos']['x']=Math['ceil'](_0x1bee7f['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5ddff3,_0x5ba8ef,_0x28bc79){
var _0x420559=_0x5ddff3['pos']['y']+_0x5ddff3['size']['y']-_0x5ba8ef['pos']['y'];
if(_0x28bc79){
_0x5ba8ef=_0x5ddff3===_0x28bc79?_0x5ba8ef:_0x5ddff3,_0x28bc79['vel']['y']=-_0x28bc79['vel']['y']*_0x28bc79['bounciness']+_0x5ba8ef['vel']['y'];
var _0x3600c0=0x0;
_0x28bc79==_0x5ddff3&&Math['abs'](_0x28bc79['vel']['y']-_0x5ba8ef['vel']['y'])<_0x28bc79['minBounceVelocity']&&(_0x28bc79['standing']=!0x0,_0x3600c0=_0x5ba8ef['vel']['x']*ig['system']['tick']),_0x5ddff3=ig['game']['collisionMap']['trace'](_0x28bc79['pos']['x'],_0x28bc79['pos']['y'],_0x3600c0,_0x28bc79==_0x5ddff3?-_0x420559:_0x420559,_0x28bc79['size']['x'],_0x28bc79['size']['y']),_0x28bc79['pos']['y']=_0x5ddff3['pos']['y'],_0x28bc79['pos']['x']=_0x5ddff3['pos']['x'];

}else ig['game']['gravity']&&(_0x5ba8ef['standing']||0x0<_0x5ddff3['vel']['y'])?(_0x28bc79=ig['game']['collisionMap']['trace'](_0x5ddff3['pos']['x'],_0x5ddff3['pos']['y'],0x0,-(_0x5ddff3['pos']['y']+_0x5ddff3['size']['y']-_0x5ba8ef['pos']['y']),_0x5ddff3['size']['x'],_0x5ddff3['size']['y']),_0x5ddff3['pos']['y']=_0x28bc79['pos']['y'],0x0<_0x5ddff3['bounciness']&&_0x5ddff3['vel']['y']>_0x5ddff3['minBounceVelocity']?_0x5ddff3['vel']['y']*=-_0x5ddff3['bounciness']:(_0x5ddff3['standing']=!0x0,_0x5ddff3['vel']['y']=0x0)):(_0x28bc79=(_0x5ddff3['vel']['y']-_0x5ba8ef['vel']['y'])/0x2,_0x5ddff3['vel']['y']=-_0x28bc79,_0x5ba8ef['vel']['y']=_0x28bc79,_0x3600c0=_0x5ba8ef['vel']['x']*ig['system']['tick'],_0x28bc79=ig['game']['collisionMap']['trace'](_0x5ddff3['pos']['x'],_0x5ddff3['pos']['y'],_0x3600c0,-_0x420559/0x2,_0x5ddff3['size']['x'],_0x5ddff3['size']['y']),_0x5ddff3['pos']['y']=_0x28bc79['pos']['y'],_0x5ddff3=ig['game']['collisionMap']['trace'](_0x5ba8ef['pos']['x'],_0x5ba8ef['pos']['y'],0x0,_0x420559/0x2,_0x5ba8ef['size']['x'],_0x5ba8ef['size']['y']),_0x5ba8ef['pos']['y']=_0x5ddff3['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3fe395,_0x53b14d){
this['tilesize']=_0x3fe395,this['data']=_0x53b14d,this['height']=_0x53b14d['length'],this['width']=_0x53b14d[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x45338c,_0x13c81e){
var _0x5af647=Math['floor'](_0x45338c/this['tilesize']),_0xf9dd34=Math['floor'](_0x13c81e/this['tilesize']);
return 0x0<=_0x5af647&&_0x5af647<this['width']&&0x0<=_0xf9dd34&&_0xf9dd34<this['height']?this['data'][_0xf9dd34][_0x5af647]:0x0;

},'setTile':function(_0x117e41,_0x1340e1,_0x424677){
_0x117e41=Math['floor'](_0x117e41/this['tilesize']),_0x1340e1=Math['floor'](_0x1340e1/this['tilesize']),0x0<=_0x117e41&&_0x117e41<this['width']&&0x0<=_0x1340e1&&_0x1340e1<this['height']&&(this['data'][_0x1340e1][_0x117e41]=_0x424677);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x587725,_0x5a8e7d,_0x3757ba){
this['parent'](_0x587725,_0x5a8e7d),this['tiledef']=_0x3757ba||ig['CollisionMap']['defaultTileDef'];
for(var _0x38c2a5 in this['tiledef'])_0x38c2a5|0x0>this['lastSlope']&&(this['lastSlope']=_0x38c2a5|0x0);

},'trace':function(_0x4f7102,_0x480780,_0x27f05c,_0x50a052,_0x31914c,_0x474699){
var _0x437415={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4f7102,'y':_0x480780
},'tile':{
'x':0x0,'y':0x0
}
},_0x27b4ba=Math['ceil'](Math['max'](Math['abs'](_0x27f05c),Math['abs'](_0x50a052))/this['tilesize']);
if(0x1<_0x27b4ba){
for(var _0x25d212=_0x27f05c/_0x27b4ba,_0x3004bb=_0x50a052/_0x27b4ba,_0x11a607=0x0;
_0x11a607<_0x27b4ba&&(_0x25d212||_0x3004bb)&&!(this['_traceStep'](_0x437415,_0x4f7102,_0x480780,_0x25d212,_0x3004bb,_0x31914c,_0x474699,_0x27f05c,_0x50a052,_0x11a607),_0x4f7102=_0x437415['pos']['x'],_0x480780=_0x437415['pos']['y'],_0x437415['collision']['x']&&(_0x27f05c=_0x25d212=0x0),_0x437415['collision']['y']&&(_0x50a052=_0x3004bb=0x0),_0x437415['collision']['slope']);
_0x11a607++);

}else this['_traceStep'](_0x437415,_0x4f7102,_0x480780,_0x27f05c,_0x50a052,_0x31914c,_0x474699,_0x27f05c,_0x50a052,0x0);
return _0x437415;

},'_traceStep':function(_0x5c7fc,_0x559e88,_0x503d42,_0x18026e,_0x4090d7,_0x56a093,_0x26ec00,_0x274cc4,_0x17656b,_0x4279b6){
_0x5c7fc['pos']['x']+=_0x18026e,_0x5c7fc['pos']['y']+=_0x4090d7;
var _0x3ba301=0x0;
if(_0x18026e){
var _0x4f0381=0x0<_0x18026e?_0x56a093:0x0,_0x136a96=0x0>_0x18026e?this['tilesize']:0x0,_0x3ba301=Math['max'](Math['floor'](_0x503d42/this['tilesize']),0x0),_0x2572d3=Math['min'](Math['ceil']((_0x503d42+_0x26ec00)/this['tilesize']),this['height']);
_0x18026e=Math['floor']((_0x5c7fc['pos']['x']+_0x4f0381)/this['tilesize']);
var _0x54b639=Math['floor']((_0x559e88+_0x4f0381)/this['tilesize']);
if(0x0<_0x4279b6||_0x18026e==_0x54b639||0x0>_0x54b639||_0x54b639>=this['width'])_0x54b639=-0x1;
if(0x0<=_0x18026e&&_0x18026e<this['width']){
for(var _0x1e4fb2=_0x3ba301;
_0x1e4fb2<_0x2572d3&&!(-0x1!=_0x54b639&&(_0x3ba301=this['data'][_0x1e4fb2][_0x54b639],0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x54b639,_0x1e4fb2)));
_0x1e4fb2++)if(_0x3ba301=this['data'][_0x1e4fb2][_0x18026e],0x1==_0x3ba301||_0x3ba301>this['lastSlope']||0x1<_0x3ba301&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x18026e,_0x1e4fb2)){
if(0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&_0x5c7fc['collision']['slope'])break;
_0x5c7fc['collision']['x']=!0x0,_0x5c7fc['tile']['x']=_0x3ba301,_0x559e88=_0x5c7fc['pos']['x']=_0x18026e*this['tilesize']-_0x4f0381+_0x136a96,_0x274cc4=0x0;
break;

}
}
}if(_0x4090d7){
_0x4f0381=0x0<_0x4090d7?_0x26ec00:0x0,_0x4090d7=0x0>_0x4090d7?this['tilesize']:0x0,_0x3ba301=Math['max'](Math['floor'](_0x5c7fc['pos']['x']/this['tilesize']),0x0),_0x136a96=Math['min'](Math['ceil']((_0x5c7fc['pos']['x']+_0x56a093)/this['tilesize']),this['width']),_0x1e4fb2=Math['floor']((_0x5c7fc['pos']['y']+_0x4f0381)/this['tilesize']),_0x2572d3=Math['floor']((_0x503d42+_0x4f0381)/this['tilesize']);
if(0x0<_0x4279b6||_0x1e4fb2==_0x2572d3||0x0>_0x2572d3||_0x2572d3>=this['height'])_0x2572d3=-0x1;
if(0x0<=_0x1e4fb2&&_0x1e4fb2<this['height']){
for(_0x18026e=_0x3ba301;
_0x18026e<_0x136a96&&!(-0x1!=_0x2572d3&&(_0x3ba301=this['data'][_0x2572d3][_0x18026e],0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x18026e,_0x2572d3)));
_0x18026e++)if(_0x3ba301=this['data'][_0x1e4fb2][_0x18026e],0x1==_0x3ba301||_0x3ba301>this['lastSlope']||0x1<_0x3ba301&&this['_checkTileDef'](_0x5c7fc,_0x3ba301,_0x559e88,_0x503d42,_0x274cc4,_0x17656b,_0x56a093,_0x26ec00,_0x18026e,_0x1e4fb2)){
if(0x1<_0x3ba301&&_0x3ba301<=this['lastSlope']&&_0x5c7fc['collision']['slope'])break;
_0x5c7fc['collision']['y']=!0x0,_0x5c7fc['tile']['y']=_0x3ba301,_0x5c7fc['pos']['y']=_0x1e4fb2*this['tilesize']-_0x4f0381+_0x4090d7;
break;

}
}
}
},'_checkTileDef':function(_0x19b6d7,_0xb5f5fb,_0x4b3333,_0x2fa8f1,_0xcb53e8,_0x412a42,_0x27c479,_0x43af8f,_0x211b52,_0x30939b){
var _0x418d21=this['tiledef'][_0xb5f5fb];
if(!_0x418d21)return!0x1;
_0xb5f5fb=(_0x418d21[0x2]-_0x418d21[0x0])*this['tilesize'];
var _0x4622fc=(_0x418d21[0x3]-_0x418d21[0x1])*this['tilesize'],_0x58e785=_0x418d21[0x4];
_0x27c479=_0x4b3333+_0xcb53e8+(0x0>_0x4622fc?_0x27c479:0x0)-(_0x211b52+_0x418d21[0x0])*this['tilesize'],_0x43af8f=_0x2fa8f1+_0x412a42+(0x0<_0xb5f5fb?_0x43af8f:0x0)-(_0x30939b+_0x418d21[0x1])*this['tilesize'];
if(0x0<_0xb5f5fb*_0x43af8f-_0x4622fc*_0x27c479){
if(0x0>_0xcb53e8*-_0x4622fc+_0x412a42*_0xb5f5fb)return _0x58e785;
_0x211b52=Math['sqrt'](_0xb5f5fb*_0xb5f5fb+_0x4622fc*_0x4622fc),_0x30939b=_0x4622fc/_0x211b52,_0x211b52=-_0xb5f5fb/_0x211b52;
var _0x228df8=_0x27c479*_0x30939b+_0x43af8f*_0x211b52,_0x418d21=_0x30939b*_0x228df8,_0x228df8=_0x211b52*_0x228df8;
if(_0x418d21*_0x418d21+_0x228df8*_0x228df8>=_0xcb53e8*_0xcb53e8+_0x412a42*_0x412a42)return _0x58e785||0.5>_0xb5f5fb*(_0x43af8f-_0x412a42)-_0x4622fc*(_0x27c479-_0xcb53e8);
return _0x19b6d7['pos']['x']=_0x4b3333+_0xcb53e8-_0x418d21,_0x19b6d7['pos']['y']=_0x2fa8f1+_0x412a42-_0x228df8,_0x19b6d7['collision']['slope']={
'x':_0xb5f5fb,'y':_0x4622fc,'nx':_0x30939b,'ny':_0x211b52
},!0x0;

}return!0x1;

}
});
var _0x5b1f91=0x1/0x3,_0x43a886=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x43a886,!0x0],0x6:[0x0,_0x43a886,0x1,_0x5b1f91,!0x0],0x7:[0x0,_0x5b1f91,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x43a886,0x1,0x1,0x0,!0x0],0x2b:[_0x5b1f91,0x1,_0x43a886,0x0,!0x0],0x36:[0x0,0x1,_0x5b1f91,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x5b1f91,!0x0],0x1c:[0x0,_0x5b1f91,0x1,_0x43a886,!0x0],0x1d:[0x0,_0x43a886,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x5b1f91,0x1,!0x0],0x2c:[_0x5b1f91,0x0,_0x43a886,0x1,!0x0],0x37:[_0x43a886,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x5b1f91,0x0,0x0,!0x0],0x11:[0x1,_0x43a886,0x0,_0x5b1f91,!0x0],0x12:[0x1,0x1,0x0,_0x43a886,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x5b1f91,0x1,0x0,0x0,!0x0],0x29:[_0x43a886,0x1,_0x5b1f91,0x0,!0x0],0x34:[0x1,0x1,_0x43a886,0x0,!0x0],0x26:[0x1,_0x43a886,0x0,0x1,!0x0],0x27:[0x1,_0x5b1f91,0x0,_0x43a886,!0x0],0x28:[0x1,0x0,0x0,_0x5b1f91,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x43a886,0x1,!0x0],0x2a:[_0x43a886,0x0,_0x5b1f91,0x1,!0x0],0x35:[_0x5b1f91,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4e8989,_0x23685c,_0x45e3b0,_0x2456c9){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4e8989+_0x45e3b0,'y':_0x23685c+_0x2456c9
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

},'init':function(_0x270eea,_0x4e39ad,_0x201647){
this['parent'](_0x270eea,_0x4e39ad),this['setTileset'](_0x201647);

},'setTileset':function(_0x407ea7){
this['tilesetName']=_0x407ea7 instanceof ig['Image']?_0x407ea7['path']:_0x407ea7,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4d0c7c,_0x270e40){
this['scroll']['x']=_0x4d0c7c/this['distance'],this['scroll']['y']=_0x270e40/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3b7fa2=this['width']*this['tilesize']*ig['system']['scale'],_0x21fe78=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3b7fa2,_0x21fe78),this['chunkSize']);
var _0x3180d1=Math['ceil'](_0x3b7fa2/this['chunkSize']),_0xc2153f=Math['ceil'](_0x21fe78/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x9c092f=0x0;
_0x9c092f<_0xc2153f;
_0x9c092f++){
this['preRenderedChunks'][_0x9c092f]=[];
for(var _0x3fc585=0x0;
_0x3fc585<_0x3180d1;
_0x3fc585++)this['preRenderedChunks'][_0x9c092f][_0x3fc585]=this['preRenderChunk'](_0x3fc585,_0x9c092f,_0x3fc585==_0x3180d1-0x1?_0x3b7fa2-_0x3fc585*this['chunkSize']:this['chunkSize'],_0x9c092f==_0xc2153f-0x1?_0x21fe78-_0x9c092f*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0xf3e199,_0xcbfc3a,_0x5655e9,_0x4e6d55){
var _0x3291f6=_0x5655e9/this['tilesize']/ ig['system']['scale']+0x1,_0x2949d3=_0x4e6d55/this['tilesize']/ ig['system']['scale']+0x1,_0x3f2787=_0xf3e199*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x40857c=_0xcbfc3a*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0xf3e199=Math['floor'](_0xf3e199*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0xcbfc3a=Math['floor'](_0xcbfc3a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x52e19d=ig['$new']('canvas');
_0x52e19d['width']=_0x5655e9,_0x52e19d['height']=_0x4e6d55,_0x52e19d['retinaResolutionEnabled']=!0x1,_0x4e6d55=_0x52e19d['getContext']('2d'),ig['System']['scaleMode'](_0x52e19d,_0x4e6d55),_0x5655e9=ig['system']['context'],ig['system']['context']=_0x4e6d55;
for(_0x4e6d55=0x0;
_0x4e6d55<_0x3291f6;
_0x4e6d55++)for(var _0xbdb0d7=0x0;
_0xbdb0d7<_0x2949d3;
_0xbdb0d7++)if(_0x4e6d55+_0xf3e199<this['width']&&_0xbdb0d7+_0xcbfc3a<this['height']){
var _0xfc7d8f=this['data'][_0xbdb0d7+_0xcbfc3a][_0x4e6d55+_0xf3e199];
_0xfc7d8f&&this['tiles']['drawTile'](_0x4e6d55*this['tilesize']-_0x3f2787,_0xbdb0d7*this['tilesize']-_0x40857c,_0xfc7d8f-0x1,this['tilesize']);

}return ig['system']['context']=_0x5655e9,_0x52e19d;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x1eb33a=ig['system']['getDrawPos'](this['scroll']['x']),_0x1c6567=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x66084f=this['width']*this['tilesize']*ig['system']['scale'],_0x1eb33a=(_0x1eb33a%_0x66084f+_0x66084f)%_0x66084f,_0x66084f=this['height']*this['tilesize']*ig['system']['scale'],_0x1c6567=(_0x1c6567%_0x66084f+_0x66084f)%_0x66084f;
var _0x66084f=Math['max'](Math['floor'](_0x1eb33a/this['chunkSize']),0x0),_0x2c1956=Math['max'](Math['floor'](_0x1c6567/this['chunkSize']),0x0),_0x4e1179=Math['ceil']((_0x1eb33a+ig['system']['realWidth'])/this['chunkSize']),_0x45c861=Math['ceil']((_0x1c6567+ig['system']['realHeight'])/this['chunkSize']),_0x582a42=this['preRenderedChunks'][0x0]['length'],_0x25efe4=this['preRenderedChunks']['length'];
this['repeat']||(_0x4e1179=Math['min'](_0x4e1179,_0x582a42),_0x45c861=Math['min'](_0x45c861,_0x25efe4));
for(var _0x4ea530=0x0;
_0x2c1956<_0x45c861;
_0x2c1956++){
for(var _0x45c38f=0x0,_0x1b867c=_0x66084f;
_0x1b867c<_0x4e1179;
_0x1b867c++){
var _0x2e976f=this['preRenderedChunks'][_0x2c1956%_0x25efe4][_0x1b867c%_0x582a42],_0x2cbd3e=-_0x1eb33a+_0x1b867c*this['chunkSize']-_0x45c38f,_0x52730e=-_0x1c6567+_0x2c1956*this['chunkSize']-_0x4ea530;
ig['system']['context']['drawImage'](_0x2e976f,_0x2cbd3e,_0x52730e),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2cbd3e,_0x52730e,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x2e976f['width']<this['chunkSize']&&_0x2cbd3e+_0x2e976f['width']<ig['system']['realWidth']&&(_0x45c38f+=this['chunkSize']-_0x2e976f['width'],_0x4e1179++);

}this['repeat']&&_0x2e976f['height']<this['chunkSize']&&_0x52730e+_0x2e976f['height']<ig['system']['realHeight']&&(_0x4ea530+=this['chunkSize']-_0x2e976f['height'],_0x45c861++);

}
},'drawTiled':function(){
for(var _0x134943=0x0,_0x2c9f87=null,_0x2f19f7=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x959c50=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2f0971=this['scroll']['x']%this['tilesize'],_0x151d8e=this['scroll']['y']%this['tilesize'],_0x5df025=-_0x2f0971-this['tilesize'],_0x2f0971=ig['system']['width']+this['tilesize']-_0x2f0971,_0x819e4a=ig['system']['height']+this['tilesize']-_0x151d8e,_0x1f5920=-0x1,_0x151d8e=-_0x151d8e-this['tilesize'];
_0x151d8e<_0x819e4a;
_0x1f5920++,_0x151d8e+=this['tilesize']){
var _0x1c0018=_0x1f5920+_0x959c50;
if(_0x1c0018>=this['height']||0x0>_0x1c0018){
if(!this['repeat'])continue;
_0x1c0018=(_0x1c0018%this['height']+this['height'])%this['height'];

}for(var _0x5a5a67=-0x1,_0x569d63=_0x5df025;
_0x569d63<_0x2f0971;
_0x5a5a67++,_0x569d63+=this['tilesize']){
_0x134943=_0x5a5a67+_0x2f19f7;
if(_0x134943>=this['width']||0x0>_0x134943){
if(!this['repeat'])continue;
_0x134943=(_0x134943%this['width']+this['width'])%this['width'];

}if(_0x134943=this['data'][_0x1c0018][_0x134943])(_0x2c9f87=this['anims'][_0x134943-0x1])?_0x2c9f87['draw'](_0x569d63,_0x151d8e):this['tiles']['drawTile'](_0x569d63,_0x151d8e,_0x134943-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5eb215){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x2bb6ac=0x0;
_0x2bb6ac<_0x5eb215['entities']['length'];
_0x2bb6ac++){
var _0x2a7db4=_0x5eb215['entities'][_0x2bb6ac];
this['spawnEntity'](_0x2a7db4['type'],_0x2a7db4['x'],_0x2a7db4['y'],_0x2a7db4['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x2bb6ac=0x0;
_0x2bb6ac<_0x5eb215['layer']['length'];
_0x2bb6ac++)if(_0x2a7db4=_0x5eb215['layer'][_0x2bb6ac],'collision'==_0x2a7db4['name'])this['collisionMap']=new ig['CollisionMap'](_0x2a7db4['tilesize'],_0x2a7db4['data']);
else{
var _0x3c6608=new ig['BackgroundMap'](_0x2a7db4['tilesize'],_0x2a7db4['data'],_0x2a7db4['tilesetName']);
_0x3c6608['anims']=this['backgroundAnims'][_0x2a7db4['tilesetName']]||{

},_0x3c6608['repeat']=_0x2a7db4['repeat'],_0x3c6608['distance']=_0x2a7db4['distance'],_0x3c6608['foreground']=!!_0x2a7db4['foreground'],_0x3c6608['preRender']=!!_0x2a7db4['preRender'],_0x3c6608['name']=_0x2a7db4['name'],this['backgroundMaps']['push'](_0x3c6608);

}for(_0x2bb6ac=0x0;
_0x2bb6ac<this['entities']['length'];
_0x2bb6ac++)this['entities'][_0x2bb6ac]['ready']();

},'loadLevelDeferred':function(_0x4cb8cc){
this['_levelToLoad']=_0x4cb8cc;

},'getMapByName':function(_0xd9803d){
if('collision'==_0xd9803d)return this['collisionMap'];
for(var _0x11410d=0x0;
_0x11410d<this['backgroundMaps']['length'];
_0x11410d++)if(this['backgroundMaps'][_0x11410d]['name']==_0xd9803d)return this['backgroundMaps'][_0x11410d];
return null;

},'getEntityByName':function(_0x3e3f44){
return this['namedEntities'][_0x3e3f44];

},'getEntitiesByType':function(_0x4e5772){
_0x4e5772='string'===typeof _0x4e5772?ig['global'][_0x4e5772]:_0x4e5772;
for(var _0x3676b8=[],_0x4f5b26=0x0;
_0x4f5b26<this['entities']['length'];
_0x4f5b26++){
var _0xcf829a=this['entities'][_0x4f5b26];
_0xcf829a instanceof _0x4e5772&&!_0xcf829a['_killed']&&_0x3676b8['push'](_0xcf829a);

}return _0x3676b8;

},'spawnEntity':function(_0xc89cd1,_0x385969,_0x3229d1,_0x28e10a){
var _0x457fc0='string'===typeof _0xc89cd1?ig['global'][_0xc89cd1]:_0xc89cd1;
if(!_0x457fc0)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0xc89cd1;
return _0xc89cd1=new _0x457fc0(_0x385969,_0x3229d1,_0x28e10a||{

}),this['entities']['push'](_0xc89cd1),_0xc89cd1['name']&&(this['namedEntities'][_0xc89cd1['name']]=_0xc89cd1),_0xc89cd1;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x532dd4){
_0x532dd4['name']&&delete this['namedEntities'][_0x532dd4['name']],_0x532dd4['_killed']=!0x0,_0x532dd4['type']=ig['Entity']['TYPE']['NONE'],_0x532dd4['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x532dd4['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x532dd4);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0xdbf865=0x0;
_0xdbf865<this['_deferredKill']['length'];
_0xdbf865++)this['_deferredKill'][_0xdbf865]['erase'](),this['entities']['erase'](this['_deferredKill'][_0xdbf865]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5d48c6 in this['backgroundAnims']){
var _0xdbf865=this['backgroundAnims'][_0x5d48c6],_0x2507a2;
for(_0x2507a2 in _0xdbf865)_0xdbf865[_0x2507a2]['update']();

}
},'updateEntities':function(){
for(var _0x17169e=0x0;
_0x17169e<this['entities']['length'];
_0x17169e++){
var _0x506747=this['entities'][_0x17169e];
_0x506747['_killed']||_0x506747['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x283774;
for(_0x283774=0x0;
_0x283774<this['backgroundMaps']['length'];
_0x283774++){
var _0x2e199b=this['backgroundMaps'][_0x283774];
if(_0x2e199b['foreground'])break;
_0x2e199b['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e199b['draw']();

}this['drawEntities']();
for(_0x283774;
_0x283774<this['backgroundMaps']['length'];
_0x283774++)_0x2e199b=this['backgroundMaps'][_0x283774],_0x2e199b['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2e199b['draw']();

},'drawEntities':function(){
for(var _0x298eb4=0x0;
_0x298eb4<this['entities']['length'];
_0x298eb4++)this['entities'][_0x298eb4]['draw']();

},'checkEntities':function(){
for(var _0x54a2e8={

},_0x1e9554=0x0;
_0x1e9554<this['entities']['length'];
_0x1e9554++){
var _0x198530=this['entities'][_0x1e9554];
if(!(_0x198530['type']==ig['Entity']['TYPE']['NONE']&&_0x198530['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x198530['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x13f500={

},_0x1d91f7=Math['floor'](_0x198530['pos']['y']/this['cellSize']),_0x13224d=Math['floor']((_0x198530['pos']['x']+_0x198530['size']['x'])/this['cellSize'])+0x1,_0x3f1433=Math['floor']((_0x198530['pos']['y']+_0x198530['size']['y'])/this['cellSize'])+0x1,_0x4f8fa4=Math['floor'](_0x198530['pos']['x']/this['cellSize']);
_0x4f8fa4<_0x13224d;
_0x4f8fa4++)for(var _0x4f4453=_0x1d91f7;
_0x4f4453<_0x3f1433;
_0x4f4453++)if(_0x54a2e8[_0x4f8fa4]){
if(_0x54a2e8[_0x4f8fa4][_0x4f4453]){
for(var _0x5121d2=_0x54a2e8[_0x4f8fa4][_0x4f4453],_0x56d431=0x0;
_0x56d431<_0x5121d2['length'];
_0x56d431++)_0x198530['touches'](_0x5121d2[_0x56d431])&&!_0x13f500[_0x5121d2[_0x56d431]['id']]&&(_0x13f500[_0x5121d2[_0x56d431]['id']]=!0x0,ig['Entity']['checkPair'](_0x198530,_0x5121d2[_0x56d431]));
_0x5121d2['push'](_0x198530);

}else _0x54a2e8[_0x4f8fa4][_0x4f4453]=[_0x198530];

}else _0x54a2e8[_0x4f8fa4]={

},_0x54a2e8[_0x4f8fa4][_0x4f4453]=[_0x198530];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x50d6e2,_0x4c1b54){
return _0x50d6e2['zIndex']-_0x4c1b54['zIndex'];

},'POS_X':function(_0x27c6eb,_0xa553e1){
return _0x27c6eb['pos']['x']+_0x27c6eb['size']['x']-(_0xa553e1['pos']['x']+_0xa553e1['size']['x']);

},'POS_Y':function(_0x1e7844,_0x3c5022){
return _0x1e7844['pos']['y']+_0x1e7844['size']['y']-(_0x3c5022['pos']['y']+_0x3c5022['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x4f5f63=0x1,_0x39a37e={

};
window['ig']['setAnimation']=function(_0x133051){
var _0x45f798=_0x4f5f63++;
_0x39a37e[_0x45f798]=!0x0;
var _0x571276=ig['system']['fps']||0x3c;
performance['now']();
var _0x19ba8a=function(_0x2aeff7){
if(_0x39a37e[_0x45f798]){
window['requestAnimationFrame'](_0x19ba8a);
for(_0x133051();
performance['now']()-_0x2aeff7<0x3e8/_0x571276;
);

}
};
return window['requestAnimationFrame'](_0x19ba8a),_0x45f798;

},window['ig']['clearAnimation']=function(_0x31e4d9){
delete _0x39a37e[_0x31e4d9];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x322882=Date['now'](),_0x3c2324=(_0x322882-ig['Timer']['_last'])/0x3e8;
0x0>_0x3c2324&&(_0x3c2324=0x0),ig['Timer']['time']+=Math['min'](_0x3c2324,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x322882;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x29ecba,_0x1f7cc5){
_0x1f7cc5['imageSmoothingEnabled']=_0x1f7cc5['msImageSmoothingEnabled']=_0x1f7cc5['mozImageSmoothingEnabled']=_0x1f7cc5['oImageSmoothingEnabled']=!0x1,_0x29ecba['style']['imageRendering']='-moz-crisp-edges',_0x29ecba['style']['imageRendering']='-o-crisp-edges',_0x29ecba['style']['imageRendering']='-webkit-optimize-contrast',_0x29ecba['style']['imageRendering']='crisp-edges',_0x29ecba['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5943e2,_0x284fa9){
_0x284fa9['imageSmoothingEnabled']=_0x284fa9['msImageSmoothingEnabled']=_0x284fa9['mozImageSmoothingEnabled']=_0x284fa9['oImageSmoothingEnabled']=!0x0,_0x5943e2['style']['imageRendering']='',_0x5943e2['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1209e8=!0x1;
try{
_0x1209e8=window['self']!==window['top'],!0x1===_0x1209e8&&(_0x1209e8=0x0<window['frames']['length']);

}catch(_0x56d29b){
_0x1209e8=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2dded4){
var _0x1804ac=_0x2dded4['target']['tagName'];
if(!('INPUT'==_0x1804ac||'TEXTAREA'==_0x1804ac)){
if(_0x1804ac='keydown'==_0x2dded4['type']?_0x2dded4['keyCode']:0x2==_0x2dded4['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1209e8&&0x0>_0x1804ac&&window['focus'](),('touchstart'==_0x2dded4['type']||'mousedown'==_0x2dded4['type'])&&this['mousemove'](_0x2dded4),_0x1804ac=this['bindings'][_0x1804ac])this['actions'][_0x1804ac]=!0x0,this['locks'][_0x1804ac]||(this['presses'][_0x1804ac]=!0x0,this['locks'][_0x1804ac]=!0x0),_0x2dded4['stopPropagation'](),_0x2dded4['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x32b7f2){
var _0x43db35=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x50920c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x50920c=ig['system']['canvas']['getBoundingClientRect']()),_0x32b7f2=_0x32b7f2['touches']?_0x32b7f2['touches'][0x0]:_0x32b7f2,this['mouse']['x']=(_0x32b7f2['clientX']-_0x50920c['left'])/_0x43db35,this['mouse']['y']=(_0x32b7f2['clientY']-_0x50920c['top'])/_0x43db35;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4dc8fe){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x2d9abc){
var _0x2bc8c7=_0x2d9abc['target']['tagName'];
if(!('INPUT'==_0x2bc8c7||'TEXTAREA'==_0x2bc8c7)){
if(_0x2bc8c7=this['bindings']['keyup'==_0x2d9abc['type']?_0x2d9abc['keyCode']:0x2==_0x2d9abc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
if(this['delayedKeyup'][_0x2bc8c7]=!0x0,_0x2d9abc['stopPropagation'](),_0x2d9abc['preventDefault'](),ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x346650){

}
}
},'clearState':function(_0x475479){
this['actions'][_0x475479]=!0x1;

},'clearAllState':function(){
for(var _0xb9957c in this['actions'])this['clearState'](_0xb9957c);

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
var _0xedca96=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xedca96&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
var _0x1594fd=this['findSteeringWheelIndex'](this['list']);
this['isSupported']=_0xedca96&&0x0<=_0x1594fd;

},'gamePadDisconnected':function(){
console['log']('A\x20gamepad\x20disconnected:'),this['isSupported']=!0x1;

},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x13e8f2){
return'object'==typeof _0x13e8f2?_0x13e8f2['pressed']:0x1==_0x13e8f2;

},'buttonDown':function(_0x392aaf){
console['log'](_0x392aaf);
if(_0x392aaf=this['bindings'][_0x392aaf])this['states'][_0x392aaf]=!0x0,this['downLocks'][_0x392aaf]||(this['presses'][_0x392aaf]=!0x0,this['downLocks'][_0x392aaf]=!0x0);

},'buttonUp':function(_0x2e681a){
if((_0x2e681a=this['bindings'][_0x2e681a])&&this['downLocks'][_0x2e681a]&&!this['upLocks'][_0x2e681a])this['states'][_0x2e681a]=!0x1,this['releases'][_0x2e681a]=!0x0,this['upLocks'][_0x2e681a]=!0x0;

},'clearPressed':function(){
for(var _0x5a71f8 in this['releases'])this['states'][_0x5a71f8]=!0x1,this['downLocks'][_0x5a71f8]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x505503,_0x558132){
this['bindings'][_0x505503]=_0x558132;

},'unbind':function(_0x554865){
this['releases'][this['bindings'][_0x554865]]=!0x0,this['bindings'][_0x554865]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x223a15){
return this['states'][_0x223a15];

},'pressed':function(_0x4a4121){
return this['presses'][_0x4a4121];

},'released':function(_0x431c6c){
return this['releases'][_0x431c6c];

},'clamp':function(_0xa81170,_0x3f60aa,_0x8b53f4){
return _0xa81170<_0x3f60aa?_0x3f60aa:_0xa81170>_0x8b53f4?_0x8b53f4:_0xa81170;

},'findSteeringWheelIndex':function(_0x1d6039){
for(var _0x406f97=-0x1,_0x27ff73=0x0;
_0x27ff73<_0x1d6039['length'];
_0x27ff73++)if(_0x1d6039[_0x27ff73]&&'standard'!==_0x1d6039[_0x27ff73]['mapping']){
_0x406f97=_0x27ff73;
break;

}return _0x406f97;

},'poll':function(){
if(this['isSupported']&&(this['accelerator']=this['steering']=this['brake']=0x0,this['list']=navigator['getGamepads'](),!(0x0>this['steeringIndex']&&(this['steeringIndex']=this['findSteeringWheelIndex'](this['list']),0x0>this['steeringIndex'])))){
for(var _0x185292 in this['bindings']){
var _0x4c4e05=this['list'][this['steeringIndex']];
_0x4c4e05&&_0x4c4e05['buttons']&&(this['buttonPressed'](_0x4c4e05['buttons'][_0x185292])?this['buttonDown'](_0x185292):this['buttonUp'](_0x185292));

}_0x4c4e05=this['list'][this['steeringIndex']],_0x185292=_0x4c4e05['axes'][ig['WHEELKEY']['AXIS0']];
var _0x1bea19=_0x4c4e05['axes'][ig['WHEELKEY']['AXIS1']];
this['accelerator']=_0x4c4e05['axes'][ig['WHEELKEY']['AXIS5']],this['steering']=_0x185292,this['brake']=_0x1bea19,this['accelerator']=this['clamp'](this['accelerator'],-0x1,0x1),this['steering']=this['clamp'](this['steering'],-0x1,0x1),this['brake']=this['clamp'](this['brake'],-0x1,0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x105dab,_0x2be52a){
this['x']=_0x105dab||0x0,this['y']=_0x2be52a||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x143f66){
return typeof _0x143f66===this['valType']&&(this['y']=_0x143f66),this['y'];

},'col':function(_0x254877){
return typeof _0x254877===this['valType']&&(this['x']=_0x254877),this['x'];

},'add':function(_0x5eef54){
return _0x5eef54 instanceof Vector2?(this['x']+=_0x5eef54['x'],this['y']+=_0x5eef54['y']):(this['x']+=_0x5eef54,this['y']+=_0x5eef54),this;

},'sub':function(_0x531d43){
return _0x531d43 instanceof Vector2?(this['x']-=_0x531d43['x'],this['y']-=_0x531d43['y']):(this['x']-=_0x531d43,this['y']-=_0x531d43),this;

},'mul':function(_0x42c066){
return _0x42c066 instanceof Vector2?(this['x']*=_0x42c066['x'],this['y']*=_0x42c066['y']):(this['x']*=_0x42c066,this['y']*=_0x42c066),this;

},'div':function(_0x4190c5){
return _0x4190c5 instanceof Vector2?(0x0!=_0x4190c5['x']&&(this['x']/=_0x4190c5['x']),0x0!=_0x4190c5['y']&&(this['y']/=_0x4190c5['y'])):0x0!=_0x4190c5&&(this['x']/=_0x4190c5,this['y']/=_0x4190c5),this;

},'equals':function(_0x4d9c86){
return this['x']==_0x4d9c86['x']&&this['y']==_0x4d9c86['y'];

},'dot':function(_0x798628){
return this['x']*_0x798628['x']+this['y']*_0x798628['y'];

},'cross':function(_0x351e91){
return this['x']*_0x351e91['y']-this['y']*_0x351e91['x'];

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

},'angleTo':function(_0x4fff3d){
return Math['acos'](this['dot'](_0x4fff3d)/(this['length']()*_0x4fff3d['length']()));

},'toArray':function(_0x4a6f6b){
return[this['x'],this['y']]['slice'](0x0,_0x4a6f6b||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x4dcb67,_0x2f52b1){
return this['x']=_0x4dcb67,this['y']=_0x2f52b1,this;

},'unit':function(){
var _0x51cb6d=this['length']();
if(0x0<_0x51cb6d)return new Vector2(this['x']/_0x51cb6d,this['y']/_0x51cb6d);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x4cabb4=this['x'];
return this['x']=-this['y'],this['y']=_0x4cabb4,this;

},'turnLeft':function(){
var _0x2840d5=this['x'];
return this['x']=this['y'],this['y']=-_0x2840d5,this;

},'rotate':function(_0x30505b){
var _0x40adc9=this['clone']();
return this['x']=_0x40adc9['x']*Math['cos'](_0x30505b)-_0x40adc9['y']*Math['sin'](_0x30505b),this['y']=_0x40adc9['x']*Math['sin'](_0x30505b)+_0x40adc9['y']*Math['cos'](_0x30505b),this;

}
},Vector2['negative']=function(_0x26e1cf){
return new Vector2(-_0x26e1cf['x'],-_0x26e1cf['y']);

},Vector2['add']=function(_0x46d4bf,_0x36e079){
return _0x36e079 instanceof Vector2?new Vector2(_0x46d4bf['x']+_0x36e079['x'],_0x46d4bf['y']+_0x36e079['y']):new Vector2(_0x46d4bf['x']+v,_0x46d4bf['y']+v);

},Vector2['subtract']=function(_0x47c753,_0x2cca71){
return _0x2cca71 instanceof Vector2?new Vector2(_0x47c753['x']-_0x2cca71['x'],_0x47c753['y']-_0x2cca71['y']):new Vector2(_0x47c753['x']-v,_0x47c753['y']-v);

},Vector2['multiply']=function(_0x4a049d,_0xbf8776){
return _0xbf8776 instanceof Vector2?new Vector2(_0x4a049d['x']*_0xbf8776['x'],_0x4a049d['y']*_0xbf8776['y']):new Vector2(_0x4a049d['x']*v,_0x4a049d['y']*v);

},Vector2['divide']=function(_0x4221b2,_0x497a2e){
return _0x497a2e instanceof Vector2?new Vector2(_0x4221b2['x']/_0x497a2e['x'],_0x4221b2['y']/_0x497a2e['y']):new Vector2(_0x4221b2['x']/v,_0x4221b2['y']/v);

},Vector2['equals']=function(_0x392a3b,_0x2032ab){
return _0x392a3b['x']==_0x2032ab['x']&&_0x392a3b['y']==_0x2032ab['y'];

},Vector2['dot']=function(_0x42b8c9,_0x435ced){
return _0x42b8c9['x']*_0x435ced['x']+_0x42b8c9['y']*_0x435ced['y'];

},Vector2['cross']=function(_0x2391ef,_0x5dd6bd){
return _0x2391ef['x']*_0x5dd6bd['y']-_0x2391ef['y']*_0x5dd6bd['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1a0503,_0x4ee974,_0x2bf9c0,_0x2b8083){
this['r']=_0x1a0503||0x0,this['g']=_0x4ee974||0x0,this['b']=_0x2bf9c0||0x0,this['a']=_0x2b8083||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4d13b0=this['r']['toString'](0x10),_0x2d4e0e=this['g']['toString'](0x10),_0x3a197c=this['b']['toString'](0x10);
0x2>_0x4d13b0['length'];
)_0x4d13b0='0'+_0x4d13b0;
for(;
0x2>_0x2d4e0e['length'];
)_0x2d4e0e='0'+_0x2d4e0e;
for(;
0x2>_0x3a197c['length'];
)_0x3a197c='0'+_0x3a197c;
return'#'+_0x4d13b0+_0x2d4e0e+_0x3a197c;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'entsani','source':'media/fonts/entsani/entsani'
},{
'name':'roboto','source':'media/fonts/roboto-condensed-medium/roboto-condensed-medium'
},{
'name':'text-font','source':'media/fonts/toxigenesis/toxigenesis-bd'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x35c8a6=document['createElement']('style');
_0x35c8a6['type']='text/css';
for(var _0xfc5ac9='',_0x6a8735=0x0;
_0x6a8735<this['fonts']['length'];
_0x6a8735++)var _0x137814=this['fonts'][_0x6a8735],_0xfc5ac9=_0xfc5ac9+('@font-face\x20{'+
'font-family:\x20\x27'+_0x137814['name']+'\x27;'+
'src:\x20url(\x27'+_0x137814['source']+'.eot\x27);'+
'src:\x20url(\x27'+_0x137814['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x137814['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x137814['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x137814['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x137814['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)'+
'}');
_0x35c8a6['appendChild'](document['createTextNode'](_0xfc5ac9)),document['head']['appendChild'](_0x35c8a6);

}
},'isValid':function(){
for(var _0x1c8780=0x0;
_0x1c8780<this['fonts']['length'];
_0x1c8780++)if(!this['_isValidName'](this['fonts'][_0x1c8780]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x245653){
return-0x1==_0x245653['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x454f66,_0x5c620e){
this['onload']=_0x454f66,this['onerror']=_0x5c620e;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5d8195=[],_0xbb133c=0x0;
_0xbb133c<this['fontInfo']['fonts']['length'];
_0xbb133c++){
var _0x236c51=new FontFaceObserver(this['fontInfo']['fonts'][_0xbb133c]['name']);
_0x5d8195['push'](_0x236c51['load']());

}Promise['all'](_0x5d8195)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x46e75f,_0x111a2b,_0x2ea1aa,_0xdd7969){
if(this['JQUERYAVAILABLE'])_0x46e75f['on'](_0x111a2b,_0x2ea1aa);
else _0x46e75f['addEventListener'](_0x111a2b,_0x2ea1aa,_0xdd7969);

},'create':function(_0x1557ca){
return this['JQUERYAVAILABLE']?$('<'+_0x1557ca+'>'):ig['$new'](_0x1557ca);

},'getElementByClass':function(_0x5ce3c7){
return this['JQUERYAVAILABLE']?$('.'+_0x5ce3c7):document['getElementsByClassName'](_0x5ce3c7);

},'getElementById':function(_0x370f8b){
return this['JQUERYAVAILABLE']?0x0<$(_0x370f8b)['length']?$(_0x370f8b):null:ig['$'](_0x370f8b);

},'appendChild':function(_0x2bbca9,_0x5d29e7){
this['JQUERYAVAILABLE']?_0x2bbca9['append'](_0x5d29e7):_0x2bbca9['appendChild'](_0x5d29e7);

},'appendToBody':function(_0x5d2015){
this['JQUERYAVAILABLE']?$('body')['append'](_0x5d2015):document['body']['appendChild'](_0x5d2015);

},'resize':function(_0x51f26b,_0x346fdf,_0x228e7d){
if(this['JQUERYAVAILABLE'])_0x51f26b['width'](_0x346fdf['toFixed'](0x2)),_0x51f26b['height'](_0x228e7d['toFixed'](0x2));
else{
var _0x339d53=_0x51f26b['style']['visibility'];
_0x346fdf='width:'+_0x346fdf['toFixed'](0x2)+'px;\x20height:'+_0x228e7d['toFixed'](0x2)+'px;';
this['attr'](_0x51f26b,'style',_0x346fdf),_0x51f26b['style']['visibility']=_0x339d53;


}
},'resizeOffsetLeft':function(_0x5b3003,_0x3ad3b2,_0x2a884a,_0x1f8e18){
if(this['JQUERYAVAILABLE'])_0x5b3003['width'](_0x3ad3b2['toFixed'](0x2)),_0x5b3003['height'](_0x2a884a['toFixed'](0x2)),_0x5b3003['css']('left',_0x1f8e18);
else{
var _0x8c07bf=_0x5b3003['style']['visibility'];
_0x3ad3b2='width:'+_0x3ad3b2['toFixed'](0x2)+'px;\x20height:'+_0x2a884a['toFixed'](0x2)+'px;\x20left:\x20'+_0x1f8e18['toFixed'](0x2)+'px;';
this['attr'](_0x5b3003,'style',_0x3ad3b2),_0x5b3003['style']['visibility']=_0x8c07bf;


}
},'resizeOffset':function(_0x4282a1,_0x2220e9,_0x5b600c,_0x315863,_0xc6feb9){
if(this['JQUERYAVAILABLE'])_0x4282a1['width'](_0x2220e9['toFixed'](0x2)),_0x4282a1['height'](_0x5b600c['toFixed'](0x2)),_0x4282a1['css']('left',_0x315863),_0x4282a1['css']('top',_0xc6feb9);
else{
var _0x235885=_0x4282a1['style']['visibility'];
_0x2220e9='width:'+_0x2220e9['toFixed'](0x2)+'px;\x20height:'+_0x5b600c['toFixed'](0x2)+'px;\x20left:\x20'+_0x315863['toFixed'](0x2)+'px;\x20top:\x20'+_0xc6feb9['toFixed'](0x2)+'px;';
this['attr'](_0x4282a1,'style',_0x2220e9),_0x4282a1['style']['visibility']=_0x235885;


}
},'css':function(_0x1d1abd,_0x42d36e){
if(this['JQUERYAVAILABLE'])_0x1d1abd['css'](_0x42d36e);
else{
var _0x59ab24='',_0x480b4f;
for(_0x480b4f in _0x42d36e)_0x59ab24+=_0x480b4f+':'+_0x42d36e[_0x480b4f]+';';

this['attr'](_0x1d1abd,'style',_0x59ab24);

}
},'getOffsets':function(_0x3150fb){
return this['JQUERYAVAILABLE']?(_0x3150fb=_0x3150fb['offset'](),{
'left':_0x3150fb['left'],'top':_0x3150fb['top']
}):{
'left':_0x3150fb['offsetLeft'],'top':_0x3150fb['offsetTop']
};

},'attr':function(_0x579c13,_0x3c466b,_0x4289bc){
if('undefined'===typeof _0x4289bc)return this['JQUERYAVAILABLE']?_0x579c13['attr'](_0x3c466b):_0x579c13['getAttribute'](_0x3c466b);
this['JQUERYAVAILABLE']?_0x579c13['attr'](_0x3c466b,_0x4289bc):_0x579c13['setAttribute'](_0x3c466b,_0x4289bc);

},'show':function(_0x2fbcfe){
_0x2fbcfe&&'undefined'!==typeof _0x2fbcfe&&(this['JQUERYAVAILABLE']?(_0x2fbcfe['show'](),_0x2fbcfe['css']('visibility','visible')):_0x2fbcfe&&(_0x2fbcfe['style']?_0x2fbcfe['style']['visibility']='visible':_0x2fbcfe[0x0]&&(_0x2fbcfe[0x0]['style']['visibility']='visible')));

},'hide':function(_0xdbe04d){
_0xdbe04d&&'undefined'!==typeof _0xdbe04d&&(this['JQUERYAVAILABLE']?(_0xdbe04d['hide'](),_0xdbe04d['css']('visibility','hidden')):_0xdbe04d&&(_0xdbe04d['style']?_0xdbe04d['style']['visibility']='hidden':_0xdbe04d[0x0]&&(_0xdbe04d[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x1ee53a){
for(var _0x5e5c02=window['location']['search']['substring'](0x1)['split']('&'),_0xc8ba7e=0x0;
_0xc8ba7e<_0x5e5c02['length'];
_0xc8ba7e++){
var _0x59083f=_0x5e5c02[_0xc8ba7e]['match'](/([^=]+?)=(.+)/);
if(_0x59083f&&decodeURIComponent(_0x59083f[0x1])==_0x1ee53a)return decodeURIComponent(_0x59083f[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x487a5f=this['getQueryVariable']('device');
if(_0x487a5f)switch(_0x487a5f){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x40abaf=this['getQueryVariable']('force-rotate');
if(_0x40abaf)switch(_0x40abaf){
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
},'init':function(_0x590d29){
this['domHandler']=_0x590d29;
if('undefined'===typeof _0x590d29)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix'](),$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xac5729=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xac5729['x'],this['mobile']['actualSize']['y']/_0xac5729['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x11968f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x11968f=_0x11968f['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0xac5729['x']*_0x11968f,this['mobile']['actualSize']['y']=_0xac5729['y']*_0x11968f,this['scaleRatioMultiplier']['x']=_0x11968f,this['scaleRatioMultiplier']['y']=_0x11968f;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xac5729=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xac5729['x'],this['desktop']['actualSize']['y']/_0xac5729['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x11968f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x11968f=_0x11968f['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xac5729['x']*_0x11968f,this['desktop']['actualSize']['y']=_0xac5729['y']*_0x11968f,this['scaleRatioMultiplier']['x']=_0x11968f,this['scaleRatioMultiplier']['y']=_0x11968f);

},'resizeLayers':function(){
for(var _0x3944a8=0x0;
_0x3944a8<this['coreDivsToResize']['length'];
_0x3944a8++){
var _0x4c2070=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3944a8]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x4e2f19=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3ea6dc=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x4e2f19&&(_0x4e2f19=0x0),0x0>_0x3ea6dc&&(_0x3ea6dc=0x0),ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x4e2f19,_0x3ea6dc);
var _0x114d86=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x114d86=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x4e2f19=Math['min'](_0x114d86['x'],_0x114d86['y']),_0x114d86=this['mobile']['actualResolution']['y']*_0x4e2f19,_0x350ec8=this['mobile']['actualResolution']['x']*_0x4e2f19,_0x4e2f19=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x114d86/0x2),_0x3ea6dc=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x350ec8/0x2);
0x0>_0x4e2f19&&(_0x4e2f19=0x0),0x0>_0x3ea6dc&&(_0x3ea6dc=0x0),ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](_0x114d86),Math['floor'](_0x350ec8),_0x4e2f19,_0x3ea6dc);

}
}
}else ig['domHandler']['resize'](_0x4c2070,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4c2070,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x4e2f19=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3ea6dc=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x4e2f19&&(_0x4e2f19=0x0),0x0>_0x3ea6dc&&(_0x3ea6dc=0x0),ig['domHandler']['resizeOffset'](_0x4c2070,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4e2f19,_0x3ea6dc));

}for(var _0x18b5b1 in this['adsToResize'])_0x3944a8=ig['domHandler']['getElementById']('#'+_0x18b5b1),_0x4c2070=ig['domHandler']['getElementById']('#'+_0x18b5b1+'-Box'),_0x114d86=(window['innerWidth']-this['adsToResize'][_0x18b5b1]['box-width'])/0x2+'px',_0x4e2f19=(window['innerHeight']-this['adsToResize'][_0x18b5b1]['box-height'])/0x2+'px',_0x3944a8&&ig['domHandler']['css'](_0x3944a8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4c2070&&ig['domHandler']['css'](_0x4c2070,{
'left':_0x114d86,'top':_0x4e2f19
});
_0x3944a8=ig['domHandler']['getElementById']('#canvas'),_0x4c2070=ig['domHandler']['getOffsets'](_0x3944a8),_0x3944a8=_0x4c2070['left'],_0x4c2070=_0x4c2070['top'],_0x114d86=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x18b5b1 in this['dynamicClickableEntityDivs']){
_0x4e2f19=ig['domHandler']['getElementById']('#'+_0x18b5b1);
if(ig['ua']['mobile']){
var _0x350ec8=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_x'],_0x3baaee=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_y'],_0x4867e3=this['dynamicClickableEntityDivs'][_0x18b5b1]['width'],_0x3ea6dc=this['dynamicClickableEntityDivs'][_0x18b5b1]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x350ec8=Math['floor'](_0x3944a8+_0x350ec8*this['scaleRatioMultiplier']['x'])+'px',_0x3baaee=Math['floor'](_0x4c2070+_0x3baaee*this['scaleRatioMultiplier']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['scaleRatioMultiplier']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['scaleRatioMultiplier']['y'])+'px'):(_0x350ec8=Math['floor'](_0x350ec8*this['sizeRatio']['x'])+'px',_0x3baaee=Math['floor'](_0x3baaee*this['sizeRatio']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['sizeRatio']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['sizeRatio']['y'])+'px');

}else _0x350ec8=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_x'],_0x3baaee=this['dynamicClickableEntityDivs'][_0x18b5b1]['entity_pos_y'],_0x4867e3=this['dynamicClickableEntityDivs'][_0x18b5b1]['width'],_0x3ea6dc=this['dynamicClickableEntityDivs'][_0x18b5b1]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x350ec8=Math['floor'](_0x350ec8*this['sizeRatio']['x'])+'px',_0x3baaee=Math['floor'](_0x3baaee*this['sizeRatio']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['sizeRatio']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['sizeRatio']['y'])+'px'):(_0x350ec8=Math['floor'](_0x3944a8+_0x350ec8*this['scaleRatioMultiplier']['x'])+'px',_0x3baaee=Math['floor'](_0x4c2070+_0x3baaee*this['scaleRatioMultiplier']['y'])+'px',_0x4867e3=Math['floor'](_0x4867e3*this['scaleRatioMultiplier']['x'])+'px',_0x3ea6dc=Math['floor'](_0x3ea6dc*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x4e2f19,{
'float':'left','position':'absolute','left':_0x350ec8,'top':_0x3baaee,'width':_0x4867e3,'height':_0x3ea6dc,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x18b5b1]['font-size']&&ig['domHandler']['css'](_0x4e2f19,{
'font-size':this['dynamicClickableEntityDivs'][_0x18b5b1]['font-size']*_0x114d86+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
window['globalResizeEvent']&&window['globalResizeEvent'](),this['sizeCalcs'](),this['resizeLayers'](),window['globalResizeEvent']&&window['globalResizeEvent']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2dd7f2=!0x1,_0x2dd7f2=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x531951=this['domHandler']['getElementById']('#orientate'),_0x3d6b15=this['domHandler']['getElementById']('#game');
_0x2dd7f2?(this['domHandler']['show'](_0x531951),this['domHandler']['hide'](_0x3d6b15),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x3d6b15),this['domHandler']['hide'](_0x531951),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}!0x1==ig['ua']['mobile']?this['resize']():(this['resize'](),this['resizeAds']());

},'resizeAds':function(){
for(var _0x2e854c in this['adsToResize']){
var _0x57ff60=ig['domHandler']['getElementById']('#'+_0x2e854c),_0x1bdb8b=ig['domHandler']['getElementById']('#'+_0x2e854c+'-Box'),_0x56694a=(window['innerWidth']-this['adsToResize'][_0x2e854c]['box-width'])/0x2+'px',_0x2472f7=(window['innerHeight']-this['adsToResize'][_0x2e854c]['box-height'])/0x2+'px';
_0x57ff60&&ig['domHandler']['css'](_0x57ff60,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1bdb8b&&ig['domHandler']['css'](_0x1bdb8b,{
'left':_0x56694a,'top':_0x2472f7
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x49eaec){
return _0x49eaec['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2f8512){
return _0x2f8512['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x1996f1){
return _0x1996f1['preventDefault'](),!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient'](),window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64)),null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'orientationDelayHandler2':function(){
null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['orientationHandler'](),this['clearAllIntervals']();

}['bind'](this),0x1f4));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']),this['orientationInterval']=null,window['clearTimeout'](this['orientationTimeout']),this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)),window['addEventListener']('orientationchange',this['orientationDelayHandler2']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler2']['bind'](this))),document['ontouchmove']=function(_0x383516){
window['scrollTo'](0x0,0x1),_0x383516['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x19bf7e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x137b62='ontouchstart'in document['documentElement'];
if(_0x19bf7e&&_0x137b62){
var _0x321818=_0x19bf7e=!0x1,_0x12c1e7=0x0,_0x47d35a=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x19bf7e=!0x0);

}catch(_0x595c5a){

}try{
if(_0x19bf7e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x177186){

}_0x19bf7e=document['head']||document['body'],_0x137b62=document['createElement']('style'),_0x137b62['type']='text/css',_0x137b62['styleSheet']?_0x137b62['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20body\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20':_0x137b62['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20body\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;\x0a\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20')),_0x19bf7e['appendChild'](_0x137b62);
try{
addEventListener('test',null,{
get 'passive'(){
_0x321818=!0x0;

}
});

}catch(_0x24fd6a){

}document['addEventListener']('touchstart',function(_0x9eb0b4){
0x1===_0x9eb0b4['touches']['length']&&(_0x12c1e7=_0x9eb0b4['touches'][0x0]['clientY'],_0x47d35a=0x0===window['pageYOffset']);

},!!_0x321818&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x10969d){
var _0x4b4b8b;
if(_0x4b4b8b=_0x47d35a){
_0x47d35a=!0x1,_0x4b4b8b=_0x10969d['touches'][0x0]['clientY'];
var _0x233793=_0x4b4b8b-_0x12c1e7;
_0x4b4b8b=(_0x12c1e7=_0x4b4b8b,0x0<_0x233793);

}if(_0x4b4b8b)return _0x10969d['preventDefault']();

},!!_0x321818&&{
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
},'run':function(_0x1139a6,_0x276e9c){
if(this['apiAvailable'][_0x1139a6])this['apiAvailable'][_0x1139a6](_0x276e9c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x998e3a){
this['debug']&&console['log']('play\x20sound\x20',_0x998e3a);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x44dcf4){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x44dcf4?this['stayMuteFlag']=!0x0:_0x44dcf4&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x441a72){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x441a72?this['stayMuteFlag']=!0x1:_0x441a72&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5e0024,_0x4e4461){
this['parent'](_0x5e0024,_0x4e4461);
for(var _0x27ea4a in _0x5e0024)this['soundList'][_0x27ea4a]=_0x27ea4a,ig['music']['add'](_0x5e0024[_0x27ea4a]['path']+'.*',_0x27ea4a);
_0x4e4461&&_0x4e4461['loop']&&(ig['music']['loop']=_0x4e4461['loop']);

},'play':function(_0x35d683){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x35d683?ig['music']['play'](_0x35d683):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x264e09){
console['log']('impactmusic:',_0x264e09),ig['music']['volume']=0x0>_0x264e09?0x0:isNaN(_0x264e09)?0x1:0x1<_0x264e09?0x1:_0x264e09;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x1199fd){
this['parent'](_0x1199fd),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2d3ab5){
this['parent'](_0x2d3ab5),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x49771e,_0x165dd0){
this['parent'](_0x49771e,_0x165dd0);
for(var _0x16b299 in _0x49771e){
var _0x40f528=new ig['Sound'](_0x49771e[_0x16b299]['path']+'.*');
this['soundList'][_0x16b299]=_0x40f528;

}
},'play':function(_0x40b210){
this['stayMuteFlag']||('object'===typeof _0x40b210?(console['log'](_0x40b210+'\x20exists'),_0x40b210['play']()):'string'===typeof _0x40b210&&this['soundList'][_0x40b210]['play']());

},'stop':function(_0x425c61){
this['parent'](_0x425c61),_0x425c61['stop']();

},'volume':function(_0x43fced){
ig['soundManager']['volume']=0x0>_0x43fced?0x0:isNaN(_0x43fced)?0x1:0x1<_0x43fced?0x1:_0x43fced;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x467698){
this['parent'](_0x467698),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0xde9e80){
this['parent'](_0xde9e80),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xbe009c,_0x1a8e11){
this['parent'](_0xbe009c,_0x1a8e11);
for(var _0x34a2d7 in _0xbe009c){
var _0x20f4c5=_0xbe009c[_0x34a2d7]['path'],_0x20f4c5=new Howl({
'src':[_0x20f4c5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x20f4c5+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x34a2d7]=_0x20f4c5;

}
},'play':function(_0x9068d2){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x9068d2?_0x9068d2['play']():'string'===typeof _0x9068d2&&this['soundList'][_0x9068d2]['play']());

},'stop':function(_0x500a15){
this['parent'](_0x500a15),'object'===typeof _0x500a15?_0x500a15['stop']():'string'===typeof _0x500a15&&this['soundList'][_0x500a15]['stop']();

},'volume':function(_0x52fe3f){
for(var _0x55fb25 in this['soundList']){
if(0x0>_0x52fe3f){
this['soundList'][_0x55fb25]['volume'](0x0);
break;

}isNaN(_0x52fe3f)?this['soundList'][_0x55fb25]['volume'](0x1):0x1<_0x52fe3f?this['soundList'][_0x55fb25]['volume'](0x1):this['soundList'][_0x55fb25]['volume'](_0x52fe3f);

}
},'getVolume':function(){
for(var _0x1a3349 in this['soundList'])return this['soundList'][_0x1a3349]['volume']();

},'mute':function(_0x368cc2){
this['parent'](_0x368cc2),Howler['mute'](!0x0);

},'unmute':function(_0x551566){
this['parent'](_0x551566),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5a0ddc,_0x4ab586){
this['parent'](_0x5a0ddc,_0x4ab586);
for(var _0x4d5883 in _0x5a0ddc){
var _0xf14e7f=_0x5a0ddc[_0x4d5883]['path'],_0xf14e7f=new Howl({
'src':[_0xf14e7f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xf14e7f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x4d5883]=_0xf14e7f;

}
},'play':function(_0x7e4bb8){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x7e4bb8)this['bgmPlaying']=!0x0,_0x7e4bb8['play']();
else{
if('string'===typeof _0x7e4bb8)this['bgmPlaying']=!0x0,this['soundList'][_0x7e4bb8]['play']();
else for(var _0x3fdb38 in this['soundList']){
this['soundList'][_0x3fdb38]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x253dd9){
this['parent'](_0x253dd9);
if(this['bgmPlaying']){
for(var _0x258002 in this['soundList'])this['soundList'][_0x258002]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x9a12d9){
console['log']('howler',_0x9a12d9);
for(var _0x5b6f3a in this['soundList']){
if(0x0>_0x9a12d9){
this['soundList'][_0x5b6f3a]['volume'](0x0);
break;

}isNaN(_0x9a12d9)?this['soundList'][_0x5b6f3a]['volume'](0x1):0x1<_0x9a12d9?this['soundList'][_0x5b6f3a]['volume'](0x1):this['soundList'][_0x5b6f3a]['volume'](_0x9a12d9);

}
},'getVolume':function(){
for(var _0x48a143 in this['soundList'])return this['soundList'][_0x48a143]['volume']();

},'mute':function(_0x3bf57e){
this['parent'](_0x3bf57e),Howler['mute'](!0x0);

},'unmute':function(_0x37692c){
this['parent'](_0x37692c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x34d953,_0x411acd){
this['parent'](_0x34d953,_0x411acd);
for(var _0x418555 in _0x34d953){
this['soundList'][_0x418555]=_0x418555;
var _0x138ff3=_0x34d953[_0x418555]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x138ff3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x138ff3+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x34d953[_0x418555]['startMp3'],'end':_0x34d953[_0x418555]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5a4c2d){
console['log']('jukebox:',_0x5a4c2d),0x0>=_0x5a4c2d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5a4c2d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5a4c2d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5a4c2d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0xf36fba){
this['parent'](_0xf36fba),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x46ca4a){
this['parent'](_0x46ca4a),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x46d707){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3eb7ba){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x28c7b8){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x46d707));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x46d707,this['initWebAudio'](_0x46d707));

},'initWebAudio':function(_0x231578){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x2f4282='start',_0x322980='stop',_0x215cb7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x215cb7['start']&&(_0x2f4282='noteOn'),this['webaudio']['compatibility']['start']=_0x2f4282,'function'!==typeof _0x215cb7['stop']&&(_0x322980='noteOff'),this['webaudio']['compatibility']['stop']=_0x322980;
for(var _0x1499ae in _0x231578){
this['soundList'][_0x1499ae]=_0x1499ae;
var _0x322980=_0x231578[_0x1499ae]['path'],_0x2f4282=_0x322980+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x34f988=_0x322980+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x34f988=_0x2f4282):(_0x322980=navigator['userAgent']['toLowerCase'](),-0x1!=_0x322980['indexOf']('safari')&&-0x1>=_0x322980['indexOf']('chrome')&&(_0x34f988=_0x2f4282),_0x322980['indexOf']('win64')&&(_0x34f988=_0x2f4282));
var _0x53d93e=new XMLHttpRequest();
_0x53d93e['open']('GET',_0x34f988,!0x0),_0x53d93e['responseType']='arraybuffer',_0x53d93e['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x53d93e['response'],function(_0x49fba1){
this['webaudio']['buffer']=_0x49fba1,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x34f988+'\x22.');

});

}['bind'](this),_0x53d93e['send']();
if(0x4==_0x53d93e['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xd6359d){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x231578));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x387df2=function(){
var _0x2c5a98=webaudio['context'],_0x56c1b0=_0x2c5a98['createBuffer'](0x1,0x1,0x5622),_0x230446=_0x2c5a98['createBufferSource']();
_0x230446['buffer']=_0x56c1b0,_0x230446['connect'](_0x2c5a98['destination']),'undefined'===typeof _0x230446['start']?_0x230446['noteOn'](0x0):_0x230446['start'](0x0),setTimeout(function(){
(_0x230446['playbackState']===_0x230446['PLAYING_STATE']||_0x230446['playbackState']===_0x230446['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x387df2,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x387df2,!0x1);

}
},'initHTML5Audio':function(_0x5e9680){
if(this['useHTML5Audio']&&this['audio']){
var _0x144336=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x144336['canPlayType']('audio/mpeg;'
)['replace'](/^no$/,''),'opus':!!_0x144336['canPlayType']('audio/ogg;\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x144336['canPlayType']('audio/ogg;\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x144336['canPlayType']('audio/wav;\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x144336['canPlayType']('audio/aac;'
)['replace'](/^no$/,''),'m4a':!!(_0x144336['canPlayType']('audio/x-m4a;'
)||_0x144336['canPlayType']('audio/m4a;'
)||_0x144336['canPlayType']('audio/aac;'
))['replace'](/^no$/,''),'mp4':!!(_0x144336['canPlayType']('audio/x-mp4;'
)||_0x144336['canPlayType']('audio/mp4;'
)||_0x144336['canPlayType']('audio/aac;'
))['replace'](/^no$/,''),'weba':!!_0x144336['canPlayType']('audio/webm;\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')

},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3d899c in _0x5e9680){
this['soundList'][_0x3d899c]=_0x3d899c;
var _0x15ec4f=_0x5e9680[_0x3d899c]['path'],_0x144336=_0x15ec4f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x15ec4f=_0x15ec4f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x1a2b20=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x1a2b20=_0x144336:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x1a2b20=_0x15ec4f);
if(_0x1a2b20){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1a2b20=_0x15ec4f):(_0x5e9680=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5e9680['indexOf']('safari')&&-0x1>=_0x5e9680['indexOf']('chrome')&&(_0x1a2b20=_0x15ec4f)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x1a2b20,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x1a2b20,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x29aafd=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x29aafd,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x29aafd,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x573260,_0x1c586e){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x1c586e&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1e22dc='start',_0xd6b307='stop',_0x39dccf=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x39dccf['start']&&(_0x1e22dc='noteOn'),this['webaudio']['compatibility']['start']=_0x1e22dc,'function'!==typeof _0x39dccf['stop']&&(_0xd6b307='noteOff'),this['webaudio']['compatibility']['stop']=_0xd6b307,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x511344){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x573260||isNaN(_0x573260))_0x573260=0x0,this['pausedTime']&&(_0x573260=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x573260,this['webaudio']['buffer']['duration']-_0x573260),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x573260));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x573260);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x40fdb8=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x573260)&&(_0x573260=0x0,this['pausedTime']&&(_0x573260=this['pausedTime'])),_0x1e22dc=this['_duration']-_0x573260,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x4cc5d5=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x4cc5d5;

}this['play']();

}['bind'](this),0x3e8*_0x1e22dc+this['playDelay']),0x4===_0x40fdb8['readyState']||!_0x40fdb8['readyState']&&navigator['isCocoonJS'])_0x40fdb8['readyState']=0x4,_0x40fdb8['currentTime']=_0x573260,_0x40fdb8['muted']=this['muteFlag']||_0x40fdb8['muted'],_0x40fdb8['volume']=this['_volume'],setTimeout(function(){
_0x40fdb8['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x87eb7e=function(){
typeof('function'==this['play'])&&(this['play'](),_0x40fdb8['removeEventListener']('canplaythrough',_0x87eb7e,!0x1));

}['bind'](this);
_0x40fdb8['addEventListener']('canplaythrough',_0x87eb7e,!0x1);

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
var _0x570666=this['audio'];
0x4==_0x570666['readyState']&&(this['pausedTime']=_0x570666['currentTime'],_0x570666['currentTime']=0x0,_0x570666['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0xb075fa){
if(isNaN(_0xb075fa)||null==_0xb075fa)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xb075fa,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2f0777){
this['parent'](_0x2f0777),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4c2834){
this['parent'](_0x4c2834),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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

},'muteSFX':function(_0x2d2c15){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2d2c15);

},'muteBGM':function(_0x594f64){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x594f64);

},'unmuteSFX':function(_0x7ad557){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x7ad557);

},'unmuteBGM':function(_0x327e8c){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x327e8c);

},'muteAll':function(_0x55d3f0){
this['muteSFX'](_0x55d3f0),this['muteBGM'](_0x55d3f0);

},'unmuteAll':function(_0x503803){
this['unlockWebAudio'](),this['unmuteSFX'](_0x503803),this['unmuteBGM'](_0x503803);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x331702;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x38d87f=this['bgmPlayer']['jukeboxPlayer'];
if(_0x38d87f){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x331702=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x12942e=0.1;
ig['ua']['mobile']&&(_0x12942e=0.115,ig['ua']['android']&&(_0x12942e=0.45,_0x331702&&(_0x12942e=0.3))),_0x38d87f['settings']['spritemap']['music']&&(_0x331702=_0x38d87f['settings']['spritemap']['music']['end']-_0x12942e,_0x38d87f['getCurrentTime']()>=_0x331702&&(_0x331702=_0x38d87f['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x38d87f['play'](_0x331702,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x12942e)):_0x38d87f['setCurrentTime'](_0x331702)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x331702=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x12942e=0.1,ig['ua']['mobile']&&(_0x12942e=0.115,ig['ua']['android']&&(_0x12942e=0.45,_0x331702&&(_0x12942e=0.3))),_0x38d87f=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x38d87f=0.05),ig['music']['currentTrack']&&(_0x331702=ig['music']['currentTrack']['duration']-_0x12942e,ig['music']['currentTrack']['currentTime']>=_0x331702&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x38d87f,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x12942e)):ig['music']['currentTrack']['currentTime']=_0x38d87f)));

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
var _0x4439d9=null;
return this['browserPrefixes']['forEach'](function(_0x3edd25){
if(this['getHiddenPropertyName'](_0x3edd25)in document)return _0x4439d9=_0x3edd25;

}['bind'](this)),_0x4439d9;

},'getHiddenPropertyName':function(_0x319b67){
return _0x319b67?_0x319b67+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2b455b){
return(_0x2b455b?_0x2b455b:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x573ad4){
return _0x573ad4?_0x573ad4+'VisibilityState':'visibilityState';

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

},'focus':function(_0x181649){
window['focus']&&_0x181649&&window['focus']();

},'handleDelayedEvent':function(_0x2c6efc){
if(!this['hasView']()||'pause'===_0x2c6efc['type']||'pageHide'===_0x2c6efc['type']||'blur'===_0x2c6efc['type']||'focusout'===_0x2c6efc['type']){
if('blur'===_0x2c6efc['type']||'focusout'===_0x2c6efc['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x2c6efc);

}if('focus'===_0x2c6efc['type']||'focusin'===_0x2c6efc['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2c6efc);

},'startDelayedEventHandler':function(_0x2859dc){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x45c21e){
this['handleDelayedEvent'](_0x45c21e);

}['bind'](this,_0x2859dc),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2859dc):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0xc09b92){
this['handleDelayedEvent'](_0xc09b92);

}['bind'](this,_0x2859dc),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2859dc):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x240d14){
this['handleDelayedEvent'](_0x240d14);

}['bind'](this,_0x2859dc),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2859dc);

},'onChange':function(_0x58e98d){
this['startDelayedEventHandler'](_0x58e98d);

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

},'isSet':function(_0x5ba493){
return null!==this['get'](_0x5ba493);

},'initUnset':function(_0x5ad027,_0x36b2b0){
null===this['get'](_0x5ad027)&&this['set'](_0x5ad027,_0x36b2b0);

},'get':function(_0x48be97){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x48be97));

}catch(_0x598017){
return window['localStorage']['getItem'](_0x48be97);

}
},'getInt':function(_0x510b82){
return~~this['get'](_0x510b82);

},'getFloat':function(_0x51e125){
return parseFloat(this['get'](_0x51e125));

},'getBool':function(_0x23111f){
return!!this['get'](_0x23111f);

},'key':function(_0x1f0423){
return this['isCapable']()?window['localStorage']['key'](_0x1f0423):null;

},'set':function(_0x37719f,_0xf99869){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x37719f,JSON['stringify'](_0xf99869));

}catch(_0x2d14a8){
console['log'](_0x2d14a8);

}
},'setHighest':function(_0x681265,_0x4e3698){
_0x4e3698>this['getFloat'](_0x681265)&&this['set'](_0x681265,_0x4e3698);

},'remove':function(_0x16416c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x16416c);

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
for(var _0x11c070 in this['bindings']){
this[_0x11c070]=_0x11c070;
for(var _0x36bf46=0x0;
_0x36bf46<this['bindings'][_0x11c070]['length'];
_0x36bf46++)ig['input']['bind'](this['bindings'][_0x11c070][_0x36bf46],_0x11c070);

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
for(var _0x2377d4 in this['bindings']){
this[_0x2377d4]=_0x2377d4;
for(var _0x4f86e8=0x0;
_0x4f86e8<this['bindings'][_0x2377d4]['length'];
_0x4f86e8++)ig['input']['bind'](this['bindings'][_0x2377d4][_0x4f86e8],_0x2377d4);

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
var _0x5dd5f6=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5dd5f6&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x5dd5f6;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5654ae){
return'object'==typeof _0x5654ae?_0x5654ae['pressed']:0x1==_0x5654ae;

},'buttonDown':function(_0x3d5992){
if(_0x3d5992=this['bindings'][_0x3d5992])this['states'][_0x3d5992]=!0x0,this['downLocks'][_0x3d5992]||(this['presses'][_0x3d5992]=!0x0,this['downLocks'][_0x3d5992]=!0x0);

},'buttonUp':function(_0xbd9ade){
if((_0xbd9ade=this['bindings'][_0xbd9ade])&&this['downLocks'][_0xbd9ade]&&!this['upLocks'][_0xbd9ade])this['states'][_0xbd9ade]=!0x1,this['releases'][_0xbd9ade]=!0x0,this['upLocks'][_0xbd9ade]=!0x0;

},'clearPressed':function(){
for(var _0x27b302 in this['releases'])this['states'][_0x27b302]=!0x1,this['downLocks'][_0x27b302]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0xb82331,_0x496bea){
this['bindings'][_0xb82331]=_0x496bea;

},'unbind':function(_0x748fe5){
this['releases'][this['bindings'][_0x748fe5]]=!0x0,this['bindings'][_0x748fe5]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x7509b6){
return this['states'][_0x7509b6];

},'pressed':function(_0x3efccd){
return this['presses'][_0x3efccd];

},'released':function(_0x707b01){
return this['releases'][_0x707b01];

},'clamp':function(_0xdc56f2,_0x107295,_0x407ca0){
return _0xdc56f2<_0x107295?_0x107295:_0xdc56f2>_0x407ca0?_0x407ca0:_0xdc56f2;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x557e0c in this['bindings']){
for(var _0x53e388=!0x1,_0x4aa14b=0x0;
_0x4aa14b<this['list']['length'];
_0x4aa14b++){
var _0x5a2f86=this['list'][_0x4aa14b];
if(_0x5a2f86&&_0x5a2f86['buttons']&&this['buttonPressed'](_0x5a2f86['buttons'][_0x557e0c])){
_0x53e388=!0x0;
break;

}
}_0x53e388?this['buttonDown'](_0x557e0c):this['buttonUp'](_0x557e0c);

}for(_0x4aa14b=0x0;
_0x4aa14b<this['list']['length'];
_0x4aa14b++)if((_0x5a2f86=this['list'][_0x4aa14b])&&_0x5a2f86['axes']){
_0x557e0c=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x53e388=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x523f24=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5a2f86=_0x5a2f86['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x557e0c)?0x0:_0x557e0c,this['leftStick']['y']+=isNaN(_0x53e388)?0x0:_0x53e388,this['rightStick']['x']+=isNaN(_0x523f24)?0x0:_0x523f24,this['rightStick']['y']+=isNaN(_0x5a2f86)?0x0:_0x5a2f86;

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
for(var _0x1cd2e7 in this['bindings'])for(var _0x6e261e=0x0;
_0x6e261e<this['bindings'][_0x1cd2e7]['length'];
_0x6e261e++)ig['gamepadInput']['bind'](this['bindings'][_0x1cd2e7][_0x6e261e],_0x1cd2e7);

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
for(var _0x5732c2=[],_0xed1856=0x0;
_0xed1856<ig['multitouchInput']['touches']['length'];
_0xed1856++){
var _0x37fedd=ig['multitouchInput']['touches'][_0xed1856];
_0x5732c2['push']({
'x':_0x37fedd['x'],'y':_0x37fedd['y']
});

}return _0x5732c2;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x3cb5b8){
if(ig['ua']['touchDevice']){
var _0x1b743d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1b556c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1b743d=ig['system']['scale']*(_0x1b743d/ ig['system']['realWidth']),_0x1b556c=ig['system']['scale']*(_0x1b556c/ ig['system']['realHeight']);
if(_0x3cb5b8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3cb5b8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x17011e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x17011e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x126953=0x0;
_0x126953<_0x3cb5b8['touches']['length'];
_0x126953++){
var _0xdcd4e6=_0x3cb5b8['touches'][_0x126953];
_0xdcd4e6&&this['touches']['push']({
'x':(_0xdcd4e6['clientX']-_0x17011e['left'])/_0x1b743d,'y':(_0xdcd4e6['clientY']-_0x17011e['top'])/_0x1b556c
});

}
}else this['windowMove'](_0x3cb5b8);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5dc38b){

}
},'touchdown':function(_0x382edf){
var _0x2a267d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3650b3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2a267d=ig['system']['scale']*(_0x2a267d/ ig['system']['realWidth']),_0x3650b3=ig['system']['scale']*(_0x3650b3/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x382edf);
else{
if(ig['ua']['touchDevice']&&_0x382edf['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x382edf['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2c9ac9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2c9ac9=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xc7db7d=0x0;
_0xc7db7d<_0x382edf['touches']['length'];
_0xc7db7d++){
var _0x2a886b=_0x382edf['touches'][_0xc7db7d];
_0x2a886b&&this['touches']['push']({
'x':(_0x2a886b['clientX']-_0x2c9ac9['left'])/_0x2a267d,'y':(_0x2a886b['clientY']-_0x2c9ac9['top'])/_0x3650b3
});

}
}
}
},'touchup':function(_0x14a635){
var _0x478b49=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x478b49=ig['system']['scale']*(_0x478b49/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x14a635);
else{
this['lastEventUp']=_0x14a635;
var _0x5a8c57={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5a8c57=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x14a635=(_0x14a635['changedTouches'][0x0]['clientX']-_0x5a8c57['left'])/_0x478b49;
for(_0x478b49=0x0;
_0x478b49<this['touches']['length'];
_0x478b49++)this['touches'][_0x478b49]['x']>=_0x14a635-0x28&&this['touches'][_0x478b49]['x']<=_0x14a635+0x28&&this['touches']['splice'](_0x478b49,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x349b07){

}
},'windowKeyDown':function(_0x143b11){
var _0x499066=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1a80ea=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x499066=ig['system']['scale']*(_0x499066/ ig['system']['realWidth']),_0x1a80ea=ig['system']['scale']*(_0x1a80ea/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4604e1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4604e1=ig['system']['canvas']['getBoundingClientRect']()),_0x143b11=_0x143b11['changedTouches']?_0x143b11['changedTouches']:[_0x143b11];
for(var _0x5a3a48=0x0;
_0x5a3a48<_0x143b11['length'];
++_0x5a3a48){
for(var _0x44e2cb=_0x143b11[_0x5a3a48],_0x4ebf08='undefined'!=typeof _0x44e2cb['identifier']?_0x44e2cb['identifier']:'undefined'!=typeof _0x44e2cb['pointerId']?_0x44e2cb['pointerId']:0x1,_0x525c2c=(_0x44e2cb['clientX']-_0x4604e1['left'])/_0x499066,_0x44e2cb=(_0x44e2cb['clientY']-_0x4604e1['top'])/_0x1a80ea,_0x13f644=0x0;
_0x13f644<this['touches']['length'];
++_0x13f644)this['touches'][_0x13f644]['identifier']==_0x4ebf08&&this['touches']['splice'](_0x13f644,0x1);
this['touches']['push']({
'x':_0x525c2c,'y':_0x44e2cb,'identifier':_0x4ebf08
});

}for(_0x499066=0x0;
_0x499066<this['touches']['length'];
_0x499066++);

}
},'windowKeyUp':function(_0x587609){
_0x587609='undefined'!=typeof _0x587609['identifier']?_0x587609['identifier']:'undefined'!=typeof _0x587609['pointerId']?_0x587609['pointerId']:0x1;
for(var _0x4ec822=0x0;
_0x4ec822<this['touches']['length'];
++_0x4ec822)this['touches'][_0x4ec822]['identifier']==_0x587609&&this['touches']['splice'](_0x4ec822,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d7f98){

}
},'windowMove':function(_0x96d940){
var _0x49605a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x404d26=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49605a=ig['system']['scale']*(_0x49605a/ ig['system']['realWidth']),_0x404d26=ig['system']['scale']*(_0x404d26/ ig['system']['realHeight']),_0x3f6c1c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f6c1c=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x12921d='undefined'!=typeof _0x96d940['identifier']?_0x96d940['identifier']:'undefined'!=typeof _0x96d940['pointerId']?_0x96d940['pointerId']:0x1,_0x3494af=0x0;
_0x3494af<this['touches']['length'];
++_0x3494af)if(this['touches'][_0x3494af]['identifier']==_0x12921d){
var _0x359376=(_0x96d940['clientY']-_0x3f6c1c['top'])/_0x404d26;
this['touches'][_0x3494af]['x']=(_0x96d940['clientX']-_0x3f6c1c['left'])/_0x49605a,this['touches'][_0x3494af]['y']=_0x359376;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x19ff4c){

}
},'clear':function(){
for(var _0x18adcc=0x0;
_0x18adcc<this['released']['length'];
++_0x18adcc)this['released'][_0x18adcc]&&(this['released']['splice'](_0x18adcc,0x1),_0x18adcc--);

},'pollMultitouch':function(_0xfef918){
!this['multitouchCapable']&&0x1<_0xfef918&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x49ab9c,_0x41dd8c){
for(var _0x385e82=0x0;
_0x385e82<_0x41dd8c['length'];
_0x385e82++)for(var _0x5c6206=0x0;
_0x5c6206<_0x49ab9c['length'];
_0x5c6206++)_0x49ab9c[_0x5c6206]['identifier']===_0x41dd8c[_0x385e82]['identifier']&&(_0x49ab9c['splice'](_0x5c6206,0x1),_0x5c6206--);

},'updateSizeProperties':function(){
var _0xd16d0c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1a4778=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0xd16d0c/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x1a4778/ ig['system']['realHeight']);

},'upgrade':function(_0x48107a,_0x2f0d20,_0x2eb74d){
var _0x5464e9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5464e9=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xb2d84e=(_0x2eb74d['clientX']-_0x5464e9['left'])/this['scaleX'],_0x5464e9=(_0x2eb74d['clientY']-_0x5464e9['top'])/this['scaleY'],_0x253590=0x0;
_0x253590<_0x48107a['length'];
_0x253590++)if(void 0x0!==typeof _0x48107a[_0x253590]['identifier']&&void 0x0!==typeof _0x2eb74d['identifier']&&_0x2eb74d['identifier']===_0x48107a[_0x253590]['identifier']){
_0x48107a['splice'](_0x253590,0x1),_0x2f0d20['push']({
'identifier':_0x2eb74d['identifier'],'x':_0xb2d84e,'y':_0x5464e9
});
break;

}
},'updateArray':function(_0x3bf47d,_0x42d915){
var _0x57d676={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x57d676=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x45a790=(_0x42d915['clientX']-_0x57d676['left'])/this['scaleX'],_0x57d676=(_0x42d915['clientY']-_0x57d676['top'])/this['scaleY'],_0x1a6567=0x0;
_0x1a6567<_0x3bf47d['length'];
_0x1a6567++)if(void 0x0!==typeof _0x3bf47d[_0x1a6567]['identifier']&&void 0x0!==typeof _0x42d915['identifier']&&_0x42d915['identifier']===_0x3bf47d[_0x1a6567]['identifier']){
_0x3bf47d[_0x1a6567]['x']=_0x45a790,_0x3bf47d[_0x1a6567]['y']=_0x57d676;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x19e24b,_0x532113){
null===this['get'](_0x19e24b)&&this['set'](_0x19e24b,_0x532113);

},'set':function(_0x155a66,_0x21ce35){
this['tempData'][_0x155a66]=JSON['stringify'](_0x21ce35);

},'setHighest':function(_0x36cfa8,_0x279522){
_0x279522>this['getFloat'](_0x36cfa8)&&this['set'](_0x36cfa8,_0x279522);

},'get':function(_0x13b681){
return'undefined'==typeof this['tempData'][_0x13b681]?null:JSON['parse'](this['tempData'][_0x13b681]);

},'getInt':function(_0x4020d2){
return~~this['get'](_0x4020d2);

},'getFloat':function(_0x517939){
return parseFloat(this['get'](_0x517939));

},'getBool':function(_0x59de22){
return!!this['get'](_0x59de22);

},'isSet':function(_0x181b25){
return null!==this['get'](_0x181b25);

},'remove':function(_0xd921bf){
delete this['tempData'][_0xd921bf];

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

}catch(_0x1c2689){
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

},'press':function(_0x384432){
return ig['input']['pressed'](_0x384432)||this['gamepad']&&this['gamepad']['press'](_0x384432)?!0x0:!0x1;

},'held':function(_0x342673){
return ig['input']['state'](_0x342673)||this['gamepad']&&this['gamepad']['state'](_0x342673)?!0x0:!0x1;

},'release':function(_0x4bba34){
return ig['input']['released'](_0x4bba34)||this['gamepad']&&this['gamepad']['released'](_0x4bba34)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x269d2d,_0x248bc1,_0x3c6725,_0x380bda,_0x493754){
return _0x269d2d['x']>_0x248bc1+_0x380bda||_0x269d2d['x']<_0x248bc1||_0x269d2d['y']>_0x3c6725+_0x493754||_0x269d2d['y']<_0x3c6725?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x3bcce7){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x29d189){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x29d189):null;

},'storageGet':function(_0x4cce79){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x4cce79):null;

},'storageSet':function(_0x28aa52,_0x5d8796){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x28aa52,_0x5d8796):null;

},'assert':function(_0x511287,_0x374e55,_0x20d051){
if(_0x374e55!==_0x20d051)throw'actualValue:'+_0x374e55+'\x20not\x20equal\x20to\x20testValue:'+_0x20d051+'\x20at\x20'+_0x511287;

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
var _0x10c0f4=this['storage']['get'](this['storageName']);
if(null===_0x10c0f4||'undefined'===typeof _0x10c0f4)_0x10c0f4=this['initData']();
for(var _0x5cd53a in _0x10c0f4)this['sessionData'][_0x5cd53a]=_0x10c0f4[_0x5cd53a];
this['storage']['set'](this['storageName'],_0x10c0f4);

},ig['Game']['prototype']['saveAll']=function(){
var _0x3ed5ae=this['storage']['get'](this['storageName']),_0x26b936;
for(_0x26b936 in _0x3ed5ae)_0x3ed5ae[_0x26b936]=this['sessionData'][_0x26b936];
this['storage']['set'](this['storageName'],_0x3ed5ae);

},ig['Game']['prototype']['load']=function(_0x1796f6){
return this['storage']['get'](this['storageName'])[_0x1796f6];

},ig['Game']['prototype']['save']=function(_0x281adf,_0x3feaa7){
var _0x45a99a=this['storage']['get'](this['storageName']);
_0x45a99a[_0x281adf]=_0x3feaa7,this['storage']['set'](this['storageName'],_0x45a99a);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','titleLoading':new ig['Image']('media/graphics/ui/title/title-logo.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'gradientColorStop1':'#2582BB','gradientColorStop2':'#00092A','titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'init':function(_0x332cd8,_0x5d57d7){
this['parent'](_0x332cd8,_0x5d57d7),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x1c4a89){
this['desktopCoverDIV']=document['getElementById'](this['tapToStartDivId']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div'),this['desktopCoverDIV']['id']=this['tapToStartDivId'],this['desktopCoverDIV']['setAttribute']('class','play'),this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;\x20display:\x20block;\x20z-index:\x20999999;\x20background-color:\x20rgba(23,\x2032,\x2053,\x200.7);\x20visibility:\x20visible;\x20font-size:\x2010vmin;\x20text-align:\x20center;\x20vertical-align:\x20middle;\x20-webkit-touch-callout:\x20none;\x20-webkit-user-select:\x20none;\x20-khtml-user-select:\x20none;\x20-moz-user-select:\x20none;\x20-ms-user-select:\x20none;\x20user-select:\x20none;'),this['desktopCoverDIV']['innerHTML']='<div\x20style=\x27color:white;background-color:\x20rgba(255,\x20255,\x20255,\x200.3);\x20border:\x202px\x20solid\x20#fff;\x20font-size:20px;\x20border-radius:\x205px;\x20position:\x20relative;\x20float:\x20left;\x20top:\x2050%;\x20left:\x2050%;\x20transform:\x20translate(-50%,\x20-50%);\x27><div\x20style=\x27padding:20px\x2050px;\x20font-family:\x20archivo-black;\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x34466e){
console['log'](_0x34466e);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;'),'function'===typeof _0x1c4a89&&_0x1c4a89();

});

}
},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#a9d2a9',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['font']='27px\x20roboto',ig['system']['context']['fillText']('roboto',-0x64,-0x64),ig['system']['context']['font']='27px\x20entsani',ig['system']['context']['fillText']('entsani',-0x64,-0x64),ig['system']['context']['save']();
var _0x11fea7=1.7<ig['responsive']['scaleY']?1.7:ig['responsive']['scaleY'],_0x27adc5=-0x48,_0x26e557=0x90;
0x1<ig['responsive']['scaleX']&&(_0x11fea7=1.6<ig['responsive']['scaleX']?1.6:ig['responsive']['scaleX'],_0x27adc5=-0x32,_0x26e557=0x82),this['drawBackground'](ig['system']['context']),ig['system']['context']['translate'](0.5*ig['system']['width'],0.5*ig['system']['height']),ig['system']['context']['scale'](_0x11fea7,_0x11fea7),this['titleLoading']['draw'](0.5*-this['titleLoading']['width'],_0x27adc5*_0x11fea7-0.5*this['titleLoading']['height']),ig['system']['context']['globalAlpha']=0.2,this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x26e557*_0x11fea7-0.5*this['loadingBar']['height']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['rect'](0.5*-this['loadingBar']['width'],_0x26e557*_0x11fea7-0.5*this['loadingBar']['height'],this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['clip'](),this['loadingBar']['draw'](0.5*-this['loadingBar']['width'],_0x26e557*_0x11fea7-0.5*this['loadingBar']['height']),ig['system']['context']['restore'](),this['drawVersion']();

},'drawBackground':function(_0x12fdfd){
_0x12fdfd['save']();
var _0x3363e6=ig['system']['height']/this['titleBackground']['height'],_0x52079=this['titleBackground']['width']*_0x3363e6,_0x4ae710=this['titleBackground']['height']*_0x3363e6,_0x2f47b4=0.4*_0x52079>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x3363e6:ig['system']['width']-_0x52079,_0x184dc7=0x0;
_0x52079<ig['system']['width']?(_0x3363e6=ig['system']['width']/this['titleBackground']['width'],_0x52079=this['titleBackground']['width']*_0x3363e6,_0x4ae710=this['titleBackground']['height']*_0x3363e6,_0x2f47b4=ig['system']['width']-_0x52079,_0x184dc7=ig['system']['height']<_0x4ae710/0x2?-_0x4ae710/0x2:ig['system']['height']-_0x4ae710):0.2*_0x52079>ig['system']['width']&&(_0x2f47b4=ig['system']['width']/0x2-0x3d4*_0x3363e6),_0x12fdfd['drawImage'](this['titleBackground']['data'],_0x2f47b4,_0x184dc7,_0x52079,_0x4ae710),_0x12fdfd['restore']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x412f80=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x412f80['save'](),_0x412f80['textBaseline']='bottom',_0x412f80['textAlign']='left',_0x412f80['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x412f80['fillStyle']=fillStyle||'#ffffff',_0x412f80['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x412f80['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xc9b2a9){
for(var _0x38a125=0x0;
_0x38a125<this['length'];
++_0x38a125)if(this[_0x38a125]===_0xc9b2a9)return _0x38a125;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x2db2e4=[],_0x1f86a0=0x0;
_0x1f86a0<this['tweens']['length'];
_0x1f86a0++)this['tweens'][_0x1f86a0]['update'](),this['tweens'][_0x1f86a0]['complete']||_0x2db2e4['push'](this['tweens'][_0x1f86a0]);
this['tweens']=_0x2db2e4;

}
},ig['Entity']['prototype']['tween']=function(_0x10180c,_0x4fda14,_0x674d6a){
return _0x10180c=new ig['Tween'](this,_0x10180c,_0x4fda14,_0x674d6a),this['tweens']['push'](_0x10180c),_0x10180c;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x340ef5=0x0;
_0x340ef5<this['tweens']['length'];
_0x340ef5++)this['tweens'][_0x340ef5]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x264a8a=0x0;
_0x264a8a<this['tweens']['length'];
_0x264a8a++)this['tweens'][_0x264a8a]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x2ad0de){
for(var _0x5689ea=0x0;
_0x5689ea<this['tweens']['length'];
_0x5689ea++)this['tweens'][_0x5689ea]['stop'](_0x2ad0de);

},ig['Tween']=function(_0x5ddf99,_0x5e0980,_0x2ba9b3,_0x5c065a){
var _0x4be451={

},_0x54eb38={

},_0x36f6dd={

},_0x2869bd=0x0,_0x1e38d7=!0x1,_0x1c68ea=!0x1,_0x4406cb=!0x1;
this['duration']=_0x2ba9b3,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x5c065a),this['loopNum']=this['loopCount'],this['chain']=function(_0x3d32ec){
_0x4406cb=_0x3d32ec;

},this['initEnd']=function(_0x28259d,_0x1f96ed,_0x22c4ea){
if('object'!==typeof _0x1f96ed[_0x28259d])_0x22c4ea[_0x28259d]=_0x1f96ed[_0x28259d];
else{
for(subprop in _0x1f96ed[_0x28259d])_0x22c4ea[_0x28259d]||(_0x22c4ea[_0x28259d]={

}),this['initEnd'](subprop,_0x1f96ed[_0x28259d],_0x22c4ea[_0x28259d]);

}
},this['initStart']=function(_0x14702f,_0x2c5848,_0x25de03,_0x400260){
if('object'!==typeof _0x25de03[_0x14702f])'undefined'!==typeof _0x2c5848[_0x14702f]&&(_0x400260[_0x14702f]=_0x25de03[_0x14702f]);
else{
for(subprop in _0x25de03[_0x14702f])_0x400260[_0x14702f]||(_0x400260[_0x14702f]={

}),'undefined'!==typeof _0x2c5848[_0x14702f]&&this['initStart'](subprop,_0x2c5848[_0x14702f],_0x25de03[_0x14702f],_0x400260[_0x14702f]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x2869bd=0x0,-0x1==_0x5ddf99['tweens']['indexOf'](this)&&_0x5ddf99['tweens']['push'](this),_0x1c68ea=!0x0,_0x1e38d7=new ig['Timer']();
for(var _0x212425 in _0x5e0980)this['initEnd'](_0x212425,_0x5e0980,_0x54eb38);
for(_0x212425 in _0x54eb38)this['initStart'](_0x212425,_0x54eb38,_0x5ddf99,_0x4be451),this['initDelta'](_0x212425,_0x36f6dd,_0x5ddf99,_0x54eb38);

},this['initDelta']=function(_0x5ac933,_0x1c7238,_0x50859f,_0x218e58){
if('object'!==typeof _0x218e58[_0x5ac933])_0x1c7238[_0x5ac933]=_0x218e58[_0x5ac933]-_0x50859f[_0x5ac933];
else{
for(subprop in _0x218e58[_0x5ac933])_0x1c7238[_0x5ac933]||(_0x1c7238[_0x5ac933]={

}),this['initDelta'](subprop,_0x1c7238[_0x5ac933],_0x50859f[_0x5ac933],_0x218e58[_0x5ac933]);

}
},this['propUpdate']=function(_0xc74e69,_0x46d1f7,_0x476567,_0x542b23,_0x1fb6f9){
if('object'!==typeof _0x476567[_0xc74e69])_0x46d1f7[_0xc74e69]='undefined'!=typeof _0x476567[_0xc74e69]?_0x476567[_0xc74e69]+_0x542b23[_0xc74e69]*_0x1fb6f9:_0x46d1f7[_0xc74e69];
else{
for(subprop in _0x476567[_0xc74e69])this['propUpdate'](subprop,_0x46d1f7[_0xc74e69],_0x476567[_0xc74e69],_0x542b23[_0xc74e69],_0x1fb6f9);

}
},this['propSet']=function(_0xbd0d9e,_0x2fe51c,_0x4db54a){
if('object'!==typeof _0x2fe51c[_0xbd0d9e])_0x4db54a[_0xbd0d9e]=_0x2fe51c[_0xbd0d9e];
else{
for(subprop in _0x2fe51c[_0xbd0d9e])_0x4db54a[_0xbd0d9e]||(_0x4db54a[_0xbd0d9e]={

}),this['propSet'](subprop,_0x2fe51c[_0xbd0d9e],_0x4db54a[_0xbd0d9e]);

}
},this['update']=function(){
if(!_0x1c68ea)return!0x1;
if(this['delay']){
if(_0x1e38d7['delta']()<this['delay'])return;
this['delay']=0x0,_0x1e38d7['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x4310ec=(_0x1e38d7['delta']()+_0x2869bd)/this['duration'],_0x4310ec=0x1<_0x4310ec?0x1:_0x4310ec,_0x263756=this['easing'](_0x4310ec);
for(property in _0x36f6dd)this['propUpdate'](property,_0x5ddf99,_0x4be451,_0x36f6dd,_0x263756);
if(0x1<=_0x4310ec){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x4406cb&&_0x4406cb['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x4be451)this['propSet'](property,_0x4be451,_0x5ddf99);
_0x2869bd=0x0,_0x1e38d7['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x4310ec={

},_0x263756={

},ig['merge'](_0x4310ec,_0x54eb38),ig['merge'](_0x263756,_0x4be451),ig['merge'](_0x4be451,_0x4310ec),ig['merge'](_0x54eb38,_0x263756);
for(property in _0x54eb38)this['initDelta'](property,_0x36f6dd,_0x5ddf99,_0x54eb38);
_0x2869bd=0x0,_0x1e38d7['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1e38d7&&_0x1e38d7['delta']&&(_0x2869bd+=_0x1e38d7['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1e38d7&&_0x1e38d7['reset']&&_0x1e38d7['reset']();

},this['stop']=function(_0x3e36f4){
_0x3e36f4&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2869bd+=_0x2ba9b3,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x3458ac){
return _0x3458ac;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x102fae){
return _0x102fae*_0x102fae;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x5372b4){
return-_0x5372b4*(_0x5372b4-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5bc21e){
return 0x1>(_0x5bc21e*=0x2)?0.5*_0x5bc21e*_0x5bc21e:-0.5*(--_0x5bc21e*(_0x5bc21e-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x512767){
return _0x512767*_0x512767*_0x512767;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x11e8ca){
return--_0x11e8ca*_0x11e8ca*_0x11e8ca+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x49c0f5){
return 0x1>(_0x49c0f5*=0x2)?0.5*_0x49c0f5*_0x49c0f5*_0x49c0f5:0.5*((_0x49c0f5-=0x2)*_0x49c0f5*_0x49c0f5+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x3a48f7){
return _0x3a48f7*_0x3a48f7*_0x3a48f7*_0x3a48f7;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x436dd1){
return-(--_0x436dd1*_0x436dd1*_0x436dd1*_0x436dd1-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x6c048e){
return 0x1>(_0x6c048e*=0x2)?0.5*_0x6c048e*_0x6c048e*_0x6c048e*_0x6c048e:-0.5*((_0x6c048e-=0x2)*_0x6c048e*_0x6c048e*_0x6c048e-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x5ed974){
return _0x5ed974*_0x5ed974*_0x5ed974*_0x5ed974*_0x5ed974;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x16fa71){
return(_0x16fa71-=0x1)*_0x16fa71*_0x16fa71*_0x16fa71*_0x16fa71+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x304882){
return 0x1>(_0x304882*=0x2)?0.5*_0x304882*_0x304882*_0x304882*_0x304882*_0x304882:0.5*((_0x304882-=0x2)*_0x304882*_0x304882*_0x304882*_0x304882+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x178b3c){
return-Math['cos'](_0x178b3c*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x51b1e8){
return Math['sin'](_0x51b1e8*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x153df3){
return-0.5*(Math['cos'](Math['PI']*_0x153df3)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5111e4){
return 0x0==_0x5111e4?0x0:Math['pow'](0x2,0xa*(_0x5111e4-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x23a0d3){
return 0x1==_0x23a0d3?0x1:-Math['pow'](0x2,-0xa*_0x23a0d3)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x423a88){
return 0x0==_0x423a88?0x0:0x1==_0x423a88?0x1:0x1>(_0x423a88*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x423a88-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x423a88-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3c2475){
return-(Math['sqrt'](0x1-_0x3c2475*_0x3c2475)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x21c552){
return Math['sqrt'](0x1- --_0x21c552*_0x21c552);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3885c0){
return 0x1>(_0x3885c0/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3885c0*_0x3885c0)-0x1):0.5*(Math['sqrt'](0x1-(_0x3885c0-=0x2)*_0x3885c0)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x10394b){
var _0x379dbc,_0x1c401d=0.1,_0x2a6535=0.4;
if(0x0==_0x10394b)return 0x0;
if(0x1==_0x10394b)return 0x1;
return _0x2a6535||(_0x2a6535=0.3),!_0x1c401d||0x1>_0x1c401d?(_0x1c401d=0x1,_0x379dbc=_0x2a6535/0x4):_0x379dbc=_0x2a6535/(0x2*Math['PI'])*Math['asin'](0x1/_0x1c401d),-(_0x1c401d*Math['pow'](0x2,0xa*(_0x10394b-=0x1))*Math['sin'](0x2*(_0x10394b-_0x379dbc)*Math['PI']/_0x2a6535));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x186823){
var _0x584901,_0x381f6d=0.1,_0x556452=0.4;
if(0x0==_0x186823)return 0x0;
if(0x1==_0x186823)return 0x1;
return _0x556452||(_0x556452=0.3),!_0x381f6d||0x1>_0x381f6d?(_0x381f6d=0x1,_0x584901=_0x556452/0x4):_0x584901=_0x556452/(0x2*Math['PI'])*Math['asin'](0x1/_0x381f6d),_0x381f6d*Math['pow'](0x2,-0xa*_0x186823)*Math['sin'](0x2*(_0x186823-_0x584901)*Math['PI']/_0x556452)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x289a89){
var _0x5ef08a,_0x29fdba=0.1,_0x1e2988=0.4;
if(0x0==_0x289a89)return 0x0;
if(0x1==_0x289a89)return 0x1;
return _0x1e2988||(_0x1e2988=0.3),!_0x29fdba||0x1>_0x29fdba?(_0x29fdba=0x1,_0x5ef08a=_0x1e2988/0x4):_0x5ef08a=_0x1e2988/(0x2*Math['PI'])*Math['asin'](0x1/_0x29fdba),0x1>(_0x289a89*=0x2)?-0.5*_0x29fdba*Math['pow'](0x2,0xa*(_0x289a89-=0x1))*Math['sin'](0x2*(_0x289a89-_0x5ef08a)*Math['PI']/_0x1e2988):0.5*_0x29fdba*Math['pow'](0x2,-0xa*(_0x289a89-=0x1))*Math['sin'](0x2*(_0x289a89-_0x5ef08a)*Math['PI']/_0x1e2988)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x196d68){
return _0x196d68*_0x196d68*(2.70158*_0x196d68-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x4923be){
return(_0x4923be-=0x1)*_0x4923be*(2.70158*_0x4923be+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4f96a2){
return 0x1>(_0x4f96a2*=0x2)?0.5*_0x4f96a2*_0x4f96a2*(3.5949095*_0x4f96a2-2.5949095):0.5*((_0x4f96a2-=0x2)*_0x4f96a2*(3.5949095*_0x4f96a2+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x56dbcd){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x56dbcd);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x42d1b3){
return(_0x42d1b3/=0x1)<0x1/2.75?7.5625*_0x42d1b3*_0x42d1b3:_0x42d1b3<0x2/2.75?7.5625*(_0x42d1b3-=1.5/2.75)*_0x42d1b3+0.75:_0x42d1b3<2.5/2.75?7.5625*(_0x42d1b3-=2.25/2.75)*_0x42d1b3+0.9375:7.5625*(_0x42d1b3-=2.625/2.75)*_0x42d1b3+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4f2e10){
return 0.5>_0x4f2e10?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4f2e10):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4f2e10-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5373c4,_0x945130){
var _0x1fecf7=_0x5373c4['length']-0x1,_0x43be52=_0x1fecf7*_0x945130,_0x22b8df=Math['floor'](_0x43be52),_0x395172=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x945130?_0x395172(_0x5373c4[0x0],_0x5373c4[0x1],_0x43be52):0x1<_0x945130?_0x395172(_0x5373c4[_0x1fecf7],_0x5373c4[_0x1fecf7-0x1],_0x1fecf7-_0x43be52):_0x395172(_0x5373c4[_0x22b8df],_0x5373c4[_0x22b8df+0x1>_0x1fecf7?_0x1fecf7:_0x22b8df+0x1],_0x43be52-_0x22b8df);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x39f8c7){
this['standing']=!0x1,_0x39f8c7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x39f8c7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x39f8c7['collision']['slope']){
var _0x220a95=_0x39f8c7['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1dba58=this['vel']['x']*_0x220a95['nx']+this['vel']['y']*_0x220a95['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x220a95['nx']*_0x1dba58)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x220a95['ny']*_0x1dba58)*this['bounciness'];

}else _0x1dba58=(this['vel']['x']*_0x220a95['x']+this['vel']['y']*_0x220a95['y'])/(_0x220a95['x']*_0x220a95['x']+_0x220a95['y']*_0x220a95['y']),this['vel']['x']=_0x220a95['x']*_0x1dba58,this['vel']['y']=_0x220a95['y']*_0x1dba58,_0x220a95=Math['atan2'](_0x220a95['x'],_0x220a95['y']),_0x220a95>this['slopeStanding']['min']&&_0x220a95<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x39f8c7['pos']['x'],this['pos']['y']=_0x39f8c7['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4dbb8b){
for(var _0x37a276=0x0;
_0x37a276<this['length'];
++_0x37a276)if(this[_0x37a276]===_0x4dbb8b)return _0x37a276;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x116128){
this['_tweens']['push'](_0x116128);

},'remove':function(_0x15e9f6){
_0x15e9f6=this['_tweens']['indexOf'](_0x15e9f6),-0x1!==_0x15e9f6&&this['_tweens']['splice'](_0x15e9f6,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x30200f=0x0,_0x3c53e0=null;
_0x30200f<this['_tweens']['length'];
)_0x3c53e0=this['_tweens'][_0x30200f],_0x3c53e0['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x3c53e0),_0x3c53e0['pause']()),_0x30200f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5e6fd1=0x0;
_0x5e6fd1<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5e6fd1]['resume'](),_0x5e6fd1++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x155abd,_0x29b21f){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x58dc2c=0x0;
for(_0x155abd=void 0x0!==_0x155abd?_0x155abd:ig['game']['tweens']['now']();
_0x58dc2c<this['_tweens']['length'];
)this['_tweens'][_0x58dc2c]['update'](_0x155abd)||_0x29b21f?_0x58dc2c++:this['_tweens']['splice'](_0x58dc2c,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5692bb){
this['_object']=_0x5692bb;

},'to':function(_0x5dc418,_0x5ace38){
return this['_valuesEnd']=_0x5dc418,void 0x0!==_0x5ace38&&(this['_duration']=_0x5ace38),this;

},'start':function(_0x274406){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x274406?_0x274406:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x56ed83 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x56ed83]instanceof Array){
if(0x0===this['_valuesEnd'][_0x56ed83]['length'])continue;
this['_valuesEnd'][_0x56ed83]=[this['_object'][_0x56ed83]]['concat'](this['_valuesEnd'][_0x56ed83]);

}void 0x0!==this['_object'][_0x56ed83]&&(this['_valuesStart'][_0x56ed83]=this['_object'][_0x56ed83],!0x1===this['_valuesStart'][_0x56ed83]instanceof Array&&(this['_valuesStart'][_0x56ed83]*=0x1),this['_valuesStartRepeat'][_0x56ed83]=this['_valuesStart'][_0x56ed83]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x2efc98=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x2efc98,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x3b00c2=0x0,_0xc84ef7=this['_chainedTweens']['length'];
_0x3b00c2<_0xc84ef7;
_0x3b00c2++)this['_chainedTweens'][_0x3b00c2]['stop']();

},'delay':function(_0x1dd7fb){
return this['_delayTime']=_0x1dd7fb,this;

},'repeat':function(_0x19133a){
return this['_repeat']=_0x19133a,this;

},'repeatDelay':function(_0x5ab679){
return this['_repeatDelayTime']=_0x5ab679,this;

},'yoyo':function(_0x544f3e){
return this['_yoyo']=_0x544f3e,this;

},'easing':function(_0x38c4c7){
return this['_easingFunction']=_0x38c4c7,this;

},'interpolation':function(_0x5a1d73){
return this['_interpolationFunction']=_0x5a1d73,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x55a474){
return this['_onStartCallback']=_0x55a474,this;

},'onUpdate':function(_0x47247a){
return this['_onUpdateCallback']=_0x47247a,this;

},'onComplete':function(_0x3d5ac8){
return this['_onCompleteCallback']=_0x3d5ac8,this;

},'onStop':function(_0x14b6af){
return this['_onStopCallback']=_0x14b6af,this;

},'onPause':function(_0x17410c){
return this['_onPauseCallback']=_0x17410c,this;

},'onResume':function(_0x3fdf3a){
return this['_onResumeCallback']=_0x3fdf3a,this;

},'update':function(_0x16f4a3){
var _0x32c3db,_0x379c55,_0x292571;
if(_0x16f4a3<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x379c55=(_0x16f4a3-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x379c55=0x1<_0x379c55?0x1:_0x379c55,_0x292571=this['_easingFunction'](_0x379c55);
for(_0x32c3db in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x32c3db]){
var _0x3b9113=this['_valuesStart'][_0x32c3db]||0x0,_0x19ac3e=this['_valuesEnd'][_0x32c3db];
_0x19ac3e instanceof Array?this['_object'][_0x32c3db]=this['_interpolationFunction'](_0x19ac3e,_0x292571):('string'===typeof _0x19ac3e&&(_0x19ac3e='+'===_0x19ac3e['charAt'](0x0)||'-'===_0x19ac3e['charAt'](0x0)?_0x3b9113+parseFloat(_0x19ac3e):parseFloat(_0x19ac3e)),'number'===typeof _0x19ac3e&&(this['_object'][_0x32c3db]=_0x3b9113+(_0x19ac3e-_0x3b9113)*_0x292571));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x292571);
if(0x1===_0x379c55){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x32c3db in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x32c3db]&&(this['_valuesStartRepeat'][_0x32c3db]=_valuesStartRepeat[_0x32c3db]+parseFloat(_valuesEnd[_0x32c3db])),this['_yoyo']&&(_0x379c55=this['_valuesStartRepeat'][_0x32c3db],this['_valuesStartRepeat'][_0x32c3db]=this['_valuesEnd'][_0x32c3db],this['_valuesEnd'][_0x32c3db]=_0x379c55),this['_valuesStart'][_0x32c3db]=this['_valuesStartRepeat'][_0x32c3db];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x16f4a3+this['_repeatDelayTime']:_0x16f4a3+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x16f4a3=0x0;
for(_0x32c3db=this['_chainedTweens']['length'];
_0x16f4a3<_0x32c3db;
_0x16f4a3++)this['_chainedTweens'][_0x16f4a3]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x4c234e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x510b33,_0x4f1983){
var _0x3360b6=_0x510b33['length']-0x1,_0x34d5bd=_0x3360b6*_0x4f1983,_0x59edd5=Math['floor'](_0x34d5bd),_0x389f64=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4f1983?_0x389f64(_0x510b33[0x0],_0x510b33[0x1],_0x34d5bd):0x1<_0x4f1983?_0x389f64(_0x510b33[_0x3360b6],_0x510b33[_0x3360b6-0x1],_0x3360b6-_0x34d5bd):_0x389f64(_0x510b33[_0x59edd5],_0x510b33[_0x59edd5+0x1>_0x3360b6?_0x3360b6:_0x59edd5+0x1],_0x34d5bd-_0x59edd5);

},'Bezier':function(_0x3f21bf,_0x597b0b){
for(var _0x1bc154=0x0,_0x4be98c=_0x3f21bf['length']-0x1,_0xfa638e=Math['pow'],_0x41c716=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x15685f=0x0;
_0x15685f<=_0x4be98c;
_0x15685f++)_0x1bc154+=_0xfa638e(0x1-_0x597b0b,_0x4be98c-_0x15685f)*_0xfa638e(_0x597b0b,_0x15685f)*_0x3f21bf[_0x15685f]*_0x41c716(_0x4be98c,_0x15685f);
return _0x1bc154;

},'CatmullRom':function(_0x1ed854,_0x4fada2){
var _0x15f023=_0x1ed854['length']-0x1,_0x2e1d82=_0x15f023*_0x4fada2,_0x43ec15=Math['floor'](_0x2e1d82),_0x298836=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1ed854[0x0]===_0x1ed854[_0x15f023]?(0x0>_0x4fada2&&(_0x43ec15=Math['floor'](_0x2e1d82=_0x15f023*(0x1+_0x4fada2))),_0x298836(_0x1ed854[(_0x43ec15-0x1+_0x15f023)%_0x15f023],_0x1ed854[_0x43ec15],_0x1ed854[(_0x43ec15+0x1)%_0x15f023],_0x1ed854[(_0x43ec15+0x2)%_0x15f023],_0x2e1d82-_0x43ec15)):0x0>_0x4fada2?_0x1ed854[0x0]-(_0x298836(_0x1ed854[0x0],_0x1ed854[0x0],_0x1ed854[0x1],_0x1ed854[0x1],-_0x2e1d82)-_0x1ed854[0x0]):0x1<_0x4fada2?_0x1ed854[_0x15f023]-(_0x298836(_0x1ed854[_0x15f023],_0x1ed854[_0x15f023],_0x1ed854[_0x15f023-0x1],_0x1ed854[_0x15f023-0x1],_0x2e1d82-_0x15f023)-_0x1ed854[_0x15f023]):_0x298836(_0x1ed854[_0x43ec15?_0x43ec15-0x1:0x0],_0x1ed854[_0x43ec15],_0x1ed854[_0x15f023<_0x43ec15+0x1?_0x15f023:_0x43ec15+0x1],_0x1ed854[_0x15f023<_0x43ec15+0x2?_0x15f023:_0x43ec15+0x2],_0x2e1d82-_0x43ec15);

},'Utils':{
'Linear':function(_0x515c06,_0x5106a8,_0x32b634){
return(_0x5106a8-_0x515c06)*_0x32b634+_0x515c06;

},'Bernstein':function(_0x5cbe1f,_0x4fc08a){
var _0x32b517=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x32b517(_0x5cbe1f)/_0x32b517(_0x4fc08a)/_0x32b517(_0x5cbe1f-_0x4fc08a);

},'Factorial':function(_0xdc81c5){
var _0x1b1cbc=0x1;
if(_0x4c234e[_0xdc81c5])return _0x4c234e[_0xdc81c5];
for(var _0x21091c=_0xdc81c5;
0x1<_0x21091c;
_0x21091c--)_0x1b1cbc*=_0x21091c;
return _0x4c234e[_0xdc81c5]=_0x1b1cbc;

},'CatmullRom':function(_0x4fac58,_0x22f6a9,_0x5c4647,_0x5d14d5,_0x50df8f){
_0x4fac58=0.5*(_0x5c4647-_0x4fac58),_0x5d14d5=0.5*(_0x5d14d5-_0x22f6a9);
var _0x2310b8=_0x50df8f*_0x50df8f;
return(0x2*_0x22f6a9-0x2*_0x5c4647+_0x4fac58+_0x5d14d5)*_0x50df8f*_0x2310b8+(-0x3*_0x22f6a9+0x3*_0x5c4647-0x2*_0x4fac58-_0x5d14d5)*_0x2310b8+_0x4fac58*_0x50df8f+_0x22f6a9;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x4f056c=getQueryVariable('webview');
if(_0x4f056c)switch(_0x4f056c){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x4f056c=getQueryVariable('debug'))switch(_0x4f056c){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x16388e,_0x184458){
this['game']=_0x16388e,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x184458);

},'loadLevel':function(_0x2f8d81){
for(var _0x208bf5 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x126ce5=ig['domHandler']['getElementById']('#'+_0x208bf5);
ig['domHandler']['hide'](_0x126ce5);

}return this['currentLevel']=_0x2f8d81,this['game']['loadLevel'](this['levels'][_0x2f8d81]),!0x0;

},'loadLevelWithoutEntities':function(_0x22a261){
return this['currentLevel']=_0x22a261,this['game']['loadLevelWithoutEntities'](this['levels'][_0x22a261]),!0x0;

},'append':function(_0x5b299e){
return newLevels=[],'object'===typeof _0x5b299e?(_0x5b299e['constructor']===[]['constructor']?newLevels=_0x5b299e:newLevels[0x0]=_0x5b299e,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x212801){
var _0x3d032d=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x212801&&(_0x3d032d=i);
return 0x0<=_0x3d032d?this['loadLevel'](_0x3d032d):!0x1;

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

},'isSet':function(_0xeef103){
return null!==this['get'](_0xeef103);

},'initUnset':function(_0x41d326,_0x18c3ce){
null===this['get'](_0x41d326)&&this['set'](_0x41d326,_0x18c3ce);

},'get':function(_0x4891f4){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4891f4));

}catch(_0x1f9e2a){
return window['localStorage']['getItem'](_0x4891f4);

}
},'getInt':function(_0x2c3d11){
return~~this['get'](_0x2c3d11);

},'getFloat':function(_0x1d64bf){
return parseFloat(this['get'](_0x1d64bf));

},'getBool':function(_0x475589){
return!!this['get'](_0x475589);

},'key':function(_0x16c060){
return this['isCapable']()?window['localStorage']['key'](_0x16c060):null;

},'set':function(_0x271ea5,_0x51b5bc){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x271ea5,JSON['stringify'](_0x51b5bc));

}catch(_0x255c3f){
console['log'](_0x255c3f);

}
},'setHighest':function(_0x22a099,_0x359056){
_0x359056>this['getFloat'](_0x22a099)&&this['set'](_0x22a099,_0x359056);

},'remove':function(_0x111ed9){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x111ed9);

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
var _0x2c71b5=document['documentElement'];
_0x2c71b5['requestFullscreen']?_0x2c71b5['requestFullscreen']():_0x2c71b5['webkitRequestFullscreen']?_0x2c71b5['webkitRequestFullscreen']():_0x2c71b5['mozRequestFullScreen']?_0x2c71b5['mozRequestFullScreen']():_0x2c71b5['msRequestFullscreen']?_0x2c71b5['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0xac3bad){
var _0xd81081=ig['Fullscreen']['divs'],_0x16ac2b;
for(_0x16ac2b in _0xd81081)_0xd81081=ig['domHandler']['getElementById']('#'+_0x16ac2b),ig['domHandler']['hide'](_0xd81081);
return this['parent'](_0xac3bad);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x64bfb2=ig['Fullscreen']['divs'],_0x1c8387;
for(_0x1c8387 in _0x64bfb2){
var _0xb0cd6f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x1984fd=ig['domHandler']['getElementById']('#'+_0x1c8387),_0xc0fb84=_0x64bfb2[_0x1c8387]['entity_pos_x'],_0x979c8c=_0x64bfb2[_0x1c8387]['entity_pos_y'],_0x171bd7=_0x64bfb2[_0x1c8387]['width'],_0x2f1a19=_0x64bfb2[_0x1c8387]['height'],_0xdabb01=ig['domHandler']['getElementById']('#canvas'),_0x1d68ec=ig['domHandler']['getOffsets'](_0xdabb01);
ig['ua']['mobile']?(_0xdabb01=_0x1d68ec['left'],_0x1d68ec=_0x1d68ec['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xc0fb84=Math['floor'](_0xdabb01+_0xc0fb84*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x979c8c=Math['floor'](_0x1d68ec+_0x979c8c*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x171bd7=Math['floor'](_0x171bd7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2f1a19=Math['floor'](_0x2f1a19*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xc0fb84=Math['floor'](_0xc0fb84*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x979c8c=Math['floor'](_0x979c8c*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x171bd7=Math['floor'](_0x171bd7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f1a19=Math['floor'](_0x2f1a19*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0xdabb01=_0x1d68ec['left'],_0x1d68ec=_0x1d68ec['top'],_0xc0fb84=Math['floor'](_0xdabb01+_0xc0fb84*_0xb0cd6f)+'px',_0x979c8c=Math['floor'](_0x1d68ec+_0x979c8c*_0xb0cd6f)+'px',_0x171bd7=Math['floor'](_0x171bd7*_0xb0cd6f)+'px',_0x2f1a19=Math['floor'](_0x2f1a19*_0xb0cd6f)+'px'),ig['domHandler']['css'](_0x1984fd,{
'float':'left','position':'absolute','left':_0xc0fb84,'top':_0x979c8c,'width':_0x171bd7,'height':_0x2f1a19,'z-index':0x3
}),_0x64bfb2[_0x1c8387]['font-size']&&ig['domHandler']['css'](_0x1984fd,{
'font-size':_0x64bfb2[_0x1c8387]['font-size']*_0xb0cd6f+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'alpha':0x1,'scale':{
'x':0x1,'y':0x1
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x49cd56,_0x18fc5a,_0xbf1007){
this['parent'](_0x49cd56,_0x18fc5a,_0xbf1007),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'updateButtonScaling':function(_0x513927,_0x3dd567){
this['scaleX0']!=_0x513927&&(this['scaleX0']=_0x513927,this['scaleY0']=_0x3dd567||_0x513927,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['enterImage']['width']*this['scaleX0'],this['size']['y']=this['enterImage']['height']*this['scaleY0']);

},'kill':function(){
this['parent']();
var _0x4fe3a5=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4fe3a5&&ig['domHandler']['hide'](_0x4fe3a5);

},'show':function(){
this['isShown']=!0x0;
var _0x5928ba=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5928ba&&ig['domHandler']['show'](_0x5928ba);

},'hide':function(){
this['isShown']=!0x1;
var _0x336752=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x336752&&ig['domHandler']['hide'](_0x336752);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x52aef5=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x52aef5?(ig['domHandler']['show'](_0x52aef5),ig['domHandler']['attr'](_0x52aef5,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xc32db3,_0x3c5d33){
this['parent'](),_0xc32db3=this['pos']['x'],_0x3c5d33=this['pos']['y'],this['isReady']&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xc32db3,this['prevPos']['y']=_0x3c5d33);

},'offsetX':0x0,'offsetY':0x0,'draw':function(){
if(!0x1!=this['isShown']){
var _0xe85634=ig['system']['context'];
_0xe85634['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0xe85634['scale'](this['scale']['x'],this['scale']['y']),_0xe85634['globalAlpha']=this['alpha'],ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](-this['exitImage']['width']/0x2,-this['exitImage']['height']/0x2):this['enterImage']['draw'](-this['enterImage']['width']/0x2,-this['enterImage']['height']/0x2),_0xe85634['globalAlpha']=0x1,_0xe85634['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

}
},'createClickableOutboundLayer':function(){
var _0x1aac2a=this['identifier'],_0x344131=this['invisImagePath'],_0x1349b6=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x1349b6,'id',_0x1aac2a),ig['domHandler']['attr'](_0x1349b6,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x25ca53=ig['domHandler']['create']('a'),_0x376568=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x376568,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x376568,'src',_0x344131),_0x344131=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xde3d60=ig['domHandler']['getElementById']('#canvas'),_0x51f1e1=ig['domHandler']['getOffsets'](_0xde3d60),_0xde3d60=_0x51f1e1['left'],_0x51f1e1=_0x51f1e1['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0xde3d60=Math['floor'](_0xde3d60+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x51f1e1=Math['floor'](_0x51f1e1+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1cb797=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x344131=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0xde3d60=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51f1e1=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1cb797=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x344131=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0xde3d60=ig['domHandler']['getElementById']('#canvas'),_0x51f1e1=ig['domHandler']['getOffsets'](_0xde3d60),_0xde3d60=_0x51f1e1['left'],_0x51f1e1=_0x51f1e1['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xde3d60=Math['floor'](_0xde3d60+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51f1e1=Math['floor'](_0x51f1e1+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1cb797=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x344131=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xde3d60=Math['floor'](_0xde3d60+this['pos']['x']*_0x344131)+'px',_0x51f1e1=Math['floor'](_0x51f1e1+this['pos']['y']*_0x344131)+'px',_0x1cb797=Math['floor'](this['size']['x']*_0x344131)+'px',_0x344131=Math['floor'](this['size']['y']*_0x344131)+'px');
ig['domHandler']['css'](_0x1349b6,{
'float':'left','position':'absolute','left':_0xde3d60,'top':_0x51f1e1,'width':_0x1cb797,'height':_0x344131,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x1349b6,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x25ca53,_0x376568),ig['domHandler']['appendChild'](_0x1349b6,_0x25ca53),ig['domHandler']['appendToBody'](_0x1349b6),ig['Fullscreen']['divs'][_0x1aac2a]={

},ig['Fullscreen']['divs'][_0x1aac2a]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x1aac2a]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x1aac2a]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x1aac2a]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2b7e79,_0x56567a,_0xecb9da){
switch(_0xecb9da){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2b7e79,_0x56567a);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2b7e79,_0x56567a);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2b7e79,_0x56567a);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2b7e79,_0x56567a);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2b7e79,_0x56567a);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2b7e79,_0x56567a);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2b7e79,_0x56567a);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2b7e79,_0x56567a);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2b7e79,_0x56567a);
default:return this['toAnchorDefault'](_0x2b7e79,_0x56567a);

}
},'toAnchorDefault':function(_0x2bfeaf,_0x5bfec9){
return{
'x':_0x2bfeaf+(this['width']-this['originalWidth'])/0x2,'y':_0x5bfec9+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x3e122c,_0x4cdc9){
return{
'x':_0x3e122c+this['halfWidth'],'y':_0x4cdc9+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x43d53c,_0x344718){
return{
'x':_0x43d53c,'y':_0x344718+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2c6150,_0x35356c){
return{
'x':_0x2c6150+this['halfWidth'],'y':_0x35356c
};

},'toAnchorRightMiddle':function(_0x2514de,_0x224cbe){
return{
'x':_0x2514de+this['width'],'y':_0x224cbe+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0xd7e957,_0x1700d5){
return{
'x':_0xd7e957+this['halfWidth'],'y':_0x1700d5+this['height']
};

},'toAnchorTopLeft':function(_0x272111,_0x1bc1e9){
return{
'x':_0x272111,'y':_0x1bc1e9
};

},'toAnchorBottomLeft':function(_0x5ba127,_0x3de1c9){
return{
'x':_0x5ba127,'y':_0x3de1c9+this['height']
};

},'toAnchorTopRight':function(_0x362222,_0x3b2c55){
return{
'x':_0x362222+this['width'],'y':_0x3b2c55
};

},'toAnchorBottomRight':function(_0x1b0fd9,_0x4d6d24){
return{
'x':_0x1b0fd9+this['width'],'y':_0x4d6d24+this['height']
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

},'drawScaledImage':function(_0x3dc063,_0xd614a2,_0x64ea33,_0x47b150,_0x207500,_0xec4dde,_0x1a0586){
_0xec4dde||(_0xec4dde=0x0),_0x1a0586||(_0x1a0586=0x0);
var _0x3d8bbd=ig['system']['context'];
_0x3d8bbd['save'](),_0x3d8bbd['translate'](_0xd614a2,_0x64ea33),(0x1!=_0x47b150||0x1!=_0x207500)&&_0x3d8bbd['scale'](_0x47b150,_0x207500),_0x3dc063['draw'](-_0x3dc063['width']*_0xec4dde,-_0x3dc063['height']*_0x1a0586),_0x3d8bbd['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x3aa6ed=window['innerWidth'],_0x1eee45=window['innerHeight'],_0x17cad4=_0x3aa6ed/_0x1eee45,_0x108463=this['originalResolution']['x']/this['originalResolution']['y'],_0xc8b5e0=0x0,_0x379b83=0x0;
this['windowSize']=new Vector2(_0x3aa6ed,_0x1eee45),_0x17cad4<_0x108463?(_0xc8b5e0=this['originalResolution']['x'],_0x379b83=_0xc8b5e0/_0x17cad4,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x379b83/this['originalResolution']['y']):(_0x379b83=this['originalResolution']['y'],_0xc8b5e0=_0x379b83*_0x17cad4,ig['responsive']['scaleX']=_0xc8b5e0/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x3aa6ed/_0xc8b5e0,_0x1eee45/_0x379b83),this['desktop']['actualResolution']=new Vector2(_0xc8b5e0,_0x379b83),this['mobile']['actualResolution']=new Vector2(_0xc8b5e0,_0x379b83),this['desktop']['actualSize']=new Vector2(_0x3aa6ed,_0x1eee45),this['mobile']['actualSize']=new Vector2(_0x3aa6ed,_0x1eee45),ig['responsive']['width']=_0xc8b5e0,ig['responsive']['height']=_0x379b83,ig['responsive']['halfWidth']=_0xc8b5e0/0x2,ig['responsive']['halfHeight']=_0x379b83/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
var _0x3cacd7,_0xc50475,_0x18d3fe,_0x7a5881;
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x15b5e4=0x0;
_0x15b5e4<this['coreDivsToResize']['length'];
_0x15b5e4++){
var _0x58e459=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x15b5e4]),_0x36fc64=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4d0d90=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x36fc64&&(_0x36fc64=0x0),0x0>_0x4d0d90&&(_0x4d0d90=0x0),ig['domHandler']['resizeOffset'](_0x58e459,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x36fc64,_0x4d0d90);

}for(var _0x387e8b in this['adsToResize'])_0x15b5e4=ig['domHandler']['getElementById']('#'+_0x387e8b),_0x58e459=ig['domHandler']['getElementById']('#'+_0x387e8b+'-Box'),_0x36fc64=(window['innerWidth']-this['adsToResize'][_0x387e8b]['box-width'])/0x2+'px',_0x4d0d90=(window['innerHeight']-this['adsToResize'][_0x387e8b]['box-height'])/0x2+'px',_0x15b5e4&&ig['domHandler']['css'](_0x15b5e4,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x58e459&&ig['domHandler']['css'](_0x58e459,{
'left':_0x36fc64,'top':_0x4d0d90
});
_0x15b5e4=ig['domHandler']['getElementById']('#canvas'),_0x58e459=ig['domHandler']['getOffsets'](_0x15b5e4),_0x15b5e4=_0x58e459['left'],_0x58e459=_0x58e459['top'],_0x36fc64=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x387e8b in this['dynamicClickableEntityDivs'])_0x4d0d90=ig['domHandler']['getElementById']('#'+_0x387e8b),_0x7a5881=this['dynamicClickableEntityDivs'][_0x387e8b]['entity_pos_x'],_0x18d3fe=this['dynamicClickableEntityDivs'][_0x387e8b]['entity_pos_y'],_0xc50475=this['dynamicClickableEntityDivs'][_0x387e8b]['width'],_0x3cacd7=this['dynamicClickableEntityDivs'][_0x387e8b]['height'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x7a5881=Math['floor'](_0x15b5e4+_0x7a5881*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x18d3fe=Math['floor'](_0x58e459+_0x18d3fe*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xc50475=Math['floor'](_0xc50475*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3cacd7=Math['floor'](_0x3cacd7*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x7a5881=Math['floor'](_0x15b5e4+_0x7a5881*_0x36fc64)+'px',_0x18d3fe=Math['floor'](_0x58e459+_0x18d3fe*_0x36fc64)+'px',_0xc50475=Math['floor'](_0xc50475*_0x36fc64)+'px',_0x3cacd7=Math['floor'](_0x3cacd7*_0x36fc64)+'px'),ig['domHandler']['css'](_0x4d0d90,{
'float':'left','position':'absolute','left':_0x7a5881,'top':_0x18d3fe,'width':_0xc50475,'height':_0x3cacd7,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x387e8b]['font-size']&&ig['domHandler']['css'](_0x4d0d90,{
'font-size':this['dynamicClickableEntityDivs'][_0x387e8b]['font-size']*_0x36fc64+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'isResizing':!0x1,'reorient':function(){
this['isResizing']=!0x0,ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon']();
if(ig['game']){
if(ig['game']['onResizeScreen'])ig['game']['onResizeScreen']();
ig['game']['update'](),ig['game']['draw'](),this['isResizing']=!0x1;

}
},'resizeBabylon':function(){
var _0x406d7b=window['innerWidth'],_0x2ff249=window['innerHeight'],_0x47f3fb=_0x406d7b/_0x2ff249,_0x17ce3c=ig['responsive']['originalWidth'],_0x861cef=ig['responsive']['originalHeight'],_0x27ec4b=_0x17ce3c/_0x861cef,_0x3c1820=Math['max'](_0x17ce3c,_0x861cef);
ig['ua']['mobile']&&(_0x3c1820=0x280),minSize=Math['min'](_0x17ce3c,_0x861cef),_0x47f3fb>_0x27ec4b?(_0x2ff249>_0x861cef&&(_0x2ff249=_0x861cef),_0x406d7b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x2ff249),_0x406d7b>_0x3c1820&&(_0x406d7b=_0x3c1820),_0x2ff249=Math['floor'](window['innerHeight']/window['innerWidth']*_0x406d7b)):(_0x406d7b>_0x17ce3c&&(_0x406d7b=_0x17ce3c),_0x2ff249=Math['floor'](window['innerHeight']/window['innerWidth']*_0x406d7b),_0x2ff249>_0x3c1820&&(_0x2ff249=_0x3c1820),_0x406d7b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x2ff249)),_0x17ce3c=_0x47f3fb=0x1,window['innerWidth']>_0x3c1820&&(_0x47f3fb=window['innerWidth']/_0x3c1820),window['innerHeight']>_0x3c1820&&(_0x17ce3c=window['innerHeight']/_0x3c1820),wgl['system']['engine']['setSize'](_0x406d7b,_0x2ff249),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x47f3fb,_0x17ce3c)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x3c1820&&(ig['gameScene']['zoomFactor']=_0x3c1820/minSize),ig['wglW']=_0x406d7b,ig['wglH']=_0x2ff249,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x4e2128,_0x51a7c9,_0xa74558){
this['parent'](_0x4e2128,_0x51a7c9,_0xa74558),!this['anchorType']&&!_0xa74558['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x4e2128,this['anchoredPositionY']=_0x51a7c9;

},'setAnchoredPosition':function(_0xa955f5,_0x236c3c,_0x56e217){
_0x56e217||(_0x56e217='default'),this['anchorType']=_0x56e217,this['anchoredPositionX']=_0xa955f5,this['anchoredPositionY']=_0x236c3c;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3e05f0=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3e05f0['x'],this['pos']['y']=_0x3e05f0['y'];

}
}
});

}),ig['baked']=!0x0);